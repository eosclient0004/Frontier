import { Matrix4, Vector3 } from 'three';
import { Builder, BuildOpt } from '../core/geom';
import { RNG, clamp } from '../core/rng';

/**
 * Architectural & MEP component kit.
 *
 * Every function writes geometry into the shared Builder, so thousands of pipes,
 * desks, turbines and trees end up in a handful of merged draw calls.
 */

export type Opt = BuildOpt;

const V = (x: number, y: number, z: number) => new Vector3(x, y, z);
const RX = (a: number) => new Matrix4().makeRotationX(a);
const RZ = (a: number) => new Matrix4().makeRotationZ(a);
const RY = (a: number) => new Matrix4().makeRotationY(a);

// ============================================================ MEP systems

/** Pipe run through waypoints, with cast elbows at every change of direction. */
export function pipeRun(b: Builder, mat: string, pts: Vector3[], r: number, opt: Opt = {}, seg = 8) {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], c = pts[i + 1];
    if (a.distanceTo(c) < 1e-3) continue;
    b.pipe(mat, a, c, r, seg, opt);
    // flanges every ~3.2m
    const len = a.distanceTo(c);
    const dir = new Vector3().subVectors(c, a).normalize();
    const n = Math.max(1, Math.floor(len / 3.2));
    for (let k = 1; k < n; k++) {
      const p = new Vector3().lerpVectors(a, c, k / n);
      b.pipe(mat, p.clone().addScaledVector(dir, -0.05), p.clone().addScaledVector(dir, 0.05), r * 1.22, seg, opt);
    }
    if (i > 0) b.sphere(mat, r * 1.18, a.x, a.y, a.z, opt, 8);
  }
  const last = pts[pts.length - 1];
  b.sphere(mat, r * 1.1, last.x, last.y, last.z, opt, 8);
}

/** Rectangular duct run: galvanised box segments with joint flanges. */
export function ductRun(b: Builder, pts: Vector3[], w: number, h: number, opt: Opt = {}, mat = 'duct') {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], c = pts[i + 1];
    const len = a.distanceTo(c);
    if (len < 1e-3) continue;
    const dir = new Vector3().subVectors(c, a).normalize();
    const vertical = Math.abs(dir.y) > 0.9;
    const up = vertical ? V(0, 0, 1) : V(0, 1, 0);
    const xAxis = dir.clone();
    const zAxis = new Vector3().crossVectors(xAxis, up).normalize();
    const yAxis = new Vector3().crossVectors(zAxis, xAxis).normalize();
    const mid = new Vector3().addVectors(a, c).multiplyScalar(0.5);
    const basis = new Matrix4().makeBasis(xAxis, yAxis, zAxis).setPosition(mid);
    // segment slightly short so joints read
    b.boxM(mat, len, h, w, basis.clone().multiply(new Matrix4().makeScale(0.995, 1, 1)), opt);
    const n = Math.max(1, Math.round(len / 2.4));
    for (let k = 1; k < n; k++) {
      const p = new Vector3().lerpVectors(a, c, k / n);
      const m = new Matrix4().makeBasis(xAxis, yAxis, zAxis).setPosition(p);
      b.boxM(mat, 0.05, h * 1.08, w * 1.06, m, opt);
    }
    if (i > 0) {
      b.boxM(mat, h, h, w, new Matrix4().makeBasis(up, xAxis, zAxis).setPosition(a), opt);
    }
  }
}

/** Fire sprinkler branch line with pendant heads. */
export function sprinklerLine(b: Builder, a: Vector3, c: Vector3, opt: Opt = {}) {
  b.pipe('pipeRed', a, c, 0.045, 6, opt);
  const len = a.distanceTo(c);
  const dir = new Vector3().subVectors(c, a).normalize();
  const n = Math.max(1, Math.round(len / 3.4));
  for (let i = 1; i < n; i++) {
    const p = new Vector3().lerpVectors(a, c, i / n);
    b.cyl('pipeRed', 0.02, 0.02, 0.15, p.x, p.y - 0.08, p.z, opt, 6);
    b.cyl('metal', 0.06, 0.03, 0.06, p.x, p.y - 0.17, p.z, opt, 6);
  }
}

/** Cable tray (perforated U-channel). */
export function cableTray(b: Builder, a: Vector3, c: Vector3, w: number, opt: Opt = {}) {
  const len = a.distanceTo(c);
  if (len < 0.01) return;
  const dir = new Vector3().subVectors(c, a).normalize();
  const mid = new Vector3().addVectors(a, c).multiplyScalar(0.5);
  const xAxis = dir;
  const up = Math.abs(dir.y) > 0.9 ? V(0, 0, 1) : V(0, 1, 0);
  const zAxis = new Vector3().crossVectors(xAxis, up).normalize();
  const yAxis = new Vector3().crossVectors(zAxis, xAxis).normalize();
  const m = new Matrix4().makeBasis(xAxis, yAxis, zAxis).setPosition(mid);
  b.boxM('conduit', len, 0.03, w, m, opt);
  b.boxM('conduit', len, 0.09, 0.02, m.clone().multiply(new Matrix4().makeTranslation(0, 0.05, w / 2)), opt);
  b.boxM('conduit', len, 0.09, 0.02, m.clone().multiply(new Matrix4().makeTranslation(0, 0.05, -w / 2)), opt);
}

/** Round HVAC / chilled water pipe with insulation lagging. */
export function insulatedPipe(b: Builder, a: Vector3, c: Vector3, r: number, opt: Opt = {}) {
  b.pipe('insulation', a, c, r * 1.35, 8, opt);
  const len = a.distanceTo(c);
  if (len > 2.4) {
    const dir = new Vector3().subVectors(c, a);
    for (let t = 1.2; t < len; t += 2.4) {
      const p = a.clone().addScaledVector(dir.clone().normalize(), t);
      b.sphere('metal', r * 1.38, p.x, p.y, p.z, opt, 6);
    }
  }
}

// ============================================================ vertical circulation

export interface StairSpec {
  x: number; y: number; z: number;
  width: number; run: number; rise: number; steps: number;
  dirZ: 1 | -1;
  opt?: Opt;
}

/** Straight stair flight with stringers, treads and handrails. */
export function stairFlight(b: Builder, s: StairSpec) {
  const o = s.opt ?? {};
  const { x, y, z, width, run, rise, steps, dirZ } = s;
  for (let i = 0; i < steps; i++) {
    const zc = z + dirZ * (i * run + run / 2);
    const yc = y + i * rise;
    b.box('concreteLight', width, rise, run, x, yc + rise / 2, zc, o);
    // nosing strip
    b.box('metal', width, 0.02, 0.03, x, yc + rise + 0.01, zc - dirZ * run / 2, o);
  }
  const totalRun = run * steps;
  const totalRise = rise * steps;
  const ang = Math.atan2(totalRise, totalRun);
  const slopeLen = Math.hypot(totalRun, totalRise);
  const midZ = z + (dirZ * totalRun) / 2;
  const midY = y + totalRise / 2 - 0.16;
  const sloped = new Matrix4().makeRotationX(-dirZ * ang);
  for (const side of [-1, 1]) {
    const px = x + side * (width / 2 - 0.04);
    // steel stringer
    b.boxM('metal', 0.06, 0.34, slopeLen + 0.08, new Matrix4().makeTranslation(px, midY, midZ).multiply(sloped.clone()), o);
    // handrail
    b.boxM('metal', 0.035, 0.035, slopeLen, new Matrix4().makeTranslation(px, midY + 1.05, midZ).multiply(sloped.clone()), o);
    for (let i = 0; i <= 3; i++) {
      const t = i / 3;
      const py = y + totalRise * t;
      const pz = z + dirZ * totalRun * t;
      b.cyl('metal', 0.016, 0.016, 0.92, px, py + 0.62, pz, o, 5);
    }
  }
  // guard at the top landing
  b.box('metal', width, 0.04, 0.04, x, y + totalRise + 1.05, z + dirZ * totalRun, o);
}

/** Escalator with truss, steps, glass balustrades and handrails. */
export function escalator(
  b: Builder,
  x: number, y: number, z: number,
  dirZ: 1 | -1,
  totalRise: number, totalRun: number, width: number,
  opt: Opt = {},
) {
  const ang = Math.atan2(totalRise, totalRun);
  const slope = Math.hypot(totalRise, totalRun);
  const midZ = z + dirZ * totalRun / 2;
  const midY = y + totalRise / 2;
  const body = new Matrix4().makeTranslation(x, midY - 0.32, midZ).multiply(new Matrix4().makeRotationX(-dirZ * ang));
  b.boxM('metalDark', width + 0.16, 0.62, slope + 0.4, body, opt);
  // steps
  const n = Math.max(8, Math.round(slope / 0.42));
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const sz = z + dirZ * totalRun * t;
    const sy = y + totalRise * t;
    b.box('metal', width - 0.2, 0.06, 0.34, x, sy + 0.02, sz, opt);
  }
  // glass sides + hand rail
  for (const side of [-1, 1]) {
    const gx = x + side * (width / 2 - 0.02);
    const m = new Matrix4().makeTranslation(gx, midY + 0.55, midZ).multiply(new Matrix4().makeRotationX(-dirZ * ang));
    b.boxM('glassFrosted', 0.03, 0.9, slope, m, opt);
    const hx = x + side * (width / 2);
    const rail = new Matrix4().makeTranslation(hx, midY + 1.02, midZ).multiply(new Matrix4().makeRotationX(-dirZ * ang));
    b.boxM('rubber', 0.12, 0.06, slope + 0.3, rail, opt);
  }
  // newels
  b.box('metal', width + 0.2, 0.75, 0.9, x, y + 0.2, z, opt);
  b.box('metal', width + 0.2, 0.75, 0.9, x, y + totalRise + 0.2, z + dirZ * totalRun, opt);
}

/** Railing / balustrade along a straight run. */
export function railing(
  b: Builder, a: Vector3, c: Vector3, height = 1.05,
  opt: Opt = {}, glass = true, spacing = 1.6,
) {
  const len = a.distanceTo(c);
  if (len < 0.05) return;
  const dir = new Vector3().subVectors(c, a).normalize();
  const n = Math.max(1, Math.round(len / spacing));
  for (let i = 0; i <= n; i++) {
    const p = new Vector3().lerpVectors(a, c, i / n);
    b.cyl('metal', 0.022, 0.022, height, p.x, (a.y + c.y) / 2 + height / 2, p.z, opt, 6);
  }
  const mid = new Vector3().addVectors(a, c).multiplyScalar(0.5);
  const xAxis = dir;
  const zAxis = new Vector3().crossVectors(dir, V(0, 1, 0)).normalize();
  const yAxis = new Vector3().crossVectors(zAxis, xAxis).normalize();
  const m = new Matrix4().makeBasis(xAxis, yAxis, zAxis).setPosition(mid);
  b.boxM('metal', len, 0.045, 0.055, m.clone().multiply(new Matrix4().makeTranslation(0, height, 0)), opt);
  if (glass) b.boxM('glassFrosted', len - 0.05, height - 0.12, 0.018, m.clone().multiply(new Matrix4().makeTranslation(0, height / 2, 0)), opt);
}

// ============================================================ core / lifts

export function elevatorDoors(
  b: Builder,
  x: number, y: number, z: number,
  facing: 'z+' | 'z-' | 'x+' | 'x-',
  w: number, opt: Opt = {},
) {
  const ry = facing === 'z+' ? 0 : facing === 'z-' ? Math.PI : facing === 'x+' ? Math.PI / 2 : -Math.PI / 2;
  b.box('metal', w + 0.5, 2.9, 0.1, x, y + 1.45, z, opt, ry);
  // reveal
  const inner = new Matrix4().makeRotationY(ry);
  const d = 0.09;
  const fwd = new Vector3(Math.sin(ry), 0, Math.cos(ry));
  const right = new Vector3(Math.cos(ry), 0, -Math.sin(ry));
  void inner;
  for (const s of [-1, 1]) {
    const px = x + right.x * s * w / 4 + fwd.x * d;
    const pz = z + right.z * s * w / 4 + fwd.z * d;
    b.box('metalDark', w / 2 - 0.02, 2.35, 0.055, px, y + 1.2, pz, opt, ry);
  }
  // call plate + floor indicator
  const ix = x + right.x * (w / 2 + 0.42) + fwd.x * d;
  const iz = z + right.z * (w / 2 + 0.42) + fwd.z * d;
  b.box('metal', 0.16, 0.3, 0.04, ix, y + 1.15, iz, opt, ry);
  b.box('screen', 0.1, 0.07, 0.015, ix, y + 2.45, iz, opt, ry);
  b.box('metal', 0.22, 0.14, 0.03, ix, y + 2.45, iz, opt, ry);
}

export function elevatorCab(
  b: Builder,
  x: number, y: number, z: number,
  w: number, d: number, h: number, opt: Opt = {},
) {
  b.box('metal', w, 0.06, d, x, y + 0.06, z, opt);
  b.box('metalDark', w - 0.04, 0.05, d - 0.04, x, y + h, z, opt);
  b.box('metal', 0.03, h, d, x - w / 2, y + h / 2, z, opt);
  b.box('metal', 0.03, h, d, x + w / 2, y + h / 2, z, opt);
  b.box('metal', w, h, 0.03, x, y + h / 2, z - d / 2, opt);
  b.box('lampCool', w * 0.6, 0.03, d * 0.55, x, y + h - 0.02, z, opt);
  b.box('metal', w, 0.05, 0.06, x, y + 0.95, z - d / 2 + 0.06, opt);
  b.box('screen', 0.14, 0.1, 0.02, x - w / 2 + 0.05, y + 1.55, z + d / 2 - 0.02, opt);
}

// ============================================================ lighting fixtures

export function downlight(b: Builder, x: number, y: number, z: number, opt: Opt = {}, cool = false) {
  b.cyl('metal', 0.11, 0.09, 0.03, x, y, z, opt, 8);
  b.cyl(cool ? 'lampCool' : 'lampWarm', 0.09, 0.09, 0.012, x, y - 0.022, z, opt, 8);
}

export function lightCove(b: Builder, x1: number, z1: number, x2: number, z2: number, y: number, opt: Opt = {}, cool = true) {
  const dx = x2 - x1, dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  const ry = Math.atan2(dx, dz);
  b.box('plaster', 0.16, 0.22, len, x1 + dx / 2, y + 0.12, z1 + dz / 2, opt, ry);
  b.box(cool ? 'lampCool' : 'lampWarm', 0.07, 0.03, len * 0.995, x1 + dx / 2, y + 0.01, z1 + dz / 2, opt, ry);
}

export function pendant(b: Builder, x: number, yTop: number, z: number, drop: number, r: number, opt: Opt = {}) {
  b.cyl('metalDark', 0.006, 0.006, drop, x, yTop - drop / 2, z, opt, 4);
  b.cone('metalBronze', r, r * 0.7, x, yTop - drop - r * 0.35, z, opt, 12);
  b.cyl('lampWarm', r * 0.75, r * 0.75, 0.02, x, yTop - drop - r * 0.68, z, opt, 10);
}

export function linearPendant(b: Builder, x: number, yTop: number, z: number, len: number, opt: Opt = {}) {
  b.cyl('metalDark', 0.005, 0.005, 0.7, x - len / 2 + 0.2, yTop - 0.35, z, opt, 4);
  b.cyl('metalDark', 0.005, 0.005, 0.7, x + len / 2 - 0.2, yTop - 0.35, z, opt, 4);
  b.box('metalBronze', len, 0.07, 0.09, x, yTop - 0.74, z, opt);
  b.box('lampWarm', len * 0.95, 0.015, 0.06, x, yTop - 0.79, z, opt);
}

// ============================================================ furniture

export function desk(b: Builder, x: number, y: number, z: number, ry: number, opt: Opt = {}) {
  b.box('wood', 1.5, 0.045, 0.75, x, y + 0.73, z, opt, ry);
  b.box('screen', 0.46, 0.28, 0.02, x, y + 1.12, z - 0.12, opt, ry);
  b.box('metalDark', 0.03, 0.18, 0.03, x, y + 0.92, z - 0.12, opt, ry);
  for (const dx of [-0.65, 0.65]) {
    b.box('metal', 0.05, 0.73, 0.05, x + Math.cos(ry) * dx, y + 0.36, z - Math.sin(ry) * dx, opt, ry);
  }
  // chair
  b.cyl('metal', 0.03, 0.03, 0.42, x, y + 0.21, z + 0.75, opt, 6);
  b.box('rubber', 0.48, 0.06, 0.48, x, y + 0.45, z + 0.75, opt, ry);
  b.box('rubber', 0.46, 0.55, 0.06, x, y + 0.75, z + 0.99, opt, ry);
}

export function sofa(b: Builder, x: number, y: number, z: number, ry: number, w = 2.1, opt: Opt = {}) {
  b.box('woodDark', w, 0.34, 0.9, x, y + 0.17, z, opt, ry);
  b.box('concreteLight', w - 0.1, 0.16, 0.8, x, y + 0.42, z, opt, ry);
  b.box('concreteLight', w - 0.12, 0.5, 0.16, x, y + 0.6, z - 0.36, opt, ry);
  for (const s of [-1, 1]) {
    b.box('concreteLight', 0.14, 0.3, 0.82, x + Math.cos(ry) * s * (w / 2 - 0.05), y + 0.55, z - Math.sin(ry) * s * (w / 2 - 0.05), opt, ry);
  }
}

export function coffeeTable(b: Builder, x: number, y: number, z: number, opt: Opt = {}) {
  b.box('marble', 1.15, 0.05, 0.65, x, y + 0.36, z, opt);
  b.cyl('metalDark', 0.03, 0.03, 0.34, x - 0.45, y + 0.18, z - 0.2, opt, 6);
  b.cyl('metalDark', 0.03, 0.03, 0.34, x + 0.45, y + 0.18, z + 0.2, opt, 6);
}

export function planter(b: Builder, x: number, y: number, z: number, w: number, d: number, h: number, seed: number, opt: Opt = {}, dry = false) {
  b.box('concreteLight', w, h, d, x, y + h / 2, z, opt);
  b.box('dirt', w - 0.14, 0.05, d - 0.14, x, y + h - 0.04, z, opt);
  const r = new RNG(seed);
  const n = Math.max(1, Math.round((w * d) / 3));
  for (let i = 0; i < n; i++) {
    const px = x + r.range(-w / 2 + 0.35, w / 2 - 0.35);
    const pz = z + r.range(-d / 2 + 0.35, d / 2 - 0.35);
    tree(b, px, pz, r.range(2.1, 3.6), seed + i * 7, { ...opt, rand: r.next() }, dry, y + h - 0.05);
  }
  if (n === 0) shrub(b, x, y + h, z, Math.min(w, d) * 0.3, seed, opt, dry);
}

export function receptionDesk(b: Builder, x: number, y: number, z: number, w: number, opt: Opt = {}) {
  b.box('marble', w, 0.06, 1.15, x, y + 1.08, z, opt);
  b.box('woodDark', w, 0.95, 0.9, x, y + 0.55, z - 0.05, opt);
  b.box('marble', w + 0.12, 0.9, 0.12, x, y + 0.45, z + 0.5, opt);
  b.box('metal', w * 0.42, 0.02, 0.34, x, y + 1.12, z - 0.1, opt);
  b.box('screen', 0.5, 0.32, 0.02, x - w * 0.2, y + 1.3, z - 0.42, opt);
  b.box('screen', 0.5, 0.32, 0.02, x + w * 0.2, y + 1.3, z - 0.42, opt);
  // backlit feature wall behind
  b.box('metalBronze', w + 2.6, 3.4, 0.16, x, y + 1.7, z - 2.4, opt);
  b.box('lampWarm', w + 2.2, 0.06, 0.05, x, y + 3.2, z - 2.3, opt);
}

export function turnstile(b: Builder, x: number, y: number, z: number, opt: Opt = {}) {
  b.box('metal', 0.28, 1.1, 1.0, x, y + 0.55, z, opt);
  b.box('metal', 0.22, 1.0, 0.9, x + 1.15, y + 0.5, z, opt);
  for (const s of [-1, 1]) {
    b.cyl('glassFrosted', 0.28, 0.28, 0.03, x + 0.57, y + 1.02, z + s * 0.15, opt, 10);
  }
  b.box('screen', 0.12, 0.1, 0.02, x + 1.15, y + 1.2, z + 0.3, opt);
}

export function barCounter(b: Builder, x: number, y: number, z: number, w: number, opt: Opt = {}) {
  b.box('marble', w, 0.07, 0.72, x, y + 1.06, z, opt);
  b.box('woodDark', w, 0.98, 0.6, x, y + 0.55, z, opt);
  b.box('metalBronze', 0.06, 0.06, 0.72, x - w / 2 + 0.03, y + 1.06, z, opt);
  b.box('metalBronze', 0.06, 0.06, 0.72, x + w / 2 - 0.03, y + 1.06, z, opt);
  // back bar
  for (let i = 0; i < 3; i++) {
    b.box('woodDark', w * 0.9, 0.04, 0.42, x, y + 0.7 + i * 0.45, z - 1.5, opt);
    for (let k = 0; k < 9; k++) {
      if ((i + k) % 3 === 0) continue;
      b.cyl('glassFrosted', 0.035, 0.04, 0.24, x - w * 0.4 + k * (w * 0.8 / 8), y + 0.84 + i * 0.45, z - 1.5, opt, 6);
    }
  }
  b.box('woodDark', w * 0.94, 1.9, 0.3, x, y + 0.95, z - 1.85, opt);
  b.box('lampWarm', w * 0.8, 0.01, 0.02, x, y + 2.45, z - 1.6, opt);
}

export function loungeChair(b: Builder, x: number, y: number, z: number, ry: number, opt: Opt = {}) {
  b.box('woodDark', 0.78, 0.16, 0.8, x, y + 0.34, z, opt, ry);
  b.box('woodDark', 0.76, 0.62, 0.14, x, y + 0.62, z - 0.36, opt, ry);
  b.box('concreteLight', 0.68, 0.12, 0.7, x, y + 0.48, z + 0.02, opt, ry);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    b.box('metalDark', 0.04, 0.34, 0.04, x + Math.cos(ry) * sx * 0.33 + Math.sin(ry) * sz * 0.33, y + 0.17, z - Math.sin(ry) * sx * 0.33 + Math.cos(ry) * sz * 0.33, opt);
  }
}

// ============================================================ planting

export function tree(
  b: Builder, x: number, z: number, h: number, seed: number,
  opt: Opt = {}, dry = false, baseY = 0,
) {
  const r = new RNG(seed);
  const trunkH = h * 0.34;
  const leaf = dry ? 'foliageDry' : 'foliage';
  b.cyl('bark', h * 0.013, h * 0.028, trunkH, x, baseY + trunkH / 2, z, { ...opt, rand: r.next() }, 6, true);
  const branches = 3;
  for (let i = 0; i < branches; i++) {
    const a = (i / branches) * Math.PI * 2 + r.range(0, 1);
    const len = h * 0.2;
    b.pipe('bark', V(x, baseY + trunkH * 0.85, z), V(x + Math.cos(a) * len, baseY + trunkH + len * 0.9, z + Math.sin(a) * len), h * 0.011, 5, { ...opt, rand: r.next() });
  }
  const blobs = 5;
  const baseBlobY = baseY + trunkH + h * 0.16;
  for (let i = 0; i < blobs; i++) {
    const a = (i / blobs) * Math.PI * 2 + r.range(-0.45, 0.45);
    const rad = h * (i === 0 ? 0.23 : r.range(0.13, 0.19));
    const dist = i === 0 ? 0 : h * r.range(0.08, 0.17);
    const y = baseBlobY + (i === 0 ? h * 0.15 : r.range(0, h * 0.2));
    b.ico(leaf, rad, x + Math.cos(a) * dist, y, z + Math.sin(a) * dist, { ...opt, rand: r.next() }, 1);
  }
}

export function shrub(b: Builder, x: number, y: number, z: number, r: number, seed: number, opt: Opt = {}, dry = false) {
  const rng = new RNG(seed);
  const leaf = dry ? 'foliageDry' : 'foliage';
  for (let i = 0; i < 3; i++) {
    const a = rng.range(0, Math.PI * 2);
    const rr = r * rng.range(0.55, 0.9);
    b.ico(leaf, rr, x + Math.cos(a) * r * 0.5, y + rr * 0.55, z + Math.sin(a) * r * 0.5, { ...opt, rand: rng.next() }, 0);
  }
}

// ============================================================ street furniture

export function streetLamp(b: Builder, x: number, z: number, ry: number, h = 8.4, opt: Opt = {}) {
  b.cyl('metalDark', 0.09, 0.13, h, x, h / 2, z, opt, 8);
  b.cyl('concreteDark', 0.24, 0.3, 0.25, x, 0.12, z, opt, 8);
  const ax = Math.sin(ry), az = Math.cos(ry);
  b.box('metalDark', 1.5, 0.09, 0.09, x + ax * 0.7, h - 0.06, z + az * 0.7, opt, ry);
  b.box('metalDark', 0.62, 0.09, 0.26, x + ax * 1.42, h - 0.13, z + az * 1.42, opt, ry);
  b.box('lampCool', 0.52, 0.02, 0.2, x + ax * 1.42, h - 0.185, z + az * 1.42, opt, ry);
}

export function trafficLight(b: Builder, x: number, z: number, ry: number, opt: Opt = {}) {
  b.cyl('metalDark', 0.1, 0.12, 5.4, x, 2.7, z, opt, 8);
  b.box('metalDark', 5.2, 0.11, 0.11, x + Math.sin(ry) * 2.6, 5.3, z + Math.cos(ry) * 2.6, opt, ry);
  const hx = x + Math.sin(ry) * 4.6, hz = z + Math.cos(ry) * 4.6;
  b.box('metalDark', 0.34, 1.0, 0.3, hx, 4.75, hz, opt, ry);
  const col = ['pipeRed', 'pipeYellow', 'pipeBlue'];
  for (let i = 0; i < 3; i++) {
    const m = new Matrix4().makeRotationX(Math.PI / 2);
    const px = hx + Math.sin(ry) * 0.16, pz = hz + Math.cos(ry) * 0.16;
    b.cylM(i === 2 ? 'lampCool' : col[i] as string, 0.09, 0.09, 0.03, 8, m.clone().setPosition(px, 5.05 - i * 0.3, pz), opt);
  }
}

export function bollard(b: Builder, x: number, z: number, opt: Opt = {}) {
  b.cyl('metalDark', 0.09, 0.11, 0.95, x, 0.48, z, opt, 8);
  b.cyl('lampCool', 0.075, 0.075, 0.04, x, 0.92, z, opt, 8);
}

export function hydrant(b: Builder, x: number, z: number, opt: Opt = {}) {
  b.cyl('pipeRed', 0.13, 0.15, 0.72, x, 0.36, z, opt, 8);
  b.sphere('pipeRed', 0.14, x, 0.76, z, opt, 8);
  b.cyl('pipeRed', 0.06, 0.06, 0.22, x, 0.5, z, opt, 6);
}

export function trashBin(b: Builder, x: number, z: number, opt: Opt = {}) {
  b.cyl('metalDark', 0.27, 0.24, 0.9, x, 0.45, z, opt, 10);
  b.cyl('metal', 0.29, 0.29, 0.05, x, 0.92, z, opt, 10);
}

export function bench(b: Builder, x: number, z: number, ry: number, opt: Opt = {}) {
  for (let i = 0; i < 5; i++) b.box('woodDark', 1.9, 0.045, 0.1, x, 0.45, z + (i - 2) * 0.105, opt, ry);
  for (let i = 0; i < 3; i++) b.box('woodDark', 1.9, 0.1, 0.04, x, 0.6 + i * 0.11, z - 0.24, opt, ry);
  for (const s of [-1, 1]) {
    b.box('metalDark', 0.06, 0.45, 0.5, x + Math.cos(ry) * s * 0.85, 0.22, z - Math.sin(ry) * s * 0.85, opt, ry);
    b.box('metalDark', 0.06, 0.5, 0.05, x + Math.cos(ry) * s * 0.85, 0.7, z - Math.sin(ry) * s * 0.85 - 0.24, opt, ry);
  }
}

export function busShelter(b: Builder, x: number, z: number, ry: number, opt: Opt = {}) {
  const w = 4.6, d = 1.5, h = 2.5;
  for (const sx of [-1, 1]) {
    b.box('metal', 0.1, h, 0.1, x + Math.cos(ry) * sx * (w / 2), h / 2, z - Math.sin(ry) * sx * (w / 2), opt, ry);
    b.box('metal', 0.1, h, 0.1, x + Math.cos(ry) * sx * (w / 2), h / 2, z - Math.sin(ry) * sx * (w / 2) + d, opt, ry);
  }
  b.box('metalDark', w + 0.2, 0.08, d + 0.2, x, h, z + d / 2, opt, ry);
  b.box('glassFrosted', w - 0.1, h - 0.4, 0.04, x, h / 2, z, opt, ry);
  b.box('glassFrosted', 0.04, h - 0.4, d - 0.1, x + Math.cos(ry) * (w / 2), h / 2, z + d / 2, opt, ry);
  b.box('lampCool', w - 0.6, 0.03, 0.5, x, h - 0.06, z + d / 2, opt, ry);
  b.box('woodDark', w - 1.2, 0.1, 0.4, x, 0.55, z + d * 0.62, opt, ry);
  // ad panel
  b.box('metal', 1.1, 1.8, 0.08, x + Math.cos(ry) * (w / 2), 1.35, z + d / 2, opt, ry);
  b.box('screen', 0.95, 1.55, 0.02, x + Math.cos(ry) * (w / 2), 1.35, z + d / 2 + 0.05, opt, ry);
}

export function car(b: Builder, x: number, z: number, ry: number, paint: string, seed: number, opt: Opt = {}) {
  const r = new RNG(seed);
  b.box(paint, 1.84, 0.56, 4.4, x, 0.72, z, opt, ry);
  b.box(paint, 1.7, 0.42, 2.3, x, 1.18, z - 0.12, opt, ry);
  b.box('carGlass', 1.66, 0.36, 2.16, x, 1.22, z - 0.12, opt, ry);
  b.box('metalDark', 1.86, 0.16, 4.42, x, 0.38, z, opt, ry);
  b.box('paint', 0.7, 0.12, 0.04, x, 0.72, z + 2.2, opt, ry);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const wx = x + Math.cos(ry) * sx * 0.86 - Math.sin(ry) * sz * 1.42;
    const wz = z - Math.sin(ry) * sx * 0.86 - Math.cos(ry) * sz * 1.42;
    const m = new Matrix4().makeRotationZ(Math.PI / 2).premultiply(new Matrix4().makeRotationY(ry));
    b.cylM('rubber', 0.34, 0.34, 0.24, 10, m.clone().setPosition(wx, 0.34, wz), opt);
    b.cylM('metal', 0.18, 0.18, 0.25, 8, m.clone().setPosition(wx, 0.34, wz), opt);
  }
  b.box('lampCool', 0.32, 0.1, 0.03, x + Math.cos(ry) * 0.6, 0.78, z + Math.cos(ry) * 2.18, opt, ry);
  b.box('lampCool', 0.32, 0.1, 0.03, x - Math.cos(ry) * 0.6, 0.78, z + Math.cos(ry) * 2.18, opt, ry);
  b.box('pipeRed', 0.3, 0.08, 0.03, x + Math.cos(ry) * 0.62, 0.78, z - Math.cos(ry) * 2.18, opt, ry);
  b.box('pipeRed', 0.3, 0.08, 0.03, x - Math.cos(ry) * 0.62, 0.78, z - Math.cos(ry) * 2.18, opt, ry);
  void r;
}

// ============================================================ rooftop plant

export function acUnit(b: Builder, x: number, y: number, z: number, w: number, d: number, h: number, opt: Opt = {}) {
  b.box('metal', w, h, d, x, y + h / 2, z, opt);
  b.cyl('metalDark', Math.min(w, d) * 0.32, Math.min(w, d) * 0.32, 0.06, x, y + h + 0.02, z, opt, 12);
  b.cyl('metal', Math.min(w, d) * 0.36, Math.min(w, d) * 0.36, 0.03, x, y + h + 0.05, z, opt, 12);
  for (let i = 0; i < 4; i++) {
    b.box('metalDark', w * 0.9, 0.02, 0.03, x, y + h * 0.25 + i * h * 0.16, z + d / 2 + 0.01, opt);
  }
}

export function coolingTower(b: Builder, x: number, y: number, z: number, w: number, d: number, h: number, opt: Opt = {}) {
  b.box('metal', w, h, d, x, y + h / 2, z, opt);
  for (let i = 0; i < 5; i++) {
    b.box('metalDark', w * 1.02, 0.03, 0.04, x, y + h * 0.18 + i * h * 0.14, z + d / 2 + 0.02, opt);
  }
  for (let i = 0; i < 4; i++) {
    b.cyl('metalDark', Math.min(w, d) * 0.2, Math.min(w, d) * 0.2, 0.06, x - w * 0.22 + (i % 2) * w * 0.44, y + h + 0.05, z - d * 0.2 + Math.floor(i / 2) * d * 0.4, opt, 10);
    b.cyl('metal', Math.min(w, d) * 0.23, Math.min(w, d) * 0.23, 0.02, x - w * 0.22 + (i % 2) * w * 0.44, y + h + 0.08, z - d * 0.2 + Math.floor(i / 2) * d * 0.4, opt, 10);
  }
}

export function chiller(b: Builder, x: number, y: number, z: number, w: number, d: number, opt: Opt = {}) {
  const h = 1.6;
  b.box('metal', w, h, d, x, y + h / 2, z, opt);
  for (const s of [-1, 1]) {
    b.cyl('metalDark', 0.5, 0.5, 0.14, x + s * w * 0.22, y + h + 0.05, z, opt, 14);
    b.cyl('metal', 0.56, 0.56, 0.03, x + s * w * 0.22, y + h + 0.13, z, opt, 14);
  }
  b.cyl('pipeBlue', 0.11, 0.11, w * 0.8, x, y + 0.25, z - d / 2 + 0.3, opt, 8);
  b.cyl('pipeBlue', 0.11, 0.11, w * 0.8, x, y + 0.25, z - d / 2 + 0.55, opt, 8);
  b.box('metalDark', w * 0.96, 0.04, d * 0.1, x, y + 0.03, z + d / 2 - 0.1, opt);
}

export function ahu(b: Builder, x: number, y: number, z: number, w: number, d: number, opt: Opt = {}) {
  const h = 2.2;
  b.box('metal', w, h, d, x, y + h / 2, z, opt);
  b.box('metalDark', w * 0.8, h * 0.7, 0.03, x, y + h / 2, z + d / 2 + 0.02, opt);
  b.cyl('metal', 0.5, 0.5, d * 0.9, x - w * 0.25, y + h + 0.25, z, opt, 10);
  b.cyl('metal', 0.5, 0.5, d * 0.9, x + w * 0.25, y + h + 0.25, z, opt, 10);
}

export function waterTank(b: Builder, x: number, y: number, z: number, r: number, h: number, opt: Opt = {}) {
  b.cyl('metal', r, r, h, x, y + h / 2, z, opt, 20);
  b.cyl('metalDark', r * 1.02, r * 1.02, 0.12, x, y + h, z, opt, 20);
  b.cyl('metalDark', r * 1.02, r * 1.02, 0.12, x, y + 0.06, z, opt, 20);
  for (let i = 0; i < 3; i++) b.cyl('metalDark', r * 1.015, r * 1.015, 0.05, x, y + h * (0.25 + i * 0.25), z, opt, 20);
  b.pipe('pipeBlue', V(x - r, y + 0.4, z), V(x - r - 1.2, y + 0.4, z), 0.1, 8, opt);
}

export function switchgear(b: Builder, x: number, y: number, z: number, w: number, d: number, opt: Opt = {}) {
  const h = 2.05;
  b.box('metalDark', w, h, d, x, y + h / 2, z, opt);
  b.box('screen', w * 0.7, 0.35, 0.02, x, y + 1.6, z + d / 2 + 0.01, opt);
  b.box('metal', w * 0.9, 0.04, d * 0.9, x, y + h, z, opt);
}

export function generator(b: Builder, x: number, y: number, z: number, w: number, d: number, opt: Opt = {}) {
  b.box('safetyY', w, 1.5, d, x, y + 0.75, z, opt);
  b.box('metalDark', w * 0.9, 0.35, d * 0.9, x, y + 1.6, z, opt);
  b.cyl('pipeGrey', 0.14, 0.14, 1.9, x + w * 0.3, y + 2.0, z - d * 0.2, opt, 8);
  b.box('metal', w * 0.5, 0.7, 0.16, x - w * 0.15, y + 0.85, z + d / 2 + 0.1, opt);
}

export function pump(b: Builder, x: number, y: number, z: number, opt: Opt = {}) {
  b.box('pipeRed', 0.9, 0.6, 0.7, x, y + 0.3, z, opt);
  b.cyl('pipeRed', 0.22, 0.22, 0.9, x, y + 0.62, z, opt, 10);
  b.cyl('pipeGrey', 0.12, 0.12, 1.1, x + 0.5, y + 0.55, z, opt, 8);
  b.pipe('pipeRed', V(x - 0.5, y + 0.35, z), V(x - 1.6, y + 0.35, z), 0.13, 8, opt);
}

export function solarPanel(b: Builder, x: number, y: number, z: number, w: number, d: number, tilt: number, opt: Opt = {}) {
  const m = new Matrix4().makeTranslation(x, y + 0.35, z).multiply(new Matrix4().makeRotationX(tilt));
  b.boxM('metalDark', w, 0.06, d, m, opt);
  b.boxM('screen', w * 0.94, 0.02, d * 0.9, m.clone().multiply(new Matrix4().makeTranslation(0, 0.045, 0)), opt);
  b.box('metal', w * 0.9, 0.3, 0.06, x, y + 0.15, z + d * 0.4, opt);
}

export function antennaMast(b: Builder, x: number, y: number, z: number, h: number, r: number, opt: Opt = {}) {
  b.cyl('metal', r, r * 1.4, h, x, y + h / 2, z, opt, 10);
  for (let i = 1; i < 6; i++) {
    const yy = y + (h * i) / 6;
    b.box('metalDark', r * 6, 0.05, 0.05, x, yy, z, opt);
    b.box('metalDark', 0.05, 0.05, r * 6, x, yy, z, opt);
  }
  b.sphere('pipeRed', r * 1.1, x, y + h + 0.1, z, opt, 8);
  // dishes
  for (const s of [-1, 1]) {
    const m = new Matrix4().makeRotationY(s > 0 ? 0.6 : -0.6).premultiply(new Matrix4().makeRotationX(0.35));
    b.cylM('metal', r * 16, r * 20, 0.1, 16, m.clone().setPosition(x + s * r * 9, y + h * 0.55, z), opt);
  }
}

// ============================================================ construction

export function scaffold(b: Builder, x: number, z: number, w: number, d: number, h: number, levels: number, opt: Opt = {}) {
  const step = h / levels;
  const mat = 'scaffolding';
  for (let i = 0; i <= levels; i++) {
    const y = i * step;
    b.box(mat, w, 0.06, 0.06, x, y, z - d / 2, opt);
    b.box(mat, w, 0.06, 0.06, x, y, z + d / 2, opt);
    b.box(mat, 0.06, 0.06, d, x - w / 2, y, z, opt);
    b.box(mat, 0.06, 0.06, d, x + w / 2, y, z, opt);
    if (i < levels) b.box('formwork', w, 0.02, d, x, y + 0.03, z, opt);
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    b.cyl(mat, 0.045, 0.045, h, x + sx * w / 2, h / 2, z + sz * d / 2, opt, 5);
    for (let i = 0; i < levels; i++) {
      const y0 = i * step;
      b.pipe(mat, V(x + sx * w / 2, y0, z + sz * d / 2), V(x + sx * w / 2, y0 + step, z - sz * d / 2), 0.04, 5, opt);
    }
  }
}

/**
 * Switchback (scissor) stair: two flights around a half landing.
 * Used inside the core and as the lobby's feature stair.
 */
export function switchbackStair(
  b: Builder, x: number, z: number, y: number,
  width: number, depth: number, h: number, born: number, opt: BuildOpt = {},
) {
  const steps = Math.max(7, Math.round(h / 0.36));
  const rise = h / (steps * 2);
  const run = depth / steps;
  const o = { group: 'structure', born, ruin: 1e5, ...opt };
  const half = width / 2 - 0.06;
  for (let s = 0; s < steps; s++) {
    b.box('concreteLight', half, rise, run, x - width / 4, y + rise * (s + 1) - rise / 2, z + run * s + run / 2, o);
  }
  b.box('concreteLight', width, rise, 1.15, x, y + h / 2 + rise / 2, z + depth + 0.55, o);
  for (let s = 0; s < steps; s++) {
    b.box('concreteLight', half, rise, run, x + width / 4, y + h / 2 + rise * (s + 1) - rise / 2, z + depth - run * s - run / 2, o);
  }
  for (const s of [-1, 1]) {
    b.pipe('metal', V(x + s * (half / 2), y + 0.95, z), V(x + s * (half / 2), y + h / 2 + 0.95, z + depth), 0.024, 5, o);
    b.pipe('metal', V(x + s * (half / 2), y + h / 2 + 0.95, z + depth), V(x + s * (half / 2), y + h + 0.95, z), 0.024, 5, o);
  }
  b.pipe('metal', V(x, y + h / 2 + 0.95, z + depth + 0.1), V(x, y + h / 2 + 0.95, z + depth + 1.1), 0.024, 5, o);
}
