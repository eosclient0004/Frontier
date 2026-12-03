import * as THREE from "three";
import {
  createAirlockDoorTexture,
  createSciFiBulkheadSet,
  createSciFiFloorSet,
  createSectorSignTexture,
} from "./ProceduralSciFiTextures.js";
import { STATION_NODES, STATION_SEGMENTS } from "./StationGraphLayout.js";

/*==========================================================================================================================================
  LEVEL 2 — MASSIVE MULTI-SECTOR BRANCHING SPACE STATION & MEGASHIP GENERATOR (~1,440m × 290m)
  Constructs every sector, T-junction plaza, parallel wing, Colossal Rotating Engine Bay, Hangar Shipyard, Panoramic Glass Decks,
  Detaching/Swinging Bridge, White Lab Wing, 10 Circular Proximity Airlocks, Overhead Conduits, Signage & Capital Station Exterior!
==========================================================================================================================================*/

function buildCircularAirlock({ width, height, doorCode, mats }) {
  const g = new THREE.Group();
  const openR = Math.min(width * 0.36, height * 0.42, 6.4);

  // Heavy surrounding armored bulkhead frame
  const sideW = Math.max(1.8, (width - openR * 2) * 0.52);
  const topH = Math.max(1.8, height - openR * 1.95);

  for (const s of [-1, 1]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(sideW, height, 2.2), mats.darkFrame);
    wall.position.set(s * (openR + sideW * 0.5), height * 0.5, 0);
    g.add(wall);
  }
  const header = new THREE.Mesh(new THREE.BoxGeometry(width, topH, 2.2), mats.darkFrame);
  header.position.set(0, height - topH * 0.5, 0);
  g.add(header);

  // Iconic Star-Citizen-style Circular Beveled Titanium Airlock Portal Ring + Rotating Red Lock Collar!
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(openR + 0.55, 0.72, 12, 32), mats.trimMetal);
  outerRing.position.set(0, openR + 0.25, 0);
  g.add(outerRing);

  const collarMesh = new THREE.Mesh(new THREE.TorusGeometry(openR + 0.08, 0.28, 10, 28), mats.accentRed);
  collarMesh.position.set(0, openR + 0.25, 0.65);
  g.add(collarMesh);

  // Twin counter-sliding armored blast door leaves
  const leafTex = createAirlockDoorTexture(doorCode);
  const leafMat = new THREE.MeshStandardMaterial({
    map: leafTex,
    roughness: 0.46,
    metalness: 0.68,
  });
  const leafW = openR * 1.08;
  const leafH = openR * 2.04;
  const leftLeaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, leafH, 0.9), leafMat);
  leftLeaf.position.set(-leafW * 0.5, openR + 0.25, 0);
  const rightLeaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, leafH, 0.9), leafMat);
  rightLeaf.position.set(leafW * 0.5, openR + 0.25, 0);
  g.add(leftLeaf, rightLeaf);

  // Status LED Bar (Red Sealed / Amber Cycling / Green Open)
  const statusMat = new THREE.MeshStandardMaterial({
    color: "#ff3b30",
    emissive: "#ff3b30",
    emissiveIntensity: 4.5,
    roughness: 0.2,
  });
  for (const s of [-1, 1]) {
    const led = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.42, 0.42), statusMat);
    led.position.set(0, Math.min(height - 0.9, openR * 2.1 + 0.9), s * 1.18);
    g.add(led);
  }

  return {
    group: g,
    openR,
    leafW,
    leftLeaf,
    rightLeaf,
    collarMesh,
    statusMat,
    openAmount: 0,
    targetOpen: 0,
  };
}

function buildSectorCorridor(seg, fromNode, toNode, mats, refs) {
  const dx = toNode.x - fromNode.x;
  const dz = toNode.z - fromNode.z;
  const len = Math.hypot(dx, dz);
  const midX = (fromNode.x + toNode.x) * 0.5;
  const midZ = (fromNode.z + toNode.z) * 0.5;
  const yaw = Math.atan2(dx, dz);

  // Trim corridor ends cleanly so T-junction plazas remain open & unobstructed!
  const trimStart = fromNode.zone === "junction" || fromNode.zone === "nexus" ? fromNode.w * 0.45 : 0;
  const trimEnd = toNode.zone === "junction" || toNode.zone === "nexus" ? toNode.w * 0.45 : 0;
  const netLen = Math.max(12, len - trimStart - trimEnd);
  const shiftAlong = (trimStart - trimEnd) * 0.5;

  const group = new THREE.Group();
  group.position.set(
    midX + Math.sin(yaw) * shiftAlong,
    0,
    midZ + Math.cos(yaw) * shiftAlong
  );
  group.rotation.y = yaw;

  const w = seg.width;
  const h = seg.height;
  const hw = w * 0.5;
  const isLab = seg.zone === "lab";
  const isEngine = seg.zone === "engine";
  const isPanoramic = seg.zone === "panoramic";
  const isHangar = seg.zone === "hangar";
  const isEscape = seg.zone === "escape";

  const floorMat = isLab ? mats.floorLab : isEngine ? mats.floorEngine : mats.floorInd;
  const wallMat = isLab ? mats.wallLab : isEngine ? mats.wallEngine : mats.wallInd;
  const lightMat = isLab ? mats.lightWhite : isEngine ? mats.lightCyan : mats.lightAmber;

  // ── 1. Heavy Armored Deck Floor + Recessed Side Curbs ──
  const floor = new THREE.Mesh(new THREE.BoxGeometry(w + 2.4, 1.4, netLen), floorMat);
  floor.position.set(0, -0.7, 0);
  floor.receiveShadow = true;
  group.add(floor);

  for (const s of [-1, 1]) {
    const curb = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.85, netLen), mats.darkFrame);
    curb.position.set(s * (hw - 0.55), 0.42, 0);
    group.add(curb);
  }

  // ── 2. Ceiling Deck + Overhead Linear LED Light Strips + Pressurized Pipe Conduits ──
  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(w + 2.4, 1.6, netLen), mats.darkFrame);
  ceiling.position.set(0, h + 0.8, 0);
  group.add(ceiling);

  // Twin glowing overhead linear LED light rails
  for (const s of [-1, 1]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.28, netLen * 0.94), lightMat);
    rail.position.set(s * (hw * 0.48), h - 0.18, 0);
    group.add(rail);
  }

  // Heavy industrial overhead cooling pipes & cable bundles
  if (!isLab) {
    for (const px of [-hw * 0.25, 0, hw * 0.25]) {
      const pipe = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.36, netLen, 8),
        px === 0 ? mats.accentOrange : mats.trimMetal
      );
      pipe.rotation.x = Math.PI / 2;
      pipe.position.set(px, h - 0.72, 0);
      group.add(pipe);
    }
  }

  // ── 3. Side Walls OR Sloped Floor-to-Ceiling Panoramic Observation Windows! ──
  for (const side of [-1, 1]) {
    const isWindowWall =
      (isPanoramic &&
        (seg.windowSide === "both" ||
          (seg.windowSide === "left" && side === -1) ||
          (seg.windowSide === "right" && side === 1))) ||
      seg.zone === "connector";

    if (isWindowWall) {
      // Low armored sill + upper header + giant sloped multi-pane observation glass looking out to Earth/Atmosphere!
      const sill = new THREE.Mesh(new THREE.BoxGeometry(1.3, 2.2, netLen), wallMat);
      sill.position.set(side * (hw + 0.3), 1.1, 0);
      group.add(sill);

      const header = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.1, netLen), mats.darkFrame);
      header.position.set(side * (hw + 0.3), h - 1.05, 0);
      group.add(header);

      const paneCount = Math.max(3, Math.round(netLen / 24));
      const paneLen = netLen / paneCount;
      for (let p = 0; p < paneCount; p++) {
        const pz = -netLen * 0.5 + (p + 0.5) * paneLen;
        const glass = new THREE.Mesh(new THREE.BoxGeometry(0.24, h - 4.2, paneLen - 1.4), mats.glass);
        glass.position.set(side * (hw + 0.45), h * 0.5, pz);
        group.add(glass);

        if (seg.breachable && side === 1 && p >= 1 && p <= paneCount - 2) {
          refs.breachableGlasses.push(glass);
        }
      }
    } else {
      // Solid heavy textured sci-fi bulkhead wall with chamfered upper & lower beveled armor ribs
      const wall = new THREE.Mesh(new THREE.BoxGeometry(1.5, h, netLen), wallMat);
      wall.position.set(side * (hw + 0.75), h * 0.5, 0);
      wall.receiveShadow = true;
      group.add(wall);

      // Angled octagonal chamfer trim along upper wall-to-ceiling seam (signature sci-fi corridor silhouette!)
      const chamfer = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, netLen), mats.trimMetal);
      chamfer.rotation.z = Math.PI * 0.25;
      chamfer.position.set(side * (hw - 0.4), h - 0.8, 0);
      group.add(chamfer);
    }
  }

  // ── 4. Periodic Heavy Structural Rib Arches Every ~22m ──
  const ribCount = Math.max(2, Math.floor(netLen / 22));
  for (let r = 0; r <= ribCount; r++) {
    const rz = -netLen * 0.5 + (r / ribCount) * netLen;
    for (const s of [-1, 1]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(1.45, h, 1.85), mats.ribSteel);
      col.position.set(s * (hw - 0.15), h * 0.5, rz);
      group.add(col);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(w + 1.2, 1.5, 1.9), mats.ribSteel);
    beam.position.set(0, h - 0.35, rz);
    group.add(beam);
  }

  // ── 5. Zone-Specific Monumental Details! ──
  if (isHangar) {
    // Cathedral-scale Overhead Shipyard Gantry Cranes + Illuminated Deck Landing Pads!
    for (const gz of [-netLen * 0.28, netLen * 0.18]) {
      const craneBeam = new THREE.Mesh(new THREE.BoxGeometry(w - 4, 2.4, 3.2), mats.accentOrange);
      craneBeam.position.set(0, h - 4.5, gz);
      group.add(craneBeam);
      const trolley = new THREE.Mesh(new THREE.BoxGeometry(6.5, 2.8, 5.2), mats.darkFrame);
      trolley.position.set(-12, h - 6.8, gz);
      group.add(trolley);
    }
    // Glowing Shipyard Pad Outline on Hangar Floor
    const padBorder = new THREE.Mesh(new THREE.BoxGeometry(34, 0.16, 48), mats.lightAmber);
    padBorder.position.set(0, 0.05, -24);
    group.add(padBorder);
    const padInner = new THREE.Mesh(new THREE.BoxGeometry(31.5, 0.22, 45.5), mats.darkFrame);
    padInner.position.set(0, 0.06, -24);
    group.add(padInner);
  }

  if (isEngine) {
    // COLOSSAL FUSION ENGINE & WARP-CORE BAY: Towering Rotating Glowing Cyan Plasma Reactor Columns + Cooling Fins!
    const coreCount = Math.max(1, Math.floor(netLen / 75));
    for (let k = 0; k < coreCount; k++) {
      const cz = -netLen * 0.32 + (k / Math.max(1, coreCount - 1)) * (netLen * 0.64);
      const coreGroup = new THREE.Group();
      coreGroup.position.set(0, h * 0.52, coreCount === 1 ? 0 : cz);

      // Central incandescent cyan fusion plasma column (elevated overhead/center so racers blast RIGHT UNDER & AROUND it!)
      const corePillar = new THREE.Mesh(
        new THREE.CylinderGeometry(3.8, 3.8, h * 0.85, 20),
        mats.plasmaCore
      );
      corePillar.position.set(0, 3.8, 0);
      coreGroup.add(corePillar);

      // 3 Huge Counter-Rotating Armored Magnetic Containment Gyro Rings!
      const ringA = new THREE.Mesh(new THREE.TorusGeometry(9.2, 1.05, 12, 32), mats.trimMetal);
      ringA.rotation.x = Math.PI * 0.5;
      ringA.position.set(0, 5.5, 0);
      coreGroup.add(ringA);

      const ringB = new THREE.Mesh(new THREE.TorusGeometry(11.4, 0.85, 12, 32), mats.accentOrange);
      ringB.rotation.x = Math.PI * 0.42;
      ringB.position.set(0, 1.5, 0);
      coreGroup.add(ringB);

      const ringC = new THREE.Mesh(new THREE.TorusGeometry(7.8, 0.65, 10, 28), mats.lightCyan);
      ringC.rotation.x = Math.PI * 0.5;
      ringC.position.set(0, 9.5, 0);
      coreGroup.add(ringC);

      group.add(coreGroup);
      refs.reactorRings.push(ringA, ringB, ringC);

      // Elevated steel engineer catwalk flanks
      for (const s of [-1, 1]) {
        const catwalk = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.55, netLen * 0.86), mats.ribSteel);
        catwalk.position.set(s * (hw - 3.0), 11.5, 0);
        group.add(catwalk);
      }
    }
  }

  if (isLab) {
    // Glowing Cyan Cryo/Bio Containment Pods lined up along the White Lab walls!
    const podCount = Math.max(2, Math.floor(netLen / 34));
    for (let k = 0; k < podCount; k++) {
      const pz = -netLen * 0.4 + (k / Math.max(1, podCount - 1)) * (netLen * 0.8);
      for (const s of [-1, 1]) {
        const pod = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 5.8, 12), mats.glassCyan);
        pod.position.set(s * (hw - 1.5), 3.4, pz);
        group.add(pod);
      }
    }
  }

  if (isEscape) {
    // Giant open atmospheric launch bay nose with dramatic runway threshold lights!
    for (let k = -4; k <= 4; k++) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.25, 0.8), mats.lightCyan);
      strip.position.set(k * 5.2, 0.12, netLen * 0.44);
      group.add(strip);
    }
  }

  // ── 6. Point Lighting inside Every Sector (Balanced so Interior Metallic Bulkheads Shine!) ──
  const lightColor = isLab ? 0xe0f4ff : isEngine ? 0x38d8ff : isPanoramic ? 0xffe4c4 : 0xffb36b;
  const bayLight = new THREE.PointLight(lightColor, isEngine ? 190 : isHangar ? 220 : 125, Math.max(90, len * 0.85), 1.35);
  bayLight.position.set(0, h - 2.2, 0);
  group.add(bayLight);
  refs.sectorLights.push({ light: bayLight, baseIntensity: bayLight.intensity, zone: seg.zone });

  // ── 7. Proximity-Activated Circular Airlock Blast Door! ──
  if (seg.airlockAt !== null && seg.airlockAt !== undefined) {
    const az = -netLen * 0.5 + seg.airlockAt * netLen;
    const doorCode = `AIRLOCK ${String(refs.airlocks.length + 1).padStart(2, "0")}`;
    const door = buildCircularAirlock({ width: w, height: h, doorCode, mats });
    door.group.position.set(0, 0, az);
    group.add(door.group);

    // Record exact ship-local world coordinates of the airlock for proximity triggering!
    const localPos = new THREE.Vector3(0, 0, az);
    localPos.applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
    localPos.add(group.position);
    refs.airlocks.push({ ...door, localPos, code: doorCode });
  }

  // Expose dynamic Detach & Swing transfer bridge groups!
  if (seg.dynamicRole === "detach") refs.detachBridge = { group, basePos: group.position.clone() };
  if (seg.dynamicRole === "swing") refs.swingBridge = { group, basePos: group.position.clone() };

  return group;
}

function buildJunctionPlaza(node, mats, refs) {
  const g = new THREE.Group();
  g.position.set(node.x, 0, node.z);

  const w = node.w;
  const h = node.h;
  const isNexus = node.zone === "nexus";

  // Wide square junction floor & armored roof
  const floor = new THREE.Mesh(new THREE.BoxGeometry(w, 1.4, w), isNexus ? mats.floorEngine : mats.floorInd);
  floor.position.set(0, -0.7, 0);
  floor.receiveShadow = true;
  g.add(floor);

  const roof = new THREE.Mesh(new THREE.BoxGeometry(w, 1.8, w), mats.darkFrame);
  roof.position.set(0, h + 0.9, 0);
  g.add(roof);

  // 4 Monumental Corner Structural Support Pillars (keeps all 4 directional T-Junction passages wide open!)
  const corner = w * 0.44;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(4.4, h, 4.4), mats.ribSteel);
      col.position.set(sx * corner, h * 0.5, sz * corner);
      g.add(col);

      // Emergency amber/cyan corner light strips
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, h * 0.72, 0.45),
        isNexus ? mats.lightCyan : mats.lightAmber
      );
      strip.position.set(sx * (corner - 2.3), h * 0.5, sz * (corner - 2.3));
      g.add(strip);
    }
  }

  // Overhead Glowing Sector Wayfinding Gantry Sign (huge space-station atmosphere!)
  const signTex = createSectorSignTexture(
    node.label.split("·")[0].trim(),
    isNexus ? "← CARGO   ↑ OBSERVATION   → ENGINE BAY" : "MULTI-SECTOR INTERCHANGE · CAUTION",
    isNexus ? "#38bdf8" : "#f59e0b"
  );
  const signMat = new THREE.MeshBasicMaterial({ map: signTex, side: THREE.DoubleSide });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(18, 5.2), signMat);
  sign.position.set(0, h - 4.2, 0);
  g.add(sign);

  // Command Nexus gets a dramatic central suspended holo-ring & rotating beacon!
  if (isNexus) {
    const holoRing = new THREE.Mesh(new THREE.TorusGeometry(11, 0.45, 10, 32), mats.lightCyan);
    holoRing.rotation.x = Math.PI * 0.5;
    holoRing.position.set(0, h - 5.2, 0);
    g.add(holoRing);
    refs.reactorRings.push(holoRing);
  }

  const light = new THREE.PointLight(isNexus ? 0x56ccf2 : 0xffb86c, isNexus ? 240 : 155, 110, 1.3);
  light.position.set(0, h - 3.0, 0);
  g.add(light);
  refs.sectorLights.push({ light, baseIntensity: light.intensity, zone: node.zone });

  return g;
}

function buildCapitalStationExterior(mats) {
  // Monumental Multi-Wing Space Station Outer Armor Shell visible from Exterior Camera & Panoramic Gaps!
  const ext = new THREE.Group();
  ext.name = "CapitalStationExteriorHull";

  // Heavy Dorsal Spine Armor & Communications Mast Superstructure
  const dorsalKeel = new THREE.Mesh(new THREE.BoxGeometry(46, 12, 760), mats.hullArmor);
  dorsalKeel.position.set(0, 34, -220);
  ext.add(dorsalKeel);

  const bellyKeel = new THREE.Mesh(new THREE.BoxGeometry(58, 10, 780), mats.hullArmor);
  bellyKeel.position.set(0, -10, -220);
  ext.add(bellyKeel);

  // Towering Command Bridge & Sensor Spire rising above Central Nexus!
  const bridgeTower = new THREE.Mesh(new THREE.BoxGeometry(36, 52, 64), mats.hullArmor);
  bridgeTower.position.set(0, 56, -60);
  ext.add(bridgeTower);

  const bridgeWindows = new THREE.Mesh(new THREE.BoxGeometry(37.5, 4.5, 42), mats.lightCyan);
  bridgeWindows.position.set(0, 72, -48);
  ext.add(bridgeWindows);

  // Tall Antenna & Comm Dish Masts
  for (const ax of [-14, 0, 14]) {
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 2.2, 65, 8), mats.trimMetal);
    mast.position.set(ax, 106, -68);
    ext.add(mast);
  }

  // Port Cargo Outrigger Hull Pod & Starboard Colossal Engine Nacelle Armor
  const portHull = new THREE.Mesh(new THREE.BoxGeometry(46, 26, 420), mats.hullArmor);
  portHull.position.set(-115, 22, -250);
  ext.add(portHull);

  const stbdHull = new THREE.Mesh(new THREE.BoxGeometry(72, 42, 430), mats.hullArmor);
  stbdHull.position.set(115, 36, -250);
  ext.add(stbdHull);

  // Structural Cross-Wing Truss Girders connecting Port, Central & Starboard Wings externally!
  for (const gz of [-440, -240, -60, 75, 510]) {
    const span = Math.abs(gz) < 10 ? 280 : gz > 300 ? 185 : 270;
    const truss = new THREE.Mesh(new THREE.BoxGeometry(span, 9, 18), mats.ribSteel);
    truss.position.set(0, -8, gz);
    ext.add(truss);
  }

  // 4 MASSIVE AFT ION & FUSION THRUSTER BELLS (glowing plasma blue at the stern z = -645m!)
  const thrusterPositions = [
    [-115, 14, -460, 14],
    [115, 18, -465, 20],
    [-22, 14, -638, 16],
    [22, 14, -638, 16],
  ];
  for (const [tx, ty, tz, rad] of thrusterPositions) {
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.72, rad, 34, 18), mats.trimMetal);
    nozzle.rotation.x = Math.PI * 0.5;
    nozzle.position.set(tx, ty, tz);
    ext.add(nozzle);

    const glow = new THREE.Mesh(new THREE.CircleGeometry(rad * 0.85, 18), mats.plasmaCore);
    glow.rotation.y = Math.PI;
    glow.position.set(tx, ty, tz - 17.5);
    ext.add(glow);
  }

  // Huge External Solar / Thermal Radiator Arrays jutting out from the Forward Lab Wing!
  for (const s of [-1, 1]) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(88, 2.2, 130), mats.solarPanel);
    fin.position.set(s * 142, 14, 510);
    ext.add(fin);
  }

  return ext;
}

export function generateCollapsingMegaship() {
  const root = new THREE.Group();
  root.name = "CollapsingSpaceStationRoot";

  // ── Shared High-Detail PBR Materials ──
  const wallIndTex = createSciFiBulkheadSet({ style: "industrial", repeatX: 3, repeatY: 1 });
  const wallEngineTex = createSciFiBulkheadSet({ style: "engine", baseHex: "#202733", panelHex: "#2d3848", accentHex: "#0ea5e9", repeatX: 3, repeatY: 1 });
  const wallLabTex = createSciFiBulkheadSet({ style: "lab", baseHex: "#dde4ed", panelHex: "#f1f5f9", trimHex: "#94a3b8", repeatX: 3, repeatY: 1 });

  const floorIndTex = createSciFiFloorSet({ style: "industrial", repeatX: 2, repeatY: 8 });
  const floorEngTex = createSciFiFloorSet({ style: "engine", repeatX: 2, repeatY: 8 });
  const floorLabTex = createSciFiFloorSet({ style: "lab", repeatX: 2, repeatY: 8 });

  const mats = {
    wallInd: new THREE.MeshStandardMaterial({ map: wallIndTex.map, bumpMap: wallIndTex.bumpMap, bumpScale: 0.35, roughness: 0.56, metalness: 0.58 }),
    wallEngine: new THREE.MeshStandardMaterial({ map: wallEngineTex.map, bumpMap: wallEngineTex.bumpMap, bumpScale: 0.35, roughness: 0.48, metalness: 0.68 }),
    wallLab: new THREE.MeshStandardMaterial({ map: wallLabTex.map, bumpMap: wallLabTex.bumpMap, bumpScale: 0.2, roughness: 0.34, metalness: 0.32 }),
    floorInd: new THREE.MeshStandardMaterial({ map: floorIndTex.map, bumpMap: floorIndTex.bumpMap, bumpScale: 0.4, roughness: 0.54, metalness: 0.64 }),
    floorEngine: new THREE.MeshStandardMaterial({ map: floorEngTex.map, bumpMap: floorEngTex.bumpMap, bumpScale: 0.4, roughness: 0.48, metalness: 0.72 }),
    floorLab: new THREE.MeshStandardMaterial({ map: floorLabTex.map, bumpMap: floorLabTex.bumpMap, bumpScale: 0.2, roughness: 0.32, metalness: 0.38 }),
    darkFrame: new THREE.MeshStandardMaterial({ color: "#1c222c", roughness: 0.58, metalness: 0.72 }),
    trimMetal: new THREE.MeshStandardMaterial({ color: "#3d4756", roughness: 0.42, metalness: 0.82 }),
    ribSteel: new THREE.MeshStandardMaterial({ color: "#2d3542", roughness: 0.52, metalness: 0.76 }),
    hullArmor: new THREE.MeshStandardMaterial({ color: "#2c3440", roughness: 0.62, metalness: 0.65 }),
    solarPanel: new THREE.MeshStandardMaterial({ color: "#162c4d", roughness: 0.25, metalness: 0.85, emissive: "#0c2240", emissiveIntensity: 0.4 }),
    accentOrange: new THREE.MeshStandardMaterial({ color: "#e6781e", roughness: 0.42, metalness: 0.4 }),
    accentRed: new THREE.MeshStandardMaterial({ color: "#c92a2a", roughness: 0.42, metalness: 0.45 }),
    lightAmber: new THREE.MeshStandardMaterial({ color: "#ffd8a8", emissive: "#ff9b3d", emissiveIntensity: 3.4, roughness: 0.2 }),
    lightWhite: new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#e2f2ff", emissiveIntensity: 3.2, roughness: 0.2 }),
    lightCyan: new THREE.MeshStandardMaterial({ color: "#a5f3fc", emissive: "#38bdf8", emissiveIntensity: 3.8, roughness: 0.2 }),
    plasmaCore: new THREE.MeshStandardMaterial({ color: "#e0faff", emissive: "#00c8ff", emissiveIntensity: 5.5, roughness: 0.1 }),
    glass: new THREE.MeshPhysicalMaterial({
      color: "#b7e4ff",
      roughness: 0.08,
      metalness: 0.12,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    }),
    glassCyan: new THREE.MeshStandardMaterial({
      color: "#38bdf8",
      emissive: "#0ea5e9",
      emissiveIntensity: 1.4,
      transparent: true,
      opacity: 0.58,
      roughness: 0.18,
    }),
  };

  const refs = {
    airlocks: [],
    breachableGlasses: [],
    reactorRings: [],
    sectorLights: [],
    detachBridge: null,
    swingBridge: null,
  };

  // ── 1. Build Every Corridor Segment Across All Wings & Sectors ──
  for (const seg of STATION_SEGMENTS) {
    const fromNode = STATION_NODES[seg.from];
    const toNode = STATION_NODES[seg.to];
    const meshGroup = buildSectorCorridor(seg, fromNode, toNode, mats, refs);
    root.add(meshGroup);
  }

  // ── 2. Build Every T-Junction Plaza & 4-Way Command Nexus ──
  for (const node of Object.values(STATION_NODES)) {
    if (node.zone === "junction" || node.zone === "nexus") {
      root.add(buildJunctionPlaza(node, mats, refs));
    }
  }

  // ── 3. Wrap Station in Monumental Multi-Wing Capital Ship Outer Armor! ──
  root.add(buildCapitalStationExterior(mats));

  return {
    root,
    mats,
    airlocks: refs.airlocks,
    breachableGlasses: refs.breachableGlasses,
    reactorRings: refs.reactorRings,
    sectorLights: refs.sectorLights,
    detachBridge: refs.detachBridge,
    swingBridge: refs.swingBridge,
    stats: {
      segments: STATION_SEGMENTS.length,
      nodes: Object.keys(STATION_NODES).length,
      airlocks: refs.airlocks.length,
      lengthM: 1440,
      widthM: 290,
    },
  };
}
