import * as THREE from "three";

/*==========================================================================================================================================
  HEAVY WEAPON ARMORY — 4 UNIVERSAL STANAG / NATO MODULAR HARDPOINT MOUNTS
  Every mount exposes an identical standardized trunnion hardpoint socket (`elevationPivot` at local 0,0,0) so ALL 3 weapons snap cleanly onto:
    1. vehicle  -> Armored Vehicle Turret Ring (sloped hull deck + toothed slew ring + twin trunnion forks + hydraulic elevation ram)
    2. wall     -> Bunker / Bulkhead Wall Gimbal Bracket (bolted wall backplate + cantilevered twin gusset arms + pintle swivel yoke)
    3. pedestal -> Heavy Deck / Naval Pedestal Fixture (12-bolt floor flange + flanged steel column + 360° bearing yoke)
    4. bare     -> Bare CAD Inspection Cradle (minimalist trunnion display yoke for unobstructed 360° mechanism study)
==========================================================================================================================================*/

function createTrunnionYoke(mats) {
  // Standardized dual-fork trunnion cradle accepting weapon lug axis at (0, 0, 0)
  const g = new THREE.Group();
  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.1, 0.56), mats.parkerized);
  basePlate.position.set(0, -0.34, 0);
  g.add(basePlate);

  for (const sx of [-0.27, 0.27]) {
    const fork = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.42, 0.36), mats.parkerized);
    fork.position.set(sx, -0.14, 0);
    g.add(fork);

    // Machined bronze/chrome trunnion bearing cap & locking pin at y = 0!
    const bearing = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.12, 16), mats.machinedSteel);
    bearing.rotation.z = Math.PI * 0.5;
    bearing.position.set(sx, 0, 0);
    g.add(bearing);

    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.16, 12), mats.chrome);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx, 0, 0);
    g.add(pin);
  }
  return g;
}

export function createModularMount(type, mats) {
  const root = new THREE.Group();
  root.name = `Mount_${type}`;

  const azimuthPivot = new THREE.Group();
  const elevationPivot = new THREE.Group();
  let pistonRod = null;
  let pistonBaseY = 0;

  if (type === "vehicle") {
    // Sloped Armored APC/IFV Vehicle Roof Deck Cutaway Section (Y = 0 .. 0.62m)
    const hullShape = new THREE.Shape();
    hullShape.moveTo(-1.55, 0.0);
    hullShape.lineTo(1.55, 0.0);
    hullShape.lineTo(1.25, 0.58);
    hullShape.lineTo(-1.25, 0.58);
    hullShape.closePath();
    const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
      depth: 2.3,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 2,
    });
    hullGeo.translate(0, 0, -1.15);
    root.add(new THREE.Mesh(hullGeo, mats.armorDeck));

    // Bolted Circular Turret Slew Ring Base Collar (Y = 0.58 .. 0.78)
    const ringBase = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.04, 0.2, 32), mats.anodizedBlack);
    ringBase.position.set(0, 0.68, 0);
    root.add(ringBase);

    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.06, 6), mats.chrome);
      b.position.set(Math.cos(a) * 0.99, 0.78, Math.sin(a) * 0.99);
      root.add(b);
    }

    // Rotating Armored Turret Basket
    azimuthPivot.position.set(0, 0.78, 0);
    root.add(azimuthPivot);

    const turretRing = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.9, 0.22, 28), mats.parkerized);
    turretRing.position.set(0, 0.11, 0);
    azimuthPivot.add(turretRing);

    const hazardBand = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.88, 0.06, 28), mats.hazard);
    hazardBand.position.set(0, 0.05, 0);
    azimuthPivot.add(hazardBand);

    // Side armored cheek shields & stabilized FLIR electro-optical sensor mast
    for (const sx of [-0.52, 0.52]) {
      const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.58, 0.88), mats.armorDeck);
      cheek.position.set(sx, 0.45, -0.05);
      azimuthPivot.add(cheek);
    }

    const sensorMast = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.42, 0.24), mats.anodizedBlack);
    sensorMast.position.set(-0.62, 0.78, -0.22);
    azimuthPivot.add(sensorMast);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.06, 16), mats.opticGlass);
    lens.rotation.x = Math.PI * 0.5;
    lens.position.set(-0.62, 0.82, -0.09);
    azimuthPivot.add(lens);

    // Standardized Trunnion Yoke at Y = 0.72 inside azimuthPivot -> total weapon axis Y = 1.50m
    const yoke = createTrunnionYoke(mats);
    yoke.position.set(0, 0.72, 0);
    azimuthPivot.add(yoke);

    // Hydraulic elevation actuator cylinder below weapon cradle
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.36, 12), mats.parkerized);
    cyl.position.set(0, 0.36, 0.26);
    azimuthPivot.add(cyl);
    pistonRod = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.38, 10), mats.chrome);
    pistonBaseY = 0.55;
    pistonRod.position.set(0, pistonBaseY, 0.26);
    azimuthPivot.add(pistonRod);

    elevationPivot.position.set(0, 0.72, 0);
    azimuthPivot.add(elevationPivot);
  } else if (type === "wall") {
    // Cutaway Reinforced Armored Bunker / Bulkhead Wall Slab at Z = -1.35m!
    const wallSlab = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.75, 0.38), mats.concreteWall);
    wallSlab.position.set(0, 1.375, -1.52);
    root.add(wallSlab);

    const wallTrim = new THREE.Mesh(new THREE.BoxGeometry(3.22, 0.16, 0.42), mats.hazard);
    wallTrim.position.set(0, 0.1, -1.52);
    root.add(wallTrim);

    // Heavy Bolted Steel Wall Backplate + 8 Hex Anchor Bolts
    const backplate = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.25, 0.12), mats.parkerized);
    backplate.position.set(0, 1.35, -1.28);
    root.add(backplate);

    for (const bx of [-0.48, 0.48]) {
      for (const by of [0.85, 1.35, 1.85]) {
        const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.08, 6), mats.chrome);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(bx, by, -1.21);
        root.add(bolt);
      }
    }

    // Twin Heavy Cantilevered Triangular Steel Wall Gusset Brackets extending forward from Z = -1.22 to Z = 0!
    const gussetShape = new THREE.Shape();
    gussetShape.moveTo(0, -0.45);
    gussetShape.lineTo(1.22, -0.08);
    gussetShape.lineTo(1.22, 0.14);
    gussetShape.lineTo(0, 0.28);
    gussetShape.closePath();
    const gussetGeo = new THREE.ExtrudeGeometry(gussetShape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    gussetGeo.rotateY(-Math.PI * 0.5);
    for (const sx of [-0.28, 0.28]) {
      const arm = new THREE.Mesh(gussetGeo, mats.parkerized);
      arm.position.set(sx + 0.05, 1.22, -1.22);
      root.add(arm);
    }

    // Heavy Gimbal Pintle Collar at (0, 1.18, 0)
    const pintleHub = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.26, 20), mats.anodizedBlack);
    pintleHub.position.set(0, 1.18, 0);
    root.add(pintleHub);

    azimuthPivot.position.set(0, 1.31, 0);
    root.add(azimuthPivot);

    const yoke = createTrunnionYoke(mats);
    yoke.position.set(0, 0.38, 0);
    azimuthPivot.add(yoke);

    elevationPivot.position.set(0, 0.38, 0);
    azimuthPivot.add(elevationPivot);
  } else if (type === "pedestal") {
    // Heavy Bolted Deck / Naval Pedestal Fixture (Y = 0 .. 1.50m)
    const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.74, 0.12, 24), mats.parkerized);
    flange.position.set(0, 0.06, 0);
    root.add(flange);

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.08, 6), mats.chrome);
      b.position.set(Math.cos(a) * 0.6, 0.13, Math.sin(a) * 0.6);
      root.add(b);
    }

    // 4 Triangular Gusset Fins Reinforcing Column Base
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.45, 0.36), mats.parkerized);
      fin.position.set(Math.cos(a) * 0.34, 0.3, Math.sin(a) * 0.34);
      fin.rotation.y = -a + Math.PI * 0.5;
      root.add(fin);
    }

    const column = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 1.02, 20), mats.armorDeck);
    column.position.set(0, 0.62, 0);
    root.add(column);

    const bearingCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.28, 0.16, 20), mats.machinedSteel);
    bearingCollar.position.set(0, 1.15, 0);
    root.add(bearingCollar);

    azimuthPivot.position.set(0, 1.23, 0);
    root.add(azimuthPivot);

    const yoke = createTrunnionYoke(mats);
    yoke.position.set(0, 0.38, 0);
    azimuthPivot.add(yoke);

    elevationPivot.position.set(0, 0.38, 0);
    azimuthPivot.add(elevationPivot);
  } else {
    // Bare CAD Inspection Cradle (Minimalist stand so user can inspect underside & all mechanics!)
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.08, 24), mats.anodizedBlack);
    base.position.set(0, 0.04, 0);
    root.add(base);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.095, 1.15, 16), mats.chrome);
    stem.position.set(0, 0.62, 0);
    root.add(stem);

    azimuthPivot.position.set(0, 1.18, 0);
    root.add(azimuthPivot);

    const yoke = createTrunnionYoke(mats);
    yoke.position.set(0, 0.36, 0);
    azimuthPivot.add(yoke);

    elevationPivot.position.set(0, 0.36, 0);
    azimuthPivot.add(elevationPivot);
  }

  return {
    type,
    root,
    azimuthPivot,
    elevationPivot,
    setAim(azRad, elRad) {
      azimuthPivot.rotation.y = azRad;
      elevationPivot.rotation.x = -elRad; // Positive elevation pitches muzzle UP!
      if (pistonRod) {
        pistonRod.position.y = pistonBaseY + Math.sin(elRad) * 0.12;
      }
    },
  };
}
