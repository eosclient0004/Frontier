import * as THREE from "three";

/*==========================================================================================================================================
  100% PROCEDURAL HARD-SURFACE SCI-FI PBR TEXTURES FOR LEVEL 2 — COLLAPSING MEGASHIP
  Inspired by the attached corridor, hangar hub, panoramic window, and circular pressure airlock references:
  - Gunmetal & industrial titanium armored bulkhead panels (panel bevels, rivets, vents, stenciled bay IDs, hazard stripes)
  - Industrial safety-orange structural truss/rib plating with edge wear & grime
  - High-contrast ceramic white/black lab bulkhead panels ("AUTHORIZED PERSONNEL", "RESTRICTED AREA", "ESCAPE")
  - Recessed industrial steel floor grating with sub-floor chevron rails & scuff wear
  - Circular Star-Citizen-style airlock pressure blast door plating (radial lock lugs, red trim rings, central porthole)
  - Orbital Earth & fiery Atmospheric Re-Entry horizon backdrop textures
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

function drawHazardStripe(ctx, x, y, w, h, stripeW = 14, colA = "#d99b1e", colB = "#181b20") {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = colB;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = colA;
  for (let i = -h; i < w + h; i += stripeW * 2) {
    ctx.beginPath();
    ctx.moveTo(x + i, y + h);
    ctx.lineTo(x + i + stripeW, y + h);
    ctx.lineTo(x + i + stripeW + h, y);
    ctx.lineTo(x + i + h, y);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function createSciFiBulkheadTexture({
  baseHex = "#3a4048",
  panelHex = "#4b535e",
  accentHex = "#d96b1f",
  label = "SEC 01",
  hazard = true,
  seed = 101,
} = {}) {
  const W = 512;
  const H = 512;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");

  const bC = document.createElement("canvas");
  bC.width = W;
  bC.height = H;
  const bCtx = bC.getContext("2d");

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, W, H);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, W, H);

  const rng = mulberry32(seed);

  // Brushed metal & wear micro-grain
  for (let i = 0; i < 1800; i++) {
    const x = rng() * W;
    const y = rng() * H;
    const w = 4 + rng() * 28;
    ctx.fillStyle = rng() > 0.5 ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.055)";
    ctx.fillRect(x, y, w, 1.5);
  }

  // Chamfered armored hull plates
  const plates = [
    [16, 16, 232, 220],
    [264, 16, 232, 220],
    [16, 252, 150, 244],
    [182, 252, 314, 118],
    [182, 384, 314, 112],
  ];
  for (const [x, y, w, h] of plates) {
    ctx.fillStyle = panelHex;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "rgba(0,0,0,0.65)";
    ctx.lineWidth = 4;
    ctx.strokeRect(x, y, w, h);
    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 3, y + 3, w - 6, h - 6);

    bCtx.fillStyle = "#b8b8b8";
    bCtx.fillRect(x + 4, y + 4, w - 8, h - 8);
    bCtx.strokeStyle = "#202020";
    bCtx.lineWidth = 5;
    bCtx.strokeRect(x, y, w, h);

    // Corner recessed hex bolts
    ctx.fillStyle = "rgba(18,22,26,0.75)";
    for (const [bx, by] of [
      [x + 12, y + 12],
      [x + w - 12, y + 12],
      [x + 12, y + h - 12],
      [x + w - 12, y + h - 12],
    ]) {
      ctx.beginPath();
      ctx.arc(bx, by, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Accent safety stripe & louvers
  ctx.fillStyle = accentHex;
  ctx.fillRect(188, 258, 302, 16);
  for (let vy = 290; vy < 358; vy += 10) {
    ctx.fillStyle = "rgba(10,12,16,0.72)";
    ctx.fillRect(200, vy, 120, 5);
    bCtx.fillStyle = "#303030";
    bCtx.fillRect(200, vy, 120, 5);
  }

  if (hazard) {
    drawHazardStripe(ctx, 20, 464, 142, 26, 12);
    drawHazardStripe(ctx, 186, 468, 306, 22, 14);
  }

  // Industrial stencil typography
  ctx.fillStyle = "rgba(236, 240, 246, 0.86)";
  ctx.font = "800 34px system-ui, sans-serif";
  ctx.fillText(label, 34, 72);
  ctx.fillStyle = "rgba(220, 228, 236, 0.55)";
  ctx.font = "700 13px monospace";
  ctx.fillText("PRESSURE SEAL · DECK SPINE", 34, 96);
  ctx.fillText("CAUTION: ZERO-G / DECOMPRESSION", 336, 336);

  // Subtle battle grime / scorch streaks along seams
  for (let i = 0; i < 24; i++) {
    const gx = rng() * W;
    const gy = rng() * H;
    const gr = 14 + rng() * 38;
    const g = ctx.createRadialGradient(gx, gy, 2, gx, gy, gr);
    g.addColorStop(0, "rgba(18,16,14,0.28)");
    g.addColorStop(1, "rgba(18,16,14,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.fill();
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bC);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap };
}

export function createSciFiFloorGrateTexture({ style = "industrial" } = {}) {
  const W = 512;
  const H = 512;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");

  const bC = document.createElement("canvas");
  bC.width = W;
  bC.height = H;
  const bCtx = bC.getContext("2d");

  const isLab = style === "lab";
  ctx.fillStyle = isLab ? "#282e35" : "#252930";
  ctx.fillRect(0, 0, W, H);
  bCtx.fillStyle = "#666666";
  bCtx.fillRect(0, 0, W, H);

  if (isLab) {
    // High-contrast white/charcoal tiled engineering deck (inspired by image 3)
    for (let gx = 0; gx < 4; gx++) {
      for (let gy = 0; gy < 4; gy++) {
        const x = gx * 128;
        const y = gy * 128;
        ctx.fillStyle = "#cfd6de";
        ctx.fillRect(x + 8, y + 8, 112, 112);
        ctx.fillStyle = "#2b3038";
        ctx.fillRect(x + 28, y + 28, 72, 72);
        ctx.fillStyle = "#6c7480";
        ctx.fillRect(x + 42, y + 42, 44, 44);
        bCtx.fillStyle = "#b5b5b5";
        bCtx.fillRect(x + 8, y + 8, 112, 112);
        bCtx.fillStyle = "#404040";
        bCtx.fillRect(x + 28, y + 28, 72, 72);
      }
    }
  } else {
    // Heavy metallic deck plate + central perforated industrial floor grating + glowing orange/amber guide lines
    ctx.fillStyle = "#353b44";
    ctx.fillRect(0, 0, 140, H);
    ctx.fillRect(W - 140, 0, 140, H);

    // Center grate trench
    ctx.fillStyle = "#14171c";
    ctx.fillRect(156, 0, 200, H);
    ctx.fillStyle = "#48505c";
    for (let y = 0; y < H; y += 16) {
      ctx.fillRect(160, y, 192, 6);
      bCtx.fillStyle = "#d0d0d0";
      bCtx.fillRect(160, y, 192, 6);
    }
    for (let x = 160; x <= 352; x += 24) {
      ctx.fillRect(x, 0, 5, H);
      bCtx.fillStyle = "#e0e0e0";
      bCtx.fillRect(x, 0, 5, H);
    }

    // Orange/amber side safety strips + tire/thruster scorch tracks
    drawHazardStripe(ctx, 138, 0, 16, H, 16, "#d9771c", "#1a1e24");
    drawHazardStripe(ctx, 358, 0, 16, H, 16, "#d9771c", "#1a1e24");

    // Heavy transverse panel seams
    ctx.strokeStyle = "rgba(0,0,0,0.6)";
    ctx.lineWidth = 4;
    for (let y = 0; y < H; y += 128) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 6);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bC);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 6);

  return { map, bumpMap };
}

// ── Circular Star-Citizen-Style Airlock Pressure Blast Door Texture (Images 7 & 8) ──
export function createAirlockDoorTexture(doorCode = "AIRLOCK 01") {
  const W = 512;
  const H = 512;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#c8d0d9";
  ctx.fillRect(0, 0, W, H);

  // Subtle radial brushed titanium shading
  const g = ctx.createRadialGradient(256, 256, 30, 256, 256, 250);
  g.addColorStop(0, "#dde4ec");
  g.addColorStop(0.65, "#aeb8c4");
  g.addColorStop(1, "#6b7582");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Concentric pressure seal rings + red aviation trim ring
  ctx.strokeStyle = "#363e47";
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(256, 256, 226, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "#b8362a";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(256, 256, 188, 0, Math.PI * 2);
  ctx.stroke();

  // Central recessed circular armored porthole hub
  ctx.fillStyle = "#48525e";
  ctx.beginPath();
  ctx.arc(256, 256, 86, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#e8eef5";
  ctx.lineWidth = 6;
  ctx.stroke();

  // Radial interlocking mechanical lock ribs
  ctx.strokeStyle = "#2b323b";
  ctx.lineWidth = 6;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.3;
    ctx.beginPath();
    ctx.moveTo(256 + Math.cos(a) * 90, 256 + Math.sin(a) * 90);
    ctx.lineTo(256 + Math.cos(a) * 220, 256 + Math.sin(a) * 220);
    ctx.stroke();
  }

  // Vertical center seam (where the two blast-door leaves split apart!)
  ctx.strokeStyle = "#161a20";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(256, 0);
  ctx.lineTo(256, 512);
  ctx.stroke();

  // Warning stencils
  drawHazardStripe(ctx, 180, 128, 152, 16, 10, "#e5a01d", "#1e2228");
  ctx.fillStyle = "#1e242c";
  ctx.font = "800 22px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(doorCode, 256, 114);
  ctx.fillStyle = "#b8362a";
  ctx.font = "700 14px monospace";
  ctx.fillText("STAND CLEAR · AUTO PRESSURE SEAL", 256, 386);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSciFiCrateTexture(accentHex = "#e0711f") {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#3c434d";
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "#1b1f25";
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 242, 242);
  ctx.fillStyle = accentHex;
  ctx.fillRect(24, 24, 208, 34);
  ctx.fillStyle = "#525b68";
  ctx.fillRect(24, 72, 208, 120);
  drawHazardStripe(ctx, 24, 206, 208, 22, 12);
  ctx.fillStyle = "#f0f4f8";
  ctx.font = "800 22px monospace";
  ctx.fillText("CARGO · 04", 36, 48);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ── Curved Earth Planet Texture (visible right outside the panoramic windows!) ──
export function createEarthTexture() {
  const W = 512;
  const H = 256;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");

  const rng = mulberry32(4242);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#1d5fa8");
  g.addColorStop(0.5, "#0d3d78");
  g.addColorStop(1, "#1a5696");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Continents
  for (let i = 0; i < 28; i++) {
    const x = rng() * W;
    const y = 30 + rng() * (H - 60);
    const rx = 24 + rng() * 64;
    const ry = 14 + rng() * 32;
    ctx.fillStyle = rng() > 0.45 ? "#4a6b48" : "#8c7d5e";
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rng() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Swirling white atmospheric cloud bands
  for (let i = 0; i < 65; i++) {
    const x = rng() * W;
    const y = rng() * H;
    const rx = 26 + rng() * 88;
    const ry = 6 + rng() * 18;
    ctx.fillStyle = `rgba(242, 248, 255, ${0.18 + rng() * 0.42})`;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, (rng() - 0.5) * 0.35, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
