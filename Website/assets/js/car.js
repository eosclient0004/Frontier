/* ==========================================================================
   car.js — Autospace studio renderer
   A small hand-written WebGL renderer that draws the "autospace" hypercar
   (the vehicle from the Frontier HMI demo, rebuilt here as clean geometry)
   on a glossy studio floor. Two instances run on the page: the hero stage
   and the garage configurator. Drag to orbit; it idles back to a turntable.

   Everything is procedural — no models, no textures, no libraries.
   ========================================================================== */

const TAU = Math.PI * 2;

/* --------------------------------------------------------------- matrices */
const mat4 = {
  identity: () => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
  multiply(a, b) {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) {
      for (let r = 0; r < 4; r++) {
        let s = 0;
        for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
        o[c * 4 + r] = s;
      }
    }
    return o;
  },
  perspective(fovY, aspect, near, far) {
    const f = 1 / Math.tan(fovY / 2);
    const nf = 1 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, 2 * far * near * nf, 0,
    ]);
  },
  lookAt(eye, center, up = [0, 1, 0]) {
    const z = norm(sub(eye, center));
    const x = norm(cross(up, z));
    const y = cross(z, x);
    return new Float32Array([
      x[0], y[0], z[0], 0,
      x[1], y[1], z[1], 0,
      x[2], y[2], z[2], 0,
      -dot(x, eye), -dot(y, eye), -dot(z, eye), 1,
    ]);
  },
  translate(x, y, z) {
    const m = mat4.identity();
    m[12] = x; m[13] = y; m[14] = z;
    return m;
  },
  rotY(a) {
    const c = Math.cos(a), s = Math.sin(a);
    return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]);
  },
};

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a) => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/* ------------------------------------------------------------- geometry */
class Mesh {
  constructor() {
    this.verts = [];
    this.faces = [];
    this.map = new Map();
  }
  /** returns a welded vertex index */
  v(p) {
    const key = `${p[0].toFixed(3)},${p[1].toFixed(3)},${p[2].toFixed(3)}`;
    const hit = this.map.get(key);
    if (hit !== undefined) return hit;
    const i = this.verts.length / 3;
    this.verts.push(p[0], p[1], p[2]);
    this.map.set(key, i);
    return i;
  }
  tri(a, b, c) {
    const ia = this.v(a), ib = this.v(b), ic = this.v(c);
    if (ia === ib || ib === ic || ia === ic) return;
    this.faces.push(ia, ib, ic);
  }
  quad(a, b, c, d) {
    this.tri(a, b, c);
    this.tri(a, c, d);
  }
  /** box from centre + half extents, optional rotation about x (for spokes) */
  box(cx, cy, cz, hx, hy, hz, rotX = 0, rotZ = 0) {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      let x = (i & 1 ? 1 : -1) * hx;
      let y = (i & 2 ? 1 : -1) * hy;
      let z = (i & 4 ? 1 : -1) * hz;
      if (rotX) {
        const c = Math.cos(rotX), s = Math.sin(rotX);
        const ny = y * c - z * s, nz = y * s + z * c;
        y = ny; z = nz;
      }
      if (rotZ) {
        const c = Math.cos(rotZ), s = Math.sin(rotZ);
        const nx = x * c - y * s, ny = x * s + y * c;
        x = nx; y = ny;
      }
      pts.push([cx + x, cy + y, cz + z]);
    }
    const q = (a, b, c, d) => this.quad(pts[a], pts[b], pts[c], pts[d]);
    q(0, 2, 6, 4); q(1, 5, 7, 3);        // -x, +x
    q(0, 4, 5, 1); q(2, 3, 7, 6);        // -y, +y
    q(0, 1, 3, 2); q(4, 6, 7, 5);        // -z, +z
  }
  /** loft a closed tube through stations; each station = array of [x,y,z] */
  loft(stations, closedEnds = true) {
    const n = stations.length;
    const seg = stations[0].length;
    for (let s = 0; s < n - 1; s++) {
      const a = stations[s], b = stations[s + 1];
      for (let i = 0; i < seg; i++) {
        const j = (i + 1) % seg;
        this.quad(a[i], a[j], b[j], b[i]);
      }
    }
    if (!closedEnds) return;
    const first = stations[0], last = stations[n - 1];
    // fan-cap both ends around the station centroid
    const capOf = (ring) => {
      let cx = 0, cy = 0, cz = 0;
      for (const p of ring) { cx += p[0]; cy += p[1]; cz += p[2]; }
      return [cx / ring.length, cy / ring.length, cz / ring.length];
    };
    const c0 = capOf(first), c1 = capOf(last);
    for (let i = 0; i < seg; i++) {
      const j = (i + 1) % seg;
      this.tri(c0, first[j], first[i]);
      this.tri(c1, last[i], last[j]);
    }
  }
  build() {
    const vcount = this.verts.length / 3;
    const nor = new Float32Array(this.verts.length);
    for (let f = 0; f < this.faces.length; f += 3) {
      const a = this.faces[f] * 3, b = this.faces[f + 1] * 3, c = this.faces[f + 2] * 3;
      const p0 = [this.verts[a], this.verts[a + 1], this.verts[a + 2]];
      const p1 = [this.verts[b], this.verts[b + 1], this.verts[b + 2]];
      const p2 = [this.verts[c], this.verts[c + 1], this.verts[c + 2]];
      const n = cross(sub(p1, p0), sub(p2, p0));
      for (const idx of [a, b, c]) {
        nor[idx] += n[0]; nor[idx + 1] += n[1]; nor[idx + 2] += n[2];
      }
    }
    const data = new Float32Array(vcount * 6);
    for (let i = 0; i < vcount; i++) {
      const x = nor[i * 3], y = nor[i * 3 + 1], z = nor[i * 3 + 2];
      const l = Math.hypot(x, y, z) || 1;
      data[i * 6 + 0] = this.verts[i * 3];
      data[i * 6 + 1] = this.verts[i * 3 + 1];
      data[i * 6 + 2] = this.verts[i * 3 + 2];
      data[i * 6 + 3] = x / l;
      data[i * 6 + 4] = y / l;
      data[i * 6 + 5] = z / l;
    }
    return { data, index: new Uint16Array(this.faces) };
  }
}

/* superellipse point: u in [0,TAU), half width w, top hTop, bottom hBot */
function section(cx, cy, cz, w, hTop, hBot, expo = 2.4, seg = 40) {
  const ring = [];
  const e = 2 / expo;
  for (let i = 0; i < seg; i++) {
    const u = (i / seg) * TAU;
    const c = Math.cos(u), s = Math.sin(u);
    const x = Math.sign(c) * Math.pow(Math.abs(c), e) * w;
    const h = s >= 0 ? hTop : hBot;
    const y = Math.sign(s) * Math.pow(Math.abs(s), e) * h;
    ring.push([cx + x, cy + y, cz]);
  }
  return ring;
}

/* linear-then-smooth interpolation across a keyframe table */
function sampleKeys(keys, t, props) {
  if (t <= keys[0].t) return keys[0];
  const last = keys[keys.length - 1];
  if (t >= last.t) return last;
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t >= a.t && t <= b.t) {
      const k = smoothstep(a.t, b.t, t);
      const out = { t };
      for (const p of props) out[p] = lerp(a[p], b[p], k);
      return out;
    }
  }
  return last;
}

/* ---------------------------------------------------------- car profile */
/* Body cross-section, described the way a car is drawn side-on:
   ground clearance → sill → lower flank → fender flare → shoulder →
   flat deck (with a chamfer) → deck centre. Twenty points, roughly
   symmetric, walked counter-clockwise when seen from the tail. */
const SEC_POINTS = 19;

function bodySection(z, K) {
  const { w, yb, yf, ys, yd, dc } = K;
  const d = dc * (yd - ys);
  const ys2 = ys + d;                 // deck after the chamfer
  const half = [
    [w * 0.905, yb],                  // 0  floor edge
    [w * 0.965, yb + (yf - yb) * 0.30],
    [w, yf],                          // 2  fender flare (widest)
    [w * 0.990, yf + (ys - yf) * 0.45],
    [w * 0.962, ys - (ys - yf) * 0.12],
    [w * 0.905, ys],                  // 5  shoulder line
    [w * 0.868, ys2],                 // 6  deck chamfer
    [w * 0.74, yd],                   // 7  deck
    [w * 0.40, yd + 0.004],           // 8  deck, nearly flat
    [0, yd + 0.002],                  // 9  centre
  ];
  // walk up one side, back down the other, and close across the floor
  const ring = [];
  for (let i = 0; i < half.length; i++) ring.push([half[i][0], half[i][1], z]);
  for (let i = half.length - 2; i >= 0; i--) ring.push([-half[i][0], half[i][1], z]);
  return ring;
}

/* t 0 = nose, 1 = tail.
   w  half width · yb floor · yf fender flare · ys shoulder · yd deck · dc chamfer */
const BODY_KEYS = [
  { t: 0.000, w: 0.120, yb: 0.300, yf: 0.375, ys: 0.448, yd: 0.448, dc: 0.30 },
  { t: 0.012, w: 0.330, yb: 0.260, yf: 0.392, ys: 0.455, yd: 0.456, dc: 0.30 },
  { t: 0.022, w: 0.560, yb: 0.235, yf: 0.395, ys: 0.455, yd: 0.455, dc: 0.25 },
  { t: 0.030, w: 0.735, yb: 0.150, yf: 0.420, ys: 0.512, yd: 0.516, dc: 0.45 },
  { t: 0.090, w: 0.868, yb: 0.112, yf: 0.462, ys: 0.575, yd: 0.582, dc: 0.62 },
  { t: 0.180, w: 0.930, yb: 0.100, yf: 0.508, ys: 0.624, yd: 0.636, dc: 0.72 },
  { t: 0.300, w: 0.958, yb: 0.098, yf: 0.545, ys: 0.660, yd: 0.680, dc: 0.74 },
  { t: 0.430, w: 0.966, yb: 0.104, yf: 0.554, ys: 0.688, yd: 0.712, dc: 0.72 },
  { t: 0.560, w: 0.972, yb: 0.108, yf: 0.560, ys: 0.712, yd: 0.742, dc: 0.68 },
  { t: 0.680, w: 0.968, yb: 0.112, yf: 0.566, ys: 0.734, yd: 0.768, dc: 0.62 },
  { t: 0.780, w: 0.955, yb: 0.120, yf: 0.572, ys: 0.748, yd: 0.790, dc: 0.54 },
  { t: 0.870, w: 0.928, yb: 0.134, yf: 0.560, ys: 0.750, yd: 0.805, dc: 0.46 },
  { t: 0.945, w: 0.878, yb: 0.170, yf: 0.528, ys: 0.726, yd: 0.792, dc: 0.42 },
  { t: 0.990, w: 0.790, yb: 0.230, yf: 0.470, ys: 0.672, yd: 0.742, dc: 0.38 },
  { t: 0.998, w: 0.640, yb: 0.300, yf: 0.415, ys: 0.612, yd: 0.684, dc: 0.36 },
  { t: 1.000, w: 0.150, yb: 0.360, yf: 0.400, ys: 0.640, yd: 0.668, dc: 0.34 },
];

/* canopy keys: w half width · yb base · yt roof · dc chamfer */
const CABIN_KEYS = [
  { t: 0.00, w: 0.560, yb: 0.690, yt: 0.740, dc: 0.46 },
  { t: 0.06, w: 0.660, yb: 0.706, yt: 0.830, dc: 0.62 },
  { t: 0.16, w: 0.720, yb: 0.734, yt: 1.045, dc: 0.74 },
  { t: 0.30, w: 0.746, yb: 0.762, yt: 1.170, dc: 0.80 },
  { t: 0.44, w: 0.744, yb: 0.784, yt: 1.186, dc: 0.80 },
  { t: 0.58, w: 0.722, yb: 0.802, yt: 1.120, dc: 0.76 },
  { t: 0.74, w: 0.668, yb: 0.816, yt: 0.968, dc: 0.66 },
  { t: 0.88, w: 0.588, yb: 0.816, yt: 0.848, dc: 0.52 },
  { t: 1.00, w: 0.470, yb: 0.800, yt: 0.806, dc: 0.40 },
];

/* generic closed loft: profileAt(t) returns a ring of 2n points for z(t) */
function loftProfile(stations) {
  const mesh = new Mesh();
  const seg = stations[0].length;
  for (let s = 0; s < stations.length - 1; s++) {
    const a = stations[s], b = stations[s + 1];
    for (let i = 0; i < seg; i++) {
      const j = (i + 1) % seg;
      mesh.quad(a[i], a[j], b[j], b[i]);
    }
  }
  const cap = (ring, flip) => {
    let cx = 0, cy = 0, cz = 0;
    for (const p of ring) { cx += p[0]; cy += p[1]; cz += p[2]; }
    const c = [cx / ring.length, cy / ring.length, cz / ring.length];
    for (let i = 0; i < seg; i++) {
      const j = (i + 1) % seg;
      if (flip) mesh.tri(c, ring[j], ring[i]);
      else mesh.tri(c, ring[i], ring[j]);
    }
  };
  cap(stations[0], false);
  cap(stations[stations.length - 1], true);
  return mesh;
}

/* wheel: tread rings + sidewall annuli + 5-spoke rim, centred on the axle */
function wheel(tyre, rimMesh, cx, cz, radius = 0.372, halfWidth = 0.145, rimR = 0.252) {
  const seg = 26;
  const rings = [
    { r: radius - 0.03, x: cx - halfWidth },
    { r: radius, x: cx - halfWidth * 0.72 },
    { r: radius, x: cx + halfWidth * 0.72 },
    { r: radius - 0.03, x: cx + halfWidth },
  ];
  const mk = (ring) => {
    const pts = [];
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * TAU;
      pts.push([ring.x, AXLE + Math.cos(a) * ring.r, cz + Math.sin(a) * ring.r]);
    }
    return pts;
  };
  const tread = rings.map(mk);
  for (let s = 0; s < tread.length - 1; s++) {
    for (let i = 0; i < seg; i++) {
      const j = (i + 1) % seg;
      tyre.quad(tread[s][i], tread[s][j], tread[s + 1][j], tread[s + 1][i]);
    }
  }

  for (const side of [-1, 1]) {
    const xOut = cx + side * halfWidth;
    const xIn = cx + side * (halfWidth - 0.035);
    const outer = rings[side < 0 ? 0 : 3];
    const ringA = [], ringB = [], ringC = [];
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * TAU;
      ringA.push([xOut, AXLE + Math.cos(a) * outer.r, cz + Math.sin(a) * outer.r]);
      ringB.push([xOut, AXLE + Math.cos(a) * (rimR + 0.038), cz + Math.sin(a) * (rimR + 0.038)]);
      ringC.push([xIn, AXLE + Math.cos(a) * rimR, cz + Math.sin(a) * rimR]);
    }
    for (let i = 0; i < seg; i++) {
      const j = (i + 1) % seg;
      tyre.quad(ringA[i], ringA[j], ringB[j], ringB[i]);
      tyre.quad(ringB[i], ringB[j], ringC[j], ringC[i]);
    }

    const xRim = cx + side * (halfWidth - 0.020);
    const faceRing = [];
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * TAU;
      faceRing.push([xRim, AXLE + Math.cos(a) * rimR, cz + Math.sin(a) * rimR]);
    }
    const hub = [xRim, AXLE, cz];
    for (let i = 0; i < seg; i++) {
      const j = (i + 1) % seg;
      rimMesh.tri(hub, faceRing[i], faceRing[j]);
    }
    const spokes = 5;
    for (let s = 0; s < spokes; s++) {
      const a = (s / spokes) * TAU;
      rimMesh.box(
        xRim + side * 0.014,
        AXLE + Math.cos(a) * (rimR * 0.46),
        cz + Math.sin(a) * (rimR * 0.46),
        0.011,
        0.026,
        rimR * 0.44,
        0,
        -a + Math.PI / 2
      );
    }
    rimMesh.box(xRim + side * 0.002, AXLE, cz, 0.016, 0.055, 0.055);
  }
}

const LEN = 4.34;
const Z0 = -LEN / 2;
const AXLE = 0.372;

function buildCar() {
  const paint = new Mesh();
  const glass = new Mesh();
  const trim = new Mesh();
  const rubber = new Mesh();
  const metal = new Mesh();
  const lamp = new Mesh();
  const accent = new Mesh();

  /* ---- main body shell ---- */
  const bodyStations = [];
  const NSEG = 56;
  for (let i = 0; i < NSEG; i++) {
    const t = i / (NSEG - 1);
    const K = sampleKeys(BODY_KEYS, t, ['w', 'yb', 'yf', 'ys', 'yd', 'dc']);
    bodyStations.push(bodySection(Z0 + t * LEN, K));
  }
  const body = loftProfile(bodyStations);
  paint.verts.push(...body.verts);
  paint.faces.push(...body.faces);

  /* ---- canopy ---- */
  const zcStart = Z0 + LEN * 0.225;
  const zcEnd = Z0 + LEN * 0.855;
  const cabStations = [];
  const CSEG = 26;
  for (let i = 0; i < CSEG; i++) {
    const t = i / (CSEG - 1);
    const K = sampleKeys(CABIN_KEYS, t, ['w', 'yb', 'yt', 'dc']);
    const z = zcStart + t * (zcEnd - zcStart);
    const d = (K.dc || 0.6) * (K.yt - K.yb);
    const half = [
      [K.w * 0.90, K.yb],
      [K.w, K.yb + (K.yt - K.yb) * 0.28],
      [K.w * 0.985, K.yt - (K.yt - K.yb) * 0.28],
      [K.w * 0.895, K.yt - d],
      [K.w * 0.70, K.yt],
      [0, K.yt + 0.002],
    ];
    const ring = [];
    for (let k = 0; k < half.length; k++) ring.push([half[k][0], half[k][1], z]);
    for (let k = half.length - 2; k >= 0; k--) ring.push([-half[k][0], half[k][1], z]);
    cabStations.push(ring);
  }
  const canopy = loftProfile(cabStations);
  glass.verts.push(...canopy.verts);
  glass.faces.push(...canopy.faces);

  /* ---- painted spine over the canopy: a thin roof strip ---- */
  const spine = [];
  for (let i = 0; i < 24; i++) {
    const t = i / 23;
    const K = sampleKeys(CABIN_KEYS, Math.min(0.96, 0.02 + t * 0.93), ['w', 'yb', 'yt', 'dc']);
    const z = zcStart + 0.02 + t * (zcEnd - zcStart - 0.06);
    const yt = K.yt + 0.006;
    const w = K.w * 0.13;
    spine.push([[-w, yt - 0.010, z], [-w * 0.6, yt, z], [w * 0.6, yt, z], [w, yt - 0.010, z]]);
  }
  for (let s = 0; s < spine.length - 1; s++) {
    for (let i = 0; i < 3; i++) {
      paint.quad(spine[s][i], spine[s][i + 1], spine[s + 1][i + 1], spine[s + 1][i]);
    }
  }

  /* ---- splitter, skirts, diffuser ---- */
  trim.box(0, 0.082, Z0 + 0.30, 0.700, 0.012, 0.16);
  trim.box(0, 0.094, Z0 + 0.44, 0.720, 0.010, 0.07);
  for (const sx of [-1, 1]) {
    trim.box(sx * 0.945, 0.118, 0.15, 0.028, 0.042, 1.42);
  }
  for (let i = -2; i <= 2; i++) {
    trim.box(i * 0.29, 0.115, Z0 + LEN - 0.30, 0.014, 0.062, 0.155);
  }
  trim.box(0, 0.090, Z0 + LEN - 0.20, 0.760, 0.018, 0.05);
  // nose grille + lower intakes
  trim.box(0, 0.232, Z0 + 0.020, 0.30, 0.038, 0.018);
  for (const sx of [-1, 1]) {
    trim.box(sx * 0.47, 0.228, Z0 + 0.052, 0.140, 0.046, 0.020, 0, sx * 0.16);
    trim.box(sx * 0.80, 0.28, Z0 + 0.16, 0.045, 0.05, 0.10);
  }

  /* ---- rear wing ---- */
  const wingY = 1.012, wingZ = Z0 + LEN - 0.32;
  paint.box(0, wingY, wingZ, 0.845, 0.020, 0.175, 0.10);
  paint.box(0, wingY - 0.006, wingZ + 0.163, 0.845, 0.008, 0.030, 0.10);
  for (const sx of [-1, 1]) {
    trim.box(sx * 0.545, wingY - 0.115, wingZ + 0.02, 0.018, 0.105, 0.05);
    // endplate
    trim.box(sx * 0.855, wingY + 0.01, wingZ, 0.008, 0.045, 0.19);
  }
  // rear deck louvres
  for (let i = 0; i < 3; i++) {
    trim.box(0, 0.792 - i * 0.014, Z0 + LEN - 0.52 - i * 0.10, 0.40 - i * 0.05, 0.005, 0.024);
  }

  /* ---- lamps ---- */
  lamp.box(0, 0.700, Z0 + LEN - 0.022, 0.545, 0.014, 0.014);       // rear light bar
  for (const sx of [-1, 1]) {
    lamp.box(sx * 0.470, 0.700, Z0 + LEN - 0.068, 0.075, 0.010, 0.040); // rear spurs
    lamp.box(sx * 0.360, 0.500, Z0 + 0.092, 0.135, 0.009, 0.011, 0, sx * 0.12); // DRL blade
    lamp.box(sx * 0.62, 0.455, Z0 + 0.175, 0.045, 0.007, 0.045, 0, sx * 0.1);   // DRL pixel
  }
  // floor signature + brake callipers
  accent.box(0, 0.052, Z0 + LEN / 2, 0.26, 0.006, 1.15);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      accent.box(sx * 0.80, AXLE - 0.03, sz * 1.30, 0.026, 0.05, 0.07);
    }
  }

  /* ---- wheels ---- */
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      wheel(rubber, metal, sx * 0.868, sz * 1.30, 0.372, 0.155);
      accent.box(sx * 1.007, AXLE, sz * 1.30, 0.004, 0.019, 0.019);
    }
  }

  /* ---- interior hint: two seats visible through the glass ---- */
  for (const sx of [-1, 1]) {
    trim.box(sx * 0.30, 0.78, 0.05, 0.16, 0.06, 0.20);
    trim.box(sx * 0.30, 0.90, 0.24, 0.14, 0.13, 0.035, -0.16);
  }

  const bake = (mesh, mat, wheel = false) => {
    const g = mesh.build();
    return { data: g.data, index: g.index, mat, wheel };
  };

  return [
    bake(paint, MATS.paint),
    bake(glass, MATS.glass),
    bake(trim, MATS.trim),
    bake(rubber, MATS.rubber, true),
    bake(metal, MATS.rim, true),
    bake(lamp, MATS.lamp),
    bake(accent, MATS.accent),
  ];
}

const MATS = {
  paint: { color: [0.115, 0.125, 0.128], metal: 0.74, rough: 0.22, emis: 0, fres: 0.55 },
  glass: { color: [0.020, 0.028, 0.030], metal: 0.10, rough: 0.05, emis: 0, fres: 1.6 },
  trim: { color: [0.026, 0.028, 0.029], metal: 0.35, rough: 0.55, emis: 0, fres: 0.2 },
  rubber: { color: [0.020, 0.021, 0.022], metal: 0.0, rough: 0.95, emis: 0, fres: 0.015 },
  rim: { color: [0.40, 0.42, 0.425], metal: 1.0, rough: 0.26, emis: 0, fres: 0.4 },
  lamp: { color: [0.26, 1.0, 0.56], metal: 0.0, rough: 0.3, emis: 2.6, fres: 0 },
  accent: { color: [0.24, 0.96, 0.56], metal: 0.0, rough: 0.4, emis: 1.5, fres: 0 },
};

/* ------------------------------------------------------------- shaders */
const VS = `
precision highp float;
attribute vec3 aPos;
attribute vec3 aNor;
uniform mat4 uProj, uView, uModel;
varying vec3 vWorld, vNormal;
void main() {
  vec4 w = uModel * vec4(aPos, 1.0);
  vWorld = w.xyz;
  vNormal = mat3(uModel) * aNor;
  gl_Position = uProj * uView * w;
}`;

const FS = `
precision highp float;
varying vec3 vWorld, vNormal;
uniform vec3 uCam;
uniform vec4 uColor;   // rgb base, a = fresnel boost
uniform vec4 uMat;     // x metal, y rough, z emissive, w unused
uniform vec3 uAccent;

const float PI = 3.14159265;

vec3 sRGBToLinear(vec3 c) { return pow(max(c, 0.0), vec3(2.2)); }

vec3 envColor(vec3 R) {
  vec3 ground = vec3(0.010, 0.013, 0.012);
  vec3 horizon = vec3(0.36, 0.39, 0.39);
  vec3 sky = vec3(0.13, 0.15, 0.15);
  vec3 c = mix(ground, horizon, smoothstep(-0.30, 0.10, R.y));
  c = mix(c, sky, smoothstep(0.10, 0.85, R.y));

  // long studio softbox overhead
  float band = exp(-pow((R.y - 0.42) * 3.4, 2.0));
  c += vec3(1.0, 1.0, 0.98) * band * 0.55 * smoothstep(-0.6, 0.7, -R.z);

  // thin green strip from behind: this is the accent the whole site is built on
  float strip = exp(-pow((R.y - 0.02) * 9.0, 2.0)) * smoothstep(0.0, 0.85, R.z);
  c += uAccent * strip * 1.35;
  float low = exp(-pow((R.y + 0.11) * 10.0, 2.0)) * smoothstep(0.1, 0.9, R.z);
  c += uAccent * low * 0.35;
  return c;
}

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(uCam - vWorld);
  if (dot(N, V) < 0.0) N = -N;

  float rough = max(uMat.y, 0.03);
  float metal = uMat.x;
  vec3 base = sRGBToLinear(uColor.rgb);

  vec3 L1 = normalize(vec3(-0.45, 0.95, 0.55));
  vec3 L2 = normalize(vec3(0.65, 0.30, -0.72));
  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);

  float ndl = max(dot(N, L1), 0.0);
  float ndl2 = max(dot(N, L2), 0.0);

  float shin = mix(6.0, 340.0, pow(1.0 - rough, 2.2));
  float spec1 = pow(max(dot(N, H1), 0.0), shin) * (0.9 + metal * 1.4);
  float spec2 = pow(max(dot(N, H2), 0.0), shin) * 0.45;

  vec3 R = reflect(-V, N);
  vec3 env = envColor(R);
  vec3 F0 = mix(vec3(0.045), base, metal);
  float fres = pow(1.0 - max(dot(N, V), 0.0), 4.0);

  vec3 tint = mix(vec3(1.0), base * 2.4, metal * 0.55);
  vec3 col = base * (0.16 + 0.84 * ndl) * (1.0 - metal * 0.55);
  col += env * F0 * (1.0 - rough * 0.45);
  col += tint * spec1 * mix(1.0, 0.45, rough);
  col += uAccent * spec2 * 0.35 * (0.4 + (1.0 - rough));
  col += (vec3(0.75, 0.85, 0.80) + uAccent * 0.4) * fres * uColor.a * 0.35;
  col += base * ndl2 * 0.10;

  // emissive parts
  vec3 em = sRGBToLinear(uColor.rgb) * uMat.z;
  col += em;
  col += em * fres * 2.2;

  // tonemap + gamma
  col *= 1.05;
  col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));

  // feather the very bottom so the car never looks pasted on
  gl_FragColor = vec4(col, 1.0);
}`;

const SHADOW_VS = `
precision highp float;
attribute vec2 aPos;
uniform mat4 uProj, uView;
uniform mat4 uModel;
varying vec2 vUv;
void main() {
  vUv = aPos;
  vec4 w = uModel * vec4(aPos.x, 0.0, aPos.y, 1.0);
  gl_Position = uProj * uView * w;
}`;

const SHADOW_FS = `
precision highp float;
varying vec2 vUv;
void main() {
  float d = length(vUv);
  float a = smoothstep(1.0, 0.05, d) * 0.72;
  float core = smoothstep(0.55, 0.0, d) * 0.32;
  gl_FragColor = vec4(0.0, 0.0, 0.0, a + core);
}`;

/* ------------------------------------------------------------- renderer */
function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn('shader', gl.getShaderInfoLog(s));
    return null;
  }
  return s;
}

function program(gl, vs, fs) {
  const p = gl.createProgram();
  const v = compile(gl, gl.VERTEX_SHADER, vs);
  const f = compile(gl, gl.FRAGMENT_SHADER, fs);
  if (!v || !f) return null;
  gl.attachShader(p, v);
  gl.attachShader(p, f);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    console.warn('link', gl.getProgramInfoLog(p));
    return null;
  }
  return p;
}

const PAINT_PRESETS = {
  obsidian: '#0d0f0e',
  graphite: '#2b3033',
  titanium: '#767d7c',
  mineral: '#d9dcd5',
  signal: '#3df58e',
};

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export function createCarScene(canvas, opts = {}) {
  const state = {
    paint: opts.paint || PAINT_PRESETS.obsidian,
    finish: opts.finish || 'Gloss',
    yaw: 0,
    elevation: 0.19,
    lift: 0,
    autoSpin: opts.autoSpin !== false,
  };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' }) ||
             canvas.getContext('experimental-webgl', { antialias: true, alpha: true });

  if (!gl) return fallback(canvas, state);

  const prog = program(gl, VS, FS);
  if (!prog) return fallback(canvas, state);
  const shadowProg = program(gl, SHADOW_VS, SHADOW_FS);

  const loc = {
    aPos: gl.getAttribLocation(prog, 'aPos'),
    aNor: gl.getAttribLocation(prog, 'aNor'),
    uProj: gl.getUniformLocation(prog, 'uProj'),
    uView: gl.getUniformLocation(prog, 'uView'),
    uModel: gl.getUniformLocation(prog, 'uModel'),
    uCam: gl.getUniformLocation(prog, 'uCam'),
    uColor: gl.getUniformLocation(prog, 'uColor'),
    uMat: gl.getUniformLocation(prog, 'uMat'),
    uAccent: gl.getUniformLocation(prog, 'uAccent'),
  };
  const shadowLoc = shadowProg ? {
    aPos: gl.getAttribLocation(shadowProg, 'aPos'),
    uProj: gl.getUniformLocation(shadowProg, 'uProj'),
    uView: gl.getUniformLocation(shadowProg, 'uView'),
    uModel: gl.getUniformLocation(shadowProg, 'uModel'),
  } : null;

  // upload meshes
  const meshes = buildCar().map((m) => {
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, m.data, gl.STATIC_DRAW);
    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.index, gl.STATIC_DRAW);
    return { ...m, vbo, ibo, count: m.index.length };
  });

  // shadow disc
  const shadowData = new Float32Array([
    -1, -1, 1, -1, 1, 1,
    -1, -1, 1, 1, -1, 1,
  ]);
  const shadowVbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, shadowVbo);
  gl.bufferData(gl.ARRAY_BUFFER, shadowData, gl.STATIC_DRAW);

  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  // colour tween
  let paintFrom = hexToRgb(state.paint);
  let paintTo = hexToRgb(state.paint);
  let paintT = 1;
  let targetRough = 0.22;
  let liftNow = 0;
  let liftTarget = 0;

  let now = performance.now();
  let last = now;
  let spin = opts.startAngle || 0.6;
  let spinVel = 0;
  let dragging = false;
  let dirty = true;
  let visible = true;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      dirty = true;
    }
  }

  function draw() {
    resize();
    const w = canvas.width, h = canvas.height;
    const aspect = w / h;
    gl.viewport(0, 0, w, h);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    const fov = 0.46;
    const t = Math.tan(fov / 2);
    const dist = Math.max(5.2 / (2 * t * aspect), 3.2 / (2 * t));
    const elev = state.elevation;
    const eye = [
      Math.sin(spin) * Math.cos(elev) * dist,
      0.62 + Math.sin(elev) * dist,
      Math.cos(spin) * Math.cos(elev) * dist,
    ];
    const proj = mat4.perspective(fov, aspect, 0.5, 60);
    const view = mat4.lookAt(eye, [0, 0.60, 0]);
    const model = mat4.identity();
    const bodyModel = liftNow !== 0 ? mat4.translate(0, liftNow, 0) : model;

    // ---- contact shadow
    if (shadowProg) {
      gl.useProgram(shadowProg);
      gl.disable(gl.DEPTH_TEST);
      gl.uniformMatrix4fv(shadowLoc.uProj, false, proj);
      gl.uniformMatrix4fv(shadowLoc.uView, false, view);
      const sm = mat4.translate(0, 0.004, 0.05);
      const sm2 = mat4.multiply(sm, new Float32Array([2.35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3.05, 0, 0, 0, 0, 1]));
      gl.uniformMatrix4fv(shadowLoc.uModel, false, sm2);
      gl.bindBuffer(gl.ARRAY_BUFFER, shadowVbo);
      gl.enableVertexAttribArray(shadowLoc.aPos);
      gl.vertexAttribPointer(shadowLoc.aPos, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      gl.enable(gl.DEPTH_TEST);
    }

    // ---- car
    gl.useProgram(prog);
    gl.uniformMatrix4fv(loc.uProj, false, proj);
    gl.uniformMatrix4fv(loc.uView, false, view);
    gl.uniform3fv(loc.uCam, new Float32Array(eye));
    gl.uniform3fv(loc.uAccent, new Float32Array([0.24, 0.96, 0.56]));

    for (const m of meshes) {
      const isPaint = m.mat === MATS.paint;
      gl.uniformMatrix4fv(loc.uModel, false, m.wheel ? model : bodyModel);
      const color = isPaint ? paintColor() : m.mat.color;
      gl.uniform4f(loc.uColor, color[0], color[1], color[2], m.mat.fres);
      gl.uniform4f(loc.uMat, m.mat.metal, isPaint ? targetRough : m.mat.rough, m.mat.emis, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, m.vbo);
      gl.enableVertexAttribArray(loc.aPos);
      gl.vertexAttribPointer(loc.aPos, 3, gl.FLOAT, false, 24, 0);
      gl.enableVertexAttribArray(loc.aNor);
      gl.vertexAttribPointer(loc.aNor, 3, gl.FLOAT, false, 24, 12);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ibo);
      gl.drawElements(gl.TRIANGLES, m.count, gl.UNSIGNED_SHORT, 0);
    }
  }

  function paintColor() {
    if (paintT < 1) {
      const k = paintT;
      return [
        lerp(paintFrom[0], paintTo[0], k),
        lerp(paintFrom[1], paintTo[1], k),
        lerp(paintFrom[2], paintTo[2], k),
      ];
    }
    return paintTo;
  }

  function tick(ts) {
    const dt = Math.min(0.05, (ts - last) / 1000 || 0.016);
    last = ts;
    if (!dragging) {
      spinVel *= 0.94;
      spin += spinVel * dt + (state.autoSpin && !reduced ? dt * 0.16 : 0);
    }
    if (paintT < 1) paintT = Math.min(1, paintT + dt * 2.6);
    if (Math.abs(liftTarget - liftNow) > 0.0002) {
      liftNow += (liftTarget - liftNow) * Math.min(1, dt * 9);
      if (Math.abs(liftTarget - liftNow) < 0.0002) liftNow = liftTarget;
      dirty = true;
    }

    const moving = dragging || Math.abs(spinVel) > 0.0005 || (state.autoSpin && !reduced) || paintT < 1;
    if (visible && (moving || dirty)) {
      draw();
      dirty = false;
    }
    requestAnimationFrame(tick);
  }

  /* ---- interaction ---- */
  let px = 0, py = 0, lastMove = 0;
  const onDown = (e) => {
    dragging = true;
    px = e.clientX; py = e.clientY;
    lastMove = performance.now();
    canvas.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - px;
    const dy = e.clientY - py;
    px = e.clientX; py = e.clientY;
    const dt = Math.max(8, performance.now() - lastMove) / 1000;
    lastMove = performance.now();
    spin -= dx * 0.0075;
    spinVel = -dx * 0.0075 / dt * 0.55;
    state.elevation = clamp(state.elevation + dy * 0.0035, -0.03, 0.52);
    dirty = true;
  };
  const onUp = () => { dragging = false; };

  canvas.addEventListener('pointerdown', onDown);
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) dirty = true;
    }, { threshold: 0.01 });
    io.observe(canvas);
  }

  requestAnimationFrame(tick);

  return {
    state,
    setPaint(hex) {
      if (!hex || hex === state.paint) return;
      paintFrom = paintColor();
      paintTo = hexToRgb(hex);
      paintT = 0;
      state.paint = hex;
      dirty = true;
    },
    setFinish(name) {
      targetRough = name === 'Gloss' ? 0.22 : name === 'Satin' ? 0.40 : name === 'Matte' ? 0.72 : 0.16;
      state.finish = name;
      dirty = true;
    },
    setLift(metres) {
      liftTarget = clamp(metres, -0.05, 0.05);
      dirty = true;
    },
    nudge(deg) {
      spinVel += (deg * Math.PI) / 180;
    },
    destroy() {
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    },
  };
}

/* ------------------------------------------------------------- fallback */
function fallback(canvas, state) {
  const g = canvas.getContext('2d');
  const draw = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = (canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr)));
    const h = (canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr)));
    g.clearRect(0, 0, w, h);
    const cx = w / 2, ground = h * 0.72, L = Math.min(w * 0.78, 720), H = L * 0.26;
    g.save();
    g.fillStyle = 'rgba(0,0,0,0.55)';
    g.beginPath();
    g.ellipse(cx, ground + 8, L * 0.52, H * 0.19, 0, 0, TAU);
    g.fill();
    const c = state.paint;
    const grad = g.createLinearGradient(0, ground - H, 0, ground);
    grad.addColorStop(0, c);
    grad.addColorStop(1, 'rgba(0,0,0,0.9)');
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(cx - L / 2, ground - H * 0.1);
    g.quadraticCurveTo(cx - L * 0.46, ground - H * 0.62, cx - L * 0.16, ground - H * 0.74);
    g.quadraticCurveTo(cx - L * 0.04, ground - H * 1.28, cx + L * 0.1, ground - H * 1.24);
    g.quadraticCurveTo(cx + L * 0.3, ground - H * 0.98, cx + L * 0.42, ground - H * 0.5);
    g.lineTo(cx + L / 2, ground - H * 0.1);
    g.closePath();
    g.fill();
    g.strokeStyle = 'rgba(61,245,142,0.75)';
    g.lineWidth = 2 * dpr;
    g.beginPath();
    g.moveTo(cx - L * 0.12, ground - H * 0.52);
    g.lineTo(cx + L * 0.34, ground - H * 0.52);
    g.stroke();
    for (const sx of [-0.31, 0.33]) {
      g.fillStyle = 'rgba(10,11,12,0.95)';
      g.beginPath();
      g.arc(cx + L * sx, ground - H * 0.1, H * 0.3, 0, TAU);
      g.fill();
    }
    g.restore();
  };
  draw();
  window.addEventListener('resize', draw);
  return {
    state,
    setPaint(hex) { state.paint = hex; draw(); },
    setFinish() {},
    nudge() {},
    destroy() { window.removeEventListener('resize', draw); },
  };
}

export { PAINT_PRESETS };
