// The cavern floor and rim: a natural, eroded basin of sand, rock shelves,
// boulders and a few hydrothermal vents.

import * as THREE from 'three';
import { WORLD, PALETTE, FOG } from './env.js';
import { NOISE, clamp, lerp } from '../lib/math.js';
import { patchCaustics } from '../lib/materials.js';

export function terrainHeight(x, z) {
  const r = Math.sqrt(x * x + z * z) / WORLD.radius;
  // base basin: gentle bowl
  let h = -4 + r * r * 16;

  // large rolling dunes
  h += NOISE.fbm2(x * 0.016 + 3.1, z * 0.016 - 7.4, 4) * 9.0;

  // secondary swells
  h += NOISE.fbm2(x * 0.045 - 2.0, z * 0.045 + 5.0, 3) * 3.2;

  // fine sand ripples + gravel
  h += NOISE.noise2(x * 0.29, z * 0.29) * 0.42;
  h += NOISE.noise2(x * 0.9, z * 0.9) * 0.14;

  // rim mountains rising toward the cavern wall
  const rim = Math.pow(clamp((r - 0.55) / 0.45, 0, 1), 2.1);
  h += rim * 42.0;

  // ridged shelves: sharp rocky ledges in the mid-field
  const ridged =
    (1.0 - Math.abs(NOISE.noise2(x * 0.035 + 12.0, z * 0.035 - 3.0))) *
    clamp((r - 0.18) / 0.4, 0, 1) *
    (1.0 - rim);
  h += Math.pow(ridged, 2.2) * 10.0;

  // a shallow channel down the middle so the deep cave reads as a basin
  const chan = Math.exp(-Math.pow((x * 0.9 + z * 0.35) / 18.0, 2.0));
  h -= chan * 5.0;

  return h;
}

export function buildTerrain() {
  const group = new THREE.Group();
  const R = WORLD.radius;
  const SEG = 220;
  const geo = new THREE.PlaneGeometry(R * 2, R * 2, SEG, SEG);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const sand = new THREE.Color(0x3a4a3f);
  const sandLight = new THREE.Color(0x63705a);
  const rock = new THREE.Color(0x22302f);
  const wet = new THREE.Color(0x2b4038);
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    // radial mask: drop off hard at the edge so the terrain tucks under the rim
    const r = Math.sqrt(x * x + z * z) / R;
    let y = terrainHeight(x, z);
    if (r > 1.0) {
      const k = (r - 1.0) / 0.6;
      y += k * k * 90.0;
    }
    pos.setY(i, y);

    // vertex colour: sand in the flats, wet dark rock on steep/high parts
    const n = NOISE.fbm2(x * 0.07, z * 0.07, 3) * 0.5 + 0.5;
    const slopeish = clamp((y - 2.0) / 30.0, 0, 1);
    tmp.copy(sand).lerp(sandLight, n * 0.85);
    tmp.lerp(rock, slopeish * 0.9);
    if (y < -6) tmp.lerp(wet, 0.45);
    // small mottling
    const m = NOISE.noise2(x * 0.6, z * 0.6) * 0.06;
    tmp.offsetHSL(0, 0, m);
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.96,
    metalness: 0.0,
  });
  patchCaustics(mat, { strength: 1.15, scale: 0.11, tint: new THREE.Color(0.4, 1.0, 0.92) });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.castShadow = false;
  group.add(mesh);

  // ---- scattered boulders ------------------------------------------------
  const boulderGeos = [];
  const rnd = NOISE.noise2;
  let seed = 1;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const boulderCount = 90;
  const base = new THREE.IcosahedronGeometry(1, 3);
  for (let i = 0; i < boulderCount; i++) {
    const a = rand() * Math.PI * 2;
    const rr = 12 + Math.pow(rand(), 0.6) * (R * 0.95 - 12);
    const x = Math.cos(a) * rr;
    const z = Math.sin(a) * rr;
    // keep the wreck + vent areas clear
    if (Math.abs(x - 18) < 16 && Math.abs(z + 8) < 16) continue;
    if (Math.abs(x + 30) < 12 && Math.abs(z - 18) < 12) continue;
    const y = terrainHeight(x, z);
    const s = 0.7 + Math.pow(rand(), 2.4) * 6.5;
    const g = base.clone();
    const p = g.attributes.position;
    const scale = new THREE.Vector3(s * (0.8 + rand() * 0.7), s * (0.55 + rand() * 0.6), s * (0.8 + rand() * 0.7));
    for (let v = 0; v < p.count; v++) {
      const vx = p.getX(v), vy = p.getY(v), vz = p.getZ(v);
      const d = 1.0 + NOISE.fbm3(vx * 1.6 + i * 7.1, vy * 1.6, vz * 1.6, 3) * 0.34;
      p.setXYZ(v, vx * d * scale.x, vy * d * scale.y, vz * d * scale.z);
    }
    g.computeVertexNormals();
    // colour per-vertex
    const c = new Uint8Array(p.count * 3);
    for (let v = 0; v < p.count; v++) {
      const vy = p.getY(v);
      const t = clamp(vy / (s * 1.2) * 0.5 + 0.5, 0, 1);
      col3(tmp, rock, wet, t, c, v);
    }
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(c.map((x) => x / 255)), 3));
    g.translate(x, y + s * 0.32, z);
    g.rotateY(rand() * Math.PI * 2);
    boulderGeos.push(g);
  }
  const boulderMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.95,
    flatShading: false,
  });
  patchCaustics(boulderMat, { strength: 1.0, scale: 0.13 });
  for (const g of boulderGeos) {
    const meshB = new THREE.Mesh(g, boulderMat);
    meshB.castShadow = true;
    meshB.receiveShadow = true;
    group.add(meshB);
  }

  // ---- pinnacles / spires ------------------------------------------------
  const spires = [
    [34, -34, 26, 5.5],
    [-52, -18, 22, 4.2],
    [8, 54, 20, 4.8],
    [-14, -58, 18, 3.6],
    [58, 22, 24, 4.0],
  ];
  for (const [x, z, h, rad] of spires) {
    const g = new THREE.CylinderGeometry(rad * 0.15, rad, h, 9, 8, false);
    const p = g.attributes.position;
    for (let v = 0; v < p.count; v++) {
      const vx = p.getX(v), vy = p.getY(v), vz = p.getZ(v);
      const yy = vy / h + 0.5;
      const d = 1.0 + NOISE.fbm3(vx * 0.6 + x, vy * 0.5, vz * 0.6 + z, 3) * 0.5;
      p.setXYZ(v, vx * d * (1.0 - yy * 0.15), vy, vz * d * (1.0 - yy * 0.1));
    }
    g.computeVertexNormals();
    const c = new Float32Array(p.count * 3);
    for (let v = 0; v < p.count; v++) {
      const yy = clamp(p.getY(v) / h + 0.5, 0, 1);
      tmp.copy(wet).lerp(rock, yy * 0.7);
      c[v * 3] = tmp.r;
      c[v * 3 + 1] = tmp.g;
      c[v * 3 + 2] = tmp.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    const m = new THREE.Mesh(g, boulderMat);
    m.position.set(x, terrainHeight(x, z) + h * 0.5 - 1.5, z);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }

  return { group, height: terrainHeight, floorMesh: mesh };
}

function col3(out, a, b, t, arr, i) {
  out.copy(a).lerp(b, t);
  arr[i * 3] = Math.round(out.r * 255);
  arr[i * 3 + 1] = Math.round(out.g * 255);
  arr[i * 3 + 2] = Math.round(out.b * 255);
}
