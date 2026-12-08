// Larger marine life and the level's signature specimen: the electric eel.
// Everything is procedural geometry animated by vertex-shader body waves or
// bone-less segment rigs.

import * as THREE from 'three';
import { makeFish } from './fishModel.js';
import { patchCaustics, patchSway } from '../lib/materials.js';
import { NOISE, clamp, lerp, TAU, damp } from '../lib/math.js';
import { radialSprite, sparkSprite } from '../lib/textures.js';
import { WORLD } from '../world/env.js';
import { SOUND } from '../fx/sound.js';

/* ------------------------------------------------------------------ *
 * body-wave material for big swimmers
 * ------------------------------------------------------------------ */

function bodyWave(material, { amp, freq, axis = 'y', span = 1.0 }) {
  const prev = material.onBeforeCompile;
  material.onBeforeCompile = (shader, renderer) => {
    if (prev) prev(shader, renderer);
    shader.uniforms.uTime = { value: 0 };
    shader.uniforms.uAmp = { value: amp };
    shader.uniforms.uFreq = { value: freq };
    shader.uniforms.uSpan = { value: span };
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uTime; uniform float uAmp; uniform float uFreq; uniform float uSpan;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        {
          float t = (transformed.z / uSpan) * 0.5 + 0.5;
          float bend = sin(uTime * uFreq - t * 6.0) * uAmp * pow(1.0 - t, 1.8);
          transformed.${axis} += bend;
        }`
      );
    material.userData.shader = shader;
  };
  material.customProgramCacheKey = () => `wave-${amp}-${freq}-${axis}`;
  return material;
}

function tick(material, t) {
  if (material.userData.shader) {
    material.userData.shader.uniforms.uTime.value = t;
  }
}

/* ------------------------------------------------------------------ *
 * generic path follower
 * ------------------------------------------------------------------ */

class PathSwimmer {
  constructor(obj, pathFn, speed, opts = {}) {
    this.obj = obj;
    this.pathFn = pathFn;
    this.speed = speed;
    this.t = opts.offset || 0;
    this.bank = opts.bank ?? 0.25;
    this.pitchLimit = opts.pitchLimit ?? 0.5;
    this.pos = new THREE.Vector3();
    this.prev = new THREE.Vector3();
    this.m4 = new THREE.Matrix4();
    this.q = new THREE.Quaternion();
    this.up = new THREE.Vector3(0, 1, 0);
    this.lookAt = new THREE.Vector3();
    this.bankQ = new THREE.Quaternion();
  }
  update(dt, t) {
    this.prev.copy(this.pos);
    this.t += dt * this.speed;
    this.pathFn(this.t, this.pos);
    // tangent via finite difference along the path
    const ahead = new THREE.Vector3();
    this.pathFn(this.t + 0.08, ahead);
    const dir = ahead.clone().sub(this.pos).normalize();
    if (dir.lengthSq() < 1e-6) dir.set(0, 0, 1);

    // orient +Z forward
    this.q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
    // bank into turns
    const turn = dir.clone().cross(new THREE.Vector3(0, 1, 0));
    const amt = clamp(-turn.y * this.bank, -0.5, 0.5);
    this.bankQ.setFromAxisAngle(new THREE.Vector3(0, 0, 1), amt);
    this.q.multiply(this.bankQ);

    this.obj.position.copy(this.pos);
    this.obj.quaternion.slerp(this.q, 1 - Math.exp(-dt * 2.4));
    // gentle undulation in place for big animals
    if (this.obj.userData.undulate) {
      this.obj.userData.undulate(dt, t);
    }
  }
}

/* ------------------------------------------------------------------ *
 * SHARKS — two patrolling species, slow & menacing
 * ------------------------------------------------------------------ */

export function createSharks() {
  const group = new THREE.Group();
  const sharks = [];

  // hammerhead
  {
    const f = makeFish('hammerhead');
    // hammer head: widen the nose
    const p = f.body.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const z = p.getZ(i);
      const t = clamp((z / f.length) + 0.5, 0, 1);
      if (t > 0.82) {
        const w = (t - 0.82) / 0.18;
        p.setX(i, p.getX(i) * (1 + w * 9.0) * (1 - w * w * 0.8));
        p.setY(i, p.getY(i) * (1 - w * 0.45));
      }
    }
    f.body.computeVertexNormals();
    bodyWave(f.material, { amp: 0.55, freq: 1.15, axis: 'x', span: f.length * 0.5 });
    patchCaustics(f.material, { strength: 0.45, scale: 0.1 });
    f.group.scale.setScalar(1.0);
    group.add(f.group);
    sharks.push({ fish: f, path: makePatrolPath(58, 22, 0.045, 1.0), speed: 0.055 });
  }
  // great white-ish
  {
    const f = makeFish('shark');
    bodyWave(f.material, { amp: 0.6, freq: 1.0, axis: 'x', span: f.length * 0.5 });
    patchCaustics(f.material, { strength: 0.45, scale: 0.1 });
    group.add(f.group);
    sharks.push({ fish: f, path: makePatrolPath(72, 15, -0.032, 2.2), speed: 0.048 });
  }
  // a second hammerhead for presence
  {
    const f = makeFish('hammerhead');
    bodyWave(f.material, { amp: 0.5, freq: 1.3, axis: 'x', span: f.length * 0.5 });
    patchCaustics(f.material, { strength: 0.45, scale: 0.1 });
    f.group.scale.setScalar(0.78);
    group.add(f.group);
    sharks.push({ fish: f, path: makePatrolPath(44, 30, 0.071, 4.5), speed: 0.075 });
  }

  const swimmers = sharks.map((s) => new PathSwimmer(s.fish.group, s.path, s.speed, { bank: 0.8 }));

  const predatorPositions = swimmers.map(() => new THREE.Vector3());

  function update(dt, t) {
    swimmers.forEach((sw, i) => {
      sw.update(dt, t);
      // keep it inside the cavern
      const r = Math.hypot(sw.pos.x, sw.pos.z);
      if (r > WORLD.radius * 0.95) {
        sw.pos.x *= (WORLD.radius * 0.95) / r;
        sw.pos.z *= (WORLD.radius * 0.95) / r;
      }
      predatorPositions[i].copy(sw.pos);
      const f = sharks[i].fish;
      tick(f.material, t);
    });
  }

  return { group, update, predatorPositions };
}

function makePatrolPath(radius, height, phase, yOffset = 0) {
  return (t, out) => {
    // figure-eight with a slow vertical bob
    const a = t * TAU + phase;
    out.set(
      Math.sin(a) * radius,
      height + Math.sin(a * 2.0 + phase) * 7.0 + yOffset,
      Math.sin(a * 2.0) * radius * 0.72 + Math.cos(a) * 8.0
    );
  };
}

/* ------------------------------------------------------------------ *
 * WHALE — a humpback crossing the cavern, slow and enormous
 * ------------------------------------------------------------------ */

export function createWhale() {
  const group = new THREE.Group();
  const f = makeFish('whale');
  bodyWave(f.material, { amp: 1.5, freq: 0.36, axis: 'x', span: f.length * 0.5 });
  patchCaustics(f.material, { strength: 0.4, scale: 0.07 });
  group.add(f.group);

  // long pectoral flippers characteristic of humpbacks
  const flipperMat = new THREE.MeshStandardMaterial({ color: 0x3d4a4f, roughness: 0.7, side: THREE.DoubleSide });
  const flippers = [];
  for (const side of [-1, 1]) {
    const geo = new THREE.PlaneGeometry(9.0, 1.4, 12, 2);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const t = (x + 4.5) / 9.0;
      p.setY(i, p.getY(i) * (1 - Math.pow(t, 2.2) * 0.75));
      p.setZ(i, Math.sin(t * Math.PI) * 0.4);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, flipperMat);
    m.position.set(side * (f.height * 0.5), -f.height * 0.25, f.length * 0.16);
    m.rotation.set(0, side * 0.5, side * 0.85);
    group.add(m);
    flippers.push({ mesh: m, side });
  }

  // ventral pleats (throat grooves) — thin dark strips
  const pleatMat = new THREE.MeshBasicMaterial({ color: 0x1c2428, transparent: true, opacity: 0.25 });
  for (let i = -3; i <= 3; i++) {
    const g = new THREE.PlaneGeometry(f.length * 0.42, 0.06);
    g.rotateX(Math.PI / 2);
    const m = new THREE.Mesh(g, pleatMat);
    m.position.set(i * 0.24, -f.height * 0.42, f.length * 0.22);
    group.add(m);
  }

  // barnacle-ish growths and scars near the head
  const scars = new THREE.Group();
  for (let i = 0; i < 22; i++) {
    const s = 0.06 + Math.random() * 0.16;
    const g = new THREE.CircleGeometry(s, 5);
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xb9c6bd, roughness: 0.9 }));
    const a = Math.random() * TAU;
    m.position.set(
      Math.sin(a) * f.width * 0.42,
      Math.cos(a) * f.height * 0.36,
      f.length * (0.24 + Math.random() * 0.28)
    );
    m.lookAt(m.position.clone().multiplyScalar(2));
    scars.add(m);
  }
  group.add(scars);
  group.scale.setScalar(1.0);

  const path = (t, out) => {
    const a = t * TAU * 1.0;
    const R = 78;
    out.set(Math.cos(a) * R * 0.75, 20 + Math.sin(a * 0.5) * 10, Math.sin(a) * R * 0.62);
  };
  const swimmer = new PathSwimmer(f.group, path, 0.0145, { bank: 0.28 });

  // whale song "blip" — a soft bloom of light as it passes
  const glow = new THREE.PointLight(new THREE.Color(0.4, 0.85, 0.9), 0, 60, 2);
  group.add(glow);
  // glow parented inside group so it moves with the whale
  const glowSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: radialSprite(128, 'rgba(160,240,255,1)', 'rgba(60,180,200,0)', 2),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.0,
    })
  );
  glowSprite.scale.setScalar(26);
  group.add(glowSprite);

  function update(dt, t) {
    swimmer.update(dt, t);
    // flippers flap slowly
    for (const fl of flippers) {
      fl.mesh.rotation.z = fl.side * (0.85 + Math.sin(t * 0.32) * 0.18);
      fl.mesh.rotation.x = Math.sin(t * 0.32 + 0.6) * 0.12;
    }
    tick(f.material, t);
    // rhythmic bioluminescent bloom when near the camera
    const d = f.group.position.length();
    const pulse = 0.5 + 0.5 * Math.sin(t * 0.7);
    glow.intensity = 4.2 * pulse;
    glowSprite.material.opacity = 0.06 * pulse;
  }

  return { group, update, fish: f, swimmer };
}

/* ------------------------------------------------------------------ *
 * MANTA / RAY — glides above the floor
 * ------------------------------------------------------------------ */

export function createManta() {
  const group = new THREE.Group();
  // build a wide diamond body from a plane with vertex displacement
  const geo = new THREE.PlaneGeometry(12, 8, 40, 28);
  geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position;
  const colors = new Float32Array(p.count * 3);
  const dark = new THREE.Color(0x1a2226);
  const light = new THREE.Color(0x9fb0af);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i);
    const ax = Math.abs(x) / 6;
    // wing shape: taper outward, sweep back
    const f = Math.pow(1 - ax, 1.2);
    const zz = z * (0.28 + f * 1.1) - Math.pow(ax, 2.0) * 2.2;
    // thickness / camber
    const y = Math.cos(ax * Math.PI * 0.5) * 0.55 - Math.pow(zz / 4.5, 2) * 0.18;
    p.setXYZ(i, x, y, zz);
    const t = clamp(y / 0.55, 0, 1);
    const c = dark.clone().lerp(light, Math.pow(t, 1.4));
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.55,
    metalness: 0.08,
    side: THREE.DoubleSide,
  });
  bodyWave(mat, { amp: 0.9, freq: 1.4, axis: 'y', span: 12 });
  patchCaustics(mat, { strength: 0.35, scale: 0.08 });
  const manta = new THREE.Mesh(geo, mat);
  group.add(manta);

  // tail whip
  const tailGeom = new THREE.CylinderGeometry(0.035, 0.09, 7, 5, 12);
  tailGeom.rotateX(Math.PI / 2);
  const tail = new THREE.Mesh(tailGeom, new THREE.MeshStandardMaterial({ color: 0x2c3639, roughness: 0.8 }));
  tail.position.set(0, -0.05, -5.5);
  group.add(tail);

  const path = (t, out) => {
    const a = t * TAU;
    out.set(Math.cos(a) * 46 + Math.sin(a * 3) * 6, 6 + Math.sin(a * 2) * 3.5, Math.sin(a) * 40);
  };
  const swimmer = new PathSwimmer(group, path, 0.021, { bank: 0.5 });

  function update(dt, t) {
    swimmer.update(dt, t);
    tick(mat, t);
    tail.rotation.x = Math.sin(t * 2.0) * 0.2;
  }
  return { group, update };
}

/* ------------------------------------------------------------------ *
 * JELLYFISH — pulsing bells with trailing tentacles (instanced-ish)
 * ------------------------------------------------------------------ */

export function createJellyfish(count = 26) {
  const group = new THREE.Group();
  const jellies = [];

  const bellGeo = new THREE.SphereGeometry(1, 20, 14, 0, TAU, 0, Math.PI * 0.56);
  // give it a lobed rim
  const bp = bellGeo.attributes.position;
  for (let i = 0; i < bp.count; i++) {
    const x = bp.getX(i), y = bp.getY(i), z = bp.getZ(i);
    const a = Math.atan2(z, x);
    const r = Math.sqrt(x * x + z * z);
    const lobe = 1 + Math.sin(a * 8) * 0.06;
    bp.setXYZ(i, x * lobe, y, z * lobe);
  }
  bellGeo.computeVertexNormals();

  const tentGeo = new THREE.BufferGeometry();
  const TENT_SEG = 10;
  const TENT_N = 10;
  const verts = [];
  const idx = [];
  for (let tI = 0; tI < TENT_N; tI++) {
    const a = (tI / TENT_N) * TAU;
    for (let s = 0; s <= TENT_SEG; s++) {
      verts.push(Math.cos(a) * 0.35, -s * 0.5, Math.sin(a) * 0.35);
    }
  }
  for (let tI = 0; tI < TENT_N; tI++) {
    for (let s = 0; s < TENT_SEG; s++) {
      const a = tI * (TENT_SEG + 1) + s;
      idx.push(a, a + 1);
    }
  }
  tentGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  tentGeo.setIndex(idx);

  const bellMat = new THREE.MeshStandardMaterial({
    color: 0x67e6ff,
    emissive: new THREE.Color(0x1a7f9a),
    emissiveIntensity: 1.6,
    transparent: true,
    opacity: 0.55,
    roughness: 0.2,
    metalness: 0.0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  patchCaustics(bellMat, { strength: 0.25, scale: 0.2 });

  const tentMat = new THREE.LineBasicMaterial({
    color: 0x8ff2ff,
    transparent: true,
    opacity: 0.28,
    blending: THREE.AdditiveBlending,
  });

  for (let i = 0; i < count; i++) {
    const j = new THREE.Group();
    const bell = new THREE.Mesh(bellGeo, bellMat.clone());
    bell.castShadow = false;
    j.add(bell);

    const lines = new THREE.LineSegments(tentGeo, tentMat.clone());
    j.add(lines);

    const s = 0.35 + Math.random() * 1.15;
    j.scale.setScalar(s);
    j.userData = {
      base: new THREE.Vector3(
        (Math.random() - 0.5) * WORLD.radius * 1.7,
        4 + Math.random() * 38,
        (Math.random() - 0.5) * WORLD.radius * 1.7
      ),
      phase: Math.random() * TAU,
      freq: 0.35 + Math.random() * 0.5,
      drift: new THREE.Vector3((Math.random() - 0.5) * 2.2, 0.22 + Math.random() * 0.5, (Math.random() - 0.5) * 2.2),
      amp: 2.0 + Math.random() * 5.0,
    };
    jellies.push(j);
    group.add(j);
  }

  function update(dt, t) {
    for (const j of jellies) {
      const u = j.userData;
      const ph = t * u.freq + u.phase;
      // pulsing contraction
      const squeeze = 1 - 0.16 * (0.5 + 0.5 * Math.sin(ph * 2.0));
      j.scale.set(j.scale.x, j.scale.y * 0 + (0.35 + (j.userData.base.y % 1) * 0) + (j.userData.bellS || (j.userData.bellS = j.scale.x)) * squeeze, j.scale.z);
      j.position.set(
        u.base.x + Math.sin(ph * 0.6) * u.amp,
        u.base.y + Math.sin(ph * 0.5 + 1.0) * u.amp * 0.7 + (((t * u.drift.y) % 60) - 30) * 0.0,
        u.base.z + Math.cos(ph * 0.55) * u.amp
      );
      // gentle vertical bob & rotation
      j.position.y += Math.sin(ph) * 0.6;
      j.rotation.y += dt * 0.08;
      j.rotation.x = Math.sin(ph * 0.8) * 0.12;
      // tentacles sway
      const tent = j.children[1];
      tent.rotation.z = Math.sin(ph * 1.3) * 0.12;
      tent.rotation.x = Math.cos(ph * 1.1) * 0.1;
      // emissive pulse
      const b = j.children[0];
      const targetEm = 0.9 + 1.4 * (0.5 + 0.5 * Math.sin(ph * 2.0 + 1.2));
      b.material.emissiveIntensity = targetEm;
      b.material.opacity = 0.36 + 0.22 * (0.5 + 0.5 * Math.sin(ph * 2.0));
    }
  }

  return { group, update };
}

/* ------------------------------------------------------------------ *
 * SEA TURTLE — slow grazing wanderer
 * ------------------------------------------------------------------ */

export function createTurtle() {
  const group = new THREE.Group();

  // shell: squashed dome with scute pattern
  const shellGeo = new THREE.SphereGeometry(1.5, 26, 18, 0, TAU, 0, Math.PI * 0.52);
  const sp = shellGeo.attributes.position;
  for (let i = 0; i < sp.count; i++) {
    const x = sp.getX(i), y = sp.getY(i), z = sp.getZ(i);
    const a = Math.atan2(z, x);
    // scute bumps
    const sc = Math.cos(a * 5) * 0.045 + Math.cos(Math.hypot(x, z) * 2.2) * 0.04;
    sp.setXYZ(i, x * (1 + sc), y * (0.62 + sc * 0.5), z * (1.15 + sc));
  }
  shellGeo.computeVertexNormals();
  const scVerts = shellGeo.attributes.position.count;
  const scCol = new Float32Array(scVerts * 3);
  const cA = new THREE.Color(0x3a4a34), cB = new THREE.Color(0x7d7a4a);
  const tmp = new THREE.Color();
  for (let i = 0; i < scVerts; i++) {
    const y = shellGeo.attributes.position.getY(i);
    tmp.copy(cB).lerp(cA, clamp(y * 1.6, 0, 1));
    scCol[i * 3] = tmp.r; scCol[i * 3 + 1] = tmp.g; scCol[i * 3 + 2] = tmp.b;
  }
  shellGeo.setAttribute('color', new THREE.BufferAttribute(scCol, 3));
  const shellMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, metalness: 0.05 });
  patchCaustics(shellMat, { strength: 0.5, scale: 0.16 });
  const shell = new THREE.Mesh(shellGeo, shellMat);
  group.add(shell);

  // belly plate
  const plastron = new THREE.Mesh(
    new THREE.SphereGeometry(1.35, 20, 12, 0, TAU, Math.PI * 0.5, Math.PI * 0.4),
    new THREE.MeshStandardMaterial({ color: 0x9d9a72, roughness: 0.8 })
  );
  plastron.scale.set(1, 0.4, 1.15);
  plastron.position.y = -0.06;
  group.add(plastron);

  // head
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 16, 12),
    new THREE.MeshStandardMaterial({ color: 0x5c6b46, roughness: 0.7 })
  );
  head.scale.set(0.85, 0.72, 1.25);
  head.position.set(0, 0.12, 1.72);
  group.add(head);
  // beak
  const beak = new THREE.Mesh(
    new THREE.ConeGeometry(0.17, 0.3, 8),
    new THREE.MeshStandardMaterial({ color: 0x8a7f4f, roughness: 0.6 })
  );
  beak.rotation.x = Math.PI / 2;
  beak.position.set(0, 0.06, 2.05);
  group.add(beak);
  // eyes
  for (const side of [-1, 1]) {
    const e = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0x070a08 })
    );
    e.position.set(side * 0.28, 0.22, 1.9);
    group.add(e);
  }

  // flippers
  const flipMat = new THREE.MeshStandardMaterial({ color: 0x50613f, roughness: 0.75, side: THREE.DoubleSide });
  const flippers = [];
  const mkFlipper = (len, wid, x, z, rotY) => {
    const g = new THREE.PlaneGeometry(len, wid, 8, 3);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const u = (p.getX(i) / len) + 0.5;
      p.setY(i, p.getY(i) * (1 - Math.pow(Math.abs(u - 0.5) * 2, 2.2) * 0.7));
      p.setZ(i, Math.sin(u * Math.PI) * 0.12);
    }
    g.rotateX(-Math.PI / 2);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, flipMat);
    m.position.set(x, 0.0, z);
    m.rotation.y = rotY;
    group.add(m);
    return m;
  };
  flippers.push({ mesh: mkFlipper(1.8, 0.55, 1.35, 0.9, 0.5), base: 0.5, side: 1, phase: 0 });
  flippers.push({ mesh: mkFlipper(1.8, 0.55, -1.35, 0.9, -0.5), base: -0.5, side: -1, phase: Math.PI });
  flippers.push({ mesh: mkFlipper(0.9, 0.4, 1.1, -1.15, -0.4), base: -0.4, side: 1, phase: 1.2 });
  flippers.push({ mesh: mkFlipper(0.9, 0.4, -1.1, -1.15, 0.4), base: 0.4, side: -1, phase: 2.4 });

  group.scale.setScalar(0.82);

  const path = (t, out) => {
    const a = t * TAU;
    out.set(Math.cos(a) * 34 + Math.sin(a * 2.3) * 8, -2 + Math.sin(a * 1.7) * 5.5, Math.sin(a * 1.0) * 32);
  };
  const swimmer = new PathSwimmer(group, path, 0.02, { bank: 0.3 });

  function update(dt, t) {
    swimmer.update(dt, t);
    for (const f of flippers) {
      f.mesh.rotation.z = f.base + Math.sin(t * 0.9 + f.phase) * 0.35 * f.side;
    }
    head.rotation.x = Math.sin(t * 0.7) * 0.08;
  }

  return { group, update };
}

/* ------------------------------------------------------------------ *
 * ELECTRIC EEL — segmented glowing body + crackling arcs
 * ------------------------------------------------------------------ */

export function createElectricEel() {
  const group = new THREE.Group();

  const SEGMENTS = 64;
  const segLen = 0.92;
  const radii = [];
  for (let i = 0; i < SEGMENTS; i++) {
    const t = i / (SEGMENTS - 1);
    // thick front, tapering tail
    const r = 0.42 * Math.pow(1 - t, 0.55) * (1 + Math.sin(t * Math.PI) * 0.22) + 0.02;
    radii.push(r);
  }
  const geom = new THREE.CylinderGeometry(1, 1, 1, 12, 1, false);
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x2b3a2a,
    roughness: 0.52,
    metalness: 0.12,
    emissive: new THREE.Color(0x1f4d3a),
    emissiveIntensity: 0.55,
  });
  patchCaustics(bodyMat, { strength: 0.4, scale: 0.22 });

  const body = new THREE.InstancedMesh(geom, bodyMat, SEGMENTS);
  body.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  body.frustumCulled = false;

  // lateral fin
  const finMat = new THREE.MeshStandardMaterial({ color: 0x6a5a2a, roughness: 0.6, side: THREE.DoubleSide, transparent: true, opacity: 0.75 });
  const fin = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.0, 0.5), finMat, SEGMENTS);
  fin.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  fin.frustumCulled = false;

  // glowing nodes (electrocytes) along the body
  const nodeMat = new THREE.MeshBasicMaterial({ color: 0x9cffcf });
  const nodes = new THREE.InstancedMesh(new THREE.SphereGeometry(0.1, 6, 4), nodeMat, SEGMENTS);
  nodes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  nodes.frustumCulled = false;

  group.add(body, fin, nodes);

  // bright glow sprite + point light at the head
  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: radialSprite(128, 'rgba(150,255,210,1)', 'rgba(40,180,255,0)', 2),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.6,
    })
  );
  glow.scale.setScalar(7);
  group.add(glow);
  const light = new THREE.PointLight(new THREE.Color(0.45, 1.0, 0.8), 10, 34, 2);
  group.add(light);

  // lightning arcs
  const ARC_SEGS = 14;
  const ARC_COUNT = 7;
  const arcGroup = new THREE.Group();
  const arcs = [];
  for (let a = 0; a < ARC_COUNT; a++) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(ARC_SEGS * 3), 3));
    const mat = new THREE.LineBasicMaterial({
      color: 0xbfffe8,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const line = new THREE.Line(g, mat);
    line.frustumCulled = false;
    arcs.push({ line, mat, geo: g, life: 0, pts: new Float32Array(ARC_SEGS * 3), segIndex: 0 });
    arcGroup.add(line);
  }
  group.add(arcGroup);

  // path state: the eel winds along the floor around the wreck
  const state = {
    t: 0,
    spine: [],
    pos: new THREE.Vector3(0, 0, 0),
    target: new THREE.Vector3(20, 4, 24),
    vel: new THREE.Vector3(),
    charge: 0,
    shockwave: 0,
  };
  for (let i = 0; i < SEGMENTS; i++) state.spine.push(new THREE.Vector3(-22, 4, 8 - i * 0.4));

  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const s = new THREE.Vector3();
  const axis = new THREE.Vector3(0, 1, 0);

  function update(dt, t, camPos) {
    state.t += dt;
    // Head path: wide serpentine figure around the wreck area
    const tt = state.t * 0.16;
    const R = 30;
    const headTarget = new THREE.Vector3(
      Math.cos(tt) * R + Math.sin(tt * 2.3) * 8,
      3.5 + Math.sin(tt * 1.7) * 2.5,
      Math.sin(tt * 1.2) * R + Math.cos(tt * 1.9) * 6 - 4
    );
    // steer head toward target
    const head = state.spine[0];
    const dir = headTarget.clone().sub(head);
    const dist = dir.length();
    if (dist > 0.001) dir.multiplyScalar(1 / dist);
    // smooth the head velocity
    state.vel.lerp(dir.clone().multiplyScalar(10.5), 1 - Math.exp(-dt * 2.2));
    head.addScaledVector(state.vel, dt);

    // chain constraint: each segment follows the one before at fixed distance
    for (let i = 1; i < SEGMENTS; i++) {
      const prev = state.spine[i - 1];
      const cur = state.spine[i];
      const d = cur.clone().sub(prev);
      const dl = d.length() || 1;
      d.multiplyScalar(segLen / dl);
      cur.copy(prev).add(d);
      // lateral undulation
      const wob = Math.sin(t * 3.2 - i * 0.42) * 0.32 * (i / SEGMENTS);
      const side = new THREE.Vector3(0, 1, 0).cross(d.clone().normalize()).multiplyScalar(wob);
      cur.add(side);
    }

    // write instances
    for (let i = 0; i < SEGMENTS; i++) {
      const p = state.spine[i];
      const next = state.spine[Math.min(i + 1, SEGMENTS - 1)];
      const prev = state.spine[Math.max(i - 1, 0)];
      const fwd = next.clone().sub(prev);
      if (fwd.lengthSq() < 1e-6) fwd.set(0, 0, 1);
      fwd.normalize();

      q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), fwd);
      const r = radii[i];
      s.set(r, segLen * 1.15, r * 1.08);
      m4.compose(p, q, s);
      body.setMatrixAt(i, m4);

      // fin: vertical ribbon behind body
      const side = new THREE.Vector3(0, 1, 0).cross(fwd);
      if (side.lengthSq() < 1e-4) side.set(1, 0, 0);
      side.normalize();
      const finQ = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), side);
      s.set(r * 2.1, r * 1.6, 1);
      const finPos = p.clone().addScaledVector(side, r * 0.75).add(new THREE.Vector3(0, -r * 0.2, 0));
      m4.compose(finPos, finQ, s);
      fin.setMatrixAt(i, m4);

      // glowing nodes on the flanks
      const sx = side.x * r * 0.9, sz = side.z * r * 0.9;
      s.set(0.8 + Math.sin(t * 6 + i) * 0.25, 0.8, 0.8);
      m4.compose(new THREE.Vector3(p.x + sx, p.y + r * 0.4, p.z + sz), q, s);
      nodes.setMatrixAt(i, m4);
    }
    body.instanceMatrix.needsUpdate = true;
    fin.instanceMatrix.needsUpdate = true;
    nodes.instanceMatrix.needsUpdate = true;

    // ------- electricity: proximity charge + discharges ------------------
    const headPos = state.spine[0];
    const camDist = headPos.distanceTo(camPos);
    const proximityBoost = clamp(1 - camDist / 22, 0, 1);
    state.charge = clamp(state.charge + dt * (0.25 + proximityBoost * 1.5), 0, 1.6);
    const flicker = 0.55 + 0.45 * Math.sin(t * 13.0) * Math.sin(t * 7.7);
    bodyMat.emissiveIntensity = 0.4 + state.charge * 1.6 * flicker;
    nodeMat.color.setRGB(0.4 + state.charge * 0.6, 1.0, 0.7 + state.charge * 0.3);
    light.intensity = 6 + state.charge * 26 * flicker;
    glow.material.opacity = 0.15 + state.charge * 0.4 * flicker;
    glow.position.copy(headPos);
    light.position.copy(headPos).add(new THREE.Vector3(0, 0.5, 0));

    // spawn arcs when charged
    if (state.charge > 0.85 && Math.random() < dt * (6 + state.charge * 16)) {
      state.charge *= 0.55;
      spawnArc();
    }
    // update arcs
    for (const arc of arcs) {
      if (arc.life > 0) {
        arc.life -= dt * 4.5;
        arc.mat.opacity = Math.max(0, arc.life) * 0.95;
        jitterArc(arc);
      } else {
        arc.mat.opacity = 0;
      }
    }

    function spawnArc() {
      if (camDist < 60) { try { SOUND.crackle(clamp(1 - camDist / 60, 0, 1) * 1.4); } catch (e) {} }
      const arc = arcs[Math.floor(Math.random() * arcs.length)];
      arc.life = 1.0;
      arc.mat.opacity = 0.95;
      const i0 = Math.floor(Math.random() * (SEGMENTS * 0.7));
      arc.segIndex = i0;
      arc.from = state.spine[i0].clone();
      // reach outward toward camera or random direction
      const dir = camPos.clone().sub(arc.from).normalize();
      dir.x += (Math.random() - 0.5) * 1.2;
      dir.y += (Math.random() - 0.5) * 1.2;
      dir.z += (Math.random() - 0.5) * 1.2;
      dir.normalize().multiplyScalar(3 + Math.random() * 5);
      arc.to = arc.from.clone().add(dir);
      jitterArc(arc);
    }
  }

  function jitterArc(arc) {
    const p = arc.geo.attributes.position;
    const from = arc.from || state.spine[0];
    const to = arc.to || from.clone().add(new THREE.Vector3(2, 1, 0));
    const N = p.count;
    for (let i = 0; i < N; i++) {
      const t = i / (N - 1);
      const x = lerp(from.x, to.x, t) + (Math.random() - 0.5) * 1.4 * Math.sin(t * Math.PI);
      const y = lerp(from.y, to.y, t) + (Math.random() - 0.5) * 1.4 * Math.sin(t * Math.PI);
      const z = lerp(from.z, to.z, t) + (Math.random() - 0.5) * 1.4 * Math.sin(t * Math.PI);
      p.setXYZ(i, x, y, z);
    }
    p.needsUpdate = true;
  }

  return { group, update, state };
}

/* ------------------------------------------------------------------ *
 * CRAB on the spoil heap
 * ------------------------------------------------------------------ */

export function createCrab(terrainHeight) {
  const g = new THREE.Group();
  const shellMat = new THREE.MeshStandardMaterial({ color: 0xb4462a, roughness: 0.55, metalness: 0.1 });
  patchCaustics(shellMat, { strength: 0.7, scale: 0.3 });
  const shell = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 10, 0, TAU, 0, Math.PI * 0.5), shellMat);
  shell.scale.set(1.2, 0.5, 0.95);
  g.add(shell);
  // legs
  const legMat = new THREE.MeshStandardMaterial({ color: 0x8e3a22, roughness: 0.6 });
  const legs = [];
  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < 4; i++) {
      const leg = new THREE.Group();
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.7, 5), legMat);
      upper.rotation.z = side * 0.9;
      upper.position.set(side * 0.35, -0.15, 0);
      const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.6, 5), legMat);
      lower.rotation.z = side * 0.3;
      lower.position.set(side * 0.75, -0.5, 0);
      leg.add(upper, lower);
      leg.position.set(0, 0, (i - 1.5) * 0.28);
      leg.rotation.x = (i - 1.5) * 0.18;
      g.add(leg);
      legs.push({ leg, phase: i * 1.3 + (side > 0 ? 0 : Math.PI) });
    }
  }
  // claws
  const claws = [];
  for (const side of [-1, 1]) {
    const arm = new THREE.Group();
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.5, 6), legMat);
    upper.rotation.z = side * 1.2;
    upper.position.set(side * 0.25, 0, 0);
    const claw = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), shellMat);
    claw.scale.set(1.4, 0.7, 0.9);
    claw.position.set(side * 0.55, 0.05, 0.1);
    arm.add(upper, claw);
    arm.position.set(side * 0.5, 0.05, -0.35);
    g.add(arm);
    claws.push({ arm, side });
  }
  // eyes
  for (const side of [-1, 1]) {
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.25, 4), legMat);
    stalk.position.set(side * 0.16, 0.28, 0.32);
    g.add(stalk);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0x0a0a0a }));
    eye.position.set(side * 0.16, 0.4, 0.32);
    g.add(eye);
  }
  const basePos = new THREE.Vector3(24, 0, 34);
  basePos.y = terrainHeight(basePos.x, basePos.z) + 0.35;
  g.position.copy(basePos);
  g.rotation.y = 2.2;

  function update(dt, t) {
    for (const l of legs) {
      l.leg.rotation.z = Math.sin(t * 3.0 + l.phase) * 0.18;
    }
    for (const c of claws) {
      c.arm.rotation.y = Math.sin(t * 1.6 + c.side) * 0.22;
      c.arm.rotation.z = Math.sin(t * 2.1 + c.side) * 0.1;
    }
  }
  return { group: g, update, position: basePos };
}
