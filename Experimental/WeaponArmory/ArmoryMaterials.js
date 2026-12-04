import * as THREE from "three";

/*==========================================================================================================================================
  HEAVY WEAPON ARMORY — PROCEDURAL MILITARY / ORDNANCE PBR MATERIAL LIBRARY
  Authentic surface metallurgy for close-up inspection under WebGPU PBR lighting:
    - Parkerized zinc-phosphate gun steel (micro-crystalline matte dark grey-olive)
    - Blued / DLC blackened forged receiver steel with subtle oil-sheen roughness variation
    - Machined stainless barrel steel + dynamic thermal heat-glow cloneable material
    - Spun cartridge brass & copper FMJ bullet jacket alloys
    - Olive-drab & coyote-tan ordnance ceramic coatings with stenciled caliber markings
    - Knurled polymer grips, braided power cables, optical reflex glass & muzzle blast sprites
==========================================================================================================================================*/

function seededRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makeGunmetalTextures(baseA, baseB, seed, grain = 0.08) {
  const S = 512;
  const rng = seededRng(seed);

  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d");

  const cr = document.createElement("canvas");
  cr.width = S;
  cr.height = S;
  const rctx = cr.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, S, S);
  g.addColorStop(0, baseA);
  g.addColorStop(1, baseB);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);

  rctx.fillStyle = "#686868";
  rctx.fillRect(0, 0, S, S);

  // Fine parkerized micro-grain & subtle directional machining marks
  for (let i = 0; i < 1400; i++) {
    const x = rng() * S;
    const y = rng() * S;
    const w = 4 + rng() * 52;
    const h = 1 + rng() * 2.5;
    ctx.fillStyle = rng() > 0.5 ? `rgba(255,255,255,${grain * 0.45})` : `rgba(0,0,0,${grain * 0.7})`;
    ctx.fillRect(x, y, w, h);
    rctx.fillStyle = rng() > 0.5 ? "rgba(180,180,180,0.16)" : "rgba(25,25,25,0.18)";
    rctx.fillRect(x, y, w, h);
  }

  // Subtle machined oil/wear mottling
  for (let i = 0; i < 42; i++) {
    ctx.fillStyle = rng() > 0.5 ? "rgba(200,220,240,0.03)" : "rgba(0,0,0,0.06)";
    ctx.beginPath();
    ctx.ellipse(rng() * S, rng() * S, 18 + rng() * 54, 10 + rng() * 34, rng() * 3, 0, Math.PI * 2);
    ctx.fill();
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;

  const roughnessMap = new THREE.CanvasTexture(cr);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;

  return { map, roughnessMap };
}

function makeOrdnanceCrateTexture(bgA, bgB, stencilTop, stencilBot) {
  const W = 512;
  const H = 256;
  const rng = seededRng(5521 + stencilTop.charCodeAt(0));
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, bgA);
  g.addColorStop(1, bgB);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 320; i++) {
    ctx.fillStyle = rng() > 0.5 ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.09)";
    ctx.fillRect(rng() * W, rng() * H, 10 + rng() * 48, 2);
  }

  ctx.strokeStyle = "rgba(15,18,20,0.65)";
  ctx.lineWidth = 5;
  ctx.strokeRect(10, 10, W - 20, H - 20);

  // Ordnance yellow stencil markings
  ctx.fillStyle = "rgba(242, 198, 65, 0.88)";
  ctx.font = "bold 52px monospace";
  ctx.fillText(stencilTop, 28, 92);
  ctx.font = "bold 24px monospace";
  ctx.fillText(stencilBot, 28, 138);

  ctx.fillStyle = "rgba(242, 198, 65, 0.72)";
  ctx.fillRect(28, 172, W - 56, 8);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeKnurledGripTexture() {
  const S = 128;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#181b20";
  ctx.fillRect(0, 0, S, S);
  ctx.strokeStyle = "#323842";
  ctx.lineWidth = 2;
  for (let i = -S; i < S * 2; i += 10) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + S, S);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i + S, 0);
    ctx.lineTo(i, S);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeHazardStripeTex() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#161a20";
  ctx.fillRect(0, 0, 256, 64);
  ctx.fillStyle = "#e6ae1c";
  for (let i = -64; i < 320; i += 44) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 22, 0);
    ctx.lineTo(i - 42, 64);
    ctx.lineTo(i - 64, 64);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createArmorySprite(kind) {
  const S = 128;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(S / 2, S / 2, 2, S / 2, S / 2, S * 0.48);

  if (kind === "flash") {
    g.addColorStop(0, "rgba(255,255,235,1)");
    g.addColorStop(0.28, "rgba(255,205,90,0.95)");
    g.addColorStop(0.65, "rgba(255,105,20,0.45)");
    g.addColorStop(1, "rgba(180,35,0,0)");
  } else {
    g.addColorStop(0, "rgba(185,194,205,0.52)");
    g.addColorStop(0.5, "rgba(120,130,145,0.22)");
    g.addColorStop(1, "rgba(80,90,105,0)");
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createArmoryMaterialLibrary() {
  const parkerSet = makeGunmetalTextures("#3a4046", "#252a30", 1101, 0.08);
  const bluedSet = makeGunmetalTextures("#28303b", "#171c24", 2202, 0.06);
  const steelSet = makeGunmetalTextures("#8f9ba8", "#5f6b78", 3303, 0.07);
  const oliveTex = makeOrdnanceCrateTexture("#4a533c", "#323928", "NATO 14.5", "HEI-AP LINKED BELT");
  const cannonDrumTex = makeOrdnanceCrateTexture("#5a5446", "#3d392f", "45MM APFSDS", "DUAL-FEED AUTOCANNON");
  const vulcanDrumTex = makeOrdnanceCrateTexture("#39434d", "#242b33", "20MM M61X", "500 RD ROTARY DRUM");
  const gripTex = makeKnurledGripTexture();
  const hazardTex = makeHazardStripeTex();

  return {
    parkerized: new THREE.MeshStandardMaterial({
      map: parkerSet.map,
      roughnessMap: parkerSet.roughnessMap,
      roughness: 0.44,
      metalness: 0.78,
    }),
    bluedSteel: new THREE.MeshStandardMaterial({
      map: bluedSet.map,
      roughnessMap: bluedSet.roughnessMap,
      roughness: 0.28,
      metalness: 0.88,
    }),
    machinedSteel: new THREE.MeshStandardMaterial({
      map: steelSet.map,
      roughnessMap: steelSet.roughnessMap,
      roughness: 0.26,
      metalness: 0.9,
    }),
    chrome: new THREE.MeshStandardMaterial({
      color: "#e6eef6",
      roughness: 0.1,
      metalness: 0.98,
    }),
    brass: new THREE.MeshStandardMaterial({
      color: "#d8ad46",
      roughness: 0.2,
      metalness: 0.95,
    }),
    copper: new THREE.MeshStandardMaterial({
      color: "#cf7440",
      roughness: 0.22,
      metalness: 0.95,
    }),
    anodizedBlack: new THREE.MeshStandardMaterial({
      color: "#1b1f26",
      roughness: 0.36,
      metalness: 0.76,
    }),
    gripPolymer: new THREE.MeshStandardMaterial({
      map: gripTex,
      roughness: 0.82,
      metalness: 0.12,
    }),
    oliveAmmo: new THREE.MeshStandardMaterial({
      map: oliveTex,
      roughness: 0.56,
      metalness: 0.32,
    }),
    cannonDrum: new THREE.MeshStandardMaterial({
      map: cannonDrumTex,
      roughness: 0.48,
      metalness: 0.42,
    }),
    vulcanDrum: new THREE.MeshStandardMaterial({
      map: vulcanDrumTex,
      roughness: 0.45,
      metalness: 0.52,
    }),
    armorDeck: new THREE.MeshStandardMaterial({
      color: "#3f4954",
      roughness: 0.52,
      metalness: 0.62,
    }),
    concreteWall: new THREE.MeshStandardMaterial({
      color: "#525b64",
      roughness: 0.85,
      metalness: 0.12,
    }),
    hazard: new THREE.MeshStandardMaterial({
      map: hazardTex,
      roughness: 0.48,
      metalness: 0.22,
    }),
    safetyRed: new THREE.MeshStandardMaterial({
      color: "#c92a22",
      roughness: 0.36,
      metalness: 0.38,
    }),
    opticGlass: new THREE.MeshPhysicalMaterial({
      color: "#0e2a38",
      roughness: 0.08,
      metalness: 0.15,
      transparent: true,
      opacity: 0.72,
    }),
    reticleRed: new THREE.MeshBasicMaterial({ color: "#ff2a22" }),
    muzzleFlashMat: new THREE.MeshBasicMaterial({
      color: "#ffcf58",
      transparent: true,
      opacity: 0.94,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    }),
    muzzleCoreMat: new THREE.MeshBasicMaterial({
      color: "#ffffff",
      transparent: true,
      opacity: 0.98,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    }),
    cutawayGlass: new THREE.MeshPhysicalMaterial({
      color: "#88c8ff",
      roughness: 0.15,
      metalness: 0.1,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
    }),
  };
}
