import * as THREE from "three";

/*==========================================================================================================================================
  LEVEL 2 — HIGH-DETAIL PROCEDURAL PBR SCI-FI STATION, ATMOSPHERE & EARTH TEXTURES
  - Weathered space-station titanium bulkheads (gunmetal/orange industrial, clean lab white/black, reactor cobalt/amber)
  - Matching bump & roughness maps for realistic metallic specular response under PMREM environment lighting
  - Detailed floor grating with sub-floor recessed conduits & T-junction painted lane/hazard markings
  - Star-Citizen-style circular blast airlock textures with stenciled sector codes
  - Volumetric cloud puff textures, realistic fire/smoke plumes, and detailed Earth terrain + ocean + clouds map
==========================================================================================================================================*/

function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function drawHazardStripe(ctx, x, y, w, h, cA = "#e8941e", cB = "#181c22", step = 18) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = cB;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = cA;
  for (let i = -h; i < w + h; i += step * 2) {
    ctx.beginPath();
    ctx.moveTo(x + i, y);
    ctx.lineTo(x + i + step, y);
    ctx.lineTo(x + i + step - h, y + h);
    ctx.lineTo(x + i - h, y + h);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function createSciFiBulkheadSet({
  baseHex = "#2a3038",
  panelHex = "#39414d",
  accentHex = "#e06d1c",
  trimHex = "#181c22",
  style = "industrial",
  repeatX = 2,
  repeatY = 1,
} = {}) {
  const W = 512;
  const H = 512;
  const rng = seededRandom(style === "lab" ? 7711 : style === "engine" ? 9921 : 4412);

  // Albedo Canvas
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");

  // Bump Canvas (heightmap for recessed seams, bolts & vents!)
  const cb = document.createElement("canvas");
  cb.width = W;
  cb.height = H;
  const bctx = cb.getContext("2d");

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, W, H);
  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, W, H);

  // Brushed metal micro-grain & subtle grime streaks
  for (let i = 0; i < 650; i++) {
    const x = rng() * W;
    const y = rng() * H;
    const len = 18 + rng() * 90;
    ctx.fillStyle = rng() > 0.5 ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.045)";
    ctx.fillRect(x, y, len, 1.5);
  }

  // Heavy structural recessed armor plates
  const cols = 4;
  const rows = 3;
  const pw = W / cols;
  const ph = H / rows;
  for (let r = 0; r < rows; r++) {
    for (let k = 0; k < cols; k++) {
      const px = k * pw + 6;
      const py = r * ph + 6;
      const w = pw - 12;
      const h = ph - 12;

      const grad = ctx.createLinearGradient(px, py, px, py + h);
      grad.addColorStop(0, panelHex);
      grad.addColorStop(0.5, baseHex);
      grad.addColorStop(1, trimHex);
      ctx.fillStyle = grad;
      ctx.fillRect(px, py, w, h);

      // Raised bevel on bump map
      bctx.fillStyle = "#b8b8b8";
      bctx.fillRect(px + 2, py + 2, w - 4, h - 4);
      bctx.strokeStyle = "#222222";
      bctx.lineWidth = 4;
      bctx.strokeRect(px, py, w, h);

      // Chamfer highlight & shadow on albedo
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(px, py + h);
      ctx.lineTo(px, py);
      ctx.lineTo(px + w, py);
      ctx.stroke();

      ctx.strokeStyle = "rgba(0,0,0,0.55)";
      ctx.lineWidth = 2;
      ctx.strokeRect(px, py, w, h);

      // Corner hex rivets
      for (const [bx, by] of [
        [px + 8, py + 8],
        [px + w - 8, py + 8],
        [px + 8, py + h - 8],
        [px + w - 8, py + h - 8],
      ]) {
        ctx.fillStyle = "rgba(0,0,0,0.55)";
        ctx.beginPath();
        ctx.arc(bx, by, 2.8, 0, Math.PI * 2);
        ctx.fill();
        bctx.fillStyle = "#ffffff";
        bctx.beginPath();
        bctx.arc(bx, by, 2.5, 0, Math.PI * 2);
        bctx.fill();
      }

      // Recessed louver vents on middle row
      if (r === 1 && k % 2 === 1) {
        ctx.fillStyle = "#10141a";
        ctx.fillRect(px + 12, py + 24, w - 24, h - 48);
        bctx.fillStyle = "#282828";
        bctx.fillRect(px + 12, py + 24, w - 24, h - 48);
        for (let vy = py + 30; vy < py + h - 26; vy += 9) {
          ctx.fillStyle = style === "lab" ? "#cfd7e0" : "#4b5563";
          ctx.fillRect(px + 15, vy, w - 30, 3.5);
          bctx.fillStyle = "#d0d0d0";
          bctx.fillRect(px + 15, vy, w - 30, 3.5);
        }
      }
    }
  }

  // Horizontal accent band + weathering streaks
  if (style === "industrial") {
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, H * 0.56, W, 38);
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    ctx.fillRect(0, H * 0.56, W, 4);
    ctx.fillRect(0, H * 0.56 + 34, W, 4);
    drawHazardStripe(ctx, 0, H - 30, W, 22, "#e8941e", "#161a20", 18);
  } else if (style === "engine") {
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, H * 0.44, W, 22);
    ctx.fillStyle = "#11161e";
    ctx.fillRect(0, H * 0.44 + 22, W, 16);
    drawHazardStripe(ctx, 0, H - 28, W, 20, "#f59e0b", "#141920", 16);
  } else {
    // Clean white/black futuristic lab corridor trim
    ctx.fillStyle = "#151a22";
    ctx.fillRect(0, H * 0.62, W, 32);
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(0, H * 0.62 + 13, W, 5);
  }

  // Subtle vertical scorch & oil grime drips near seams (adds huge realism!)
  if (style !== "lab") {
    for (let i = 0; i < 45; i++) {
      const gx = rng() * W;
      const gy = rng() * H * 0.6;
      const gh = 30 + rng() * 110;
      const g = ctx.createLinearGradient(gx, gy, gx, gy + gh);
      g.addColorStop(0, "rgba(10,12,16,0.26)");
      g.addColorStop(1, "rgba(10,12,16,0)");
      ctx.fillStyle = g;
      ctx.fillRect(gx, gy, 3 + rng() * 8, gh);
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(cb);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(repeatX, repeatY);

  return { map, bumpMap };
}

export function createSciFiFloorSet({ style = "industrial", repeatX = 3, repeatY = 8 } = {}) {
  const W = 512;
  const H = 512;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");

  const cb = document.createElement("canvas");
  cb.width = W;
  cb.height = H;
  const bctx = cb.getContext("2d");

  if (style === "lab") {
    ctx.fillStyle = "#d9e0e8";
    ctx.fillRect(0, 0, W, H);
    bctx.fillStyle = "#909090";
    bctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "#5b6574";
    ctx.lineWidth = 3;
    bctx.strokeStyle = "#222222";
    bctx.lineWidth = 5;
    for (let i = 0; i <= W; i += 128) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, H);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(W, i);
      ctx.stroke();
      bctx.beginPath();
      bctx.moveTo(i, 0);
      bctx.lineTo(i, H);
      bctx.stroke();
      bctx.beginPath();
      bctx.moveTo(0, i);
      bctx.lineTo(W, i);
      bctx.stroke();
    }
    // Center glossy charcoal guidance runner
    ctx.fillStyle = "#1e2530";
    ctx.fillRect(W * 0.38, 0, W * 0.24, H);
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(W * 0.37, 0, 5, H);
    ctx.fillRect(W * 0.63 - 5, 0, 5, H);
  } else {
    // Heavy industrial steel deck plating + center recessed grate + safety yellow/orange guide strips!
    ctx.fillStyle = "#232830";
    ctx.fillRect(0, 0, W, H);
    bctx.fillStyle = "#707070";
    bctx.fillRect(0, 0, W, H);

    // Side diamond-plate deck armor
    ctx.fillStyle = "#2f3640";
    ctx.fillRect(0, 0, W * 0.26, H);
    ctx.fillRect(W * 0.74, 0, W * 0.26, H);

    // Center dark sub-floor pit with metallic grate bars
    ctx.fillStyle = "#11151b";
    ctx.fillRect(W * 0.28, 0, W * 0.44, H);
    bctx.fillStyle = "#1e1e1e";
    bctx.fillRect(W * 0.28, 0, W * 0.44, H);

    for (let y = 0; y < H; y += 22) {
      ctx.fillStyle = "#3b4452";
      ctx.fillRect(W * 0.28, y, W * 0.44, 7);
      bctx.fillStyle = "#dcdcdc";
      bctx.fillRect(W * 0.28, y, W * 0.44, 7);
    }
    for (let x = W * 0.31; x < W * 0.7; x += 48) {
      ctx.fillStyle = "#485261";
      ctx.fillRect(x, 0, 6, H);
      bctx.fillStyle = "#ffffff";
      bctx.fillRect(x, 0, 6, H);
    }

    // Crisp painted raceway/freight lane edge stripes
    ctx.fillStyle = style === "engine" ? "#38bdf8" : "#e88a1e";
    ctx.fillRect(W * 0.245, 0, 11, H);
    ctx.fillRect(W * 0.755 - 11, 0, 11, H);

    // Panel expansion joints
    ctx.strokeStyle = "#12151a";
    ctx.lineWidth = 4;
    for (let y = 0; y <= H; y += 128) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(cb);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(repeatX, repeatY);

  return { map, bumpMap };
}

export function createAirlockDoorTexture(doorCode = "AIRLOCK 01") {
  const W = 512;
  const H = 512;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, "#3b434e");
  grad.addColorStop(0.5, "#262c34");
  grad.addColorStop(1, "#1a1e24");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Reinforced blast door locking ribs
  ctx.strokeStyle = "#11151b";
  ctx.lineWidth = 8;
  ctx.strokeRect(14, 14, W - 28, H - 28);
  ctx.strokeStyle = "#525d6c";
  ctx.lineWidth = 3;
  ctx.strokeRect(32, 32, W - 64, H - 64);

  // Diagonal interlocking hydraulic braces
  ctx.strokeStyle = "#191e26";
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(40, 40);
  ctx.lineTo(W - 40, H - 40);
  ctx.moveTo(W - 40, 40);
  ctx.lineTo(40, H - 40);
  ctx.stroke();

  // Warning hazard bands
  drawHazardStripe(ctx, 20, 44, W - 40, 28, "#e68a1c", "#14181e", 22);
  drawHazardStripe(ctx, 20, H - 72, W - 40, 28, "#e68a1c", "#14181e", 22);

  // Stenciled airlock ID plate
  ctx.fillStyle = "#10141b";
  ctx.fillRect(W * 0.14, H * 0.41, W * 0.72, 92);
  ctx.strokeStyle = "#e68a1c";
  ctx.lineWidth = 3;
  ctx.strokeRect(W * 0.14, H * 0.41, W * 0.72, 92);

  ctx.fillStyle = "#ffaa44";
  ctx.font = "bold 36px monospace";
  ctx.textAlign = "center";
  ctx.fillText(doorCode, W * 0.5, H * 0.49);
  ctx.fillStyle = "#94a3b8";
  ctx.font = "bold 18px monospace";
  ctx.fillText("PRESSURE SEAL · PROXIMITY AUTO", W * 0.5, H * 0.545);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSectorSignTexture(title, subtitle, accentHex = "#f59e0b") {
  const W = 512;
  const H = 160;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#0e131b";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 6;
  ctx.strokeRect(6, 6, W - 12, H - 12);
  ctx.fillStyle = accentHex;
  ctx.fillRect(14, 14, 14, H - 28);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 42px monospace";
  ctx.textAlign = "left";
  ctx.fillText(title, 44, 78);

  ctx.fillStyle = accentHex;
  ctx.font = "bold 24px monospace";
  ctx.fillText(subtitle, 44, 124);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSciFiCrateTexture(accentHex = "#e0711f") {
  const W = 256;
  const H = 256;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#363e4a";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#181d24";
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, W - 10, H - 10);

  ctx.fillStyle = accentHex;
  ctx.fillRect(18, 22, W - 36, 36);
  drawHazardStripe(ctx, 18, H - 50, W - 36, 26, "#e8941e", "#151920", 14);

  ctx.strokeStyle = "#1b212a";
  ctx.lineWidth = 6;
  ctx.strokeRect(26, 74, W - 52, H - 138);

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "bold 22px monospace";
  ctx.textAlign = "center";
  ctx.fillText("CARGO · MAG-LOCK", W / 2, H / 2 + 8);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createCloudPuffTexture() {
  const S = 128;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d");

  // Multi-lobe soft cumulus puff
  const puffs = [
    [64, 64, 46, 0.72],
    [44, 58, 34, 0.55],
    [84, 60, 36, 0.55],
    [62, 46, 32, 0.5],
    [66, 76, 34, 0.45],
  ];
  for (const [x, y, r, a] of puffs) {
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, `rgba(255,255,255,${a})`);
    g.addColorStop(0.55, `rgba(232,240,252,${a * 0.45})`);
    g.addColorStop(1, "rgba(210,224,242,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createEarthTexture() {
  const W = 1024;
  const H = 512;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  const rng = seededRandom(202699);

  // Deep orbital ocean gradient
  const ocean = ctx.createLinearGradient(0, 0, 0, H);
  ocean.addColorStop(0, "#1d4e82");
  ocean.addColorStop(0.25, "#0d386b");
  ocean.addColorStop(0.5, "#082952");
  ocean.addColorStop(0.75, "#0c3a6e");
  ocean.addColorStop(1, "#23598c");
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, W, H);

  // Rich procedural continental landmasses with coastlines, forests, deserts & mountain snow
  for (let i = 0; i < 16; i++) {
    const cx = rng() * W;
    const cy = 65 + rng() * (H - 130);
    const rx = 55 + rng() * 145;
    const ry = 28 + rng() * 82;

    // Shallow turquoise coastal shelf halo
    ctx.fillStyle = "rgba(38, 152, 178, 0.35)";
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx * 1.14, ry * 1.14, (rng() - 0.5) * 0.8, 0, Math.PI * 2);
    ctx.fill();

    // Land interior
    const isDesert = rng() > 0.55;
    ctx.fillStyle = isDesert ? "#9b865d" : "#2f6b40";
    for (let k = 0; k < 6; k++) {
      ctx.beginPath();
      ctx.ellipse(
        cx + (rng() - 0.5) * rx * 0.8,
        cy + (rng() - 0.5) * ry * 0.8,
        rx * (0.35 + rng() * 0.45),
        ry * (0.35 + rng() * 0.45),
        (rng() - 0.5) * 1.2,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  }

  // Polar ice caps
  ctx.fillStyle = "rgba(235, 245, 255, 0.88)";
  ctx.fillRect(0, 0, W, 24);
  ctx.fillRect(0, H - 26, W, 26);

  // Swirling high-altitude weather cyclones & cloud bands
  for (let i = 0; i < 85; i++) {
    const x = rng() * W;
    const y = 30 + rng() * (H - 60);
    const rw = 35 + rng() * 130;
    const rh = 7 + rng() * 22;
    ctx.fillStyle = `rgba(255,255,255,${0.22 + rng() * 0.45})`;
    ctx.beginPath();
    ctx.ellipse(x, y, rw, rh, (rng() - 0.5) * 0.45, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
