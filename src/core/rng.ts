/**
 * Deterministic pseudo-random utilities.
 * Everything in the city is generated from a single seed so a district can be
 * reproduced exactly (and so the "apocalypse" damage is stable frame to frame).
 */

export class RNG {
  private s: number;

  constructor(seed: number) {
    this.s = (seed >>> 0) || 1;
  }

  /** mulberry32 — fast, good distribution, 32-bit state. */
  next(): number {
    this.s = (this.s + 0x6d2b79f5) >>> 0;
    let t = this.s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  range(a: number, b: number): number {
    return a + (b - a) * this.next();
  }

  int(a: number, b: number): number {
    return Math.floor(this.range(a, b + 1));
  }

  chance(p: number): boolean {
    return this.next() < p;
  }

  pick<T>(arr: readonly T[]): T {
    return arr[Math.min(arr.length - 1, Math.floor(this.next() * arr.length))];
  }

  /** Box–Muller normal. */
  gauss(mean = 0, sd = 1): number {
    const u = Math.max(1e-7, this.next());
    const v = this.next();
    return mean + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  /** Weighted pick: entries as [value, weight]. */
  weighted<T>(entries: readonly [T, number][]): T {
    let total = 0;
    for (const e of entries) total += e[1];
    let r = this.next() * total;
    for (const e of entries) {
      r -= e[1];
      if (r <= 0) return e[0];
    }
    return entries[entries.length - 1][0];
  }
}

/** Stable hash -> [0,1) for an arbitrary key. */
export function hash2(x: number, y: number, seed = 0): number {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(seed | 0, 2246822519);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export const invLerp = (a: number, b: number, v: number) => clamp((v - a) / (b - a), 0, 1);
/** Frame-rate independent exponential smoothing. */
export const damp = (a: number, b: number, lambda: number, dt: number) =>
  lerp(a, b, 1 - Math.exp(-lambda * dt));

/** Tileable value noise in 2D, used by the procedural texture bakery. */
export class ValueNoise2 {
  private perm = new Uint8Array(512);
  constructor(seed: number) {
    const r = new RNG(seed);
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(r.next() * (i + 1));
      const t = p[i];
      p[i] = p[j];
      p[j] = t;
    }
    for (let i = 0; i < 512; i++) this.perm[i] = p[i & 255];
  }

  private static fade(t: number) {
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  /** Periodic noise; period must be a power of two (tileable). */
  noise(x: number, y: number, period = 256): number {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const mask = period - 1;
    const p = this.perm;
    const x0 = xi & mask, x1 = (xi + 1) & mask;
    const y0 = yi & mask, y1 = (yi + 1) & mask;
    const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10);
    const v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
    const a = p[(p[x0] + y0) & 255];
    const b = p[(p[x1] + y0) & 255];
    const c = p[(p[x0] + y1) & 255];
    const d = p[(p[x1] + y1) & 255];
    const top = a + (b - a) * u;
    const bot = c + (d - c) * u;
    return (top + (bot - top) * v) * 0.00392156862745098;
  }

  fbm(x: number, y: number, octaves = 4, period = 256, gain = 0.5, lac = 2): number {
    let amp = 1, freq = 1, sum = 0, norm = 0;
    for (let o = 0; o < octaves; o++) {
      sum += amp * this.noise(x * freq, y * freq, Math.max(2, Math.floor(period * freq)));
      norm += amp;
      amp *= gain;
      freq *= lac;
    }
    return sum / norm;
  }
}
