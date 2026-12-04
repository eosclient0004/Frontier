import * as THREE from "three";

/*==========================================================================================================================================
  GIANT MEGA-PLANT / AEROSPACE FACTORY — HIGH-RESOLUTION PROCEDURAL PBR TEXTURES
  Inspired directly by Frank Hong's mega-assembly bay & Elysium's 45°-sloped mega-plant:
    - Glossy reflective steel/concrete assembly floor with fine grid seams & subtle tire/oil sheen
    - Stenciled "CN8" sloped architectural concrete/titanium buttress walls
    - Brushed silver-gunmetal faceted starship mega-hull armor plating with access hatches & structural rivets
    - Industrial crimson-red KUKA robot enamel + safety-yellow "40" bridge crane & 45° elevator hazard stencils
    - Incandescent welding arc, golden spark, molten slag & volumetric skylight mist sprites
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
  // Frank Hong glossy reflective polished industrial concrete & steel plate assembly floor!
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

  ctx.fillStyle = "#4c5662";
  ctx.fillRect(0, 0, W, H);
  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, W, H);
  // Roughness map: mostly smooth glossy (dark gray = low roughness ~0.18) with subtle rougher scuff patches!
  rctx.fillStyle = "#343434";
  rctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 600; i++) {
    const x = rng() * W;
    const y = rng() * H;
    const w = 14 + rng() * 68;
    const h = 4 + rng() * 24;
    ctx.fillStyle = rng() > 0.5 ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.055)";
    ctx.fillRect(x, y, w, h);
    rctx.fillStyle = rng() > 0.6 ? "rgba(130,130,130,0.22)" : "rgba(20,20,20,0.25)";
    rctx.fillRect(x, y, w, h);
  }

  // Crisp concrete/steel slab expansion grid
  ctx.strokeStyle = "#252c35";
  ctx.lineWidth = 3;
  bctx.strokeStyle = "#202020";
  bctx.lineWidth = 5;
  rctx.strokeStyle = "#b0b0b0";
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

  // Subtle safety bay guidelines painted on the glossy deck
  ctx.fillStyle = "rgba(234, 179, 8, 0.52)";
  ctx.fillRect(0, 14, W, 6);
  ctx.fillRect(0, H - 20, W, 6);

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(14, 48);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(cb);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(14, 48);

  const roughnessMap = new THREE.CanvasTexture(cr);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(14, 48);

  return { map, bumpMap, roughnessMap };
}

export function createMegaHullArmorSet() {
  // Frank Hong silver-gunmetal brushed titanium starship mega-hull armor plating!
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

  ctx.fillStyle = "#6e7c8b";
  ctx.fillRect(0, 0, W, H);
  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, W, H);

  // Interlocking asymmetrical aerospace titanium hull plates
  const rows = 4;
  const cols = 4;
  const pw = W / cols;
  const ph = H / rows;
  for (let r = 0; r < rows; r++) {
    for (let k = 0; k < cols; k++) {
      const shade = 92 + Math.floor(rng() * 38);
      const x = k * pw + 3;
      const y = r * ph + 3;
      const w = pw - 6;
      const h = ph - 6;

      const grad = ctx.createLinearGradient(x, y, x + w, y + h);
      grad.addColorStop(0, `rgb(${shade + 14},${shade + 22},${shade + 32})`);
      grad.addColorStop(1, `rgb(${shade - 10},${shade - 4},${shade + 6})`);
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, w, h);

      ctx.strokeStyle = "rgba(18,24,32,0.72)";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(x, y, w, h);

      bctx.fillStyle = "#c4c4c4";
      bctx.fillRect(x + 2, y + 2, w - 4, h - 4);
      bctx.strokeStyle = "#181818";
      bctx.lineWidth = 4;
      bctx.strokeRect(x, y, w, h);

      // Fine panel inspection hatch or weld line
      if ((r + k) % 3 === 0) {
        ctx.fillStyle = "rgba(30,38,48,0.45)";
        ctx.fillRect(x + 18, y + 18, w - 36, 20);
      }
    }
  }

  // Directional brushed metal micro-streaks & welding scorch marks
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = rng() > 0.5 ? "rgba(255,255,255,0.045)" : "rgba(15,20,28,0.06)";
    ctx.fillRect(rng() * W, rng() * H, 28 + rng() * 95, 1.5);
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(4, 2);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(cb);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(4, 2);

  return { map, bumpMap };
}

export function createElysiumButtressTexture(stencil = "CN8") {
  // Elysium massive 45°-sloped architectural concrete & steel buttress with huge stenciled "CN8" + directional arrow!
  const W = 512;
  const H = 512;
  const rng = seededRandom(1128);

  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, "#75808b");
  grad.addColorStop(0.5, "#59636e");
  grad.addColorStop(1, "#3a424c");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 550; i++) {
    ctx.fillStyle = rng() > 0.5 ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.06)";
    ctx.fillRect(rng() * W, rng() * H, 12 + rng() * 80, 3 + rng() * 14);
  }

  // Heavy panel seams
  ctx.strokeStyle = "rgba(18,22,28,0.65)";
  ctx.lineWidth = 4;
  for (let y = 0; y <= H; y += 128) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.strokeRect(10, 10, W - 20, H - 20);

  // Iconic Elysium oversized stenciled sector lettering ("CN8") & hollow arrow!
  ctx.fillStyle = "rgba(220, 230, 240, 0.34)";
  ctx.font = "bold 124px monospace";
  ctx.textAlign = "left";
  ctx.fillText(stencil, 34, 445);

  ctx.strokeStyle = "rgba(220, 230, 240, 0.36)";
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
  g.addColorStop(0, "#e5b024");
  g.addColorStop(0.55, "#c99214");
  g.addColorStop(1, "#94680c");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 200; i++) {
    ctx.fillStyle = rng() > 0.5 ? "rgba(18,22,28,0.16)" : "rgba(255,245,200,0.12)";
    ctx.fillRect(rng() * W, rng() * H, 12 + rng() * 55, 2);
  }

  ctx.strokeStyle = "rgba(18,22,28,0.68)";
  ctx.lineWidth = 5;
  ctx.strokeRect(8, 8, W - 16, H - 16);
  drawHazardStripe(ctx, 8, H - 38, W - 16, 30, "#f0b418", "#151920", 18);

  ctx.fillStyle = "#161a20";
  ctx.font = "bold 86px monospace";
  ctx.textAlign = "left";
  ctx.fillText(code, 28, 118);

  ctx.font = "bold 26px monospace";
  ctx.fillText("AUTOMATED HEAVY GANTRY", 172, 74);
  ctx.fillText("KEEP CLEAR · NO PERSONNEL", 172, 118);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createKukaRedTexture() {
  // Authentic Frank Hong crimson-red industrial KUKA robot casting enamel with grime & servo warnings!
  const W = 256;
  const H = 256;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  const rng = seededRandom(2044);

  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#d43326");
  g.addColorStop(0.55, "#b3241a");
  g.addColorStop(1, "#7d1710");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = rng() > 0.5 ? "rgba(0,0,0,0.15)" : "rgba(255,220,210,0.08)";
    ctx.fillRect(rng() * W, rng() * H, 8 + rng() * 44, 2);
  }

  ctx.strokeStyle = "rgba(18,20,24,0.65)";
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
  g.addColorStop(0, "#fff5be");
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
