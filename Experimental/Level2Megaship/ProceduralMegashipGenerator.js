import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import {
  createSciFiBulkheadTexture,
  createSciFiFloorGrateTexture,
  createAirlockDoorTexture,
} from "./ProceduralSciFiTextures.js";

/*==========================================================================================================================================
  100% PROCEDURAL LEVEL 2 — COLLAPSING SCI-FI MEGASHIP GENERATOR (576m MULTI-ZONE MODULAR CAPITAL SHIP)
  12 Modular 48m Sections across 6 Iconic Architectural Zones (directly styled from the 8 attached sci-fi corridor/hangar/airlock refs):
    - Bays 0–1  : Sloped Armored Hangar / Maintenance Hub (angled trapezoidal walls, yellow hydraulic struts, overhead gantry)
    - Bays 2–3  : Gunmetal & Safety-Orange Octagonal Corridor (chamfered orange arches, lower coolant pipes, floor cables, steel grates)
    - Bays 4–5  : Panoramic Sloped-Glass Observation Deck (massive reinforced glass bays looking out at Earth/Space/Re-Entry + breach window!)
    - Bays 6–7  : Detaching & Swinging Modular Connector Spine (Bay 6 detaches & re-attaches; Bay 7 swings on structural tethers!)
    - Bays 8–9  : High-Contrast White/Black Restricted Engineering Corridor (clean white panels, hazard arches, checkered deck)
    - Bays 10–11: Forward Extraction Bay & Panoramic Nose Observation Hall
  Plus 5 Circular Star-Citizen-Style Proximity Airlock Blast Doors & Full Exterior Capital-Ship Armor Hull!
==========================================================================================================================================*/

export const MEGASHIP_CONFIG = {
  bayCount: 12,
  bayLength: 48,        // 12 * 48 = 576m total raceable interior spine!
  corridorWidth: 22,    // wide enough for chaotic multi-racer weaving + sliding cargo + camera flythrough
  corridorHeight: 13.5,
  hangarWidth: 42,
  hangarHeight: 20,
};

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

function cylGeo(rt, rb, h, seg, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const g = new THREE.CylinderGeometry(rt, rb, h, seg);
  if (rx || ry || rz) {
    g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)));
  }
  if (x || y || z) g.translate(x, y, z);
  return g;
}

// ── Build One Circular / Octagonal Proximity-Animated Sci-Fi Airlock Blast Door ──
function buildAirlockDoor({ z, doorIndex, width, height, mats }) {
  const group = new THREE.Group();
  group.position.set(0, 0, z);

  // Heavy recessed armored bulkhead surround frame with circular central aperture
  const frameParts = [];
  const halfW = width * 0.5;
  const openR = Math.min(height * 0.44, 5.6); // 11.2m clear circular raceway bore!
  const centerY = openR + 0.55;

  // Solid upper/side surround bulkhead panels framing the circular airlock ring
  frameParts.push(boxGeo(width + 3, 2.2, 2.6, 0, height - 0.6, 0));
  for (const s of [-1, 1]) {
    const sideW = Math.max(2.5, halfW - openR + 1.5);
    frameParts.push(boxGeo(sideW, height + 1, 2.6, s * (openR + sideW * 0.5), height * 0.5, 0));
  }

  // Heavy beveled circular pressure ring (16 armored rim segments around the portal!)
  const ringSegs = 16;
  for (let i = 0; i < ringSegs; i++) {
    const a = (i / ringSegs) * Math.PI * 2;
    const rx = Math.cos(a) * (openR + 0.65);
    const ry = centerY + Math.sin(a) * (openR + 0.65);
    frameParts.push(boxGeo(1.45, 2.6, 3.0, rx, ry, 0, 0, 0, a));
  }
  const frameMesh = new THREE.Mesh(safeMerge(frameParts), mats.darkMetal);
  frameMesh.castShadow = true;
  frameMesh.receiveShadow = true;
  group.add(frameMesh);

  // Rotating mechanical red/white lock collar ring (rotates when cycling open/closed!)
  const collarGeo = new THREE.TorusGeometry(openR + 0.25, 0.36, 8, 24);
  const collarMesh = new THREE.Mesh(collarGeo, mats.airlockTrim);
  collarMesh.position.set(0, centerY, 0);
  group.add(collarMesh);

  // Two Heavy Counter-Sliding Interlocking Armored Blast Leaves (Left -X, Right +X)
  const doorTex = createAirlockDoorTexture(`AIRLOCK 0${doorIndex + 1}`);
  const doorMat = new THREE.MeshStandardMaterial({
    map: doorTex,
    roughness: 0.42,
    metalness: 0.62,
  });

  const leafW = openR + 0.8;
  const leafH = openR * 2 + 1.2;
  const leftLeaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, leafH, 0.95), doorMat);
  leftLeaf.position.set(-leafW * 0.5, centerY, 0);
  const rightLeaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, leafH, 0.95), doorMat);
  rightLeaf.position.set(leafW * 0.5, centerY, 0);
  group.add(leftLeaf, rightLeaf);

  // Glowing Status LED Bars on BOTH faces of the airlock (switches Green = Open, Amber = Cycling, Red = Sealed!)
  const statusMat = new THREE.MeshStandardMaterial({
    color: "#ff4438",
    emissive: new THREE.Color("#ff2e22"),
    emissiveIntensity: 3.4,
    roughness: 0.2,
  });
  const ledParts = [];
  for (const sz of [-1.55, 1.55]) {
    ledParts.push(boxGeo(5.8, 0.42, 0.16, 0, centerY + openR + 1.15, sz));
    for (const sx of [-1, 1]) {
      ledParts.push(boxGeo(0.28, 3.8, 0.16, sx * (openR + 1.25), centerY, sz));
    }
  }
  const ledMesh = new THREE.Mesh(safeMerge(ledParts), statusMat);
  group.add(ledMesh);

  return {
    group,
    z,
    openR,
    leafW,
    leftLeaf,
    rightLeaf,
    collarMesh,
    statusMat,
    doorMat,
    doorTex,
    openAmount: 0, // 0 = sealed shut, 1 = fully open!
    targetOpen: 0,
    manualLock: false,
  };
}

// ── Build One 48m Modular Megaship Bay tailored to its Zone Style! ──
function buildMegashipBay({ bayIndex, zCenter, zone, mats }) {
  const L = MEGASHIP_CONFIG.bayLength;
  const isHangar = zone === "hangar" || zone === "escape";
  const isWindow = zone === "panoramic";
  const isLab = zone === "lab";
  const isConnector = zone === "connector";

  const W = isHangar ? MEGASHIP_CONFIG.hangarWidth : MEGASHIP_CONFIG.corridorWidth;
  const H = isHangar ? MEGASHIP_CONFIG.hangarHeight : MEGASHIP_CONFIG.corridorHeight;
  const halfW = W * 0.5;

  const group = new THREE.Group();
  group.position.set(0, 0, zCenter);

  const hullDark = [];
  const wallPrimary = [];
  const orangeParts = [];
  const yellowParts = [];
  const pipeParts = [];
  const lightWhite = [];
  const lightAmber = [];
  const exteriorParts = [];

  // 1. Heavy Armored Deck Floor & Sub-Floor Structural Keel
  const floorGeo = new THREE.BoxGeometry(W, 1.4, L);
  floorGeo.translate(0, -0.7, 0);
  const floorMesh = new THREE.Mesh(floorGeo, isLab ? mats.floorLab : mats.floorGrate);
  floorMesh.receiveShadow = true;
  group.add(floorMesh);

  // Exterior Armored Belly Hull beneath floor
  exteriorParts.push(boxGeo(W + 6, 3.2, L - 0.6, 0, -2.9, 0));

  // 2. Zone-Specific Interior Architecture!
  if (isHangar) {
    // ── ZONE 1 & 6: SLOPED ARMORED HANGAR / MAINTENANCE HUB (Ref image 4) ──
    const wallSlope = 0.34;
    for (const s of [-1, 1]) {
      // Giant sloped armored trapezoid hangar bulkheads
      wallPrimary.push(boxGeo(1.8, H * 1.12, L, s * (halfW - 1.2), H * 0.52, 0, 0, 0, s * wallSlope));
      // Heavy yellow-accented diagonal hydraulic support struts every 12m
      for (let z = -L * 0.38; z <= L * 0.38; z += 12) {
        hullDark.push(boxGeo(1.3, H * 1.08, 1.8, s * (halfW - 2.4), H * 0.5, z, 0, 0, s * wallSlope));
        yellowParts.push(boxGeo(0.55, 11.5, 0.55, s * (halfW - 6.2), 5.2, z, 0, 0, -s * 0.42));
        yellowParts.push(boxGeo(3.2, 0.85, 11.5, s * (halfW - 3.6), 1.0, z));
        // Overhead yellow ceiling trim
        yellowParts.push(boxGeo(2.8, 0.7, 11.5, s * (halfW - 5.2), H - 1.6, z));
      }
      // Side armored catwalk balcony rails
      hullDark.push(boxGeo(3.2, 0.45, L, s * (halfW - 4.2), 6.2, 0));
    }
    // Overhead Steel Hangar Gantry Truss & Ceiling Bay
    hullDark.push(boxGeo(W - 4, 1.6, L, 0, H + 0.4, 0));
    for (let z = -L * 0.36; z <= L * 0.36; z += 12) {
      hullDark.push(boxGeo(W - 8, 1.4, 1.5, 0, H - 1.4, z));
      lightWhite.push(boxGeo(10.0, 0.32, 0.9, 0, H - 2.25, z));
    }
    // Forward Nose Panoramic Glass Dome at Bay 11 (finish bay!)
    if (bayIndex === 11) {
      const noseGlass = new THREE.Mesh(new THREE.PlaneGeometry(W - 8, H - 4), mats.windowGlass);
      noseGlass.position.set(0, H * 0.5, L * 0.5 - 0.5);
      noseGlass.rotation.y = Math.PI;
      group.add(noseGlass);
    }
  } else if (isWindow) {
    // ── ZONE 3: PANORAMIC SLOPED-GLASS OBSERVATION PROMENADE (Ref image 6!) ──
    const winSlope = 0.28;
    // Solid metallic ceiling with recessed longitudinal light troughs
    hullDark.push(boxGeo(W + 2, 1.5, L, 0, H + 0.5, 0));
    for (let z = -L * 0.38; z <= L * 0.38; z += 12) {
      hullDark.push(boxGeo(W - 1, 1.1, 1.4, 0, H - 0.8, z));
      lightWhite.push(boxGeo(8.5, 0.25, 0.7, 0, H - 1.45, z));
    }
    // Low knee-wall bumper rails + heavy sloped diagonal window mullions framing giant clear panoramic windows!
    const breachableGlasses = [];
    for (const s of [-1, 1]) {
      wallPrimary.push(boxGeo(1.5, 2.4, L, s * (halfW - 0.5), 1.2, 0));
      orangeParts.push(boxGeo(0.55, 0.35, L, s * (halfW - 1.25), 2.45, 0));
      // Angled window mullions every 12m -> 4 huge panoramic windows per side per bay!
      for (let z = -L * 0.5; z <= L * 0.5 + 0.1; z += 12) {
        hullDark.push(boxGeo(1.6, H - 1.4, 1.65, s * (halfW - 1.6), H * 0.56, z, 0, 0, s * winSlope));
      }
      // 4 Individual Sloped Glass Window Panes (one on Bay 4 +X is breachable during Space Decompression!)
      for (let wIdx = 0; wIdx < 4; wIdx++) {
        const wz = -L * 0.5 + 6 + wIdx * 12;
        const pane = new THREE.Mesh(new THREE.BoxGeometry(0.18, H - 3.6, 10.2), mats.windowGlass);
        pane.position.set(s * (halfW - 1.55), H * 0.56, wz);
        pane.rotation.z = s * winSlope;
        group.add(pane);
        if (bayIndex === 4 && s === 1 && (wIdx === 1 || wIdx === 2)) {
          breachableGlasses.push(pane);
        }
      }
    }
    group.userData.breachableGlasses = breachableGlasses;
  } else if (isLab) {
    // ── ZONE 5: HIGH-CONTRAST WHITE & BLACK RESTRICTED ENGINEERING CORRIDOR (Ref image 3 & 5!) ──
    for (const s of [-1, 1]) {
      wallPrimary.push(boxGeo(1.4, H - 2.4, L, s * (halfW - 0.5), H * 0.5, 0));
      // Lower beveled equipment consoles along both walls
      wallPrimary.push(boxGeo(2.8, 2.1, L - 1, s * (halfW - 1.9), 1.05, 0, 0, 0, -s * 0.25));
      // Upper chamfered white bulkhead crown
      wallPrimary.push(boxGeo(3.2, 2.4, L, s * (halfW - 1.8), H - 1.5, 0, 0, 0, s * 0.42));
      // Vertical black caution-striped structural portal ribs every 8m
      for (let z = -L * 0.42; z <= L * 0.42; z += 8) {
        hullDark.push(boxGeo(1.8, H, 1.1, s * (halfW - 1.4), H * 0.5, z));
        yellowParts.push(boxGeo(0.25, 4.5, 1.15, s * (halfW - 2.35), 4.2, z));
      }
    }
    // Bright white recessed ceiling light panels
    hullDark.push(boxGeo(W + 2, 1.4, L, 0, H + 0.5, 0));
    for (let z = -L * 0.38; z <= L * 0.38; z += 8) {
      hullDark.push(boxGeo(W - 2, 1.0, 1.1, 0, H - 0.6, z));
      lightWhite.push(boxGeo(3.2, 0.22, 5.2, -4.0, H - 0.3, z));
      lightWhite.push(boxGeo(3.2, 0.22, 5.2, 4.0, H - 0.3, z));
    }
  } else {
    // ── ZONE 2 & 4: OCTAGONAL GUNMETAL & SAFETY-ORANGE INDUSTRIAL CORRIDOR (Ref images 1, 2 & 5!) ──
    const accentList = isConnector ? orangeParts : orangeParts;
    for (const s of [-1, 1]) {
      // Main dark armored outer shell wall
      wallPrimary.push(boxGeo(1.4, H - 2.0, L, s * (halfW - 0.4), H * 0.5, 0));
      // Heavy Octagonal Chamfered Lower & Upper Bulkheads
      hullDark.push(boxGeo(3.6, 2.8, L, s * (halfW - 1.8), 1.4, 0, 0, 0, -s * 0.52));
      hullDark.push(boxGeo(3.8, 3.2, L, s * (halfW - 1.9), H - 1.6, 0, 0, 0, s * 0.58));

      // Glowing Safety-Orange Lower Coolant Conduits running along both floor flanks (Ref image 2!)
      pipeParts.push(cylGeo(0.55, 0.55, L, 10, s * (halfW - 2.8), 1.05, 0, Math.PI / 2, 0, 0));
      lightAmber.push(boxGeo(0.18, 0.22, L - 2, s * (halfW - 2.4), 0.45, 0));

      // Iconic Octagonal Structural Steel Ribs + Bold Orange Angled Ceiling Arch Beams every 8m (Ref image 1!)
      for (let z = -L * 0.42; z <= L * 0.42; z += 8) {
        hullDark.push(boxGeo(1.8, H - 3.6, 1.4, s * (halfW - 1.6), H * 0.5, z));
        accentList.push(boxGeo(4.8, 1.35, 1.45, s * (halfW - 3.5), H - 2.4, z, 0, 0, s * 0.56));
        // Heavy orange grab handles mounted on the chamfered rib flanks
        accentList.push(boxGeo(0.28, 1.8, 0.28, s * (halfW - 2.8), 4.6, z));
      }
    }
    // Exposed Overhead Industrial Pipe Bundles & Linear LED Strip Fixtures
    hullDark.push(boxGeo(W + 2, 1.5, L, 0, H + 0.6, 0));
    for (const px of [-3.2, -1.4, 1.4, 3.2]) {
      pipeParts.push(cylGeo(0.36, 0.36, L, 8, px, H - 0.7, 0, Math.PI / 2, 0, 0));
    }
    for (let z = -L * 0.42; z <= L * 0.42; z += 8) {
      accentList.push(boxGeo(W - 8.5, 1.15, 1.3, 0, H - 1.45, z));
      lightWhite.push(boxGeo(4.6, 0.26, 0.55, 0, H - 2.1, z));
    }
    // Thick Snaking Black Floor Power Cables along edge of grate (Ref image 1!)
    for (const sx of [-1, 1]) {
      hullDark.push(cylGeo(0.22, 0.22, L, 6, sx * (halfW - 4.4), 0.22, 0, Math.PI / 2, 0, 0));
    }
  }

  // Exterior Capital-Ship Armored Dorsal Ribs & Hull Plating (visible when flying outside in Space / Re-Entry!)
  exteriorParts.push(boxGeo(W + 7.5, 2.6, L - 0.8, 0, H + 2.4, 0));
  for (const s of [-1, 1]) {
    if (!isWindow) {
      exteriorParts.push(boxGeo(2.8, H + 4, L - 0.8, s * (halfW + 2.4), H * 0.5, 0));
    }
    // External hull armor ribs every 16m
    for (let z = -L * 0.35; z <= L * 0.35; z += 16) {
      exteriorParts.push(boxGeo(3.6, H + 7.5, 2.8, s * (halfW + 3.6), H * 0.5, z));
    }
  }

  // Merge & Add Bay Sub-Meshes
  const addMerged = (list, mat, cast = true) => {
    if (!list.length) return null;
    const m = new THREE.Mesh(safeMerge(list), mat);
    m.castShadow = cast;
    m.receiveShadow = true;
    group.add(m);
    return m;
  };

  addMerged(hullDark, mats.darkMetal);
  addMerged(wallPrimary, isLab ? mats.wallLab : mats.wallIndustrial);
  addMerged(orangeParts, mats.orangeArmor);
  addMerged(yellowParts, mats.yellowStrut);
  addMerged(pipeParts, mats.orangePipe);
  addMerged(exteriorParts, mats.exteriorHull);
  const whiteLightMesh = addMerged(lightWhite, mats.ledWhite, false);
  const amberLightMesh = addMerged(lightAmber, mats.ledAmber, false);

  // Add a real dynamic PointLight inside each 48m bay for moody Unreal-Engine-like specular reflections on metal & grates!
  const bayLight = new THREE.PointLight(
    isLab ? 0xeaf4ff : isConnector ? 0xffb366 : 0xdce8ff,
    isLab ? 75 : 68,
    56,
    1.35
  );
  bayLight.position.set(0, H - 3.2, 0);
  group.add(bayLight);

  return {
    index: bayIndex,
    zone,
    zCenter,
    width: W,
    height: H,
    group,
    bayLight,
    whiteLightMesh,
    amberLightMesh,
    breachableGlasses: group.userData.breachableGlasses || [],
    // Dynamic chaos runtime offsets
    detachOffset: new THREE.Vector3(),
    swingAngle: 0,
    baseLightIntensity: isLab ? 75 : 68,
  };
}

export function generateCollapsingMegaship() {
  const root = new THREE.Group();
  root.name = "Level2_CollapsingSciFiMegaship";

  // ── 100% Procedural Sci-Fi PBR Material Suite ──
  const indTex = createSciFiBulkheadTexture({
    baseHex: "#313740",
    panelHex: "#444c57",
    accentHex: "#dc6b1c",
    label: "SEC 02",
    hazard: true,
    seed: 101,
  });
  const labTex = createSciFiBulkheadTexture({
    baseHex: "#c9d2dc",
    panelHex: "#dde5ee",
    accentHex: "#20252c",
    label: "AUTH ONLY",
    hazard: true,
    seed: 202,
  });
  const grateTex = createSciFiFloorGrateTexture({ style: "industrial" });
  const labFloorTex = createSciFiFloorGrateTexture({ style: "lab" });

  const mats = {
    wallIndustrial: new THREE.MeshStandardMaterial({
      map: indTex.map,
      bumpMap: indTex.bumpMap,
      bumpScale: 0.14,
      roughness: 0.48,
      metalness: 0.58,
    }),
    wallLab: new THREE.MeshStandardMaterial({
      map: labTex.map,
      bumpMap: labTex.bumpMap,
      bumpScale: 0.1,
      roughness: 0.36,
      metalness: 0.32,
    }),
    floorGrate: new THREE.MeshStandardMaterial({
      map: grateTex.map,
      bumpMap: grateTex.bumpMap,
      bumpScale: 0.18,
      roughness: 0.42,
      metalness: 0.68,
    }),
    floorLab: new THREE.MeshStandardMaterial({
      map: labFloorTex.map,
      bumpMap: labFloorTex.bumpMap,
      bumpScale: 0.1,
      roughness: 0.28,
      metalness: 0.45,
    }),
    darkMetal: new THREE.MeshStandardMaterial({ color: "#232830", roughness: 0.46, metalness: 0.74 }),
    exteriorHull: new THREE.MeshStandardMaterial({ color: "#2d343e", roughness: 0.62, metalness: 0.58 }),
    orangeArmor: new THREE.MeshStandardMaterial({ color: "#d96518", roughness: 0.44, metalness: 0.42 }),
    orangePipe: new THREE.MeshStandardMaterial({ color: "#e35b14", roughness: 0.34, metalness: 0.55 }),
    yellowStrut: new THREE.MeshStandardMaterial({ color: "#dfa020", roughness: 0.46, metalness: 0.44 }),
    airlockTrim: new THREE.MeshStandardMaterial({ color: "#b8362a", roughness: 0.4, metalness: 0.52 }),
    windowGlass: new THREE.MeshPhysicalMaterial({
      color: "#a8d4f0",
      roughness: 0.08,
      metalness: 0.1,
      transmission: 0.0,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
    }),
    ledWhite: new THREE.MeshStandardMaterial({
      color: "#f4f9ff",
      emissive: new THREE.Color("#cce8ff"),
      emissiveIntensity: 3.2,
      roughness: 0.2,
    }),
    ledAmber: new THREE.MeshStandardMaterial({
      color: "#ffcf8a",
      emissive: new THREE.Color("#ff8c24"),
      emissiveIntensity: 2.8,
      roughness: 0.2,
    }),
    engineGlow: new THREE.MeshStandardMaterial({
      color: "#80e8ff",
      emissive: new THREE.Color("#22c8ff"),
      emissiveIntensity: 4.5,
      roughness: 0.15,
    }),
  };

  // ── 12 Modular 48m Sections (576m Total Length, z = -288 .. +288) ──
  const zoneMap = [
    "hangar",     // Bay 0
    "hangar",     // Bay 1
    "industrial", // Bay 2
    "industrial", // Bay 3
    "panoramic",  // Bay 4 (contains Space Decompression Breachable Windows!)
    "panoramic",  // Bay 5
    "connector",  // Bay 6 (PHYSICALLY DETACHES & RE-ATTACHES!)
    "connector",  // Bay 7 (SWINGS LIKE A GIANT PENDULUM!)
    "lab",        // Bay 8
    "lab",        // Bay 9
    "escape",     // Bay 10
    "escape",     // Bay 11 (Forward Panoramic Extraction Bay)
  ];

  const totalLen = MEGASHIP_CONFIG.bayCount * MEGASHIP_CONFIG.bayLength;
  const halfLen = totalLen * 0.5;
  const bays = [];

  for (let i = 0; i < MEGASHIP_CONFIG.bayCount; i++) {
    const zCenter = -halfLen + (i + 0.5) * MEGASHIP_CONFIG.bayLength;
    const bay = buildMegashipBay({
      bayIndex: i,
      zCenter,
      zone: zoneMap[i],
      mats,
    });
    root.add(bay.group);
    bays.push(bay);
  }

  // ── 5 Proximity-Animated Circular Sci-Fi Airlock Blast Doors between Zones! ──
  const airlockSpecs = [
    { z: -192, w: MEGASHIP_CONFIG.corridorWidth, h: MEGASHIP_CONFIG.corridorHeight },
    { z: -96, w: MEGASHIP_CONFIG.corridorWidth, h: MEGASHIP_CONFIG.corridorHeight },
    { z: 0, w: MEGASHIP_CONFIG.corridorWidth, h: MEGASHIP_CONFIG.corridorHeight },
    { z: 96, w: MEGASHIP_CONFIG.corridorWidth, h: MEGASHIP_CONFIG.corridorHeight },
    { z: 192, w: MEGASHIP_CONFIG.corridorWidth, h: MEGASHIP_CONFIG.corridorHeight },
  ];
  const airlocks = airlockSpecs.map((sp, idx) => {
    const door = buildAirlockDoor({ z: sp.z, doorIndex: idx, width: sp.w, height: sp.h, mats });
    root.add(door.group);
    return door;
  });

  // ── Aft Capital-Ship Main Ion Thruster Nacelles (Visible from Exterior Camera!) ──
  const engineParts = [];
  const engineGlowParts = [];
  for (const sx of [-18, 0, 18]) {
    engineParts.push(cylGeo(6.8, 8.2, 26, 14, sx, 8, -halfLen - 14, Math.PI / 2, 0, 0));
    engineGlowParts.push(cylGeo(5.8, 5.8, 2.2, 14, sx, 8, -halfLen - 26.8, Math.PI / 2, 0, 0));
  }
  const engMesh = new THREE.Mesh(safeMerge(engineParts), mats.darkMetal);
  const engGlowMesh = new THREE.Mesh(safeMerge(engineGlowParts), mats.engineGlow);
  root.add(engMesh, engGlowMesh);

  let triangles = 0;
  root.traverse((o) => {
    if (o.isMesh && o.geometry) {
      const g = o.geometry;
      triangles += g.index ? g.index.count / 3 : (g.attributes.position?.count || 0) / 3;
    }
  });

  function dispose() {
    root.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
    });
    Object.values(mats).forEach((m) => m.dispose());
    indTex.map.dispose();
    indTex.bumpMap.dispose();
    labTex.map.dispose();
    labTex.bumpMap.dispose();
    grateTex.map.dispose();
    grateTex.bumpMap.dispose();
    labFloorTex.map.dispose();
    labFloorTex.bumpMap.dispose();
    airlocks.forEach((a) => {
      a.statusMat.dispose();
      a.doorMat.dispose();
      a.doorTex.dispose();
    });
  }

  return {
    root,
    bays,
    airlocks,
    mats,
    totalLength: totalLen,
    halfLen,
    stats: {
      lengthMeters: totalLen,
      bayCount: bays.length,
      airlockCount: airlocks.length,
      triangles: Math.round(triangles),
    },
    dispose,
  };
}
