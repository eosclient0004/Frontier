import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/*==========================================================================================================================================
  100% PROCEDURAL REALISTIC PANAMAX CARGO SHIPS, SIDE-SWING SMASH & RIGID-BODY FALLING CARGO PHYSICS
  - High-detail Panamax container ships (~150m–172m): painted welded hull plating with Plimsoll draft marks & rust streaks,
    flared bow & anchors, forward breakwater, multi-level bridge superstructure with rotating radar & orange davit lifeboats,
    deck cranes, container stacks, glowing running lights & frothy bow-wave spray
  - Real 4-point wave buoyancy riding the live 3D Gerstner ocean swells
  - Realistic Bridge Allision (Smash): bow impacts bridge edge -> stern swings/slews 45°-58° sideways along the bridge while heeling steeply ->
    14 cargo units (40ft containers + cargo crates/coils) cascade off the listing deck with 3D rigid-body tumble, asphalt bounces,
    container-to-container collision separation, and overboard water splashes!
  - Triggers Bridge Failure callback (can cause realistic cable unzip snaps or bridge split right at the impact point!)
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

function normalizeGeo(raw) {
  const g = raw.index ? raw.toNonIndexed() : raw.clone();
  if (!g.getAttribute("normal")) g.computeVertexNormals();
  if (!g.getAttribute("uv")) {
    const count = g.getAttribute("position").count;
    g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  for (const attr of Object.keys(g.attributes)) {
    if (attr !== "position" && attr !== "normal" && attr !== "uv") g.deleteAttribute(attr);
  }
  return g;
}

function safeMerge(list) {
  const clean = list.filter(Boolean).map(normalizeGeo);
  if (!clean.length) return new THREE.BufferGeometry();
  const merged = mergeGeometries(clean, false);
  for (const g of clean) g.dispose();
  return merged;
}

function boxGeo(w, h, d, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rx || ry || rz) {
    g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)));
  }
  if (x || y || z) g.translate(x, y, z);
  return g;
}

// ── Procedural Welded Steel Ship Hull Texture (Plate Seams, Rust Streaks, Boot-Top & Shipping Line Stencil) ──
function createShipHullTexture(baseHex, lineName = "PACIFIC FREIGHT") {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext("2d");

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 128);

  // Subtle welded horizontal & vertical steel plate grid
  ctx.strokeStyle = "rgba(0,0,0,0.22)";
  ctx.lineWidth = 1;
  for (let y = 16; y < 128; y += 16) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }
  for (let x = 0; x < 512; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 128);
    ctx.stroke();
  }

  // White boot-top waterline accent stripe & red anti-fouling lower band
  ctx.fillStyle = "rgba(236, 240, 244, 0.78)";
  ctx.fillRect(0, 96, 512, 5);
  ctx.fillStyle = "#7a2119";
  ctx.fillRect(0, 101, 512, 27);

  // Vertical salt & rust weeping streaks below scuppers & hawsepipes
  const rng = mulberry32(baseHex.length * 1337);
  for (let i = 0; i < 48; i++) {
    const x = rng() * 512;
    const h = 18 + rng() * 64;
    ctx.fillStyle = rng() > 0.45 ? "rgba(138, 66, 30, 0.34)" : "rgba(210, 218, 224, 0.16)";
    ctx.fillRect(x, 4 + rng() * 24, 1.5 + rng() * 3.2, h);
  }

  // Crisp painted maritime shipping line name + Plimsoll load-line mark
  ctx.fillStyle = "rgba(242, 246, 250, 0.86)";
  ctx.font = "700 22px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(lineName, 256, 54);

  // Plimsoll ring + draft marks
  ctx.strokeStyle = "rgba(240,245,250,0.75)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(256, 84, 7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(244, 84);
  ctx.lineTo(268, 84);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCorrugatedContainerTexture(baseHex) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext("2d");
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 128);
  for (let x = 0; x < 256; x += 8) {
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.fillRect(x, 6, 3, 116);
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.fillRect(x + 3, 6, 2, 116);
  }
  ctx.fillStyle = "rgba(0,0,0,0.3)";
  ctx.fillRect(0, 0, 256, 7);
  ctx.fillRect(0, 121, 256, 7);
  ctx.fillStyle = "rgba(255,255,255,0.72)";
  ctx.fillRect(18, 22, 62, 11);
  ctx.fillRect(18, 37, 36, 5);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSmokeSparkTexture(mode) {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  if (mode === "spark") {
    g.addColorStop(0, "rgba(255,252,215,1)");
    g.addColorStop(0.35, "rgba(255,158,44,0.92)");
    g.addColorStop(1, "rgba(255,60,10,0)");
  } else if (mode === "splash") {
    g.addColorStop(0, "rgba(242,249,255,0.95)");
    g.addColorStop(0.45, "rgba(220,238,248,0.55)");
    g.addColorStop(1, "rgba(200,224,238,0)");
  } else {
    g.addColorStop(0, "rgba(36,38,44,0.88)");
    g.addColorStop(0.55, "rgba(56,60,68,0.44)");
    g.addColorStop(1, "rgba(70,74,82,0)");
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWakeTexture() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, "rgba(240,248,255,0.72)");
  g.addColorStop(0.28, "rgba(232,244,252,0.44)");
  g.addColorStop(1, "rgba(220,238,248,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(64, 4);
  ctx.lineTo(124, 248);
  ctx.lineTo(90, 254);
  ctx.lineTo(64, 66);
  ctx.lineTo(38, 254);
  ctx.lineTo(4, 248);
  ctx.closePath();
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ── Build One High-Realism Panamax Container Ship (Local +Z = Bow, Y = 0 = Waterline!) ──
function buildCargoShipMesh({
  length = 166,
  beam = 26,
  hullColor = "#1a2938",
  lineName = "FRONTIER MARITIME",
  seed = 1,
  containerMats,
  sharedMats,
}) {
  const rng = mulberry32(seed);
  const ship = new THREE.Group();

  const lowerParts = [];
  const upperParts = [];
  const deckParts = [];
  const superParts = [];
  const darkParts = [];
  const lifeboatParts = [];

  const halfL = length * 0.5;
  const midLen = length * 0.62;

  // 1. Main Midbody Hull + Stepped Sheer Line
  lowerParts.push(boxGeo(beam, 6.4, midLen, 0, -2.0, -4));
  upperParts.push(boxGeo(beam, 9.6, midLen, 0, 5.8, -4));

  // Smooth Flared Bow with Rising Sheer + Bulbous Bow + Anchor Pockets
  const bowStart = midLen * 0.5 - 4;
  const bowLen = halfL - bowStart;
  const bowSteps = 7;
  for (let i = 0; i < bowSteps; i++) {
    const tm = (i + 0.5) / bowSteps;
    const segD = bowLen / bowSteps + 0.6;
    const z = bowStart + tm * bowLen;
    const wLow = beam * Math.max(0.11, 1 - Math.pow(tm, 1.3));
    const wHigh = beam * Math.max(0.18, 1 - Math.pow(tm, 1.9));
    const sheerRise = Math.pow(tm, 1.5) * 3.6;
    lowerParts.push(boxGeo(wLow, 6.2, segD, 0, -2.0, z));
    upperParts.push(boxGeo(wHigh, 9.6 + sheerRise, segD, 0, 5.8 + sheerRise * 0.5, z));
  }

  // Sculpted Bulbous Bow Underwater Nose
  const bulb = new THREE.SphereGeometry(3.4, 12, 8);
  bulb.scale(0.82, 0.88, 2.35);
  bulb.translate(0, -2.5, halfL + 1.8);
  lowerParts.push(bulb);

  // Hanging Steel Bow Anchors & Hawsepipe Recesses on Port & Starboard
  for (const s of [-1, 1]) {
    darkParts.push(boxGeo(1.1, 2.4, 1.8, s * (beam * 0.34), 9.6, bowStart + bowLen * 0.55, 0, s * 0.28, 0));
    darkParts.push(boxGeo(0.5, 1.8, 1.2, s * (beam * 0.35), 8.2, bowStart + bowLen * 0.55));
  }

  // Forward Curved Wave-Breakwater Shield Wall behind Forecastle
  upperParts.push(boxGeo(beam * 0.72, 3.2, 0.85, 0, 14.0, bowStart + 3.5, 0.22, 0, 0));

  // Tapered Transom Stern with Rudder Skeg & Mooring Poop Deck
  const sternStart = -midLen * 0.5 - 4;
  const sternLen = Math.abs(-halfL - sternStart);
  for (let i = 0; i < 4; i++) {
    const tm = (i + 0.5) / 4;
    const z = sternStart - tm * sternLen;
    const w = beam * (1 - tm * 0.26);
    lowerParts.push(boxGeo(w * 0.88, 5.6, sternLen / 4 + 0.7, 0, -1.8, z));
    upperParts.push(boxGeo(w, 9.6, sternLen / 4 + 0.7, 0, 5.8, z));
  }

  // Weather Deck, Raised Forecastle, Hatch Coamings & Catwalk Lashing Bridges
  deckParts.push(boxGeo(beam - 0.8, 0.7, midLen + sternLen, 0, 10.6, -10));
  deckParts.push(boxGeo(beam * 0.68, 1.2, bowLen * 0.76, 0, 12.2, bowStart + bowLen * 0.38));
  for (const s of [-1, 1]) {
    upperParts.push(boxGeo(0.7, 1.65, midLen, s * (beam * 0.5 - 0.35), 11.4, -4));
    // White gunwale safety rails
    superParts.push(boxGeo(0.2, 1.1, midLen, s * (beam * 0.5 - 0.2), 12.6, -4));
  }

  // 2. Multi-Deck White Accommodation Superstructure + Panoramic Bridge + Orange Lifeboats!
  const supZ = -halfL * 0.42;
  // Lower 4 accommodation decks (stepped back realistically)
  superParts.push(boxGeo(beam * 0.78, 7.2, 19.5, 0, 14.2, supZ));
  superParts.push(boxGeo(beam * 0.72, 6.8, 16.5, 0, 21.2, supZ - 0.6));
  superParts.push(boxGeo(beam * 0.68, 4.4, 13.5, 0, 26.8, supZ - 1.0));
  // Recessed Porthole / Cabin Window Rows across front & sides
  for (const wy of [14.8, 18.2, 21.8, 25.0]) {
    darkParts.push(boxGeo(beam * 0.79, 0.72, 0.4, 0, wy, supZ + (wy < 19 ? 9.75 : 7.65)));
  }

  // Wide Navigation Bridge Wings spanning full beam + 6m overhang
  superParts.push(boxGeo(beam + 6.4, 3.3, 5.2, 0, 30.4, supZ + 4.4));
  // Dark Tinted Panoramic Wheelhouse Windows
  darkParts.push(boxGeo(beam + 6.55, 1.55, 5.4, 0, 30.75, supZ + 4.5));

  // Bright International-Orange Davit Lifeboats mounted on Port & Starboard Decks!
  for (const s of [-1, 1]) {
    const lb = new THREE.CylinderGeometry(1.15, 1.15, 7.2, 8);
    lb.rotateX(Math.PI / 2);
    lb.scale(1.0, 0.85, 1.0);
    lb.translate(s * (beam * 0.44), 17.8, supZ + 1.0);
    lifeboatParts.push(lb);
    // Steel lifeboat davit arms
    superParts.push(boxGeo(1.8, 0.35, 0.35, s * (beam * 0.4), 19.2, supZ - 1.4));
    superParts.push(boxGeo(1.8, 0.35, 0.35, s * (beam * 0.4), 19.2, supZ + 3.4));
  }

  // Funnel Exhaust Stack (painted in shipping line accent + dark soot vents)
  upperParts.push(boxGeo(5.2, 11.4, 7.4, 0, 31.8, supZ - 5.2));
  darkParts.push(boxGeo(3.8, 2.4, 5.8, 0, 38.2, supZ - 5.2));

  // Tall Communication Mast + Signal Yards (rotating radar bar added separately!)
  superParts.push(boxGeo(1.05, 10.5, 1.05, 0, 36.8, supZ + 3.4));
  superParts.push(boxGeo(8.2, 0.45, 0.55, 0, 39.2, supZ + 3.4));

  // 3. Multi-Bay 40-Foot Shipping Container Stacks (forward bays + aft bays + lashing walkways!)
  const contBuckets = containerMats.map(() => []);
  const bayZs = [];
  for (let z = supZ + 18.5; z < bowStart - 4; z += 13.6) bayZs.push(z);
  for (let z = supZ - 17.5; z > -halfL + 10; z -= 13.6) bayZs.push(z);

  const cW = 2.55;
  const cH = 2.65;
  const cL = 12.2;
  const cols = Math.max(5, Math.floor((beam - 3.2) / (cW + 0.22)));

  for (const bz of bayZs) {
    // Steel container lashing bridge between bays
    deckParts.push(boxGeo(beam - 2.4, 4.8, 0.65, 0, 13.2, bz - 6.8));
    for (let col = 0; col < cols; col++) {
      const cx = (col - (cols - 1) * 0.5) * (cW + 0.22);
      const maxTiers = bz > bowStart - 22 ? 4 : 5;
      const tiers = 2 + Math.floor(rng() * (maxTiers - 1));
      for (let tier = 0; tier < tiers; tier++) {
        const cy = 11.0 + (tier + 0.5) * (cH + 0.06);
        const bucketIdx = Math.floor(rng() * contBuckets.length);
        contBuckets[bucketIdx].push(boxGeo(cW, cH, cL, cx, cy, bz));
      }
    }
  }

  // Twin Pedestal Deck Cargo Cranes
  for (const cz of [bowStart - 16, supZ + 32]) {
    superParts.push(boxGeo(1.6, 17.5, 1.6, 0, 19.2, cz));
    superParts.push(boxGeo(0.95, 0.95, 20.0, 0, 27.6, cz + 9.0, -0.32, 0, 0));
  }

  const hullTex = createShipHullTexture(hullColor, lineName);
  const hullMat = new THREE.MeshStandardMaterial({
    map: hullTex,
    roughness: 0.66,
    metalness: 0.36,
  });

  const lowerMesh = new THREE.Mesh(safeMerge(lowerParts), sharedMats.hullRed);
  const upperMesh = new THREE.Mesh(safeMerge(upperParts), hullMat);
  const deckMesh = new THREE.Mesh(safeMerge(deckParts), sharedMats.deckSteel);
  const superMesh = new THREE.Mesh(safeMerge(superParts), sharedMats.superWhite);
  const darkMesh = new THREE.Mesh(safeMerge(darkParts), sharedMats.darkSteel);
  const lbMesh = new THREE.Mesh(safeMerge(lifeboatParts), sharedMats.lifeboatOrange);

  [lowerMesh, upperMesh, deckMesh, superMesh, darkMesh, lbMesh].forEach((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    ship.add(m);
  });

  contBuckets.forEach((list, idx) => {
    if (!list.length) return;
    const m = new THREE.Mesh(safeMerge(list), containerMats[idx]);
    m.castShadow = true;
    m.receiveShadow = true;
    ship.add(m);
  });

  // Slowly Rotating Radar Scanner Bar on Top of Mast!
  const radarScanner = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.45, 0.5), sharedMats.superWhite);
  radarScanner.position.set(0, 42.3, supZ + 3.4);
  ship.add(radarScanner);

  // Port (Red), Starboard (Green), Masthead (White) & Bridge Floodlights
  const portLight = new THREE.Mesh(new THREE.SphereGeometry(0.68, 8, 6), sharedMats.portRed);
  portLight.position.set(-(beam * 0.5 + 3.0), 31.0, supZ + 4.8);
  ship.add(portLight);

  const stbdLight = new THREE.Mesh(new THREE.SphereGeometry(0.68, 8, 6), sharedMats.stbdGreen);
  stbdLight.position.set(beam * 0.5 + 3.0, 31.0, supZ + 4.8);
  ship.add(stbdLight);

  const bowLamp = new THREE.Mesh(new THREE.SphereGeometry(0.75, 8, 6), sharedMats.mastWhite);
  bowLamp.position.set(0, 43.2, supZ + 3.4);
  ship.add(bowLamp);

  // Waterline V-Wake Foam Ribbon
  const wakeGeo = new THREE.PlaneGeometry(beam * 1.6, length * 1.45);
  wakeGeo.rotateX(-Math.PI / 2);
  wakeGeo.translate(0, 0.4, -length * 0.22);
  const wakeMesh = new THREE.Mesh(wakeGeo, sharedMats.wakeFoam);
  ship.add(wakeMesh);

  return { ship, radarScanner, length, beam, hullMat, hullTex };
}

export function createProceduralCargoShips({ halfMain = 224, deckWidth = 38 } = {}) {
  const root = new THREE.Group();
  root.name = "ProceduralCargoShips";

  const wakeTex = createWakeTexture();
  const smokeTex = createSmokeSparkTexture("smoke");
  const sparkTex = createSmokeSparkTexture("spark");
  const splashTex = createSmokeSparkTexture("splash");

  const sharedMats = {
    hullRed: new THREE.MeshStandardMaterial({ color: "#7f231c", roughness: 0.78, metalness: 0.22 }),
    deckSteel: new THREE.MeshStandardMaterial({ color: "#434c54", roughness: 0.85, metalness: 0.35 }),
    superWhite: new THREE.MeshStandardMaterial({ color: "#e8ebef", roughness: 0.56, metalness: 0.14 }),
    darkSteel: new THREE.MeshStandardMaterial({ color: "#151c24", roughness: 0.32, metalness: 0.76 }),
    lifeboatOrange: new THREE.MeshStandardMaterial({ color: "#e85d1a", roughness: 0.42, metalness: 0.12 }),
    crateWood: new THREE.MeshStandardMaterial({ color: "#9c7448", roughness: 0.88, metalness: 0.05 }),
    portRed: new THREE.MeshStandardMaterial({ color: "#ff3b30", emissive: "#ff261b", emissiveIntensity: 3.4 }),
    stbdGreen: new THREE.MeshStandardMaterial({ color: "#34d399", emissive: "#10b981", emissiveIntensity: 3.4 }),
    mastWhite: new THREE.MeshStandardMaterial({ color: "#fff7e0", emissive: "#ffdf9e", emissiveIntensity: 3.2 }),
    wakeFoam: new THREE.MeshBasicMaterial({
      map: wakeTex,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    }),
  };

  const containerColors = ["#c43427", "#1e5d9e", "#0d8594", "#d9731e", "#2b7a4b", "#b88a28"];
  const containerTexs = containerColors.map((hex) => createCorrugatedContainerTexture(hex));
  const containerMats = containerTexs.map(
    (tex) =>
      new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.66,
        metalness: 0.36,
      })
  );

  // 3 High-Realism Panamax Container Ships navigating the strait channel
  const shipConfigs = [
    { id: "vessel-alpha", line: "PACIFIC TITAN", zLane: -52, xStart: -460, dir: 1, speed: 12.5, length: 170, beam: 26.5, hull: "#19293b", seed: 11 },
    { id: "vessel-beta", line: "NORTHSTAR LINE", zLane: 78, xStart: 420, dir: -1, speed: 11.0, length: 158, beam: 24.5, hull: "#26333d", seed: 22 },
    { id: "vessel-gamma", line: "ATLAS CARGO", zLane: -138, xStart: 180, dir: 1, speed: 10.2, length: 150, beam: 23.5, hull: "#1b332c", seed: 33 },
  ];

  const ships = [];
  const hullMats = [];
  const hullTexs = [];
  for (const cfg of shipConfigs) {
    const built = buildCargoShipMesh({
      length: cfg.length,
      beam: cfg.beam,
      hullColor: cfg.hull,
      lineName: cfg.line,
      seed: cfg.seed,
      containerMats,
      sharedMats,
    });
    hullMats.push(built.hullMat);
    hullTexs.push(built.hullTex);
    root.add(built.ship);

    ships.push({
      ...cfg,
      mesh: built.ship,
      radarScanner: built.radarScanner,
      x: cfg.xStart,
      z: cfg.zLane,
      y: 0,
      yaw: cfg.dir > 0 ? Math.PI / 2 : -Math.PI / 2,
      targetYaw: cfg.dir > 0 ? Math.PI / 2 : -Math.PI / 2,
      pitch: 0,
      roll: 0,
      state: "cruising", // "cruising" | "charging" | "wedged"
      targetImpactZ: cfg.zLane,
      wedgeX: 0,
      wedgeZ: 0,
      wedgeRoll: 0,
      slewDir: 1,
      slewProgress: 0,
      vx: 0,
      vz: 0,
    });
  }

  // ── 14 Rigid-Body Cascading Cargo Units (10× 40ft Shipping Containers + 4× Heavy Cargo Crates!) ──
  const cargoItems = [];
  const containerGeo = new THREE.BoxGeometry(2.6, 2.7, 12.0);
  const crateGeo = new THREE.BoxGeometry(3.2, 2.5, 4.2);

  for (let i = 0; i < 14; i++) {
    const isCrate = i >= 10;
    const mesh = new THREE.Mesh(
      isCrate ? crateGeo : containerGeo,
      isCrate ? sharedMats.crateWood : containerMats[i % containerMats.length]
    );
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.visible = false;
    root.add(mesh);
    cargoItems.push({
      mesh,
      isCrate,
      halfW: isCrate ? 1.6 : 1.3,
      halfH: isCrate ? 1.25 : 1.35,
      halfL: isCrate ? 2.1 : 6.0,
      radius: isCrate ? 2.1 : 4.2,
      active: false,
      inWater: false,
      onBridge: false,
      settled: false,
      delay: 0, // staggered realistic cascade off the listing ship deck!
      x: 0,
      y: 0,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      pitch: 0,
      yaw: 0,
      roll: 0,
      vpitch: 0,
      vyaw: 0,
      vroll: 0,
      splashed: false,
    });
  }

  // ── Impact Smoke, Fiery Metal Sparks & Overboard Container Water Splash Plumes ──
  const smokeCount = 95;
  const smokePos = new Float32Array(smokeCount * 3);
  const smokeMeta = Array.from({ length: smokeCount }, (_, i) => ({
    phase: (i / smokeCount) % 1,
    speed: 0.18 + (i % 7) * 0.035,
    rad: 3.5 + (i % 9) * 1.4,
    ang: i * 1.7,
  }));
  const smokeGeo = new THREE.BufferGeometry();
  smokeGeo.setAttribute("position", new THREE.BufferAttribute(smokePos, 3));
  const smokeMat = new THREE.PointsMaterial({ map: smokeTex, size: 28, transparent: true, opacity: 0, depthWrite: false });
  const smokePoints = new THREE.Points(smokeGeo, smokeMat);
  smokePoints.frustumCulled = false;
  root.add(smokePoints);

  const sparkCount = 130;
  const sparkPos = new Float32Array(sparkCount * 3);
  const sparkVel = Array.from({ length: sparkCount }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
  const sparkMat = new THREE.PointsMaterial({
    map: sparkTex,
    size: 5.5,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
  sparkPoints.frustumCulled = false;
  root.add(sparkPoints);

  const splashCount = 90;
  const splashPos = new Float32Array(splashCount * 3);
  const splashVel = Array.from({ length: splashCount }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  const splashGeo = new THREE.BufferGeometry();
  splashGeo.setAttribute("position", new THREE.BufferAttribute(splashPos, 3));
  const splashMat = new THREE.PointsMaterial({ map: splashTex, size: 16, transparent: true, opacity: 0, depthWrite: false });
  const splashPoints = new THREE.Points(splashGeo, splashMat);
  splashPoints.frustumCulled = false;
  root.add(splashPoints);

  let bridgeRef = null;
  let activeImpact = null;
  let autoRogueEnabled = true;
  let autoRogueCooldown = 24;
  let onSmashCallback = null;

  function setBridge(bridge) {
    bridgeRef = bridge;
  }

  function setOnSmashImpact(cb) {
    onSmashCallback = cb;
  }

  function setAutoRogue(on) {
    autoRogueEnabled = Boolean(on);
  }

  function emitSplashBurst(x, y, z) {
    let spawned = 0;
    for (let i = 0; i < splashCount && spawned < 26; i++) {
      if (splashVel[i].life > 0.05) continue;
      const a = Math.random() * Math.PI * 2;
      const spd = 4 + Math.random() * 11;
      splashPos[i * 3] = x + (Math.random() - 0.5) * 4;
      splashPos[i * 3 + 1] = y + 1;
      splashPos[i * 3 + 2] = z + (Math.random() - 0.5) * 4;
      splashVel[i] = {
        vx: Math.cos(a) * spd,
        vy: 10 + Math.random() * 14,
        vz: Math.sin(a) * spd,
        life: 0.9 + Math.random() * 0.7,
      };
      spawned++;
    }
    splashGeo.attributes.position.needsUpdate = true;
    splashMat.opacity = 0.85;
  }

  // Trigger a Rogue Cargo Ship Smash at a chosen or random point along the Main Span!
  function triggerShipSmash(preferredZ = null) {
    if (!bridgeRef) return null;
    clearWreck();

    const s = ships[0];
    const hm = (bridgeRef.params.mainSpan || halfMain * 2) * 0.5;
    const zHit =
      preferredZ !== null
        ? Math.max(-(hm - 48), Math.min(hm - 48, preferredZ))
        : (Math.random() - 0.5) * (hm * 1.32);

    const sideSign = Math.random() < 0.5 ? -1 : 1;
    s.dir = -sideSign;
    s.targetImpactZ = zHit;
    s.z = zHit;
    s.x = sideSign * (s.length * 0.5 + 148);
    s.yaw = s.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
    s.targetYaw = s.yaw;
    s.slewDir = Math.random() < 0.5 ? 1 : -1;
    s.slewProgress = 0;
    s.state = "charging";
    s.speed = 27.5;
    return { shipId: s.id, targetZ: Math.round(zHit), approachSide: sideSign };
  }

  // Launch realistic cascading rigid-body containers & cargo crates off the listing ship deck onto the bridge!
  function launchCascadingCargo(ship, impactZ, sideSign) {
    if (!bridgeRef) return;
    const hw = bridgeRef.params.deckWidth * 0.5;
    const deckY = bridgeRef.getDeckY(impactZ, "top");
    const inward = -sideSign;

    cargoItems.forEach((c, idx) => {
      c.active = true;
      c.inWater = false;
      c.settled = false;
      c.splashed = false;
      c.onBridge = true;
      // Stagger release over 0.0s .. 1.35s so stacks visibly topple wave-by-wave as the ship slews & heels!
      c.delay = idx * 0.095;

      const tierH = 6.5 + (idx % 4) * 2.85;
      const zScatter = (idx - 6.5) * 3.8 + ship.slewDir * idx * 0.9;
      c.x = sideSign * (hw + 3.5 + (idx % 3) * 1.8);
      c.y = deckY + tierH;
      c.z = impactZ + zScatter * 0.65;

      // Realistic fling velocity: most slam across Top Deck lanes; 2–3 heavy outer units catapult across & overboard!
      const goesOverboard = idx === 9 || idx === 13;
      const forwardImpulse = goesOverboard ? 22 + (idx % 3) * 4 : 7.5 + (idx % 5) * 3.4;
      c.vx = inward * forwardImpulse;
      c.vy = 2.5 + (idx % 4) * 2.4;
      c.vz = ship.slewDir * (3.2 + (idx % 4) * 2.1) + ((idx % 2 === 0 ? 1 : -1) * 2.4);

      c.pitch = (idx % 3 - 1) * 0.25;
      c.yaw = (idx * 0.67) % Math.PI;
      c.roll = inward * (0.28 + (idx % 3) * 0.16);

      c.vpitch = (idx % 2 === 0 ? 1 : -1) * (1.2 + (idx % 3) * 0.7);
      c.vyaw = ship.slewDir * (1.5 + (idx % 4) * 0.55);
      c.vroll = inward * (2.2 + (idx % 3) * 0.95);
      c.mesh.visible = false; // becomes visible once its staggered release delay triggers
    });

    // Erupt fiery metal-crunch sparks from the steel collision zone!
    for (let i = 0; i < sparkCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 9 + Math.random() * 28;
      sparkPos[i * 3] = sideSign * hw;
      sparkPos[i * 3 + 1] = deckY - 1.5 + Math.random() * 5;
      sparkPos[i * 3 + 2] = impactZ + (Math.random() - 0.5) * 16;
      sparkVel[i] = {
        vx: inward * (6 + Math.random() * 19) + Math.cos(a) * spd * 0.4,
        vy: 6 + Math.random() * 17,
        vz: Math.sin(a) * spd * 0.75 + ship.slewDir * 8,
        life: 0.8 + Math.random() * 1.25,
      };
    }
    sparkGeo.attributes.position.needsUpdate = true;
    sparkMat.opacity = 1.0;
  }

  function clearWreck() {
    activeImpact = null;
    smokeMat.opacity = 0;
    sparkMat.opacity = 0;
    splashMat.opacity = 0;
    cargoItems.forEach((c) => {
      c.active = false;
      c.settled = false;
      c.inWater = false;
      c.mesh.visible = false;
    });
    ships.forEach((s, idx) => {
      const cfg = shipConfigs[idx];
      s.state = "cruising";
      s.dir = cfg.dir;
      s.speed = cfg.speed;
      s.x = cfg.xStart;
      s.z = cfg.zLane;
      s.yaw = cfg.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      s.targetYaw = s.yaw;
      s.wedgeRoll = 0;
      s.slewProgress = 0;
    });
  }

  // Expose settled/tumbling Top-Deck cargo containers as physical road blockers for AI traffic & Player GT Racer!
  function getActiveRoadBlockers() {
    if (!activeImpact) return [];
    const hw = (bridgeRef?.params.deckWidth || deckWidth) * 0.5;
    const blockers = [];
    for (const c of cargoItems) {
      if (!c.active || c.delay > 0 || c.inWater || !c.onBridge) continue;
      if (Math.abs(c.x) > hw + 1.0) continue;
      const halfSpanX = c.halfW + Math.abs(Math.sin(c.yaw)) * (c.halfL - c.halfW);
      const halfSpanZ = c.halfW + Math.abs(Math.cos(c.yaw)) * (c.halfL - c.halfW);
      blockers.push({
        deck: "top",
        x: c.x,
        z: c.z,
        minX: c.x - halfSpanX,
        maxX: c.x + halfSpanX,
        zStart: c.z - halfSpanZ,
        zEnd: c.z + halfSpanZ,
      });
    }
    return blockers;
  }

  function update(dt, elapsed, ocean, windSway, failureSystem = null) {
    if (!root.visible || !ocean) return { cameraShake: 0, impactAlert: null };

    const hw = (bridgeRef?.params.deckWidth || deckWidth) * 0.5;
    const hm = (bridgeRef?.params.mainSpan || halfMain * 2) * 0.5;

    if (autoRogueEnabled && !activeImpact && ocean.uniforms.uIntensity.value > 0.78 && ocean.uniforms.uWaterLevel.value > 22) {
      autoRogueCooldown -= dt;
      if (autoRogueCooldown <= 0) {
        triggerShipSmash();
        autoRogueCooldown = 50;
      }
    }

    // 1. Update All Cargo Ships (4-point wave buoyancy + rotating radar + realistic SIDE-SWING SMASH!)
    for (const s of ships) {
      if (s.radarScanner) s.radarScanner.rotation.y += dt * 2.4;

      if (s.state === "cruising") {
        s.x += s.dir * s.speed * dt;
        if (s.x > 820) s.x = -820;
        if (s.x < -820) s.x = 820;
        if (Math.abs(s.z) > hm - 32) s.z = Math.sign(s.z) * (hm - 45);
      } else if (s.state === "charging") {
        s.x += s.dir * s.speed * dt;
        const bowX = s.x + s.dir * (s.length * 0.5);
        const sideSign = -s.dir;
        const strikeBoundary = sideSign * (hw + 1.2);
        const struck = s.dir > 0 ? bowX >= strikeBoundary : bowX <= strikeBoundary;

        if (struck) {
          s.state = "wedged";
          // Bow crushes in, then stern swings sideways ~48°-58° along the bridge girders!
          const slewAngle = (0.76 + Math.random() * 0.24) * s.slewDir * sideSign;
          s.targetYaw = s.yaw + slewAngle;
          s.wedgeX = strikeBoundary - s.dir * (s.length * 0.43);
          s.wedgeZ = s.z;
          s.slewProgress = 0;
          s.wedgeRoll = sideSign * 0.23; // dramatic 13° structural heel on impact!

          const deckY = bridgeRef ? bridgeRef.getDeckY(s.z, "top") : 54;
          activeImpact = {
            ship: s,
            z: s.z,
            sideSign,
            xEdge: sideSign * hw,
            deckY,
            shake: 1.0,
            smokeAlpha: 0.86,
            triggeredFailure: false,
            elapsedSinceHit: 0,
          };
          launchCascadingCargo(s, s.z, sideSign);
          if (onSmashCallback) {
            onSmashCallback({ z: s.z, sideSign, shipId: s.id });
          }
        }
      } else if (s.state === "wedged") {
        // Realistic hydrodynamic stern side-swing (slews sideways along the bridge over ~3.2 seconds!)
        s.slewProgress = Math.min(1, s.slewProgress + dt * 0.42);
        const ease = 1 - Math.pow(1 - s.slewProgress, 3);
        const startYaw = s.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
        s.yaw = startYaw + (s.targetYaw - startYaw) * ease;
        // As the ship turns sideways, its hull center slides slightly along Z & settles flush against the bridge edge
        const sideSign = -s.dir;
        const sinY = Math.sin(s.yaw);
        const cosY = Math.cos(s.yaw);
        const desiredBowX = sideSign * (hw - 4.5);
        s.x = desiredBowX - sinY * (s.length * 0.44) + Math.sin(elapsed * 1.9) * 0.4;
        s.z = s.wedgeZ + s.slewDir * ease * 18.0 - cosY * (s.length * 0.14) * ease;
        // Initial dramatic heel slowly settles into a heavy damaged list
        const targetHeel = sideSign * (0.24 - 0.08 * ease) + Math.sin(elapsed * 1.35) * 0.035;
        s.wedgeRoll += (targetHeel - s.wedgeRoll) * Math.min(1, dt * 3.5);
      }

      // 4-Point Wave Buoyancy Sampling on live 3D Gerstner surface!
      const sinY = Math.sin(s.yaw);
      const cosY = Math.cos(s.yaw);
      const halfL = s.length * 0.38;
      const halfB = s.beam * 0.45;

      const hBow = ocean.sampleWaveHeight(s.x + sinY * halfL, s.z + cosY * halfL);
      const hStern = ocean.sampleWaveHeight(s.x - sinY * halfL, s.z - cosY * halfL);
      const hPort = ocean.sampleWaveHeight(s.x - cosY * halfB, s.z + sinY * halfB);
      const hStbd = ocean.sampleWaveHeight(s.x + cosY * halfB, s.z - sinY * halfB);

      const avgH = (hBow + hStern + hPort + hStbd) * 0.25;
      const targetY =
        s.state === "cruising" && Math.abs(s.x) < hw + s.length * 0.55
          ? Math.min(avgH - 1.2, (bridgeRef?.deckUndersideTowerY || 44) - 24)
          : avgH - 1.4;

      const targetPitch = Math.atan2(hStern - hBow, halfL * 2) * 0.85;
      const targetRoll = Math.atan2(hStbd - hPort, halfB * 2) * 0.92 + s.wedgeRoll;

      const lerp = 1 - Math.exp(-dt * 4.5);
      s.y += (targetY - s.y) * lerp;
      s.pitch += (targetPitch - s.pitch) * lerp;
      s.roll += (targetRoll - s.roll) * lerp;

      s.mesh.position.set(s.x, s.y, s.z);
      s.mesh.rotation.order = "YXZ";
      s.mesh.rotation.y = s.yaw;
      s.mesh.rotation.x = s.pitch;
      s.mesh.rotation.z = s.roll;
    }

    // 2. Full 3D Rigid-Body Simulation of 14 Cascading Containers & Cargo Crates!
    let cameraShake = 0;
    if (activeImpact) {
      activeImpact.elapsedSinceHit += dt;
      activeImpact.shake = Math.max(0, activeImpact.shake - dt * 0.58);
      cameraShake = activeImpact.shake;

      for (let i = 0; i < cargoItems.length; i++) {
        const c = cargoItems[i];
        if (!c.active) continue;
        if (c.delay > 0) {
          c.delay -= dt;
          if (c.delay <= 0) c.mesh.visible = true;
          continue;
        }

        const baseDeckY = bridgeRef ? bridgeRef.getDeckY(c.z, "top") : activeImpact.deckY;
        const failSample = failureSystem ? failureSystem.sampleRoadAt(c.z, c.x, "top") : null;
        const deckGone = failSample?.inGap || false;
        const localDeckY = failSample ? failSample.y : baseDeckY;
        const localDeckRoll = failSample ? failSample.roll : 0;

        const onDeckSpanX = Math.abs(c.x) <= hw + 0.6 && !deckGone;
        c.onBridge = onDeckSpanX && !c.inWater && c.y >= localDeckY - 2.0;

        if (c.inWater) {
          // Floating/bobbing cargo container in the live 3D ocean waves!
          const wy = ocean.sampleWaveHeight(c.x, c.z);
          c.vy += ((wy - 0.35 - c.y) * 9.5 - c.vy * 2.8) * dt;
          c.vx *= Math.exp(-dt * 1.4);
          c.vz *= Math.exp(-dt * 1.4);
          c.x += c.vx * dt;
          c.y += c.vy * dt;
          c.z += c.vz * dt;
          c.pitch += (Math.sin(elapsed * 1.7 + i) * 0.14 - c.pitch) * Math.min(1, dt * 3);
          c.roll += (Math.cos(elapsed * 1.4 + i) * 0.18 - c.roll) * Math.min(1, dt * 3);
          c.mesh.position.set(c.x, c.y, c.z);
          c.mesh.rotation.set(c.pitch, c.yaw, c.roll);
          continue;
        }

        // Gravity & tilted deck gravity slide (if bridge cables snap or deck splits underneath!)
        c.vy -= 21.5 * dt;
        if (c.onBridge && Math.abs(localDeckRoll) > 0.08) {
          c.vx += -Math.sin(localDeckRoll) * 14.5 * dt;
          c.settled = false;
        }

        if (!c.settled) {
          c.x += c.vx * dt;
          c.y += c.vy * dt;
          c.z += c.vz * dt;
          c.pitch += c.vpitch * dt;
          c.yaw += c.vyaw * dt;
          c.roll += c.vroll * dt;
        }

        // Floor Collision with Bridge Top Deck Asphalt
        const restY = localDeckY + c.halfH;
        if (c.onBridge && c.y <= restY) {
          c.y = restY;
          if (Math.abs(c.vy) > 2.4) {
            // Heavy metallic slam bounce!
            c.vy = -c.vy * 0.24;
            c.vx *= 0.62;
            c.vz *= 0.62;
            c.vpitch *= 0.35;
            c.vyaw *= 0.48;
            c.vroll *= 0.35;
            activeImpact.shake = Math.max(activeImpact.shake, 0.22);
          } else {
            c.vy = 0;
            c.vx *= Math.exp(-dt * 5.8);
            c.vz *= Math.exp(-dt * 5.8);
            c.vpitch *= Math.exp(-dt * 9.0);
            c.vyaw *= Math.exp(-dt * 7.0);
            c.vroll *= Math.exp(-dt * 9.0);
            c.pitch *= Math.exp(-dt * 9.0);
            c.roll *= Math.exp(-dt * 9.0);
            if (Math.hypot(c.vx, c.vz) < 0.18 && Math.abs(localDeckRoll) < 0.08) {
              c.settled = true;
            }
          }

          // Guardrail rebound on the far side unless container arrived high/fast enough to vault over!
          const farLimit = hw - 1.6;
          if (Math.abs(c.x) > farLimit && Math.abs(c.vx) < 13.0) {
            c.x = Math.sign(c.x) * farLimit;
            c.vx *= -0.25;
          }
        }

        // Ocean Splash Collision for overboard containers!
        const wy = ocean.sampleWaveHeight(c.x, c.z);
        if (!c.onBridge && c.y <= wy + 0.5) {
          c.inWater = true;
          c.y = wy;
          c.vy *= 0.2;
          if (!c.splashed) {
            c.splashed = true;
            emitSplashBurst(c.x, wy, c.z);
          }
        }

        // Container-to-Container 2D/3D Separation so fallen containers jam & pile realistically without overlapping!
        if (c.onBridge) {
          for (let j = i + 1; j < cargoItems.length; j++) {
            const o = cargoItems[j];
            if (!o.active || o.delay > 0 || !o.onBridge || o.inWater) continue;
            if (Math.abs(c.y - o.y) > 2.4) continue;
            const dx = o.x - c.x;
            const dz = o.z - c.z;
            const dist = Math.hypot(dx, dz);
            const minDist = (c.radius + o.radius) * 0.56;
            if (dist > 0.001 && dist < minDist) {
              const push = (minDist - dist) * 0.5;
              const nx = dx / dist;
              const nz = dz / dist;
              c.x -= nx * push;
              c.z -= nz * push;
              o.x += nx * push;
              o.z += nz * push;
              c.vx -= nx * 1.4;
              c.vz -= nz * 1.4;
              o.vx += nx * 1.4;
              o.vz += nz * 1.4;
            }
          }
        }

        // Apply exact BridgeWindSway + Failure deformation when resting on the bridge deck!
        if (c.onBridge && windSway) {
          const placed = windSway.transformPoint(c.x, c.y, c.z);
          c.mesh.position.set(placed.x, placed.y, placed.z);
          c.mesh.rotation.order = "YXZ";
          c.mesh.rotation.y = c.yaw;
          c.mesh.rotation.x = c.pitch + (failSample ? -Math.atan(failSample.pitchSlope) : 0);
          c.mesh.rotation.z = placed.sway.roll + localDeckRoll + c.roll;
        } else {
          c.mesh.position.set(c.x, c.y, c.z);
          c.mesh.rotation.set(c.pitch, c.yaw, c.roll);
        }
      }

      // 3. Impact Smoke Plume
      const swayBase = windSway
        ? windSway.transformPoint(activeImpact.xEdge, activeImpact.deckY, activeImpact.z)
        : { x: activeImpact.xEdge, y: activeImpact.deckY, z: activeImpact.z };
      const windPush = windSway ? 10 + windSway.getState().intensity * 36 : 16;
      smokeMat.opacity = activeImpact.smokeAlpha * 0.6;
      const sArr = smokeGeo.attributes.position.array;
      for (let i = 0; i < smokeCount; i++) {
        const m = smokeMeta[i];
        const age = (m.phase + elapsed * m.speed) % 1.0;
        sArr[i * 3] = swayBase.x + Math.cos(m.ang + elapsed * 0.4) * m.rad * (0.4 + age) + age * windPush;
        sArr[i * 3 + 1] = swayBase.y - 2 + age * 48;
        sArr[i * 3 + 2] = swayBase.z + Math.sin(m.ang + elapsed * 0.3) * m.rad * (0.4 + age);
      }
      smokeGeo.attributes.position.needsUpdate = true;

      // 4. Metal Collision Sparks
      if (sparkMat.opacity > 0.01) {
        let alive = 0;
        const pArr = sparkGeo.attributes.position.array;
        for (let i = 0; i < sparkCount; i++) {
          const sp = sparkVel[i];
          if (sp.life > 0) {
            sp.life -= dt;
            sp.vy -= 18 * dt;
            pArr[i * 3] += sp.vx * dt;
            pArr[i * 3 + 1] += sp.vy * dt;
            pArr[i * 3 + 2] += sp.vz * dt;
            alive++;
          }
        }
        sparkGeo.attributes.position.needsUpdate = true;
        sparkMat.opacity = alive > 0 ? Math.min(1, alive / (sparkCount * 0.45)) : 0;
      }

      // 5. Overboard Container Ocean Splashes
      if (splashMat.opacity > 0.01) {
        let alive = 0;
        const wArr = splashGeo.attributes.position.array;
        for (let i = 0; i < splashCount; i++) {
          const sp = splashVel[i];
          if (sp.life > 0) {
            sp.life -= dt;
            sp.vy -= 22 * dt;
            wArr[i * 3] += sp.vx * dt;
            wArr[i * 3 + 1] += sp.vy * dt;
            wArr[i * 3 + 2] += sp.vz * dt;
            alive++;
          }
        }
        splashGeo.attributes.position.needsUpdate = true;
        splashMat.opacity = alive > 0 ? Math.min(0.85, alive / 18) : 0;
      }
    }

    const chargingShip = ships.find((s) => s.state === "charging");
    const impactAlert = activeImpact
      ? { type: "wedged", z: Math.round(activeImpact.z), sideSign: activeImpact.sideSign }
      : chargingShip
        ? { type: "incoming", z: Math.round(chargingShip.z), distM: Math.round(Math.abs(chargingShip.x) - chargingShip.length * 0.5) }
        : null;

    return { cameraShake, impactAlert };
  }

  function dispose() {
    root.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
    });
    Object.values(sharedMats).forEach((m) => m.dispose());
    hullMats.forEach((m) => m.dispose());
    hullTexs.forEach((t) => t.dispose());
    containerMats.forEach((m) => m.dispose());
    containerTexs.forEach((t) => t.dispose());
    wakeTex.dispose();
    smokeTex.dispose();
    sparkTex.dispose();
    splashTex.dispose();
    smokeMat.dispose();
    sparkMat.dispose();
    splashMat.dispose();
  }

  return {
    root,
    ships,
    cargoItems,
    setBridge,
    setOnSmashImpact,
    setAutoRogue,
    triggerShipSmash,
    clearWreck,
    getActiveRoadBlockers,
    getActiveImpact: () => activeImpact,
    update,
    dispose,
  };
}
