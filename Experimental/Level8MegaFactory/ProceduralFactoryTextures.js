import * as THREE from "three";

/*==========================================================================================================================================
  LEVEL 8 — AUTOMATED MEGA-FACTORY PROCEDURAL PBR TEXTURES
  High-contrast pitch-black gigafactory palette inspired by the 3 industrial references:
    - Star Citizen T9 Heavy Yellow Hydraulic Crane ("02 KEEP CLEAR · DANGER")
    - Ioan Dumitrescu Overhead Rail Triple-Pod Hoist
    - Paperblue 30-Foot Articulated Overhead Welding Arm
    - Scrolling Heavy Steel Slat Conveyor Belts, Molten Forged Steel, Oil-Stained Industrial Concrete, Welding Arcs, Sparks & Volumetric Beams!
==========================================================================================================================================*/

function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function drawHazardBand(ctx, x, y, w, h, cA = "#f0a818", cB = "#14171c", stripeW = 20) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = cB;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = cA;
  for (let i = -h; i < w + h; i += stripeW * 2) {
    ctx.beginPath();
    ctx.moveTo(x + i, y);
    ctx.lineTo(x + i + stripeW, y);
    ctx.lineTo(x + i + stripeW - h, y + h);
    ctx.lineTo(x + i - h, y + h);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function createConveyorBeltSet() {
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

  // Dark brushed heavy articulated steel slats
  ctx.fillStyle = "#171b21";
  ctx.fillRect(0, 0, W, H);
  bctx.fillStyle = "#303030";
  bctx.fillRect(0, 0, W, H);

  const slatH = 64;
  for (let y = 0; y < H; y += slatH) {
    const grad = ctx.createLinearGradient(0, y, 0, y + slatH);
    grad.addColorStop(0, "#373e49");
    grad.addColorStop(0.15, "#282e36");
    grad.addColorStop(0.85, "#1e232a");
    grad.addColorStop(1, "#0d1014");
    ctx.fillStyle = grad;
    ctx.fillRect(18, y + 3, W - 36, slatH - 6);

    bctx.fillStyle = "#c8c8c8";
    bctx.fillRect(18, y + 4, W - 36, slatH - 8);
    bctx.fillStyle = "#181818";
    bctx.fillRect(0, y, W, 5);

    // Machined traction grip slots along each slat
    for (let sx = 46; sx < W - 46; sx += 38) {
      ctx.fillStyle = "#12151a";
      ctx.fillRect(sx, y + 18, 22, 8);
      ctx.fillRect(sx, y + 38, 22, 8);
      bctx.fillStyle = "#353535";
      bctx.fillRect(sx, y + 18, 22, 8);
      bctx.fillRect(sx, y + 38, 22, 8);
    }

    // Center painted chevron arrow showing physical belt motion!
    ctx.strokeStyle = "rgba(235, 168, 36, 0.72)";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(W * 0.36, y + slatH - 14);
    ctx.lineTo(W * 0.5, y + 14);
    ctx.lineTo(W * 0.64, y + slatH - 14);
    ctx.stroke();

    // Heavy forged chain link edge rollers
    ctx.fillStyle = "#48515e";
    ctx.fillRect(2, y + 6, 14, slatH - 12);
    ctx.fillRect(W - 16, y + 6, 14, slatH - 12);
  }

  // Side yellow safety tracks
  drawHazardBand(ctx, 18, 0, 14, H, "#e89c1a", "#14171c", 16);
  drawHazardBand(ctx, W - 32, 0, 14, H, "#e89c1a", "#14171c", 16);

  const map = new THREE.CanvasTexture(c);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(1, 36);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(cb);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(1, 36);

  return { map, bumpMap };
}

export function createCraneYellowArmorTexture(code = "02") {
  const W = 512;
  const H = 256;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  const rng = seededRandom(8841);

  // Authentic Star Citizen T9 Heavy industrial amber-yellow painted steel
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#e5b024");
  g.addColorStop(0.55, "#cf9615");
  g.addColorStop(1, "#9b6d0d");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Scratches, oil smudges & chipped paint along edges
  for (let i = 0; i < 240; i++) {
    ctx.fillStyle = rng() > 0.5 ? "rgba(25,28,32,0.16)" : "rgba(255,240,180,0.14)";
    ctx.fillRect(rng() * W, rng() * H, 10 + rng() * 55, 1.5 + rng() * 2);
  }

  // Recessed seam lines & bolt heads
  ctx.strokeStyle = "rgba(18,20,24,0.65)";
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, W - 16, H - 16);
  ctx.beginPath();
  ctx.moveTo(W * 0.34, 8);
  ctx.lineTo(W * 0.34, H - 8);
  ctx.moveTo(W * 0.68, 8);
  ctx.lineTo(W * 0.68, H - 8);
  ctx.stroke();

  // Hazard stripe trim along lower edge
  drawHazardBand(ctx, 8, H - 36, W - 16, 28, "#f0a818", "#16191e", 18);

  // Crisp stenciled industrial typography ("02 · T9 HEAVY · KEEP CLEAR · DANGER")
  ctx.fillStyle = "#16191e";
  ctx.font = "bold 74px monospace";
  ctx.textAlign = "left";
  ctx.fillText(code, 26, 104);

  ctx.font = "bold 24px monospace";
  ctx.fillText("T9 HEAVY · HYDRAULIC", 190, 66);
  ctx.font = "bold 30px monospace";
  ctx.fillText("DANGER · KEEP CLEAR", 190, 114);

  // Warning triangle emblem
  ctx.strokeStyle = "#16191e";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(436, 140);
  ctx.lineTo(476, 198);
  ctx.lineTo(396, 198);
  ctx.closePath();
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createRobotArmSteelTexture() {
  // Paperblue weathered olive-gunmetal robot boom plating with diagonal hazard chevrons & inspection ports!
  const W = 512;
  const H = 256;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  const rng = seededRandom(5512);

  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#4c5458");
  g.addColorStop(0.5, "#363d42");
  g.addColorStop(1, "#23282c");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 320; i++) {
    ctx.fillStyle = rng() > 0.5 ? "rgba(0,0,0,0.14)" : "rgba(255,255,255,0.06)";
    ctx.fillRect(rng() * W, rng() * H, 12 + rng() * 64, 2);
  }

  // Heavy panel frames & bolt lines
  ctx.strokeStyle = "#161a1e";
  ctx.lineWidth = 4;
  for (let x = 0; x < W; x += 128) {
    ctx.strokeRect(x + 6, 10, 116, H - 20);
  }

  // Signature Paperblue diagonal orange-black warning chevrons near joints!
  drawHazardBand(ctx, 14, 18, 96, 46, "#e88a1e", "#16191e", 14);
  drawHazardBand(ctx, W - 110, H - 64, 96, 46, "#e88a1e", "#16191e", 14);

  // Stenciled red maintenance markers
  ctx.fillStyle = "#b91c1c";
  ctx.fillRect(156, 30, 34, 18);
  ctx.fillRect(300, H - 48, 34, 18);

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "bold 20px monospace";
  ctx.fillText("UNIT-W30 · HIGH VOLTAGE ARC", 142, H * 0.54);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createFactoryFloorSet() {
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
  const rng = seededRandom(3319);

  // Dark oil-slick reinforced industrial concrete & steel deck tiles
  ctx.fillStyle = "#161a20";
  ctx.fillRect(0, 0, W, H);
  bctx.fillStyle = "#707070";
  bctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 900; i++) {
    const x = rng() * W;
    const y = rng() * H;
    const s = 4 + rng() * 26;
    ctx.fillStyle = rng() > 0.5 ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.16)";
    ctx.fillRect(x, y, s, s);
  }

  // Expansion tile grid
  ctx.strokeStyle = "#0b0e12";
  ctx.lineWidth = 4;
  bctx.strokeStyle = "#181818";
  bctx.lineWidth = 6;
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

  // Painted worn safety walkways
  drawHazardBand(ctx, 0, 12, W, 16, "#d98a18", "#111418", 20);
  drawHazardBand(ctx, 0, H - 28, W, 16, "#d98a18", "#111418", 20);

  const map = new THREE.CanvasTexture(c);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(8, 56);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(cb);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(8, 56);

  return { map, bumpMap };
}

export function createMoltenSteelTexture() {
  const W = 256;
  const H = 256;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  const rng = seededRandom(7070);

  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#fff4b8");
  g.addColorStop(0.35, "#ff8e1c");
  g.addColorStop(0.75, "#e03a0c");
  g.addColorStop(1, "#ffae24");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Dark cooling slag crust islands floating on liquid molten steel!
  for (let i = 0; i < 42; i++) {
    ctx.fillStyle = `rgba(38, 12, 6, ${0.25 + rng() * 0.45})`;
    ctx.beginPath();
    ctx.ellipse(rng() * W, rng() * H, 8 + rng() * 28, 4 + rng() * 14, rng() * 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Blinding white-yellow hot veins
  for (let i = 0; i < 24; i++) {
    ctx.strokeStyle = "rgba(255, 250, 200, 0.72)";
    ctx.lineWidth = 2 + rng() * 3;
    ctx.beginPath();
    const x = rng() * W;
    const y = rng() * H;
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rng() - 0.5) * 90, y + (rng() - 0.5) * 90);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSpriteTexture(kind) {
  const S = 128;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(S / 2, S / 2, 2, S / 2, S / 2, S * 0.48);

  if (kind === "arc") {
    // Blinding blue-white welding arc flare!
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.22, "rgba(155,230,255,0.95)");
    g.addColorStop(0.55, "rgba(38,145,255,0.45)");
    g.addColorStop(1, "rgba(10,60,220,0)");
  } else if (kind === "spark") {
    g.addColorStop(0, "rgba(255,252,215,1)");
    g.addColorStop(0.35, "rgba(255,168,42,0.95)");
    g.addColorStop(0.75, "rgba(255,75,12,0.4)");
    g.addColorStop(1, "rgba(180,30,0,0)");
  } else if (kind === "fire") {
    g.addColorStop(0, "rgba(255,250,200,1)");
    g.addColorStop(0.32, "rgba(255,130,24,0.92)");
    g.addColorStop(0.68, "rgba(190,34,12,0.52)");
    g.addColorStop(1, "rgba(40,12,8,0)");
  } else {
    // Industrial steam / smoke plume
    g.addColorStop(0, "rgba(215,228,242,0.72)");
    g.addColorStop(0.5, "rgba(165,182,202,0.34)");
    g.addColorStop(1, "rgba(120,136,155,0)");
  }

  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
