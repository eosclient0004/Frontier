import * as THREE from "three";

/*==========================================================================================================================================
  MODULAR SCI-FI TANK STUDIO — MINIMALIST ARCHITECTURAL ARMOR & HEAVY RUNNING-GEAR PBR MATERIALS
  Clean Syd Mead / brutalist-minimalist sci-fi aesthetic:
    - Matte ceramic-composite armor finishes (Pearl Titanium, Obsidian Graphite, Pale Sage Ceramic) with subtle micro-panel seams
    - Forged gunmetal alloy track shoes + vulcanized dark rubber road pads + machined steel sprockets & chrome hydraulic rams
    - Muted industrial amber & cyan recessed optical sensor strips + muzzle blast & propellant smoke sprites
==========================================================================================================================================*/

function seededRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makeMinimalArmorSet(hexA, hexB, seed, lineAlpha = 0.24) {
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
  g.addColorStop(0, hexA);
  g.addColorStop(1, hexB);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);

  rctx.fillStyle = "#8c8c8c";
  rctx.fillRect(0, 0, S, S);

  // Ultra-subtle ceramic powdercoat micro-speckle (clean minimalist look, never messy or noisy!)
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = rng() > 0.5 ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.028)";
    ctx.fillRect(rng() * S, rng() * S, 6 + rng() * 34, 2);
  }

  // Crisp precision minimalist panel seam grooves
  ctx.strokeStyle = `rgba(14, 18, 24, ${lineAlpha})`;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(12, 12, S - 24, S - 24);
  ctx.beginPath();
  ctx.moveTo(12, S * 0.5);
  ctx.lineTo(S - 12, S * 0.5);
  ctx.moveTo(S * 0.5, 12);
  ctx.lineTo(S * 0.5, S - 12);
  ctx.stroke();

  // Minimalist geometric alignment tick marks
  ctx.fillStyle = `rgba(14, 18, 24, ${lineAlpha * 1.4})`;
  ctx.fillRect(28, 26, 22, 4);
  ctx.fillRect(28, 34, 10, 4);

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;

  const roughnessMap = new THREE.CanvasTexture(cr);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;

  return { map, roughnessMap };
}

export function createTankSprite(kind) {
  const S = 128;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(S / 2, S / 2, 2, S / 2, S / 2, S * 0.48);

  if (kind === "rail") {
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.3, "rgba(110,225,255,0.95)");
    g.addColorStop(0.7, "rgba(18,125,255,0.42)");
    g.addColorStop(1, "rgba(0,40,180,0)");
  } else if (kind === "blast") {
    g.addColorStop(0, "rgba(255,255,235,1)");
    g.addColorStop(0.32, "rgba(255,186,66,0.95)");
    g.addColorStop(0.7, "rgba(255,88,18,0.42)");
    g.addColorStop(1, "rgba(160,25,0,0)");
  } else {
    g.addColorStop(0, "rgba(195,204,215,0.55)");
    g.addColorStop(0.5, "rgba(130,140,152,0.22)");
    g.addColorStop(1, "rgba(85,95,108,0)");
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createTankMaterialLibrary() {
  const pearlSet = makeMinimalArmorSet("#d6dce2", "#b8c2cc", 1001, 0.28);
  const graphiteSet = makeMinimalArmorSet("#38404a", "#252b33", 2002, 0.42);
  const sageSet = makeMinimalArmorSet("#a6b0a6", "#838e84", 3003, 0.3);

  return {
    pearlArmor: new THREE.MeshStandardMaterial({
      map: pearlSet.map,
      roughnessMap: pearlSet.roughnessMap,
      roughness: 0.42,
      metalness: 0.34,
    }),
    graphiteArmor: new THREE.MeshStandardMaterial({
      map: graphiteSet.map,
      roughnessMap: graphiteSet.roughnessMap,
      roughness: 0.38,
      metalness: 0.68,
    }),
    sageArmor: new THREE.MeshStandardMaterial({
      map: sageSet.map,
      roughnessMap: sageSet.roughnessMap,
      roughness: 0.48,
      metalness: 0.32,
    }),
    subframe: new THREE.MeshStandardMaterial({
      color: "#1b2028",
      roughness: 0.5,
      metalness: 0.78,
    }),
    trackAlloy: new THREE.MeshStandardMaterial({
      color: "#2c333d",
      roughness: 0.42,
      metalness: 0.85,
    }),
    rubberPad: new THREE.MeshStandardMaterial({
      color: "#14171c",
      roughness: 0.88,
      metalness: 0.08,
    }),
    machinedSteel: new THREE.MeshStandardMaterial({
      color: "#8996a5",
      roughness: 0.25,
      metalness: 0.92,
    }),
    chrome: new THREE.MeshStandardMaterial({
      color: "#e6eef6",
      roughness: 0.1,
      metalness: 0.98,
    }),
    accentAmber: new THREE.MeshStandardMaterial({
      color: "#df9a20",
      roughness: 0.36,
      metalness: 0.35,
    }),
    accentRed: new THREE.MeshStandardMaterial({
      color: "#c83228",
      roughness: 0.38,
      metalness: 0.32,
    }),
    opticGlass: new THREE.MeshStandardMaterial({
      color: "#0b1824",
      roughness: 0.08,
      metalness: 0.9,
    }),
    glowCyan: new THREE.MeshStandardMaterial({
      color: "#a5f3fc",
      emissive: "#22d3ee",
      emissiveIntensity: 4.5,
    }),
    glowAmber: new THREE.MeshStandardMaterial({
      color: "#fde68a",
      emissive: "#f59e0b",
      emissiveIntensity: 4.0,
    }),
    glowOrange: new THREE.MeshStandardMaterial({
      color: "#fed7aa",
      emissive: "#ff6b14",
      emissiveIntensity: 5.5,
    }),
    railFlashMat: new THREE.MeshBasicMaterial({
      color: "#67e8f9",
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    }),
    blastFlashMat: new THREE.MeshBasicMaterial({
      color: "#ffbe44",
      transparent: true,
      opacity: 0.94,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    }),
  };
}
