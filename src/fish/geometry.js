// ---------------------------------------------------------------------------
// geometry.js — parametric fish anatomy: body cross-sections, fins, eyes.
//
// Fish local space:  +X = towards tail (fish faces -X), +Y = dorsal, +Z = right.
// Body occupies x in [-0.5, 0.5] (unit standard length), so "t" (0 snout -> 1
// caudal peduncle) maps to x = t - 0.5.  All builders write the custom vertex
// attributes the swim shader needs:
//   aT        position along the body (0..1)
//   aBaseDist 0 at a fin's base -> 1 at its trailing edge
//   aSpan     coordinate across the fin (-1..1) / across body (0..1)
//   aBasePos  the fin's attachment point (for flare scaling)
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { clamp, mix } from './imagedata.js';

// --- smooth monotone interpolation through control points ------------------
export function pchip(points) {
  const n = points.length;
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const h = [], d = [];
  for (let i = 0; i < n - 1; i++) {
    h[i] = xs[i + 1] - xs[i];
    d[i] = (ys[i + 1] - ys[i]) / h[i];
  }
  const m = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) m[i] = 0;
    else {
      const w1 = 2 * h[i] + h[i - 1];
      const w2 = h[i] + 2 * h[i - 1];
      m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
    }
  }
  return (t) => {
    if (t <= xs[0]) return ys[0] + m[0] * (t - xs[0]);
    if (t >= xs[n - 1]) return ys[n - 1] + m[n - 1] * (t - xs[n - 1]);
    let i = 0;
    while (i < n - 2 && t > xs[i + 1]) i++;
    const tt = (t - xs[i]) / h[i];
    const t2 = tt * tt, t3 = t2 * tt;
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + tt) * h[i] * m[i] +
      (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h[i] * m[i + 1];
  };
}

export function makeShape(def) {
  const top = pchip(def.top);
  const bottom = pchip(def.bottom);
  const width = pchip(def.width);
  const mid = def.mid ? pchip(def.mid) : () => 0;
  const roundY = def.roundY ?? 1.0;
  const roundZ = def.roundZ ?? 0.88;
  return {
    ...def,
    top, bottom, width, mid, roundY, roundZ,
    topAt: (t) => top(t) + mid(t),
    bottomAt: (t) => bottom(t) + mid(t),
    midAt: mid,
    section(t, theta) {
      const c = Math.cos(theta);
      const s = Math.sin(theta);
      const topV = top(t), botV = bottom(t), hw = width(t);
      const yEdge = c >= 0 ? topV : botV;
      const y = yEdge * Math.pow(Math.abs(c), roundY) + mid(t);
      const z = hw * Math.sign(s) * Math.pow(Math.abs(s), roundZ);
      return new THREE.Vector3(t - 0.5, y, z);
    },
    /** point on the skin at body station t and elevation e (0 belly -> 1 back) */
    surface(t, e) {
      const lo = bottom(t) + mid(t), hi = top(t) + mid(t);
      const y = mix(lo, hi, e);
      const halfDepth = Math.max(1e-4, (hi - lo) * 0.5);
      const q = clamp((y - (hi + lo) * 0.5) / halfDepth, -0.999, 0.999);
      const z = width(t) * Math.pow(Math.sqrt(1 - q * q), 0.92);
      return { y, z };
    },
  };
}

// --- body ------------------------------------------------------------------
export function createBodyGeometry(shape, opts = {}) {
  const N = opts.segments ?? 150;   // along body
  const R = opts.rings ?? 56;       // around girth
  const positions = [], normals = [], uvs = [], aT = [], aBaseDist = [], aSpan = [], aBasePos = [];
  const indices = [];
  const eps = 1e-3;

  const outward = new THREE.Vector3();
  const pT = new THREE.Vector3(), pTheta = new THREE.Vector3(), n = new THREE.Vector3();
  const center = new THREE.Vector3();

  for (let i = 0; i <= N; i++) {
    const t = i / N;
    for (let j = 0; j <= R; j++) {
      const theta = (j / R) * Math.PI * 2;
      const p = shape.section(t, theta);
      positions.push(p.x, p.y, p.z);
      uvs.push(t, j / R);
      aT.push(t);
      aBaseDist.push(0);
      aSpan.push(j / R);
      aBasePos.push(p.x, p.y, p.z);

      // analytic normal from finite differences of the parametric surface
      const t0 = Math.max(0, t - eps), t1 = Math.min(1, t + eps);
      const pA = shape.section(t0, theta);
      const pB = shape.section(t1, theta);
      pT.subVectors(pB, pA);
      const pC = shape.section(t, theta - 0.01);
      const pD = shape.section(t, theta + 0.01);
      pTheta.subVectors(pD, pC);
      n.crossVectors(pT, pTheta).normalize();
      center.set(p.x, shape.midAt(t), 0);
      outward.copy(p).sub(center);
      if (outward.lengthSq() < 1e-10) outward.set(0, 0, 1);
      if (n.dot(outward) < 0) n.negate();
      if (!isFinite(n.x) || !isFinite(n.y) || !isFinite(n.z)) n.set(0, 0, 1);
      normals.push(n.x, n.y, n.z);
    }
  }
  const stride = R + 1;
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < R; j++) {
      const a = i * stride + j;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  // caps (snout + peduncle) so the body is watertight
  const capIndex = (t, sign) => {
    const idx = positions.length / 3;
    const mid = shape.midAt(t);
    positions.push(t - 0.5, mid, 0);
    normals.push(sign, 0, 0);
    uvs.push(t, 0.25);
    aT.push(t); aBaseDist.push(0); aSpan.push(0);
    aBasePos.push(t - 0.5, mid, 0);
    return idx;
  };
  const snoutCenter = capIndex(0, -1);
  const tailCenter = capIndex(1, 1);
  for (let j = 0; j < R; j++) {
    indices.push(snoutCenter, j + 1, j);            // CCW facing -X
    const base = N * stride;
    indices.push(tailCenter, base + j, base + j + 1); // facing +X
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('aT', new THREE.Float32BufferAttribute(aT, 1));
  geo.setAttribute('aBaseDist', new THREE.Float32BufferAttribute(aBaseDist, 1));
  geo.setAttribute('aSpan', new THREE.Float32BufferAttribute(aSpan, 1));
  geo.setAttribute('aBasePos', new THREE.Float32BufferAttribute(aBasePos, 3));
  geo.setIndex(indices);
  geo.computeBoundingSphere();
  return geo;
}

// --- generic fin -----------------------------------------------------------
/**
 * Ruled fin surface between an attachment curve and an outer edge curve.
 * base(w) -> Vector3, tip(w) -> Vector3, w in [-1,1]
 */
export function createFinGeometry({ base, tip, segments = 20, strips = 16, bow = null, offset = null }) {
  const positions = [], normals = [], uvs = [], aT = [], aBaseDist = [], aSpan = [], aBasePos = [];
  const indices = [];
  const grid = [];
  const off = offset || new THREE.Vector3();
  for (let i = 0; i <= segments; i++) {
    const s = i / segments;
    grid[i] = [];
    for (let j = 0; j <= strips; j++) {
      const w = -1 + (2 * j) / strips;
      const b = base(w).clone().sub(off);
      const e = tip(w, base(w)).clone().sub(off);
      const p = b.clone().lerp(e, s);
      if (bow) {
        const d = bow(s, w);
        p.x += d.x; p.y += d.y; p.z += d.z;
      }
      grid[i][j] = p;
      positions.push(p.x, p.y, p.z);
      uvs.push(s, j / strips);
      aT.push(clamp(p.x + off.x + 0.5, 0, 1));
      aBaseDist.push(s);
      aSpan.push(w);
      aBasePos.push(b.x, b.y, b.z);
    }
  }
  const stride = strips + 1;
  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < strips; j++) {
      const a = i * stride + j, b = a + 1, c = a + stride, d = c + 1;
      indices.push(a, b, c, b, d, c);
    }
  }
  // normals by finite differences of the grid (oriented to +Z of the fin plane)
  for (let i = 0; i <= segments; i++) {
    for (let j = 0; j <= strips; j++) {
      const p0 = grid[Math.max(0, i - 1)][j], p1 = grid[Math.min(segments, i + 1)][j];
      const q0 = grid[i][Math.max(0, j - 1)], q1 = grid[i][Math.min(strips, j + 1)];
      const du = new THREE.Vector3().subVectors(p1, p0);
      const dv = new THREE.Vector3().subVectors(q1, q0);
      const n = new THREE.Vector3().crossVectors(dv, du).normalize();
      if (!isFinite(n.x)) n.set(0, 0, 1);
      normals.push(n.x, n.y, n.z);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('aT', new THREE.Float32BufferAttribute(aT, 1));
  geo.setAttribute('aBaseDist', new THREE.Float32BufferAttribute(aBaseDist, 1));
  geo.setAttribute('aSpan', new THREE.Float32BufferAttribute(aSpan, 1));
  geo.setAttribute('aBasePos', new THREE.Float32BufferAttribute(aBasePos, 3));
  geo.setIndex(indices);
  geo.computeBoundingSphere();
  return geo;
}

/** vertical midline fin (dorsal / anal / caudal): base and edge curves in XY */
export function createVerticalFin(shape, cfg) {
  const {
    side = 1,            // +1 dorsal, -1 anal
    t0 = 0.2, t1 = 0.8,
    height = () => 0.1,
    sweep = () => 0,
    inset = 0.004,
    segments = 22,
    strips = 18,
    fromTail = false,
  } = cfg;
  const base = (w) => {
    const u = (w + 1) / 2;
    const t = mix(t0, t1, u);
    const y = (side > 0 ? shape.topAt(t) : shape.bottomAt(t)) - side * inset;
    return new THREE.Vector3(t - 0.5, y, 0);
  };
  const tip = (w, b) => {
    const u = (w + 1) / 2;
    const h = height(u) * side;
    const sw = sweep(u);
    return new THREE.Vector3(b.x + sw, b.y + h, 0);
  };
  const bow = (s, w) => new THREE.Vector3(0, 0, Math.sin(s * Math.PI) * 0.006 + (w) * 0.003);
  return createFinGeometry({ base, tip, segments, strips, bow });
}

/** caudal fin: narrow peduncle fanning to a trailing edge; shape in XY plane */
export function createCaudalFin(shape, cfg) {
  const {
    x = 0.5,
    halfHeight = 0.11,
    peduncle = 0.035,
    len = 0.2,
    notch = 0,          // >0 gives a forked/lunate tail
    round = 0,          // >0 bows the trailing edge outward (rounded fan)
    moon = false,       // true = halfmoon, 180-degree arc
    arc = 0.0,          // extra span near the centre line
    segments = 24,
    strips = 22,
    tipCurve = () => 1,
  } = cfg;
  const base = (w) => new THREE.Vector3(x - 0.004, w * peduncle, 0);
  const tip = (w, b) => {
    if (moon) {
      // circular arc: the fin sweeps 90 deg above and below the peduncle
      const a = w * Math.PI * 0.5;
      const y = Math.sin(a) * halfHeight;
      const xr = Math.cos(a) * len;
      return new THREE.Vector3(x + 0.008 + xr, y, 0);
    }
    const y = w * halfHeight * (1 + arc * (1 - Math.abs(w)) * 0.4);
    const fork = notch * Math.pow(1 - Math.abs(w), 2.0);
    const bow = round * (1 - Math.pow(Math.abs(w), 2.2));
    const l = len * tipCurve((w + 1) / 2) + bow - fork;
    return new THREE.Vector3(x + l, y, 0);
  };
  const bow = (s, w) => new THREE.Vector3(-0.012 * Math.sin(s * Math.PI) * Math.abs(w), 0, Math.sin(s * Math.PI * 1.0) * 0.004);
  return createFinGeometry({ base, tip, segments, strips, bow });
}

/** paired fin built around a pivot (pectorals & pelvics flap in JS) */
export function createPairedFin(shape, cfg) {
  const {
    t = 0.22,
    elevation = 0.45,
    chord = 0.06,
    span = 0.09,
    droop = 0.03,
    sweep = 0.05,
    side = 1,
    segments = 12,
    strips = 12,
  } = cfg;
  const anchor = shape.surface(t, elevation);
  const pivot = new THREE.Vector3(t - 0.5, anchor.y, side * anchor.z);
  const base = (w) => {
    const u = (w + 1) / 2;
    return new THREE.Vector3(
      pivot.x + (u - 0.5) * chord * 1.4,
      pivot.y + (u - 0.5) * chord * 0.9 * side,
      pivot.z * 0.94,
    );
  };
  const tip = (w, b) => new THREE.Vector3(
    b.x + sweep,
    b.y - droop - Math.abs(w) * 0.012,
    b.z + side * span * (1 - Math.abs(w) * 0.35),
  );
  const bow = (s, w) => new THREE.Vector3(-0.01 * s * s, -0.006 * s * s, 0);
  const geo = createFinGeometry({ base, tip, segments, strips, bow, offset: pivot });
  return { geo, pivot };
}

/** eye: sphere + glossy cornea — the iris texture is painted equirectangular */
export function createEyeGeometry(radius) {
  return new THREE.SphereGeometry(radius, 32, 24);
}

/**
 * Puffer spines: sample the skin and return instances of (position, normal,
 * length, base radius). Skips the face and the fin bases.
 */
export function sampleSpines(shape, opts = {}) {
  const {
    count = 170,
    minT = 0.16, maxT = 0.95,
    minElevation = 0.08, maxElevation = 0.92,
    skipFront = 0.2,
  } = opts;
  const out = [];
  const golden = 2.399963229728653;
  for (let k = 0; k < count * 3 && out.length < count; k++) {
    const t = minT + (maxT - minT) * ((k * 0.6180339887498949) % 1);
    const e = minElevation + (maxElevation - minElevation) * ((k * 0.7548776662 + 0.31) % 1);
    if (t < skipFront) continue;
    // avoid the crest/dorsal + anal fin bases (|e-1| or |e-0| tiny)
    if (e > 0.93 || e < 0.07) continue;
    // avoid the eye / cheek region
    if (t < 0.3 && (e > 0.55 && e < 0.8)) {
      // keep cheeks sparse but not empty
      if (k % 3 !== 0) continue;
    }
    const theta = Math.acos(clamp(2 * e - 1, -1, 1)); // elevation -> ring angle
    const p = shape.section(t, theta);
    const pUp = shape.section(t, theta + 0.01);
    const pT = shape.section(Math.min(1, t + 0.01), theta);
    const n = new THREE.Vector3().subVectors(pUp, p).cross(new THREE.Vector3().subVectors(pT, p)).normalize();
    const center = new THREE.Vector3(p.x, shape.midAt(t), 0);
    if (n.dot(new THREE.Vector3().subVectors(p, center)) < 0) n.negate();
    // local body half-width at this station, for spine length variation
    const w = shape.width(t);
    const len = (0.018 + 0.022 * (0.5 + 0.5 * Math.sin(e * 9.0 + t * 12.0))) * (t > 0.85 ? 0.6 : 1);
    out.push({ position: p, normal: n, length: len, radius: w * 0.035 + 0.0016 });
  }
  return out;
}

// --- tiny helpers ----------------------------------------------------------
export function bump(u, power = 1) {
  // smooth 0->1->0 hump across the fin chord
  return Math.pow(Math.sin(Math.PI * clamp(u)), power);
}
