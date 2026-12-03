import * as THREE from "three";

/*==========================================================================================================================================
  100% PROCEDURAL PBR TEXTURE SYNTHESIZER FOR LEVEL 1 SUSPENSION BRIDGE
  Zero external image assets — all Albedo, Roughness, Bump & Normal maps are generated deterministically on offscreen canvases.
==========================================================================================================================================*/

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

function toTexture(canvas, { colorSpace = THREE.NoColorSpace, repeatX = 1, repeatY = 1, anisotropy = 8 } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = colorSpace;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

function hexToRgb(hex) {
  const c = new THREE.Color(hex);
  return [Math.round(c.r * 255), Math.round(c.g * 255), Math.round(c.b * 255)];
}

// ── 1. Highway Asphalt Roadway (6-Lane Divided Highway + Tire Tracks + Lane Stripes + Expansion Joint) ──
export function createAsphaltTextureSet({ lanesPerDirection = 3, weathering = 0.35 } = {}) {
  const W = 1024;
  const H = 1024;
  const rng = mulberry32(41091);

  const alb = makeCanvas(W, H);
  const rgh = makeCanvas(W, H);
  const bmp = makeCanvas(W, H);
  const aCtx = alb.getContext("2d");
  const rCtx = rgh.getContext("2d");
  const bCtx = bmp.getContext("2d");

  // Base weathered asphalt
  aCtx.fillStyle = "#2b2e33";
  aCtx.fillRect(0, 0, W, H);
  rCtx.fillStyle = "rgb(208,208,208)";
  rCtx.fillRect(0, 0, W, H);
  bCtx.fillStyle = "rgb(128,128,128)";
  bCtx.fillRect(0, 0, W, H);

  // Fine stone aggregate grain
  const aImg = aCtx.getImageData(0, 0, W, H);
  const rImg = rCtx.getImageData(0, 0, W, H);
  const bImg = bCtx.getImageData(0, 0, W, H);
  const ad = aImg.data;
  const rd = rImg.data;
  const bd = bImg.data;

  for (let i = 0; i < W * H; i++) {
    const n = (rng() - 0.5) * 26;
    const speck = rng() > 0.965 ? 24 : rng() < 0.035 ? -18 : 0;
    const idx = i * 4;
    const base = 42 + n + speck;
    ad[idx] = Math.max(18, Math.min(95, base + 1));
    ad[idx + 1] = Math.max(18, Math.min(96, base + 2));
    ad[idx + 2] = Math.max(20, Math.min(102, base + 5));
    ad[idx + 3] = 255;

    const rv = Math.max(135, Math.min(248, 212 - speck * 0.8 + n * 0.6));
    rd[idx] = rd[idx + 1] = rd[idx + 2] = rv;
    rd[idx + 3] = 255;

    const bv = Math.max(70, Math.min(200, 128 + n * 1.4 + speck * 1.5));
    bd[idx] = bd[idx + 1] = bd[idx + 2] = bv;
    bd[idx + 3] = 255;
  }
  aCtx.putImageData(aImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  // Broad subtle longitudinal paving streaks & tire-rut darkening in every lane
  const margin = 0.075; // outer shoulders
  const medianHalf = 0.032;
  const sideSpan = 0.5 - margin - medianHalf;

  function drawTireWear(uCenter, laneWidth) {
    for (const offset of [-0.26, 0.26]) {
      const cx = (uCenter + offset * laneWidth) * W;
      const rw = laneWidth * 0.24 * W;
      const g = aCtx.createLinearGradient(cx - rw, 0, cx + rw, 0);
      g.addColorStop(0, "rgba(14,15,18,0)");
      g.addColorStop(0.5, `rgba(12,13,16,${0.26 + weathering * 0.18})`);
      g.addColorStop(1, "rgba(14,15,18,0)");
      aCtx.fillStyle = g;
      aCtx.fillRect(cx - rw, 0, rw * 2, H);

      // Polished smoother rubber wear in roughness map
      const rg = rCtx.createLinearGradient(cx - rw, 0, cx + rw, 0);
      rg.addColorStop(0, "rgba(140,140,140,0)");
      rg.addColorStop(0.5, `rgba(120,120,120,${0.32 + weathering * 0.14})`);
      rg.addColorStop(1, "rgba(140,140,140,0)");
      rCtx.fillStyle = rg;
      rCtx.fillRect(cx - rw, 0, rw * 2, H);
    }
  }

  const laneW = sideSpan / lanesPerDirection;
  for (let side = 0; side < 2; side++) {
    const startU = side === 0 ? margin : 0.5 + medianHalf;
    for (let l = 0; l < lanesPerDirection; l++) {
      drawTireWear(startU + (l + 0.5) * laneW, laneW);
    }
  }

  // Tar crack seal lines for realism
  const crackCount = Math.round(6 + weathering * 18);
  aCtx.strokeStyle = "rgba(15,16,18,0.62)";
  rCtx.strokeStyle = "rgba(110,110,110,0.55)";
  for (let c = 0; c < crackCount; c++) {
    let x = (margin + rng() * (1 - margin * 2)) * W;
    let y = rng() * H;
    aCtx.lineWidth = 1.5 + rng() * 1.8;
    aCtx.beginPath();
    aCtx.moveTo(x, y);
    for (let s = 0; s < 14; s++) {
      x += (rng() - 0.5) * 32;
      y += (rng() - 0.35) * 44;
      aCtx.lineTo(x, y);
    }
    aCtx.stroke();
  }

  // Painted Highway Markings (outer solid white edge lines, dashed white lane dividers, solid yellow median edge lines)
  const paintAlpha = Math.max(0.58, 0.94 - weathering * 0.28);

  // Outer shoulder solid white lines
  aCtx.fillStyle = `rgba(232,235,238,${paintAlpha})`;
  aCtx.fillRect(margin * W - 4, 0, 7, H);
  aCtx.fillRect((1 - margin) * W - 3, 0, 7, H);

  // Inner median yellow lines flanking central barrier
  aCtx.fillStyle = `rgba(234,179,48,${paintAlpha})`;
  aCtx.fillRect((0.5 - medianHalf - 0.008) * W, 0, 7, H);
  aCtx.fillRect((0.5 + medianHalf + 0.001) * W, 0, 7, H);

  // Dashed lane lines
  aCtx.fillStyle = `rgba(228,232,236,${paintAlpha})`;
  const dashCount = 4;
  const dashStep = H / dashCount;
  for (let side = 0; side < 2; side++) {
    const startU = side === 0 ? margin : 0.5 + medianHalf;
    for (let l = 1; l < lanesPerDirection; l++) {
      const lx = (startU + l * laneW) * W - 3;
      for (let d = 0; d < dashCount; d++) {
        aCtx.fillRect(lx, d * dashStep + 22, 6, dashStep * 0.42);
      }
    }
  }

  // Steel Finger-Plate Expansion Joint seam along bottom edge of each bay tile
  aCtx.fillStyle = "#3e4249";
  aCtx.fillRect(0, H - 14, W, 14);
  aCtx.fillStyle = "#181a1e";
  aCtx.fillRect(0, H - 8, W, 3);
  rCtx.fillStyle = "rgb(95,95,95)";
  rCtx.fillRect(0, H - 14, W, 14);
  bCtx.fillStyle = "rgb(185,185,185)";
  bCtx.fillRect(0, H - 14, W, 14);
  bCtx.fillStyle = "rgb(45,45,45)";
  bCtx.fillRect(0, H - 8, W, 3);

  return {
    map: toTexture(alb, { colorSpace: THREE.SRGBColorSpace }),
    roughnessMap: toTexture(rgh),
    bumpMap: toTexture(bmp),
  };
}

// ── 2. Painted Riveted Structural Steel (Towers, Trusses, Beams, Gussets) ──
export function createStructuralSteelTextureSet({ paintColor = "#b83b24", weathering = 0.35 } = {}) {
  const W = 512;
  const H = 512;
  const rng = mulberry32(88317);
  const [pr, pg, pb] = hexToRgb(paintColor);

  const alb = makeCanvas(W, H);
  const rgh = makeCanvas(W, H);
  const bmp = makeCanvas(W, H);
  const aCtx = alb.getContext("2d");
  const rCtx = rgh.getContext("2d");
  const bCtx = bmp.getContext("2d");

  aCtx.fillStyle = `rgb(${pr},${pg},${pb})`;
  aCtx.fillRect(0, 0, W, H);
  rCtx.fillStyle = "rgb(112,112,112)";
  rCtx.fillRect(0, 0, W, H);
  bCtx.fillStyle = "rgb(128,128,128)";
  bCtx.fillRect(0, 0, W, H);

  // Subtle painted metal variation & sun-faded panel mottling
  for (let i = 0; i < 420; i++) {
    const x = rng() * W;
    const y = rng() * H;
    const rw = 24 + rng() * 90;
    const rh = 24 + rng() * 120;
    const d = (rng() - 0.5) * 20;
    aCtx.fillStyle = `rgba(${Math.max(0, Math.min(255, pr + d))},${Math.max(0, Math.min(255, pg + d))},${Math.max(0, Math.min(255, pb + d))},0.16)`;
    aCtx.fillRect(x, y, rw, rh);

    const rv = Math.round(92 + rng() * 68);
    rCtx.fillStyle = `rgba(${rv},${rv},${rv},0.22)`;
    rCtx.fillRect(x, y, rw, rh);
  }

  // Steel plate grid seams & riveted flange bands
  const cols = 4;
  const rows = 4;
  const cw = W / cols;
  const ch = H / rows;

  for (let r = 0; r < rows; r++) {
    const y = r * ch;
    aCtx.fillStyle = "rgba(0,0,0,0.28)";
    aCtx.fillRect(0, y, W, 3);
    aCtx.fillStyle = "rgba(255,255,255,0.08)";
    aCtx.fillRect(0, y + 3, W, 2);
    bCtx.fillStyle = "rgb(55,55,55)";
    bCtx.fillRect(0, y, W, 3);

    // Horizontal rivet rows along plate seams
    for (let x = 10; x < W; x += 18) {
      aCtx.fillStyle = "rgba(0,0,0,0.22)";
      aCtx.beginPath();
      aCtx.arc(x, y + 10, 2.3, 0, Math.PI * 2);
      aCtx.fill();
      bCtx.fillStyle = "rgb(220,220,220)";
      bCtx.beginPath();
      bCtx.arc(x, y + 10, 2.4, 0, Math.PI * 2);
      bCtx.fill();
    }
  }
  for (let c = 0; c < cols; c++) {
    const x = c * cw;
    aCtx.fillStyle = "rgba(0,0,0,0.24)";
    aCtx.fillRect(x, 0, 3, H);
    bCtx.fillStyle = "rgb(60,60,60)";
    bCtx.fillRect(x, 0, 3, H);
  }

  // Vertical rain-drip rust & marine salt weathering streaks from seams
  const streaks = Math.round(18 + weathering * 75);
  for (let i = 0; i < streaks; i++) {
    const x = rng() * W;
    const y0 = Math.floor(rng() * rows) * ch + 4;
    const len = 26 + rng() * (90 + weathering * 140);
    const w = 2 + rng() * 7;
    const grad = aCtx.createLinearGradient(0, y0, 0, y0 + len);
    grad.addColorStop(0, `rgba(92,42,22,${0.25 + weathering * 0.4})`);
    grad.addColorStop(0.55, `rgba(74,36,20,${0.12 + weathering * 0.22})`);
    grad.addColorStop(1, "rgba(74,36,20,0)");
    aCtx.fillStyle = grad;
    aCtx.fillRect(x, y0, w, len);

    // Rust is much rougher than glossy bridge paint
    const rGrad = rCtx.createLinearGradient(0, y0, 0, y0 + len);
    rGrad.addColorStop(0, `rgba(235,235,235,${0.4 + weathering * 0.45})`);
    rGrad.addColorStop(1, "rgba(235,235,235,0)");
    rCtx.fillStyle = rGrad;
    rCtx.fillRect(x, y0, w, len);
  }

  return {
    map: toTexture(alb, { colorSpace: THREE.SRGBColorSpace, repeatX: 2, repeatY: 4 }),
    roughnessMap: toTexture(rgh, { repeatX: 2, repeatY: 4 }),
    bumpMap: toTexture(bmp, { repeatX: 2, repeatY: 4 }),
  };
}

// ── 3. Marine Reinforced Concrete (Piers, Caissons, Anchorages, Jersey Barriers) ──
export function createConcreteTextureSet({ tideStain = false, weathering = 0.35 } = {}) {
  const W = 512;
  const H = 512;
  const rng = mulberry32(tideStain ? 55201 : 33019);

  const alb = makeCanvas(W, H);
  const rgh = makeCanvas(W, H);
  const bmp = makeCanvas(W, H);
  const aCtx = alb.getContext("2d");
  const rCtx = rgh.getContext("2d");
  const bCtx = bmp.getContext("2d");

  aCtx.fillStyle = "#919496";
  aCtx.fillRect(0, 0, W, H);
  rCtx.fillStyle = "rgb(214,214,214)";
  rCtx.fillRect(0, 0, W, H);
  bCtx.fillStyle = "rgb(128,128,128)";
  bCtx.fillRect(0, 0, W, H);

  // Aggregate & formwork blotches
  for (let i = 0; i < 650; i++) {
    const x = rng() * W;
    const y = rng() * H;
    const s = 10 + rng() * 55;
    const v = Math.round(122 + (rng() - 0.5) * 44);
    aCtx.fillStyle = `rgba(${v},${v},${v - 2},0.16)`;
    aCtx.fillRect(x, y, s, s * 0.7);
    const bv = Math.round(110 + rng() * 36);
    bCtx.fillStyle = `rgba(${bv},${bv},${bv},0.2)`;
    bCtx.fillRect(x, y, s, s * 0.7);
  }

  // Horizontal concrete pour lift lines & tie-rod holes
  for (let y = 0; y < H; y += 64) {
    aCtx.fillStyle = "rgba(40,42,45,0.22)";
    aCtx.fillRect(0, y, W, 2);
    bCtx.fillStyle = "rgb(82,82,82)";
    bCtx.fillRect(0, y, W, 2);
    for (let x = 32; x < W; x += 64) {
      aCtx.fillStyle = "rgba(32,34,36,0.34)";
      aCtx.beginPath();
      aCtx.arc(x, y + 32, 3, 0, Math.PI * 2);
      aCtx.fill();
      bCtx.fillStyle = "rgb(60,60,60)";
      bCtx.beginPath();
      bCtx.arc(x, y + 32, 3, 0, Math.PI * 2);
      bCtx.fill();
    }
  }

  // Vertical rain runoff streaks
  for (let i = 0; i < 36 + weathering * 40; i++) {
    const x = rng() * W;
    const y0 = rng() * H * 0.5;
    const len = 60 + rng() * 220;
    const g = aCtx.createLinearGradient(0, y0, 0, y0 + len);
    g.addColorStop(0, `rgba(48,50,48,${0.18 + weathering * 0.18})`);
    g.addColorStop(1, "rgba(48,50,48,0)");
    aCtx.fillStyle = g;
    aCtx.fillRect(x, y0, 4 + rng() * 14, len);
  }

  // Wet tide-line & marine algae band for water caissons
  if (tideStain) {
    const tg = aCtx.createLinearGradient(0, H * 0.55, 0, H);
    tg.addColorStop(0, "rgba(28,36,28,0)");
    tg.addColorStop(0.45, "rgba(38,52,35,0.52)");
    tg.addColorStop(0.75, "rgba(20,30,24,0.78)");
    tg.addColorStop(1, "rgba(14,19,18,0.88)");
    aCtx.fillStyle = tg;
    aCtx.fillRect(0, H * 0.55, W, H * 0.45);

    // Wet concrete near waterline is glossy (low roughness!)
    const rg = rCtx.createLinearGradient(0, H * 0.62, 0, H);
    rg.addColorStop(0, "rgba(214,214,214,0)");
    rg.addColorStop(0.6, "rgba(75,75,75,0.75)");
    rg.addColorStop(1, "rgba(42,42,42,0.92)");
    rCtx.fillStyle = rg;
    rCtx.fillRect(0, H * 0.62, W, H * 0.38);
  }

  return {
    map: toTexture(alb, { colorSpace: THREE.SRGBColorSpace, repeatX: tideStain ? 2 : 3, repeatY: tideStain ? 1 : 2 }),
    roughnessMap: toTexture(rgh, { repeatX: tideStain ? 2 : 3, repeatY: tideStain ? 1 : 2 }),
    bumpMap: toTexture(bmp, { repeatX: tideStain ? 2 : 3, repeatY: tideStain ? 1 : 2 }),
  };
}

// ── 4. Braided Helical Steel Suspension Cable ──
export function createSteelCableTextureSet({ paintColor = "#b83b24" } = {}) {
  const W = 256;
  const H = 256;
  const [pr, pg, pb] = hexToRgb(paintColor);

  const alb = makeCanvas(W, H);
  const bmp = makeCanvas(W, H);
  const aCtx = alb.getContext("2d");
  const bCtx = bmp.getContext("2d");

  // Slightly metallic/desaturated cable wrapping hue
  const cr = Math.round(pr * 0.72 + 54);
  const cg = Math.round(pg * 0.72 + 54);
  const cb = Math.round(pb * 0.72 + 56);
  aCtx.fillStyle = `rgb(${cr},${cg},${cb})`;
  aCtx.fillRect(0, 0, W, H);
  bCtx.fillStyle = "rgb(128,128,128)";
  bCtx.fillRect(0, 0, W, H);

  // Diagonal wound wire-wrapping strands
  for (let i = -H; i < W + H; i += 10) {
    aCtx.strokeStyle = "rgba(0,0,0,0.22)";
    aCtx.lineWidth = 2.5;
    aCtx.beginPath();
    aCtx.moveTo(i, 0);
    aCtx.lineTo(i + H * 0.5, H);
    aCtx.stroke();

    aCtx.strokeStyle = "rgba(255,255,255,0.16)";
    aCtx.lineWidth = 1.6;
    aCtx.beginPath();
    aCtx.moveTo(i + 3, 0);
    aCtx.lineTo(i + 3 + H * 0.5, H);
    aCtx.stroke();

    bCtx.strokeStyle = "rgb(215,215,215)";
    bCtx.lineWidth = 4;
    bCtx.beginPath();
    bCtx.moveTo(i + 4, 0);
    bCtx.lineTo(i + 4 + H * 0.5, H);
    bCtx.stroke();
  }

  return {
    map: toTexture(alb, { colorSpace: THREE.SRGBColorSpace, repeatX: 60, repeatY: 2 }),
    bumpMap: toTexture(bmp, { repeatX: 60, repeatY: 2 }),
  };
}

// ── 5. Procedural Tileable Ocean Wave Normal Map (for Three.js Water shader) ──
export function createWaterNormalTexture(size = 512) {
  const height = new Float32Array(size * size);
  const waves = [
    { fx: 2, fy: 3, amp: 0.32, ph: 0.4 },
    { fx: -4, fy: 2, amp: 0.24, ph: 1.7 },
    { fx: 6, fy: -5, amp: 0.16, ph: 2.3 },
    { fx: 9, fy: 7, amp: 0.11, ph: 0.9 },
    { fx: -11, fy: -8, amp: 0.08, ph: 4.1 },
    { fx: 16, fy: -13, amp: 0.055, ph: 2.9 },
    { fx: -19, fy: 17, amp: 0.04, ph: 5.2 },
    { fx: 27, fy: 21, amp: 0.025, ph: 1.1 },
  ];

  const twoPi = Math.PI * 2;
  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      let h = 0;
      for (const w of waves) {
        h += Math.sin(twoPi * (u * w.fx + v * w.fy) + w.ph) * w.amp;
      }
      height[y * size + x] = h;
    }
  }

  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(size, size);
  const data = img.data;
  const strength = 3.2;

  for (let y = 0; y < size; y++) {
    const ym = (y - 1 + size) % size;
    const yp = (y + 1) % size;
    for (let x = 0; x < size; x++) {
      const xm = (x - 1 + size) % size;
      const xp = (x + 1) % size;
      const dx = (height[y * size + xp] - height[y * size + xm]) * strength;
      const dy = (height[yp * size + x] - height[ym * size + x]) * strength;
      const dz = 1.0;
      const invLen = 1 / Math.hypot(dx, dy, dz);
      const idx = (y * size + x) * 4;
      data[idx] = Math.round((-dx * invLen * 0.5 + 0.5) * 255);
      data[idx + 1] = Math.round((-dy * invLen * 0.5 + 0.5) * 255);
      data[idx + 2] = Math.round((dz * invLen * 0.5 + 0.5) * 255);
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  return toTexture(canvas, { repeatX: 1, repeatY: 1, anisotropy: 4 });
}

// ── 6. Overhead Highway Gantry Signboard Texture ──
export function createHighwaySignTexture({ route = "101", title = "BAY CROSSING", subtitle = "EXPRESS LANES  ·  STAY IN LANE" } = {}) {
  const W = 512;
  const H = 192;
  const c = makeCanvas(W, H);
  const ctx = c.getContext("2d");

  // Highway green reflective background
  ctx.fillStyle = "#0e5a3a";
  ctx.fillRect(0, 0, W, H);

  // Outer white reflective border
  ctx.strokeStyle = "#e8ece9";
  ctx.lineWidth = 7;
  ctx.strokeRect(10, 10, W - 20, H - 20);

  // Route shield badge
  ctx.fillStyle = "#f2f4f2";
  ctx.fillRect(28, 30, 74, 62);
  ctx.fillStyle = "#111614";
  ctx.font = "700 13px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("ROUTE", 65, 48);
  ctx.font = "800 32px sans-serif";
  ctx.fillText(route, 65, 82);

  // Main highway text
  ctx.fillStyle = "#f4f6f4";
  ctx.textAlign = "left";
  ctx.font = "700 36px sans-serif";
  ctx.fillText(title, 120, 70);
  ctx.font = "600 17px sans-serif";
  ctx.fillStyle = "#cfe5d9";
  ctx.fillText(subtitle, 120, 102);

  // Lane down-arrows
  ctx.fillStyle = "#f4f6f4";
  for (const ax of [125, 256, 387]) {
    ctx.fillRect(ax - 5, 126, 10, 26);
    ctx.beginPath();
    ctx.moveTo(ax - 16, 148);
    ctx.lineTo(ax + 16, 148);
    ctx.lineTo(ax, 170);
    ctx.closePath();
    ctx.fill();
  }

  return toTexture(c, { colorSpace: THREE.SRGBColorSpace, repeatX: 1, repeatY: 1 });
}

// ── 7. Inter-Deck Transfer Ramp Asphalt & Overhead Directional Signboard ──
export function createRampAsphaltTexture() {
  const W = 256;
  const H = 512;
  const rng = mulberry32(77301);
  const c = makeCanvas(W, H);
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#2b2e33";
  ctx.fillRect(0, 0, W, H);
  const img = ctx.getImageData(0, 0, W, H);
  for (let i = 0; i < W * H; i++) {
    const n = (rng() - 0.5) * 22;
    const idx = i * 4;
    img.data[idx] = Math.max(20, Math.min(82, 43 + n));
    img.data[idx + 1] = Math.max(20, Math.min(84, 45 + n));
    img.data[idx + 2] = Math.max(24, Math.min(90, 49 + n));
    img.data[idx + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);

  // Crisp edge lines (left amber merge edge, right solid white)
  ctx.fillStyle = "rgba(245, 185, 50, 0.9)";
  ctx.fillRect(14, 0, 8, H);
  ctx.fillStyle = "rgba(232, 236, 240, 0.9)";
  ctx.fillRect(W - 22, 0, 8, H);

  // Subtle painted forward chevron guide arrow on ramp deck
  ctx.strokeStyle = "rgba(238, 242, 246, 0.52)";
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(W * 0.3, H * 0.62);
  ctx.lineTo(W * 0.5, H * 0.42);
  ctx.lineTo(W * 0.7, H * 0.62);
  ctx.stroke();

  return toTexture(c, { colorSpace: THREE.SRGBColorSpace, repeatX: 1, repeatY: 4 });
}

export function createRampSignTexture({ direction = "up", title = "UPPER DECK", subtitle = "TRANSFER RAMP  ↗" } = {}) {
  const W = 512;
  const H = 160;
  const c = makeCanvas(W, H);
  const ctx = c.getContext("2d");

  ctx.fillStyle = direction === "up" ? "#0d5c3e" : "#124270";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#f1f5f9";
  ctx.lineWidth = 7;
  ctx.strokeRect(10, 10, W - 20, H - 20);

  // Big directional triangle icon
  ctx.fillStyle = direction === "up" ? "#34d399" : "#38bdf8";
  ctx.beginPath();
  if (direction === "up") {
    ctx.moveTo(64, 38);
    ctx.lineTo(100, 114);
    ctx.lineTo(28, 114);
  } else {
    ctx.moveTo(64, 118);
    ctx.lineTo(100, 42);
    ctx.lineTo(28, 42);
  }
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#f8fafc";
  ctx.textAlign = "left";
  ctx.font = "800 38px sans-serif";
  ctx.fillText(title, 124, 76);
  ctx.fillStyle = "#dbeafe";
  ctx.font = "600 21px sans-serif";
  ctx.fillText(subtitle, 124, 118);

  return toTexture(c, { colorSpace: THREE.SRGBColorSpace, repeatX: 1, repeatY: 1 });
}
