// The Dry Altar: a natural rock column rising from the basin to just below the
// water sheet, ringed with bioluminescent flora. It is the level's navigation
// landmark and the point where the cavern "breathes" the surface.

import * as THREE from 'three';
import { makeShaderMaterial } from '../lib/materials.js';
import { terrainHeight } from './terrain.js';
import { NOISE, clamp, mulberry32 } from '../lib/math.js';
import { patchCaustics } from '../lib/materials.js';
import { WORLD } from './env.js';

export function buildAltar() {
  const group = new THREE.Group();
  const rnd = mulberry32(1234);
  const ax = -6;
  const az = -2;
  const baseY = terrainHeight(ax, az);
  const H = WORLD.ceilingY - baseY - 9;

  const rockMat = new THREE.MeshStandardMaterial({
    color: 0x2a3733,
    roughness: 0.94,
    metalness: 0.06,
    vertexColors: true,
  });
  patchCaustics(rockMat, { strength: 0.85, scale: 0.13 });

  // stacked eroded column
  const column = new THREE.Group();
  const SEGS = 7;
  for (let i = 0; i < SEGS; i++) {
    const t = i / SEGS;
    const r = 5.6 * (1 - t * 0.62) * (0.85 + rnd() * 0.3);
    const h = (H / SEGS) * (1.05 + rnd() * 0.15);
    const g = new THREE.CylinderGeometry(r * 0.86, r, h, 18, 8, false);
    const p = g.attributes.position;
    for (let v = 0; v < p.count; v++) {
      const x = p.getX(v), y = p.getY(v), z = p.getZ(v);
      const a = Math.atan2(z, x);
      const lump = NOISE.fbm3(Math.cos(a) * 1.4 + i, y * 0.22, Math.sin(a) * 1.4 - i, 3) * 0.32;
      const rr = Math.sqrt(x * x + z * z) * (1 + lump);
      p.setXYZ(v, Math.cos(a) * rr, y, Math.sin(a) * rr);
    }
    g.computeVertexNormals();
    const col = new Float32Array(p.count * 3);
    const dark = new THREE.Color(0x1d2624);
    const wet = new THREE.Color(0x35463f);
    const moss = new THREE.Color(0x3e5638);
    const tmp = new THREE.Color();
    for (let v = 0; v < p.count; v++) {
      const y = p.getY(v);
      const up = clamp(y / h + 0.5, 0, 1);
      tmp.copy(dark).lerp(wet, up);
      if (rnd() > 0.7) tmp.lerp(moss, 0.35);
      col[v * 3] = tmp.r; col[v * 3 + 1] = tmp.g; col[v * 3 + 2] = tmp.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const m = new THREE.Mesh(g, rockMat);
    m.position.set(
      Math.sin(i * 2.1) * 0.9 + (rnd() - 0.5) * 0.8,
      (H / SEGS) * i + h * 0.5,
      Math.cos(i * 1.7) * 0.9 + (rnd() - 0.5) * 0.8
    );
    m.rotation.y = rnd() * 3;
    m.castShadow = true;
    m.receiveShadow = true;
    column.add(m);
  }

  // top spire, almost touching the water (a wet meniscus glow above it)
  const tipGeo = new THREE.ConeGeometry(1.5, 6.0, 14, 4);
  const tp = tipGeo.attributes.position;
  for (let v = 0; v < tp.count; v++) {
    const a = Math.atan2(tp.getZ(v), tp.getX(v));
    const d = 1 + NOISE.noise2(a * 2, v * 0.4) * 0.28;
    tp.setXYZ(v, tp.getX(v) * d, tp.getY(v), tp.getZ(v) * d);
  }
  tipGeo.computeVertexNormals();
  const tipMat = new THREE.MeshStandardMaterial({ color: 0x35443e, roughness: 0.9 });
  patchCaustics(tipMat, { strength: 0.8, scale: 0.16 });
  const tip = new THREE.Mesh(tipGeo, tipMat);
  tip.position.y = H + 2.2;
  tip.castShadow = true;
  column.add(tip);

  column.position.set(ax, baseY, az);
  group.add(column);

  // boulder ring
  const ballastMat = rockMat;
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2 + rnd() * 0.3;
    const r = 7 + rnd() * 4;
    const s = 0.8 + rnd() * 2.2;
    const g = new THREE.IcosahedronGeometry(s, 2);
    const p = g.attributes.position;
    for (let v = 0; v < p.count; v++) {
      const d = 1 + NOISE.fbm3(p.getX(v) * 1.5 + i, p.getY(v) * 1.5, p.getZ(v) * 1.5, 3) * 0.4;
      p.setXYZ(v, p.getX(v) * d, p.getY(v) * d * 0.7, p.getZ(v) * d);
    }
    g.computeVertexNormals();
    const col = new Float32Array(p.count * 3);
    for (let v = 0; v < p.count; v++) {
      const t = clamp(p.getY(v) / s * 0.5 + 0.5, 0, 1);
      const c = new THREE.Color(0x1c2624).lerp(new THREE.Color(0x3c4c40), t);
      col[v * 3] = c.r; col[v * 3 + 1] = c.g; col[v * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const m = new THREE.Mesh(g, ballastMat);
    m.position.set(ax + Math.cos(a) * r, baseY + s * 0.25, az + Math.sin(a) * r);
    m.castShadow = true;
    group.add(m);
  }

  // glowing ring of flora at the base: instanced bell-caps with additive halos
  const glowN = 46;
  const capGeo = new THREE.SphereGeometry(0.3, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.6);
  const capMat = new THREE.MeshBasicMaterial({ color: 0x63ffd9 });
  const caps = new THREE.InstancedMesh(capGeo, capMat, glowN);
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const sv = new THREE.Vector3();
  const positions = [];
  for (let i = 0; i < glowN; i++) {
    const a = (i / glowN) * Math.PI * 2 + rnd() * 0.2;
    const r = 5.4 + rnd() * 1.6;
    const y = baseY + 0.25 + rnd() * 1.1;
    const p = new THREE.Vector3(ax + Math.cos(a) * r, y, az + Math.sin(a) * r);
    positions.push(p);
    sv.setScalar(0.7 + rnd() * 1.3);
    m4.compose(p, q, sv);
    caps.setMatrixAt(i, m4);
  }
  caps.frustumCulled = false;
  group.add(caps);

  // vertical light shaft from the wet ceiling down onto the tip
  const shaftGeo = new THREE.CylinderGeometry(1.4, 5.2, WORLD.ceilingY - baseY - H, 20, 1, true);
  const shaftMat = makeShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: /* glsl */ `varying vec2 vUv; varying vec3 vW;
      void main(){ vUv=uv; vec4 wp=modelMatrix*vec4(position,1.0); vW=wp.xyz; gl_Position=projectionMatrix*viewMatrix*wp; }`,
    fragmentShader: `out highp vec4 FRAG_OUT;
uniform float uTime; varying vec2 vUv; varying vec3 vW;
      void main(){
        float edge = pow(sin(vUv.x*3.14159), 1.4);
        float y = vUv.y;
        float flick = 0.6+0.4*sin(uTime*0.8 + y*9.0);
        float a = edge * smoothstep(0.0,0.35,y) * smoothstep(1.0,0.5,y) * flick * 0.16;
        FRAG_OUT = vec4(vec3(0.6,1.0,0.92)*a, a);
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    fog: false,
  });
  const shaft = new THREE.Mesh(shaftGeo, shaftMat);
  shaft.position.set(ax, baseY + H - 2, az);
  group.add(shaft);

  // point light at the tip to sell the "breathing" connection
  const tipLight = new THREE.PointLight(new THREE.Color(0.4, 1.0, 0.9), 30, 40, 2);
  tipLight.position.set(ax, baseY + H + 1.5, az);
  group.add(tipLight);

  function update(dt, t, cam) {
    shaftMat.uniforms.uTime.value = t;
    tipLight.intensity = 18 + Math.sin(t * 0.6) * 6 + Math.sin(t * 2.7) * 2;
    const d = Math.hypot(cam.position.x - ax, cam.position.z - az);
    const prox = clamp(1 - d / 46, 0, 1);
    caps.material.color.setHSL(0.45, 1.0, 0.45 + prox * 0.3 + Math.sin(t * 1.3) * 0.06);
  }

  return { group, update, tipPos: new THREE.Vector3(ax, baseY + H + 1.5, az), basePos: new THREE.Vector3(ax, baseY, az) };
}
