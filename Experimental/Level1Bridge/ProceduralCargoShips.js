import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/*==========================================================================================================================================
  100% PROCEDURAL WAVE-RIDING CARGO SHIPS & BRIDGE-SMASH BLOCKING MECHANIC
  - Giant Panamax container ships (~150m–175m) riding real 3D Gerstner ocean waves via 4-point hull buoyancy (bow/stern/port/starboard)
  - Rogue Storm Impact Mechanic: a container ship loses helm, rides a surging wave into the bridge edge, wedges its bow into the girder,
    erupts sparks + smoke plumes, and spills 40ft shipping containers across the Top Deck highway — physically blocking traffic & players!
  - Works seamlessly with ProceduralTraffic (AI brakes/swerves around spilled containers; Player must weave past or take Bottom Deck bypass)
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

function createCorrugatedContainerTexture(baseHex) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext("2d");
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 128);
  // Vertical corrugated steel ribs
  for (let x = 0; x < 256; x += 8) {
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.fillRect(x, 6, 3, 116);
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.fillRect(x + 3, 6, 2, 116);
  }
  // Top & bottom steel frame rails + subtle white shipping stencil
  ctx.fillStyle = "rgba(0,0,0,0.28)";
  ctx.fillRect(0, 0, 256, 7);
  ctx.fillRect(0, 121, 256, 7);
  ctx.fillStyle = "rgba(255,255,255,0.68)";
  ctx.fillRect(18, 22, 54, 10);
  ctx.fillRect(18, 36, 30, 5);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSmokeSparkTexture(isSpark) {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  if (isSpark) {
    g.addColorStop(0, "rgba(255,250,210,1)");
    g.addColorStop(0.35, "rgba(255,158,44,0.92)");
    g.addColorStop(1, "rgba(255,60,10,0)");
  } else {
    g.addColorStop(0, "rgba(42,44,50,0.86)");
    g.addColorStop(0.55, "rgba(58,62,70,0.42)");
    g.addColorStop(1, "rgba(70,74,82,0)");
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ── Build One Detailed 155m Container Cargo Ship (Local +Z = Bow, Y = 0 = Waterline!) ──
function buildCargoShipMesh({ length = 158, beam = 25, hullColor = "#1f2b38", seed = 1, containerMats, sharedMats }) {
  const rng = mulberry32(seed);
  const ship = new THREE.Group();

  const lowerParts = [];
  const upperParts = [];
  const deckParts = [];
  const superParts = [];
  const darkParts = [];

  const halfL = length * 0.5;
  const hullH = 14.5; // total vertical hull depth (-4.5 below WL to +10.0 above WL)

  // 1. Main Midbody Hull (lower red anti-fouling below waterline + dark steel upper freeboard)
  const midLen = length * 0.64;
  lowerParts.push(boxGeo(beam, 6.2, midLen, 0, -2.0, -4));
  upperParts.push(boxGeo(beam, 9.2, midLen, 0, 5.6, -4));

  // Flared Tapered Bow Sections (+Z) + Bulbous Bow
  const bowStart = midLen * 0.5 - 4;
  const bowLen = halfL - bowStart;
  const bowSteps = 5;
  for (let i = 0; i < bowSteps; i++) {
    const t0 = i / bowSteps;
    const t1 = (i + 1) / bowSteps;
    const tm = (t0 + t1) * 0.5;
    const segD = bowLen / bowSteps + 0.8;
    const z = bowStart + tm * bowLen;
    const wLow = beam * Math.max(0.14, 1 - Math.pow(tm, 1.35));
    const wHigh = beam * Math.max(0.22, 1 - Math.pow(tm, 1.8));
    lowerParts.push(boxGeo(wLow, 6.0, segD, 0, -2.0, z));
    upperParts.push(boxGeo(wHigh, 9.4 + tm * 2.2, segD, 0, 5.6 + tm * 1.1, z));
  }
  // Bulbous bow nose
  const bulb = new THREE.SphereGeometry(3.2, 10, 8);
  bulb.scale(0.85, 0.9, 2.2);
  bulb.translate(0, -2.6, halfL + 1.4);
  lowerParts.push(bulb);

  // Transom Stern (-Z)
  const sternStart = -midLen * 0.5 - 4;
  const sternLen = Math.abs(-halfL - sternStart);
  for (let i = 0; i < 3; i++) {
    const tm = (i + 0.5) / 3;
    const z = sternStart - tm * sternLen;
    const w = beam * (1 - tm * 0.24);
    lowerParts.push(boxGeo(w * 0.92, 5.8, sternLen / 3 + 0.8, 0, -1.8, z));
    upperParts.push(boxGeo(w, 9.2, sternLen / 3 + 0.8, 0, 5.6, z));
  }

  // Main Weather Deck + Raised Forecastle Bow Deck + Hatch Coamings
  deckParts.push(boxGeo(beam - 0.8, 0.6, midLen + sternLen, 0, 10.3, -10));
  deckParts.push(boxGeo(beam * 0.72, 1.2, bowLen * 0.72, 0, 11.4, bowStart + bowLen * 0.36));
  // Perimeter safety coaming walls
  for (const s of [-1, 1]) {
    upperParts.push(boxGeo(0.65, 1.4, midLen, s * (beam * 0.5 - 0.35), 10.9, -4));
  }

  // 2. Towering White Bridge Superstructure & Wheelhouse Wings (aft-midship)
  const supZ = -halfL * 0.42;
  superParts.push(boxGeo(beam * 0.76, 15.5, 18.0, 0, 18.0, supZ));
  // Wide navigation bridge wings overlooking port & starboard
  superParts.push(boxGeo(beam + 5.4, 3.2, 5.2, 0, 26.8, supZ + 4.8));
  // Wheelhouse panoramic dark tinted glass strip
  darkParts.push(boxGeo(beam + 5.5, 1.45, 5.4, 0, 27.1, supZ + 4.9));
  // Radar Mast & Communication Domes on Roof
  superParts.push(boxGeo(1.0, 9.5, 1.0, 0, 32.8, supZ + 3.5));
  superParts.push(boxGeo(7.5, 0.5, 0.6, 0, 35.0, supZ + 3.5));
  // Twin Industrial Funnel Exhaust Stack behind wheelhouse
  upperParts.push(boxGeo(4.8, 10.5, 6.8, 0, 28.0, supZ - 5.4));
  darkParts.push(boxGeo(3.6, 2.2, 5.2, 0, 33.8, supZ - 5.4));

  // 3. Multi-Bay Intermodal 40-Foot Shipping Container Stacks (grouped by color material!)
  const contBuckets = containerMats.map(() => []);
  const bayZs = [];
  for (let z = supZ + 18; z < bowStart - 6; z += 13.6) bayZs.push(z);
  for (let z = supZ - 17; z > -halfL + 10; z -= 13.6) bayZs.push(z);

  const cW = 2.55;
  const cH = 2.65;
  const cL = 12.2;
  const cols = Math.max(4, Math.floor((beam - 3.6) / (cW + 0.25)));

  for (const bz of bayZs) {
    for (let col = 0; col < cols; col++) {
      const cx = (col - (cols - 1) * 0.5) * (cW + 0.25);
      const maxTiers = bz > bowStart - 22 ? 3 : 4;
      const tiers = 2 + Math.floor(rng() * (maxTiers - 1));
      for (let tier = 0; tier < tiers; tier++) {
        const cy = 10.7 + (tier + 0.5) * (cH + 0.06);
        const bucketIdx = Math.floor(rng() * contBuckets.length);
        contBuckets[bucketIdx].push(boxGeo(cW, cH, cL, cx, cy, bz));
      }
    }
  }

  // Forward Deck Crane Gantry Post
  superParts.push(boxGeo(1.4, 16.0, 1.4, 0, 18.2, bowStart - 10));
  superParts.push(boxGeo(0.9, 0.9, 18.0, 0, 26.2, bowStart - 1, -0.35, 0, 0));

  const hullMat = new THREE.MeshStandardMaterial({
    color: hullColor,
    roughness: 0.68,
    metalness: 0.35,
  });

  const lowerMesh = new THREE.Mesh(safeMerge(lowerParts), sharedMats.hullRed);
  const upperMesh = new THREE.Mesh(safeMerge(upperParts), hullMat);
  const deckMesh = new THREE.Mesh(safeMerge(deckParts), sharedMats.deckSteel);
  const superMesh = new THREE.Mesh(safeMerge(superParts), sharedMats.superWhite);
  const darkMesh = new THREE.Mesh(safeMerge(darkParts), sharedMats.darkSteel);

  [lowerMesh, upperMesh, deckMesh, superMesh, darkMesh].forEach((m) => {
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

  // Glowing Port (Red) & Starboard (Green) Navigation Lights + Bright Masthead Floodlights
  const portLight = new THREE.Mesh(new THREE.SphereGeometry(0.65, 8, 6), sharedMats.portRed);
  portLight.position.set(-(beam * 0.5 + 2.5), 27.2, supZ + 5.2);
  ship.add(portLight);

  const stbdLight = new THREE.Mesh(new THREE.SphereGeometry(0.65, 8, 6), sharedMats.stbdGreen);
  stbdLight.position.set(beam * 0.5 + 2.5, 27.2, supZ + 5.2);
  ship.add(stbdLight);

  const bowLamp = new THREE.Mesh(new THREE.SphereGeometry(0.7, 8, 6), sharedMats.mastWhite);
  bowLamp.position.set(0, 37.6, supZ + 3.5);
  ship.add(bowLamp);

  // White frothy bow & stern wake ribbon mesh floating at ship waterline
  const wakeGeo = new THREE.PlaneGeometry(beam * 1.45, length * 1.35);
  wakeGeo.rotateX(-Math.PI / 2);
  wakeGeo.translate(0, 0.35, -length * 0.24);
  const wakeMesh = new THREE.Mesh(wakeGeo, sharedMats.wakeFoam);
  ship.add(wakeMesh);

  return { ship, length, beam, hullMat };
}

function createWakeTexture() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext("2d");
  // V-shaped frothy ship wake trail
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, "rgba(240,248,255,0.68)");
  g.addColorStop(0.28, "rgba(232,244,252,0.42)");
  g.addColorStop(1, "rgba(220,238,248,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(64, 6);
  ctx.lineTo(122, 248);
  ctx.lineTo(92, 254);
  ctx.lineTo(64, 72);
  ctx.lineTo(36, 254);
  ctx.lineTo(6, 248);
  ctx.closePath();
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createProceduralCargoShips({ halfMain = 224, deckWidth = 38 } = {}) {
  const root = new THREE.Group();
  root.name = "ProceduralCargoShips";

  const wakeTex = createWakeTexture();
  const smokeTex = createSmokeSparkTexture(false);
  const sparkTex = createSmokeSparkTexture(true);

  const sharedMats = {
    hullRed: new THREE.MeshStandardMaterial({ color: "#7f231c", roughness: 0.78, metalness: 0.22 }),
    deckSteel: new THREE.MeshStandardMaterial({ color: "#434c54", roughness: 0.85, metalness: 0.35 }),
    superWhite: new THREE.MeshStandardMaterial({ color: "#e6e9ed", roughness: 0.58, metalness: 0.14 }),
    darkSteel: new THREE.MeshStandardMaterial({ color: "#192028", roughness: 0.35, metalness: 0.72 }),
    portRed: new THREE.MeshStandardMaterial({ color: "#ff3b30", emissive: "#ff261b", emissiveIntensity: 3.4 }),
    stbdGreen: new THREE.MeshStandardMaterial({ color: "#34d399", emissive: "#10b981", emissiveIntensity: 3.4 }),
    mastWhite: new THREE.MeshStandardMaterial({ color: "#fff7e0", emissive: "#ffdf9e", emissiveIntensity: 3.2 }),
    wakeFoam: new THREE.MeshBasicMaterial({
      map: wakeTex,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    }),
  };

  const containerColors = ["#c43427", "#1e5d9e", "#0d8594", "#d9731e", "#2b7a4b", "#b88a28"];
  const containerTexs = containerColors.map((hex) => createCorrugatedContainerTexture(hex));
  const containerMats = containerTexs.map(
    (tex) =>
      new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.68,
        metalness: 0.34,
      })
  );

  // Build 3 giant Panamax Container Ships navigating the channel perpendicular to the bridge (along X axis)!
  const shipConfigs = [
    { id: "vessel-alpha", zLane: -52, xStart: -460, dir: 1, speed: 12.5, length: 164, beam: 25.5, hull: "#1c2a3a", seed: 11 },
    { id: "vessel-beta", zLane: 78, xStart: 420, dir: -1, speed: 11.0, length: 152, beam: 24.0, hull: "#28333d", seed: 22 },
    { id: "vessel-gamma", zLane: -138, xStart: 180, dir: 1, speed: 10.2, length: 146, beam: 23.0, hull: "#1d322c", seed: 33 },
  ];

  const ships = [];
  const hullMats = [];
  for (const cfg of shipConfigs) {
    const built = buildCargoShipMesh({
      length: cfg.length,
      beam: cfg.beam,
      hullColor: cfg.hull,
      seed: cfg.seed,
      containerMats,
      sharedMats,
    });
    hullMats.push(built.hullMat);
    root.add(built.ship);

    ships.push({
      ...cfg,
      mesh: built.ship,
      x: cfg.xStart,
      z: cfg.zLane,
      y: 0,
      yaw: cfg.dir > 0 ? Math.PI / 2 : -Math.PI / 2,
      pitch: 0,
      roll: 0,
      state: "cruising", // "cruising" | "charging" | "wedged"
      targetImpactZ: cfg.zLane,
      impactTime: 0,
      wedgeX: 0,
      wedgeRoll: 0,
    });
  }

  // ── Spilled 40-Foot Shipping Containers (Launched onto the Bridge Top Deck upon Ship Smash!) ──
  const spilledContainers = [];
  const containerGeo = new THREE.BoxGeometry(2.65, 2.75, 12.2);
  for (let i = 0; i < 5; i++) {
    const mesh = new THREE.Mesh(containerGeo, containerMats[i % containerMats.length]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.visible = false;
    root.add(mesh);
    spilledContainers.push({
      mesh,
      active: false,
      settled: false,
      x: 0,
      y: 0,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      yaw: 0,
      vyaw: 0,
      roll: 0,
      vroll: 0,
      targetX: 0,
      targetZ: 0,
    });
  }

  // ── Impact Sparks & Thick Rising Collision Smoke Plume ──
  const smokeCount = 90;
  const smokePos = new Float32Array(smokeCount * 3);
  const smokeMeta = Array.from({ length: smokeCount }, (_, i) => ({
    phase: (i / smokeCount) % 1,
    speed: 0.18 + (i % 7) * 0.035,
    rad: 3 + (i % 9) * 1.4,
    ang: i * 1.7,
  }));
  const smokeGeo = new THREE.BufferGeometry();
  smokeGeo.setAttribute("position", new THREE.BufferAttribute(smokePos, 3));
  const smokeMat = new THREE.PointsMaterial({
    map: smokeTex,
    size: 26,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const smokePoints = new THREE.Points(smokeGeo, smokeMat);
  smokePoints.frustumCulled = false;
  root.add(smokePoints);

  const sparkCount = 110;
  const sparkPos = new Float32Array(sparkCount * 3);
  const sparkVel = Array.from({ length: sparkCount }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
  const sparkMat = new THREE.PointsMaterial({
    map: sparkTex,
    size: 5.2,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
  sparkPoints.frustumCulled = false;
  root.add(sparkPoints);

  let bridgeRef = null;
  let activeImpact = null; // { ship, z, sideSign, xEdge, deckY, shake, smokeAlpha }
  let autoRogueEnabled = true;
  let autoRogueCooldown = 22;

  function setBridge(bridge) {
    bridgeRef = bridge;
  }

  function setAutoRogue(on) {
    autoRogueEnabled = Boolean(on);
  }

  // Trigger a dramatic Rogue Cargo Ship Smash at a chosen or random point along the Main Span!
  function triggerShipSmash(preferredZ = null) {
    if (!bridgeRef) return null;
    clearWreck();

    const s = ships[0]; // Use the 164m flagship container vessel
    const hm = (bridgeRef.params.mainSpan || halfMain * 2) * 0.5;
    // Choose a dramatic main-span impact point well clear of the concrete tower piers
    const zHit =
      preferredZ !== null
        ? Math.max(-(hm - 45), Math.min(hm - 45, preferredZ))
        : (Math.random() - 0.5) * (hm * 1.35);

    const sideSign = Math.random() < 0.5 ? -1 : 1; // approaches from -X or +X side
    s.dir = -sideSign; // drives directly toward x = 0!
    s.targetImpactZ = zHit;
    s.z = zHit;
    s.x = sideSign * (s.length * 0.5 + 155); // ~155m out, racing in fast!
    s.yaw = s.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
    s.state = "charging";
    s.speed = 26.0; // surging fast on storm waves toward the bridge!
    return { shipId: s.id, targetZ: Math.round(zHit), approachSide: sideSign };
  }

  function launchSpilledContainers(impactZ, sideSign) {
    if (!bridgeRef) return;
    const hw = bridgeRef.params.deckWidth * 0.5;
    const deckY = bridgeRef.getDeckY(impactZ, "top");
    const inward = -sideSign; // shoots across the bridge roadway from the struck side!

    // Place 5 spilled 40ft containers blocking 2–3 lanes on Top Deck while leaving a daring weave gap!
    const spreadOffsets = [
      { zOff: -12, laneFrac: 0.72, yaw: 0.42 },
      { zOff: -3, laneFrac: 0.34, yaw: -0.68 },
      { zOff: 6, laneFrac: 0.65, yaw: 1.18 },
      { zOff: 15, laneFrac: 0.25, yaw: -0.35 },
      { zOff: 2, laneFrac: -0.22, yaw: 0.85 }, // one tumbled across the median into oncoming side!
    ];

    spilledContainers.forEach((sc, idx) => {
      const cfg = spreadOffsets[idx];
      sc.active = true;
      sc.settled = false;
      sc.x = sideSign * (hw + 2.5);
      sc.y = deckY + 6.5 + idx * 1.4;
      sc.z = impactZ + cfg.zOff * 0.5;
      sc.targetX = sideSign * hw * cfg.laneFrac;
      sc.targetZ = impactZ + cfg.zOff;
      sc.vx = (sc.targetX - sc.x) * 1.15;
      sc.vy = 5.5 + (idx % 3) * 2.2;
      sc.vz = (sc.targetZ - sc.z) * 1.1;
      sc.yaw = cfg.yaw;
      sc.vyaw = (idx % 2 === 0 ? 1 : -1) * 1.6;
      sc.roll = 0.35 * inward;
      sc.vroll = inward * 2.4;
      sc.mesh.visible = true;
    });

    // Erupt fiery metal-crunch sparks from the steel truss collision zone!
    for (let i = 0; i < sparkCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 8 + Math.random() * 26;
      sparkPos[i * 3] = sideSign * hw;
      sparkPos[i * 3 + 1] = deckY - 1.5 + Math.random() * 4;
      sparkPos[i * 3 + 2] = impactZ + (Math.random() - 0.5) * 14;
      sparkVel[i] = {
        vx: inward * (6 + Math.random() * 18) + Math.cos(a) * spd * 0.4,
        vy: 5 + Math.random() * 16,
        vz: Math.sin(a) * spd * 0.7,
        life: 0.75 + Math.random() * 1.15,
      };
    }
    sparkGeo.attributes.position.needsUpdate = true;
    sparkMat.opacity = 1.0;
  }

  function clearWreck() {
    activeImpact = null;
    smokeMat.opacity = 0;
    sparkMat.opacity = 0;
    spilledContainers.forEach((sc) => {
      sc.active = false;
      sc.settled = false;
      sc.mesh.visible = false;
    });
    ships.forEach((s, idx) => {
      const cfg = shipConfigs[idx];
      s.state = "cruising";
      s.dir = cfg.dir;
      s.speed = cfg.speed;
      s.x = cfg.xStart;
      s.z = cfg.zLane;
      s.yaw = cfg.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      s.wedgeRoll = 0;
    });
  }

  // Expose active roadway blocker boxes so AI Traffic & Player GT Racer physically dodge/brake for spilled containers!
  function getActiveRoadBlockers() {
    if (!activeImpact) return [];
    const blockers = [];
    for (const sc of spilledContainers) {
      if (!sc.active) continue;
      // Bounding radius on asphalt (40ft container turned diagonally spans ~4-6m X, ~6-8m Z)
      const halfSpanX = 2.4 + Math.abs(Math.sin(sc.yaw)) * 4.4;
      const halfSpanZ = 2.4 + Math.abs(Math.cos(sc.yaw)) * 4.4;
      blockers.push({
        deck: "top",
        x: sc.x,
        z: sc.z,
        minX: sc.x - halfSpanX,
        maxX: sc.x + halfSpanX,
        zStart: sc.z - halfSpanZ,
        zEnd: sc.z + halfSpanZ,
      });
    }
    return blockers;
  }

  function update(dt, elapsed, ocean, windSway) {
    if (!root.visible || !ocean) return { cameraShake: 0, impactAlert: null };

    const hw = (bridgeRef?.params.deckWidth || deckWidth) * 0.5;
    const hm = (bridgeRef?.params.mainSpan || halfMain * 2) * 0.5;

    // Optional automatic random storm ship drift when ocean is Violent/Hurricane and surge is high!
    if (autoRogueEnabled && !activeImpact && ocean.uniforms.uIntensity.value > 0.78 && ocean.uniforms.uWaterLevel.value > 22) {
      autoRogueCooldown -= dt;
      if (autoRogueCooldown <= 0) {
        triggerShipSmash();
        autoRogueCooldown = 48;
      }
    }

    // 1. Update All Cargo Ships with Real 4-Point Buoyancy on the 3D Gerstner Ocean Waves!
    for (const s of ships) {
      if (s.state === "cruising") {
        s.x += s.dir * s.speed * dt;
        // Loop smoothly across the 1,600m strait channel
        if (s.x > 820) s.x = -820;
        if (s.x < -820) s.x = 820;
        // Stay safely clear of concrete towers while cruising normally
        if (Math.abs(s.z) > hm - 32) s.z = Math.sign(s.z) * (hm - 45);
      } else if (s.state === "charging") {
        s.x += s.dir * s.speed * dt;
        // Impact check: bow nose strikes the outer edge of the bridge deck/truss!
        const bowX = s.x + s.dir * (s.length * 0.5);
        const sideSign = -s.dir; // side of bridge being struck (+1 or -1)
        const strikeBoundary = sideSign * (hw + 1.5);
        const struck = s.dir > 0 ? bowX >= strikeBoundary : bowX <= strikeBoundary;

        if (struck) {
          s.state = "wedged";
          s.wedgeX = strikeBoundary - s.dir * (s.length * 0.44); // bow crushes ~9m deep into bridge edge!
          s.x = s.wedgeX;
          s.wedgeRoll = sideSign * 0.14; // ship lists heavily on impact!
          const deckY = bridgeRef ? bridgeRef.getDeckY(s.z, "top") : 54;
          activeImpact = {
            ship: s,
            z: s.z,
            sideSign,
            xEdge: sideSign * hw,
            deckY,
            shake: 1.0,
            smokeAlpha: 0.82,
          };
          launchSpilledContainers(s.z, sideSign);
        }
      } else if (s.state === "wedged") {
        // Wedged hull grinds & heaves heavily against the shattered bridge edge in the storm swells
        s.x = s.wedgeX + Math.sin(elapsed * 2.1) * 0.45;
      }

      // 4-Point Wave Buoyancy Sampling (Bow, Stern, Port, Starboard) on the exact 3D Gerstner surface!
      const sinY = Math.sin(s.yaw);
      const cosY = Math.cos(s.yaw);
      const halfL = s.length * 0.38;
      const halfB = s.beam * 0.45;

      const hBow = ocean.sampleWaveHeight(s.x + sinY * halfL, s.z + cosY * halfL);
      const hStern = ocean.sampleWaveHeight(s.x - sinY * halfL, s.z - cosY * halfL);
      const hPort = ocean.sampleWaveHeight(s.x - cosY * halfB, s.z + sinY * halfB);
      const hStbd = ocean.sampleWaveHeight(s.x + cosY * halfB, s.z - sinY * halfB);

      const avgH = (hBow + hStern + hPort + hStbd) * 0.25;
      // Keep cruising ships comfortably below the underside truss when water is low, OR riding dramatic crests when surged!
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

    // 2. Simulate Spilled 40-Foot Shipping Containers Tumbling & Settling onto the Swaying Top Deck!
    let cameraShake = 0;
    if (activeImpact) {
      activeImpact.shake = Math.max(0, activeImpact.shake - dt * 0.65);
      cameraShake = activeImpact.shake;

      for (const sc of spilledContainers) {
        if (!sc.active) continue;
        const deckY = bridgeRef ? bridgeRef.getDeckY(sc.z, "top") : activeImpact.deckY;
        const restY = deckY + 1.38;

        if (!sc.settled) {
          sc.vy -= 22.0 * dt;
          sc.x += sc.vx * dt;
          sc.y += sc.vy * dt;
          sc.z += sc.vz * dt;
          sc.yaw += sc.vyaw * dt;
          sc.roll += sc.vroll * dt;

          // Keep spilled containers inside outer bridge guardrails
          sc.x = Math.max(-(hw - 2.6), Math.min(hw - 2.6, sc.x));

          if (sc.y <= restY) {
            sc.y = restY;
            if (Math.abs(sc.vy) > 2.2) {
              sc.vy = -sc.vy * 0.28;
              sc.vx *= 0.55;
              sc.vz *= 0.55;
              sc.vyaw *= 0.45;
              sc.vroll *= 0.35;
            } else {
              sc.vy = 0;
              sc.vx *= Math.exp(-dt * 7.5);
              sc.vz *= Math.exp(-dt * 7.5);
              sc.roll *= Math.exp(-dt * 9.0);
              if (Math.hypot(sc.vx, sc.vz) < 0.25) sc.settled = true;
            }
          }
        }

        // Transform settled/bouncing container with exact BridgeWindSway so it rides the swaying asphalt!
        if (windSway) {
          const placed = windSway.transformPoint(sc.x, sc.y, sc.z);
          sc.mesh.position.set(placed.x, placed.y, placed.z);
          sc.mesh.rotation.order = "YXZ";
          sc.mesh.rotation.y = sc.yaw;
          sc.mesh.rotation.z = placed.sway.roll + sc.roll;
        } else {
          sc.mesh.position.set(sc.x, sc.y, sc.z);
          sc.mesh.rotation.set(0, sc.yaw, sc.roll);
        }
      }

      // 3. Update Impact Collision Smoke Plume (drifts downwind!)
      const swayBase = windSway
        ? windSway.transformPoint(activeImpact.xEdge, activeImpact.deckY, activeImpact.z)
        : { x: activeImpact.xEdge, y: activeImpact.deckY, z: activeImpact.z };
      const windPush = windSway ? 10 + windSway.getState().intensity * 36 : 16;
      smokeMat.opacity = activeImpact.smokeAlpha * 0.58;
      const sArr = smokeGeo.attributes.position.array;
      for (let i = 0; i < smokeCount; i++) {
        const m = smokeMeta[i];
        const age = (m.phase + elapsed * m.speed) % 1.0;
        sArr[i * 3] = swayBase.x + Math.cos(m.ang + elapsed * 0.4) * m.rad * (0.4 + age) + age * windPush;
        sArr[i * 3 + 1] = swayBase.y - 2 + age * 46;
        sArr[i * 3 + 2] = swayBase.z + Math.sin(m.ang + elapsed * 0.3) * m.rad * (0.4 + age);
      }
      smokeGeo.attributes.position.needsUpdate = true;

      // 4. Update Impact Metal Sparks Burst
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
    containerMats.forEach((m) => m.dispose());
    containerTexs.forEach((t) => t.dispose());
    wakeTex.dispose();
    smokeTex.dispose();
    sparkTex.dispose();
    smokeMat.dispose();
    sparkMat.dispose();
  }

  return {
    root,
    ships,
    setBridge,
    setAutoRogue,
    triggerShipSmash,
    clearWreck,
    getActiveRoadBlockers,
    getActiveImpact: () => activeImpact,
    update,
    dispose,
  };
}
