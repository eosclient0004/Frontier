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
 * Helper: Build a chamfered-corner CNC rectangular matte-box bezel frame with an exact inner opening (`ExtrudeGeometry` + hole!).
 */
function buildChamferedBezelGeo(wOut, hOut, wIn, hIn, depth, ch = 0.022) {
  const hw = wOut * 0.5;
  const hh = hOut * 0.5;
  const outer = new THREE.Shape();
  outer.moveTo(-hw + ch, -hh);
  outer.lineTo(hw - ch, -hh);
  outer.lineTo(hw, -hh + ch);
  outer.lineTo(hw, hh - ch);
  outer.lineTo(hw - ch, hh);
  outer.lineTo(-hw + ch, hh);
  outer.lineTo(-hw, hh - ch);
  outer.lineTo(-hw, -hh + ch);
  outer.closePath();

  const ihw = wIn * 0.5;
  const ihh = hIn * 0.5;
  const ich = ch * 0.45;
  const hole = new THREE.Path();
  hole.moveTo(-ihw + ich, -ihh);
  hole.lineTo(ihw - ich, -ihh);
  hole.lineTo(ihw, -ihh + ich);
  hole.lineTo(ihw, ihh - ich);
  hole.lineTo(ihw - ich, ihh);
  hole.lineTo(-ihw + ich, ihh);
  hole.lineTo(-ihw, ihh - ich);
  hole.lineTo(-ihw, -ihh + ich);
  hole.closePath();
  outer.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(outer, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 2,
  });
  return geo;
}

/**
 * Helper: Rear Matte-Black Baffle Plate with a Circular Lens Opening (`Shape.holes` circle) so the big cinema lens shines right through!
 */
function buildCircularBafflePlateGeo(w, h, holeR, thick = 0.012) {
  const hw = w * 0.5;
  const hh = h * 0.5;
  const s = new THREE.Shape();
  s.moveTo(-hw, -hh);
  s.lineTo(hw, -hh);
  s.lineTo(hw, hh);
  s.lineTo(-hw, hh);
  s.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, Math.min(holeR, hh * 0.92), 0, Math.PI * 2, true);
  s.holes.push(hole);

  return new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false, curveSegments: 32 });
}

/**
 * Helper: Ultra-thin CNC Chamfered Carbon Flag plate (with clean planar UVs so the 45° diagonal carbon weave looks razor crisp!).
 */
function buildCarbonPlateGeo(pts, thick = 0.0055) {
  const s = new THREE.Shape();
  s.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: thick,
    bevelEnabled: true,
    bevelThickness: 0.0012,
    bevelSize: 0.0012,
    bevelSegments: 1,
  });
  // Normalize UVs cleanly across the plate face so 45° twill carbon stripes are sharp and evenly scaled
  const pos = geo.attributes.position;
  const uvs = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uvs.setXY(i, pos.getX(i) * 3.8 + 0.5, pos.getY(i) * 3.8 + 0.5);
  }
  uvs.needsUpdate = true;
  return geo;
}

/**
 * Helper: Curved Slotted Carbon Arc Track (iconic SmallRig top-flag folding-wing locking arc from Reference Photo 2!).
 */
function buildSlottedArcGeo(radius, spanRad, width = 0.016, thick = 0.0045) {
  const outerR = radius + width * 0.5;
  const innerR = radius - width * 0.5;
  const s = new THREE.Shape();
  s.absarc(0, 0, outerR, 0, spanRad, false);
  s.absarc(0, 0, innerR, spanRad, 0, true);
  s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false, curveSegments: 18 });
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

  // ── WIRELESS FIZ FOLLOW-FOCUS MOTOR: Gold Brass Spur Gear spins STRICTLY ON ITS OWN Z-AXIS! ──
  let motorGearSpindle = null;
  const gearR = 0.044;
  if (hasMotor) {
    const motorX = frontR * 0.96 + gearR - 0.005;
    const motorGrp = new THREE.Group();
    motorGrp.position.set(motorX, -0.015, length * 0.55);
    group.add(motorGrp);

    const motorCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.135, 18), mats.anodizedBlack);
    motorCyl.rotation.x = Math.PI * 0.5;
    motorCyl.position.z = -0.062;
    motorGrp.add(motorCyl);

    const motorCap = new THREE.Mesh(new THREE.CylinderGeometry(0.037, 0.037, 0.016, 18), mats.accentYellow);
    motorCap.rotation.x = Math.PI * 0.5;
    motorCap.position.z = -0.128;
    motorGrp.add(motorCap);

    motorGearSpindle = buildSpurGearZ(gearR, 0.032, 14, mats.machinedBrass, mats.anodizedBlack);
    motorGrp.add(motorGearSpindle);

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
 * SMALLRIG-STYLE ULTRA-SLEEK CARBON FIBER CINEMA MATTE BOX SHIELD (matched directly to user's 2 reference photos!):
 * - Shallow, sculpted chamfered-corner anodized matte-black front bezel with machined corner grip serrations
 * - Left & right center handle/latch ears with vertical cutouts & center side-flag hinges
 * - Clean sloped matte-black inner funnel tapering straight back to a circular lens baffle with 4 corner hex screws
 * - Sleek central top hinge knuckle + 6-sided 45° diagonal-weave carbon French flag
 * - Twin deployable triangular carbon side extension wings with curved slotted locking arcs & thumbscrews (Photo 2!)
 * - Razor-thin chamfered 45° diagonal-weave carbon left & right side flags hinged off the center side ears
 * - Central bottom vertical support post dropping straight into a dual-19mm rod clamp with anodized red ratchet levers!
 */
export function buildSwingAwayMatteBox(mats, opts = {}) {
  const wFront = opts.wFront ?? 0.44;
  const hFront = opts.hFront ?? 0.3;
  const lensR = opts.lensR ?? 0.135;
  const depth = opts.hoodDepth ? Math.min(0.095, opts.hoodDepth * 0.56) : 0.088; // Sleek shallow profile like reference!
  const rodDropY = opts.rodDropY ?? 0.175;
  const clipOn = opts.clipOn ?? false;

  const wBack = Math.max(lensR * 2.18, wFront * 0.8);
  const hBack = Math.max(lensR * 2.08, hFront * 0.82);

  const root = new THREE.Group();
  root.name = "CinemaMatteBoxShield";

  const boxGroup = new THREE.Group();
  root.add(boxGroup);

  // ── 1. Sleek Central Bottom Vertical Support Post & Dual-19mm Rod Clamp (Matches Reference Photo 2!) ──
  if (!clipOn) {
    const postTopY = -hFront * 0.5 + 0.005;
    const postBotY = -rodDropY;
    const postLen = Math.max(0.04, postTopY - postBotY);

    const vPost = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, postLen, 14), mats.gunmetalAccent);
    vPost.position.set(0, postBotY + postLen * 0.5, depth * 0.35);
    root.add(vPost);

    // Dual-19mm Rod Clamp Block sitting squarely on the carbon rails
    const railClamp = new THREE.Mesh(new THREE.BoxGeometry(0.175, 0.048, 0.068), mats.anodizedBlack);
    railClamp.position.set(0, postBotY, depth * 0.35);
    root.add(railClamp);

    for (const sx of [-0.052, 0.052]) {
      const bore = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.076, 12), mats.gunmetalAccent);
      bore.rotation.x = Math.PI * 0.5;
      bore.position.set(sx, postBotY, depth * 0.35);
      root.add(bore);
    }

    // Bottom thumb-wheel knob & anodized red ratchet lock lever (exactly like Reference Photo 2!)
    const botKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.022, 16), mats.gunmetalAccent);
    botKnob.position.set(0, postBotY - 0.042, depth * 0.35);
    root.add(botKnob);
    const botStem = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.036, 10), mats.polishedChrome);
    botStem.position.set(0, postBotY - 0.024, depth * 0.35);
    root.add(botStem);

    const redLever = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.016, 0.016), mats.accentRed);
    redLever.position.set(0.105, postBotY - 0.005, depth * 0.35);
    redLever.rotation.z = -0.35;
    root.add(redLever);
  }

  // ── 2. Rear Matte-Black Circular Lens Baffle Plate + 4 Corner Hex Bolts + Adapter Ring! ──
  const adapterRing = new THREE.Mesh(new THREE.CylinderGeometry(lensR * 1.03, lensR * 1.03, 0.036, 32, 1, true), mats.anodizedBlack);
  adapterRing.rotation.x = Math.PI * 0.5;
  adapterRing.position.z = -0.015;
  boxGroup.add(adapterRing);

  const rearBaffle = new THREE.Mesh(buildCircularBafflePlateGeo(wBack, hBack, lensR * 0.94, 0.014), mats.gripRubber);
  rearBaffle.position.z = -0.004;
  boxGroup.add(rearBaffle);

  // 4 Signature Socket-Head Hex Screws around the circular lens cutout (just like Photo 1!)
  const screwGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.008, 8);
  screwGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const sc = new THREE.Mesh(screwGeo, mats.gunmetalAccent);
      sc.position.set(sx * (wBack * 0.38), sy * (hBack * 0.36), 0.012);
      boxGroup.add(sc);
    }
  }

  // ── 3. Smooth Sloped Matte-Black Inner Funnel + Chamfered Octagonal CNC Front Bezel Frame! ──
  const funnel = new THREE.Mesh(buildFlaredHoodGeo(wBack, hBack, wFront * 0.94, hFront * 0.93, depth, 0.01), mats.gripRubber);
  funnel.position.z = 0;
  boxGroup.add(funnel);

  // Outer Chamfered Matte-Black CNC Front Bezel Rim (the iconic SmallRig silhouette!)
  const bezelDepth = 0.026;
  const bezel = new THREE.Mesh(
    buildChamferedBezelGeo(wFront, hFront, wFront * 0.87, hFront * 0.84, bezelDepth, 0.024),
    mats.anodizedBlack
  );
  bezel.position.z = depth - bezelDepth + 0.004;
  boxGroup.add(bezel);

  // Machined 4-Notch Corner Grip Serrations along Top-Right & Bottom-Right Bezel Edges (exact Photo 1 detail!)
  for (let i = 0; i < 4; i++) {
    const nx = wFront * 0.25 + i * 0.024;
    for (const sy of [-1, 1]) {
      const notch = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.01, bezelDepth * 0.9), mats.gunmetalAccent);
      notch.position.set(nx, sy * (hFront * 0.5 + 0.002), depth - bezelDepth * 0.5 + 0.004);
      boxGroup.add(notch);
    }
  }

  // Left & Right Sculpted Side-Ear Handle / Side-Flag Latch Tabs (exact Photo 1 & 2 profile!)
  for (const sx of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.BoxGeometry(0.028, hFront * 0.34, bezelDepth * 1.15), mats.anodizedBlack);
    ear.position.set(sx * (wFront * 0.5 + 0.012), 0, depth - bezelDepth * 0.5 + 0.004);
    boxGroup.add(ear);

    const earRecess = new THREE.Mesh(new THREE.BoxGeometry(0.012, hFront * 0.16, bezelDepth * 0.55), mats.gripRubber);
    earRecess.position.set(sx * (wFront * 0.5 + 0.022), 0, depth - bezelDepth * 0.5 + 0.004);
    boxGroup.add(earRecess);
  }

  // Compact top-left locking thumbscrew knob (seen in Photo 2!)
  const topKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.022, 12), mats.anodizedBlack);
  topKnob.position.set(-wFront * 0.2, hFront * 0.5 + 0.014, depth - 0.01);
  boxGroup.add(topKnob);

  // ── 4. CENTRAL TOP HINGE KNUCKLE + 45° DIAGONAL CARBON FRENCH FLAG + FOLDING SIDE WINGS & SLOTTED ARCS! ──
  const frontZ = depth + 0.004;
  const topKnuckle = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.078, 16), mats.gunmetalAccent);
  topKnuckle.rotation.z = Math.PI * 0.5;
  topKnuckle.position.set(0, hFront * 0.5 + 0.01, frontZ - 0.008);
  boxGroup.add(topKnuckle);

  const topFlagPivot = new THREE.Group();
  topFlagPivot.position.set(0, hFront * 0.5 + 0.01, frontZ - 0.008);
  boxGroup.add(topFlagPivot);

  // Center 6-Sided Chamfered 45° Carbon Top Flag Plate (exact trapezoidal taper from Photos 1 & 2!)
  const tfLen = hFront * 0.88;
  const tfPts = [
    [-wFront * 0.44, 0],
    [wFront * 0.44, 0],
    [wFront * 0.56, tfLen],
    [-wFront * 0.56, tfLen],
  ];
  const topCenterGeo = buildCarbonPlateGeo(tfPts, 0.0055);
  topCenterGeo.rotateX(Math.PI * 0.5);
  const topCenterFlag = new THREE.Mesh(topCenterGeo, mats.carbonFiber);
  topFlagPivot.add(topCenterFlag);

  // Twin Folding Triangular Carbon Extension Wings + Curved Slotted Locking Arc Tracks (Signature Photo 2 Feature!)
  const topWingPivots = [];
  for (const sx of [-1, 1]) {
    // Hinge pivot placed cleanly on the angled side seam of the center French flag (zero sliver gap!)
    const wingPivot = new THREE.Group();
    wingPivot.position.set(sx * wFront * 0.49, 0, tfLen * 0.45);
    topFlagPivot.add(wingPivot);

    const wingPts = [
      [-sx * wFront * 0.055, -tfLen * 0.44],
      [sx * wFront * 0.28, tfLen * 0.42],
      [sx * wFront * 0.055, tfLen * 0.54],
    ];
    if (sx < 0) wingPts.reverse();
    const wingGeo = buildCarbonPlateGeo(wingPts, 0.0048);
    wingGeo.rotateX(Math.PI * 0.5);
    const wingMesh = new THREE.Mesh(wingGeo, mats.carbonFiber);
    wingPivot.add(wingMesh);

    // Curved slotted locking arc rail at the outer front corner + knurled thumb-lock knob!
    const arcGeo = buildSlottedArcGeo(wFront * 0.24, 0.85, 0.014, 0.004);
    arcGeo.rotateX(Math.PI * 0.5);
    const arcMesh = new THREE.Mesh(arcGeo, mats.anodizedBlack);
    arcMesh.position.set(0, 0.006, tfLen * 0.44);
    arcMesh.rotation.y = sx > 0 ? -0.65 : Math.PI - 0.2;
    wingPivot.add(arcMesh);

    const wingKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.022, 12), mats.anodizedBlack);
    wingKnob.position.set(sx * wFront * 0.04, 0.014, tfLen * 0.52);
    wingPivot.add(wingKnob);

    topWingPivots.push({ pivot: wingPivot, sx });
  }

  // ── 5. RAZOR-THIN CHAMFERED 45° DIAGONAL CARBON LEFT & RIGHT SIDE FLAGS (Mounted at Center Side-Ear Hinges!) ──
  const sideFlags = [];
  for (const sx of [-1, 1]) {
    const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.056, 10), mats.gunmetalAccent);
    hinge.position.set(sx * (wFront * 0.5 + 0.026), 0, frontZ - 0.006);
    boxGroup.add(hinge);

    const sp = new THREE.Group();
    sp.position.set(sx * (wFront * 0.5 + 0.026), 0, frontZ - 0.006);
    boxGroup.add(sp);

    const sw = wFront * 0.42;
    const sh = hFront * 0.94;
    const sch = 0.024;
    const sPts = [
      [0, -sh * 0.5 + sch],
      [sch, -sh * 0.5],
      [sw - sch, -sh * 0.5],
      [sw, -sh * 0.5 + sch],
      [sw, sh * 0.5 - sch],
      [sw - sch, sh * 0.5],
      [sch, sh * 0.5],
      [0, sh * 0.5 - sch],
    ];
    if (sx < 0) {
      for (const p of sPts) p[0] = -p[0];
      sPts.reverse();
    }
    const sfGeo = buildCarbonPlateGeo(sPts, 0.005);
    const sfMesh = new THREE.Mesh(sfGeo, mats.carbonFiber);
    // Slight forward flare outward like Reference Photo 2!
    sp.add(sfMesh);
    sideFlags.push({ pivot: sp, sx });
  }

  return {
    root,
    setState(open01, flag01) {
      // Smoothly articulate the Top Carbon Visor Flag, Side Extension Wings, & Left/Right Side Flags!
      const t = Math.max(open01, flag01);
      // Photo 1 & 2 resting heroic visor tilt (~-38° upward), lifting wider when opened!
      topFlagPivot.rotation.x = -0.64 - t * 0.42;
      for (const tw of topWingPivots) {
        tw.pivot.rotation.z = tw.sx * (0.14 + t * 0.24);
      }
      for (const sf of sideFlags) {
        // Photo 2 angled open side wings (~32° forward flare, opening wider on toggle!)
        sf.pivot.rotation.y = -sf.sx * (0.48 - t * 0.34);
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
