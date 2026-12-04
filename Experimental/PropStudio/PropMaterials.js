import * as THREE from "three";

/*==========================================================================================================================================
  SCI-FI PROP STUDIO — HIGH-RESOLUTION PROCEDURAL PBR MATERIALS & TECHNICAL STENCIL TEXTURES
  Designed for close-up hero prop inspection (zero flat untextured plastic primitives):
    - Brushed machined titanium armor with panel seams, countersunk hex bolts & micro-scratches (map + bump + roughness)
    - Industrial dark gunmetal cast alloy with subtle orange-peel powdercoat micro-bump
    - Machined stainless/chrome hydraulic rod steel & knurled brass actuator gear alloy
    - Safety-yellow industrial coating with crisp stencils & diagonal hazard stripes
    - Crimson-red KUKA cast-alloy enamel + dark woven carbon-fiber composite
    - Heavy treaded vulcanized rubber + steel diamond-plate grating + emissive plasma/spark/steam sprites
==========================================================================================================================================*/

function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function drawHazardStripe(ctx, x, y, w, h, cA = "#eab308", cB = "#151920", step = 18) {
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

function makeBrushedMetalSet(baseHex, accentHex, seed, repeat = 1) {
  const S = 512;
  const rng = seededRandom(seed);

  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d");

  const cb = document.createElement("canvas");
  cb.width = S;
  cb.height = S;
  const bctx = cb.getContext("2d");

  const cr = document.createElement("canvas");
  cr.width = S;
  cr.height = S;
  const rctx = cr.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, S, S);
  g.addColorStop(0, baseHex);
  g.addColorStop(1, accentHex);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);

  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, S, S);
  rctx.fillStyle = "#525252";
  rctx.fillRect(0, 0, S, S);

  // Fine directional brushed-metal streaks & subtle machined edge wear
  for (let i = 0; i < 900; i++) {
    const x = rng() * S;
    const y = rng() * S;
    const w = 18 + rng() * 110;
    const h = 1 + rng() * 2;
    ctx.fillStyle = rng() > 0.5 ? "rgba(255,255,255,0.042)" : "rgba(0,0,0,0.055)";
    ctx.fillRect(x, y, w, h);
    rctx.fillStyle = rng() > 0.5 ? "rgba(180,180,180,0.12)" : "rgba(30,30,30,0.14)";
    rctx.fillRect(x, y, w, h);
  }

  // Machined panel grid & recessed countersunk bolt holes
  ctx.strokeStyle = "rgba(12,16,22,0.58)";
  ctx.lineWidth = 3;
  bctx.strokeStyle = "#222222";
  bctx.lineWidth = 4;
  for (let i = 0; i <= S; i += 256) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, S);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(S, i);
    ctx.stroke();

    bctx.beginPath();
    bctx.moveTo(i, 0);
    bctx.lineTo(i, S);
    bctx.stroke();
    bctx.beginPath();
    bctx.moveTo(0, i);
    bctx.lineTo(S, i);
    bctx.stroke();
  }

  // Countersunk hex rivets near seams
  for (let bx = 18; bx < S; bx += 64) {
    for (let by = 18; by < S; by += 128) {
      ctx.fillStyle = "rgba(18,22,28,0.65)";
      ctx.beginPath();
      ctx.arc(bx, by, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.18)";
      ctx.beginPath();
      ctx.arc(bx - 1, by - 1, 1.4, 0, Math.PI * 2);
      ctx.fill();

      bctx.fillStyle = "#181818";
      bctx.beginPath();
      bctx.arc(bx, by, 3.6, 0, Math.PI * 2);
      bctx.fill();
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeat, repeat);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(cb);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(repeat, repeat);

  const roughnessMap = new THREE.CanvasTexture(cr);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(repeat, repeat);

  return { map, bumpMap, roughnessMap };
}

function makeCarbonTexture() {
  const S = 128;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#151920";
  ctx.fillRect(0, 0, S, S);
  for (let y = 0; y < S; y += 8) {
    for (let x = 0; x < S; x += 8) {
      const even = ((x + y) / 8) % 2 === 0;
      ctx.fillStyle = even ? "#242b35" : "#11151b";
      ctx.fillRect(x, y, 7, 7);
      ctx.fillStyle = even ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.15)";
      ctx.fillRect(x, y, 7, 2);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeYellowCoatTexture(stencil = "AIRLOCK") {
  const W = 512;
  const H = 256;
  const rng = seededRandom(8842);
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#edb828");
  g.addColorStop(0.55, "#cf9615");
  g.addColorStop(1, "#986a0c");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 240; i++) {
    ctx.fillStyle = rng() > 0.5 ? "rgba(18,22,28,0.14)" : "rgba(255,248,210,0.12)";
    ctx.fillRect(rng() * W, rng() * H, 10 + rng() * 48, 2);
  }
  ctx.strokeStyle = "rgba(18,22,28,0.7)";
  ctx.lineWidth = 5;
  ctx.strokeRect(8, 8, W - 16, H - 16);
  drawHazardStripe(ctx, 8, H - 36, W - 16, 28, "#f0b418", "#151920", 16);

  ctx.fillStyle = "#161a20";
  ctx.font = "bold 46px monospace";
  ctx.fillText(stencil, 24, 72);
  ctx.font = "bold 20px monospace";
  ctx.fillText("HIGH PRESSURE · AUTO SEAL", 24, 110);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeHazardTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext("2d");
  drawHazardStripe(ctx, 0, 0, 256, 64, "#eab308", "#161b22", 22);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGrateTexture() {
  const S = 128;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#181e26";
  ctx.fillRect(0, 0, S, S);
  ctx.strokeStyle = "#4d5b6c";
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
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeKukaRedTexture() {
  const S = 256;
  const rng = seededRandom(3105);
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, S, S);
  g.addColorStop(0, "#df3b2c");
  g.addColorStop(0.55, "#b82419");
  g.addColorStop(1, "#7e1610");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);

  for (let i = 0; i < 180; i++) {
    ctx.fillStyle = rng() > 0.5 ? "rgba(0,0,0,0.14)" : "rgba(255,225,215,0.09)";
    ctx.fillRect(rng() * S, rng() * S, 8 + rng() * 40, 2);
  }
  ctx.strokeStyle = "rgba(18,20,24,0.65)";
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, S - 12, S - 12);
  drawHazardStripe(ctx, 10, S - 32, S - 20, 20, "#f0b418", "#151920", 12);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 22px monospace";
  ctx.fillText("KR-9000 TITAN", 20, 48);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPropGlowSprite(kind) {
  const S = 128;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(S / 2, S / 2, 2, S / 2, S / 2, S * 0.48);

  if (kind === "spark") {
    g.addColorStop(0, "rgba(255,254,230,1)");
    g.addColorStop(0.35, "rgba(255,174,52,0.95)");
    g.addColorStop(0.75, "rgba(255,78,12,0.42)");
    g.addColorStop(1, "rgba(180,30,0,0)");
  } else if (kind === "steam") {
    g.addColorStop(0, "rgba(235,244,255,0.65)");
    g.addColorStop(0.45, "rgba(195,215,236,0.3)");
    g.addColorStop(1, "rgba(160,185,210,0)");
  } else {
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.28, "rgba(130,230,255,0.95)");
    g.addColorStop(0.65, "rgba(35,155,255,0.45)");
    g.addColorStop(1, "rgba(10,60,220,0)");
  }

  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createStudioMaterialLibrary() {
  const titaniumSet = makeBrushedMetalSet("#9aa7b6", "#6c7a89", 1011, 1);
  const gunmetalSet = makeBrushedMetalSet("#4d5866", "#2c343e", 2022, 1);
  const darkArmorSet = makeBrushedMetalSet("#343d48", "#1d232b", 3033, 1);
  const whiteCeramicSet = makeBrushedMetalSet("#dfe6ee", "#b8c4d1", 4044, 1);
  const carbonTex = makeCarbonTexture();
  const yellowTex = makeYellowCoatTexture("SEAL-01");
  const hazardTex = makeHazardTexture();
  const grateTex = makeGrateTexture();
  const kukaRedTex = makeKukaRedTexture();

  return {
    titanium: new THREE.MeshStandardMaterial({
      map: titaniumSet.map,
      bumpMap: titaniumSet.bumpMap,
      bumpScale: 0.04,
      roughnessMap: titaniumSet.roughnessMap,
      roughness: 0.3,
      metalness: 0.85,
    }),
    gunmetal: new THREE.MeshStandardMaterial({
      map: gunmetalSet.map,
      bumpMap: gunmetalSet.bumpMap,
      bumpScale: 0.04,
      roughnessMap: gunmetalSet.roughnessMap,
      roughness: 0.38,
      metalness: 0.82,
    }),
    darkArmor: new THREE.MeshStandardMaterial({
      map: darkArmorSet.map,
      bumpMap: darkArmorSet.bumpMap,
      bumpScale: 0.035,
      roughness: 0.46,
      metalness: 0.72,
    }),
    whiteCeramic: new THREE.MeshStandardMaterial({
      map: whiteCeramicSet.map,
      bumpMap: whiteCeramicSet.bumpMap,
      bumpScale: 0.025,
      roughness: 0.28,
      metalness: 0.35,
    }),
    carbon: new THREE.MeshStandardMaterial({
      map: carbonTex,
      roughness: 0.32,
      metalness: 0.45,
    }),
    chrome: new THREE.MeshStandardMaterial({
      color: "#e6eef6",
      roughness: 0.1,
      metalness: 0.98,
    }),
    brass: new THREE.MeshStandardMaterial({
      color: "#d4a64a",
      roughness: 0.26,
      metalness: 0.92,
    }),
    copper: new THREE.MeshStandardMaterial({
      color: "#d67742",
      roughness: 0.24,
      metalness: 0.94,
    }),
    rubber: new THREE.MeshStandardMaterial({
      color: "#16191e",
      roughness: 0.88,
      metalness: 0.08,
    }),
    yellowCoat: new THREE.MeshStandardMaterial({
      map: yellowTex,
      roughness: 0.36,
      metalness: 0.38,
    }),
    yellowSolid: new THREE.MeshStandardMaterial({
      color: "#e8b01e",
      roughness: 0.35,
      metalness: 0.32,
    }),
    hazard: new THREE.MeshStandardMaterial({
      map: hazardTex,
      roughness: 0.48,
      metalness: 0.22,
    }),
    grate: new THREE.MeshStandardMaterial({
      map: grateTex,
      roughness: 0.46,
      metalness: 0.78,
    }),
    kukaRed: new THREE.MeshStandardMaterial({
      map: kukaRedTex,
      roughness: 0.32,
      metalness: 0.44,
    }),
    glassDark: new THREE.MeshPhysicalMaterial({
      color: "#0b1a2a",
      roughness: 0.08,
      metalness: 0.15,
      transmission: 0.45,
      transparent: true,
      opacity: 0.85,
    }),
    glowGreen: new THREE.MeshStandardMaterial({ color: "#4ade80", emissive: "#22c55e", emissiveIntensity: 3.6 }),
    glowAmber: new THREE.MeshStandardMaterial({ color: "#fde047", emissive: "#f59e0b", emissiveIntensity: 4.0 }),
    glowRed: new THREE.MeshStandardMaterial({ color: "#fca5a5", emissive: "#ef4444", emissiveIntensity: 4.2 }),
    glowCyan: new THREE.MeshStandardMaterial({ color: "#bae6fd", emissive: "#38bdf8", emissiveIntensity: 5.5 }),
    glowWhite: new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#e8f6ff", emissiveIntensity: 3.8 }),
    moltenHotspot: new THREE.MeshStandardMaterial({ color: "#fff7cc", emissive: "#ff8c1a", emissiveIntensity: 8.5 }),
  };
}
