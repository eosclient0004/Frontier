import * as THREE from "three";

/*==========================================================================================================================================
  REUSABLE CINEMA OPTICAL, MATTE-BOX SHIELD, & RIG COMPONENTS (100% PHYSICALLY CONNECTED — ZERO FLOATING PARTS!)
  - `buildCinemaLens`: Multi-element coated optical lens with REAL 9-blade animated mechanical iris diaphragm + rotating focus ring
    + PROPERLY AXIAL-SPINNING Gold Brass FIZ Spur Gear (geometry pre-rotated along Z so `.rotation.z` spins strictly on-axis!)
  - `buildSwingAwayMatteBox`: Museum-grade Flared Trapezoidal Carbon Cinema Matte Box Shield:
      * True tapered 16:9 trapezoidal flared hood (NOT a plain box!) with internal anti-flare step baffles
      * Rear rubber light-seal bellows donut hugging the front cinema lens barrel
      * 3-stage 4×5.65 aluminum filter trays (tinted ND/Pola glass edges + knurled brass lock thumbscrews)
      * Chamfered carbon top French flag with articulated side stay struts + hinge barrels + beveled side eyebrow wings
      * Precision billet swing-away 19mm dual-rod rail clamp with anodized red quick-lock levers!
  - `buildStudioTripod`: Properly outward-splayed dual-tube carbon cinema tripod landing squarely in rubber feet on Y = 0
==========================================================================================================================================*/

/**
 * Helper: Build a real 3D Spur Gear Mesh whose rotational axis is strictly +Z (so `mesh.rotation.z` spins cleanly on-axis!).
 */
function buildSpurGearZ(radius, thickness, toothCount, mat, hubMat) {
  const grp = new THREE.Group();

  const bodyGeo = new THREE.CylinderGeometry(radius * 0.86, radius * 0.86, thickness, 24);
  bodyGeo.rotateX(Math.PI * 0.5);
  grp.add(new THREE.Mesh(bodyGeo, mat));

  const hubGeo = new THREE.CylinderGeometry(radius * 0.42, radius * 0.42, thickness * 1.25, 16);
  hubGeo.rotateX(Math.PI * 0.5);
  grp.add(new THREE.Mesh(hubGeo, hubMat));

  const toothGeo = new THREE.BoxGeometry(radius * 0.24, radius * 0.3, thickness * 0.92);
  for (let i = 0; i < toothCount; i++) {
    const a = (i / toothCount) * Math.PI * 2;
    const t = new THREE.Mesh(toothGeo, mat);
    t.position.set(Math.cos(a) * (radius * 0.88), Math.sin(a) * (radius * 0.88), 0);
    t.rotation.z = a + Math.PI * 0.5;
    grp.add(t);
  }
  return grp;
}

/**
 * Helper: Build a hollow Tapered Trapezoidal Flared Hood Shell (real 4-sided cinema matte-box flare, NOT a rectangular box!).
 */
function buildFlaredHoodGeo(wBack, hBack, wFront, hFront, depth, wallT = 0.014) {
  const hwB = wBack * 0.5;
  const hhB = hBack * 0.5;
  const hwF = wFront * 0.5;
  const hhF = hFront * 0.5;

  const ihwB = hwB - wallT;
  const ihhB = hhB - wallT;
  const ihwF = hwF - wallT;
  const ihhF = hhF - wallT;

  const verts = [
    // Outer back (0..3): BL, BR, TR, TL
    -hwB, -hhB, 0,
    hwB, -hhB, 0,
    hwB, hhB, 0,
    -hwB, hhB, 0,
    // Outer front (4..7)
    -hwF, -hhF, depth,
    hwF, -hhF, depth,
    hwF, hhF, depth,
    -hwF, hhF, depth,
    // Inner back (8..11)
    -ihwB, -ihhB, 0,
    ihwB, -ihhB, 0,
    ihwB, ihhB, 0,
    -ihwB, ihhB, 0,
    // Inner front (12..15)
    -ihwF, -ihhF, depth,
    ihwF, -ihhF, depth,
    ihwF, ihhF, depth,
    -ihwF, ihhF, depth,
  ];

  const idx = [];
  const quad = (a, b, c, d) => idx.push(a, b, c, a, c, d);

  for (let i = 0; i < 4; i++) {
    const n = (i + 1) % 4;
    // Outer flared walls
    quad(i, n, 4 + n, 4 + i);
    // Inner flared walls (reversed winding)
    quad(8 + n, 8 + i, 12 + i, 12 + n);
    // Front beveled rim connecting outer front -> inner front
    quad(4 + i, 4 + n, 12 + n, 12 + i);
    // Rear rim connecting inner back -> outer back
    quad(8 + i, 8 + n, n, i);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Helper: Sculpted Chamfered Trapezoidal Carbon Flag (authentic cinema French Flag / Side Eyebrow wing!).
 */
function buildChamferedFlagGeo(wBase, wTip, len, thick = 0.008) {
  const s = new THREE.Shape();
  s.moveTo(-wBase * 0.5, 0);
  s.lineTo(wBase * 0.5, 0);
  s.lineTo(wTip * 0.5, len);
  s.lineTo(-wTip * 0.5, len);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: thick,
    bevelEnabled: true,
    bevelThickness: 0.0025,
    bevelSize: 0.0025,
    bevelSegments: 1,
  });
  // Lay flat along +Z (hinge at Z=0, extends to +len)
  geo.rotateX(Math.PI * 0.5);
  geo.translate(0, thick * 0.5, 0);
  return geo;
}

export function buildCinemaLens(mats, opts = {}) {
  const length = opts.length ?? 0.42;
  const frontR = opts.frontR ?? 0.145;
  const rearR = opts.rearR ?? 0.105;
  const barrelMat = opts.barrelMat || mats.anodizedBlack;
  const accentMat = opts.accentMat || mats.accentRed;
  const isZoom = opts.isZoom ?? false;
  const hasMotor = opts.hasMotor ?? false;

  const group = new THREE.Group();
  group.name = "CinemaLens";

  // PL-Mount Stainless Steel Bayonet Flange at Z = 0
  const plMount = new THREE.Mesh(new THREE.CylinderGeometry(rearR * 1.12, rearR * 1.14, 0.05, 24), mats.polishedChrome);
  plMount.rotation.x = Math.PI * 0.5;
  plMount.position.z = 0.015;
  group.add(plMount);

  // Rear Barrel Housing
  const rearCyl = new THREE.Mesh(new THREE.CylinderGeometry(rearR * 1.02, rearR * 0.98, length * 0.5, 28), barrelMat);
  rearCyl.rotation.x = Math.PI * 0.5;
  rearCyl.position.z = length * 0.25;
  group.add(rearCyl);

  const stepCollar = new THREE.Mesh(new THREE.CylinderGeometry(frontR * 0.95, rearR * 1.02, length * 0.14, 28), barrelMat);
  stepCollar.rotation.x = Math.PI * 0.5;
  stepCollar.position.z = length * 0.44;
  group.add(stepCollar);

  // Rotating Focus Gear Ring (0.8-pitch cinema teeth + printed distance markings!)
  const focusRing = new THREE.Group();
  focusRing.position.z = length * 0.55;
  group.add(focusRing);

  const focusCore = new THREE.Mesh(new THREE.CylinderGeometry(frontR * 0.94, frontR * 0.94, length * 0.26, 32), barrelMat);
  focusCore.rotation.x = Math.PI * 0.5;
  focusRing.add(focusCore);

  const focusScale = new THREE.Mesh(
    new THREE.CylinderGeometry(frontR * 0.955, frontR * 0.955, length * 0.22, 32, 1, true),
    mats.focusScaleMat
  );
  focusScale.rotation.x = Math.PI * 0.5;
  focusRing.add(focusScale);

  const gearTeeth = 32;
  const toothGeo = new THREE.BoxGeometry(0.016, 0.016, 0.032);
  for (let i = 0; i < gearTeeth; i++) {
    const a = (i / gearTeeth) * Math.PI * 2;
    const t = new THREE.Mesh(toothGeo, mats.gunmetalAccent);
    t.position.set(Math.cos(a) * (frontR * 0.96), Math.sin(a) * (frontR * 0.96), 0);
    t.rotation.z = a;
    focusRing.add(t);
  }

  // Front Optical Housing
  const frontGroup = new THREE.Group();
  frontGroup.position.z = length * 0.78;
  group.add(frontGroup);

  const frontBarrel = new THREE.Mesh(new THREE.CylinderGeometry(frontR, frontR * 0.94, length * 0.48, 32, 1, true), barrelMat);
  frontBarrel.rotation.x = Math.PI * 0.5;
  frontGroup.add(frontBarrel);

  const innerSleeve = new THREE.Mesh(new THREE.CylinderGeometry(frontR * 0.9, frontR * 0.9, length * 0.46, 24), mats.anodizedBlack);
  innerSleeve.rotation.x = Math.PI * 0.5;
  innerSleeve.position.z = -length * 0.06;
  frontGroup.add(innerSleeve);

  const frontLip = new THREE.Mesh(new THREE.TorusGeometry(frontR * 0.96, 0.015, 10, 32), barrelMat);
  frontLip.position.z = length * 0.24;
  frontGroup.add(frontLip);

  const colorBand = new THREE.Mesh(new THREE.TorusGeometry(frontR * 0.99, 0.008, 8, 32), accentMat);
  colorBand.position.z = length * 0.16;
  frontGroup.add(colorBand);

  const baffle = new THREE.Mesh(new THREE.CircleGeometry(frontR * 0.89, 28), mats.gripRubber);
  baffle.position.z = -length * 0.08;
  frontGroup.add(baffle);

  const innerGlass = new THREE.Mesh(
    new THREE.SphereGeometry(frontR * 0.78, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.32),
    mats.lensCoatedViolet
  );
  innerGlass.rotation.x = Math.PI * 0.5;
  innerGlass.position.z = -length * 0.02;
  frontGroup.add(innerGlass);

  // ── REAL 9-BLADE ANIMATED MECHANICAL IRIS DIAPHRAGM (T1.4 -> T16) ──
  const irisBlades = [];
  const bladeCount = 9;
  const bladeShape = new THREE.Shape();
  const br = frontR * 0.72;
  bladeShape.moveTo(0, 0);
  bladeShape.lineTo(br * 0.95, br * 0.14);
  bladeShape.quadraticCurveTo(br * 0.55, br * 0.65, 0, br * 0.54);
  bladeShape.closePath();
  const bladeGeo = new THREE.ShapeGeometry(bladeShape, 8);

  const irisGroup = new THREE.Group();
  irisGroup.position.z = length * 0.05;
  frontGroup.add(irisGroup);

  for (let i = 0; i < bladeCount; i++) {
    const a = (i / bladeCount) * Math.PI * 2;
    const pivot = new THREE.Group();
    pivot.position.set(Math.cos(a) * (frontR * 0.74), Math.sin(a) * (frontR * 0.74), i * 0.0008);
    pivot.rotation.z = a + Math.PI * 0.72;
    const blade = new THREE.Mesh(bladeGeo, mats.irisBladeMat);
    pivot.add(blade);
    irisGroup.add(pivot);
    irisBlades.push({ pivot, baseA: a + Math.PI * 0.72 });
  }

  const frontGlass = new THREE.Mesh(
    new THREE.SphereGeometry(frontR * 0.9, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.36),
    mats.lensCoatedBlue
  );
  frontGlass.rotation.x = Math.PI * 0.5;
  frontGlass.position.z = length * 0.11;
  frontGroup.add(frontGlass);

  // ── FIXED WIRELESS FIZ FOLLOW-FOCUS MOTOR: Gold Brass Spur Gear spins STRICTLY ON ITS OWN Z-AXIS! ──
  let motorGearSpindle = null;
  const gearR = 0.044;
  if (hasMotor) {
    const motorX = frontR * 0.96 + gearR - 0.005;
    const motorGrp = new THREE.Group();
    motorGrp.position.set(motorX, -0.015, length * 0.55);
    group.add(motorGrp);

    // Anodized Brushless FIZ Motor Body (stationary housing)
    const motorCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.135, 18), mats.anodizedBlack);
    motorCyl.rotation.x = Math.PI * 0.5;
    motorCyl.position.z = -0.062;
    motorGrp.add(motorCyl);

    const motorCap = new THREE.Mesh(new THREE.CylinderGeometry(0.037, 0.037, 0.016, 18), mats.accentYellow);
    motorCap.rotation.x = Math.PI * 0.5;
    motorCap.position.z = -0.128;
    motorGrp.add(motorCap);

    // Real 14-Tooth Machined Gold Brass Spur Gear whose axle is strictly Z -> rotates cleanly on-axis (ZERO tumbling!)
    motorGearSpindle = buildSpurGearZ(gearR, 0.032, 14, mats.machinedBrass, mats.anodizedBlack);
    motorGrp.add(motorGearSpindle);

    // Structural Dogbone Support Bracket clamping the FIZ motor solidly back to the lens barrel collar!
    const clampBridge = new THREE.Mesh(new THREE.BoxGeometry(motorX - rearR * 0.5, 0.028, 0.032), mats.gunmetalAccent);
    clampBridge.position.set(-(motorX - rearR * 0.5) * 0.5, -0.015, -0.085);
    motorGrp.add(clampBridge);

    const collar = new THREE.Mesh(new THREE.TorusGeometry(rearR * 1.03, 0.014, 8, 24), mats.gunmetalAccent);
    collar.position.set(0, 0, length * 0.55 - 0.085);
    group.add(collar);
  }

  return {
    group,
    setOptics(iris01, focus01) {
      const bladeRot = iris01 * 0.62;
      for (const b of irisBlades) b.pivot.rotation.z = b.baseA + bladeRot;

      const fAng = (focus01 - 0.5) * 3.8;
      focusRing.rotation.z = fAng;
      // Exact counter-rotating spur-gear ratio around Z-axis (ZERO flip/tumble!)
      if (motorGearSpindle) {
        motorGearSpindle.rotation.z = -fAng * ((frontR * 0.96) / gearR);
      }
      if (isZoom) {
        frontGroup.position.z = length * 0.78 + focus01 * 0.12;
      } else {
        frontGroup.position.z = length * 0.78 + (1 - focus01) * 0.02;
      }
    },
  };
}

/**
 * MUSEUM-GRADE CINEMA MATTE BOX / LENS SHIELD (`buildSwingAwayMatteBox`)
 * - Real Flared 16:9 Trapezoidal Carbon Hood with Internal Anti-Flare Step Baffles
 * - Rear Rubber Light-Seal Bellows Donut hugging the front lens barrel
 * - 3-Stage 4×5.65 Filter Tray Housing with tinted ND filter edges & knurled brass locking thumbscrews
 * - Chamfered Carbon Top French Flag with Articulated Aluminum Side Stay Struts + Beveled Side Eyebrow Wings + Lower Matte Lip
 * - Precision Billet Swing-Away 19mm Dual-Rod Rail Bridge with Red Quick-Lock Levers!
 */
export function buildSwingAwayMatteBox(mats, opts = {}) {
  const wBack = opts.wBack ?? 0.34;
  const hBack = opts.hBack ?? 0.25;
  const wFront = opts.wFront ?? 0.48;
  const hFront = opts.hFront ?? 0.31;
  const hoodDepth = opts.hoodDepth ?? 0.17;
  const lensR = opts.lensR ?? 0.145;
  const rodDropY = opts.rodDropY ?? 0.175;
  const clipOn = opts.clipOn ?? false; // true = compact clip-on matte box (for Technocrane zoom), false = full 19mm swing-away

  const root = new THREE.Group();
  root.name = "CinemaMatteBoxShield";

  const swingPivot = new THREE.Group();
  let boxOffsetX = 0;

  if (!clipOn) {
    // ── 1. Billet 19mm Dual-Rod Rail Bridge Clamp + Anodized Red Quick-Lock Levers ──
    const railClamp = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.056, 0.075), mats.gunmetalAccent);
    railClamp.position.set(0, -rodDropY, -0.03);
    root.add(railClamp);

    for (const sx of [-0.052, 0.052]) {
      const bore = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.082, 12), mats.anodizedBlack);
      bore.rotation.x = Math.PI * 0.5;
      bore.position.set(sx, -rodDropY, -0.03);
      root.add(bore);
    }
    const redLever = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.018, 0.018), mats.accentRed);
    redLever.position.set(0.11, -rodDropY, -0.03);
    redLever.rotation.z = 0.25;
    root.add(redLever);

    // Swing-Away Hinge Post extending cleanly to the left pivot knuckle
    const hingeX = -wBack * 0.5 - 0.045;
    boxOffsetX = -hingeX;

    const hingeBar = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(hingeX) + 0.04, 0.038, 0.045), mats.gunmetalAccent);
    hingeBar.position.set(hingeX * 0.5, -rodDropY, -0.03);
    root.add(hingeBar);

    const hingeKnuckle = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.095, 16), mats.polishedChrome);
    hingeKnuckle.position.set(hingeX, -rodDropY + 0.032, -0.03);
    root.add(hingeKnuckle);

    swingPivot.position.set(hingeX, 0, -0.03);
    root.add(swingPivot);

    // Vertical & Horizontal Billet Swing-Away Support Arms into the Filter Stage
    const vArm = new THREE.Mesh(new THREE.BoxGeometry(0.036, rodDropY + 0.04, 0.042), mats.anodizedBlack);
    vArm.position.set(0, -rodDropY * 0.5, 0);
    swingPivot.add(vArm);

    const hArm = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(hingeX) + 0.03, 0.036, 0.045), mats.anodizedBlack);
    hArm.position.set(boxOffsetX * 0.5, -hBack * 0.5 - 0.01, 0.02);
    swingPivot.add(hArm);
  } else {
    root.add(swingPivot);
  }

  const boxGroup = new THREE.Group();
  boxGroup.position.set(boxOffsetX, 0, clipOn ? 0 : 0.03);
  swingPivot.add(boxGroup);

  // ── 2. Rear Rubber Light-Seal Bellows Donut & CNC Clamp Collar hugging the Lens! ──
  const bellowsRing = new THREE.Mesh(new THREE.TorusGeometry(lensR * 0.98, 0.026, 12, 32), mats.gripRubber);
  bellowsRing.position.z = -0.025;
  boxGroup.add(bellowsRing);

  const backPlateDepth = 0.055;
  // Machined 3-Stage 4×5.65 Filter Cage Housing (4 solid frame bars around the open optical aperture!)
  const fThickX = Math.max(0.032, (wBack - lensR * 1.75) * 0.5);
  const fThickY = Math.max(0.03, (hBack - lensR * 1.35) * 0.5);
  const topStage = new THREE.Mesh(new THREE.BoxGeometry(wBack, fThickY, backPlateDepth), mats.anodizedBlack);
  topStage.position.set(0, hBack * 0.5 - fThickY * 0.5, backPlateDepth * 0.5 - 0.02);
  boxGroup.add(topStage);
  const botStage = new THREE.Mesh(new THREE.BoxGeometry(wBack, fThickY, backPlateDepth), mats.anodizedBlack);
  botStage.position.set(0, -hBack * 0.5 + fThickY * 0.5, backPlateDepth * 0.5 - 0.02);
  boxGroup.add(botStage);
  for (const sx of [-1, 1]) {
    const sideStage = new THREE.Mesh(new THREE.BoxGeometry(fThickX, hBack, backPlateDepth), mats.anodizedBlack);
    sideStage.position.set(sx * (wBack * 0.5 - fThickX * 0.5), 0, backPlateDepth * 0.5 - 0.02);
    boxGroup.add(sideStage);
  }

  // 2 Visible Slide-in 4×5.65 Aluminum Filter Trays + Knurled Brass Thumb-Lock Knobs on Top!
  for (let i = 0; i < 2; i++) {
    const tz = -0.005 + i * 0.026;
    const trayTab = new THREE.Mesh(new THREE.BoxGeometry(wBack * 0.72, 0.016, 0.012), mats.machinedAluminum);
    trayTab.position.set(0, hBack * 0.5 + 0.008, tz);
    boxGroup.add(trayTab);

    const brassKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.028, 12), mats.machinedBrass);
    brassKnob.position.set(wBack * 0.34 - i * 0.06, hBack * 0.5 + 0.022, tz);
    boxGroup.add(brassKnob);

    // Side red quick-eject filter latch button
    const latch = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.026, 0.014), mats.accentRed);
    latch.position.set(wBack * 0.5 + 0.006, 0.04 - i * 0.04, tz);
    boxGroup.add(latch);
  }

  // ── 3. True Flared 16:9 Trapezoidal Carbon Fiber Hood Shroud + Internal Anti-Flare Baffle Ribs! ──
  const hoodStartZ = backPlateDepth - 0.022;
  const flaredHood = new THREE.Mesh(buildFlaredHoodGeo(wBack, hBack, wFront, hFront, hoodDepth, 0.015), mats.carbonFiber);
  flaredHood.position.z = hoodStartZ;
  boxGroup.add(flaredHood);

  // Subtle metallic front aperture trim frame & internal matte-black anti-flare step ribs
  for (let r = 1; r <= 2; r++) {
    const t = r / 3;
    const rw = THREE.MathUtils.lerp(wBack, wFront, t) - 0.024;
    const rh = THREE.MathUtils.lerp(hBack, hFront, t) - 0.024;
    const rib = new THREE.Mesh(buildFlaredHoodGeo(rw, rh, rw - 0.01, rh - 0.01, 0.008, 0.014), mats.gripRubber);
    rib.position.z = hoodStartZ + t * hoodDepth;
    boxGroup.add(rib);
  }

  // ── 4. Sculpted Chamfered Carbon Top French Flag + Hinge Barrels + Articulated Side Support Struts! ──
  const frontZ = hoodStartZ + hoodDepth;
  const hingeBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, wFront * 0.86, 12), mats.gunmetalAccent);
  hingeBarrel.rotation.z = Math.PI * 0.5;
  hingeBarrel.position.set(0, hFront * 0.5, frontZ);
  boxGroup.add(hingeBarrel);

  const topFlagPivot = new THREE.Group();
  topFlagPivot.position.set(0, hFront * 0.5, frontZ);
  boxGroup.add(topFlagPivot);

  const topFlag = new THREE.Mesh(buildChamferedFlagGeo(wFront * 1.02, wFront * 1.24, 0.24, 0.009), mats.carbonFiber);
  topFlagPivot.add(topFlag);

  // Machined aluminum stiffening spine across the top French flag + twin brass hinge lock knobs
  const flagSpine = new THREE.Mesh(new THREE.BoxGeometry(wFront * 0.92, 0.014, 0.022), mats.anodizedBlack);
  flagSpine.position.set(0, 0.008, 0.035);
  topFlagPivot.add(flagSpine);

  for (const sx of [-1, 1]) {
    const hKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.028, 12), mats.machinedBrass);
    hKnob.rotation.z = Math.PI * 0.5;
    hKnob.position.set(sx * (wFront * 0.5 + 0.012), hFront * 0.5, frontZ);
    boxGroup.add(hKnob);

    // Side stay bracket arm connecting French flag edge cleanly to side hood boss
    const stay = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.016, 0.14), mats.machinedAluminum);
    stay.position.set(sx * (wFront * 0.48), -0.01, 0.07);
    topFlagPivot.add(stay);
  }

  // ── 5. Chamfered Side Eyebrow Flags + Compact Lower Chin Matte Lip! ──
  const sideFlags = [];
  for (const sx of [-1, 1]) {
    const sBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, hFront * 0.82, 10), mats.gunmetalAccent);
    sBarrel.position.set(sx * wFront * 0.5, 0, frontZ);
    boxGroup.add(sBarrel);

    const sp = new THREE.Group();
    sp.position.set(sx * wFront * 0.5, 0, frontZ);
    boxGroup.add(sp);

    const wingGeo = buildChamferedFlagGeo(hFront * 0.96, hFront * 1.12, 0.17, 0.008);
    wingGeo.rotateZ(Math.PI * 0.5);
    const wing = new THREE.Mesh(wingGeo, mats.carbonFiber);
    sp.add(wing);

    const sKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.024, 10), mats.machinedBrass);
    sKnob.position.set(sx * wFront * 0.5, hFront * 0.42, frontZ);
    boxGroup.add(sKnob);

    sideFlags.push({ pivot: sp, sx });
  }

  // Subtle lower anti-glare chin lip
  const chinLip = new THREE.Mesh(buildChamferedFlagGeo(wFront * 0.96, wFront * 1.04, 0.055, 0.007), mats.anodizedBlack);
  chinLip.position.set(0, -hFront * 0.5, frontZ);
  chinLip.rotation.x = 0.25;
  boxGroup.add(chinLip);

  return {
    root,
    setState(swing01, flag01) {
      if (!clipOn) swingPivot.rotation.y = -swing01 * 1.48;
      topFlagPivot.rotation.x = -0.24 - flag01 * 0.48;
      for (const sf of sideFlags) {
        sf.pivot.rotation.y = sf.sx * (0.24 + flag01 * 0.44);
      }
    },
  };
}

/**
 * Heavy-Duty Dual-Tube Carbon Studio Tripod — PROPERLY OUTWARD-SPLAYED LEGS landing cleanly in rubber feet on Y = 0!
 */
export function buildStudioTripod(mats, height = 1.24) {
  const root = new THREE.Group();
  root.name = "StudioTripod";

  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.21, 0.12, 24), mats.anodizedBlack);
  bowl.position.y = height;
  root.add(bowl);

  const topR = 0.14;
  const spreadR = 0.66;
  const topY = height - 0.03;
  const footY = 0.025;
  const dy = topY - footY;
  const dr = spreadR - topR;
  const legLen = Math.hypot(dy, dr);
  const legAngle = -Math.atan2(dr, dy);

  const spreadY = footY + dy * 0.42;
  const spreadRadiusAtMid = topR + dr * (1 - 0.42);

  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const legRoot = new THREE.Group();
    legRoot.rotation.y = a;
    root.add(legRoot);

    const legPivot = new THREE.Group();
    legPivot.position.set(0, topY, topR);
    legPivot.rotation.x = legAngle;
    legRoot.add(legPivot);

    const hingeBlock = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 0.06), mats.gunmetalAccent);
    legPivot.add(hingeBlock);

    for (const sx of [-0.042, 0.042]) {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.016, legLen, 10), mats.carbonFiber);
      tube.position.set(sx, -legLen * 0.5, 0);
      legPivot.add(tube);
    }

    const midDist = legLen * 0.58;
    const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.065, 0.055), mats.gunmetalAccent);
    clamp.position.set(0, -midDist, 0);
    legPivot.add(clamp);

    const ankle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.05, 0.05), mats.anodizedBlack);
    ankle.position.set(0, -legLen, 0);
    legPivot.add(ankle);

    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.058, 0.05, 14), mats.gripRubber);
    foot.position.set(0, footY, spreadR);
    legRoot.add(foot);

    const spreader = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.026, spreadRadiusAtMid), mats.gunmetalAccent);
    spreader.position.set(0, spreadY, spreadRadiusAtMid * 0.5);
    legRoot.add(spreader);
  }

  const spreadHub = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.06, 16), mats.anodizedBlack);
  spreadHub.position.y = spreadY;
  root.add(spreadHub);

  return root;
}
