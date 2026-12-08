// Boid flocks: separation, alignment, cohesion, plus a wandering target and
// mild predator avoidance. Instanced mesh + per-frame matrix writes.
// Each instance also gets a per-vertex "wiggle" phase attribute so the whole
// school shimmers as fish flick their tails.

import * as THREE from 'three';
import { makeFish } from './fishModel.js';
import { mulberry32, TAU as T } from '../lib/math.js';
import { patchFishWiggle, patchCaustics } from '../lib/materials.js';
import { NOISE, clamp } from '../lib/math.js';

const MAX_NEIGHBOURS = 10;

export function createSchool({
  count = 160,
  size = 0.55,
  bounds = { center: new THREE.Vector3(0, 8, 0), radius: 46, yMin: -14, yMax: 40 },
  preset = 'boid',
  seed = 1,
  speed = 5.2,
  freeze = false,
} = {}) {
  const fish = makeFish(preset, {});
  // scale the tiny fish up/down by tuning the instance matrix scale
  const geo = fish.group.children[0].geometry.clone();

  // Collect all fins into the same instanced geometry: simplest is to extract
  // every child mesh geometry and merge. We'll instantiate the body only and
  // rely on the tail deforming for silhouette; fins are visual gravy at this size.
  const mergedGeo = geo;

  // per-instance phase attribute
  const phases = new Float32Array(count);
  const rand = mulberry32((seed | 0) * 7919 + 13);
  for (let i = 0; i < count; i++) phases[i] = rand() * T;
  mergedGeo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phases, 1));

  const mat = fish.material;
  patchFishWiggle(mat, { amp: 0.10, freq: 12.0 });
  patchCaustics(mat, { strength: 0.35, scale: 0.14 });

  const mesh = new THREE.InstancedMesh(mergedGeo, mat, count);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.frustumCulled = false;
  mesh.castShadow = false;

  // ---- boid state ---------------------------------------------------------
  const positions = new Float32Array(count * 3);
  const velocities = new Float32Array(count * 3);
  const tmpV = new THREE.Vector3();

  for (let i = 0; i < count; i++) {
    const a = rand() * T;
    const r = Math.pow(rand(), 0.6) * bounds.radius * 0.7;
    positions[i * 3] = bounds.center.x + Math.cos(a) * r;
    positions[i * 3 + 1] = bounds.center.y + (rand() - 0.5) * 16;
    positions[i * 3 + 2] = bounds.center.z + Math.sin(a) * r;
    const va = rand() * T;
    velocities[i * 3] = Math.cos(va) * speed;
    velocities[i * 3 + 1] = 0.0;
    velocities[i * 3 + 2] = Math.sin(va) * speed;
  }

  // A shape for the *school as a whole* that drifts around the cavern
  let t0 = Math.random() * 100;
  const schoolCenter = new THREE.Vector3().copy(bounds.center);
  let predAvoid = new THREE.Vector3();

  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const scale = new THREE.Vector3(size, size, size);
  const up = new THREE.Vector3(0, 1, 0);
  const fwd = new THREE.Vector3();
  const look = new THREE.Vector3();

  const sep = new THREE.Vector3();
  const ali = new THREE.Vector3();
  const coh = new THREE.Vector3();
  const target = new THREE.Vector3();
  const steer = new THREE.Vector3();
  const Z_AXIS = new THREE.Vector3(0, 0, 1);
  const rollAxis = new THREE.Vector3(0, 0, 1);
  const rollQ = new THREE.Quaternion();

  function update(dt, time, predatorPositions = []) {
    if (freeze) return;
    t0 += dt;

    // school-wide wander target: a lissajous inside the bounds
    schoolCenter.set(
      bounds.center.x + Math.sin(t0 * 0.09) * bounds.radius * 0.62 + Math.sin(t0 * 0.021) * 10,
      bounds.center.y + Math.sin(t0 * 0.11) * 12,
      bounds.center.z + Math.cos(t0 * 0.075) * bounds.radius * 0.62 + Math.cos(t0 * 0.017) * 10
    );
    // keep inside the cavern and above the floor
    const rr = Math.hypot(schoolCenter.x, schoolCenter.z);
    if (rr > bounds.radius) {
      schoolCenter.x *= bounds.radius / rr;
      schoolCenter.z *= bounds.radius / rr;
    }
    schoolCenter.y = clamp(schoolCenter.y, bounds.yMin, bounds.yMax);

    // nearest-neighbour grid could be used; at these counts O(n^2) is fine.
    const n = count;
    for (let i = 0; i < n; i++) {
      const ix = positions[i * 3], iy = positions[i * 3 + 1], iz = positions[i * 3 + 2];

      sep.set(0, 0, 0);
      ali.set(0, 0, 0);
      coh.set(0, 0, 0);
      let cn = 0;

      for (let j = 0; j < n; j++) {
        if (j === i) continue;
        const dx = positions[j * 3] - ix;
        const dy = positions[j * 3 + 1] - iy;
        const dz = positions[j * 3 + 2] - iz;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 > 36) continue; // only local neighbours
        if (cn >= MAX_NEIGHBOURS) break;
        cn++;
        coh.x += dx; coh.y += dy; coh.z += dz;
        ali.x += velocities[j * 3]; ali.y += velocities[j * 3 + 1]; ali.z += velocities[j * 3 + 2];
        if (d2 < 3.0) {
          const inv = 1 / (d2 + 0.15);
          sep.x -= dx * inv; sep.y -= dy * inv; sep.z -= dz * inv;
        }
      }

      if (cn > 0) {
        coh.multiplyScalar(1 / cn);
        ali.multiplyScalar(1 / cn);
      }

      // steer
      steer.set(0, 0, 0);
      steer.addScaledVector(sep, 6.5);
      steer.addScaledVector(ali, 1.15);
      steer.addScaledVector(coh, 0.055);

      // cohesion back to the wandering school centre
      target.copy(schoolCenter).sub(tmpV.set(ix, iy, iz));
      steer.addScaledVector(target, 0.05);

      // predator avoidance
      for (const pp of predatorPositions) {
        const dx = ix - pp.x, dy = iy - pp.y, dz = iz - pp.z;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < 320) {
          const inv = 1 / (d2 + 1);
          steer.x += dx * inv * 260;
          steer.y += dy * inv * 260;
          steer.z += dz * inv * 260;
        }
      }

      // water-column bounds: steer up from the floor, down from the surface
      if (iy < bounds.yMin + 2) steer.y += (bounds.yMin + 2 - iy) * 6;
      if (iy > bounds.yMax - 2) steer.y -= (iy - (bounds.yMax - 2)) * 6;

      // integrate velocity
      const vx = velocities[i * 3], vy = velocities[i * 3 + 1], vz = velocities[i * 3 + 2];
      let nvx = vx + steer.x * dt * 4.0;
      let nvy = vy + steer.y * dt * 4.0;
      let nvz = vz + steer.z * dt * 4.0;

      // clamp speed window
      const sp = Math.hypot(nvx, nvy, nvz) || 1;
      const wanted = clamp(sp, speed * 0.62, speed * 1.45);
      nvx = (nvx / sp) * wanted;
      nvy = (nvy / sp) * wanted;
      nvz = (nvz / sp) * wanted;

      velocities[i * 3] = nvx;
      velocities[i * 3 + 1] = nvy;
      velocities[i * 3 + 2] = nvz;

      let px = ix + nvx * dt;
      let py = iy + nvy * dt;
      let pz = iz + nvz * dt;

      // hard bounds
      const pr = Math.hypot(px, pz);
      const maxR = bounds.radius * 1.1;
      if (pr > maxR) {
        px *= maxR / pr;
        pz *= maxR / pr;
        velocities[i * 3] *= -0.4;
        velocities[i * 3 + 2] *= -0.4;
      }
      py = clamp(py, bounds.yMin - 4, bounds.yMax + 4);

      positions[i * 3] = px;
      positions[i * 3 + 1] = py;
      positions[i * 3 + 2] = pz;

      // orient: fish swim toward velocity with a slight roll into turns
      fwd.set(nvx, nvy, nvz).normalize();
      look.copy(fwd);
      q.setFromUnitVectors(Z_AXIS, look);
      // roll slightly on the turn
      const roll = clamp((nvx * nvz) * 0.02, -0.3, 0.3);
      q.multiply(rollQ.setFromAxisAngle(rollAxis, roll));

      m4.compose(tmpV.set(px, py, pz), q, scale);
      mesh.setMatrixAt(i, m4);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }

  return { mesh, update, positions, schoolCenter };
}
