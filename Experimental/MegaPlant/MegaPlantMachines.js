import * as THREE from "three";

/*==========================================================================================================================================
  GIANT MEGA-PLANT — CAD-GRADE ENGINEERED MACHINES, ROBOTS, SCULPTED STARSHIP HULLS & 45° ELEVATORS (ZERO PEOPLE!)
  Every assembly has real structural supports, bolted baseplates, flanged rail wheels, handrails, hydraulic cylinders & zero overlaps:
    1. createKukaWeldingRobot       -> Precision 6-axis KUKA KR-9000 arm with exact analytical IK dimensions + molten weld hotspot + laser scanner
    2. createMegaHullAssemblyUnit   -> 116m sculpted multi-tier faceted starship fuselage (ExtrudeGeometry) + open rib bay + exact weld seam tracks
    3. createElysiumBridgeCrane     -> 132m-span yellow "40" double-girder bridge crane with flanged rail wheels & working cargo grapple hoist
    4. createInclined45Elevator     -> Elysium 45°-sloped twin-rail cargo lift with lower & upper docks flush with the 45° mega-wall
    5. createHeavyForgePressCell    -> Complete automated 4-column hydraulic press + powered roller conveyors + glowing stamped plates + finishing robot
    6. createYellowStairTower       -> Real individual stair treads, stringers, landings, handrails & physical upper mezzanine access bridge
    7. createAutomatedCargoAGV      -> 8-wheel unmanned heavy industrial transporter with LiDAR domes & strapped titanium hull plates
    8. createMovableCoreModule      -> Heavy armored starship reactor/dorsal module lifted & transferred by Bridge Crane "40A"
==========================================================================================================================================*/

function createCableHose(points, radius, mat) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  return new THREE.Mesh(new THREE.TubeGeometry(curve, 14, radius, 8, false), mat);
}

function tagInteractive(obj, meta) {
  obj.traverse((child) => {
    if (child.isMesh) child.userData.interactive = meta;
  });
}

// Helper: Extruded 2D closed profile centered along Z
function extrudeCentered(pts, depth, bevel = 0.25) {
  const shape = new THREE.Shape();
  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], pts[i][1]);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -depth * 0.5);
  return geo;
}

// ── 1. PRECISION 6-AXIS CRIMSON KUKA KR-9000 WELDING & FINISHING ROBOT (EXACT IK KINEMATICS!) ──
export function createKukaWeldingRobot(mats, id, opts = {}) {
  const railMounted = opts.railMounted !== false;
  const scale = opts.scale || 1.0;

  // Exact kinematic lengths (unscaled local units; scaled cleanly via opts.scale if press-cell mounted)
  const L1 = 6.2;
  const L2 = 7.4; // forearm (5.2) + wrist & plasma torch nozzle tip (2.2)
  const baseY = 2.1;
  const shoulderLocalY = 1.35;
  const shoulderLocalZ = 0.45;

  const root = new THREE.Group();
  root.scale.setScalar(scale);

  // Sliding Linear-Rail Bogie Carriage OR Bolted Floor Pedestal
  const carriage = new THREE.Group();
  root.add(carriage);

  if (railMounted) {
    // 4 machined steel linear rail guide shoes gripping the dual chrome tracks at y = 0
    for (const sx of [-1.65, 1.65]) {
      for (const sz of [-1.1, 1.1]) {
        const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.52, 0.72), mats.charcoal);
        shoe.position.set(sx, 0.26, sz);
        carriage.add(shoe);
      }
    }
    const sledPlate = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.58, 3.3), mats.kukaRed);
    sledPlate.position.set(0, 0.78, 0);
    carriage.add(sledPlate);

    // Yellow hazard end bumpers on sled
    for (const sx of [-2.28, 2.28]) {
      const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.52, 3.1), mats.hazard);
      bumper.position.set(sx, 0.78, 0);
      carriage.add(bumper);
    }

    // Servo drive motor housing & rear cable drag-chain riser
    const servoDrive = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.25, 12), mats.gunmetal);
    servoDrive.rotation.z = Math.PI * 0.5;
    servoDrive.position.set(1.4, 1.15, -1.35);
    carriage.add(servoDrive);
  } else {
    // Heavy octagonal bolted concrete/steel floor plinth for press-cell robots
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 2.15, 1.05, 8), mats.charcoal);
    plinth.position.set(0, 0.525, 0);
    carriage.add(plinth);
    const flange = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.65, 0.16, 16), mats.gunmetal);
    flange.position.set(0, 1.08, 0);
    carriage.add(flange);
  }

  // Heavy cylindrical rotary pedestal base
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 1.58, 1.08, 16), mats.charcoal);
  pedestal.position.set(0, 1.56, 0);
  carriage.add(pedestal);

  // Subtle status ring showing interactive mode (Green=Auto, Cyan=Overdrive, Amber=Inspect, Red=Overload)
  const modeRingMat = new THREE.MeshStandardMaterial({
    color: "#22c55e",
    emissive: "#22c55e",
    emissiveIntensity: 3.4,
  });
  const modeRing = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.09, 8, 24), modeRingMat);
  modeRing.rotation.x = Math.PI * 0.5;
  modeRing.position.set(0, 1.98, 0);
  carriage.add(modeRing);

  // ── AXIS 1: Base Yaw Turret ──
  const baseYaw = new THREE.Group();
  baseYaw.position.set(0, baseY, 0);
  carriage.add(baseYaw);

  const turretCore = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.55, 2.35), mats.kukaRed);
  turretCore.position.set(0, 0.78, 0.15);
  baseYaw.add(turretCore);

  // Rear counterbalance cylinder & hydraulic accumulator pack
  const counterweight = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 2.15, 14), mats.charcoal);
  counterweight.rotation.z = Math.PI * 0.5;
  counterweight.position.set(0, 0.92, -1.25);
  baseYaw.add(counterweight);

  // ── AXIS 2: Shoulder Pitch Pivot (Link 1 extends strictly along local +Y by L1 = 6.2) ──
  const shoulderPitch = new THREE.Group();
  shoulderPitch.position.set(0, shoulderLocalY, shoulderLocalZ);
  baseYaw.add(shoulderPitch);

  const shoulderDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 2.65, 16), mats.charcoal);
  shoulderDrum.rotation.z = Math.PI * 0.5;
  shoulderPitch.add(shoulderDrum);

  // Dual ribbed cast-iron crimson lower boom cheeks + recessed truss web + dual hydraulic pistons!
  for (const s of [-1, 1]) {
    const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.46, L1, 1.28), mats.kukaRed);
    cheek.position.set(s * 0.72, L1 * 0.5, 0);
    shoulderPitch.add(cheek);

    const cylBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 2.4, 10), mats.gunmetal);
    cylBarrel.position.set(s * 1.1, 1.4, -0.62);
    cylBarrel.rotation.x = 0.14;
    shoulderPitch.add(cylBarrel);

    const cylRod = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.5, 10), mats.chrome);
    cylRod.position.set(s * 1.1, 3.1, -0.35);
    cylRod.rotation.x = 0.14;
    shoulderPitch.add(cylRod);
  }
  const boomWeb = new THREE.Mesh(new THREE.BoxGeometry(0.98, L1 * 0.84, 0.72), mats.charcoal);
  boomWeb.position.set(0, L1 * 0.5, 0);
  shoulderPitch.add(boomWeb);

  // Looping power/shielding-gas flex cable dress pack
  shoulderPitch.add(
    createCableHose(
      [
        [0.85, 0.35, -0.82],
        [1.45, 3.1, -1.45],
        [0.85, L1 - 0.3, -0.55],
      ],
      0.13,
      mats.hoseBlack
    )
  );

  // ── AXIS 3: Elbow Pitch Turret (Link 2 + Torch extends strictly along local +Y by L2 = 7.4) ──
  const elbowPitch = new THREE.Group();
  elbowPitch.position.set(0, L1, 0);
  shoulderPitch.add(elbowPitch);

  const elbowDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.84, 2.25, 16), mats.charcoal);
  elbowDrum.rotation.z = Math.PI * 0.5;
  elbowPitch.add(elbowDrum);

  const rearServoBox = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.48, 1.42), mats.kukaRed);
  rearServoBox.position.set(0, -1.05, -0.25);
  elbowPitch.add(rearServoBox);

  // Tapered tubular crimson forearm casting along +Y (0 .. 5.2m)
  const forearmLen = 5.2;
  const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.68, forearmLen, 12), mats.kukaRed);
  forearm.position.set(0, forearmLen * 0.5, 0);
  elbowPitch.add(forearm);

  // Forearm reinforcement collar + shielding gas conduit
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.6, 0.65, 12), mats.gunmetal);
  collar.position.set(0, 1.8, 0);
  elbowPitch.add(collar);

  elbowPitch.add(
    createCableHose(
      [
        [-0.55, 0.2, -0.55],
        [-0.78, 2.7, -0.5],
        [-0.32, forearmLen, -0.18],
      ],
      0.09,
      mats.hoseBlack
    )
  );

  // ── AXIS 4/5: Articulated Wrist + Plasma Welding Torch extending from y = 5.2 to tip y = L2 (7.4) ──
  const wrist = new THREE.Group();
  wrist.position.set(0, forearmLen, 0);
  elbowPitch.add(wrist);

  const wristBall = new THREE.Mesh(new THREE.SphereGeometry(0.48, 12, 10), mats.charcoal);
  wrist.add(wristBall);

  const torchHead = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.25, 0.68), mats.gunmetal);
  torchHead.position.set(0, 0.72, 0);
  wrist.add(torchHead);

  const copperNozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.22, 0.92, 10), mats.chrome);
  copperNozzle.position.set(0, 1.74, 0);
  wrist.add(copperNozzle);

  // Exact nozzle tip marker at y = 2.2 (so total L2 = 5.2 + 2.2 = 7.4!)
  const tipMarker = new THREE.Object3D();
  tipMarker.position.set(0, 2.2, 0);
  wrist.add(tipMarker);

  // Blinding cyan plasma arc flare + dynamic point light right at nozzle tip
  const arcSphere = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), mats.arcGlow);
  arcSphere.position.set(0, 2.22, 0);
  arcSphere.visible = false;
  wrist.add(arcSphere);

  const arcLight = new THREE.PointLight(0x70e0ff, 0, 38, 1.5);
  arcLight.position.set(0, 2.35, 0);
  wrist.add(arcLight);

  // Green diagnostic laser scan cone (visible ONLY during "inspect" mode!)
  const laserMat = new THREE.MeshBasicMaterial({
    color: 0x22ff88,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const laserCone = new THREE.Mesh(new THREE.ConeGeometry(1.6, 5.5, 16, 1, true), laserMat);
  laserCone.rotation.x = Math.PI; // Apex at tip, flaring outward along +Y
  laserCone.position.set(0, 2.2 + 2.75, 0);
  laserCone.visible = false;
  wrist.add(laserCone);

  tagInteractive(root, { type: "robot", id, label: `KUKA Robot ${id} (Cycle Mode)` });

  return {
    id,
    root,
    carriage,
    baseYaw,
    shoulderPitch,
    elbowPitch,
    wrist,
    tipMarker,
    arcSphere,
    arcLight,
    laserCone,
    modeRingMat,
    dims: {
      scale,
      baseY,
      shoulderY: baseY + shoulderLocalY,
      shoulderForward: shoulderLocalZ,
      L1,
      L2,
    },
    mode: "auto", // "auto" | "overdrive" | "inspect" | "overload" | "estop"
  };
}

// ── 2. FRANK HONG SCULPTED 116m STARSHIP MEGA-HULL ASSEMBLY BAY (EXACT WELD SEAMS, ZERO OVERLAPS!) ──
export function createMegaHullAssemblyUnit(mats, bayCode = "BAY-01") {
  const g = new THREE.Group();
  g.name = `StarshipBay_${bayCode}`;

  // ── A. Heavy Drydock Foundation Base & 6 Bolted Keel Cradle Piers (Y = 0 .. 8.2m, |X| <= 11.2m) ──
  const dockDeck = new THREE.Mesh(new THREE.BoxGeometry(26.0, 0.36, 118), mats.charcoal);
  dockDeck.position.set(0, 0.18, 0);
  g.add(dockDeck);

  // Hazard safety perimeter strips around drydock cradle
  for (const sx of [-13.1, 13.1]) {
    const curb = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.22, 118), mats.hazard);
    curb.position.set(sx, 0.11, 0);
    g.add(curb);
  }

  for (const pz of [-46, -28, -10, 10, 28, 46]) {
    // Concrete/steel drydock keel saddle cradle cleanly gripping the ventral hull belly (y = 0.36 .. 8.2m)
    const pierBase = new THREE.Mesh(new THREE.BoxGeometry(16.5, 2.4, 3.8), mats.charcoal);
    pierBase.position.set(0, 1.56, pz);
    g.add(pierBase);

    for (const sx of [-1, 1]) {
      const stanchion = new THREE.Mesh(new THREE.BoxGeometry(2.4, 6.2, 3.0), mats.gunmetal);
      stanchion.position.set(sx * 5.6, 5.2, pz);
      stanchion.rotation.z = sx * 0.22;
      g.add(stanchion);

      const pad = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.85, 3.4), mats.yellowInd);
      pad.position.set(sx * 5.0, 8.2, pz);
      pad.rotation.z = sx * 0.28;
      g.add(pad);
    }
  }

  // ── B. Dedicated Elevated Crimson Robot Linear-Track Gantries (|X| = 17.5m, Y = 0 .. 3.5m, Z = -56..+56) ──
  for (const sx of [-1, 1]) {
    const railX = sx * 17.5;
    // Heavy bolted support legs every 14m anchored cleanly to floor y = 0
    for (let z = -56; z <= 56; z += 14) {
      const foot = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.35, 2.2), mats.charcoal);
      foot.position.set(railX, 0.175, z);
      g.add(foot);

      const post = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.1, 1.4), mats.gunmetal);
      post.position.set(railX, 1.4, z);
      g.add(post);
    }

    // Main continuous crimson box-beam robot gantry bed (y = 2.45 .. 3.35)
    const redBeam = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.92, 114), mats.kukaRed);
    redBeam.position.set(railX, 2.88, 0);
    g.add(redBeam);

    // Twin precision-machined chrome linear guide rails ON TOP (y = 3.35 .. 3.55)
    for (const rx of [-1.1, 1.1]) {
      const steelRail = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 113), mats.chrome);
      steelRail.position.set(railX + rx, 3.45, 0);
      g.add(steelRail);
    }

    // Physical hydraulic end-stop buffers at Z = ±56.8
    for (const ez of [-56.8, 56.8]) {
      const stop = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.9, 0.65), mats.hazard);
      stop.position.set(railX, 3.65, ez);
      g.add(stop);
    }
  }

  // ── C. THE SCULPTED 116m FACETED AEROSPACE STARSHIP MEGA-HULL (|X| <= 11.8m, Y = 8.0 .. 25.5m) ──
  const hullGroup = new THREE.Group();
  g.add(hullGroup);

  // 1. Aft Reactor & Twin Engine Nacelle Section (Z = -56 .. -22m)
  const aftProfile = [
    [-7.4, 8.2],
    [7.4, 8.2],
    [11.6, 12.2],
    [11.6, 18.6],
    [7.8, 23.6],
    [-7.8, 23.6],
    [-11.6, 18.6],
    [-11.6, 12.2],
  ];
  const aftHull = new THREE.Mesh(extrudeCentered(aftProfile, 34, 0.4), mats.hullMetal);
  aftHull.position.set(0, 0, -39);
  hullGroup.add(aftHull);

  // Stepped dorsal armor spine atop aft hull
  const dorsalSpine = new THREE.Mesh(new THREE.BoxGeometry(8.8, 2.2, 32), mats.gunmetal);
  dorsalSpine.position.set(0, 24.4, -38);
  hullGroup.add(dorsalSpine);

  // Twin colossal armored rear thruster cowlings + glowing stator nozzle rings at Z = -56.5
  for (const sx of [-5.2, 5.2]) {
    const nacelle = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 4.1, 8.5, 12), mats.charcoal);
    nacelle.rotation.x = Math.PI * 0.5;
    nacelle.position.set(sx, 15.2, -56.5);
    hullGroup.add(nacelle);

    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.35, 8, 18), mats.gunmetal);
    innerRing.position.set(sx, 15.2, -60.5);
    hullGroup.add(innerRing);
  }

  // 2. EXPOSED MID-HULL STRUCTURAL RIB ASSEMBLY BAY (Z = -22 .. +22m) — ACTIVE ROBOT WELDING ZONE!
  // Central structural spine box & pressurized deck core
  const coreSpine = new THREE.Mesh(new THREE.BoxGeometry(10.8, 7.6, 44), mats.charcoal);
  coreSpine.position.set(0, 15.4, 0);
  hullGroup.add(coreSpine);

  // Ventral armored keel belly tray connecting aft & forward hulls cleanly
  const ventralKeel = new THREE.Mesh(new THREE.BoxGeometry(14.8, 2.0, 44.5), mats.hullMetal);
  ventralKeel.position.set(0, 9.1, 0);
  hullGroup.add(ventralKeel);

  // Dorsal structural spine girder
  const dorsalKeel = new THREE.Mesh(new THREE.BoxGeometry(10.4, 1.8, 44.5), mats.hullMetal);
  dorsalKeel.position.set(0, 22.8, 0);
  hullGroup.add(dorsalKeel);

  // 9 Heavy Sculpted Octagonal Titanium Bulkhead Ribs spaced cleanly every 5.0m (Z = -20 .. +20)
  for (let z = -20; z <= 20; z += 5.0) {
    // Left & Right structural C-frame side ribs spanning cleanly from ventral keel (y=9.1) to dorsal keel (y=22.8)
    for (const sx of [-1, 1]) {
      const lowerDiag = new THREE.Mesh(new THREE.BoxGeometry(1.1, 5.6, 1.15), mats.gunmetal);
      lowerDiag.position.set(sx * 9.3, 10.9, z);
      lowerDiag.rotation.z = sx * -0.68;
      hullGroup.add(lowerDiag);

      const vertRib = new THREE.Mesh(new THREE.BoxGeometry(1.15, 7.2, 1.2), mats.gunmetal);
      vertRib.position.set(sx * 11.1, 15.5, z);
      hullGroup.add(vertRib);

      const upperDiag = new THREE.Mesh(new THREE.BoxGeometry(1.1, 6.2, 1.15), mats.gunmetal);
      upperDiag.position.set(sx * 8.6, 20.6, z);
      upperDiag.rotation.z = sx * 0.68;
      hullGroup.add(upperDiag);
    }
  }

  // Longitudinal side armor stringer rails & partially installed outer titanium armor plates (Frank Hong mid-build look!)
  for (const sx of [-1, 1]) {
    for (const sy of [12.4, 18.6]) {
      const stringer = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.72, 44), mats.chrome);
      stringer.position.set(sx * 11.45, sy, 0);
      hullGroup.add(stringer);
    }

    // Half-installed outer flank armor plates leaving exposed glowing weld seams for the KUKA robots!
    for (const pz of [-15, 5]) {
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.62, 6.4, 9.6), mats.hullMetal);
      plate.position.set(sx * 11.8, 15.5, pz);
      hullGroup.add(plate);
    }
  }

  // Interior overhead linear LED assembly work lights inside the open mid-hull rib bay!
  for (const lz of [-12, 0, 12]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.35, 0.65), mats.whiteGlow);
    strip.position.set(0, 21.6, lz);
    hullGroup.add(strip);
  }

  // 3. Forward Faceted Stealth-Aerospace Prow & Recessed Flight-Deck Sensor Canopy (Z = +22 .. +56m)
  const fwdMidProfile = [
    [-7.0, 8.4],
    [7.0, 8.4],
    [11.2, 12.2],
    [10.8, 18.2],
    [6.6, 22.8],
    [-6.6, 22.8],
    [-10.8, 18.2],
    [-11.2, 12.2],
  ];
  const fwdMid = new THREE.Mesh(extrudeCentered(fwdMidProfile, 18, 0.35), mats.hullMetal);
  fwdMid.position.set(0, 0, 31);
  hullGroup.add(fwdMid);

  const prowProfile = [
    [-4.8, 9.2],
    [4.8, 9.2],
    [8.2, 12.6],
    [7.4, 17.2],
    [4.2, 20.6],
    [-4.2, 20.6],
    [-7.4, 17.2],
    [-8.2, 12.6],
  ];
  const prow = new THREE.Mesh(extrudeCentered(prowProfile, 16, 0.35), mats.hullMetal);
  prow.position.set(0, 0, 48);
  hullGroup.add(prow);

  // Recessed armored flight-deck canopy frame with structural mullions on dorsal prow!
  const canopyFrame = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.2, 7.6), mats.charcoal);
  canopyFrame.position.set(0, 21.8, 37.5);
  canopyFrame.rotation.x = 0.24;
  hullGroup.add(canopyFrame);

  // ── D. 4 Freestanding Yellow Overhead Hull-Clamp Portal Arches (STRICTLY Y <= 41.2m — 10.4m BELOW Bridge Crane!) ──
  // Placed at Z = -46, -16, +16, +46 with columns at |X| = 20.8m (CLEAR of robot rail at 17.5m AND AGV highway at 24.5m!)
  for (const cz of [-46, -16, 16, 46]) {
    for (const sx of [-1, 1]) {
      // Vertical steel H-column anchored to floor at |X| = 20.8m
      const colFoot = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.5, 2.6), mats.charcoal);
      colFoot.position.set(sx * 20.8, 0.25, cz);
      g.add(colFoot);

      const col = new THREE.Mesh(new THREE.BoxGeometry(1.5, 39.2, 1.8), mats.charcoal);
      col.position.set(sx * 20.8, 20.1, cz);
      g.add(col);

      // Articulated Frank-Hong yellow overhead hydraulic hull-clamp arm gripping upper hull bevel cleanly!
      const clampArm = new THREE.Mesh(new THREE.BoxGeometry(1.4, 13.5, 1.9), mats.yellowInd);
      clampArm.position.set(sx * 12.8, 29.2, cz);
      clampArm.rotation.z = sx * -0.42;
      g.add(clampArm);

      const clampPad = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.1, 2.6), mats.charcoal);
      clampPad.position.set(sx * 9.8, 23.8, cz);
      clampPad.rotation.z = sx * -0.58;
      g.add(clampPad);
    }

    // Overhead portal cross-beam at Y = 39.8m (top at 41.0m — 10.6m clear under bridge cranes!)
    const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(43.2, 2.2, 2.0), mats.gunmetal);
    crossBeam.position.set(0, 39.8, cz);
    g.add(crossBeam);

    const yellowAccent = new THREE.Mesh(new THREE.BoxGeometry(30.0, 0.65, 2.25), mats.yellowInd);
    yellowAccent.position.set(0, 38.7, cz);
    g.add(yellowAccent);
  }

  return g;
}

// ── 3. ELYSIUM 132m-SPAN YELLOW "40" BRIDGE CRANE WITH FLANGED WHEELS & WORKING CARGO HOIST! ──
export function createElysiumBridgeCrane(mats, spanWidth = 132, id = "BRIDGE-40A") {
  const root = new THREE.Group();
  // Convention: root.position.y sits EXACTLY at rail top height (Y = 51.6m)!
  // Flanged wheel bottoms touch y = 0 inside root!

  // ── A. Heavy End Rail Bogie Trucks with 4 Flanged Steel Crane Wheels Each Sitting Squarely on Rail Top (y = 0) ──
  for (const sx of [-1, 1]) {
    const ex = sx * (spanWidth * 0.5);
    const truck = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.6, 15.5), mats.charcoal);
    truck.position.set(ex, 2.2, 0);
    root.add(truck);

    const truckYellow = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.4, 15.8), mats.yellowInd);
    truckYellow.position.set(ex, 3.8, 0);
    root.add(truckYellow);

    // 4 visible steel flanged crane wheels per side (radius = 0.85, center y = 0.85 -> bottom EXACTLY y = 0!)
    for (const wz of [-5.8, -2.0, 2.0, 5.8]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.72, 16), mats.chrome);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(ex, 0.85, wz);
      root.add(wheel);
    }
  }

  // ── B. Twin Heavy Box-Truss Yellow Bridge Girders Spanning Full 132m Width (y = 1.6 .. 5.8m above rail) ──
  for (const sz of [-3.4, 3.4]) {
    const girder = new THREE.Mesh(new THREE.BoxGeometry(spanWidth - 2, 4.2, 1.75), mats.yellowInd);
    girder.position.set(0, 3.8, sz);
    root.add(girder);

    // Top steel trolley guide rail running along the inner top edge of each bridge girder
    const trolleyRail = new THREE.Mesh(new THREE.BoxGeometry(spanWidth - 10, 0.35, 0.35), mats.chrome);
    trolleyRail.position.set(0, 6.05, sz * 0.78);
    root.add(trolleyRail);
  }

  // Top steel-grated maintenance catwalk + yellow safety handrails running the full span
  const deck = new THREE.Mesh(new THREE.BoxGeometry(spanWidth - 10, 0.45, 5.2), mats.grate);
  deck.position.set(0, 5.95, 0);
  root.add(deck);

  for (const sz of [-4.4, 4.4]) {
    for (const ry of [6.9, 7.65]) {
      const hRail = new THREE.Mesh(new THREE.BoxGeometry(spanWidth - 12, 0.12, 0.12), mats.yellowRail);
      hRail.position.set(0, ry, sz);
      root.add(hRail);
    }
  }

  // Structural steel cross-diaphragms every 12m connecting twin girders
  for (let x = -spanWidth * 0.44; x <= spanWidth * 0.44; x += 12) {
    const brace = new THREE.Mesh(new THREE.BoxGeometry(0.85, 3.6, 5.6), mats.gunmetal);
    brace.position.set(x, 3.8, 0);
    root.add(brace);
  }

  // ── C. Iconic Elysium Central Traversing Vertical Telescoping Gantry Tower ("40") ──
  const trolleyGroup = new THREE.Group();
  trolleyGroup.position.set(0, 3.8, 0);
  root.add(trolleyGroup);

  const collar = new THREE.Mesh(new THREE.BoxGeometry(11.6, 8.8, 10.6), mats.yellowInd);
  trolleyGroup.add(collar);

  const upperGearTower = new THREE.Mesh(new THREE.BoxGeometry(7.2, 10.5, 7.2), mats.charcoal);
  upperGearTower.position.set(0, 9.2, 0);
  trolleyGroup.add(upperGearTower);

  // Corner floodlights under trolley housing
  for (const sx of [-4.4, 4.4]) {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.45, 1.1), mats.amberGlow);
    lamp.position.set(sx, -4.55, 4.0);
    trolleyGroup.add(lamp);
  }

  // Telescoping lower vertical grapple column (stows cleanly inside upper gear tower at +4.2m when transiting over Hull Bays!)
  const hoistColumn = new THREE.Group();
  hoistColumn.position.set(0, 4.2, 0);
  trolleyGroup.add(hoistColumn);

  const innerMast = new THREE.Mesh(new THREE.BoxGeometry(5.8, 15.0, 5.8), mats.gunmetal);
  innerMast.position.set(0, -3.5, 0);
  hoistColumn.add(innerMast);

  for (const sx of [-2.3, 2.3]) {
    const guideRod = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 16.0, 10), mats.chrome);
    guideRod.position.set(sx, -3.5, 3.05);
    hoistColumn.add(guideRod);
  }

  // Heavy Electromagnetic Cargo Grapple Spreader Beam at bottom of hoist column (local y = -11.6)
  const spreader = new THREE.Mesh(new THREE.BoxGeometry(14.6, 1.9, 7.8), mats.yellowInd);
  spreader.position.set(0, -11.6, 0);
  hoistColumn.add(spreader);

  for (const sx of [-6.6, 6.6]) {
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.2, 6.8), mats.charcoal);
    jaw.position.set(sx, -13.2, 0);
    hoistColumn.add(jaw);
  }

  // Mag-lock indicator beacon on spreader (lights bright cyan when holding a cargo module!)
  const magLockMat = new THREE.MeshStandardMaterial({
    color: "#f59e0b",
    emissive: "#f59e0b",
    emissiveIntensity: 3.5,
  });
  const magBeacon = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.55, 8.0), magLockMat);
  magBeacon.position.set(0, -11.6, 0);
  hoistColumn.add(magBeacon);

  // Anchor point where picked-up cargo attaches seamlessly below spreader
  const cargoAttach = new THREE.Object3D();
  cargoAttach.position.set(0, -14.8, 0);
  hoistColumn.add(cargoAttach);

  tagInteractive(root, { type: "bridge", id, label: `Bridge Crane ${id} (Toggle Auto/Manual)` });

  return { root, trolleyGroup, hoistColumn, magLockMat, cargoAttach, id };
}

// ── 4. ELYSIUM 45-DEGREE INCLINED AUTOMATED YELLOW CARGO ELEVATOR (FLUSH WITH 45° MEGA-WALL!) ──
export function createInclined45Elevator(mats, sideSign = -1, id = "ELEV-W1") {
  const root = new THREE.Group();
  // Local origin sits at floor level at |X| = 54.0m (exact toe of the 45° wall slope!).
  // Track climbs OUTWARD along the 45° wall face from (0, 0) to (sideSign * 22, 22)!
  const rise = 22.0;
  const trackLen = rise * Math.SQRT2; // 31.11m exact 45° hypotenuse!

  // ── A. Lower Floor Loading Dock (local x = -sideSign * 3.5, y = 0..1.4) ──
  const lowerDock = new THREE.Mesh(new THREE.BoxGeometry(5.5, 1.35, 15.0), mats.charcoal);
  lowerDock.position.set(-sideSign * 3.8, 0.675, 0);
  root.add(lowerDock);
  const lowerCurb = new THREE.Mesh(new THREE.BoxGeometry(5.7, 0.25, 15.2), mats.hazard);
  lowerCurb.position.set(-sideSign * 3.8, 1.38, 0);
  root.add(lowerCurb);

  // ── B. Upper Mezzanine Transfer Dock at Y = 22.0m (local x = sideSign * 22.0) ──
  const upperDock = new THREE.Mesh(new THREE.BoxGeometry(7.0, 1.5, 16.0), mats.charcoal);
  upperDock.position.set(sideSign * 24.5, rise - 0.75, 0);
  root.add(upperDock);
  const upperCurb = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.25, 16.2), mats.hazard);
  upperCurb.position.set(sideSign * 24.5, rise + 0.05, 0);
  root.add(upperCurb);

  // ── C. Heavy Twin 45° Steel Guideway I-Beams Anchored to Concrete Sloped Piers! ──
  const trackGroup = new THREE.Group();
  // Rotate so local +Y climbs along (sideSign * cos45, sin45) = outward & UP along the 45° wall!
  trackGroup.rotation.z = -sideSign * (Math.PI * 0.25);
  root.add(trackGroup);

  for (const sz of [-5.4, 5.4]) {
    const mainRail = new THREE.Mesh(new THREE.BoxGeometry(1.4, trackLen + 2.5, 1.25), mats.charcoal);
    mainRail.position.set(0, trackLen * 0.5, sz);
    trackGroup.add(mainRail);

    const runningFace = new THREE.Mesh(new THREE.BoxGeometry(0.28, trackLen + 2.5, 0.55), mats.chrome);
    runningFace.position.set(-sideSign * 0.78, trackLen * 0.5, sz);
    trackGroup.add(runningFace);
  }
  // Central toothed rack drive beam & cross-ties
  const rackBeam = new THREE.Mesh(new THREE.BoxGeometry(0.9, trackLen + 2.0, 1.4), mats.gunmetal);
  rackBeam.position.set(0, trackLen * 0.5, 0);
  trackGroup.add(rackBeam);

  for (let d = 2.5; d < trackLen; d += 4.5) {
    const tie = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.9, 12.2), mats.gunmetal);
    tie.position.set(0, d, 0);
    trackGroup.add(tie);
  }

  // Structural vertical support columns underneath the 45° guideway so NOTHING floats!
  for (const frac of [0.35, 0.72]) {
    const sx = sideSign * rise * frac;
    const sy = rise * frac;
    for (const sz of [-5.4, 5.4]) {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(1.5, sy, 1.5), mats.charcoal);
      strut.position.set(sx + sideSign * 0.6, sy * 0.5, sz);
      root.add(strut);
    }
  }

  // ── D. Horizontal Level Heavy Yellow-Rimmed Elysium Platform Carriage (Strictly Unmanned Reactor Cargo!) ──
  const platformGroup = new THREE.Group();
  root.add(platformGroup);

  // Under-deck angled bogie truss connecting level platform squarely to the 45° guide rails
  const bogieFrame = new THREE.Mesh(new THREE.BoxGeometry(6.8, 3.6, 11.4), mats.gunmetal);
  bogieFrame.position.set(sideSign * 1.4, -1.6, 0);
  bogieFrame.rotation.z = -sideSign * (Math.PI * 0.25);
  platformGroup.add(bogieFrame);

  // Main flat grated steel cargo deck (offset slightly inward so it sits cleanly ABOVE the 45° rails with zero clipping!)
  const deckX = -sideSign * 5.2;
  const deck = new THREE.Mesh(new THREE.BoxGeometry(13.0, 1.4, 13.6), mats.grate);
  deck.position.set(deckX, 0.85, 0);
  platformGroup.add(deck);

  // Signature Elysium thick beveled industrial yellow perimeter frame
  for (const sz of [-7.0, 7.0]) {
    const rim = new THREE.Mesh(new THREE.BoxGeometry(13.6, 1.9, 0.85), mats.yellowInd);
    rim.position.set(deckX, 1.05, sz);
    platformGroup.add(rim);
  }
  for (const sx of [-6.7, 6.7]) {
    const rim = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.9, 14.8), mats.yellowInd);
    rim.position.set(deckX + sx, 1.05, 0);
    platformGroup.add(rim);
  }

  // Strictly UNMANNED Heavy Armored Reactor & Hull Rib Modules strapped onto the platform
  for (const mz of [-3.4, 3.4]) {
    const mod = new THREE.Mesh(new THREE.BoxGeometry(8.6, 3.6, 4.6), mats.hullMetal);
    mod.position.set(deckX, 3.35, mz);
    platformGroup.add(mod);

    const strap = new THREE.Mesh(new THREE.BoxGeometry(8.9, 0.55, 1.0), mats.yellowInd);
    strap.position.set(deckX, 5.15, mz);
    platformGroup.add(strap);
  }

  // 4 corner amber safety beacons
  for (const sx of [-6.2, 6.2]) {
    for (const sz of [-6.4, 6.4]) {
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.55, 8), mats.amberGlow);
      lamp.position.set(deckX + sx, 2.25, sz);
      platformGroup.add(lamp);
    }
  }

  tagInteractive(root, { type: "elevator", id, label: `45° Cargo Lift ${id} (Dispatch)` });

  return {
    id,
    root,
    platformGroup,
    sideSign,
    rise,
    progress: 0.25,
    targetProgress: 0.88,
    autoCycle: true,
  };
}

// ── 5. COMPLETE AUTOMATED 4-COLUMN HYDRAULIC DROP-FORGE PRESS CELL + ROLLER CONVEYORS + FINISHING ROBOT! ──
export function createHeavyForgePressCell(mats, id = "PRESS-W1", sideSign = -1) {
  const root = new THREE.Group();
  const h = 21.5;

  // Heavy vibration-isolated floor foundation pad (13.5m × 30m)
  const foundation = new THREE.Mesh(new THREE.BoxGeometry(13.4, 0.45, 30.0), mats.charcoal);
  foundation.position.set(0, 0.225, 0);
  root.add(foundation);

  // Hazard border strips on foundation edges
  for (const sx of [-6.8, 6.8]) {
    const curb = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.25, 30.2), mats.hazard);
    curb.position.set(sx, 0.14, 0);
    root.add(curb);
  }

  // Lower Die Anvil Bolster Block
  const anvil = new THREE.Mesh(new THREE.BoxGeometry(11.6, 3.0, 9.6), mats.charcoal);
  anvil.position.set(0, 1.95, 0);
  root.add(anvil);

  // 4 Heavy Chrome Tie-Rod Columns with bolted collar nuts
  for (const sx of [-4.6, 4.6]) {
    for (const sz of [-3.5, 3.5]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.68, h, 14), mats.chrome);
      col.position.set(sx, h * 0.5 + 0.45, sz);
      root.add(col);

      const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.75, 6), mats.gunmetal);
      nut.position.set(sx, 3.65, sz);
      root.add(nut);
    }
  }

  // Upper Hydraulic Press Crown + Oil Reservoir Tank + Pressure Pipes
  const crown = new THREE.Mesh(new THREE.BoxGeometry(12.6, 4.2, 10.2), mats.charcoal);
  crown.position.set(0, h - 1.2, 0);
  root.add(crown);

  const trim = new THREE.Mesh(new THREE.BoxGeometry(12.9, 1.0, 10.5), mats.yellowInd);
  trim.position.set(0, h - 3.4, 0);
  root.add(trim);

  const oilTank = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 1.85, 5.2, 14), mats.gunmetal);
  oilTank.rotation.z = Math.PI * 0.5;
  oilTank.position.set(0, h + 2.1, -1.8);
  root.add(oilTank);

  // Sliding Hydraulic Ram Head with Chrome Guide Piston
  const ramGroup = new THREE.Group();
  ramGroup.position.set(0, 12.8, 0);
  root.add(ramGroup);

  const ramHead = new THREE.Mesh(new THREE.BoxGeometry(9.2, 3.4, 7.2), mats.gunmetal);
  ramGroup.add(ramHead);
  const ramSkirt = new THREE.Mesh(new THREE.BoxGeometry(9.5, 0.85, 7.5), mats.yellowInd);
  ramSkirt.position.set(0, -1.35, 0);
  ramGroup.add(ramSkirt);

  const drivePiston = new THREE.Mesh(new THREE.CylinderGeometry(1.28, 1.28, 12.5, 14), mats.chrome);
  drivePiston.position.set(0, 6.8, 0);
  ramGroup.add(drivePiston);

  // White-Hot Glowing Titanium Slab Inside Die Bolster!
  const hotSlab = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.58, 4.8), mats.moltenMetal);
  hotSlab.position.set(0, 3.74, 0);
  root.add(hotSlab);

  const forgeLight = new THREE.PointLight(0xff6e18, 90, 38, 1.5);
  forgeLight.position.set(0, 5.2, 0);
  root.add(forgeLight);

  // ── Powered In-Feed & Out-Feed Steel Roller Conveyor Tables (Z = -14.5..-5.2 and Z = +5.2..+14.5) ──
  const rollers = [];
  for (const dir of [-1, 1]) {
    // Side conveyor frame rails + support legs
    for (const sx of [-3.4, 3.4]) {
      const sideRail = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.72, 9.6), mats.yellowInd);
      sideRail.position.set(sx, 3.05, dir * 9.8);
      root.add(sideRail);

      for (const lz of [6.0, 13.6]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.48, 2.7, 0.48), mats.charcoal);
        leg.position.set(sx, 1.55, dir * lz);
        root.add(leg);
      }
    }
    // 7 individual machined steel rollers per table
    for (let i = 0; i < 7; i++) {
      const rz = dir * (5.8 + i * 1.32);
      const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 6.5, 10), mats.chrome);
      roller.rotation.z = Math.PI * 0.5;
      roller.position.set(0, 3.22, rz);
      root.add(roller);
      rollers.push(roller);
    }
  }

  // Incoming raw heated billet on in-feed conveyor (Z = -10.0) & freshly stamped ribbed armor plate on out-feed conveyor (Z = +10.0)!
  const inBillet = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.48, 4.0), mats.moltenMetal);
  inBillet.position.set(0, 3.7, -10.0);
  root.add(inBillet);

  const outPlate = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.46, 4.4), mats.hullMetal);
  outPlate.position.set(0, 3.68, 10.0);
  root.add(outPlate);

  tagInteractive(root, { type: "press", id, label: `Hydraulic Forge Press ${id} (Trigger Slam)` });

  return {
    id,
    root,
    ramGroup,
    forgeLight,
    rollers,
    outPlate,
    sideSign,
    phase: 0,
    wasDown: false,
    forcedSlam: 0,
  };
}

// ── 6. ARCHITECTURAL SAFETY-YELLOW STAIR TOWER WITH REAL STEPS & UPPER MEZZANINE BRIDGE! ──
export function createYellowStairTowerWithBridge(mats, sideSign = -1) {
  const g = new THREE.Group();
  const levels = 3;
  const totalH = 22.0; // Exact height of the Upper Mezzanine Catwalk Balcony!
  const levelH = totalH / levels; // 7.333m per floor

  // 4 Bolted Corner Structural Steel Columns (footprint: 7.4m X × 9.2m Z)
  for (const sx of [-3.5, 3.5]) {
    for (const sz of [-4.4, 4.4]) {
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.35, 0.95), mats.charcoal);
      foot.position.set(sx, 0.175, sz);
      g.add(foot);

      const post = new THREE.Mesh(new THREE.BoxGeometry(0.48, totalH + 1.4, 0.48), mats.charcoal);
      post.position.set(sx, (totalH + 1.4) * 0.5, sz);
      g.add(post);
    }
  }

  for (let i = 1; i <= levels; i++) {
    const y = i * levelH;
    const prevY = (i - 1) * levelH;

    // Steel-grated floor landing
    const landing = new THREE.Mesh(new THREE.BoxGeometry(7.5, 0.36, 9.2), mats.grate);
    landing.position.set(0, y, 0);
    g.add(landing);

    // Safety-yellow perimeter handrails (top rail + mid rail + toe kickboard!)
    for (const railOff of [0.18, 0.72, 1.25]) {
      const h = railOff === 0.18 ? 0.24 : 0.1;
      const frontR = new THREE.Mesh(new THREE.BoxGeometry(7.6, h, 0.1), mats.yellowRail);
      frontR.position.set(0, y + railOff, 4.55);
      g.add(frontR);
      const backR = new THREE.Mesh(new THREE.BoxGeometry(7.6, h, 0.1), mats.yellowRail);
      backR.position.set(0, y + railOff, -4.55);
      g.add(backR);
      // Inner facing side rail (facing aisle)
      const innerR = new THREE.Mesh(new THREE.BoxGeometry(0.1, h, 9.2), mats.yellowRail);
      innerR.position.set(-sideSign * 3.75, y + railOff, 0);
      g.add(innerR);
    }

    // REAL individual steel stair treads + twin sloped steel stringers connecting prevY -> y!
    const flightX = i % 2 === 1 ? -1.4 : 1.4;
    const zStart = i % 2 === 1 ? -3.4 : 3.4;
    const zEnd = -zStart;
    const steps = 11;
    for (let s = 1; s <= steps; s++) {
      const t = s / (steps + 1);
      const tread = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.12, 0.58), mats.grate);
      tread.position.set(flightX, prevY + levelH * t, zStart + (zEnd - zStart) * t);
      g.add(tread);
    }
    // Dual inclined stringers
    const spanZ = Math.abs(zEnd - zStart);
    const stringerLen = Math.hypot(spanZ, levelH);
    const stringerAngle = Math.atan2(levelH, spanZ) * (zEnd > zStart ? -1 : 1);
    for (const sx of [-1.22, 1.22]) {
      const str = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.38, stringerLen), mats.yellowRail);
      str.position.set(flightX + sx, prevY + levelH * 0.5, 0);
      str.rotation.x = stringerAngle;
      g.add(str);
    }
  }

  // Physical connecting upper steel catwalk bridge locking the top landing (Y = 22.0m) cleanly into the Mega-Wall Mezzanine!
  // Tower center is at |X| = 47.0m, outer edge at 50.75m, wall mezzanine inner edge at |X| = 74.0m -> bridge spans 23.5m!
  const bridgeLen = 24.0;
  const bridgeX = sideSign * (3.75 + bridgeLen * 0.5);
  const bridgeDeck = new THREE.Mesh(new THREE.BoxGeometry(bridgeLen, 0.45, 4.4), mats.grate);
  bridgeDeck.position.set(bridgeX, totalH, 0);
  g.add(bridgeDeck);

  // Under-bridge structural steel truss chord
  const trussChord = new THREE.Mesh(new THREE.BoxGeometry(bridgeLen, 0.85, 3.8), mats.charcoal);
  trussChord.position.set(bridgeX, totalH - 0.65, 0);
  g.add(trussChord);

  for (const sz of [-2.15, 2.15]) {
    for (const ry of [totalH + 0.68, totalH + 1.25]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(bridgeLen, 0.11, 0.11), mats.yellowRail);
      rail.position.set(bridgeX, ry, sz);
      g.add(rail);
    }
  }

  return g;
}

// ── 7. 8-WHEEL UNMANNED AUTOMATED INDUSTRIAL AGV CARGO TRANSPORTER (ZERO PEOPLE!) ──
export function createAutomatedCargoAGV(mats) {
  const g = new THREE.Group();

  // 8 heavy industrial rubber/steel wheel bogies resting squarely on floor y = 0 (radius = 0.46)
  for (const sx of [-1.95, 1.95]) {
    for (const sz of [-3.2, -1.1, 1.1, 3.2]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.42, 12), mats.hoseBlack);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(sx, 0.46, sz);
      g.add(wheel);

      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.46, 8), mats.yellowInd);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(sx, 0.46, sz);
      g.add(hub);
    }
  }

  // Low-profile armored chassis deck
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.72, 8.6), mats.charcoal);
  chassis.position.set(0, 0.92, 0);
  g.add(chassis);

  // Hazard safety bumper skirt around entire perimeter
  const bumper = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.28, 8.8), mats.hazard);
  bumper.position.set(0, 0.64, 0);
  g.add(bumper);

  // Stacked freshly stamped ribbed titanium starship hull armor plates strapped securely to deck
  for (let i = 0; i < 2; i++) {
    const plate = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.85, 6.2), mats.hullMetal);
    plate.position.set(0, 1.72 + i * 0.92, 0);
    g.add(plate);
  }
  for (const sz of [-2.0, 2.0]) {
    const tie = new THREE.Mesh(new THREE.BoxGeometry(3.75, 1.95, 0.28), mats.yellowInd);
    tie.position.set(0, 2.15, sz);
    g.add(tie);
  }

  // Front & rear white LiDAR navigation bars + dual corner amber autonomous beacons
  for (const sz of [-4.42, 4.42]) {
    const lidar = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.2, 0.12), mats.whiteGlow);
    lidar.position.set(0, 0.98, sz);
    g.add(lidar);
  }
  const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.36, 8), mats.amberGlow);
  beacon.position.set(0, 3.28, 2.6);
  g.add(beacon);

  return g;
}

// ── 8. MOVABLE ARMORED STARSHIP CORE MODULE (LIFTED & TRANSFERRED BY BRIDGE CRANE "40A"!) ──
export function createMovableCoreModule(mats) {
  const g = new THREE.Group();
  // Local origin at module center (height = 4.6m -> bottom at -2.3, top at +2.3)

  const body = new THREE.Mesh(new THREE.BoxGeometry(13.2, 4.2, 6.8), mats.hullMetal);
  g.add(body);

  // Armored chamfered end bulkheads + yellow overhead crane lift lugs!
  for (const sx of [-5.8, 5.8]) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(1.2, 4.5, 7.2), mats.gunmetal);
    rib.position.set(sx, 0, 0);
    g.add(rib);

    const lug = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.85, 2.2), mats.yellowInd);
    lug.position.set(sx, 2.4, 0);
    g.add(lug);
  }

  const trim = new THREE.Mesh(new THREE.BoxGeometry(13.4, 0.55, 7.0), mats.hazard);
  trim.position.set(0, -1.7, 0);
  g.add(trim);

  return g;
}
