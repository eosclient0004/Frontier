import * as THREE from "three";
import {
  createElysiumButtressTexture,
  createKukaRedTexture,
  createMegaHullArmorSet,
  createMoltenMetalTexture,
  createReflectiveDeckFloorSet,
  createYellowIndustrialTexture,
} from "./MegaPlantTextures.js";
import {
  createAutomatedCargoAGV,
  createElysiumBridgeCrane,
  createHeavyForgePress,
  createInclined45Elevator,
  createKukaWeldingRobot,
  createMegaHullAssemblyUnit,
  createYellowStairTower,
} from "./MegaPlantMachines.js";

/*==========================================================================================================================================
  GIANT MEGA-PLANT / AUTOMATED AEROSPACE FACTORY WORLD (680m × 150m × 72m — ZERO PEOPLE!)
  Fuses Frank Hong's glossy reflective mega-hull assembly floor, crimson KUKA welding robots & yellow stair towers
  with Elysium's 45°-sloped "CN8" buttress megastructure, spanning "40" yellow bridge cranes & 45° inclined cargo elevators!
==========================================================================================================================================*/

export function generateGiantMegaPlant() {
  const root = new THREE.Group();
  root.name = "GiantMegaPlantRoot";

  const floorTex = createReflectiveDeckFloorSet();
  const hullTex = createMegaHullArmorSet();
  const buttressTexCN8 = createElysiumButtressTexture("CN8");
  const buttressTexB04 = createElysiumButtressTexture("B04");
  const yellowTex = createYellowIndustrialTexture("40");
  const kukaTex = createKukaRedTexture();
  const moltenTex = createMoltenMetalTexture();

  const mats = {
    floor: new THREE.MeshStandardMaterial({
      map: floorTex.map,
      bumpMap: floorTex.bumpMap,
      bumpScale: 0.25,
      roughnessMap: floorTex.roughnessMap,
      roughness: 0.22, // Glossy reflective Frank Hong assembly floor!
      metalness: 0.58,
    }),
    hullMetal: new THREE.MeshStandardMaterial({
      map: hullTex.map,
      bumpMap: hullTex.bumpMap,
      bumpScale: 0.35,
      roughness: 0.34,
      metalness: 0.82,
    }),
    buttressA: new THREE.MeshStandardMaterial({ map: buttressTexCN8, roughness: 0.62, metalness: 0.38 }),
    buttressB: new THREE.MeshStandardMaterial({ map: buttressTexB04, roughness: 0.62, metalness: 0.38 }),
    charcoal: new THREE.MeshStandardMaterial({ color: "#1d232b", roughness: 0.52, metalness: 0.72 }),
    gunmetal: new THREE.MeshStandardMaterial({ color: "#434f5e", roughness: 0.42, metalness: 0.8 }),
    chrome: new THREE.MeshStandardMaterial({ color: "#dce4ee", roughness: 0.14, metalness: 0.96 }),
    hoseBlack: new THREE.MeshStandardMaterial({ color: "#12151a", roughness: 0.85, metalness: 0.15 }),
    yellowInd: new THREE.MeshStandardMaterial({ map: yellowTex, roughness: 0.42, metalness: 0.45 }),
    yellowRail: new THREE.MeshStandardMaterial({ color: "#eab308", roughness: 0.38, metalness: 0.35 }),
    kukaRed: new THREE.MeshStandardMaterial({ map: kukaTex, roughness: 0.36, metalness: 0.48 }),
    moltenMetal: new THREE.MeshStandardMaterial({
      map: moltenTex,
      emissiveMap: moltenTex,
      emissive: new THREE.Color("#ff7a14"),
      emissiveIntensity: 3.2,
      roughness: 0.25,
    }),
    whiteGlow: new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#eef8ff", emissiveIntensity: 4.5 }),
    skylightGlow: new THREE.MeshBasicMaterial({ color: "#dcecf8" }),
    amberGlow: new THREE.MeshStandardMaterial({ color: "#fde08d", emissive: "#f59e0b", emissiveIntensity: 4.2 }),
    arcGlow: new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#5de2ff", emissiveIntensity: 10.0 }),
  };

  const L = 680; // z = -340 .. +340
  const W = 156;
  const H = 74;

  // ── 1. Glossy Reflective Assembly Floor + Frank Hong Parallel Bright-White LED Floor Runway Strips & Recessed Trenches! ──
  const floor = new THREE.Mesh(new THREE.BoxGeometry(W, 1.4, L), mats.floor);
  floor.position.set(0, -0.7, 0);
  floor.receiveShadow = true;
  root.add(floor);

  // Iconic Frank Hong twin bright-white linear LED floor light strips & recessed truss channel borders!
  for (const lx of [-42, -37, -23.5, 23.5, 37, 42]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, L - 30), mats.whiteGlow);
    strip.position.set(lx, 0.05, 0);
    root.add(strip);
  }
  // Sub-floor dark steel structural cross-trench ribs beside the main assembly bay
  for (const tx of [-28.5, 28.5]) {
    const trench = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.12, L - 30), mats.charcoal);
    trench.position.set(tx, 0.04, 0);
    root.add(trench);
  }

  // ── 2. Monumental Elysium 45°-Sloped Cathedral Buttress Mega-Walls + Backlit Overhead Skylight Ceiling Bays! ──
  for (const s of [-1, 1]) {
    // Upper vertical outer curtain wall with giant backlit skylight windows!
    const outerWall = new THREE.Mesh(new THREE.BoxGeometry(3, H, L), mats.charcoal);
    outerWall.position.set(s * (W * 0.5 + 1.5), H * 0.5, 0);
    root.add(outerWall);

    // Continuous Upper Yellow Bridge-Crane Runway Ledge at y = 48m!
    const craneLedge = new THREE.Mesh(new THREE.BoxGeometry(9, 4.5, L), mats.gunmetal);
    craneLedge.position.set(s * 68, 48, 0);
    root.add(craneLedge);

    // Monumental 45°-Sloped Architectural Concrete/Titanium Buttresses every 54m ("CN8" & "B04"!)
    let bIdx = 0;
    for (let z = -L * 0.5 + 34; z <= L * 0.5 - 34; z += 54) {
      const buttress = new THREE.Mesh(
        new THREE.BoxGeometry(18, 72, 22),
        bIdx % 2 === 0 ? mats.buttressA : mats.buttressB
      );
      buttress.position.set(s * 65, 25, z);
      buttress.rotation.z = s * -0.48; // Signature Elysium dramatic angled mega-wall silhouette!
      root.add(buttress);
      bIdx++;
    }
  }

  // Giant Backlit Industrial Roof Trusses & Luminous Daylight Skylight Bays!
  const roofShell = new THREE.Mesh(new THREE.BoxGeometry(W + 10, 2.5, L), mats.charcoal);
  roofShell.position.set(0, H + 1.2, 0);
  root.add(roofShell);

  const skylightPanels = [];
  for (let z = -L * 0.5 + 32; z <= L * 0.5 - 32; z += 56) {
    const roofTruss = new THREE.Mesh(new THREE.BoxGeometry(W, 4.8, 3.8), mats.charcoal);
    roofTruss.position.set(0, H - 2.6, z);
    root.add(roofTruss);

    // Massive glowing overhead skylight diffuser bays bathing the steel floor in crisp reflections!
    for (const sx of [-36, 0, 36]) {
      const sky = new THREE.Mesh(new THREE.PlaneGeometry(26, 36), mats.skylightGlow);
      sky.rotation.x = Math.PI * 0.5;
      sky.position.set(sx, H - 0.6, z + 26);
      root.add(sky);
      skylightPanels.push(sky);
    }
  }

  // Far Back-Wall Colossal Glowing Daylight Hangar Bay Aperture (Frank Hong bright atmospheric depth!)
  const farAperture = new THREE.Mesh(new THREE.PlaneGeometry(118, 56), mats.skylightGlow);
  farAperture.position.set(0, 34, L * 0.5 - 2);
  farAperture.rotation.y = Math.PI;
  root.add(farAperture);

  // ── 3. Frank Hong Stacked Safety-Yellow Industrial Stair & Catwalk Towers along East & West Mega-Walls! ──
  for (const sz of [-225, -45, 135]) {
    const eastTower = createYellowStairTower(mats, 5);
    eastTower.position.set(53, 0, sz);
    root.add(eastTower);

    const westTower = createYellowStairTower(mats, 5);
    westTower.position.set(-53, 0, sz + 65);
    westTower.rotation.y = Math.PI;
    root.add(westTower);
  }

  // ── 4. 3 COLOSSAL 108m SUSPENDED STARSHIP MEGA-HULL ASSEMBLY UNITS DOWN THE CENTER BAY! ──
  for (const hz of [-175, 0, 175]) {
    const unit = createMegaHullAssemblyUnit(mats);
    unit.position.set(0, 0, hz);
    root.add(unit);
  }

  // ── 5. 16 INTERACTIVE CRIMSON-RED KUKA 6-AXIS ARTICULATED WELDING ROBOTS ON ELEVATED CRIMSON RAILS! ──
  const robots = [];
  const robotZs = [-210, -165, -135, -35, 0, 35, 140, 185];
  let rIdx = 1;
  for (const rz of robotZs) {
    for (const side of [-1, 1]) {
      const id = `KR-${String(rIdx).padStart(2, "0")}`;
      const bot = createKukaWeldingRobot(mats, id);
      bot.root.position.set(side * 16.5, 4.7, rz);
      // Face inward toward the suspended 108m Mega-Hull's exposed ribs!
      bot.root.rotation.y = side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      root.add(bot.root);
      robots.push({ ...bot, side, baseZ: rz, phase: rIdx * 0.95 });
      rIdx++;
    }
  }

  // ── 6. 2 COLOSSAL ELYSIUM 132m-SPANNING YELLOW "40" BRIDGE CRANES WITH TRAVERSING VERTICAL TOWERS! ──
  const bridgeCranes = [];
  const bridgeSpecs = [
    { id: "BRIDGE-40A", baseZ: -65, phase: 0.0 },
    { id: "BRIDGE-40B", baseZ: 130, phase: 2.3 },
  ];
  for (const bs of bridgeSpecs) {
    const bc = createElysiumBridgeCrane(mats, 134, bs.id);
    bc.root.position.set(0, 50.5, bs.baseZ);
    root.add(bc.root);
    bridgeCranes.push({ ...bc, baseZ: bs.baseZ, phase: bs.phase });
  }

  // ── 7. 4 INTERACTIVE ELYSIUM 45°-INCLINED YELLOW AUTOMATED CARGO ELEVATORS (ZERO PEOPLE!) ──
  const elevators = [];
  const elevSpecs = [
    { id: "ELEV-W1", x: -64, z: -105, side: -1, initP: 0.35 },
    { id: "ELEV-E1", x: 64, z: -30, side: 1, initP: 0.72 },
    { id: "ELEV-W2", x: -64, z: 95, side: -1, initP: 0.55 },
    { id: "ELEV-E2", x: 64, z: 185, side: 1, initP: 0.2 },
  ];
  for (const es of elevSpecs) {
    const ev = createInclined45Elevator(mats, es.side, es.id);
    ev.root.position.set(es.x, 2.5, es.z);
    ev.progress = es.initP;
    ev.targetProgress = es.initP > 0.5 ? 0.12 : 0.88;
    root.add(ev.root);
    elevators.push(ev);
  }

  // ── 8. 4 INTERACTIVE 4-COLUMN HYDRAULIC DROP-FORGE STAMPING PRESSES IN THE SIDE FOUNDRY BAYS! ──
  const presses = [];
  const pressSpecs = [
    { id: "PRESS-W1", x: -46, z: -120, phase: 0.0 },
    { id: "PRESS-E1", x: 46, z: -90, phase: 1.5 },
    { id: "PRESS-W2", x: -46, z: 75, phase: 2.7 },
    { id: "PRESS-E2", x: 46, z: 95, phase: 0.8 },
  ];
  for (const ps of pressSpecs) {
    const pr = createHeavyForgePress(mats, ps.id);
    pr.root.position.set(ps.x, 0, ps.z);
    pr.phase = ps.phase;
    root.add(pr.root);
    presses.push({ ...pr, x: ps.x, z: ps.z });
  }

  // ── 9. 8 UNMANNED AUTOMATED INDUSTRIAL AGV CARGO SHUTTLES GLIDING ON THE GLOSSY FLOOR LANES! ──
  const agvs = [];
  const agvLanes = [-39.5, -31.5, 31.5, 39.5];
  for (let i = 0; i < 8; i++) {
    const laneX = agvLanes[i % agvLanes.length];
    const dir = i % 2 === 0 ? 1 : -1;
    const mesh = createAutomatedCargoAGV(mats);
    const z = -290 + i * 82;
    mesh.position.set(laneX, 0, z);
    mesh.rotation.y = dir > 0 ? 0 : Math.PI;
    root.add(mesh);
    agvs.push({ mesh, x: laneX, z, dir, speed: 12 + (i % 3) * 4 });
  }

  return {
    root,
    mats,
    moltenTex,
    skylightPanels,
    robots,
    bridgeCranes,
    elevators,
    presses,
    agvs,
    stats: {
      lengthM: L,
      widthM: W,
      megaHulls: 3,
      kukaRobots: robots.length,
      bridgeCranes: bridgeCranes.length,
      inclinedElevators: elevators.length,
      presses: presses.length,
      agvs: agvs.length,
      peopleCount: 0,
    },
  };
}
