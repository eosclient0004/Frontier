import * as THREE from "three";

/*==========================================================================================================================================
  CINEMA CAMERA HARDWARE PBR MATERIAL LIBRARY
  Anodized black magnesium-aluminum, woven 3K carbon fiber, hammered vintage pewter, machined brass focus gears, brushed chrome,
  multi-coated cinema optical glass (blue/violet AR reflection), live OLED timecode display, and glowing REC tally LEDs.
==========================================================================================================================================*/

function makeCarbonFiberTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#181b20";
  ctx.fillRect(0, 0, 256, 256);

  const cell = 16;
  for (let y = 0; y < 256; y += cell) {
    for (let x = 0; x < 256; x += cell) {
      const parity = ((x + y) / cell) % 2 === 0;
      const g = ctx.createLinearGradient(x, y, x + cell, y + cell);
      if (parity) {
        g.addColorStop(0, "#2f343d");
        g.addColorStop(0.5, "#1d2128");
        g.addColorStop(1, "#12151a");
      } else {
        g.addColorStop(0, "#12151a");
        g.addColorStop(0.5, "#262b33");
        g.addColorStop(1, "#1a1e24");
      }
      ctx.fillStyle = g;
      ctx.fillRect(x, y, cell - 1, cell - 1);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeHammeredVintageTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#484e56";
  ctx.fillRect(0, 0, 256, 256);
  let seed = 911;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 900; i++) {
    const x = rand() * 256;
    const y = rand() * 256;
    const r = 1.5 + rand() * 4.5;
    ctx.fillStyle = rand() > 0.5 ? "rgba(210,220,232,0.14)" : "rgba(18,22,26,0.22)";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFocusScaleTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#16191e";
  ctx.fillRect(0, 0, 512, 128);

  // Witness ticks & classic cinema Imperial/Metric focus distance markings
  const marks = ["2'", "2'6", "3'", "4'", "5'", "7'", "10'", "15'", "25'", "50'", "INF"];
  ctx.strokeStyle = "#f1f5f9";
  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 20px monospace";
  ctx.textAlign = "center";
  for (let i = 0; i < marks.length; i++) {
    const x = 24 + (i / (marks.length - 1)) * 464;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x, 10);
    ctx.lineTo(x, 36);
    ctx.stroke();
    ctx.fillText(marks[i], x, 64);

    // Yellow metric sub-markings
    ctx.fillStyle = "#f5b82e";
    ctx.fillRect(x - 1, 78, 2, 18);
    ctx.fillStyle = "#f8fafc";
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createDynamicOledDisplay(cameraCode = "CINE-PRO 65", fpsText = "24.000") {
  const c = document.createElement("canvas");
  c.width = 384;
  c.height = 192;
  const ctx = c.getContext("2d");
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    emissiveMap: tex,
    emissive: new THREE.Color("#ffffff"),
    emissiveIntensity: 0.9,
    roughness: 0.22,
    metalness: 0.1,
  });

  function redraw(rec, frameCount, tStop, focusM) {
    ctx.fillStyle = "#080c12";
    ctx.fillRect(0, 0, 384, 192);

    // Header bar
    ctx.fillStyle = rec ? "#b91c1c" : "#1e293b";
    ctx.fillRect(0, 0, 384, 42);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 22px monospace";
    ctx.textAlign = "left";
    ctx.fillText(rec ? "● REC" : "■ STBY", 14, 29);
    ctx.textAlign = "right";
    ctx.fillText(cameraCode, 370, 29);

    // Timecode
    const frames = Math.floor(frameCount) % 24;
    const secs = Math.floor(frameCount / 24) % 60;
    const mins = (14 + Math.floor(frameCount / (24 * 60))) % 60;
    const pad = (n) => String(n).padStart(2, "0");
    const tc = `01:${pad(mins)}:${pad(secs)}:${pad(frames)}`;

    ctx.fillStyle = rec ? "#fecaca" : "#93c5fd";
    ctx.font = "bold 44px monospace";
    ctx.textAlign = "center";
    ctx.fillText(tc, 192, 108);

    // Bottom optical telemetry bar
    ctx.fillStyle = "#16202e";
    ctx.fillRect(0, 134, 384, 58);
    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 20px monospace";
    ctx.textAlign = "left";
    ctx.fillText(`${fpsText} FPS`, 14, 169);
    ctx.textAlign = "center";
    ctx.fillStyle = "#fbbf24";
    ctx.fillText(`T${tStop.toFixed(1)}`, 204, 169);
    ctx.textAlign = "right";
    ctx.fillStyle = "#38bdf8";
    ctx.fillText(focusM >= 20 ? "INF" : `${focusM.toFixed(1)}m`, 370, 169);

    tex.needsUpdate = true;
  }

  redraw(false, 0, 2.0, 2.5);
  return { mat, redraw };
}

export function createCameraMaterialLibrary() {
  const carbonTex = makeCarbonFiberTexture();
  const hammeredTex = makeHammeredVintageTexture();
  const scaleTex = makeFocusScaleTexture();

  return {
    // ── Cinema Camera Body Metals ──
    anodizedBlack: new THREE.MeshStandardMaterial({ color: "#1d2128", roughness: 0.42, metalness: 0.72 }),
    matteMagnesium: new THREE.MeshStandardMaterial({ color: "#282e37", roughness: 0.56, metalness: 0.54 }),
    gunmetalAccent: new THREE.MeshStandardMaterial({ color: "#434c59", roughness: 0.36, metalness: 0.82 }),
    carbonFiber: new THREE.MeshStandardMaterial({ color: "#5c6472", map: carbonTex, roughness: 0.36, metalness: 0.38 }),
    vintagePewter: new THREE.MeshStandardMaterial({ map: hammeredTex, roughness: 0.44, metalness: 0.68 }),
    machinedAluminum: new THREE.MeshStandardMaterial({ color: "#cbd4de", roughness: 0.24, metalness: 0.9 }),
    polishedChrome: new THREE.MeshStandardMaterial({ color: "#e8eef5", roughness: 0.1, metalness: 0.98 }),
    machinedBrass: new THREE.MeshStandardMaterial({ color: "#c9a042", roughness: 0.3, metalness: 0.9 }),
    focusScaleMat: new THREE.MeshStandardMaterial({ map: scaleTex, roughness: 0.48, metalness: 0.32 }),

    // ── Rubber, Knurling, Film Stock & Cast Iron ──
    gripRubber: new THREE.MeshStandardMaterial({ color: "#14171b", roughness: 0.92, metalness: 0.05 }),
    castIron: new THREE.MeshStandardMaterial({ color: "#2c3138", roughness: 0.72, metalness: 0.6 }),
    filmRibbon: new THREE.MeshStandardMaterial({ color: "#4d2f18", roughness: 0.28, metalness: 0.22, side: THREE.DoubleSide }),
    accentRed: new THREE.MeshStandardMaterial({ color: "#c82828", roughness: 0.38, metalness: 0.45 }),
    accentYellow: new THREE.MeshStandardMaterial({ color: "#e8b422", roughness: 0.42, metalness: 0.3 }),
    whiteDisc: new THREE.MeshStandardMaterial({ color: "#eef2f6", roughness: 0.45, metalness: 0.08 }),

    // ── Multi-Coated Cinema Optical Glass & Smoked Film Windows ──
    lensCoatedBlue: new THREE.MeshPhysicalMaterial({
      color: "#5888d8",
      roughness: 0.04,
      metalness: 0.15,
      transmission: 0.84,
      transparent: true,
      opacity: 0.44,
      ior: 1.62,
    }),
    lensCoatedViolet: new THREE.MeshPhysicalMaterial({
      color: "#9868e8",
      roughness: 0.05,
      metalness: 0.12,
      transmission: 0.8,
      transparent: true,
      opacity: 0.38,
      ior: 1.56,
    }),
    smokedGlass: new THREE.MeshPhysicalMaterial({
      color: "#222933",
      roughness: 0.12,
      metalness: 0.15,
      transmission: 0.62,
      transparent: true,
      opacity: 0.48,
      ior: 1.48,
    }),
    irisBladeMat: new THREE.MeshStandardMaterial({ color: "#15181e", roughness: 0.48, metalness: 0.76, side: THREE.DoubleSide }),

    // ── Emissive Tally LEDs ──
    tallyOff: new THREE.MeshStandardMaterial({ color: "#4b1818", emissive: "#4b1818", emissiveIntensity: 0.2, roughness: 0.3 }),
    tallyRec: new THREE.MeshStandardMaterial({ color: "#ff2a2a", emissive: "#ff2020", emissiveIntensity: 3.4, roughness: 0.2 }),
    statusGreen: new THREE.MeshStandardMaterial({ color: "#22c55e", emissive: "#22c55e", emissiveIntensity: 2.2, roughness: 0.2 }),
  };
}
