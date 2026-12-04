import * as THREE from "three";

/*==========================================================================================================================================
  GIANT MEGA-PLANT / AEROSPACE FACTORY — HIGH-DETAIL PROCEDURAL PBR TEXTURES
  Precision industrial materials inspired by Frank Hong's starship assembly bay & Elysium's 45°-sloped mega-plant:
    - Glossy reflective dark-slate epoxy/steel assembly deck floor with expansion joints & brushed reflections
    - Riveted silver-gunmetal faceted titanium starship hull armor with recessed inspection hatches & weld seams
    - Elysium "CN8" / "B04" architectural concrete-titanium buttresses with vents, bolt seams & stenciled sector IDs
    - Safety-yellow "40" gantry crane & 45° elevator armor with crisp hazard striping
    - Crimson-red KUKA industrial robot enamel ("KR-9000 WELD") + steel diamond-grate catwalk texture + glowing molten titanium
==========================================================================================================================================*/

function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function drawHazardStripe(ctx, x, y, w, h, cA = "#eab308", cB = "#14181f", step = 18) {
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

export function createReflectiveDeckFloorSet() {
  const W = 512;
  const H = 512;
  const rng = seededRandom(4091);

  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");

  const cb = document.createElement("canvas");
  cb.width = W;
  cb.height = H;
  const bctx = cb.getContext("2d");

  const cr = document.createElement("canvas");
  cr.width = W;
  cr.height = H;
  const rctx = cr.getContext("2d");

  ctx.fillStyle = "#3f4954";
  ctx.fillRect(0, 0, W, H);
  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, W, H);
  // Dark gray roughness = glossy polished industrial epoxy concrete floor (~0.18 roughness)
  rctx.fillStyle = "#2e2e2e";
  rctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 650; i++) {
    const x = rng() * W;
    const y = rng() * H;
    const w = 16 + rng() * 72;
    const h = 4 + rng() * 22;
    ctx.fillStyle = rng() > 0.5 ? "rgba(255,255,255,0.032)" : "rgba(0,0,0,0.055)";
    ctx.fillRect(x, y, w, h);
    rctx.fillStyle = rng() > 0.62 ? "rgba(125,125,125,0.22)" : "rgba(18,18,18,0.26)";
    rctx.fillRect(x, y, w, h);
  }

  // Crisp concrete/steel slab expansion joints + corner anchor bolts
  ctx.strokeStyle = "#202730";
  ctx.lineWidth = 3;
  bctx.strokeStyle = "#1a1a1a";
  bctx.lineWidth = 5;
  rctx.strokeStyle = "#b8b8b8";
  rctx.lineWidth = 5;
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

    rctx.beginPath();
    rctx.moveTo(i, 0);
    rctx.lineTo(i, H);
    rctx.stroke();
  }

  // Subtle corner floor tie-down pockets
  ctx.fillStyle = "#1b212a";
  for (let gx = 16; gx < W; gx += 128) {
    for (let gy = 16; gy < H; gy += 128) {
      ctx.fillRect(gx, gy, 8, 8);
      ctx.fillRect(gx + 88, gy + 88, 8, 8);
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(14, 42);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(cb);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(14, 42);

  const roughnessMap = new THREE.CanvasTexture(cr);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(14, 42);

  return { map, bumpMap, roughnessMap };
}

export function createMegaHullArmorSet() {
  const W = 512;
  const H = 512;
  const rng = seededRandom(7731);

  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");

  const cb = document.createElement("canvas");
  cb.width = W;
  cb.height = H;
  const bctx = cb.getContext("2d");

  ctx.fillStyle = "#677685";
  ctx.fillRect(0, 0, W, H);
  bctx.fillStyle = "#7c7c7c";
  bctx.fillRect(0, 0, W, H);

  // Interlocking asymmetrical aerospace titanium armor plates with rivets & access panels
  const rows = 4;
  const cols = 4;
  const pw = W / cols;
  const ph = H / rows;
  for (let r = 0; r < rows; r++) {
    for (let k = 0; k < cols; k++) {
      const shade = 88 + Math.floor(rng() * 44);
      const x = k * pw + 3;
      const y = r * ph + 3;
      const w = pw - 6;
      const h = ph - 6;

      const grad = ctx.createLinearGradient(x, y, x + w, y + h);
      grad.addColorStop(0, `rgb(${shade + 18},${shade + 25},${shade + 35})`);
      grad.addColorStop(1, `rgb(${shade - 12},${shade - 6},${shade + 4})`);
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, w, h);

      ctx.strokeStyle = "rgba(16,22,30,0.78)";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(x, y, w, h);

      bctx.fillStyle = "#c8c8c8";
      bctx.fillRect(x + 2, y + 2, w - 4, h - 4);
      bctx.strokeStyle = "#161616";
      bctx.lineWidth = 4;
      bctx.strokeRect(x, y, w, h);

      // Perimeter rivet rows
      ctx.fillStyle = "rgba(24,30,38,0.55)";
      for (let rx = x + 10; rx <= x + w - 10; rx += 18) {
        ctx.fillRect(rx, y + 6, 3, 3);
        ctx.fillRect(rx, y + h - 9, 3, 3);
      }

      // Recessed maintenance hatch or aerospace yellow stencil badge
      if ((r + k) % 3 === 0) {
        ctx.fillStyle = "rgba(26,34,44,0.52)";
        ctx.fillRect(x + 16, y + 18, w - 32, 22);
        ctx.strokeStyle = "rgba(234,179,8,0.45)";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x + 16, y + 18, w - 32, 22);
      } else if ((r + k) % 4 === 1) {
        ctx.fillStyle = "rgba(234,179,8,0.68)";
        ctx.fillRect(x + 14, y + h - 22, 28, 6);
      }
    }
  }

  // Directional brushed aluminum/titanium sheen streaks
  for (let i = 0; i < 480; i++) {
    ctx.fillStyle = rng() > 0.5 ? "rgba(255,255,255,0.048)" : "rgba(12,18,26,0.065)";
    ctx.fillRect(rng() * W, rng() * H, 28 + rng() * 98, 1.5);
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 2);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(cb);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(3, 2);

  return { map, bumpMap };
}

export function createElysiumButtressTexture(stencil = "CN8") {
  const W = 512;
  const H = 512;
  const rng = seededRandom(1128 + stencil.charCodeAt(0));

  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, "#7c8792");
  grad.addColorStop(0.5, "#5e6873");
  grad.addColorStop(1, "#3d4650");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 550; i++) {
    ctx.fillStyle = rng() > 0.5 ? "rgba(255,255,255,0.032)" : "rgba(0,0,0,0.065)";
    ctx.fillRect(rng() * W, rng() * H, 12 + rng() * 82, 3 + rng() * 14);
  }

  // Architectural poured concrete / armor tie-rod seams & recessed air louvers
  ctx.strokeStyle = "rgba(18,22,28,0.68)";
  ctx.lineWidth = 4;
  for (let y = 0; y <= H; y += 128) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.strokeRect(10, 10, W - 20, H - 20);

  // Upper ventilation grille slots
  ctx.fillStyle = "#1c232c";
  for (let vy = 42; vy < 112; vy += 12) {
    ctx.fillRect(44, vy, 180, 6);
  }

  // Signature Elysium oversized stenciled sector lettering ("CN8" / "B04") & directional chevron arrow
  ctx.fillStyle = "rgba(225, 236, 246, 0.38)";
  ctx.font = "bold 124px monospace";
  ctx.textAlign = "left";
  ctx.fillText(stencil, 34, 445);

  ctx.strokeStyle = "rgba(225, 236, 246, 0.42)";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(40, 310);
  ctx.lineTo(320, 310);
  ctx.lineTo(320, 285);
  ctx.lineTo(395, 325);
  ctx.lineTo(320, 365);
  ctx.lineTo(320, 340);
  ctx.lineTo(40, 340);
  ctx.closePath();
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createYellowIndustrialTexture(code = "40") {
  const W = 512;
  const H = 256;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  const rng = seededRandom(5901);

  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#e6b225");
  g.addColorStop(0.55, "#c99214");
  g.addColorStop(1, "#94680c");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 220; i++) {
    ctx.fillStyle = rng() > 0.5 ? "rgba(18,22,28,0.16)" : "rgba(255,245,200,0.13)";
    ctx.fillRect(rng() * W, rng() * H, 12 + rng() * 55, 2);
  }

  ctx.strokeStyle = "rgba(18,22,28,0.72)";
  ctx.lineWidth = 5;
  ctx.strokeRect(8, 8, W - 16, H - 16);
  drawHazardStripe(ctx, 8, H - 38, W - 16, 30, "#f0b418", "#151920", 18);

  ctx.fillStyle = "#161a20";
  ctx.font = "bold 88px monospace";
  ctx.textAlign = "left";
  ctx.fillText(code, 28, 120);

  ctx.font = "bold 24px monospace";
  ctx.fillText("AUTOMATED HEAVY GANTRY", 172, 74);
  ctx.fillText("UNMANNED SECTOR · KEEP CLEAR", 172, 116);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createHazardCurbTexture() {
  const W = 256;
  const H = 64;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  drawHazardStripe(ctx, 0, 0, W, H, "#eab308", "#181d25", 22);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSteelGrateTexture() {
  const S = 128;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#1c222b";
  ctx.fillRect(0, 0, S, S);

  ctx.strokeStyle = "#4c5868";
  ctx.lineWidth = 3;
  for (let i = 0; i <= S; i += 16) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, S);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(S, i);
    ctx.stroke();
  }
  ctx.strokeStyle = "#6c7a8c";
  ctx.lineWidth = 1.5;
  for (let i = -S; i <= S * 2; i += 24) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + S, S);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createKukaRedTexture() {
  const W = 256;
  const H = 256;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  const rng = seededRandom(2044);

  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#d83628");
  g.addColorStop(0.55, "#b3241a");
  g.addColorStop(1, "#7d1710");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = rng() > 0.5 ? "rgba(0,0,0,0.16)" : "rgba(255,220,210,0.09)";
    ctx.fillRect(rng() * W, rng() * H, 8 + rng() * 44, 2);
  }

  ctx.strokeStyle = "rgba(18,20,24,0.68)";
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, W - 12, H - 12);
  drawHazardStripe(ctx, 10, H - 34, W - 20, 22, "#f0b418", "#161920", 12);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 24px monospace";
  ctx.fillText("KR-9000 WELD", 22, 52);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createMoltenMetalTexture() {
  const W = 256;
  const H = 256;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  const rng = seededRandom(9081);

  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#fff6c2");
  g.addColorStop(0.35, "#ff8b1c");
  g.addColorStop(0.75, "#dc340c");
  g.addColorStop(1, "#ffae24");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 36; i++) {
    ctx.fillStyle = `rgba(36, 12, 6, ${0.22 + rng() * 0.42})`;
    ctx.beginPath();
    ctx.ellipse(rng() * W, rng() * H, 8 + rng() * 24, 4 + rng() * 14, rng() * 3, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createGlowSprite(kind) {
  const S = 128;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(S / 2, S / 2, 2, S / 2, S / 2, S * 0.48);

  if (kind === "spark") {
    g.addColorStop(0, "rgba(255,254,225,1)");
    g.addColorStop(0.35, "rgba(255,172,48,0.95)");
    g.addColorStop(0.75, "rgba(255,80,14,0.42)");
    g.addColorStop(1, "rgba(180,32,0,0)");
  } else if (kind === "arc") {
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.24, "rgba(165,235,255,0.95)");
    g.addColorStop(0.55, "rgba(42,155,255,0.48)");
    g.addColorStop(1, "rgba(10,70,220,0)");
  } else {
    g.addColorStop(0, "rgba(230,240,252,0.62)");
    g.addColorStop(0.5, "rgba(190,208,228,0.28)");
    g.addColorStop(1, "rgba(160,180,205,0)");
  }

  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
