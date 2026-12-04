import * as THREE from "three";

/*==========================================================================================================================================
  WW2 AIRCRAFT PBR MATERIAL LIBRARY
  Procedural riveted aluminum skin, authentic WW2 paint schemes (RAF Camo, USN Glossy Sea Blue, USAAF Olive Drab & Bare Aluminum),
  cockpit zinc-chromate interior, tempered canopy glass, dynamic spinning propeller-blur disc, and gunfire muzzle flash textures.
==========================================================================================================================================*/

function makeRivetedSkinTexture({ base, secondary = null, camo = false, panelLine = "rgba(18,22,28,0.34)", rivet = "rgba(255,255,255,0.22)", wear = 0.14 }) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 512);

  // Authentic broad RAF/USAAF disruptive camo blotches if requested
  if (camo && secondary) {
    ctx.fillStyle = secondary;
    ctx.beginPath();
    ctx.ellipse(128, 130, 145, 92, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(390, 360, 150, 98, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(420, 95, 110, 75, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(90, 415, 115, 80, -0.25, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle brushed-skin & weathering variation
  let seed = 419;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 420; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const w = 18 + rand() * 72;
    const h = 1 + rand() * 2.5;
    const light = rand() > 0.5;
    ctx.fillStyle = light ? `rgba(255,255,255,${wear * 0.16})` : `rgba(0,0,0,${wear * 0.2})`;
    ctx.fillRect(x, y, w, h);
  }

  // Riveted aluminum sheet-metal panel grid
  const cols = 4;
  const rows = 4;
  const cw = 512 / cols;
  const ch = 512 / rows;

  ctx.strokeStyle = panelLine;
  ctx.lineWidth = 1.6;
  for (let x = 0; x <= cols; x++) {
    ctx.beginPath();
    ctx.moveTo(x * cw, 0);
    ctx.lineTo(x * cw, 512);
    ctx.stroke();
  }
  for (let y = 0; y <= rows; y++) {
    ctx.beginPath();
    ctx.moveTo(0, y * ch);
    ctx.lineTo(512, y * ch);
    ctx.stroke();
  }

  // Fine flush rivet rows along every panel seam
  ctx.fillStyle = rivet;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const x0 = col * cw;
      const y0 = r * ch;
      for (let rx = x0 + 8; rx < x0 + cw - 4; rx += 10) {
        ctx.fillRect(rx, y0 + 5, 1.8, 1.8);
        ctx.fillRect(rx, y0 + ch - 7, 1.8, 1.8);
      }
      for (let ry = y0 + 10; ry < y0 + ch - 6; ry += 10) {
        ctx.fillRect(x0 + 5, ry, 1.8, 1.8);
        ctx.fillRect(x0 + cw - 7, ry, 1.8, 1.8);
      }
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.repeat.set(2.5, 2.5);
  return tex;
}

function makePropBlurTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  const cx = 256;
  const cy = 256;

  // Radial swept dark blades blur + iconic yellow warning tip ring!
  const rg = ctx.createRadialGradient(cx, cy, 24, cx, cy, 248);
  rg.addColorStop(0.0, "rgba(25,28,32,0.0)");
  rg.addColorStop(0.18, "rgba(25,28,32,0.42)");
  rg.addColorStop(0.78, "rgba(28,32,38,0.28)");
  rg.addColorStop(0.89, "rgba(28,32,38,0.18)");
  rg.addColorStop(0.92, "rgba(246,196,42,0.72)");
  rg.addColorStop(0.97, "rgba(246,196,42,0.58)");
  rg.addColorStop(1.0, "rgba(246,196,42,0.0)");
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle azimuthal motion streaks
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    const lg = ctx.createLinearGradient(0, -18, 0, 18);
    lg.addColorStop(0, "rgba(20,24,28,0)");
    lg.addColorStop(0.5, "rgba(20,24,28,0.26)");
    lg.addColorStop(1, "rgba(20,24,28,0)");
    ctx.fillStyle = lg;
    ctx.fillRect(28, -22, 200, 44);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeRoundelTexture(variant = "raf") {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 256, 256);

  if (variant === "raf") {
    const rings = [
      [120, "#d8a822"],
      [104, "#1e325c"],
      [66, "#e8edf2"],
      [36, "#a42824"],
    ];
    for (const [r, col] of rings) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(128, 128, r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Classic WW2 5-point Star & Bars insignia
    ctx.fillStyle = "#1a2b4c";
    ctx.fillRect(8, 92, 240, 72);
    ctx.beginPath();
    ctx.arc(128, 128, 72, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#eef2f6";
    ctx.fillRect(16, 108, 224, 40);
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? 60 : 24;
      const x = 128 + Math.cos(a) * r;
      const y = 128 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFlashTexture(inner, outer) {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 60);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(0.25, inner);
  g.addColorStop(0.65, outer);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createAircraftMaterialLibrary() {
  const rafCamoTex = makeRivetedSkinTexture({ base: "#5b695e", secondary: "#47513c", camo: true, wear: 0.16 });
  const rafBellyTex = makeRivetedSkinTexture({ base: "#9faab0", wear: 0.12 });
  const navyBlueTex = makeRivetedSkinTexture({ base: "#20334d", wear: 0.12, rivet: "rgba(180,208,240,0.18)" });
  const oliveDrabTex = makeRivetedSkinTexture({ base: "#4d563d", wear: 0.18 });
  const bareAlumTex = makeRivetedSkinTexture({ base: "#c8d0d8", wear: 0.22, rivet: "rgba(40,48,58,0.28)" });

  const rafRoundelTex = makeRoundelTexture("raf");
  const usStarTex = makeRoundelTexture("us");
  const propBlurTex = makePropBlurTexture();

  return {
    // ── Aircraft Skins ──
    rafCamo: new THREE.MeshStandardMaterial({ map: rafCamoTex, roughness: 0.56, metalness: 0.22 }),
    rafBelly: new THREE.MeshStandardMaterial({ map: rafBellyTex, roughness: 0.48, metalness: 0.26 }),
    rafSkyBand: new THREE.MeshStandardMaterial({ color: "#b7c9b0", roughness: 0.54, metalness: 0.15 }),
    navyBlue: new THREE.MeshStandardMaterial({ map: navyBlueTex, roughness: 0.32, metalness: 0.34 }),
    navyMidBlue: new THREE.MeshStandardMaterial({ color: "#3d5672", roughness: 0.44, metalness: 0.25 }),
    oliveDrab: new THREE.MeshStandardMaterial({ map: oliveDrabTex, roughness: 0.62, metalness: 0.2 }),
    bareAluminum: new THREE.MeshStandardMaterial({ map: bareAlumTex, roughness: 0.28, metalness: 0.84 }),

    // ── Mechanical & Engine Metals ──
    engineSteel: new THREE.MeshStandardMaterial({ color: "#363c44", roughness: 0.44, metalness: 0.82 }),
    exhaustBronze: new THREE.MeshStandardMaterial({ color: "#5e4638", roughness: 0.55, metalness: 0.72 }),
    oleoChrome: new THREE.MeshStandardMaterial({ color: "#e4ebf2", roughness: 0.12, metalness: 0.96 }),
    gunMetal: new THREE.MeshStandardMaterial({ color: "#232830", roughness: 0.4, metalness: 0.86 }),
    propBlack: new THREE.MeshStandardMaterial({ color: "#1c2026", roughness: 0.36, metalness: 0.4 }),
    propYellowTip: new THREE.MeshStandardMaterial({ color: "#f0be2a", roughness: 0.42, metalness: 0.14 }),
    spinnerRed: new THREE.MeshStandardMaterial({ color: "#b62d26", roughness: 0.36, metalness: 0.28 }),
    spinnerWhite: new THREE.MeshStandardMaterial({ color: "#e6ebf0", roughness: 0.38, metalness: 0.2 }),

    // ── Interior, Rubber, Ordnance & Glass ──
    zincChromate: new THREE.MeshStandardMaterial({ color: "#6c7b48", roughness: 0.65, metalness: 0.24 }),
    leatherBrown: new THREE.MeshStandardMaterial({ color: "#5a3c28", roughness: 0.72, metalness: 0.08 }),
    tireRubber: new THREE.MeshStandardMaterial({ color: "#1c1f24", roughness: 0.92, metalness: 0.05 }),
    bombOlive: new THREE.MeshStandardMaterial({ color: "#4b5539", roughness: 0.58, metalness: 0.25 }),
    bombYellowBand: new THREE.MeshStandardMaterial({ color: "#e6b822", roughness: 0.44, metalness: 0.15 }),
    canopyGlass: new THREE.MeshPhysicalMaterial({
      color: "#cce6f5",
      roughness: 0.08,
      metalness: 0.12,
      transmission: 0.72,
      transparent: true,
      opacity: 0.52,
      ior: 1.48,
      side: THREE.DoubleSide,
    }),

    // ── Markings, Prop Blur & FX ──
    rafRoundel: new THREE.MeshBasicMaterial({ map: rafRoundelTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
    usStar: new THREE.MeshBasicMaterial({ map: usStarTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
    propBlurMat: new THREE.MeshBasicMaterial({
      map: propBlurTex,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    muzzleFlashMat: new THREE.MeshBasicMaterial({
      map: makeFlashTexture("#ffe699", "#ff6b14"),
      color: "#ffb44d",
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    exhaustFlameMat: new THREE.MeshBasicMaterial({
      map: makeFlashTexture("#ffd4a3", "#4e8cff"),
      color: "#8ab8ff",
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    navRed: new THREE.MeshStandardMaterial({ color: "#ef4444", emissive: "#ef4444", emissiveIntensity: 2.2, roughness: 0.2 }),
    navGreen: new THREE.MeshStandardMaterial({ color: "#22c55e", emissive: "#22c55e", emissiveIntensity: 2.2, roughness: 0.2 }),
    navWhite: new THREE.MeshStandardMaterial({ color: "#f8fafc", emissive: "#f8fafc", emissiveIntensity: 2.0, roughness: 0.2 }),
  };
}
