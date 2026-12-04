import * as THREE from "three";

/*==========================================================================================================================================
  REUSABLE CINEMA OPTICAL & RIG COMPONENTS (100% PHYSICALLY CONNECTED — ZERO FLOATING PARTS!)
  - `buildCinemaLens`: Multi-element coated optical lens with REAL 9-blade animated mechanical iris diaphragm + rotating focus ring
    + mechanically clamped Wireless FIZ Motor (connected via real dogbone bracket to lens/rail!)
  - `buildSwingAwayMatteBox`: 3-stage carbon cinema matte box with dual-19mm rod clamp block + swing-away arm + articulated French flags
  - `buildStudioTripod`: Properly outward-splayed dual-tube carbon cinema tripod legs landing squarely inside rubber feet + spreader
==========================================================================================================================================*/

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

  // PL-Mount Stainless Steel Bayonet Flange at Z = 0 (overlaps cleanly 12mm into camera front plate!)
  const plMount = new THREE.Mesh(new THREE.CylinderGeometry(rearR * 1.12, rearR * 1.14, 0.05, 24), mats.polishedChrome);
  plMount.rotation.x = Math.PI * 0.5;
  plMount.position.z = 0.015;
  group.add(plMount);

  // Rear Barrel Housing
  const rearCyl = new THREE.Mesh(new THREE.CylinderGeometry(rearR * 1.02, rearR * 0.98, length * 0.5, 28), barrelMat);
  rearCyl.rotation.x = Math.PI * 0.5;
  rearCyl.position.z = length * 0.25;
  group.add(rearCyl);

  // Step-up Taper Collar connecting rear barrel smoothly to wider focus ring & front barrel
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

  // Machined 0.8-pitch gear teeth ring
  const gearTeeth = 32;
  const toothGeo = new THREE.BoxGeometry(0.016, 0.016, 0.032);
  for (let i = 0; i < gearTeeth; i++) {
    const a = (i / gearTeeth) * Math.PI * 2;
    const t = new THREE.Mesh(toothGeo, mats.gunmetalAccent);
    t.position.set(Math.cos(a) * (frontR * 0.96), Math.sin(a) * (frontR * 0.96), 0);
    t.rotation.z = a;
    focusRing.add(t);
  }

  // Front Optical Housing (extends subtly on zooms or close focus — overlaps focusCore solidly!)
  const frontGroup = new THREE.Group();
  frontGroup.position.z = length * 0.78;
  group.add(frontGroup);

  const frontBarrel = new THREE.Mesh(new THREE.CylinderGeometry(frontR, frontR * 0.94, length * 0.48, 32, 1, true), barrelMat);
  frontBarrel.rotation.x = Math.PI * 0.5;
  frontGroup.add(frontBarrel);

  // Solid inner tube sleeve so front barrel connects seamlessly into focus ring with zero light gap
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

  // Side-Mounted Wireless FIZ Follow-Focus Motor with REAL meshing brass gear & structural clamp arm!
  let motorGear = null;
  if (hasMotor) {
    const gearR = 0.042;
    // Exact gear-center distance so brass teeth physically mesh directly into focus ring teeth!
    const motorX = frontR * 0.96 + gearR - 0.006;
    const motorGrp = new THREE.Group();
    motorGrp.position.set(motorX, -0.015, length * 0.55);
    group.add(motorGrp);

    const motorCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.14, 16), mats.anodizedBlack);
    motorCyl.rotation.x = Math.PI * 0.5;
    motorCyl.position.z = -0.055;
    motorGrp.add(motorCyl);

    const motorCap = new THREE.Mesh(new THREE.CylinderGeometry(0.037, 0.037, 0.016, 16), mats.accentYellow);
    motorCap.rotation.x = Math.PI * 0.5;
    motorCap.position.z = -0.125;
    motorGrp.add(motorCap);

    motorGear = new THREE.Mesh(new THREE.CylinderGeometry(gearR, gearR, 0.034, 18), mats.machinedBrass);
    motorGear.rotation.x = Math.PI * 0.5;
    motorGrp.add(motorGear);

    // Structural Dogbone Support Bracket clamping the FIZ motor cleanly back to the lens barrel/PL-flange!
    const clampBridge = new THREE.Mesh(new THREE.BoxGeometry(motorX - rearR * 0.5, 0.028, 0.032), mats.gunmetalAccent);
    clampBridge.position.set(-(motorX - rearR * 0.5) * 0.5, -0.02, -0.085);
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
      if (motorGear) motorGear.rotation.z = -fAng * (frontR / 0.042);
      if (isZoom) {
        frontGroup.position.z = length * 0.78 + focus01 * 0.12;
      } else {
        frontGroup.position.z = length * 0.78 + (1 - focus01) * 0.02;
      }
    },
  };
}

/**
 * Swing-Away 3-Stage Carbon Cinema Matte Box with REAL Dual-19mm Rod Clamp Block & Swing-Away Knuckle Arm!
 * Placed at the exact optical axis center (0, lensY, frontZ); rodDropY specifies distance down to the 19mm rods.
 */
export function buildSwingAwayMatteBox(mats, width = 0.4, height = 0.28, rodDropY = 0.2) {
  const root = new THREE.Group();
  root.name = "SwingAwayMatteBoxRig";

  // Fixed Dual-19mm Rail Clamp Block mounted directly onto the carbon 19mm rods!
  const railClamp = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.052, 0.068), mats.gunmetalAccent);
  railClamp.position.set(0, -rodDropY, -0.02);
  root.add(railClamp);

  // Horizontal Swing-Away Hinge Post extending to the left hinge pivot
  const hingeX = -width * 0.5 - 0.035;
  const hingeBar = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(hingeX) + 0.04, 0.036, 0.042), mats.gunmetalAccent);
  hingeBar.position.set(hingeX * 0.5, -rodDropY, -0.02);
  root.add(hingeBar);

  const hingePin = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.09, 12), mats.polishedChrome);
  hingePin.position.set(hingeX, -rodDropY + 0.03, -0.02);
  root.add(hingePin);

  // Pivoting Swing-Away Arm + Matte Box Shroud!
  const swingPivot = new THREE.Group();
  swingPivot.position.set(hingeX, 0, -0.02);
  root.add(swingPivot);

  // Vertical riser & horizontal bracket carrying the matte box solidly from the hinge pin!
  const vArm = new THREE.Mesh(new THREE.BoxGeometry(0.034, rodDropY + 0.04, 0.038), mats.anodizedBlack);
  vArm.position.set(0, -rodDropY * 0.5, 0);
  swingPivot.add(vArm);

  const boxGroup = new THREE.Group();
  boxGroup.position.set(-hingeX, 0, 0.02);
  swingPivot.add(boxGroup);

  const hArm = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(hingeX) + 0.02, 0.034, 0.038), mats.anodizedBlack);
  hArm.position.set(-hingeX * 0.5, -height * 0.5, 0);
  swingPivot.add(hArm);

  // Rear Rubber Light-Seal Donut Ring hugging the front of the cinema lens!
  const rearPlate = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.022), mats.anodizedBlack);
  rearPlate.position.set(0, 0, 0.01);
  // Make rear plate a 4-bar frame so the lens glass shines straight through cleanly!
  const frameT = 0.055;
  const rpTop = new THREE.Mesh(new THREE.BoxGeometry(width, frameT, 0.028), mats.anodizedBlack);
  rpTop.position.set(0, height * 0.5 - frameT * 0.5, 0.01);
  boxGroup.add(rpTop);
  const rpBot = new THREE.Mesh(new THREE.BoxGeometry(width, frameT, 0.028), mats.anodizedBlack);
  rpBot.position.set(0, -height * 0.5 + frameT * 0.5, 0.01);
  boxGroup.add(rpBot);
  for (const sx of [-1, 1]) {
    const rpSide = new THREE.Mesh(new THREE.BoxGeometry(frameT, height, 0.028), mats.anodizedBlack);
    rpSide.position.set(sx * (width * 0.5 - frameT * 0.5), 0, 0.01);
    boxGroup.add(rpSide);
  }
  void rearPlate;

  // Flared 4-wall Carbon Hood Shroud
  const wallT = 0.016;
  const depth = 0.16;
  const topW = new THREE.Mesh(new THREE.BoxGeometry(width, wallT, depth), mats.carbonFiber);
  topW.position.set(0, height * 0.5, depth * 0.5);
  boxGroup.add(topW);

  const botW = new THREE.Mesh(new THREE.BoxGeometry(width, wallT, depth), mats.carbonFiber);
  botW.position.set(0, -height * 0.5, depth * 0.5);
  boxGroup.add(botW);

  for (const sx of [-1, 1]) {
    const sideW = new THREE.Mesh(new THREE.BoxGeometry(wallT, height, depth), mats.carbonFiber);
    sideW.position.set(sx * width * 0.5, 0, depth * 0.5);
    boxGroup.add(sideW);
  }

  for (let i = 0; i < 2; i++) {
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.032, 10), mats.machinedBrass);
    knob.position.set(width * 0.24 - i * 0.08, height * 0.5 + 0.018, 0.035 + i * 0.035);
    boxGroup.add(knob);
  }

  // Articulated Top French Flag
  const topFlagPivot = new THREE.Group();
  topFlagPivot.position.set(0, height * 0.5, depth);
  boxGroup.add(topFlagPivot);
  const topFlag = new THREE.Mesh(new THREE.BoxGeometry(width * 1.06, 0.01, 0.2), mats.carbonFiber);
  topFlag.position.set(0, 0, 0.1);
  topFlagPivot.add(topFlag);

  // Articulated Left & Right Side Eyebrow Flags
  const sideFlags = [];
  for (const sx of [-1, 1]) {
    const sp = new THREE.Group();
    sp.position.set(sx * width * 0.5, 0, depth);
    boxGroup.add(sp);
    const sf = new THREE.Mesh(new THREE.BoxGeometry(0.01, height * 0.94, 0.16), mats.carbonFiber);
    sf.position.set(0, 0, 0.08);
    sp.add(sf);
    sideFlags.push({ pivot: sp, sx });
  }

  return {
    root,
    setState(swing01, flag01) {
      swingPivot.rotation.y = -swing01 * 1.48;
      topFlagPivot.rotation.x = -0.22 - flag01 * 0.55;
      for (const sf of sideFlags) {
        sf.pivot.rotation.y = sf.sx * (0.2 + flag01 * 0.5);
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

  // Top 150mm Mitchell Bowl Mount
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
  // IMPORTANT: Negative rotation around +X tilts local -Y OUTWARD toward +Z!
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

    // Upper hinge yoke bolted into the Mitchell bowl
    const hingeBlock = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 0.06), mats.gunmetalAccent);
    legPivot.add(hingeBlock);

    // Twin parallel carbon fiber upper leg tubes
    for (const sx of [-0.042, 0.042]) {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.016, legLen, 10), mats.carbonFiber);
      tube.position.set(sx, -legLen * 0.5, 0);
      legPivot.add(tube);
    }

    // Mid-leg locking clamp block (positioned cleanly right where spreader connects!)
    const midDist = legLen * 0.58;
    const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.065, 0.055), mats.gunmetalAccent);
    clamp.position.set(0, -midDist, 0);
    legPivot.add(clamp);

    // Lower ankle collar & heavy rubber foot pad resting squarely on Y = 0!
    const ankle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.05, 0.05), mats.anodizedBlack);
    ankle.position.set(0, -legLen, 0);
    legPivot.add(ankle);

    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.058, 0.05, 14), mats.gripRubber);
    foot.position.set(0, footY, spreadR);
    legRoot.add(foot);

    // Mid-level horizontal spreader strut spanning seamlessly from central hub to mid-leg clamp!
    const spreader = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.026, spreadRadiusAtMid), mats.gunmetalAccent);
    spreader.position.set(0, spreadY, spreadRadiusAtMid * 0.5);
    legRoot.add(spreader);
  }

  const spreadHub = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.06, 16), mats.anodizedBlack);
  spreadHub.position.y = spreadY;
  root.add(spreadHub);

  return root;
}
