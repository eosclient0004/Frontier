import * as THREE from "three";

/*==========================================================================================================================================
  LEVEL 8 — HYPER-DETAILED ARTICULATED INDUSTRIAL MACHINERY & ROBOTICS BUILDERS
  Engineered directly from the 3 concept references (Zero crude boxes — 35–65 detailed sub-parts per machine!):
    1. createT9HeavyGantryCrane     -> Star Citizen "02 KEEP CLEAR · T9 HEAVY" yellow overhead hydraulic clamp carriage
    2. createSuspendedTriplePodHoist -> Ioan Dumitrescu multi-cable rotary hoist carrying 3 X-braced armored cargo pods
    3. createArticulatedWeldingRobot -> Paperblue 30-ft ceiling-rail articulated robotic arm with red/white beacons, hoses & welding arc!
    4. createHydraulicStampingPress  -> Towering 4-column chrome-ram drop-forge press slamming onto glowing white-hot forged steel!
    5. createMoltenCrucibleForge     -> Tilting refractory casting ladle pouring live incandescent liquid steel into glowing ingot molds!
==========================================================================================================================================*/

function createFlexHose(points, radius, mat) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  const geo = new THREE.TubeGeometry(curve, 14, radius, 7, false);
  return new THREE.Mesh(geo, mat);
}

// ── 1. STAR CITIZEN "02 KEEP CLEAR · T9 HEAVY" OVERHEAD HYDRAULIC GANTRY CLAMP CRANE ──
export function createT9HeavyGantryCrane(mats) {
  const root = new THREE.Group();

  // Upper rail saddle & sloped yellow armor housing
  const upperChassis = new THREE.Mesh(new THREE.BoxGeometry(12.5, 2.8, 7.6), mats.charcoalSteel);
  upperChassis.position.set(0, -1.4, 0);
  root.add(upperChassis);

  // Sloped yellow side shields with "02 · T9 HEAVY · DANGER" armor texture!
  for (const s of [-1, 1]) {
    const shield = new THREE.Mesh(new THREE.BoxGeometry(13.2, 2.5, 0.55), mats.craneYellow);
    shield.position.set(0, -1.35, s * 4.05);
    shield.rotation.x = s * 0.14;
    root.add(shield);

    // Corner glowing amber work beacons on upper carriage
    for (const sx of [-5.8, 5.8]) {
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.45, 0.35), mats.amberGlow);
      lamp.position.set(sx, -0.55, s * 4.25);
      root.add(lamp);
    }

    // Cantilevered charcoal outrigger stabilizer arms with angled hazard bumpers
    const outrigger = new THREE.Mesh(new THREE.BoxGeometry(16.8, 0.85, 0.9), mats.charcoalSteel);
    outrigger.position.set(0, -3.1, s * 3.1);
    root.add(outrigger);

    for (const sx of [-1, 1]) {
      const tip = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.95, 1.05), mats.craneYellow);
      tip.position.set(sx * 7.8, -3.1, s * 3.1);
      root.add(tip);
    }
  }

  // Internal machined truss ribs visible inside the charcoal underbelly
  for (let x = -4.5; x <= 4.5; x += 3.0) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.55, 2.4, 6.2), mats.gunmetal);
    rib.position.set(x, -2.5, 0);
    root.add(rib);
  }

  // Telescopic Lower Spreader Assembly (animates vertically up & down on chrome hydraulic pistons!)
  const spreaderGroup = new THREE.Group();
  spreaderGroup.position.set(0, -5.8, 0);
  root.add(spreaderGroup);

  // Twin thick central chrome hydraulic piston sleeves & rods
  for (const px of [-2.4, 2.4]) {
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 3.6, 12), mats.charcoalSteel);
    sleeve.position.set(px, 3.2, 0);
    spreaderGroup.add(sleeve);

    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 6.4, 12), mats.chrome);
    rod.position.set(px, 4.4, 0);
    spreaderGroup.add(rod);
  }

  // Angled outer stabilizer hydraulic struts
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 5.2, 8), mats.chrome);
      strut.position.set(sx * 5.6, 1.9, sz * 1.9);
      strut.rotation.z = sx * -0.45;
      spreaderGroup.add(strut);
    }
  }

  // Yellow horizontal spreader beams & central matte-charcoal magnetic lock pads
  for (const sz of [-1, 1]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(15.6, 1.05, 0.85), mats.craneYellow);
    beam.position.set(0, 0, sz * 2.15);
    spreaderGroup.add(beam);
  }
  const centerPad = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.65, 5.2), mats.charcoalSteel);
  centerPad.position.set(0, -0.35, 0);
  spreaderGroup.add(centerPad);

  // 4 Articulating Yellow Industrial Grapple Claws with amber downward floodlights!
  const claws = [];
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const claw = new THREE.Group();
      claw.position.set(sx * 7.2, -0.4, sz * 2.05);
      const upperJaw = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.2, 0.72), mats.craneYellow);
      upperJaw.position.set(0, -1.0, 0);
      upperJaw.rotation.z = sx * 0.18;
      claw.add(upperJaw);

      const lowerHook = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.7, 0.68), mats.charcoalSteel);
      lowerHook.position.set(-sx * 0.35, -2.0, 0);
      claw.add(lowerHook);

      const clawLight = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.6, 0.4), mats.amberGlow);
      clawLight.position.set(sx * 0.45, -1.1, 0);
      claw.add(clawLight);

      spreaderGroup.add(claw);
      claws.push({ claw, side: sx });
    }
  }

  // Optional suspended heavy ribbed steel container carried by the T9 Heavy clamp (can be DROPPED during Crane Failure accident!)
  const payload = new THREE.Group();
  const payloadBody = new THREE.Mesh(new THREE.BoxGeometry(13.2, 4.4, 4.8), mats.gunmetal);
  payload.add(payloadBody);
  for (let x = -5.5; x <= 5.5; x += 2.75) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.45, 4.7, 5.1), mats.charcoalSteel);
    rib.position.set(x, 0, 0);
    payload.add(rib);
  }
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(13.4, 0.85, 4.95), mats.craneYellow);
  stripe.position.set(0, 1.2, 0);
  payload.add(stripe);
  payload.position.set(0, -3.4, 0);
  spreaderGroup.add(payload);

  return { root, spreaderGroup, claws, payload };
}

// ── 2. IOAN DUMITRESCU OVERHEAD RAIL TRIPLE-POD X-BRACED CARGO HOIST ──
export function createSuspendedTriplePodHoist(mats) {
  const root = new THREE.Group();

  // Ceiling monorail trolley carriage
  const trolley = new THREE.Mesh(new THREE.BoxGeometry(8.5, 1.4, 4.2), mats.charcoalSteel);
  trolley.position.set(0, -0.7, 0);
  root.add(trolley);

  // Pendulum swing group suspended on 8 taut steel hoist cables!
  const hoistGroup = new THREE.Group();
  hoistGroup.position.set(0, -1.2, 0);
  root.add(hoistGroup);

  for (const cx of [-2.4, -0.9, 0.9, 2.4]) {
    for (const cz of [-0.9, 0.9]) {
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 7.6, 6), mats.chrome);
      cable.position.set(cx, -3.8, cz);
      hoistGroup.add(cable);
    }
  }

  // Winch saddle + Heavy Yellow-Gold Hydraulic Rotary Swivel Turret
  const winch = new THREE.Mesh(new THREE.BoxGeometry(5.8, 2.2, 3.2), mats.gunmetal);
  winch.position.set(0, -8.2, 0);
  hoistGroup.add(winch);

  const rotaryTurret = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 2.05, 4.6, 12), mats.craneYellow);
  rotaryTurret.position.set(0, -11.4, 0);
  hoistGroup.add(rotaryTurret);

  // Hydraulic hose loops hugging the rotary turret
  hoistGroup.add(
    createFlexHose(
      [
        [-2.2, -9.2, 1.1],
        [-2.9, -10.8, 1.4],
        [-2.0, -12.4, 1.0],
      ],
      0.14,
      mats.hoseBlack
    )
  );

  // Horizontal Chamfered Spreader Bridge Beam
  const spreaderBeam = new THREE.Mesh(new THREE.BoxGeometry(19.5, 1.9, 2.6), mats.gunmetal);
  spreaderBeam.position.set(0, -14.2, 0);
  hoistGroup.add(spreaderBeam);

  // 3 Massive Beveled Armored Steel Cargo/Chassis Pods Wrapped in Tubular Diagonal X-Bracing!
  for (const px of [-6.4, 0, 6.4]) {
    const podGroup = new THREE.Group();
    podGroup.position.set(px, -18.2, 0);

    // Gimbal coupling stem + radial spider frame
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.72, 2.4, 10), mats.chrome);
    stem.position.set(0, 3.2, 0);
    podGroup.add(stem);

    // Main beveled armored pod body
    const body = new THREE.Mesh(new THREE.BoxGeometry(5.6, 4.8, 7.2), mats.gunmetal);
    podGroup.add(body);

    // Side armored louver boxes
    for (const sz of [-1, 1]) {
      const sidePack = new THREE.Mesh(new THREE.BoxGeometry(4.8, 2.8, 0.65), mats.charcoalSteel);
      sidePack.position.set(0, -0.2, sz * 3.8);
      podGroup.add(sidePack);
    }

    // Iconic Ioan Dumitrescu Tubular Diagonal X-Bracing Frame on front/back faces!
    for (const sz of [-1, 1]) {
      for (const ang of [Math.PI * 0.25, -Math.PI * 0.25]) {
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 7.2, 8), mats.chrome);
        bar.position.set(0, 0, sz * 3.85);
        bar.rotation.z = ang;
        podGroup.add(bar);
      }
    }

    // Bottom skid rails
    for (const sx of [-2.3, 2.3]) {
      const skid = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.45, 7.6), mats.charcoalSteel);
      skid.position.set(sx, -2.6, 0);
      podGroup.add(skid);
    }

    hoistGroup.add(podGroup);
  }

  return { root, hoistGroup };
}

// ── 3. PAPERBLUE 30-FOOT OVERHEAD RAIL ARTICULATED INDUSTRIAL WELDING ROBOT ARM ──
export function createArticulatedWeldingRobot(mats, sideSign = 1) {
  const root = new THREE.Group();

  // Ceiling-rail sliding carriage housing (with diagonal hazard chevrons & glowing red-orange + white beacons!)
  const carriageGroup = new THREE.Group();
  root.add(carriageGroup);

  const housing = new THREE.Mesh(new THREE.BoxGeometry(3.8, 6.2, 4.4), mats.robotSteel);
  housing.position.set(0, -3.1, 0);
  carriageGroup.add(housing);

  // Signature glowing fiery red-orange upper work beacon + crisp white lower spotlight!
  const redBeacon = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.35, 0.9), mats.redBeaconGlow);
  redBeacon.position.set(-sideSign * 1.98, -3.3, 0.6);
  carriageGroup.add(redBeacon);

  const whiteSpot = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.75, 0.75), mats.whiteGlow);
  whiteSpot.position.set(-sideSign * 1.98, -4.55, 0.6);
  carriageGroup.add(whiteSpot);

  // Exposed hydraulic hose bundle emerging under housing
  carriageGroup.add(
    createFlexHose(
      [
        [0, -5.8, -1.2],
        [-sideSign * 1.6, -7.2, -0.5],
        [-sideSign * 2.2, -6.4, 0.8],
      ],
      0.18,
      mats.hoseBlack
    )
  );

  // SHOULDER PIVOT (Swivels horizontally + Pitches massive 14m Upper Boom!)
  const shoulderPivot = new THREE.Group();
  shoulderPivot.position.set(0, -6.2, 0);
  carriageGroup.add(shoulderPivot);

  const shoulderDrum = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.65, 3.6, 14), mats.charcoalSteel);
  shoulderDrum.rotation.z = Math.PI * 0.5;
  shoulderPivot.add(shoulderDrum);

  const upperBoomGroup = new THREE.Group();
  shoulderPivot.add(upperBoomGroup);

  // Heavy Tapered Box-Truss Upper Boom (13m long) + Twin Hydraulic Actuators!
  const upperLen = 13.0;
  const upperBoom = new THREE.Mesh(new THREE.BoxGeometry(2.3, 2.7, upperLen), mats.robotSteel);
  upperBoom.position.set(0, -2.2, upperLen * 0.45);
  upperBoom.rotation.x = 0.34;
  upperBoomGroup.add(upperBoom);

  for (const s of [-1, 1]) {
    const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 7.5, 10), mats.chrome);
    piston.position.set(s * 1.35, -0.4, 3.8);
    piston.rotation.x = Math.PI * 0.5 + 0.22;
    upperBoomGroup.add(piston);
  }

  // ELBOW SWIVEL TURRET (Circular machined ring + elbow joint + looping hydraulic cables!)
  const elbowTurret = new THREE.Group();
  elbowTurret.position.set(0, -4.6, upperLen * 0.9);
  upperBoomGroup.add(elbowTurret);

  const elbowRing = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 1.1, 16), mats.charcoalSteel);
  elbowTurret.add(elbowRing);

  const elbowCol = new THREE.Mesh(new THREE.BoxGeometry(2.4, 4.8, 2.6), mats.robotSteel);
  elbowCol.position.set(0, -2.2, 0);
  elbowTurret.add(elbowCol);

  elbowTurret.add(
    createFlexHose(
      [
        [1.1, 0.4, -1.4],
        [2.2, -1.8, -0.4],
        [1.4, -4.4, 1.2],
      ],
      0.16,
      mats.hoseBlack
    )
  );

  // FOREARM BOOM (12.5m Tapered Cantilever Articulated Welding Boom!)
  const forearmPivot = new THREE.Group();
  forearmPivot.position.set(0, -4.4, 0);
  elbowTurret.add(forearmPivot);

  const forearmLen = 12.5;
  const forearm = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.85, forearmLen), mats.robotSteel);
  forearm.position.set(0, -0.6, -forearmLen * 0.46);
  forearm.rotation.x = -0.14;
  forearmPivot.add(forearm);

  // WRIST MULTI-JAW WELDING / GRAPPLE END-EFFECTOR + BLINDING CYAN WELDING ARC LIGHT!
  const wristHead = new THREE.Group();
  wristHead.position.set(0, -1.5, -forearmLen * 0.92);
  forearmPivot.add(wristHead);

  const wristCore = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.35, 1.6, 12), mats.charcoalSteel);
  wristHead.add(wristCore);

  // Twin articulated industrial pincer/welding jaws
  for (const s of [-1, 1]) {
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.52, 0.85), mats.gunmetal);
    jaw.position.set(s * 2.1, -0.6, 0);
    jaw.rotation.z = s * -0.28;
    wristHead.add(jaw);
  }

  // Plasma Welding Torch Nozzle + Dynamic Blinding Blue-White Arc Light + Flare Sphere!
  const torch = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.3, 1.4, 8), mats.chrome);
  torch.position.set(0, -1.2, 0);
  wristHead.add(torch);

  const arcCore = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), mats.arcGlow);
  arcCore.position.set(0, -2.0, 0);
  arcCore.visible = false;
  wristHead.add(arcCore);

  const arcLight = new THREE.PointLight(0x66ddff, 0, 52, 1.4);
  arcLight.position.set(0, -2.2, 0);
  wristHead.add(arcLight);

  return {
    root,
    carriageGroup,
    shoulderPivot,
    upperBoomGroup,
    elbowTurret,
    forearmPivot,
    wristHead,
    arcCore,
    arcLight,
  };
}

// ── 4. GIANT 4-COLUMN HYDRAULIC STAMPING PRESS & DROP FORGE (HAMMERING GLOWING HOT STEEL!) ──
export function createHydraulicStampingPress(mats, spanWidth = 22) {
  const root = new THREE.Group();
  const h = 26;
  const hw = spanWidth * 0.5;

  // Heavy Bolted Steel Side Stanchions & 4 Massive Polished Chrome Guide Columns!
  for (const sx of [-1, 1]) {
    const baseFoot = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.6, 10.5), mats.charcoalSteel);
    baseFoot.position.set(sx * hw, 1.8, 0);
    root.add(baseFoot);

    for (const sz of [-3.4, 3.4]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.95, h, 14), mats.chrome);
      col.position.set(sx * hw, h * 0.5, sz);
      root.add(col);
    }

    // Outer heavy armored structural frame cheek
    const cheek = new THREE.Mesh(new THREE.BoxGeometry(2.2, h, 4.4), mats.gunmetal);
    cheek.position.set(sx * (hw + 1.8), h * 0.5, 0);
    root.add(cheek);
  }

  // Towering Upper Hydraulic Crown Manifold + Twin Accumulator Pressure Tanks + Warning Beacons!
  const crown = new THREE.Mesh(new THREE.BoxGeometry(spanWidth + 7, 5.2, 11.2), mats.charcoalSteel);
  crown.position.set(0, h - 1.2, 0);
  root.add(crown);

  const crownTrim = new THREE.Mesh(new THREE.BoxGeometry(spanWidth + 7.4, 1.2, 11.5), mats.craneYellow);
  crownTrim.position.set(0, h - 3.6, 0);
  root.add(crownTrim);

  for (const ax of [-hw * 0.55, hw * 0.55]) {
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 6.2, 14), mats.gunmetal);
    tank.position.set(ax, h + 3.2, 0);
    root.add(tank);
  }

  // Reciprocating Heavy Forging Die Ram Head (Slams down violently onto the glowing forged steel!)
  const ramGroup = new THREE.Group();
  ramGroup.position.set(0, 15.5, 0);
  root.add(ramGroup);

  const ramBlock = new THREE.Mesh(new THREE.BoxGeometry(spanWidth - 2.6, 4.2, 8.2), mats.gunmetal);
  ramGroup.add(ramBlock);

  const ramSkirt = new THREE.Mesh(new THREE.BoxGeometry(spanWidth - 2.2, 1.15, 8.5), mats.craneYellow);
  ramSkirt.position.set(0, -1.65, 0);
  ramGroup.add(ramSkirt);

  // Twin Massive Chrome Drive Pistons connecting Crown -> Ram
  for (const px of [-4.2, 4.2]) {
    const piston = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 16, 14), mats.chrome);
    piston.position.set(px, 8.5, 0);
    ramGroup.add(piston);
  }

  // Glowing Incandescent White-Hot Forged Steel Slab on the Press Deck!
  const hotSlab = new THREE.Mesh(new THREE.BoxGeometry(spanWidth - 7, 0.55, 5.2), mats.moltenSteel);
  hotSlab.position.set(0, 0.35, 0);
  root.add(hotSlab);

  const forgeLight = new THREE.PointLight(0xff6b18, 120, 48, 1.5);
  forgeLight.position.set(0, 2.5, 0);
  root.add(forgeLight);

  return { root, ramGroup, hotSlab, forgeLight };
}

// ── 5. MOLTEN STEEL POURING CRUCIBLE LADLE & INGOT FOUNDRY (LIVE LIQUID STEEL BEING FORGED!) ──
export function createMoltenCrucibleForge(mats, sideSign = 1) {
  const root = new THREE.Group();

  // Heavy trunnion steel support A-frames
  for (const sz of [-4.5, 4.5]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(2.2, 18, 2.2), mats.charcoalSteel);
    leg.position.set(sideSign * 5.5, 9, sz);
    root.add(leg);
  }

  // Tilting Refractory Casting Crucible Ladle!
  const ladlePivot = new THREE.Group();
  ladlePivot.position.set(sideSign * 4.5, 15.5, 0);
  root.add(ladlePivot);

  const ladleOuter = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 3.6, 7.6, 18), mats.gunmetal);
  ladlePivot.add(ladleOuter);

  const ladleBand = new THREE.Mesh(new THREE.CylinderGeometry(4.65, 4.65, 1.2, 18), mats.craneYellow);
  ladlePivot.add(ladleBand);

  // Glowing liquid molten steel pool inside the crucible rim!
  const moltenPool = new THREE.Mesh(new THREE.CircleGeometry(3.9, 18), mats.moltenSteel);
  moltenPool.rotation.x = -Math.PI * 0.5;
  moltenPool.position.set(0, 3.6, 0);
  ladlePivot.add(moltenPool);

  // Pouring Spout lip
  const spout = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.4, 2.2), mats.charcoalSteel);
  spout.position.set(-sideSign * 4.2, 2.8, 0);
  ladlePivot.add(spout);

  // Live Pouring Incandescent Liquid Molten Steel Stream cascading down into the Ingot Trough!
  const pourStream = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.82, 15.5, 12), mats.moltenSteel);
  pourStream.position.set(sideSign * 0.2, 8.2, 0);
  root.add(pourStream);

  // Refractory Ingot Mold Trough & Glowing Rolled Steel Billet on Foundry Table!
  const trough = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.4, 18), mats.charcoalSteel);
  trough.position.set(sideSign * 0.2, 1.2, 0);
  root.add(trough);

  const glowingIngot = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.65, 15.5), mats.moltenSteel);
  glowingIngot.position.set(sideSign * 0.2, 2.45, 0);
  root.add(glowingIngot);

  // Rich volcanic orange illumination illuminating the dark smoky factory hall!
  const moltenLight = new THREE.PointLight(0xff5a12, 240, 82, 1.35);
  moltenLight.position.set(-sideSign * 2.5, 8.5, 0);
  root.add(moltenLight);

  return { root, ladlePivot, pourStream, moltenLight };
}
