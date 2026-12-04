import * as THREE from "three";
import {
  createElysiumButtressTexture,
  createHazardCurbTexture,
  createKukaRedTexture,
  createMegaHullArmorSet,
  createMoltenMetalTexture,
  createReflectiveDeckFloorSet,
  createSteelGrateTexture,
  createYellowIndustrialTexture,
} from "./MegaPlantTextures.js";
import {
  createAutomatedCargoAGV,
  createElysiumBridgeCrane,
  createHeavyForgePressCell,
  createInclined45Elevator,
  createKukaWeldingRobot,
  createMegaHullAssemblyUnit,
  createMovableCoreModule,
  createYellowStairTowerWithBridge,
} from "./MegaPlantMachines.js";

/*==========================================================================================================================================
  GIANT MEGA-PLANT — MATHEMATICALLY COORDINATED, ZERO-OVERLAP 560m × 168m × 74m AUTOMATED FACTORY (ZERO PEOPLE!)
  Strict Cross-Section Spatial Contract (X left/right, Y floor 0..74):
    |X| =  0.0 .. 12.0  -> Sculpted 116m Faceted Starship Mega-Hulls (BAY-01 @ Z=-135, BAY-02 @ Z=+135) & Central Transfer Plaza (Z=0)
    |X| = 15.5 .. 19.5  -> Elevated Crimson KUKA Robot Linear-Track Gantries (Y=0..3.55) + 12 IK Seam-Welding Robots
    |X| = 20.0 .. 22.0  -> Freestanding Overhead Yellow Hull-Clamp Portal Arches (STRICTLY Y <= 41.2m — 10.4m below Bridge Cranes!)
    |X| = 24.5 .. 34.5  -> 100% Clear Glossy AGV Highway Corridor (X = ±29.5) with flush Twin White LED Runway Strips
    |X| = 36.8 .. 52.2  -> Partitioned Side Workshop Zones:
                             • Z = ±155: 4 Automated Drop-Forge Press Cells + Roller Conveyors + 4 IK Finishing KUKA Robots
                             • Z = ±85:  4 Safety-Yellow Stair Towers with real treads & physical Upper Mezzanine Bridges (Y=22.0m)
    |X| = 54.0 .. 84.0  -> Monumental Elysium 45°-Sloped "CN8"/"B04" Buttresses (Z = 0, ±60, ±120, ±180, ±240)
                             • Z = ±28 (open bays between piers): 4 Flush 45° Inclined Yellow Cargo Elevators (Y = 0 -> Y = 22.0m)
    Y = 51.6 .. 68.0    -> 2 Spanning 132m Elysium Yellow "40" Bridge Cranes riding on steel rails at |X| = 66.0, Y = 51.6m!
==========================================================================================================================================*/

function createButtressGeometry(sideSign, thickness = 14) {
  // Exact architectural silhouette with 45° lower ramp, cantilevered crane corbel & flush outer wall:
  // East (+1): (54,0)->(84,0)->(84,74)->(74,74)->(74,50)->(64,50)->(64,48)->(76,42)->(76,22)->(54,0)
  const rawPts = [
    [54, 0],
    [84, 0],
    [84, 74],
    [74, 74],
    [74, 50],
    [64, 50],
    [64, 48],
    [76, 42],
    [76, 22],
  ];
  const pts = sideSign > 0 ? rawPts : rawPts.map(([x, y]) => [-x, y]).reverse();
  const shape = new THREE.Shape();
  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], pts[i][1]);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.35,
    bevelSize: 0.35,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -thickness * 0.5);
  return geo;
}

export function generateGiantMegaPlant() {
  const root = new THREE.Group();
  root.name = "GiantMegaPlantRoot";

  const floorTex = createReflectiveDeckFloorSet();
  const hullTex = createMegaHullArmorSet();
  const buttressTexCN8 = createElysiumButtressTexture("CN8");
  const buttressTexB04 = createElysiumButtressTexture("B04");
  const yellowTex = createYellowIndustrialTexture("40");
  const kukaTex = createKukaRedTexture();
  const hazardTex = createHazardCurbTexture();
  const grateTex = createSteelGrateTexture();
  const moltenTex = createMoltenMetalTexture();

  const mats = {
    floor: new THREE.MeshStandardMaterial({
      map: floorTex.map,
      bumpMap: floorTex.bumpMap,
      bumpScale: 0.22,
      roughnessMap: floorTex.roughnessMap,
      roughness: 0.2, // Glossy reflective Frank Hong epoxy-steel assembly deck
      metalness: 0.56,
    }),
    hullMetal: new THREE.MeshStandardMaterial({
      map: hullTex.map,
      bumpMap: hullTex.bumpMap,
      bumpScale: 0.32,
      roughness: 0.32,
      metalness: 0.84,
    }),
    buttressA: new THREE.MeshStandardMaterial({ map: buttressTexCN8, roughness: 0.62, metalness: 0.36 }),
    buttressB: new THREE.MeshStandardMaterial({ map: buttressTexB04, roughness: 0.62, metalness: 0.36 }),
    charcoal: new THREE.MeshStandardMaterial({ color: "#1c232c", roughness: 0.5, metalness: 0.72 }),
    gunmetal: new THREE.MeshStandardMaterial({ color: "#435060", roughness: 0.4, metalness: 0.8 }),
    chrome: new THREE.MeshStandardMaterial({ color: "#dce5f0", roughness: 0.14, metalness: 0.96 }),
    hoseBlack: new THREE.MeshStandardMaterial({ color: "#11151a", roughness: 0.86, metalness: 0.14 }),
    yellowInd: new THREE.MeshStandardMaterial({ map: yellowTex, roughness: 0.4, metalness: 0.46 }),
    yellowRail: new THREE.MeshStandardMaterial({ color: "#eab308", roughness: 0.36, metalness: 0.38 }),
    hazard: new THREE.MeshStandardMaterial({ map: hazardTex, roughness: 0.5, metalness: 0.25 }),
    grate: new THREE.MeshStandardMaterial({ map: grateTex, roughness: 0.52, metalness: 0.75 }),
    kukaRed: new THREE.MeshStandardMaterial({ map: kukaTex, roughness: 0.34, metalness: 0.5 }),
    moltenMetal: new THREE.MeshStandardMaterial({
      map: moltenTex,
      emissiveMap: moltenTex,
      emissive: new THREE.Color("#ff7a14"),
      emissiveIntensity: 3.4,
      roughness: 0.25,
    }),
    whiteGlow: new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#eef8ff", emissiveIntensity: 4.2 }),
    skylightGlow: new THREE.MeshStandardMaterial({
      color: "#e6f2fc",
      emissive: "#d8ecff",
      emissiveIntensity: 1.85,
      roughness: 0.1,
    }),
    amberGlow: new THREE.MeshStandardMaterial({ color: "#fde08d", emissive: "#f59e0b", emissiveIntensity: 4.2 }),
    arcGlow: new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#5de2ff", emissiveIntensity: 10.0 }),
    weldHotspot: new THREE.MeshStandardMaterial({
      color: "#fff4cc",
      emissive: "#ff8c1a",
      emissiveIntensity: 7.5,
      roughness: 0.2,
    }),
  };

  const L = 560; // Z = -280 .. +280
  const W = 168; // X = -84 .. +84
  const H = 74;

  // ── 1. Glossy Reflective Assembly Floor + Flush Twin White LED AGV Runway Strips & Grated Utility Trenches! ──
  const floor = new THREE.Mesh(new THREE.BoxGeometry(W, 1.4, L), mats.floor);
  floor.position.set(0, -0.7, 0);
  root.add(floor);

  // Flush bright-white LED guidance strips bordering both clear AGV Highways (|X| = 25.5 & 33.5)
  for (const lx of [-33.5, -25.5, 25.5, 33.5]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.04, L - 24), mats.whiteGlow);
    strip.position.set(lx, 0.02, 0);
    root.add(strip);
  }
  // Recessed steel-grated floor cable & coolant trenches at |X| = 23.0
  for (const tx of [-23.0, 23.0]) {
    const trench = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.05, L - 24), mats.grate);
    trench.position.set(tx, 0.025, 0);
    root.add(trench);
  }

  // ── 2. Monumental Elysium 45°-Sloped "CN8"/"B04" Buttresses, Continuous Crane Rails & Mezzanine Catwalks! ──
  const buttressMeshes = [];
  const buttressGeoEast = createButtressGeometry(1, 14);
  const buttressGeoWest = createButtressGeometry(-1, 14);
  const buttressZs = [-240, -180, -120, -60, 0, 60, 120, 180, 240];

  for (const s of [-1, 1]) {
    // Structural outer curtain wall at |X| = 84.5 (flush behind buttresses — ZERO poke-through!)
    const outerWall = new THREE.Mesh(new THREE.BoxGeometry(2.0, H, L), mats.charcoal);
    outerWall.position.set(s * 85.0, H * 0.5, 0);
    root.add(outerWall);

    // Lower 45°-sloped continuous wall panel backing between buttress piers (recessed behind pier faces by 1.5m)
    const wallSlopeLen = 22 * Math.SQRT2;
    const slopedBacking = new THREE.Mesh(new THREE.BoxGeometry(1.4, wallSlopeLen, L), mats.gunmetal);
    slopedBacking.position.set(s * 66.5, 11.0, 0);
    slopedBacking.rotation.z = -s * (Math.PI * 0.25);
    root.add(slopedBacking);

    // Monumental Extruded Buttress Piers every 60m!
    buttressZs.forEach((bz, idx) => {
      const pier = new THREE.Mesh(
        s > 0 ? buttressGeoEast : buttressGeoWest,
        idx % 2 === 0 ? mats.buttressA : mats.buttressB
      );
      pier.position.set(0, 0, bz);
      root.add(pier);
      buttressMeshes.push(pier);

      // Stenciled "CN8" / "B04" angled armor signboard mounted cleanly onto the 45° inner ramp face of each pier!
      const plaque = new THREE.Mesh(
        new THREE.PlaneGeometry(12.2, 24.0),
        idx % 2 === 0 ? mats.buttressA : mats.buttressB
      );
      plaque.position.set(s * 64.6, 11.0, bz);
      plaque.rotation.y = s > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      plaque.rotation.x = -Math.PI * 0.25;
      root.add(plaque);
    });

    // Continuous Steel Crane Runway Box-Girder sitting directly ON the pier corbels (Y = 50.0 .. 51.3, |X| = 66.0)
    const craneGirder = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.3, L), mats.gunmetal);
    craneGirder.position.set(s * 66.0, 50.65, 0);
    root.add(craneGirder);

    // Raised Precision-Machined Steel Crane Running Rail ON TOP of Girder (Y = 51.3 .. 51.6, |X| = 66.0)
    const craneRail = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.3, L), mats.chrome);
    craneRail.position.set(s * 66.0, 51.45, 0);
    root.add(craneRail);

    // Continuous Upper Mezzanine Steel-Grate Catwalk Balcony at Y = 22.0m (|X| = 74.0 .. 79.0) connecting Stair Bridges & 45° Elevator Docks!
    const mezzSegments = [
      { z0: -270, z1: -37 },
      { z0: -19, z1: 19 },
      { z0: 37, z1: 270 },
    ];
    for (const seg of mezzSegments) {
      const segLen = seg.z1 - seg.z0;
      const segZ = (seg.z0 + seg.z1) * 0.5;
      const mezzDeck = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.45, segLen), mats.grate);
      mezzDeck.position.set(s * 76.2, 22.0, segZ);
      root.add(mezzDeck);

      for (const ry of [22.68, 23.25]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, segLen), mats.yellowRail);
        rail.position.set(s * 73.6, ry, segZ);
        root.add(rail);
      }
    }
  }

  // ── 3. Industrial Structural Roof Trusses, Luminous Overhead Skylight Bays & Glowing End-Wall Daylight Apertures! ──
  const roofShell = new THREE.Mesh(new THREE.BoxGeometry(W + 4, 2.2, L), mats.charcoal);
  roofShell.position.set(0, H + 1.1, 0);
  root.add(roofShell);

  const skylightPanels = [];
  for (let z = -240; z <= 240; z += 60) {
    // Structural steel roof truss beam aligned directly with the buttress piers!
    const roofTruss = new THREE.Mesh(new THREE.BoxGeometry(W - 14, 4.4, 3.6), mats.charcoal);
    roofTruss.position.set(0, H - 2.2, z);
    root.add(roofTruss);

    if (z < 240) {
      for (const sx of [-38, 0, 38]) {
        const sky = new THREE.Mesh(new THREE.PlaneGeometry(26, 44), mats.skylightGlow);
        sky.rotation.x = Math.PI * 0.5;
        sky.position.set(sx, H - 0.3, z + 30);
        root.add(sky);
        skylightPanels.push(sky);
      }
    }
  }

  // North & South End Walls with Colossal Backlit Frosted-Glass Industrial Hangar Daylight Windows!
  for (const ez of [-1, 1]) {
    const endWall = new THREE.Mesh(new THREE.BoxGeometry(W + 4, H, 2.4), mats.charcoal);
    endWall.position.set(0, H * 0.5, ez * (L * 0.5 + 1.2));
    root.add(endWall);

    const endGlass = new THREE.Mesh(new THREE.PlaneGeometry(108, 48), mats.skylightGlow);
    endGlass.position.set(0, 38, ez * (L * 0.5 - 0.4));
    endGlass.rotation.y = ez > 0 ? Math.PI : 0;
    root.add(endGlass);
    skylightPanels.push(endGlass);
  }

  // ── 4. 2 COLOSSAL SCULPTED 116m STARSHIP MEGA-HULL ASSEMBLY BAYS (BAY-01 @ Z=-135, BAY-02 @ Z=+135)! ──
  const megaHulls = [];
  const hullCentersZ = [-135, 135];
  hullCentersZ.forEach((hz, idx) => {
    const bay = createMegaHullAssemblyUnit(mats, `BAY-0${idx + 1}`);
    bay.position.set(0, 0, hz);
    root.add(bay);
    megaHulls.push(bay);
  });

  // ── 5. CENTRAL TRANSFER & STAGING PLAZA (Z = 0) WITH WEST/EAST CRADLES & MOVABLE STARSHIP CORE MODULE! ──
  const plazaCradles = {};
  for (const [key, cx] of [
    ["west", -16],
    ["east", 16],
  ]) {
    const cradle = new THREE.Group();
    cradle.position.set(cx, 0, 0);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(16.0, 0.5, 10.0), mats.charcoal);
    pad.position.set(0, 0.25, 0);
    cradle.add(pad);
    const curb = new THREE.Mesh(new THREE.BoxGeometry(16.4, 0.28, 10.4), mats.hazard);
    curb.position.set(0, 0.14, 0);
    cradle.add(curb);
    for (const sx of [-5.8, 5.8]) {
      const saddle = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.35, 7.6), mats.yellowInd);
      saddle.position.set(sx, 1.15, 0);
      cradle.add(saddle);
    }
    root.add(cradle);
    plazaCradles[key] = { x: cx, z: 0, restY: 1.8 + 2.3 }; // saddle top 1.8 + module half-height 2.3 = 4.1m
  }

  const coreModule = createMovableCoreModule(mats);
  coreModule.position.set(plazaCradles.west.x, plazaCradles.west.restY, 0);
  root.add(coreModule);

  // ── 6. 12 HULL SEAM-WELDING CRIMSON KUKA ROBOTS ON CHROME RAILS (EXACT IK TARGETING HULL SEAMS!) ──
  const robots = [];
  let rIdx = 1;
  for (const bayZ of hullCentersZ) {
    // 3 non-overlapping rail zones per side (each robot slides ±9.5m inside a 32m slot -> minimum 13m clear gap!)
    const slotOffsets = [-32, 0, 32];
    for (const slotDz of slotOffsets) {
      for (const side of [-1, 1]) {
        const id = `KR-${String(rIdx).padStart(2, "0")}`;
        const bot = createKukaWeldingRobot(mats, id, { railMounted: true, scale: 1.0 });
        const railX = side * 17.5;
        const railY = 3.55; // Exact top of machined chrome linear rail!
        const baseZ = bayZ + slotDz;
        bot.root.position.set(railX, railY, baseZ);
        // Local +Z faces inward directly toward the starship hull flank (|X| = 11.75)!
        bot.root.rotation.y = side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        root.add(bot.root);

        // Glowing molten weld hotspot sphere that tracks directly along the steel hull surface!
        const weldHotspot = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), mats.weldHotspot);
        weldHotspot.visible = false;
        root.add(weldHotspot);

        // Assign exact physical weld seam on the hull surface (mid-bay ribs OR beveled armor panel seams!)
        const isRibBay = slotDz === 0;
        const seamTarget = {
          kind: isRibBay ? "hull-rib" : "hull-panel",
          surfaceX: side * (isRibBay ? 11.55 : 11.75),
          normalX: side, // Outward surface normal for spark deflection!
          zCenter: baseZ,
          zSpan: 9.0,
          yMin: isRibBay ? 12.2 : 13.0,
          yMax: isRibBay ? 18.2 : 17.6,
        };

        robots.push({
          ...bot,
          role: "hull-weld",
          side,
          railX,
          railY,
          baseZ,
          seamTarget,
          weldHotspot,
          phase: rIdx * 0.87,
        });
        rIdx++;
      }
    }
  }

  // ── 7. 4 AUTOMATED DROP-FORGE PRESS CELLS + 4 INTEGRATED FINISHING KUKA ROBOTS (Z = ±155, |X| = 44.5)! ──
  const presses = [];
  const pressSpecs = [
    { id: "PRESS-W1", x: -44.5, z: -155, side: -1, phase: 0.0 },
    { id: "PRESS-E1", x: 44.5, z: -155, side: 1, phase: 1.4 },
    { id: "PRESS-W2", x: -44.5, z: 155, side: -1, phase: 2.6 },
    { id: "PRESS-E2", x: 44.5, z: 155, side: 1, phase: 0.8 },
  ];
  for (const ps of pressSpecs) {
    const pr = createHeavyForgePressCell(mats, ps.id, ps.side);
    pr.root.position.set(ps.x, 0, ps.z);
    pr.phase = ps.phase;
    root.add(pr.root);
    presses.push({ ...pr, x: ps.x, z: ps.z });

    // Dedicated Press-Cell Finishing KUKA Robot mounted right beside the out-feed stamped titanium plate!
    const id = `KR-${String(rIdx).padStart(2, "0")}`;
    const finBot = createKukaWeldingRobot(mats, id, { railMounted: false, scale: 0.72 });
    const botX = ps.side * 38.2; // Inside workshop zone (36.8..52.2), 3.7m clear of AGV highway!
    const plateZ = ps.z + 10.0;
    finBot.root.position.set(botX, 0, plateZ);
    // Face outward toward the out-feed conveyor stamped armor plate at X = ps.side * 44.5!
    finBot.root.rotation.y = ps.side > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    root.add(finBot.root);

    const weldHotspot = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), mats.weldHotspot);
    weldHotspot.visible = false;
    root.add(weldHotspot);

    robots.push({
      ...finBot,
      role: "press-finish",
      side: ps.side,
      railX: botX,
      railY: 0,
      baseZ: plateZ,
      seamTarget: {
        kind: "stamped-plate",
        surfaceX: ps.x - ps.side * 1.4, // Near edge of stamped armor plate on out-feed conveyor
        normalX: -ps.side,
        zCenter: plateZ,
        zSpan: 1.8,
        yMin: 3.95,
        yMax: 4.15,
      },
      weldHotspot,
      phase: rIdx * 1.15,
    });
    rIdx++;
  }

  // ── 8. 4 ARCHITECTURAL SAFETY-YELLOW STAIR TOWERS WITH REAL STEPS & UPPER MEZZANINE BRIDGES (Z = ±85)! ──
  const stairTowers = [];
  for (const sz of [-85, 85]) {
    for (const s of [-1, 1]) {
      const tower = createYellowStairTowerWithBridge(mats, s);
      tower.position.set(s * 47.0, 0, sz);
      root.add(tower);
      stairTowers.push(tower);
    }
  }

  // ── 9. 4 INTERACTIVE ELYSIUM 45°-INCLINED YELLOW CARGO ELEVATORS (IN OPEN WALL BAYS AT Z = ±28)! ──
  const elevators = [];
  const elevSpecs = [
    { id: "ELEV-W1", x: -54.0, z: -28, side: -1, initP: 0.25 },
    { id: "ELEV-E1", x: 54.0, z: -28, side: 1, initP: 0.78 },
    { id: "ELEV-W2", x: -54.0, z: 28, side: -1, initP: 0.65 },
    { id: "ELEV-E2", x: 54.0, z: 28, side: 1, initP: 0.18 },
  ];
  for (const es of elevSpecs) {
    const ev = createInclined45Elevator(mats, es.side, es.id);
    ev.root.position.set(es.x, 0, es.z);
    ev.progress = es.initP;
    ev.targetProgress = es.initP > 0.5 ? 0.06 : 0.94;
    root.add(ev.root);
    elevators.push(ev);
  }

  // ── 10. 2 SPANNING 132m ELYSIUM YELLOW "40" BRIDGE CRANES RIDING SQUARELY ON THE Y = 51.6m CRANE RAILS! ──
  const bridgeCranes = [];
  const bridgeSpecs = [
    { id: "BRIDGE-40A", baseZ: 0, mode: "plaza-transfer", phase: 0.0 },
    { id: "BRIDGE-40B", baseZ: 135, mode: "bay-patrol", phase: 1.8 },
  ];
  for (const bs of bridgeSpecs) {
    const bc = createElysiumBridgeCrane(mats, 132, bs.id);
    bc.root.position.set(0, 51.6, bs.baseZ); // Flanged wheels touch steel rail top (Y = 51.6m) EXACTLY!
    root.add(bc.root);
    bridgeCranes.push({ ...bc, baseZ: bs.baseZ, jobMode: bs.mode, phase: bs.phase });
  }

  // ── 11. 6 UNMANNED 8-WHEEL AGV CARGO TRANSPORTERS ON THE 100% CLEAR GLOSSY AGV HIGHWAYS (|X| = 29.5)! ──
  const agvs = [];
  const agvSpecs = [
    { x: -29.5, z: -200, dir: 1, speed: 12 },
    { x: -29.5, z: -20, dir: 1, speed: 12 },
    { x: -29.5, z: 160, dir: 1, speed: 12 },
    { x: 29.5, z: 200, dir: -1, speed: 12 },
    { x: 29.5, z: 20, dir: -1, speed: 12 },
    { x: 29.5, z: -160, dir: -1, speed: 12 },
  ];
  for (const spec of agvSpecs) {
    const mesh = createAutomatedCargoAGV(mats);
    mesh.position.set(spec.x, 0, spec.z);
    mesh.rotation.y = spec.dir > 0 ? 0 : Math.PI;
    root.add(mesh);
    agvs.push({ mesh, ...spec });
  }

  return {
    root,
    mats,
    moltenTex,
    skylightPanels,
    megaHulls,
    stairTowers,
    buttressMeshes,
    plazaCradles,
    coreModule,
    robots,
    bridgeCranes,
    elevators,
    presses,
    agvs,
    stats: {
      lengthM: L,
      widthM: W,
      megaHulls: megaHulls.length,
      kukaRobots: robots.length,
      bridgeCranes: bridgeCranes.length,
      inclinedElevators: elevators.length,
      presses: presses.length,
      agvs: agvs.length,
      peopleCount: 0,
    },
  };
}
