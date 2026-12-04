import * as THREE from "three";

/*==========================================================================================================================================
  REUSABLE CINEMA OPTICAL & RIG COMPONENTS
  - `buildCinemaPrimeLens`: Multi-element coated optical lens with REAL 9-blade animated mechanical iris diaphragm + rotating focus ring!
  - `buildSwingAwayMatteBox`: 3-stage carbon cinema matte box with articulated French top flag & side eyebrow flags + swing-away arm!
  - `buildWirelessFizMotor`: Side rod-mounted brushless follow-focus motor whose brass gear meshes with the lens focus ring!
  - `buildStudioTripod`: Heavy dual-tube carbon cinema tripod with mid-level spreader & fluid head pan/tilt yoke!
==========================================================================================================================================*/

/**
 * Precision Cinema Prime / Zoom Lens with:
 * - Multi-element recessed blue + violet AR-coated glass
 * - REAL 9-blade mechanical iris diaphragm opening/closing from T1.4 -> T16
 * - Rotating knurled Focus Ring with printed cinema distance scale + optional telescoping zoom barrel!
 */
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
  const plMount = new THREE.Mesh(new THREE.CylinderGeometry(rearR * 1.08, rearR * 1.08, 0.036, 24), mats.polishedChrome);
  plMount.rotation.x = Math.PI * 0.5;
  plMount.position.z = 0.018;
  group.add(plMount);

  // Rear Barrel Housing
  const rearCyl = new THREE.Mesh(new THREE.CylinderGeometry(rearR, rearR * 0.96, length * 0.46, 28), barrelMat);
  rearCyl.rotation.x = Math.PI * 0.5;
  rearCyl.position.z = length * 0.25;
  group.add(rearCyl);

  // Rotating Focus Gear Ring (0.8-pitch cinema teeth + printed distance markings!)
  const focusRing = new THREE.Group();
  focusRing.position.z = length * 0.54;
  group.add(focusRing);

  const focusScale = new THREE.Mesh(
    new THREE.CylinderGeometry(frontR * 0.94, frontR * 0.94, length * 0.24, 32, 1, true),
    mats.focusScaleMat
  );
  focusScale.rotation.x = Math.PI * 0.5;
  focusRing.add(focusScale);

  // Machined 0.8-pitch gear teeth ring
  const gearTeeth = 32;
  const toothGeo = new THREE.BoxGeometry(0.014, 0.014, 0.026);
  for (let i = 0; i < gearTeeth; i++) {
    const a = (i / gearTeeth) * Math.PI * 2;
    const t = new THREE.Mesh(toothGeo, mats.gunmetalAccent);
    t.position.set(Math.cos(a) * (frontR * 0.97), Math.sin(a) * (frontR * 0.97), 0);
    t.rotation.z = a;
    focusRing.add(t);
  }

  // Front Optical Housing (extends subtly on zooms or close focus!)
  const frontGroup = new THREE.Group();
  frontGroup.position.z = length * 0.78;
  group.add(frontGroup);

  // Outer stepped front matte barrel + signature accent ring
  const frontBarrel = new THREE.Mesh(new THREE.CylinderGeometry(frontR, frontR * 0.93, length * 0.44, 32, 1, true), barrelMat);
  frontBarrel.rotation.x = Math.PI * 0.5;
  frontGroup.add(frontBarrel);

  // Thick front lip ring
  const frontLip = new THREE.Mesh(new THREE.TorusGeometry(frontR * 0.96, 0.014, 10, 32), barrelMat);
  frontLip.position.z = length * 0.22;
  frontGroup.add(frontLip);

  const colorBand = new THREE.Mesh(new THREE.TorusGeometry(frontR * 0.99, 0.008, 8, 32), accentMat);
  colorBand.position.z = length * 0.14;
  frontGroup.add(colorBand);

  // Dark optical baffle cavity backing
  const baffle = new THREE.Mesh(new THREE.CircleGeometry(frontR * 0.9, 28), mats.gripRubber);
  baffle.position.z = -length * 0.12;
  frontGroup.add(baffle);

  // Inner Violet-Coated Optical Element
  const innerGlass = new THREE.Mesh(
    new THREE.SphereGeometry(frontR * 0.78, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.32),
    mats.lensCoatedViolet
  );
  innerGlass.rotation.x = Math.PI * 0.5;
  innerGlass.position.z = -length * 0.04;
  frontGroup.add(innerGlass);

  // ── REAL 9-BLADE ANIMATED MECHANICAL IRIS DIAPHRAGM (T1.4 wide open -> T16 stopped down!) ──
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
  irisGroup.position.z = length * 0.04;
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

  // Front Curved Multi-Coated Blue AR Optical Element
  const frontGlass = new THREE.Mesh(
    new THREE.SphereGeometry(frontR * 0.9, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.36),
    mats.lensCoatedBlue
  );
  frontGlass.rotation.x = Math.PI * 0.5;
  frontGlass.position.z = length * 0.09;
  frontGroup.add(frontGlass);

  // Optional Side-Mounted Wireless FIZ Follow-Focus Motor meshing directly with the focus ring!
  let motorGear = null;
  if (hasMotor) {
    const motorGrp = new THREE.Group();
    motorGrp.position.set(frontR + 0.055, -0.02, length * 0.54);
    group.add(motorGrp);

    const motorCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.14, 16), mats.anodizedBlack);
    motorCyl.rotation.x = Math.PI * 0.5;
    motorCyl.position.z = -0.05;
    motorGrp.add(motorCyl);

    const motorCap = new THREE.Mesh(new THREE.CylinderGeometry(0.039, 0.039, 0.015, 16), mats.accentYellow);
    motorCap.rotation.x = Math.PI * 0.5;
    motorCap.position.z = -0.115;
    motorGrp.add(motorCap);

    motorGear = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.032, 16), mats.machinedBrass);
    motorGear.rotation.x = Math.PI * 0.5;
    motorGrp.add(motorGear);
  }

  return {
    group,
    setOptics(iris01, focus01) {
      // iris01: 0 = T1.4 wide open, 1 = T16 closed down
      const bladeRot = iris01 * 0.62;
      for (const b of irisBlades) {
        b.pivot.rotation.z = b.baseA + bladeRot;
      }
      // Focus ring turns smoothly 240°; meshing brass FIZ motor counter-rotates!
      const fAng = (focus01 - 0.5) * 3.8;
      focusRing.rotation.z = fAng;
      if (motorGear) motorGear.rotation.z = -fAng * (frontR / 0.044);
      if (isZoom) {
        frontGroup.position.z = length * 0.78 + focus01 * 0.14;
      } else {
        frontGroup.position.z = length * 0.78 + (1 - focus01) * 0.025;
      }
    },
  };
}

/**
 * Swing-Away 3-Stage Carbon Cinema Matte Box with Articulated Top French Flag & Side Eyebrow Wings!
 */
export function buildSwingAwayMatteBox(mats, width = 0.42, height = 0.28) {
  const swingPivot = new THREE.Group();
  swingPivot.name = "SwingAwayMatteBox";

  // Swing-away pivot arm off left 19mm rail
  const boxGroup = new THREE.Group();
  boxGroup.position.set(width * 0.5 + 0.04, 0, 0);
  swingPivot.add(boxGroup);

  const arm = new THREE.Mesh(new THREE.BoxGeometry(width * 0.52, 0.038, 0.042), mats.gunmetalAccent);
  arm.position.set(width * 0.26, -height * 0.48, -0.04);
  swingPivot.add(arm);

  // Flared 4-wall Carbon Hood Shroud (hollow rectangular cinema sunshade!)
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

  // 2 Slide-in 4x5.65 Filter Tray Knobs on top
  for (let i = 0; i < 2; i++) {
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.032, 10), mats.machinedBrass);
    knob.position.set(width * 0.26 - i * 0.08, height * 0.5 + 0.02, 0.035 + i * 0.035);
    boxGroup.add(knob);
  }

  // Articulated Top French Flag!
  const topFlagPivot = new THREE.Group();
  topFlagPivot.position.set(0, height * 0.5, depth);
  boxGroup.add(topFlagPivot);
  const topFlag = new THREE.Mesh(new THREE.BoxGeometry(width * 1.08, 0.01, 0.22), mats.carbonFiber);
  topFlag.position.set(0, 0, 0.11);
  topFlagPivot.add(topFlag);

  // Articulated Left & Right Side Eyebrow Flags!
  const sideFlags = [];
  for (const sx of [-1, 1]) {
    const sp = new THREE.Group();
    sp.position.set(sx * width * 0.5, 0, depth);
    boxGroup.add(sp);
    const sf = new THREE.Mesh(new THREE.BoxGeometry(0.01, height * 0.94, 0.18), mats.carbonFiber);
    sf.position.set(0, 0, 0.09);
    sp.add(sf);
    sideFlags.push({ pivot: sp, sx });
  }

  return {
    swingPivot,
    setState(swing01, flag01) {
      swingPivot.rotation.y = -swing01 * 1.48;
      topFlagPivot.rotation.x = -0.25 - flag01 * 0.58;
      for (const sf of sideFlags) {
        sf.pivot.rotation.y = sf.sx * (0.22 + flag01 * 0.52);
      }
    },
  };
}

/**
 * Heavy-Duty Dual-Tube Carbon Studio Tripod + Mid-Level Spreader + Fluid Head Base (sits cleanly on Y = 0!).
 */
export function buildStudioTripod(mats, height = 1.28) {
  const root = new THREE.Group();
  root.name = "StudioTripod";

  // Top 150mm Mitchell Bowl Mount
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.1, 24), mats.anodizedBlack);
  bowl.position.y = height;
  root.add(bowl);

  const spreadR = 0.68;
  const legLen = Math.hypot(height, spreadR - 0.14);
  const legAngle = Math.atan2(spreadR - 0.14, height);

  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const legRoot = new THREE.Group();
    legRoot.rotation.y = a;
    root.add(legRoot);

    const legPivot = new THREE.Group();
    legPivot.position.set(0, height - 0.02, 0.14);
    legPivot.rotation.x = legAngle;
    legRoot.add(legPivot);

    // Twin parallel carbon fiber leg tubes
    for (const sx of [-0.042, 0.042]) {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.016, legLen, 10), mats.carbonFiber);
      tube.position.set(sx, -legLen * 0.5, 0);
      legPivot.add(tube);
    }
    // Lower leg clamp & rubber foot pad
    const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 0.05), mats.gunmetalAccent);
    clamp.position.set(0, -legLen * 0.54, 0);
    legPivot.add(clamp);

    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.052, 0.036, 12), mats.gripRubber);
    foot.position.set(0, 0.018, spreadR);
    legRoot.add(foot);

    // Mid-level spreader strut
    const spreader = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.024, spreadR * 0.56), mats.gunmetalAccent);
    spreader.position.set(0, height * 0.42, spreadR * 0.28);
    legRoot.add(spreader);
  }

  const spreadHub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 16), mats.anodizedBlack);
  spreadHub.position.y = height * 0.42;
  root.add(spreadHub);

  return root;
}
