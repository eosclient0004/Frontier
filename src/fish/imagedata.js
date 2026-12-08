// ---------------------------------------------------------------------------
// imagedata.js — tiny CPU raster toolkit used to author all fish textures.
// Everything is generated into typed arrays: no <canvas>, no external images,
// deterministic output, and it can run headless in Node for tests.
// ---------------------------------------------------------------------------
import * as THREE from 'three';

export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const mix = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const smootherstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * t * (t * (t * 6 - 15) + 10);
};
export const fract = (x) => x - Math.floor(x);

// --- deterministic noise ---------------------------------------------------
const HASH_SCALE = 4096;
export function hash2(x, y) {
  // fast integer hash (deterministic, ~6x faster than the sin hash)
  const ix = Math.floor(x * HASH_SCALE) | 0;
  const iy = Math.floor(y * HASH_SCALE) | 0;
  let h = Math.imul(ix, 374761393) ^ Math.imul(iy, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
export function vnoise(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const fx = x - ix, fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy), b = hash2(ix + 1, iy), c = hash2(ix, iy + 1), d = hash2(ix + 1, iy + 1);
  return mix(mix(a, b, ux), mix(c, d, ux), uy);
}
export function fbm(x, y, oct = 4, gain = 0.5) {
  let s = 0, amp = 1, norm = 0, fx = x, fy = y;
  for (let i = 0; i < oct; i++) {
    s += vnoise(fx, fy) * amp;
    norm += amp;
    amp *= gain;
    fx *= 2.03;
    fy *= 2.01;
  }
  return s / norm;
}
// cheap directional streak noise (for muscle striations / brushed skin)
export function streaks(x, y, stretch = 0.08) {
  return fbm(x * 6.0, y * stretch, 3);
}

// --- image -----------------------------------------------------------------
export class Img {
  constructor(w, h) {
    this.w = w;
    this.h = h;
    this.data = new Uint8ClampedArray(w * h * 4);
  }
  index(x, y) {
    return ((y | 0) * this.w + (x | 0)) * 4;
  }
  set(x, y, r, g, b, a = 255) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = ((y | 0) * this.w + (x | 0)) * 4;
    this.data[i] = r;
    this.data[i + 1] = g;
    this.data[i + 2] = b;
    this.data[i + 3] = a;
  }
  get(x, y, out = [0, 0, 0, 0]) {
    const i = this.index(clamp(x, 0, this.w - 1), clamp(y, 0, this.h - 1));
    out[0] = this.data[i]; out[1] = this.data[i + 1]; out[2] = this.data[i + 2]; out[3] = this.data[i + 3];
    return out;
  }
  /** fill every pixel. fn(u, v, out) writes srgb 0..255 into out[0..3] */
  fill(fn) {
    const out = [0, 0, 0, 255];
    const { w, h, data } = this;
    for (let y = 0; y < h; y++) {
      const v = (y + 0.5) / h;
      for (let x = 0; x < w; x++) {
        const u = (x + 0.5) / w;
        out[3] = 255;
        fn(u, v, out, x, y);
        const i = (y * w + x) * 4;
        data[i] = out[0]; data[i + 1] = out[1]; data[i + 2] = out[2]; data[i + 3] = out[3];
      }
    }
    return this;
  }
  /** alpha-composite a solid colour field given by fn(u,v) -> [r,g,b,a] (a 0..1) */
  overlay(fn) {
    const out = [0, 0, 0, 0];
    const { w, h, data } = this;
    for (let y = 0; y < h; y++) {
      const v = (y + 0.5) / h;
      for (let x = 0; x < w; x++) {
        const u = (x + 0.5) / w;
        out[3] = 0;
        fn(u, v, out);
        const a = out[3] / 255;
        if (a <= 0) continue;
        const i = (y * w + x) * 4;
        data[i] = mix(data[i], out[0], a);
        data[i + 1] = mix(data[i + 1], out[1], a);
        data[i + 2] = mix(data[i + 2], out[2], a);
      }
    }
    return this;
  }
}

/** Build an equirect-ish RGBA DataTexture from an Img. */
export function toTexture(img, opts = {}) {
  const tex = new THREE.DataTexture(img.data, img.w, img.h, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.colorSpace = opts.srgb === false ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  tex.wrapS = opts.wrapS ?? THREE.RepeatWrapping;
  tex.wrapT = opts.wrapT ?? THREE.ClampToEdgeWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = opts.anisotropy ?? 8;
  tex.needsUpdate = true;
  return tex;
}

/** Height field (Float32Array) -> tangent-space normal map texture. */
export function normalTextureFromHeight(height, w, h, strength = 2.0, opts = {}) {
  const data = new Uint8ClampedArray(w * h * 4);
  const at = (x, y) => height[((y + h) % h) * w + ((x + w) % w)];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
      const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
      // normal = normalize(-dx, -dy, 1)  (OpenGL convention, +Y up in tangent space)
      let nx = -dx, ny = -dy, nz = 1.0;
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len; ny /= len; nz /= len;
      const i = (y * w + x) * 4;
      data[i] = (nx * 0.5 + 0.5) * 255;
      data[i + 1] = (ny * 0.5 + 0.5) * 255;
      data[i + 2] = (nz * 0.5 + 0.5) * 255;
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = opts.anisotropy ?? 8;
  tex.needsUpdate = true;
  return tex;
}

/** Pack a grayscale Float32Array height field into a linear RGBA DataTexture. */
export function heightTexture(height, w, h, opts = {}) {
  const data = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const v = clamp(height[i]) * 255;
    data[i * 4] = data[i * 4 + 1] = data[i * 4 + 2] = v;
    data[i * 4 + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = tex.wrapT = opts.wrap ?? THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

export function srgbToLinear(c) {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

/** soft radial falloff, 1 at centre → 0 at r=1 */
export function radial(dx, dy, rx, ry) {
  const d = Math.hypot(dx / rx, dy / ry);
  return clamp(1 - d);
}
