// ---------------------------------------------------------------------------
// textures.js — procedural, reference-driven skin + fin texture authoring.
//
// UV space (matches geometry.js):
//   u = 0 snout -> 1 caudal peduncle
//   v = 0 dorsal ridge -> 0.25 right flank -> 0.5 belly -> 0.75 left flank -> 1
//   e = elevation, 1 at the dorsal ridge, 0 at the belly (symmetric on both flanks)
//
// Each species painter writes: albedo (Img), a height field (Float32Array) and
// a roughness image. Normal maps are derived from the height field. Patterns are
// authored from the reference photographs in /public/refs.
// ---------------------------------------------------------------------------
import { Img, toTexture, normalTextureFromHeight, clamp, mix, smoothstep, fbm, vnoise, hash2, fract } from './imagedata.js';

const rgb = (hex) => {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mixC = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const addC = (a, b, w) => [a[0] + b[0] * w, a[1] + b[1] * w, a[2] + b[2] * w];
const scaleC = (a, k) => [a[0] * k, a[1] * k, a[2] * k];

// --- shared skin primitives ------------------------------------------------
/** overlapping scale relief. Returns mask (0..1), rim highlight and cell id. */
function scaleField(u, e, nu, nv, { squash = 1.0, tilt = 0.35, wobble = 0.0 } = {}) {
  // rows run around the girth, columns along the body; brick offset per row
  const rowF = e * nv;
  const row = Math.floor(rowF);
  const offset = (row % 2) * 0.5;
  const colF = u * nu + offset + (e * tilt * nv * 0.05);
  const col = Math.floor(colF);
  let fu = fract(colF) - 0.5;
  let fv = fract(rowF) - 0.5;
  // each scale points backwards (+u): bias the shape
  const d = Math.hypot(fu * 1.06, fv * 1.32 * squash) + wobble * (hash2(col, row) - 0.5);
  const mask = smoothstep(0.52, 0.20, d);
  const rim = smoothstep(0.56, 0.46, d) * (1 - smoothstep(0.46, 0.35, d));
  return { mask, rim, d, id: hash2(col * 1.7 + 3.1, row * 2.3 + 8.7), row, col };
}

/** organic spot field: neighbourhood search so spots overlap & vary freely */
function spotField(u, e, nx, ny, seed, opts = {}) {
  const { density = 0.75, rMin = 0.1, rMax = 0.32, jitter = 0.68 } = opts;
  const x = u * nx, y = e * ny;
  const xi = Math.floor(x), yi = Math.floor(y);
  let best = 0;
  for (let oy = -1; oy <= 1; oy++) {
    for (let ox = -1; ox <= 1; ox++) {
      const cx = xi + ox, cy = yi + oy;
      const h0 = hash2(cx * 1.7 + seed, cy * 2.3 + 7.1);
      if (h0 > density) continue;
      const px = cx + 0.5 + (hash2(cx * 5.1 + 3.3, cy * 1.9 + 9.7) - 0.5) * jitter;
      const py = cy + 0.5 + (hash2(cx * 8.3 + 1.1, cy * 4.7 + 5.9) - 0.5) * jitter;
      const rr = rMin + (rMax - rMin) * Math.pow(hash2(cx * 2.2 + 5.5, cy * 6.6 + 1.3), 1.5);
      const d = Math.hypot((x - px) * 1.0, (y - py) * 1.0);
      const v = smoothstep(rr, rr * 0.52, d);
      if (v > best) best = v;
    }
  }
  return best;
}

function eyeSocket(u, e, cu, ce, ru, re, strength = 1) {
  const d = Math.hypot((u - cu) / ru, (e - ce) / re);
  return smoothstep(1.0, 0.55, d) * strength;
}

function lateralLine(u, e) {
  // gently curving sensory line along the flank
  const line = 0.47 + 0.05 * Math.sin(u * 2.4) - 0.10 * smoothstep(0.0, 0.35, u);
  const d = Math.abs(e - line);
  return smoothstep(0.018, 0.0, d);
}

function gillLine(u, e) {
  // operculum edge: arcs from the nape down behind the cheek
  const curve = 0.185 + 0.032 * Math.sin(Math.PI * clamp((e - 0.1) / 0.85)) + 0.012 * e;
  return smoothstep(0.011, 0.0, Math.abs(u - curve));
}

/** generic per-pixel body fill with scale + optional mask callback */
function paintSkin(img, height, rough, W, H, fn) {
  const out = [0, 0, 0, 255];
  const { data } = img;
  for (let y = 0; y < H; y++) {
    const v = (y + 0.5) / H;
    const e = 1 - 2 * Math.min(v, 1 - v);
    for (let x = 0; x < W; x++) {
      const u = (x + 0.5) / W;
      const res = fn(u, e, v);
      out[0] = res.c[0]; out[1] = res.c[1]; out[2] = res.c[2]; out[3] = 255;
      const i = y * W + x;
      data[i * 4] = out[0]; data[i * 4 + 1] = out[1]; data[i * 4 + 2] = out[2]; data[i * 4 + 3] = 255;
      height[i] = res.h ?? 0.5;
      const r = clamp(res.r ?? 0.4) * 255;
      const ri = i * 4;
      rough.data[ri] = rough.data[ri + 1] = rough.data[ri + 2] = r;
      rough.data[ri + 3] = 255;
    }
  }
}

// ---------------------------------------------------------------------------
// CLOWNFISH — Amphiprion ocellaris
// bright orange, three white bars with thin black margins (reference photo)
// ---------------------------------------------------------------------------
function paintClownfish(img, height, rough, W, H) {
  const back = rgb('#d9510f');
  const mid = rgb('#f4762a');
  const belly = rgb('#ffb375');
  const snout = rgb('#e2611c');
  const white = rgb('#f7f3ea');
  const whiteShade = rgb('#e3d8c6');
  const black = rgb('#171010');
  // bands: [centre, half width, forward bulge] ; the middle bar bulges forward
  const bands = [
    [0.200, 0.056, 0.014],
    [0.492, 0.068, 0.032],
    [0.855, 0.060, 0.010],
  ];
  paintSkin(img, height, rough, W, H, (u, e) => {
    const sf = scaleField(u, e, 74, 46, { tilt: 0.5 });
    // base orange, darker dorsally & on the snout
    let c = mixC(belly, mid, smoothstep(0.0, 0.34, e));
    c = mixC(c, back, smoothstep(0.55, 1.0, e));
    const headMask = smoothstep(0.23, 0.02, u) * 0.55;
    c = mixC(c, snout, headMask);
    // scale cells: subtle value shift + warm rim, keeps the orange believable
    c = addC(c, [(sf.id - 0.5) * 12, (sf.id - 0.5) * 9, (sf.id - 0.5) * 4], 1);
    c = addC(c, [26, 15, 5], (1 - sf.mask) * 0.30);
    c = addC(c, [-8, -5, -2], sf.rim * 0.5);
    // fine epithelial speckle
    const n = fbm(u * 180, e * 90, 3);
    c = addC(c, [n * 8 - 4, n * 6 - 3, n * 4 - 2], 1);
    const skinC = c.slice ? c : [c[0], c[1], c[2]];
    c = [skinC[0], skinC[1], skinC[2]];

    // gill cover + fin-base shading
    const gill = gillLine(u, e);
    c = mixC(c, scaleC(back, 0.72), gill * 0.55);
    const pectBase = Math.exp(-Math.pow((u - 0.235) / 0.03, 2)) * Math.exp(-Math.pow((e - 0.45) / 0.16, 2));
    c = mixC(c, scaleC(mid, 0.8), pectBase * 0.5);

    // three white bars with black margins
    let bandH = 0;
    for (const [cu, hw, bulge] of bands) {
      const b = bulge * Math.sin(Math.PI * clamp(e)) * (1 - smoothstep(0.85, 1.0, e) * 0.4);
      const du = u - (cu - b);
      const halfW = hw * (0.88 + 0.12 * Math.pow(Math.sin(Math.PI * clamp(e)), 0.4));
      const inside = smoothstep(halfW + 0.004, halfW - 0.002, Math.abs(du));
      const margin = smoothstep(halfW + 0.014, halfW + 0.004, Math.abs(du)) * (1 - inside);
      if (margin > 0) c = mixC(c, black, margin);
      if (inside > 0) {
        // the white bar keeps a faint scale shadow so it reads as skin, not paint
        const bar = mixC(whiteShade, white, smoothstep(0.0, 0.6, e) * 0.6 + 0.25);
        const skinShade = 0.965 + sf.id * 0.05 - (1 - sf.mask) * 0.055;
        c = mixC(c, [bar[0] * skinShade, bar[1] * skinShade, bar[2] * skinShade], inside);
        bandH = Math.max(bandH, inside);
      }
    }

    // eye socket
    const socket = eyeSocket(u, e, 0.101, 0.60, 0.021, 0.21, 1.0);
    c = mixC(c, [58, 26, 12], socket * 0.55);
    // nostril / snout pores
    c = addC(c, [30, 16, 8], Math.exp(-Math.pow((u - 0.035) / 0.012, 2)) * Math.exp(-Math.pow((e - 0.52) / 0.2, 2)) * 0.5);

    // lateral line (interrupted in clownfish) - very subtle
    c = addC(c, [20, 12, 6], lateralLine(u, e) * 0.18);

    // mouth crease (reads in profile right at the snout)
    const mouthCrease = Math.exp(-Math.pow((u - 0.028) / 0.016, 2)) *
      Math.exp(-Math.pow((e - 0.50) / 0.085, 2));
    c = mixC(c, [40, 24, 16], mouthCrease * 0.55);


    // height: scales + bands are smoother (thicker skin)
    let h = 0.35 + sf.mask * 0.30 - sf.rim * 0.12 + (fbm(u * 300, e * 150, 2) - 0.5) * 0.05;
    h = mix(h, 0.55, bandH * 0.7) + socket * 0.12;
    return { c, h, r: 0.34 + (1 - sf.mask) * 0.12 + bandH * 0.03 };
  });
}

// ---------------------------------------------------------------------------
// YELLOW TANG — Zebrasoma flavescens
// saturated lemon yellow, disc body, white peduncular scalpel
// ---------------------------------------------------------------------------
function paintYellowTang(img, height, rough, W, H) {
  const dors = rgb('#d9a416');
  const body = rgb('#ffd21e');
  const bright = rgb('#ffe043');
  const belly = rgb('#ffe06a');
  const finBase = rgb('#f6c318');
  paintSkin(img, height, rough, W, H, (u, e) => {
    const sf = scaleField(u, e, 118, 74, { tilt: 0.2, squash: 1.1 });
    let c = mixC(belly, body, smoothstep(0.02, 0.3, e));
    c = mixC(c, bright, smoothstep(0.25, 0.6, e) * 0.6);
    c = mixC(c, dors, smoothstep(0.72, 1.0, e) * 0.75);
    // fine scale shimmer
    c = addC(c, [(sf.id - 0.5) * 16, (sf.id - 0.5) * 13, (sf.id - 0.5) * 3], 1);
    c = addC(c, [12, 9, 0], (1 - sf.mask) * 0.18);
    c = addC(c, [22, 19, 4], sf.rim * 0.35);
    // faint white mid-lateral stripe towards the front of the body
    const stripe = smoothstep(0.52, 0.56, e) * (1 - smoothstep(0.58, 0.62, e)) *
      smoothstep(0.06, 0.02, u) * 0.5;
    c = mixC(c, rgb('#ffeeb0'), stripe * 0.32);
    // gill cover crease + fin base shading
    c = mixC(c, scaleC(finBase, 0.82), gillLine(u, e) * 0.5);
    const pectBase = Math.exp(-Math.pow((u - 0.21) / 0.028, 2)) * Math.exp(-Math.pow((e - 0.46) / 0.2, 2));
    c = mixC(c, scaleC(finBase, 0.9), pectBase * 0.5);
    // eye (high on the head, framed by a pale ring)
    const socket = eyeSocket(u, e, 0.077, 0.655, 0.024, 0.26, 1.0);
    c = mixC(c, [74, 56, 12], socket * 0.75);
    c = mixC(c, [255, 247, 200], eyeSocket(u, e, 0.077, 0.655, 0.037, 0.4, 1.0) * 0.4);
    // tiny pale lips
    c = mixC(c, rgb('#fdf3c4'), Math.exp(-Math.pow((u - 0.012) / 0.014, 2)) * Math.exp(-Math.pow((e - 0.46) / 0.16, 2)) * 0.7);
    // white caudal scalpel sheath
    const sheath = Math.exp(-Math.pow((u - 0.945) / 0.022, 2)) * Math.exp(-Math.pow((e - 0.52) / 0.1, 2));
    c = mixC(c, rgb('#fbfbf2'), sheath * 0.95);
    // lateral line
    c = addC(c, [30, 24, 0], lateralLine(u, e) * 0.2);

    // mouth crease (reads in profile right at the snout)
    const mouthCrease = Math.exp(-Math.pow((u - 0.028) / 0.016, 2)) *
      Math.exp(-Math.pow((e - 0.50) / 0.085, 2));
    c = mixC(c, [40, 24, 16], mouthCrease * 0.55);


    let h = 0.4 + sf.mask * 0.22 - sf.rim * 0.08 + (fbm(u * 340, e * 170, 2) - 0.5) * 0.04;
    h += sheath * 0.35;
    return { c, h, r: 0.3 + (1 - sf.mask) * 0.12 };
  });
}

// ---------------------------------------------------------------------------
// BETTA — Betta splendens (iridescent blue-green body, dusky head)
// ---------------------------------------------------------------------------
function paintBetta(img, height, rough, W, H) {
  const head = rgb('#4c5037');
  const headLight = rgb('#6d6a45');
  const back = rgb('#1f6f78');
  const side = rgb('#39a7a9');
  const deep = rgb('#1c5f8f');
  const belly = rgb('#7a3a34');
  const vent = rgb('#a3413a');
  paintSkin(img, height, rough, W, H, (u, e) => {
    const sf = scaleField(u, e, 30, 17, { tilt: 0.8, wobble: 0.06 });
    // body: teal-green iridescence, darker toward the back, red toward the belly
    let c = mixC(vent, side, smoothstep(0.0, 0.35, e));
    c = mixC(c, back, smoothstep(0.55, 0.95, e) * 0.9);
    // strong individual scale iridescence (metallic sheen)
    const sheen = Math.pow(sf.mask, 1.2) * (0.55 + 0.45 * Math.sin(u * 34 + e * 20));
    c = mixC(c, deep, sheen * 0.35);
    c = addC(c, [12 + sf.id * 40, 30 + sf.id * 46, 28 + sf.id * 40], sf.mask * 0.8);
    c = addC(c, [10, 22, 24], sf.rim * 0.5);
    // dusky olive head + operculum
    const headMask = smoothstep(0.26, 0.10, u);
    c = mixC(c, mixC(headLight, head, 0.4 + 0.4 * sf.id), headMask * 0.85);
    // mouth and cheek shading
    c = mixC(c, rgb('#33281f'), Math.exp(-Math.pow((u - 0.03) / 0.02, 2)) * Math.exp(-Math.pow((e - 0.55) / 0.18, 2)) * 0.7);
    // branchiostegal red flush under the jaw
    c = mixC(c, rgb('#8d3a33'), smoothstep(0.22, 0.05, u) * smoothstep(0.4, 0.1, e) * 0.55);
    // operculum seam
    c = mixC(c, scaleC(head, 0.6), gillLine(u, e) * 0.6);
    // red dorsal-caudal saddle (the reference shows red in the unpaired fins)
    c = mixC(c, rgb('#8f3b2f'), smoothstep(0.78, 0.95, u) * (1 - smoothstep(0.2, 0.7, e)) * 0.5);
    // eye
    const socket = eyeSocket(u, e, 0.098, 0.62, 0.022, 0.24, 1.0);
    c = mixC(c, [24, 18, 10], socket * 0.8);
    // vertical stress bars, very faint
    const bars = Math.pow(Math.max(0, Math.sin(u * 62.0)), 12) * smoothstep(0.35, 0.8, u) * 0.08;
    c = addC(c, [-20, -10, -6], bars);

    // mouth crease (reads in profile right at the snout)
    const mouthCrease = Math.exp(-Math.pow((u - 0.028) / 0.016, 2)) *
      Math.exp(-Math.pow((e - 0.50) / 0.085, 2));
    c = mixC(c, [40, 24, 16], mouthCrease * 0.55);


    let h = 0.28 + sf.mask * 0.55 - sf.rim * 0.22 + (fbm(u * 260, e * 130, 2) - 0.5) * 0.05;
    return { c, h, r: 0.24 + (1 - sf.mask) * 0.16 };
  });
}

// ---------------------------------------------------------------------------
// PORCUPINE PUFFER — Diodon holocanthus
// olive-tan leathery skin, dark spots and blotches, no scales
// ---------------------------------------------------------------------------
function paintPuffer(img, height, rough, W, H) {
  const dors = rgb('#6a6039');
  const body = rgb('#928453');
  const flank = rgb('#ab9a66');
  const belly = rgb('#d6c9a0');
  const dark = rgb('#332b1b');
  const lip = rgb('#d9cfb2');
  paintSkin(img, height, rough, W, H, (u, e) => {
    // leathery base
    let c = mixC(belly, flank, smoothstep(0.0, 0.26, e));
    c = mixC(c, body, smoothstep(0.26, 0.62, e));
    c = mixC(c, dors, smoothstep(0.58, 0.92, e) * 1.0);
    c = addC(c, [-14, -12, -8], smoothstep(0.85, 1.0, e) * 0.6);
    // mottling + fine speckle
    const n1 = fbm(u * 26, e * 18, 4);
    const n2 = fbm(u * 190, e * 130, 3);
    c = addC(c, [(n1 - 0.5) * 26, (n1 - 0.5) * 24, (n1 - 0.5) * 16], 1);
    c = addC(c, [(n2 - 0.5) * 16, (n2 - 0.5) * 14, (n2 - 0.5) * 10], 1);
    // dense black spots over the upper two thirds (organic, varied sizes)
    let spot = Math.max(
      spotField(u, e, 27, 9.5, 3.7, { density: 0.72, rMin: 0.10, rMax: 0.33 }),
      spotField(u, e, 51, 18, 11.3, { density: 0.34, rMin: 0.08, rMax: 0.22 }) * 0.85,
    );
    spot *= smoothstep(0.13, 0.26, e) * (1 - smoothstep(0.94, 1.0, e));
    c = mixC(c, dark, spot * 0.9);
    // broad brown bars/blotches (behind the eye, mid-back, above the pectoral)
    const bar = (cu2, w, eu = 0.3) => {
      const b = Math.exp(-Math.pow((u - cu2) / w, 2));
      return b * smoothstep(eu, eu + 0.25, e) * (1 - smoothstep(0.94, 1.0, e));
    };
    let blot = Math.max(
      bar(0.150, 0.030, 0.18) * 0.95,
      bar(0.500, 0.085, 0.40) * 0.72,
      bar(0.300, 0.055, 0.36) * 0.55,
      bar(0.810, 0.070, 0.46) * 0.60,
    );
    blot = Math.min(1, Math.pow(blot, 0.85));
    c = mixC(c, [70, 58, 36], blot * 0.75);
    // lips / beak area
    const lipMask = smoothstep(0.06, 0.0, u) * smoothstep(0.15, 0.35, e) * (1 - smoothstep(0.65, 0.85, e));
    c = mixC(c, lip, lipMask * 0.8);
    c = addC(c, [24, 20, 12], Math.exp(-Math.pow((u - 0.045) / 0.012, 2)) * Math.exp(-Math.pow((e - 0.5) / 0.09, 2)) * 0.8);
    // eyes (large, high and far forward)
    const socket = eyeSocket(u, e, 0.175, 0.585, 0.034, 0.25, 1.0);
    c = mixC(c, [34, 27, 15], socket * 0.8);
    // brown bar across the eye
    c = mixC(c, [64, 52, 31], eyeSocket(u, e, 0.172, 0.58, 0.075, 0.52, 1.0) * 0.38);
    // skin wrinkles
    c = addC(c, [10, 9, 6], (fbm(u * 70 + e * 3, e * 70, 3) - 0.5) * 0.6);
    // mouth crease
    c = mixC(c, [58, 40, 24], Math.exp(-Math.pow((u - 0.022) / 0.016, 2)) * Math.exp(-Math.pow((e - 0.50) / 0.10, 2)) * 0.5);

    let h = 0.45 + (n2 - 0.5) * 0.10 + (fbm(u * 420, e * 240, 2) - 0.5) * 0.06;
    h -= spot * 0.10;
    h += lipMask * 0.12;
    return { c, h, r: 0.52 + (n1 - 0.5) * 0.12 + lipMask * 0.1 };
  });
}

// ---------------------------------------------------------------------------
// MAHI-MAHI — Coryphaena hippurus (juvenile, as kept in the open-water tank)
// electric blue-green back, golden flank, silver belly, blue spots
// ---------------------------------------------------------------------------
function paintMahi(img, height, rough, W, H) {
  const back = rgb('#0a3f52');
  const midBack = rgb('#1a7659');
  const flank = rgb('#c2b43c');
  const gold = rgb('#d9c64b');
  const belly = rgb('#dfe4cc');
  const cheek = rgb('#c6d46c');
  paintSkin(img, height, rough, W, H, (u, e) => {
    const sf = scaleField(u, e, 150, 96, { tilt: 0.1, squash: 1.15 });
    let c = mixC(belly, gold, smoothstep(0.03, 0.32, e));
    c = mixC(c, flank, smoothstep(0.30, 0.56, e));
    c = mixC(c, midBack, smoothstep(0.58, 0.82, e));
    c = mixC(c, back, smoothstep(0.80, 1.0, e) * 0.95);
    // silvery lateral sheen under the gold
    c = mixC(c, rgb('#cfd9c4'), (1 - smoothstep(0.06, 0.24, e)) * 0.5);
    // metallic shimmer bands along the flank
    const shimmer = Math.sin(u * 8.0 + e * 26.0) * 0.5 + 0.5;
    c = addC(c, [18, 24, 10], shimmer * 0.18 * smoothstep(0.35, 0.7, e) * (1 - smoothstep(0.8, 1.0, e)));
    // very fine scales
    c = addC(c, [(sf.id - 0.5) * 12, (sf.id - 0.5) * 12, (sf.id - 0.5) * 6], 1);
    c = addC(c, [10, 12, 4], sf.rim * 0.2);
    // electric blue / teal spots scattered over the flank and back
    const spotA = spotField(u, e, 62, 22, 5.2, { density: 0.55, rMin: 0.10, rMax: 0.26, jitter: 0.8 });
    const spotB = spotField(u, e, 34, 12, 19.1, { density: 0.45, rMin: 0.12, rMax: 0.30, jitter: 0.8 });
    const spot = Math.max(spotA, spotB) * smoothstep(0.2, 0.42, e) * (1 - smoothstep(0.9, 1.0, e));
    c = mixC(c, mixC(rgb('#35c2d4'), rgb('#2b62c8'), spotB), spot * 0.8);
    // head: blue-green above, yellow cheek, dark snout
    const headMask = smoothstep(0.24, 0.06, u);
    c = mixC(c, cheek, headMask * smoothstep(0.2, 0.55, e) * 0.55);
    c = mixC(c, scaleC(back, 1.05), headMask * smoothstep(0.65, 0.95, e) * 0.6);
    c = addC(c, [14, 12, 2], (fbm(u * 40, e * 30, 3) - 0.5) * 0.5);
    // gill cover + pectoral shading
    c = mixC(c, scaleC(midBack, 0.92), gillLine(u, e) * 0.28);
    const pect = Math.exp(-Math.pow((u - 0.20) / 0.03, 2)) * Math.exp(-Math.pow((e - 0.5) / 0.13, 2));
    c = mixC(c, scaleC(flank, 0.85), pect * 0.45);
    // eye
    const socket = eyeSocket(u, e, 0.088, 0.585, 0.024, 0.22, 1.0);
    c = mixC(c, [20, 30, 26], socket * 0.8);
    // mouth line
    c = mixC(c, rgb('#2c3a2a'), Math.exp(-Math.pow((u - 0.015) / 0.018, 2)) * Math.exp(-Math.pow((e - 0.52) / 0.13, 2)) * 0.65);
    c = addC(c, [18, 16, 6], lateralLine(u, e) * 0.2);

    // mouth crease (reads in profile right at the snout)
    const mouthCrease = Math.exp(-Math.pow((u - 0.028) / 0.016, 2)) *
      Math.exp(-Math.pow((e - 0.50) / 0.085, 2));
    c = mixC(c, [40, 24, 16], mouthCrease * 0.55);

    let h = 0.34 + sf.mask * 0.16 - sf.rim * 0.06 + (fbm(u * 360, e * 190, 2) - 0.5) * 0.03;
    return { c, h, r: 0.26 + (1 - sf.mask) * 0.10 + (1 - smoothstep(0.5, 0.9, e)) * 0.04 };
  });
}

export const bodyPainters = {
  clownfish: paintClownfish,
  yellowTang: paintYellowTang,
  betta: paintBetta,
  puffer: paintPuffer,
  mahi: paintMahi,
};

// ---------------------------------------------------------------------------
// fin membranes
// ---------------------------------------------------------------------------
/**
 * Fin UVs: u = base -> trailing edge, v = across the fin (0..1).
 * Rays radiate from the base, so they are lines of constant v.
 */
export function paintFin(cfg, W = 256, H = 256) {
  const img = new Img(W, H);
  const {
    base = ['#f4762a', '#d9510f'],
    tip = ['#3a1a0c', '#120a06'],
    rays = 22,
    rayDark = 0.55,
    tipStart = 0.55,
    tipPower = 1.5,
    raySharp = 0.55,
    alpha = 0.95,
    edgeFade = 0.25,
    tint = 0.94,
    translucency = 0.0,
    iridescent = null,      // [color, amount]
    membraneNoise = 0.06,
    spots = null,           // {count, color, size}
    stripes = null,         // {count, color, width, dir: 'u'|'v'}
    fineRays = 0,
  } = cfg;
  const cBase = Array.isArray(base[0]) ? base : base.map(rgb);
  const cTip = Array.isArray(tip[0]) ? tip : tip.map(rgb);
  const rayColor = cBase[1] || cBase[0];
  const tintedBase = cBase.map((c, i) => (i === 0 ? c : c.map((v) => v * (cfg.tint ?? 0.94))));
  const out = [0, 0, 0, 255];
  for (let y = 0; y < H; y++) {
    const v = (y + 0.5) / H;
    for (let x = 0; x < W; x++) {
      const u = (x + 0.5) / W;
      // membrane colour: base -> tip gradient with a soft, uneven transition
      const n = fbm(u * 9 + 3, v * 7 + 11, 3);
      const t = Math.pow(smoothstep(tipStart, 1.0, u * (0.9 + 0.2 * n)), tipPower);
      let c = mixC(tintedBase[0], cTip[0], t);
      // radial ray striations
      const rp = fract(v * rays);
      const dist = Math.abs(rp - 0.5) * 2;                 // 0 at ray centre
      const rayLine = smoothstep(raySharp, 0.0, Math.abs(rp - 0.5));
      const rayThin = Math.pow(1 - dist, 8);
      const rayMix = Math.min(1, rayLine * rayDark + rayThin * 0.25);
      // rays are denser / darker than the webbing between them
      c = mixC(c, rayColor, rayMix * 0.26);
      c = addC(c, [-16, -14, -11], rayLine * 0.28);
      if (fineRays > 0) {
        const fr = fract(v * fineRays + 0.25);
        c = addC(c, [-14, -12, -8], smoothstep(0.35, 0, Math.abs(fr - 0.5)) * 0.35);
      }
      // translucent membrane between rays gets lighter/airier
      if (translucency > 0) {
        const memb = 1 - rayLine;
        c = mixC(c, [235, 245, 250], memb * translucency * 0.35 * (0.35 + 0.65 * u));
      }
      if (iridescent) {
        const ic = rgb(iridescent[0]);
        const amt = iridescent[1] * (0.4 + 0.6 * Math.sin(v * 9.0 + u * 4.0));
        c = mixC(c, ic, clamp(amt) * (0.3 + 0.7 * rayLine));
      }
      if (stripes) {
        const f = stripes.dir === 'v' ? v : u;
        const s = Math.pow(Math.abs(Math.sin(f * Math.PI * stripes.count)), 8);
        c = mixC(c, rgb(stripes.color), s * stripes.width);
      }
      if (spots) {
        const su = u * spots.count, se = v * spots.count * 0.7;
        const h1 = hash2(Math.floor(su) * 3.1, Math.floor(se) * 7.7);
        const dd = Math.hypot(fract(su) - 0.5, fract(se) - 0.5);
        if (h1 > 0.55) c = mixC(c, rgb(spots.color), smoothstep(spots.size, 0, dd) * 0.8);
      }
      // membrane mottling / veins
      c = addC(c, [(n - 0.5) * 30, (n - 0.5) * 26, (n - 0.5) * 20], membraneNoise * 2);

      // alpha: soft trailing edge, soft top/bottom margins, rays more solid
      const edge = 1 - smoothstep(0.82, 1.0, u) * edgeFade - smoothstep(0.0, 0.06, u) * 0.06;
      const side = smoothstep(0.0, 0.06, v) * smoothstep(1.0, 0.94, v);
      let a = alpha * edge * (0.55 + 0.45 * side) * (1 - translucency * (1 - rayLine * 0.8) * 0.45);
      // irregular frayed border (betta / crowntail look)
      a *= 1 - smoothstep(0.9, 1.0, u) * fbm(v * 24, 5, 2) * 0.5;
      a = clamp(a);

      const i = (y * W + x) * 4;
      img.data[i] = clamp(c[0], 0, 255);
      img.data[i + 1] = clamp(c[1], 0, 255);
      img.data[i + 2] = clamp(c[2], 0, 255);
      img.data[i + 3] = a * 255;
    }
  }
  return toTexture(img, { srgb: true, wrapS: 1000, wrapT: 1000 });
}

/** glossy eye: dark pupil, gold/silver iris ring, dark limbus */
export function paintEye(cfg = {}) {
  const W = 256, H = 128;
  const {
    iris = '#c9a227',
    irisInner = '#6b4e10',
    pupil = '#080606',
    limbus = '#1a1210',
    highlight = true,
  } = cfg;
  const img = new Img(W, H);
  const cIris = rgb(iris), cInner = rgb(irisInner), cPupil = rgb(pupil), cLimb = rgb(limbus);
  img.fill((u, v, out) => {
    // angular distance to the sphere's forward pole (u=0.5, v=0.5)
    const du = (u - 0.5) * 2 * Math.PI;
    const dv = (v - 0.5) * Math.PI;
    const ang = Math.hypot(du * Math.cos(dv), dv);
    const rNorm = ang / 1.35; // 0 at pole -> ~1 at 78 deg
    let c;
    if (rNorm < 0.42) c = cPupil;
    else if (rNorm < 0.55) c = mixC(cPupil, cInner, smoothstep(0.42, 0.55, rNorm));
    else if (rNorm < 0.98) {
      const t = smoothstep(0.55, 0.95, rNorm);
      c = mixC(cInner, cIris, t);
      const fib = Math.sin(ang * 64.0) * 0.5 + 0.5;
      c = addC(c, [(fib - 0.5) * 22, (fib - 0.5) * 17, (fib - 0.5) * 7], 1);
      c = scaleC(c, 1 - smoothstep(0.72, 0.98, rNorm) * 0.5);
    } else if (rNorm < 1.06) c = mixC(cIris, cLimb, smoothstep(0.98, 1.06, rNorm));
    else c = cLimb;
    // soft specular kick upper-left
    if (highlight) {
      const hd = Math.hypot(u - 0.44, (v - 0.30) * 1.8);
      c = addC(c, [255, 250, 240], smoothstep(0.09, 0.0, hd) * 0.55);
    }
    out[0] = c[0]; out[1] = c[1]; out[2] = c[2]; out[3] = 255;
  });
  return toTexture(img, { srgb: true });
}

// ---------------------------------------------------------------------------
// high level: build every texture for a species
// ---------------------------------------------------------------------------
export function buildBodyTextures(speciesId, W = 1024, H = 512) {
  const img = new Img(W, H);
  const rough = new Img(W, H);
  const height = new Float32Array(W * H);
  const painter = bodyPainters[speciesId];
  if (!painter) throw new Error('unknown species ' + speciesId);
  painter(img, height, rough, W, H);

  // roughness is low-frequency -> half resolution is plenty
  const rw = W / 2, rh = H / 2;
  const roughSmall = new Img(rw, rh);
  for (let y = 0; y < rh; y++) {
    for (let x = 0; x < rw; x++) {
      const i = ((y * 2) * W + x * 2) * 4;
      const o = (y * rw + x) * 4;
      roughSmall.data[o] = rough.data[i];
      roughSmall.data[o + 1] = rough.data[i + 1];
      roughSmall.data[o + 2] = rough.data[i + 2];
      roughSmall.data[o + 3] = 255;
    }
  }
  const map = toTexture(img, { srgb: true, anisotropy: 8 });
  const normalMap = normalTextureFromHeight(height, W, H, 11.0);
  const roughnessMap = toTexture(roughSmall, { srgb: false });
  return { map, normalMap, roughnessMap };
}
