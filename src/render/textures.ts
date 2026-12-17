import { CanvasTexture, NoColorSpace, RepeatWrapping, SRGBColorSpace, Texture } from 'three';
import { RNG, ValueNoise2, clamp, lerp } from '../core/rng';

/**
 * Procedural texture bakery.
 *
 * The generator ships with zero external assets: every albedo / roughness /
 * normal map below is baked at runtime from coherent value noise on a canvas.
 * All maps are tileable so the same 512px tile can dress a 4m facade panel or a
 * 40m concrete core without visible repetition.
 */

export interface MatTex {
  map?: Texture;
  roughnessMap?: Texture;
  normalMap?: Texture;
  aoMap?: Texture;
}

const cache = new Map<string, MatTex>();
let ANISO = 8;

export function setAnisotropy(v: number) {
  ANISO = v;
}

type RGB = [number, number, number];

function makeCanvas(size: number) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  return { c, ctx, img, data: img.data };
}

function finish(c: HTMLCanvasElement, srgb: boolean): Texture {
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.anisotropy = ANISO;
  t.colorSpace = srgb ? SRGBColorSpace : NoColorSpace;
  t.needsUpdate = true;
  return t;
}

/** Bake a height field into a tangent-space normal map. */
function normalFromHeight(height: Float32Array, size: number, strength = 2.2): Texture {
  const { c, ctx, img, data } = makeCanvas(size);
  const H = (x: number, y: number) => height[((y + size) % size) * size + ((x + size) % size)];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (H(x + 1, y) - H(x - 1, y)) * strength;
      const dy = (H(x, y + 1) - H(x, y - 1)) * strength;
      let nx = -dx, ny = -dy, nz = 1;
      const len = Math.hypot(nx, ny, nz);
      nx /= len; ny /= len; nz /= len;
      const i = (y * size + x) * 4;
      data[i] = (nx * 0.5 + 0.5) * 255;
      data[i + 1] = (ny * 0.5 + 0.5) * 255;
      data[i + 2] = (nz * 0.5 + 0.5) * 255;
      data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return finish(c, false);
}

function grayTexture(values: Float32Array, size: number, srgb = false): Texture {
  const { c, ctx, img, data } = makeCanvas(size);
  for (let i = 0; i < values.length; i++) {
    const v = clamp(values[i], 0, 1) * 255;
    data[i * 4] = data[i * 4 + 1] = data[i * 4 + 2] = v;
    data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return finish(c, srgb);
}

function rgbTexture(px: Float32Array, size: number): Texture {
  // px: 3 floats per pixel, linear-ish 0..1, written as sRGB values
  const { c, ctx, img, data } = makeCanvas(size);
  for (let i = 0; i < size * size; i++) {
    data[i * 4] = clamp(px[i * 3], 0, 1) * 255;
    data[i * 4 + 1] = clamp(px[i * 3 + 1], 0, 1) * 255;
    data[i * 4 + 2] = clamp(px[i * 3 + 2], 0, 1) * 255;
    data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return finish(c, true);
}

// ------------------------------------------------------------------ concrete

function bakeConcrete(seed: number, size = 512, tone: RGB = [0.72, 0.715, 0.70], seams = true): MatTex {
  const n = new ValueNoise2(seed);
  const { c, ctx, img, data } = makeCanvas(size);
  const H = new Float32Array(size * size);
  const R = new Float32Array(size * size);
  const rnd = new RNG(seed);
  const speck = new Float32Array(size * size);
  for (let i = 0; i < size * size; i++) speck[i] = rnd.next();

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      const big = n.fbm(u * 5, v * 5, 4, 8, 0.55);
      const fine = n.fbm(u * 42, v * 42, 2, 64, 0.5);
      const grain = n.noise(u * 150, v * 150, 256);
      const i = y * size + x;

      let shade = 0.80 + 0.24 * (big - 0.5) + 0.12 * (fine - 0.5) + 0.05 * (grain - 0.5);
      // formwork panel joints
      let joint = 0;
      if (seams) {
        const px = (u * 2.0) % 1, py = (v * 2.0) % 1;
        joint = Math.max(
          Math.exp(-Math.pow((0.5 - Math.abs(px - 0.5)) * size / 2.4, 2)),
          Math.exp(-Math.pow((0.5 - Math.abs(py - 0.5)) * size / 2.4, 2)),
        );
        shade *= 1 - joint * 0.22;
      }
      // tie holes
      const tx = (u * 4.0) % 1, ty = (v * 4.0) % 1;
      const dTie = Math.hypot(tx - 0.5, ty - 0.5);
      if (dTie < 0.028) shade *= 0.74;
      // aggregate specks
      const sp = speck[i];
      if (sp > 0.991) shade *= 0.86 + (sp - 0.991) * 22;
      // rain streaks
      const streak = n.fbm(u * 26, v * 2.2, 2, 32, 0.55);
      shade *= 1 - clamp((streak - 0.62) * 0.55, 0, 0.14);

      const warm = 0.012 * (big - 0.5);
      const o = i * 4;
      data[o] = clamp((tone[0] + warm) * shade, 0, 1) * 255;
      data[o + 1] = clamp(tone[1] * shade, 0, 1) * 255;
      data[o + 2] = clamp((tone[2] - warm * 0.6) * shade, 0, 1) * 255;
      data[o + 3] = 255;

      H[i] = 0.45 + 0.3 * fine + 0.22 * (sp > 0.988 ? 1 : 0) - joint * 0.35 + (sp > 0.999 ? 0.4 : 0);
      R[i] = clamp(0.78 + 0.18 * (fine - 0.5) + joint * 0.1 + (sp > 0.991 ? 0.1 : 0), 0, 1);
    }
  }
  ctx.putImageData(img, 0, 0);
  return {
    map: finish(c, true),
    roughnessMap: grayTexture(R, size),
    normalMap: normalFromHeight(H, size, 1.8),
  };
}

// ------------------------------------------------------------------ asphalt

function bakeAsphalt(seed: number, size = 512): MatTex {
  const n = new ValueNoise2(seed);
  const { c, ctx, img, data } = makeCanvas(size);
  const H = new Float32Array(size * size);
  const R = new Float32Array(size * size);
  const rnd = new RNG(seed);
  const noise = new Float32Array(size * size);
  for (let i = 0; i < noise.length; i++) noise[i] = rnd.next();
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      const i = y * size + x;
      const patch = n.fbm(u * 3.5, v * 3.5, 4, 8, 0.55);
      const grit = n.fbm(u * 90, v * 90, 2, 128, 0.5);
      const g2 = noise[i];
      let shade = 0.22 + patch * 0.10 + (grit - 0.5) * 0.08;
      if (g2 > 0.985) shade += (g2 - 0.985) * 6;
      // tar crack seams
      const crack = Math.abs(n.fbm(u * 9, v * 9, 3, 16, 0.6) - 0.5);
      if (crack < 0.012) shade *= 0.72;
      // faded patch
      const repair = n.noise(u * 2.2 + 10, v * 2.2, 8);
      if (repair > 0.66) shade *= 1.08;
      const o = i * 4;
      data[o] = clamp(shade * 1.02, 0, 1) * 255;
      data[o + 1] = clamp(shade * 1.01, 0, 1) * 255;
      data[o + 2] = clamp(shade * 1.06, 0, 1) * 255;
      data[o + 3] = 255;
      H[i] = 0.5 + grit * 0.3 + (g2 > 0.985 ? 0.55 : 0) - (crack < 0.012 ? 0.6 : 0);
      R[i] = clamp(0.84 + 0.12 * patch - (g2 > 0.99 ? 0.08 : 0), 0, 1);
    }
  }
  ctx.putImageData(img, 0, 0);
  return { map: finish(c, true), roughnessMap: grayTexture(R, size), normalMap: normalFromHeight(H, size, 1.4) };
}

// ------------------------------------------------------------------ paving

function bakePaving(seed: number, size = 512, cells = 2, base: RGB = [0.66, 0.655, 0.63]): MatTex {
  const n = new ValueNoise2(seed);
  const { c, ctx, img, data } = makeCanvas(size);
  const H = new Float32Array(size * size);
  const R = new Float32Array(size * size);
  const rnd = new RNG(seed);
  const specks = new Float32Array(size * size);
  for (let i = 0; i < specks.length; i++) specks[i] = rnd.next();
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      const i = y * size + x;
      const px = (u * cells) % 1, py = (v * cells) % 1;
      const edge = Math.min(px, 1 - px, py, 1 - py);
      const grout = clamp((0.018 - edge) * size / 6, 0, 1);
      const cellShade = 0.92 + 0.16 * n.noise(Math.floor(u * cells) * 7.3, Math.floor(v * cells) * 3.1, 32);
      const mott = n.fbm(u * 18, v * 18, 4, 32, 0.5);
      const fine = n.fbm(u * 120, v * 120, 2, 256, 0.5);
      let shade = cellShade * (0.86 + 0.22 * mott) * (0.95 + 0.1 * fine);
      if (specks[i] > 0.99) shade *= 0.82;
      shade *= 1 - grout * 0.4;
      const o = i * 4;
      data[o] = clamp(base[0] * shade, 0, 1) * 255;
      data[o + 1] = clamp(base[1] * shade, 0, 1) * 255;
      data[o + 2] = clamp(base[2] * shade, 0, 1) * 255;
      data[o + 3] = 255;
      H[i] = 0.55 + mott * 0.12 + (specks[i] > 0.99 ? 0.2 : 0) - grout * 0.85;
      R[i] = clamp(0.62 + 0.2 * mott + grout * 0.2, 0, 1);
    }
  }
  ctx.putImageData(img, 0, 0);
  return { map: finish(c, true), roughnessMap: grayTexture(R, size), normalMap: normalFromHeight(H, size, 2.6) };
}

// ------------------------------------------------------------------ stone / marble / terrazzo

function bakeMarble(seed: number, size = 512, base: RGB = [0.86, 0.855, 0.84]): MatTex {
  const n = new ValueNoise2(seed);
  const { c, ctx, img, data } = makeCanvas(size);
  const H = new Float32Array(size * size);
  const R = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      const i = y * size + x;
      const turb = n.fbm(u * 4, v * 4, 5, 8, 0.55);
      const bands = Math.sin((u * 3.0 + v * 1.4 + turb * 2.6) * Math.PI * 3.0);
      const vein = Math.pow(Math.abs(bands), 9);
      const dust = n.fbm(u * 30, v * 30, 3, 32, 0.5);
      const shade = 0.95 - vein * 0.38 + (dust - 0.5) * 0.06;
      const o = i * 4;
      data[o] = clamp(base[0] * shade, 0, 1) * 255;
      data[o + 1] = clamp(base[1] * shade, 0, 1) * 255;
      data[o + 2] = clamp(base[2] * shade * 0.995, 0, 1) * 255;
      data[o + 3] = 255;
      H[i] = 0.5 + vein * 0.04;
      R[i] = clamp(0.16 + vein * 0.22 + dust * 0.06, 0, 1);
    }
  }
  ctx.putImageData(img, 0, 0);
  return { map: finish(c, true), roughnessMap: grayTexture(R, size), normalMap: normalFromHeight(H, size, 0.8) };
}

function bakeTerrazzo(seed: number, size = 512): MatTex {
  const n = new ValueNoise2(seed);
  const { c, ctx, img, data } = makeCanvas(size);
  const H = new Float32Array(size * size);
  const R = new Float32Array(size * size);
  const rnd = new RNG(seed);
  const chips: { x: number; y: number; r: number; c: RGB }[] = [];
  for (let i = 0; i < 900; i++) {
    chips.push({
      x: rnd.next() * size,
      y: rnd.next() * size,
      r: rnd.range(1.2, 4.2),
      c: rnd.weighted<RGB>([
        [[0.32, 0.31, 0.30], 4],
        [[0.55, 0.50, 0.44], 3],
        [[0.24, 0.28, 0.30], 2],
        [[0.72, 0.70, 0.66], 3],
        [[0.62, 0.40, 0.28], 1],
      ]),
    });
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      const i = y * size + x;
      const mott = n.fbm(u * 12, v * 12, 3, 16, 0.5);
      let r = 0.74, g = 0.72, b = 0.69;
      let h = 0.5;
      for (const cp of chips) {
        let dx = Math.abs(x - cp.x), dy = Math.abs(y - cp.y);
        if (dx > size / 2) dx = size - dx;
        if (dy > size / 2) dy = size - dy;
        if (dx * dx + dy * dy < cp.r * cp.r) {
          r = cp.c[0]; g = cp.c[1]; b = cp.c[2];
          h = 0.62;
          break;
        }
      }
      const shade = 0.94 + mott * 0.1;
      const o = i * 4;
      data[o] = clamp(r * shade, 0, 1) * 255;
      data[o + 1] = clamp(g * shade, 0, 1) * 255;
      data[o + 2] = clamp(b * shade, 0, 1) * 255;
      data[o + 3] = 255;
      H[i] = h;
      R[i] = 0.12 + mott * 0.1;
    }
  }
  ctx.putImageData(img, 0, 0);
  return { map: finish(c, true), roughnessMap: grayTexture(R, size), normalMap: normalFromHeight(H, size, 1.1) };
}

// ------------------------------------------------------------------ wood

function bakeWood(seed: number, size = 512, base: RGB = [0.42, 0.28, 0.18]): MatTex {
  const n = new ValueNoise2(seed);
  const { c, ctx, img, data } = makeCanvas(size);
  const H = new Float32Array(size * size);
  const R = new Float32Array(size * size);
  const planks = 6;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      const i = y * size + x;
      const pi = Math.floor(v * planks);
      const pv = (v * planks) % 1;
      const warp = n.fbm(u * 6 + pi * 3.1, v * 40, 4, 32, 0.55);
      const grain = Math.sin((u * 26 + warp * 9 + pi * 1.7) * Math.PI) * 0.5 + 0.5;
      const fine = n.fbm(u * 160, v * 160, 2, 256, 0.5);
      const gap = pv < 0.02 || pv > 0.98 ? 0.55 : 1;
      const shade = (0.78 + grain * 0.3 + (fine - 0.5) * 0.1) * gap;
      const plankTint = 0.94 + ((pi * 37) % 13) / 100;
      const o = i * 4;
      data[o] = clamp(base[0] * shade * plankTint, 0, 1) * 255;
      data[o + 1] = clamp(base[1] * shade * plankTint, 0, 1) * 255;
      data[o + 2] = clamp(base[2] * shade * plankTint, 0, 1) * 255;
      data[o + 3] = 255;
      H[i] = 0.5 + grain * 0.07 - (gap < 1 ? 0.4 : 0);
      R[i] = clamp(0.46 + grain * 0.18, 0, 1);
    }
  }
  ctx.putImageData(img, 0, 0);
  return { map: finish(c, true), roughnessMap: grayTexture(R, size), normalMap: normalFromHeight(H, size, 1.4) };
}

// ------------------------------------------------------------------ metals

function bakeBrushed(seed: number, size = 512, base: RGB = [0.66, 0.67, 0.69]): MatTex {
  const n = new ValueNoise2(seed);
  const { c, ctx, img, data } = makeCanvas(size);
  const H = new Float32Array(size * size);
  const R = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      const i = y * size + x;
      const brush = n.fbm(u * 3, v * 160, 3, 256, 0.5);
      const smudge = n.fbm(u * 8, v * 8, 4, 16, 0.55);
      const shade = 0.88 + (brush - 0.5) * 0.16 + (smudge - 0.5) * 0.09;
      const o = i * 4;
      data[o] = clamp(base[0] * shade, 0, 1) * 255;
      data[o + 1] = clamp(base[1] * shade, 0, 1) * 255;
      data[o + 2] = clamp(base[2] * shade, 0, 1) * 255;
      data[o + 3] = 255;
      H[i] = 0.5 + brush * 0.06;
      R[i] = clamp(0.22 + brush * 0.2 + smudge * 0.08, 0, 1);
    }
  }
  ctx.putImageData(img, 0, 0);
  return { map: finish(c, true), roughnessMap: grayTexture(R, size), normalMap: normalFromHeight(H, size, 0.7) };
}

function bakeRust(seed: number, size = 512): MatTex {
  const n = new ValueNoise2(seed);
  const { c, ctx, img, data } = makeCanvas(size);
  const H = new Float32Array(size * size);
  const R = new Float32Array(size * size);
  const rnd = new RNG(seed);
  const pits = new Float32Array(size * size);
  for (let i = 0; i < pits.length; i++) pits[i] = rnd.next();
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      const i = y * size + x;
      const blotch = n.fbm(u * 6, v * 6, 5, 8, 0.55);
      const scale = n.fbm(u * 40, v * 40, 3, 64, 0.5);
      const pit = pits[i] > 0.97 ? 0.6 : 0;
      const rustAmt = clamp(blotch * 1.5 - 0.25 + scale * 0.35 + pit, 0, 1);
      const r = lerp(0.22, 0.55, rustAmt) * (0.8 + scale * 0.35);
      const g = lerp(0.20, 0.31, rustAmt) * (0.8 + scale * 0.3);
      const b = lerp(0.19, 0.16, rustAmt) * (0.85 + scale * 0.25);
      const o = i * 4;
      data[o] = clamp(r, 0, 1) * 255;
      data[o + 1] = clamp(g, 0, 1) * 255;
      data[o + 2] = clamp(b, 0, 1) * 255;
      data[o + 3] = 255;
      H[i] = 0.5 + pit + scale * 0.2;
      R[i] = clamp(0.62 + rustAmt * 0.3, 0, 1);
    }
  }
  ctx.putImageData(img, 0, 0);
  return { map: finish(c, true), roughnessMap: grayTexture(R, size), normalMap: normalFromHeight(H, size, 2.4) };
}

// ------------------------------------------------------------------ misc

function bakeGround(seed: number, size = 512, kind: 'grass' | 'dirt' | 'rubble' = 'grass'): MatTex {
  const n = new ValueNoise2(seed);
  const { c, ctx, img, data } = makeCanvas(size);
  const H = new Float32Array(size * size);
  const R = new Float32Array(size * size);
  const rnd = new RNG(seed);
  const sp = new Float32Array(size * size);
  for (let i = 0; i < sp.length; i++) sp[i] = rnd.next();
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      const i = y * size + x;
      const big = n.fbm(u * 4, v * 4, 4, 8, 0.55);
      const fine = n.fbm(u * 60, v * 60, 3, 64, 0.5);
      let r: number, g: number, b: number;
      if (kind === 'grass') {
        r = 0.16 + big * 0.1 + fine * 0.05;
        g = 0.24 + big * 0.15 + fine * 0.06;
        b = 0.11 + big * 0.06 + fine * 0.03;
      } else if (kind === 'dirt') {
        r = 0.30 + big * 0.14 + fine * 0.05;
        g = 0.26 + big * 0.12 + fine * 0.04;
        b = 0.20 + big * 0.09 + fine * 0.03;
      } else {
        r = 0.36 + big * 0.16 + fine * 0.08;
        g = 0.35 + big * 0.15 + fine * 0.07;
        b = 0.33 + big * 0.14 + fine * 0.07;
      }
      if (sp[i] > 0.992) {
        const k = kind === 'grass' ? 1.35 : 1.5;
        r *= k; g *= k; b *= k;
      }
      if (kind === 'rubble' && sp[i] > 0.975 && sp[i] < 0.985) {
        r *= 0.55; g *= 0.55; b *= 0.55;
      }
      const o = i * 4;
      data[o] = clamp(r, 0, 1) * 255;
      data[o + 1] = clamp(g, 0, 1) * 255;
      data[o + 2] = clamp(b, 0, 1) * 255;
      data[o + 3] = 255;
      H[i] = 0.5 + fine * 0.5 + (sp[i] > 0.992 ? 0.7 : 0);
      R[i] = clamp(0.8 + fine * 0.18, 0, 1);
    }
  }
  ctx.putImageData(img, 0, 0);
  return { map: finish(c, true), roughnessMap: grayTexture(R, size), normalMap: normalFromHeight(H, size, 2.0) };
}

function bakeCeiling(seed: number, size = 512): MatTex {
  const { c, ctx, img, data } = makeCanvas(size);
  const n = new ValueNoise2(seed);
  const R = new Float32Array(size * size);
  const H = new Float32Array(size * size);
  const cells = 4;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      const i = y * size + x;
      const px = (u * cells) % 1, py = (v * cells) % 1;
      const edge = Math.min(px, 1 - px, py, 1 - py);
      const frame = edge < 0.035 ? 1 : 0;
      const dots = !frame && ((x % 5 === 0 && y % 5 === 0) ? 1 : 0);
      const mott = n.fbm(u * 20, v * 20, 3, 32, 0.5);
      const shade = (0.93 + mott * 0.07) * (frame ? 0.86 : 1) * (dots ? 0.88 : 1);
      const o = i * 4;
      data[o] = data[o + 1] = data[o + 2] = clamp(shade, 0, 1) * 255;
      data[o + 3] = 255;
      H[i] = frame ? 0.2 : 0.55 - (dots ? 0.1 : 0);
      R[i] = 0.9;
    }
  }
  ctx.putImageData(img, 0, 0);
  return { map: finish(c, true), roughnessMap: grayTexture(R, size), normalMap: normalFromHeight(H, size, 1.2) };
}

/** Soft radial falloff — light pools, glow cards, smoke. */
function radialCanvas(size: number, inner: string, outer: string, power = 2.2): MatTex {
  const { c, ctx } = makeCanvas(size);
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  const steps = 12;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    g.addColorStop(t, i === 0 ? inner : i === steps ? outer : mixCss(inner, outer, Math.pow(t, power)));
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return { map: finish(c, true) };
}

function mixCss(a: string, b: string, t: number): string {
  const pa = parseHex(a), pb = parseHex(b);
  return `rgba(${Math.round(lerp(pa[0], pb[0], t))},${Math.round(lerp(pa[1], pb[1], t))},${Math.round(lerp(pa[2], pb[2], t))},${lerp(pa[3], pb[3], t)})`;
}
function parseHex(h: string): [number, number, number, number] {
  const m = h.match(/rgba?\(([^)]+)\)/);
  if (m) {
    const p = m[1].split(',').map((s) => parseFloat(s));
    return [p[0], p[1], p[2], p[3] ?? 1];
  }
  const s = h.replace('#', '');
  return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16), 1];
}

function smokeCanvas(size = 256): MatTex {
  const n = new ValueNoise2(1337);
  const { c, ctx, img, data } = makeCanvas(size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      const dx = u - 0.5, dy = v - 0.5;
      const r = Math.hypot(dx, dy) * 2;
      const fall = clamp(1.0 - r, 0, 1);
      const cloud = n.fbm(u * 6, v * 6, 5, 8, 0.55);
      const fine = n.fbm(u * 24, v * 24, 3, 32, 0.5);
      const a = clamp((cloud * 0.75 + fine * 0.25) * Math.pow(fall, 1.4) * 1.7 - 0.18, 0, 1);
      const i = (y * size + x) * 4;
      data[i] = 210;
      data[i + 1] = 205;
      data[i + 2] = 200;
      data[i + 3] = a * 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return { map: finish(c, true) };
}

// ------------------------------------------------------------------ public API

export function getTextures() {
  if (cache.size) {
    return {
      concrete: cache.get('concrete')!,
      asphalt: cache.get('asphalt')!,
      paving: cache.get('paving')!,
      sidewalk: cache.get('sidewalk')!,
      marble: cache.get('marble')!,
      terrazzo: cache.get('terrazzo')!,
      wood: cache.get('wood')!,
      brushed: cache.get('brushed')!,
      rust: cache.get('rust')!,
      grass: cache.get('grass')!,
      dirt: cache.get('dirt')!,
      rubble: cache.get('rubble')!,
      ceiling: cache.get('ceiling')!,
      glow: cache.get('glow')!,
      smoke: cache.get('smoke')!,
    };
  }

  const t0 = performance.now();
  cache.set('concrete', bakeConcrete(11));
  cache.set('asphalt', bakeAsphalt(22));
  cache.set('paving', bakePaving(33, 512, 2, [0.63, 0.62, 0.60]));
  cache.set('sidewalk', bakePaving(34, 256, 4, [0.60, 0.59, 0.57]));
  cache.set('marble', bakeMarble(44, 256));
  cache.set('terrazzo', bakeTerrazzo(55, 256));
  cache.set('wood', bakeWood(66, 256));
  cache.set('brushed', bakeBrushed(77, 256));
  cache.set('rust', bakeRust(88, 256));
  cache.set('grass', bakeGround(99, 256, 'grass'));
  cache.set('dirt', bakeGround(111, 256, 'dirt'));
  cache.set('rubble', bakeGround(122, 256, 'rubble'));
  cache.set('ceiling', bakeCeiling(133, 256));
  cache.set('glow', radialCanvas(128, 'rgba(255,240,214,1)', 'rgba(255,180,90,0)'));
  cache.set('smoke', smokeCanvas(256));
  console.info(`[textures] baked in ${(performance.now() - t0).toFixed(0)}ms`);

  return {
    concrete: cache.get('concrete')!,
    asphalt: cache.get('asphalt')!,
    paving: cache.get('paving')!,
    sidewalk: cache.get('sidewalk')!,
    marble: cache.get('marble')!,
    terrazzo: cache.get('terrazzo')!,
    wood: cache.get('wood')!,
    brushed: cache.get('brushed')!,
    rust: cache.get('rust')!,
    grass: cache.get('grass')!,
    dirt: cache.get('dirt')!,
    rubble: cache.get('rubble')!,
    ceiling: cache.get('ceiling')!,
    glow: cache.get('glow')!,
    smoke: cache.get('smoke')!,
  };
}

export type Textures = ReturnType<typeof getTextures>;
