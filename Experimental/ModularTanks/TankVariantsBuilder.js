import * as THREE from "three";
import { createModularTreadPod } from "./ModularTreadSystem.js";

/*==========================================================================================================================================
  MODULAR SCI-FI TANKS — STANDALONE TREAD POD + 3 UNIQUE MINIMALIST SCI-FI TANK VARIATIONS
  ALL 3 tanks reuse the EXACT SAME `createModularTreadPod` module with standardized inner bolted flanges (zero overlaps, live Explode view!):
    0. Standalone Tread Pod  -> Bare 6-wheel modular running-gear pod showcasing exact continuous track kinematics & torsion-bar suspension
    1. MONOLITH-M1           -> Minimalist Pearl-Ceramic Stealth-Wedge Railgun MBT (2× 6-wheel pods + split-rail EM railgun + vent louvers)
    2. TETRA-X4              -> Articulated 4-Pod Quad-Track Heavy Crawler (4× compact 4-wheel pods + hydraulic outriggers + twin-35mm + VLS bay)
    3. AEGIS-S9              -> Brutalist-Minimalist Split-Spine Siege Artillery Tank (2× wide 6-wheel pods + deployable spades + 155mm mortar)
==========================================================================================================================================*/

function extrudePoly(pts, depth, bevel = 0.04) {
  const s = new THREE.Shape();
  s.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -depth * 0.5);
  return geo;
}

function createFlashStar(mat, scale = 1.0) {
  const g = new THREE.Group();
  g.visible = false;
  const pGeo = new THREE.PlaneGeometry(0.45 * scale, 1.25 * scale);
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Mesh(pGeo, mat);
    m.rotation.x = Math.PI * 0.5;
    m.rotation.y = (i / 3) * Math.PI;
    m.position.z = 0.62 * scale;
    g.add(m);
  }
  const light = new THREE.PointLight(mat === null ? 0xffffff : mat.color, 0, 12 * scale, 1.5);
  light.position.z = 0.4 * scale;
  g.add(light);
  return { group: g, light };
}

// =========================================================================================================================================
// 00 — STANDALONE MODULAR TREAD POD (BARE REUSABLE UNIT INSPECTION)
// =========================================================================================================================================
export function createStandaloneTreadShowcase(mats) {
  const root = new THREE.Group();
  root.name = "Standalone_ModularTreadPod";

  const pod = createModularTreadPod(mats, {
    length: 4.8,
    width: 0.68,
    roadWheelCount: 6,
    sideSign: 1,
    skirtMat: mats.pearlArmor,
    hasSkirt: true,
  });
  pod.setSkirtVisible(false); // Bare running-gear exposed by default for clear engineering inspection!
  root.add(pod.root);

  let skirtOn = false;

  return {
    id: "tread-standalone",
    name: "MOD-T6 Reusable Modular Tread Pod",
    subtitle: "6× Torsion-Bar Road Wheels • 14-Tooth Drive Sprocket • Continuous Instanced Track Belt • Universal Hull Flange",
    specs: [
      ["Track Belt", `${pod.shoeCount}× Sculpted 3-Layer Shoes`],
      ["Suspension", "6× Independent Torsion Swing-Arms"],
      ["Hull Interface", "Bolted Rail + 3 Hydraulic Couplers"],
      ["Reusability", "Parameterized (2-Track / 4-Pod / Wide)"],
    ],
    specialLabel: "Toggle Armor Skirt",
    canFire: false,
    canTurret: false,
    root,
    pods: [pod],
    setSkirtsVisible(v) {
      skirtOn = v;
      pod.setSkirtVisible(v);
    },
    setExploded() {},
    triggerFire() {},
    toggleSpecial() {
      skirtOn = !skirtOn;
      pod.setSkirtVisible(skirtOn);
      return skirtOn ? "SKIRT ON" : "BARE POD";
    },
    update(dt, { leftVel, terrainFn }) {
      pod.update(dt, leftVel, terrainFn);
    },
  };
}

// =========================================================================================================================================
// 01 — MONOLITH-M1 MINIMALIST STEALTH-WEDGE RAILGUN MBT (2× MODULAR 6-WHEEL TREAD PODS + SPLIT-RAIL EM RAILGUN!)
// =========================================================================================================================================
export function createMonolithM1Tank(mats) {
  const root = new THREE.Group();
  root.name = "Tank_MONOLITH_M1";

  const podX = 1.48;
  const leftPod = createModularTreadPod(mats, {
    length: 4.9,
    width: 0.66,
    roadWheelCount: 6,
    sideSign: -1,
    skirtMat: mats.pearlArmor,
  });
  const rightPod = createModularTreadPod(mats, {
    length: 4.9,
    width: 0.66,
    roadWheelCount: 6,
    sideSign: 1,
    skirtMat: mats.pearlArmor,
  });
  leftPod.root.position.set(-podX, 0, 0);
  rightPod.root.position.set(podX, 0, 0);
  root.add(leftPod.root, rightPod.root);

  // ── Central Minimalist Ceramic Stealth-Wedge Hull (X = -1.06 .. +1.06 -> Cleanly Bolts onto Tread Flanges at ±1.07!) ──
  const hullGroup = new THREE.Group();
  root.add(hullGroup);

  const hullProfile = extrudePoly(
    [
      [-2.35, 0.54],
      [2.15, 0.54],
      [2.68, 0.88],
      [1.82, 1.38],
      [-2.05, 1.38],
      [-2.52, 0.96],
    ],
    2.08,
    0.05
  );
  hullProfile.rotateY(Math.PI * 0.5);
  hullGroup.add(new THREE.Mesh(hullProfile, mats.pearlArmor));

  // Recessed dark graphite structural belly pan & lateral modular mounting blocks
  const belly = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.24, 4.1), mats.subframe);
  belly.position.set(0, 0.48, -0.05);
  hullGroup.add(belly);

  // Recessed Glowing Cyan Minimalist Horizontal Glacis Optical Slit!
  const slitHousing = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.14, 0.16), mats.subframe);
  slitHousing.position.set(0, 1.15, 2.22);
  slitHousing.rotation.x = 0.52;
  hullGroup.add(slitHousing);
  const slitGlow = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.05, 0.06), mats.glowCyan);
  slitGlow.position.set(0, 1.16, 2.28);
  slitGlow.rotation.x = 0.52;
  hullGroup.add(slitGlow);

  // Articulated Rear Thermal Radiator Louver Blades (Pop Open After Railgun Discharge!)
  const ventLouvers = [];
  const ventGlowMat = mats.glowOrange.clone();
  ventGlowMat.emissiveIntensity = 0.4;
  const ventCore = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.08, 0.92), ventGlowMat);
  ventCore.position.set(0, 1.38, -1.55);
  hullGroup.add(ventCore);
  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.04, 0.18), mats.graphiteArmor);
    blade.position.set(0, 1.43, -1.22 - i * 0.22);
    hullGroup.add(blade);
    ventLouvers.push(blade);
  }

  // ── Low-Profile Asymmetric Unmanned Railgun Turret ──
  const turretYaw = new THREE.Group();
  turretYaw.position.set(0, 1.42, 0.12);
  hullGroup.add(turretYaw);

  const turretRing = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 1.02, 0.14, 24), mats.subframe);
  turretRing.position.set(0, 0.04, 0);
  turretYaw.add(turretRing);

  const turretHullGeo = extrudePoly(
    [
      [-1.45, 0.08],
      [1.15, 0.08],
      [1.42, 0.34],
      [0.85, 0.72],
      [-1.25, 0.72],
      [-1.58, 0.42],
    ],
    1.76,
    0.045
  );
  turretHullGeo.rotateY(Math.PI * 0.5);
  turretYaw.add(new THREE.Mesh(turretHullGeo, mats.pearlArmor));

  // Minimalist Graphite Side Cheek Panels & Flush Panoramic Optical Sensor Bar
  for (const sx of [-0.94, 0.94]) {
    const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.34, 1.95), mats.graphiteArmor);
    cheek.position.set(sx, 0.4, -0.1);
    turretYaw.add(cheek);
  }
  const opticsBar = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.16, 0.38), mats.subframe);
  opticsBar.position.set(0.42, 0.82, 0.25);
  turretYaw.add(opticsBar);
  const opticsLens = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.06, 0.05), mats.glowCyan);
  opticsLens.position.set(0.42, 0.82, 0.45);
  turretYaw.add(opticsLens);

  // ── Split-Rail Electromagnetic Railgun Assembly (Elevates Cleanly + Twin Rails Separate on Charge!) ──
  const gunPivot = new THREE.Group();
  gunPivot.position.set(0, 0.44, 0.98);
  turretYaw.add(gunPivot);

  const gunRecoil = new THREE.Group();
  gunPivot.add(gunRecoil);

  // Mantlet armor shroud
  const mantlet = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.42, 0.65), mats.graphiteArmor);
  mantlet.position.set(0, 0, 0.2);
  gunRecoil.add(mantlet);

  // Upper & Lower Split Electromagnetic Acceleration Rails!
  const upperRail = new THREE.Group();
  const lowerRail = new THREE.Group();
  gunRecoil.add(upperRail, lowerRail);

  const railBeamGeo = new THREE.BoxGeometry(0.24, 0.11, 3.65);
  const uBeam = new THREE.Mesh(railBeamGeo, mats.pearlArmor);
  uBeam.position.set(0, 0.11, 2.02);
  upperRail.add(uBeam);
  const lBeam = new THREE.Mesh(railBeamGeo, mats.pearlArmor);
  lBeam.position.set(0, -0.11, 2.02);
  lowerRail.add(lBeam);

  // Inner copper/chrome electromagnetic conductor tracks
  const conductorGeo = new THREE.BoxGeometry(0.14, 0.04, 3.55);
  const uCond = new THREE.Mesh(conductorGeo, mats.chrome);
  uCond.position.set(0, 0.05, 2.0);
  upperRail.add(uCond);
  const lCond = new THREE.Mesh(conductorGeo, mats.chrome);
  lCond.position.set(0, -0.05, 2.0);
  lowerRail.add(lCond);

  // 6 Sequential Glowing Cyan Capacitor Coils lining the split rail channel!
  const coilMats = [];
  for (let i = 0; i < 6; i++) {
    const cm = mats.glowCyan.clone();
    cm.emissiveIntensity = 0.25;
    coilMats.push(cm);
    const coil = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.06, 0.26), cm);
    coil.position.set(0, 0, 0.72 + i * 0.54);
    gunRecoil.add(coil);
  }

  const railFlash = createFlashStar(mats.railFlashMat, 1.55);
  railFlash.group.position.set(0, 0, 3.88);
  gunRecoil.add(railFlash.group);

  // State
  let charge = 0; // 0..1
  let charging = false;
  let recoilAmt = 0;
  let flashTime = 0;
  let heatVent = 0;
  let explodeAmt = 0;
  let explodeTarget = 0;

  return {
    id: "tank-monolith",
    name: "MONOLITH-M1 Stealth Railgun MBT",
    subtitle: "2× Modular 6-Wheel Tread Pods • Matte Pearl-Ceramic Wedge Hull • Split-Rail Electromagnetic Gun",
    specs: [
      ["Modular Treads", "2× MOD-T6 (6 Road Wheels Each)"],
      ["Primary Armament", "Split-Rail Linear EM Railgun"],
      ["Thermal System", "Pop-Up Rear Radiator Louvers"],
      ["Architecture", "Low-Profile Unmanned Stealth Wedge"],
    ],
    specialLabel: "Charge Rail Coils",
    canFire: true,
    canTurret: true,
    root,
    pods: [leftPod, rightPod],
    setSkirtsVisible(v) {
      leftPod.setSkirtVisible(v);
      rightPod.setSkirtVisible(v);
    },
    setExploded(on) {
      explodeTarget = on ? 0.75 : 0;
    },
    toggleSpecial() {
      charging = !charging;
      return charging ? "CHARGING COILS" : "COILS STANDBY";
    },
    triggerFire() {
      recoilAmt = 1.0;
      flashTime = 0.095;
      heatVent = 1.0;
      charge = 0;
    },
    update(dt, { leftVel, rightVel, terrainFn, azRad, elRad }) {
      leftPod.update(dt, leftVel, terrainFn);
      rightPod.update(dt, rightVel, terrainFn);

      // Smooth Explode Modular Pods showcase animation!
      explodeAmt += (explodeTarget - explodeAmt) * Math.min(1, dt * 6);
      leftPod.root.position.x = -(podX + explodeAmt);
      rightPod.root.position.x = podX + explodeAmt;

      // Smooth turret tracking
      turretYaw.rotation.y += (azRad - turretYaw.rotation.y) * Math.min(1, dt * 6);
      gunPivot.rotation.x += (-elRad - gunPivot.rotation.x) * Math.min(1, dt * 6);

      // Railgun capacitor charge + split rail separation!
      if (charging) charge = Math.min(1, charge + dt * 0.85);
      else charge = Math.max(0, charge - dt * 0.6);

      const railSplit = charge * 0.045 + recoilAmt * 0.03;
      upperRail.position.y = railSplit;
      lowerRail.position.y = -railSplit;

      for (let i = 0; i < coilMats.length; i++) {
        const thresh = i / coilMats.length;
        const lit = charge > thresh ? 1.5 + (charge - thresh) * 6.5 : 0.25 + recoilAmt * 5.0;
        coilMats[i].emissiveIntensity = lit;
      }

      // Crisp railgun recoil + hull pitch kick + rear thermal louver venting!
      recoilAmt = Math.max(0, recoilAmt - dt * 2.8);
      gunRecoil.position.z = -recoilAmt * 0.3;
      hullGroup.rotation.x = -recoilAmt * 0.032;

      heatVent = Math.max(0, heatVent - dt * 0.35);
      ventGlowMat.emissiveIntensity = 0.35 + heatVent * 5.2;
      for (const b of ventLouvers) b.rotation.x = heatVent * 0.65;

      if (flashTime > 0) {
        flashTime -= dt;
        railFlash.group.visible = true;
        railFlash.group.rotation.z = Math.random() * Math.PI;
        railFlash.light.intensity = 28;
      } else {
        railFlash.group.visible = false;
        railFlash.light.intensity = 0;
      }
    },
  };
}

// =========================================================================================================================================
// 02 — TETRA-X4 ARTICULATED 4-POD QUAD-TRACK HEAVY ASSAULT CRAWLER (4× COMPACT MODULAR TREAD PODS + HYDRAULIC OUTRIGGERS + VLS BAY!)
// =========================================================================================================================================
export function createTetraX4Tank(mats) {
  const root = new THREE.Group();
  root.name = "Tank_TETRA_X4";

  // 4× Independent Compact Modular Tread Pods (reusing the EXACT same createModularTreadPod!)
  const podBaseX = 1.62;
  const podBaseZ = 1.56;
  const quadDefs = [
    { name: "FL", sx: -1, sz: 1 },
    { name: "FR", sx: 1, sz: 1 },
    { name: "RL", sx: -1, sz: -1 },
    { name: "RR", sx: 1, sz: -1 },
  ];

  const pods = [];
  for (const qd of quadDefs) {
    const pod = createModularTreadPod(mats, {
      length: 2.05,
      width: 0.56,
      roadWheelCount: 4,
      roadR: 0.27,
      sprocketR: 0.29,
      idlerR: 0.27,
      sideSign: qd.sx,
      skirtMat: mats.graphiteArmor,
    });
    pod.root.position.set(qd.sx * podBaseX, 0, qd.sz * podBaseZ);
    root.add(pod.root);
    pods.push({ ...qd, pod });
  }

  // ── Suspended Minimalist Diamond-Faceted Obsidian-Graphite Central Hull + 4 Articulated Outrigger Arms! ──
  const chassisLift = new THREE.Group();
  chassisLift.position.set(0, 0.85, 0);
  root.add(chassisLift);

  const bodyGeo = extrudePoly(
    [
      [-1.75, 0.0],
      [1.75, 0.0],
      [2.15, 0.32],
      [1.52, 0.86],
      [-1.52, 0.86],
      [-2.15, 0.32],
    ],
    1.88,
    0.05
  );
  bodyGeo.rotateY(Math.PI * 0.5);
  chassisLift.add(new THREE.Mesh(bodyGeo, mats.graphiteArmor));

  // Minimalist Amber Architectural Accent Strips & Front Recessed Optical Bar
  const frontVisor = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.12, 0.14), mats.subframe);
  frontVisor.position.set(0, 0.56, 1.92);
  frontVisor.rotation.x = 0.65;
  chassisLift.add(frontVisor);
  const frontLed = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.045, 0.05), mats.glowAmber);
  frontLed.position.set(0, 0.57, 1.98);
  frontLed.rotation.x = 0.65;
  chassisLift.add(frontLed);

  // 4 Articulated Hydraulic Corner Outrigger Struts connecting Chassis corners cleanly to each Modular Tread Pod!
  const outriggers = [];
  for (const p of pods) {
    const arm = new THREE.Group();
    arm.position.set(p.sx * 0.9, 0.18, p.sz * 1.38);
    chassisLift.add(arm);

    const boom = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.24, 0.36), mats.subframe);
    boom.position.set(p.sx * 0.34, -0.14, 0);
    boom.rotation.z = p.sx * -0.35;
    arm.add(boom);

    const hydRam = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.52, 10), mats.chrome);
    hydRam.position.set(p.sx * 0.28, -0.24, p.sz * 0.16);
    hydRam.rotation.z = p.sx * -0.5;
    arm.add(hydRam);

    outriggers.push({ arm, sx: p.sx });
  }

  // ── Flush Pop-Up Rear Dorsal VLS 6-Tube Micro-Missile Pod! ──
  const vlsHatch = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.08, 0.88), mats.graphiteArmor);
  vlsHatch.position.set(0, 0.9, -1.05);
  chassisLift.add(vlsHatch);

  const vlsPod = new THREE.Group();
  vlsPod.position.set(0, 0.62, -1.05);
  chassisLift.add(vlsPod);
  vlsPod.add(new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.42, 0.72), mats.subframe));
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 12), mats.accentAmber);
      cap.position.set(-0.26 + c * 0.26, 0.24, -0.16 + r * 0.32);
      vlsPod.add(cap);
    }
  }

  // ── Minimalist Spherical-Chamfered Unmanned Dual-35mm Autocannon Turret ──
  const turretYaw = new THREE.Group();
  turretYaw.position.set(0, 0.9, 0.25);
  chassisLift.add(turretYaw);

  const tBase = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.84, 0.16, 20), mats.subframe);
  turretYaw.add(tBase);

  const tDome = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.82, 0.54, 8), mats.graphiteArmor);
  tDome.rotation.y = Math.PI / 8;
  tDome.position.set(0, 0.34, 0);
  turretYaw.add(tDome);

  const tStripe = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.09, 0.72), mats.accentAmber);
  tStripe.position.set(0, 0.64, -0.05);
  turretYaw.add(tStripe);

  // Twin Coaxial 35mm Autocannon Barrels (Alternating Recoil!)
  const gunPivot = new THREE.Group();
  gunPivot.position.set(0, 0.36, 0.55);
  turretYaw.add(gunPivot);

  const barrels = [];
  for (const sx of [-0.24, 0.24]) {
    const bGrp = new THREE.Group();
    bGrp.position.set(sx, 0, 0);
    gunPivot.add(bGrp);

    const shroud = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.72), mats.subframe);
    shroud.position.z = 0.35;
    bGrp.add(shroud);
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.046, 2.05, 14), mats.machinedSteel);
    tube.rotation.x = Math.PI * 0.5;
    tube.position.z = 1.45;
    bGrp.add(tube);
    const brake = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.09, 0.22), mats.subframe);
    brake.position.z = 2.52;
    bGrp.add(brake);

    const flash = createFlashStar(mats.blastFlashMat, 0.85);
    flash.group.position.z = 2.66;
    bGrp.add(flash.group);

    barrels.push({ grp: bGrp, flash, recoil: 0, flashT: 0 });
  }

  let nextBarrel = 0;
  let specialDeployed = false; // Raises chassis to high stance & elevates dorsal VLS micro-missile bay!
  let deployAmt = 0;
  let explodeAmt = 0;
  let explodeTarget = 0;

  return {
    id: "tank-tetra",
    name: "TETRA-X4 Quad-Track Assault Crawler",
    subtitle: "4× Compact Modular Tread Pods • Articulated Hydraulic Outriggers • Twin-35mm + Pop-Up VLS Bay",
    specs: [
      ["Modular Treads", "4× MOD-T4 Corner Pods (4 Wheels Each)"],
      ["Suspension", "Articulated Hydraulic Ride-Height"],
      ["Primary Armament", "Alternating Twin 35mm Autocannons"],
      ["Secondary Bay", "Flush Pop-Up 6-Tube VLS Rack"],
    ],
    specialLabel: "Deploy VLS & High Stance",
    canFire: true,
    canTurret: true,
    root,
    pods: pods.map((p) => p.pod),
    setSkirtsVisible(v) {
      pods.forEach((p) => p.pod.setSkirtVisible(v));
    },
    setExploded(on) {
      explodeTarget = on ? 0.65 : 0;
    },
    toggleSpecial() {
      specialDeployed = !specialDeployed;
      return specialDeployed ? "VLS + HIGH STANCE" : "STANDARD STANCE";
    },
    triggerFire() {
      const b = barrels[nextBarrel % 2];
      nextBarrel++;
      b.recoil = 1.0;
      b.flashT = 0.06;
    },
    update(dt, { leftVel, rightVel, terrainFn, azRad, elRad }) {
      explodeAmt += (explodeTarget - explodeAmt) * Math.min(1, dt * 6);

      for (const p of pods) {
        p.pod.update(dt, p.sx < 0 ? leftVel : rightVel, terrainFn);
        p.pod.root.position.x = p.sx * (podBaseX + explodeAmt);
        p.pod.root.position.z = p.sz * (podBaseZ + explodeAmt * 0.45);
        // Independently pitch each corner tread pod slightly over terrain bumps!
        if (terrainFn) {
          const hF = terrainFn(p.pod.root.position.z + 0.6);
          const hR = terrainFn(p.pod.root.position.z - 0.6);
          p.pod.root.rotation.x = Math.atan2(hR - hF, 1.2) * 0.7;
        } else {
          p.pod.root.rotation.x *= 0.85;
        }
      }

      // Smooth High-Clearance Stance + Dorsal VLS Hatch & Launcher Elevation!
      const targetDep = specialDeployed ? 1 : 0;
      deployAmt += (targetDep - deployAmt) * Math.min(1, dt * 4.5);
      chassisLift.position.y = 0.82 + deployAmt * 0.34;
      for (const o of outriggers) o.arm.rotation.z = o.sx * deployAmt * 0.25;

      vlsHatch.position.z = -1.05 - deployAmt * 0.78;
      vlsPod.position.y = 0.62 + deployAmt * 0.46;
      vlsPod.rotation.x = -deployAmt * 0.38;

      turretYaw.rotation.y += (azRad - turretYaw.rotation.y) * Math.min(1, dt * 7);
      gunPivot.rotation.x += (-elRad - gunPivot.rotation.x) * Math.min(1, dt * 7);

      for (const b of barrels) {
        b.recoil = Math.max(0, b.recoil - dt * 5.2);
        b.grp.position.z = -b.recoil * 0.2;
        if (b.flashT > 0) {
          b.flashT -= dt;
          b.flash.group.visible = true;
          b.flash.group.rotation.z = Math.random() * Math.PI;
          b.flash.light.intensity = 22;
        } else {
          b.flash.group.visible = false;
          b.flash.light.intensity = 0;
        }
      }
    },
  };
}

// =========================================================================================================================================
// 03 — AEGIS-S9 MINIMALIST SPLIT-SPINE SIEGE ARTILLERY TANK (2× WIDE MODULAR PODS + DEPLOYABLE SPADES + 155MM ELEVATING MORTAR!)
// =========================================================================================================================================
export function createAegisS9Tank(mats) {
  const root = new THREE.Group();
  root.name = "Tank_AEGIS_S9";

  const podX = 1.66;
  const leftPod = createModularTreadPod(mats, {
    length: 5.2,
    width: 0.78,
    roadWheelCount: 6,
    sideSign: -1,
    skirtMat: mats.sageArmor,
  });
  const rightPod = createModularTreadPod(mats, {
    length: 5.2,
    width: 0.78,
    roadWheelCount: 6,
    sideSign: 1,
    skirtMat: mats.sageArmor,
  });
  leftPod.root.position.set(-podX, 0, 0);
  rightPod.root.position.set(podX, 0, 0);
  root.add(leftPod.root, rightPod.root);

  // ── Brutalist-Minimalist Pale Sage-Titanium Split-Body Siege Hull ──
  const hullGroup = new THREE.Group();
  root.add(hullGroup);

  const lowerChassis = new THREE.Mesh(new THREE.BoxGeometry(2.36, 0.56, 4.95), mats.subframe);
  lowerChassis.position.set(0, 0.78, 0);
  hullGroup.add(lowerChassis);

  // Left & Right Armored Side Casemate Wings (Slide Outward in Siege Mode to Uncover Breech & Autoloader!)
  const casemateWings = [];
  const wingGeo = extrudePoly(
    [
      [-2.35, 0.0],
      [2.25, 0.0],
      [2.55, 0.42],
      [1.85, 0.96],
      [-2.15, 0.96],
      [-2.5, 0.52],
    ],
    0.72,
    0.04
  );
  wingGeo.rotateY(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const wMesh = new THREE.Mesh(wingGeo, mats.sageArmor);
    wMesh.position.set(sx * 0.82, 0.92, 0);
    hullGroup.add(wMesh);
    casemateWings.push({ mesh: wMesh, sx, baseX: sx * 0.82 });
  }

  // Forward Recessed Sensor Bridge across Nose
  const noseArmor = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.54, 0.92), mats.sageArmor);
  noseArmor.position.set(0, 1.18, 2.02);
  noseArmor.rotation.x = 0.25;
  hullGroup.add(noseArmor);
  const noseSensor = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.06, 0.08), mats.glowAmber);
  noseSensor.position.set(0, 1.24, 2.48);
  hullGroup.add(noseSensor);

  // ── Deployable Rear Articulated Hydraulic Ground-Anchor Stabilizer Spades! ──
  const spadePivot = new THREE.Group();
  spadePivot.position.set(0, 0.88, -2.55);
  hullGroup.add(spadePivot);

  for (const sx of [-0.95, 0.95]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.15, 0.22), mats.subframe);
    leg.position.set(sx, -0.52, -0.18);
    leg.rotation.x = 0.35;
    spadePivot.add(leg);

    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.42, 0.14), mats.accentAmber);
    blade.position.set(sx, -1.04, -0.4);
    spadePivot.add(blade);
  }
  const spadeCrossbar = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.18, 0.18), mats.machinedSteel);
  spadeCrossbar.position.set(0, -0.95, -0.35);
  spadePivot.add(spadeCrossbar);

  // ── Elevating Monolithic 155mm Siege Mortar Spine + Twin Chrome Lifting Hydraulic Rams! ──
  const mortarPivot = new THREE.Group();
  mortarPivot.position.set(0, 1.38, -1.55); // Pivots upward from rear hull hinge!
  hullGroup.add(mortarPivot);

  const cradleHousing = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.64, 2.95), mats.graphiteArmor);
  cradleHousing.position.set(0, 0.24, 1.35);
  mortarPivot.add(cradleHousing);

  // Automated Rear Revolving Siege Autoloader Drum!
  const loaderDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.68, 12), mats.machinedSteel);
  loaderDrum.rotation.x = Math.PI * 0.5;
  loaderDrum.position.set(0, 0.24, -0.32);
  mortarPivot.add(loaderDrum);

  // Recoiling 155mm Heavy Siege Barrel Assembly (-0.42m Long Recoil!)
  const mortarRecoil = new THREE.Group();
  mortarRecoil.position.set(0, 0.26, 1.45);
  mortarPivot.add(mortarRecoil);

  const mainTube = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.21, 3.35, 20), mats.machinedSteel);
  mainTube.rotation.x = Math.PI * 0.5;
  mainTube.position.z = 1.65;
  mortarRecoil.add(mainTube);

  const shroudSleeve = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.42, 1.55), mats.sageArmor);
  shroudSleeve.position.z = 1.25;
  mortarRecoil.add(shroudSleeve);

  const muzzleRing = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.48, 16), mats.subframe);
  muzzleRing.rotation.x = Math.PI * 0.5;
  muzzleRing.position.z = 3.4;
  mortarRecoil.add(muzzleRing);

  const siegeFlash = createFlashStar(mats.blastFlashMat, 2.2);
  siegeFlash.group.position.z = 3.68;
  mortarRecoil.add(siegeFlash.group);

  // Twin Chrome Elevation Lifting Rams visibly extending under the mortar spine!
  const liftRams = [];
  for (const sx of [-0.34, 0.34]) {
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 1.0, 12), mats.subframe);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.0, 10), mats.chrome);
    hullGroup.add(cyl, rod);
    liftRams.push({
      sx,
      cyl,
      rod,
      basePt: new THREE.Vector3(sx, 1.05, 0.62),
      topLocal: new THREE.Vector3(sx, 0.02, 2.15),
    });
  }

  let siegeDeployed = true; // Start deployed or toggle cleanly!
  let deployAmt = 1.0;
  let recoilAmt = 0;
  let flashTime = 0;
  let explodeAmt = 0;
  let explodeTarget = 0;
  const _topW = new THREE.Vector3();
  const _dir = new THREE.Vector3();
  const _up = new THREE.Vector3(0, 1, 0);

  return {
    id: "tank-aegis",
    name: "AEGIS-S9 Split-Spine Siege Artillery",
    subtitle: "2× Wide Modular 6-Wheel Pods • Deployable Ground Spades • Elevating 155mm Siege Mortar Spine",
    specs: [
      ["Modular Treads", "2× MOD-T6 Wide (0.78m Track Shoes)"],
      ["Primary Armament", "155mm Elevating Siege Mortar"],
      ["Stabilization", "Folding Rear Hydraulic Anchor Spades"],
      ["Hull Layout", "Turretless Split-Casemate Spine"],
    ],
    specialLabel: "Toggle Siege / Transit Mode",
    canFire: true,
    canTurret: false,
    root,
    pods: [leftPod, rightPod],
    setSkirtsVisible(v) {
      leftPod.setSkirtVisible(v);
      rightPod.setSkirtVisible(v);
    },
    setExploded(on) {
      explodeTarget = on ? 0.78 : 0;
    },
    toggleSpecial() {
      siegeDeployed = !siegeDeployed;
      return siegeDeployed ? "SIEGE DEPLOYED" : "TRANSIT STOWED";
    },
    triggerFire() {
      recoilAmt = 1.0;
      flashTime = 0.11;
    },
    update(dt, { leftVel, rightVel, terrainFn, elRad }) {
      // Lock tracks when siege spades are anchored, or drive cleanly in Transit mode!
      const driveScale = 1 - deployAmt * 0.85;
      leftPod.update(dt, leftVel * driveScale, terrainFn);
      rightPod.update(dt, rightVel * driveScale, terrainFn);

      explodeAmt += (explodeTarget - explodeAmt) * Math.min(1, dt * 6);
      leftPod.root.position.x = -(podX + explodeAmt);
      rightPod.root.position.x = podX + explodeAmt;

      const targetDep = siegeDeployed ? 1 : 0;
      deployAmt += (targetDep - deployAmt) * Math.min(1, dt * 2.8);
      const smooth = deployAmt * deployAmt * (3 - 2 * deployAmt);

      // 1. Unfold Rear Ground-Anchor Spades downward (-1.42 rad = stowed up, 0.16 rad = planted into deck!)
      spadePivot.rotation.x = -1.42 + smooth * 1.58;

      // 2. Slide Left & Right Split Casemate Armor Wings outward to clear breech!
      for (const w of casemateWings) {
        w.mesh.position.x = w.baseX + w.sx * smooth * 0.34;
      }

      // 3. Elevate Monolithic 155mm Siege Mortar Spine smoothly!
      const targetPitch = smooth * (0.68 + Math.max(0, elRad) * 0.55);
      mortarPivot.rotation.x = -targetPitch;

      // Update dynamic chrome lifting rams connecting chassis to mortar spine!
      hullGroup.updateMatrixWorld(true);
      for (const r of liftRams) {
        _topW.copy(r.topLocal);
        mortarPivot.localToWorld(_topW);
        hullGroup.worldToLocal(_topW);
        _dir.subVectors(_topW, r.basePt);
        const len = Math.max(0.25, _dir.length());
        const n = _dir.clone().normalize();

        const cylLen = Math.min(0.68, len * 0.65);
        r.cyl.scale.set(1, cylLen, 1);
        r.cyl.position.copy(r.basePt).addScaledVector(n, cylLen * 0.5);
        r.cyl.quaternion.setFromUnitVectors(_up, n);

        r.rod.scale.set(1, len, 1);
        r.rod.position.copy(r.basePt).addScaledVector(n, len * 0.5);
        r.rod.quaternion.setFromUnitVectors(_up, n);
      }

      // Massive siege long-recoil kick + autoloader drum indexing + chassis suspension rock!
      recoilAmt = Math.max(0, recoilAmt - dt * 1.65);
      mortarRecoil.position.z = 1.45 - recoilAmt * 0.45;
      loaderDrum.rotation.z += recoilAmt * dt * 5.0;
      hullGroup.rotation.x = -recoilAmt * 0.052;
      hullGroup.position.y = -recoilAmt * 0.08;

      if (flashTime > 0) {
        flashTime -= dt;
        siegeFlash.group.visible = true;
        siegeFlash.group.rotation.z = Math.random() * Math.PI;
        siegeFlash.light.intensity = 34;
      } else {
        siegeFlash.group.visible = false;
        siegeFlash.light.intensity = 0;
      }
    },
  };
}
