import * as THREE from "three";

/*==========================================================================================================================================
  GIANT MEGA-PLANT — HYPER-DETAILED INTERACTIVE ROBOTS, CRANES, 45° ELEVATORS & STARSHIP MEGA-HULLS (ZERO PEOPLE!)
  Directly engineered from Frank Hong's mega-assembly bay & Elysium's 45°-sloped mega-plant:
    1. createKukaWeldingRobot    -> Crimson-red 6-axis KUKA articulated welding arm on crimson rail track (Click-interactive!)
    2. createElysiumBridgeCrane  -> Giant 134m-spanning yellow "40" bridge crane + traversing central vertical telescoping tower!
    3. createInclined45Elevator  -> Elysium 45°-sloped heavy yellow platform elevator carrying unmanned reactor cargo modules!
    4. createMegaHullAssemblyUnit-> 108m faceted titanium mega-hull fuselage with exposed ribs + overhead yellow clamp arms!
    5. createYellowStairTower    -> Frank Hong stacked safety-yellow industrial stairways & catwalk cages!
    6. createHeavyForgePress     -> Towering 4-column chrome drop-forge stamping glowing white-hot titanium slabs!
    7. createAutomatedCargoAGV   -> Unmanned low-profile industrial AGV cargo shuttle gliding along LED deck lanes!
==========================================================================================================================================*/

function createCableHose(points, radius, mat) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  return new THREE.Mesh(new THREE.TubeGeometry(curve, 12, radius, 7, false), mat);
}

function tagInteractive(obj, meta) {
  obj.traverse((child) => {
    if (child.isMesh) child.userData.interactive = meta;
  });
}

// ── 1. FRANK HONG CRIMSON-RED 6-AXIS KUKA ARTICULATED INDUSTRIAL WELDING ROBOT ──
export function createKukaWeldingRobot(mats, id) {
  const root = new THREE.Group();

  // Sliding heavy crimson-red rail carriage & machined rotary turret pedestal
  const carriage = new THREE.Group();
  root.add(carriage);

  const railSled = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.35, 5.2), mats.kukaRed);
  railSled.position.set(0, 0.68, 0);
  carriage.add(railSled);

  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.05, 1.8, 16), mats.charcoal);
  pedestal.position.set(0, 2.1, 0);
  carriage.add(pedestal);

  // AXIS 1: Base Yaw Turret
  const baseYaw = new THREE.Group();
  baseYaw.position.set(0, 3.0, 0);
  carriage.add(baseYaw);

  const turretHousing = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.2, 3.1), mats.kukaRed);
  turretHousing.position.set(0, 1.1, 0.25);
  baseYaw.add(turretHousing);

  const counterweight = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 2.6, 14), mats.charcoal);
  counterweight.rotation.z = Math.PI * 0.5;
  counterweight.position.set(0, 1.3, -1.45);
  baseYaw.add(counterweight);

  // AXIS 2: Shoulder Pitch Pivot + Contoured Crimson Lower Boom + Chrome Hydraulic Cylinders!
  const shoulderPitch = new THREE.Group();
  shoulderPitch.position.set(0, 1.85, 0.7);
  baseYaw.add(shoulderPitch);

  const shoulderDrum = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 3.4, 16), mats.charcoal);
  shoulderDrum.rotation.z = Math.PI * 0.5;
  shoulderPitch.add(shoulderDrum);

  const lowerBoomLen = 7.4;
  for (const s of [-1, 1]) {
    const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.62, lowerBoomLen, 1.75), mats.kukaRed);
    cheek.position.set(s * 0.92, lowerBoomLen * 0.5, 0);
    shoulderPitch.add(cheek);

    const hydro = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 4.4, 10), mats.chrome);
    hydro.position.set(s * 1.42, 2.4, -0.75);
    hydro.rotation.x = 0.24;
    shoulderPitch.add(hydro);
  }
  const web = new THREE.Mesh(new THREE.BoxGeometry(1.4, lowerBoomLen * 0.85, 1.15), mats.charcoal);
  web.position.set(0, lowerBoomLen * 0.5, 0);
  shoulderPitch.add(web);

  // Looping power/hydraulic flex-cable dress pack
  shoulderPitch.add(
    createCableHose(
      [
        [1.1, 0.5, -1.0],
        [1.9, 3.8, -1.8],
        [1.1, 7.2, -0.6],
      ],
      0.16,
      mats.hoseBlack
    )
  );

  // AXIS 3: Elbow Pitch Turret + Sleek Tapered Crimson Forearm Casting!
  const elbowPitch = new THREE.Group();
  elbowPitch.position.set(0, lowerBoomLen, 0);
  shoulderPitch.add(elbowPitch);

  const elbowDrum = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 2.8, 16), mats.charcoal);
  elbowDrum.rotation.z = Math.PI * 0.5;
  elbowPitch.add(elbowDrum);

  const rearServo = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.75, 2.6), mats.kukaRed);
  rearServo.position.set(0, 0.25, -1.6);
  elbowPitch.add(rearServo);

  const forearmLen = 6.8;
  const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.88, forearmLen, 12), mats.kukaRed);
  forearm.rotation.x = Math.PI * 0.5;
  forearm.position.set(0, 0.2, forearmLen * 0.5);
  elbowPitch.add(forearm);

  // AXIS 4/5: Spherical Articulated Wrist + Heavy Plasma Welding Torch + Blinding Cyan Arc!
  const wrist = new THREE.Group();
  wrist.position.set(0, 0.2, forearmLen);
  elbowPitch.add(wrist);

  const wristBall = new THREE.Mesh(new THREE.SphereGeometry(0.62, 12, 10), mats.charcoal);
  wrist.add(wristBall);

  const torchBody = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.85, 2.2), mats.gunmetal);
  torchBody.position.set(0, -0.1, 1.25);
  wrist.add(torchBody);

  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.26, 1.2, 8), mats.chrome);
  nozzle.rotation.x = Math.PI * 0.5;
  nozzle.position.set(0, -0.2, 2.65);
  wrist.add(nozzle);

  // Glowing cyan-white welding arc flare + dynamic point light
  const arcSphere = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), mats.arcGlow);
  arcSphere.position.set(0, -0.2, 3.35);
  arcSphere.visible = false;
  wrist.add(arcSphere);

  const arcLight = new THREE.PointLight(0x70e0ff, 0, 44, 1.5);
  arcLight.position.set(0, -0.2, 3.6);
  wrist.add(arcLight);

  // Subtle status ring on pedestal showing interactive mode (Green=Auto, Cyan=Overdrive, Amber=Inspect, Red=Overload)
  const modeRingMat = new THREE.MeshStandardMaterial({
    color: "#38bdf8",
    emissive: "#38bdf8",
    emissiveIntensity: 3.5,
  });
  const modeRing = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.12, 8, 24), modeRingMat);
  modeRing.rotation.x = Math.PI * 0.5;
  modeRing.position.set(0, 1.45, 0);
  carriage.add(modeRing);

  tagInteractive(root, { type: "robot", id });

  return {
    id,
    root,
    carriage,
    baseYaw,
    shoulderPitch,
    elbowPitch,
    wrist,
    arcSphere,
    arcLight,
    modeRingMat,
    mode: "auto", // "auto" | "overdrive" | "inspect" | "overload"
  };
}

// ── 2. ELYSIUM COLOSSAL SPANNING YELLOW "40" BRIDGE CRANE & TRAVERSING VERTICAL TOWER ──
export function createElysiumBridgeCrane(mats, spanWidth = 132, id = "bridge-40") {
  const root = new THREE.Group();

  // Giant twin yellow box-truss bridge girders spanning the entire 132m plant width!
  for (const sz of [-3.2, 3.2]) {
    const girder = new THREE.Mesh(new THREE.BoxGeometry(spanWidth, 4.4, 1.8), mats.yellowInd);
    girder.position.set(0, 0, sz);
    root.add(girder);
  }
  // Top catwalk & diagonal cross-bracing between twin bridge girders
  const deck = new THREE.Mesh(new THREE.BoxGeometry(spanWidth - 4, 0.65, 5.4), mats.charcoal);
  deck.position.set(0, 2.3, 0);
  root.add(deck);

  for (let x = -spanWidth * 0.45; x <= spanWidth * 0.45; x += 12) {
    const brace = new THREE.Mesh(new THREE.BoxGeometry(0.9, 3.8, 6.2), mats.gunmetal);
    brace.position.set(x, 0, 0);
    root.add(brace);
  }

  // Heavy End Rail Bogie Trucks riding on the Mega-Wall Upper Tracks!
  for (const sx of [-1, 1]) {
    const truck = new THREE.Mesh(new THREE.BoxGeometry(6.5, 6.2, 14.5), mats.charcoal);
    truck.position.set(sx * (spanWidth * 0.5 - 1.5), -0.5, 0);
    root.add(truck);

    const yellowCap = new THREE.Mesh(new THREE.BoxGeometry(6.9, 2.2, 14.8), mats.yellowInd);
    yellowCap.position.set(sx * (spanWidth * 0.5 - 1.5), 2.4, 0);
    root.add(yellowCap);
  }

  // Iconic Elysium Central Traversing Vertical Telescoping Machining / Hoist Tower!
  const trolleyGroup = new THREE.Group();
  root.add(trolleyGroup);

  const collar = new THREE.Mesh(new THREE.BoxGeometry(11.5, 11.5, 11.5), mats.yellowInd);
  trolleyGroup.add(collar);

  const upperTower = new THREE.Mesh(new THREE.BoxGeometry(7.2, 15.0, 7.2), mats.charcoal);
  upperTower.position.set(0, 10.5, 0);
  trolleyGroup.add(upperTower);

  // Telescoping lower vertical grapple column that extends/retracts downward!
  const hoistColumn = new THREE.Group();
  hoistColumn.position.set(0, -10.5, 0);
  trolleyGroup.add(hoistColumn);

  const shaft = new THREE.Mesh(new THREE.BoxGeometry(6.2, 19.0, 6.2), mats.gunmetal);
  hoistColumn.add(shaft);

  for (const sx of [-2.4, 2.4]) {
    const ram = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 20.0, 10), mats.chrome);
    ram.position.set(sx, 0, 3.25);
    hoistColumn.add(ram);
  }

  const headClamp = new THREE.Mesh(new THREE.BoxGeometry(9.6, 2.6, 8.8), mats.yellowInd);
  headClamp.position.set(0, -9.8, 0);
  hoistColumn.add(headClamp);

  // Corner amber work floodlights under bridge trolley
  for (const sx of [-4.2, 4.2]) {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.5, 1.1), mats.amberGlow);
    lamp.position.set(sx, -5.9, 4.6);
    trolleyGroup.add(lamp);
  }

  tagInteractive(root, { type: "bridge", id });

  return { root, trolleyGroup, hoistColumn, id };
}

// ── 3. ELYSIUM 45-DEGREE INCLINED AUTOMATED YELLOW PLATFORM ELEVATOR (UNMANNED CARGO ONLY!) ──
export function createInclined45Elevator(mats, sideSign = -1, id = "elev-1") {
  const root = new THREE.Group();

  // Heavy Inclined Twin Steel Guide Tracks climbing diagonally at 45° up the Mega-Wall!
  const trackLen = 64;
  const trackGroup = new THREE.Group();
  trackGroup.rotation.z = sideSign * (Math.PI * 0.25);
  root.add(trackGroup);

  for (const sz of [-5.8, 5.8]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(2.2, trackLen, 1.8), mats.charcoal);
    rail.position.set(0, trackLen * 0.5, sz);
    trackGroup.add(rail);
  }
  // Cross-ties along the 45° elevator shaft
  for (let y = 4; y < trackLen; y += 6.5) {
    const tie = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 13.0), mats.gunmetal);
    tie.position.set(0, y, 0);
    trackGroup.add(tie);
  }

  // Horizontal Level Heavy Yellow-Rimmed Elevator Platform Carriage (slides diagonally along the 45° rails!)
  const platformGroup = new THREE.Group();
  root.add(platformGroup);

  const deck = new THREE.Mesh(new THREE.BoxGeometry(18.5, 2.2, 14.5), mats.charcoal);
  platformGroup.add(deck);

  // Iconic Elysium thick beveled industrial yellow perimeter frame + safety bumper lights
  for (const sz of [-7.4, 7.4]) {
    const rim = new THREE.Mesh(new THREE.BoxGeometry(19.2, 2.8, 1.1), mats.yellowInd);
    rim.position.set(0, 0.4, sz);
    platformGroup.add(rim);
  }
  for (const sx of [-9.4, 9.4]) {
    const rim = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.8, 15.6), mats.yellowInd);
    rim.position.set(sx, 0.4, 0);
    platformGroup.add(rim);
  }

  // Strictly UNMANNED Heavy Armored Industrial Reactor / Hull Modules strapped onto the platform!
  for (const mx of [-4.2, 4.2]) {
    const mod = new THREE.Mesh(new THREE.BoxGeometry(6.4, 4.8, 9.2), mats.hullMetal);
    mod.position.set(mx, 3.5, 0);
    platformGroup.add(mod);

    const clamp = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.9, 1.6), mats.yellowInd);
    clamp.position.set(mx, 5.9, 0);
    platformGroup.add(clamp);
  }

  // Corner flashing amber transport beacons
  for (const sx of [-8.8, 8.8]) {
    for (const sz of [-6.8, 6.8]) {
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.7, 8), mats.amberGlow);
      lamp.position.set(sx, 2.1, sz);
      platformGroup.add(lamp);
    }
  }

  tagInteractive(root, { type: "elevator", id });

  return {
    id,
    root,
    platformGroup,
    sideSign,
    progress: 0.35, // 0..1 along the 45° track
    targetProgress: 0.85,
    autoCycle: true,
  };
}

// ── 4. FRANK HONG COLOSSAL SUSPENDED AEROSPACE / STARSHIP MEGA-HULL ASSEMBLY UNIT (108m LONG!) ──
export function createMegaHullAssemblyUnit(mats) {
  const g = new THREE.Group();

  // Heavy Crimson & Gunmetal Shipyard Assembly Cradle Frame + Elevated Crimson Robot Rail Tracks!
  const cradleBase = new THREE.Mesh(new THREE.BoxGeometry(34, 2.2, 112), mats.charcoal);
  cradleBase.position.set(0, 1.1, 0);
  g.add(cradleBase);

  for (const sx of [-1, 1]) {
    // Signature Frank Hong bright crimson-red elevated robot track rails running along both sides of the mega-hull!
    const redRail = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.6, 112), mats.kukaRed);
    redRail.position.set(sx * 16.5, 3.4, 0);
    g.add(redRail);

    // Angled heavy cradle support stanchions cradling the giant hull belly
    for (let z = -46; z <= 46; z += 18.4) {
      const prop = new THREE.Mesh(new THREE.BoxGeometry(3.2, 11.5, 2.8), mats.gunmetal);
      prop.position.set(sx * 11.5, 6.5, z);
      prop.rotation.z = sx * 0.24;
      g.add(prop);
    }
  }

  // THE HERO 108m FACETED SILVER-GUNMETAL MEGA-HULL FUSELAGE UNDER CONSTRUCTION!
  const hullGroup = new THREE.Group();
  hullGroup.position.set(0, 16.5, 0);
  g.add(hullGroup);

  // Aft & Forward Massive Faceted Armored Sections (Octagonal tapered aerospace profile!)
  const aftHull = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 13.8, 42, 8), mats.hullMetal);
  aftHull.rotation.x = Math.PI * 0.5;
  aftHull.rotation.z = Math.PI / 8;
  aftHull.scale.set(1.18, 1.0, 0.72);
  aftHull.position.set(0, 1.2, -32);
  hullGroup.add(aftHull);

  const fwdHull = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 11.8, 38, 8), mats.hullMetal);
  fwdHull.rotation.x = Math.PI * 0.5;
  fwdHull.rotation.z = Math.PI / 8;
  fwdHull.scale.set(1.15, 1.0, 0.72);
  fwdHull.position.set(0, 0.8, 34);
  hullGroup.add(fwdHull);

  // Exposed Mid-Section Open Structural Rib Bay (where Crimson KUKA Robots are actively welding!)
  const spineCore = new THREE.Mesh(new THREE.BoxGeometry(10.5, 7.5, 32), mats.charcoal);
  spineCore.position.set(0, 0.5, 1);
  hullGroup.add(spineCore);

  for (let z = -12; z <= 14; z += 5.2) {
    const ribFrame = new THREE.Mesh(new THREE.TorusGeometry(10.6, 0.85, 8, 8), mats.gunmetal);
    ribFrame.scale.set(1.15, 0.75, 1.0);
    ribFrame.position.set(0, 1.0, z);
    hullGroup.add(ribFrame);
  }

  // Interior work floodlights glowing crisply inside the exposed mega-hull skeleton!
  for (const lz of [-8, 8]) {
    const workStrip = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.45, 0.8), mats.whiteGlow);
    workStrip.position.set(0, 5.2, lz);
    hullGroup.add(workStrip);
  }

  // Massive Frank-Hong Yellow Articulated Overhead Grapple Clamp Arms gripping the mega-hull from above!
  for (const cz of [-28, 12, 36]) {
    for (const sx of [-1, 1]) {
      const hanger = new THREE.Mesh(new THREE.BoxGeometry(2.2, 32, 3.2), mats.charcoal);
      hanger.position.set(sx * 16.5, 29, cz);
      hullGroup.add(hanger);

      const clampArm = new THREE.Mesh(new THREE.BoxGeometry(2.0, 14.5, 2.4), mats.yellowInd);
      clampArm.position.set(sx * 12.2, 11.5, cz);
      clampArm.rotation.z = sx * -0.46;
      hullGroup.add(clampArm);
    }
  }

  return g;
}

// ── 5. FRANK HONG STACKED SAFETY-YELLOW INDUSTRIAL STAIR & CATWALK TOWER ──
export function createYellowStairTower(mats, levels = 5) {
  const g = new THREE.Group();
  const levelH = 7.2;
  const totalH = levels * levelH;

  // 4 Vertical Steel Lattice Columns
  for (const sx of [-3.6, 3.6]) {
    for (const sz of [-4.2, 4.2]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.55, totalH, 0.55), mats.charcoal);
      post.position.set(sx, totalH * 0.5, sz);
      g.add(post);
    }
  }

  for (let i = 1; i <= levels; i++) {
    const y = i * levelH;
    // Grated Catwalk Deck Platform
    const landing = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.42, 9.0), mats.gunmetal);
    landing.position.set(0, y, 0);
    g.add(landing);

    // Iconic Bright Safety-Yellow Perimeter Handrails!
    for (const railY of [y + 0.9, y + 1.7]) {
      const frontRail = new THREE.Mesh(new THREE.BoxGeometry(7.9, 0.14, 0.14), mats.yellowRail);
      frontRail.position.set(0, railY, 4.4);
      g.add(frontRail);
      const backRail = new THREE.Mesh(new THREE.BoxGeometry(7.9, 0.14, 0.14), mats.yellowRail);
      backRail.position.set(0, railY, -4.4);
      g.add(backRail);
      const sideRail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 8.9), mats.yellowRail);
      sideRail.position.set(-3.9, railY, 0);
      g.add(sideRail);
    }

    // Zig-Zag Angled Stair Flight connecting levels
    const flight = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.35, 9.8), mats.yellowRail);
    flight.position.set(i % 2 === 0 ? -1.4 : 1.4, y - levelH * 0.5, 0);
    flight.rotation.x = i % 2 === 0 ? 0.68 : -0.68;
    g.add(flight);
  }

  return g;
}

// ── 6. HEAVY 4-COLUMN HYDRAULIC DROP-FORGE STAMPING PRESS (CLICKABLE!) ──
export function createHeavyForgePress(mats, id = "press-1") {
  const root = new THREE.Group();
  const h = 24;

  const anvil = new THREE.Mesh(new THREE.BoxGeometry(16, 3.2, 12), mats.charcoal);
  anvil.position.set(0, 1.6, 0);
  root.add(anvil);

  for (const sx of [-6.4, 6.4]) {
    for (const sz of [-4.2, 4.2]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.82, h, 14), mats.chrome);
      col.position.set(sx, h * 0.5, sz);
      root.add(col);
    }
  }

  const crown = new THREE.Mesh(new THREE.BoxGeometry(17.5, 4.6, 12.6), mats.charcoal);
  crown.position.set(0, h - 1.2, 0);
  root.add(crown);

  const trim = new THREE.Mesh(new THREE.BoxGeometry(17.8, 1.2, 12.9), mats.yellowInd);
  trim.position.set(0, h - 3.6, 0);
  root.add(trim);

  const ramGroup = new THREE.Group();
  ramGroup.position.set(0, 14, 0);
  root.add(ramGroup);

  const ramHead = new THREE.Mesh(new THREE.BoxGeometry(12.2, 3.8, 8.6), mats.gunmetal);
  ramGroup.add(ramHead);
  const ramSkirt = new THREE.Mesh(new THREE.BoxGeometry(12.5, 1.0, 8.9), mats.yellowInd);
  ramSkirt.position.set(0, -1.5, 0);
  ramGroup.add(ramSkirt);

  const drivePiston = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 14, 14), mats.chrome);
  drivePiston.position.set(0, 7.5, 0);
  ramGroup.add(drivePiston);

  const hotSlab = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.65, 5.4), mats.moltenMetal);
  hotSlab.position.set(0, 3.45, 0);
  root.add(hotSlab);

  const forgeLight = new THREE.PointLight(0xff6e18, 90, 42, 1.5);
  forgeLight.position.set(0, 5.5, 0);
  root.add(forgeLight);

  tagInteractive(root, { type: "press", id });

  return { id, root, ramGroup, forgeLight, phase: 0, wasDown: false, forcedSlam: 0 };
}

// ── 7. UNMANNED AUTOMATED INDUSTRIAL CARGO AGV SHUTTLE (ZERO PEOPLE!) ──
export function createAutomatedCargoAGV(mats) {
  const g = new THREE.Group();

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.95, 8.8), mats.charcoal);
  chassis.position.set(0, 0.72, 0);
  g.add(chassis);

  const bumper = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.35, 9.0), mats.yellowInd);
  bumper.position.set(0, 0.48, 0);
  g.add(bumper);

  // Heavy Titanium Hull Plate / Turbine Crate Cargo carried autonomously!
  const cargo = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.2, 6.4), mats.hullMetal);
  cargo.position.set(0, 2.25, 0);
  g.add(cargo);

  // Front/Rear LiDAR laser scanner strips & amber autonomous strobe
  for (const sz of [-4.52, 4.52]) {
    const lidar = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.22, 0.14), mats.whiteGlow);
    lidar.position.set(0, 0.82, sz);
    g.add(lidar);
  }
  const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.45, 8), mats.amberGlow);
  beacon.position.set(0, 3.55, 2.6);
  g.add(beacon);

  return g;
}
