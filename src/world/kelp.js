// Sea vegetation: giant kelp with blade leaves, broad seagrass ribbons,
// fan corals, tube sponges and glowing "pristine bells" (the level's signature
// bioluminescent flora). All built procedurally.

import * as THREE from 'three';
import { makeShaderMaterial } from '../lib/materials.js';
import { WORLD } from './env.js';
import { NOISE, clamp, lerp, mulberry32 } from '../lib/math.js';
import { patchCaustics, patchSway, stdMat } from '../lib/materials.js';
import { terrainHeight } from './terrain.js';

/* ------------------------------------------------------------------ *
 * stalk curve helpers
 * ------------------------------------------------------------------ */

function stalkPoints(height, lean, twist, rnd) {
  const pts = [];
  const N = 20;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const y = t * height;
    const wob = Math.sin(t * 2.4 + rnd * 6.28) * 0.5;
    const x = Math.pow(t, 1.7) * lean + wob * twist;
    const z = Math.sin(t * 1.7 + rnd * 3.1) * 0.35 + Math.pow(t, 2.2) * lean * 0.35;
    pts.push(new THREE.Vector3(x, y, z));
  }
  return pts;
}

/* ------------------------------------------------------------------ *
 * one kelp blade (a tapered, curved ribbon)
 * ------------------------------------------------------------------ */

function bladeGeometry(length, width, curve, segs = 7) {
  const g = new THREE.PlaneGeometry(width, length, 2, segs);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const t = clamp((y + length / 2) / length, 0, 1); // 0 bottom, 1 tip
    // taper to a point at the tip, wide at the base (clamped: float32 y can
    // overshoot slightly, and pow(<0, 0.65) is NaN)
    const w = Math.pow(1 - t, 0.65) * (0.55 + 0.45 * Math.sin(t * Math.PI * 0.9));
    p.setX(i, x * w);
    // gentle curl along length + cupping across width
    p.setZ(i, Math.sin(t * Math.PI * 1.1) * curve + Math.pow(x / (width * 0.5), 2) * width * 0.14);
    p.setY(i, y + length / 2); // base at y=0
  }
  g.computeVertexNormals();
  return g;
}

/* ------------------------------------------------------------------ *
 * Build one kelp plant as merged geometry in local space.
 * ------------------------------------------------------------------ */

function buildKelpPlant(rnd) {
  const height = 6.5 + rnd() * 13.0;
  const lean = 0.7 + rnd() * 2.0;
  const twist = rnd() * 2.0;
  const pts = stalkPoints(height, lean, twist, rnd());
  const curve = new THREE.CatmullRomCurve3(pts);

  const pieces = [];

  // stem: thin tapered tube
  const stem = new THREE.TubeGeometry(curve, 24, 0.05 + rnd() * 0.045, 5, false);
  // stem colour baked into vertex colours (darker at base)
  addVertexTint(stem, new THREE.Color(0x3a4a28), new THREE.Color(0x1b2414), 'y', height);
  pieces.push(stem);

  // blades: alternate sides all the way up
  const bladeCount = 20 + Math.floor(rnd() * 12);
  for (let i = 0; i < bladeCount; i++) {
    const t = 0.06 + (i / bladeCount) * 0.93;
    const p = curve.getPointAt(clamp(t, 0.02, 0.99));
    const tangent = curve.getTangentAt(clamp(t, 0.02, 0.99));
    const len = (1.5 + rnd() * 2.3) * (1.0 - t * 0.25) + 0.5;
    const wid = 0.34 + rnd() * 0.42;
    const blade = bladeGeometry(len, wid, 0.25 + rnd() * 0.55);

    // orient: mostly up and out, fanning around the stem
    const az = i * 2.399 + rnd() * 0.6; // golden angle phyllotaxis
    const droop = 0.5 + rnd() * 0.9;
    const euler = new THREE.Euler(
      -Math.PI / 2 + (rnd() - 0.5) * 0.5 + droop * 0.55,
      az,
      (rnd() - 0.5) * 0.9
    );
    blade.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(euler));
    // nudge out from stem
    blade.translate(Math.cos(az) * 0.28, -0.1, Math.sin(az) * 0.28);
    blade.translate(p.x, p.y, p.z);

    // per-blade colour variation: olive to bottle green, some golden, some red
    const hueShift = rnd();
    let c1, c2;
    if (hueShift > 0.88) {
      c1 = new THREE.Color(0x55552a);
      c2 = new THREE.Color(0x2f2f18);
    } else if (hueShift > 0.76) {
      c1 = new THREE.Color(0x3d2f26);
      c2 = new THREE.Color(0x221a14);
    } else {
      c1 = new THREE.Color(0x35502f);
      c2 = new THREE.Color(0x1c2c1b);
    }
    c1.offsetHSL((rnd() - 0.5) * 0.04, 0, (rnd() - 0.5) * 0.06);
    addVertexTint(blade, c1, c2, 'y', len, p.y);
    pieces.push(blade);
  }

  // gas bladders near tips
  if (rnd() > 0.4) {
    const n = 2 + Math.floor(rnd() * 4);
    for (let i = 0; i < n; i++) {
      const t = 0.62 + rnd() * 0.36;
      const p = curve.getPointAt(clamp(t, 0, 0.99));
      const s = 0.06 + rnd() * 0.07;
      const blob = new THREE.SphereGeometry(s, 7, 6);
      addVertexTint(blob, new THREE.Color(0x7a7630), new THREE.Color(0x4a4a1e), 'y', 1);
      blob.translate(p.x + (rnd() - 0.5) * 0.5, p.y + (rnd() - 0.5) * 0.4, p.z + (rnd() - 0.5) * 0.5);
      pieces.push(blob);
    }
  }

  return { pieces, height, curve };
}

function addVertexTint(geo, top, bottom, axis, span, offsetY = 0) {
  const p = geo.attributes.position;
  const arr = new Float32Array(p.count * 3);
  const tmp = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const v = p.getY(i) - offsetY;
    const t = clamp(v / Math.max(0.001, span), 0, 1);
    tmp.copy(bottom).lerp(top, Math.pow(t, 0.6));
    arr[i * 3] = tmp.r;
    arr[i * 3 + 1] = tmp.g;
    arr[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
}

/* ------------------------------------------------------------------ *
 * Instance one geometry for many plants.
 * ------------------------------------------------------------------ */

function instancedFrom(pieces, transforms, material) {
  // merge all pieces into one geometry, then instance
  const merged = mergeSimple(pieces);
  const mesh = new THREE.InstancedMesh(merged, material, transforms.length);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const s = new THREE.Vector3();
  transforms.forEach((tr, i) => {
    q.setFromEuler(new THREE.Euler(tr.rx || 0, tr.ry || 0, tr.rz || 0));
    s.set(tr.s, tr.s, tr.s);
    m.compose(new THREE.Vector3(tr.x, tr.y, tr.z), q, s);
    mesh.setMatrixAt(i, m);
  });
  mesh.instanceMatrix.needsUpdate = true;
  return mesh;
}

function mergeSimple(geos) {
  // lightweight merge that preserves position/normal/uv/color
  let vTotal = 0;
  let iTotal = 0;
  for (const g of geos) {
    vTotal += g.attributes.position.count;
    iTotal += g.index ? g.index.count : g.attributes.position.count;
  }
  const pos = new Float32Array(vTotal * 3);
  const nor = new Float32Array(vTotal * 3);
  const uv = new Float32Array(vTotal * 2);
  const col = new Float32Array(vTotal * 3);
  const idx = new Uint32Array(iTotal);
  let vo = 0, io = 0;
  for (const g of geos) {
    const p = g.attributes.position;
    pos.set(p.array, vo * 3);
    if (g.attributes.normal) nor.set(g.attributes.normal.array, vo * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, vo * 2);
    if (g.attributes.color) col.set(g.attributes.color.array, vo * 3);
    if (g.index) {
      const ia = g.index.array;
      for (let k = 0; k < ia.length; k++) idx[io + k] = ia[k] + vo;
      io += ia.length;
    } else {
      for (let k = 0; k < p.count; k++) idx[io + k] = vo + k;
      io += p.count;
    }
    vo += p.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  out.computeBoundingSphere();
  return out;
}

/* ------------------------------------------------------------------ *
 * PUBLIC BUILDERS
 * ------------------------------------------------------------------ */

export function buildKelpForest() {
  const group = new THREE.Group();
  const rnd = mulberry32(2024);

  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.62,
    metalness: 0.0,
    side: THREE.DoubleSide,
    envMapIntensity: 0.4,
  });
  patchCaustics(material, { strength: 0.55, scale: 0.09, tint: new THREE.Color(0.3, 0.95, 0.8) });
  patchSway(material, { strength: 0.0016, heightAxis: 'y', heightScale: 0.06, speed: 0.55, axis: new THREE.Vector3(1, 0, 0.4) });

  // 3 prototype plants, instanced
  const prototypes = [buildKelpPlant(rnd), buildKelpPlant(rnd), buildKelpPlant(rnd)];

  const NUM = 210;
  const SPAWN_X = 4, SPAWN_Z = 36, SPAWN_CLEAR = 15;
  const groups = [[], [], []];
  let placed = 0;
  let guard = 0;
  while (placed < NUM && guard < NUM * 30) {
    guard++;
    const a = rnd() * Math.PI * 2;
    const rr = 14 + Math.pow(rnd(), 0.55) * (WORLD.radius * 0.94 - 14);
    const x = Math.cos(a) * rr;
    const z = Math.sin(a) * rr;
    // keep the drop point clear so the cavern reads on arrival
    if (Math.hypot(x - SPAWN_X, z - SPAWN_Z) < SPAWN_CLEAR) continue;
    // kelp favors slopes and the shallow rim flats
    const h = terrainHeight(x, z);
    if (h > 14) continue;
    // clumping: use noise to form groves
    const grove = NOISE.fbm2(x * 0.035, z * 0.035, 3);
    if (grove < -0.15 && rnd() > 0.18) continue;
    // cluster density near the ship grave, sparser near the deep channel
    const nearWreck = Math.abs(x - 18) < 20 && Math.abs(z + 8) < 20;
    if (nearWreck && rnd() > 0.55) continue;
    const p = Math.floor(rnd() * 3);
    const s = 0.45 + Math.pow(rnd(), 1.8) * 0.75;
    groups[p].push({ x, y: h - 0.4, z, s, ry: rnd() * Math.PI * 2, rx: (rnd() - 0.5) * 0.12, rz: (rnd() - 0.5) * 0.12, phase: rnd() * 6.28 });
    placed++;
  }

  const meshes = [];
  groups.forEach((list, i) => {
    if (!list.length) return;
    const inst = instancedFrom(prototypes[i].pieces, list, material);
    inst.castShadow = true;
    inst.receiveShadow = true;
    inst.frustumCulled = false;
    group.add(inst);
    meshes.push(inst);
  });

  return { group, material };
}

/* ------------------------------------------------------------------ *
 * Seagrass: dense low ribbons that carpet the flats
 * ------------------------------------------------------------------ */

export function buildSeagrass() {
  const rnd = mulberry32(99);
  const pieces = [];
  // a tuft of 5-9 blades
  for (let i = 0; i < 8; i++) {
    const h = 0.45 + rnd() * 1.1;
    const w = 0.05 + rnd() * 0.07;
    const g = bladeGeometry(h, w, 0.15 + rnd() * 0.4, 5);
    g.rotateY(rnd() * Math.PI * 2);
    g.translate((rnd() - 0.5) * 0.7, 0, (rnd() - 0.5) * 0.7);
    g.rotateZ((rnd() - 0.5) * 0.5);
    g.rotateX((rnd() - 0.5) * 0.5);
    addVertexTint(g, new THREE.Color(0x2c4526), new THREE.Color(0x16210f), 'y', h);
    pieces.push(g);
  }
  const tuft = mergeSimple(pieces);

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.7,
    side: THREE.DoubleSide,
  });
  patchCaustics(mat, { strength: 0.6, scale: 0.12 });
  patchSway(mat, { strength: 0.0022, heightAxis: 'y', heightScale: 0.55, speed: 1.05, axis: new THREE.Vector3(0.8, 0, 1) });

  const N = 2600;
  const inst = new THREE.InstancedMesh(tuft, mat, N);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const sc = new THREE.Vector3();
  let n = 0;
  let guard = 0;
  while (n < N && guard < N * 20) {
    guard++;
    const a = rnd() * Math.PI * 2;
    const rr = 6 + Math.pow(rnd(), 0.5) * WORLD.radius * 0.92;
    const x = Math.cos(a) * rr;
    const z = Math.sin(a) * rr;
    const h = terrainHeight(x, z);
    if (h > 10) continue;
    if (Math.hypot(x - 4, z - 36) < 12) continue;
    const patch = NOISE.fbm2(x * 0.055 + 40, z * 0.055 - 12, 3);
    if (patch < 0.0) continue;
    const s = 0.65 + rnd() * 1.0;
    q.setFromEuler(new THREE.Euler(0, rnd() * Math.PI * 2, 0));
    sc.set(s, s * (0.8 + rnd() * 0.7), s);
    m.compose(new THREE.Vector3(x, h - 0.1, z), q, sc);
    inst.setMatrixAt(n++, m);
  }
  inst.count = n;
  inst.instanceMatrix.needsUpdate = true;
  inst.frustumCulled = false;
  inst.receiveShadow = true;

  return { mesh: inst, material: mat };
}

/* ------------------------------------------------------------------ *
 * Sea fans (gorgonians) & soft corals — flat lattice discs
 * ------------------------------------------------------------------ */

export function buildSeaFans() {
  const rnd = mulberry32(4242);
  const group = new THREE.Group();

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.8,
    side: THREE.DoubleSide,
    transparent: false,
  });
  patchCaustics(mat, { strength: 0.7, scale: 0.1 });
  patchSway(mat, { strength: 0.004, heightAxis: 'y', heightScale: 0.4, speed: 0.7, axis: new THREE.Vector3(0.5, 0, 1) });

  function fanGeom(size, branches, hue) {
    const pieces = [];
    for (let i = 0; i < branches; i++) {
      const ang = (i / (branches - 1) - 0.5) * Math.PI * 1.15;
      const len = size * (0.55 + Math.random() * 0.45);
      const w = size * 0.016;
      const g = new THREE.CylinderGeometry(w * 0.4, w, len, 3, 4);
      // bend each branch outward
      const p = g.attributes.position;
      for (let v = 0; v < p.count; v++) {
        const y = p.getY(v) + len / 2;
        const t = y / len;
        p.setX(v, p.getX(v) + Math.sin(t * 1.2) * len * 0.35);
        p.setY(v, y);
      }
      g.rotateZ(-ang * 0.85);
      g.computeVertexNormals();
      addVertexTint(g, new THREE.Color(hue), new THREE.Color(hue).multiplyScalar(0.5), 'y', len);
      pieces.push(g);
    }
    // webbing / lattice
    for (let i = 0; i < branches * 2; i++) {
      const ang = (Math.random() - 0.5) * 2.0;
      const len = size * (0.3 + Math.random() * 0.4);
      const w = size * 0.007;
      const g = new THREE.CylinderGeometry(w, w, len, 3, 1);
      g.rotateZ(ang * 0.6);
      g.rotateX((Math.random() - 0.5) * 0.5);
      g.translate(Math.sin(ang) * size * 0.25, size * (0.2 + Math.random() * 0.35), 0);
      addVertexTint(g, new THREE.Color(hue), new THREE.Color(hue).multiplyScalar(0.6), 'y', len);
      pieces.push(g);
    }
    return mergeSimple(pieces);
  }

  const protos = [
    fanGeom(1.7, 9, 0x6d4450),
    fanGeom(1.4, 8, 0x71513a),
    fanGeom(1.9, 10, 0x53415f),
    fanGeom(1.3, 7, 0x694049),
  ];

  for (let p = 0; p < protos.length; p++) {
    const N = 16;
    const inst = new THREE.InstancedMesh(protos[p], mat, N);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    for (let i = 0; i < N; i++) {
      const a = rnd() * Math.PI * 2;
      const rr = 10 + Math.pow(rnd(), 0.6) * WORLD.radius * 0.85;
      const x = Math.cos(a) * rr;
      const z = Math.sin(a) * rr;
      const h = terrainHeight(x, z);
      const sc2 = 0.55 + rnd() * 0.8;
      q.setFromEuler(new THREE.Euler((rnd() - 0.5) * 0.25, rnd() * Math.PI * 2, (rnd() - 0.5) * 0.25));
      s.setScalar(sc2);
      m.compose(new THREE.Vector3(x, h + 0.1, z), q, s);
      inst.setMatrixAt(i, m);
    }
    inst.frustumCulled = false;
    inst.castShadow = true;
    group.add(inst);
  }
  return { group, material: mat };
}

/* ------------------------------------------------------------------ *
 * Giant tube sponges & vase corals (vertical funnels)
 * ------------------------------------------------------------------ */

export function buildSponges() {
  const rnd = mulberry32(777);
  const group = new THREE.Group();

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.75,
    side: THREE.DoubleSide,
  });
  patchCaustics(mat, { strength: 0.75, scale: 0.1 });
  patchSway(mat, { strength: 0.001, heightAxis: 'y', heightScale: 0.1, speed: 0.4, axis: new THREE.Vector3(1, 0, 0.2) });

  const protos = [];
  for (let k = 0; k < 3; k++) {
    const pieces = [];
    const n = 3 + Math.floor(rnd() * 4);
    for (let i = 0; i < n; i++) {
      const h = 1.3 + rnd() * 2.6;
      const rTop = 0.26 + rnd() * 0.4;
      const rBot = rTop * 0.28;
      const g = new THREE.CylinderGeometry(rTop, rBot, h, 14, 6, true);
      const p = g.attributes.position;
      for (let v = 0; v < p.count; v++) {
        const y = p.getY(v);
        const t = y / h + 0.5;
        const rr = Math.sqrt(p.getX(v) ** 2 + p.getZ(v) ** 2);
        const wob = 1 + Math.sin(t * 9 + i) * 0.08;
        // flare the lip
        const flare = 1 + Math.pow(t, 4) * 0.35;
        p.setX(v, (p.getX(v) / (rr || 1)) * rr * flare * wob);
        p.setZ(v, (p.getZ(v) / (rr || 1)) * rr * flare * wob);
        p.setY(v, y + Math.sin(t * 2.0) * 0.15);
      }
      g.computeVertexNormals();
      const hue = rnd() > 0.5 ? 0x8d4a32 : 0x6f3a63;
      addVertexTint(g, new THREE.Color(hue), new THREE.Color(hue).multiplyScalar(0.35), 'y', h);
      g.rotateZ((rnd() - 0.5) * 0.35);
      g.rotateX((rnd() - 0.5) * 0.3);
      g.translate((rnd() - 0.5) * 1.2, h / 2, (rnd() - 0.5) * 1.2);
      pieces.push(g);
    }
    protos.push(mergeSimple(pieces));
  }

  for (const proto of protos) {
    const N = 16;
    const inst = new THREE.InstancedMesh(proto, mat, N);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    for (let i = 0; i < N; i++) {
      const a = rnd() * Math.PI * 2;
      const rr = 14 + Math.pow(rnd(), 0.5) * WORLD.radius * 0.8;
      const x = Math.cos(a) * rr;
      const z = Math.sin(a) * rr;
      const h = terrainHeight(x, z);
      q.setFromEuler(new THREE.Euler(0, rnd() * Math.PI * 2, 0));
      s.setScalar(0.55 + rnd() * 0.7);
      m.compose(new THREE.Vector3(x, h, z), q, s);
      inst.setMatrixAt(i, m);
    }
    inst.frustumCulled = false;
    inst.castShadow = true;
    group.add(inst);
  }
  return { group, material: mat };
}

/* ------------------------------------------------------------------ *
 * "Pristine Bells" — bioluminescent coral that glows when you approach
 * ------------------------------------------------------------------ */

export function buildGlowCorals(camera) {
  const rnd = mulberry32(31337);
  const group = new THREE.Group();

  const stemMat = new THREE.MeshStandardMaterial({ color: 0x2a2f36, roughness: 0.8 });
  patchCaustics(stemMat, { strength: 0.4, scale: 0.14 });

  const capGeo = new THREE.SphereGeometry(0.24, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62);
  const capMat = makeShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color(0.15, 0.95, 0.95) },
      uColorB: { value: new THREE.Color(0.55, 0.25, 1.0) },
      uCamPos: { value: new THREE.Vector3() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorld; varying vec3 vNormalW; varying float vSeed;
      uniform float uTime;
      void main(){
        vec3 p = position;
        // breathing cap
        p *= 1.0 + sin(uTime*1.1 + position.y*8.0 + position.x*3.0)*0.04;
        vec4 wp = modelMatrix * vec4(p,1.0);
        vWorld = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix)*normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: `out highp vec4 FRAG_OUT;

      uniform float uTime; uniform vec3 uColorA; uniform vec3 uColorB; uniform vec3 uCamPos;
      varying vec3 vWorld; varying vec3 vNormalW;
      ${''}
      void main(){
        vec3 V = normalize(uCamPos - vWorld);
        float fres = pow(1.0 - clamp(dot(V, normalize(vNormalW)), 0.0, 1.0), 2.4);
        float pulse = 0.62 + 0.38*sin(uTime*1.4 + vWorld.x*0.4 + vWorld.z*0.33);
        float d = distance(uCamPos, vWorld);
        float prox = smoothstep(26.0, 4.0, d);
        vec3 col = mix(uColorA, uColorB, smoothstep(-0.3, 0.6, sin(uTime*0.3 + vWorld.x*0.05)));
        float core = 0.34 + fres*0.9;
        vec3 outc = col * (core * pulse * (0.4 + prox*0.9));
        FRAG_OUT = vec4(outc, 1.0);
      }`,
    transparent: false,
    fog: false,
  });

  const positions = [];
  const N = 150;
  let guard = 0;
  while (positions.length < N && guard < N * 40) {
    guard++;
    const a = rnd() * Math.PI * 2;
    const rr = 9 + Math.pow(rnd(), 0.45) * WORLD.radius * 0.88;
    const x = Math.cos(a) * rr;
    const z = Math.sin(a) * rr;
    const h = terrainHeight(x, z);
    if (h > 13) continue;
    const grove = NOISE.fbm2(x * 0.05 + 100, z * 0.05 + 50, 3);
    if (grove < 0.05) continue;
    positions.push({ x, z, h, s: 0.5 + rnd() * 0.8, ph: rnd() * 6.28 });
  }

  const stems = [];
  const caps = new THREE.InstancedMesh(capGeo, capMat, positions.length);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const sv = new THREE.Vector3();
  const stemsGeo = new THREE.CylinderGeometry(0.06, 0.14, 1, 5);
  const stemInst = new THREE.InstancedMesh(stemsGeo, stemMat, positions.length);

  positions.forEach((p, i) => {
    const hgt = 0.5 + p.s * 0.9;
    q.setFromEuler(new THREE.Euler(0, p.ph * 3, (rnd() - 0.5) * 0.2));
    sv.set(p.s, hgt, p.s);
    m.compose(new THREE.Vector3(p.x, p.h + hgt / 2, p.z), q, sv);
    stemInst.setMatrixAt(i, m);
    sv.set(p.s, p.s * 1.15, p.s);
    m.compose(new THREE.Vector3(p.x, p.h + hgt + 0.1, p.z), q, sv);
    caps.setMatrixAt(i, m);
  });
  caps.frustumCulled = false;
  stemInst.frustumCulled = false;
  group.add(stemInst, caps);

  // actual point lights: only a few, handed out to the nearest coral clusters
  const lights = [];
  for (let i = 0; i < 5; i++) {
    const L = new THREE.PointLight(new THREE.Color(0.3, 1.0, 0.95), 0, 16, 2.0);
    group.add(L);
    lights.push(L);
  }

  function update(t, cam) {
    capMat.uniforms.uTime.value = t;
    capMat.uniforms.uCamPos.value.copy(cam.position);
    // pick 5 nearest corals and light them
    const sorted = positions
      .map((p, i) => ({ p, i, d: (p.x - cam.position.x) ** 2 + (p.z - cam.position.z) ** 2 + (p.h - cam.position.y) ** 2 }))
      .sort((a, b) => a.d - b.d);
    for (let k = 0; k < lights.length; k++) {
      const s = sorted[k];
      if (!s) continue;
      L: {
        const L = lights[k];
        L.position.set(s.p.x, s.p.h + 1.8, s.p.z);
        const dist = Math.sqrt(s.d);
        L.intensity = 6.0 * Math.max(0, 1 - dist / 48) * (0.7 + 0.3 * Math.sin(t * 1.3 + k * 2.1));
      }
    }
  }

  return { group, update };
}
