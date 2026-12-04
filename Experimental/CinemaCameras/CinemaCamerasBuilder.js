import * as THREE from "three";
import { createDynamicOledDisplay } from "./CameraMaterials.js";
import { buildCinemaLens, buildStudioTripod, buildSwingAwayMatteBox } from "./CameraComponents.js";

/*==========================================================================================================================================
  5 MODERN & HIGH-END CINEMA CAMERA TYPES — 100% MECHANICALLY CONNECTED (ZERO FLOATING PARTS, ZERO VINTAGE FILLER!)
    01. CINE-PRO 65 LF  — Flagship Large-Format Digital Cinema Camera (Flared Carbon Matte Box Shield, Gold FIZ Gear, Fluid Tripod)
    02. CHRONO-65 IMAX  — 65mm Large-Format Film Camera on Elevating Studio Dolly (Spinning Dual 1000ft Reels + Visible Film Loop!)
    03. PHANTOM-HS 1000 — 1000 FPS Ultra-High-Speed Cinema Camera on Motorized Tracking Slider (Hot-Swap CineMag + Flared Matte Box!)
    04. APEX-RONIN CINE — 3-Axis Brushless Gyro-Stabilized Cinema Gimbal on Overhead EasyRig Boom (Active Horizon Lock!)
    05. TITAN-CRANE 30  — Telescoping Studio Technocrane & Robotic Remote Head (Clip-On Flared Matte Box + 24–290mm Telephoto Zoom!)
==========================================================================================================================================*/

function addCheesePlateHoles(parent, mat, w, d, y, nx = 4, nz = 5) {
  const holeGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.01, 8);
  for (let ix = 0; ix < nx; ix++) {
    for (let iz = 0; iz < nz; iz++) {
      const m = new THREE.Mesh(holeGeo, mat);
      m.position.set(
        -w * 0.36 + (ix / Math.max(1, nx - 1)) * w * 0.72,
        y,
        -d * 0.38 + (iz / Math.max(1, nz - 1)) * d * 0.76
      );
      parent.add(m);
    }
  }
}

// =========================================================================================================================================
// 01 — CINE-PRO 65 LF (FLAGSHIP STUDIO LARGE-FORMAT DIGITAL CINEMA CAMERA)
// =========================================================================================================================================
export function createStudioDigitalCineCamera(mats) {
  const root = new THREE.Group();
  root.name = "CinemaCam_CinePro65LF";

  const tripod = buildStudioTripod(mats, 1.24);
  root.add(tripod);

  const panGroup = new THREE.Group();
  panGroup.position.y = 1.32;
  root.add(panGroup);

  const headBase = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.12, 24), mats.anodizedBlack);
  panGroup.add(headBase);

  const tiltGroup = new THREE.Group();
  tiltGroup.position.y = 0.12;
  panGroup.add(tiltGroup);

  const headCradle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.28), mats.gunmetalAccent);
  tiltGroup.add(headCradle);

  // Unified Side-Rosette Pan Handle Assembly
  const panRosette = new THREE.Group();
  panRosette.position.set(0.14, 0.0, -0.06);
  panRosette.rotation.x = -0.32;
  tiltGroup.add(panRosette);

  const rosetteKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.05, 16), mats.anodizedBlack);
  rosetteKnob.rotation.z = Math.PI * 0.5;
  panRosette.add(rosetteKnob);

  const panBar = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.58, 10), mats.anodizedBlack);
  panBar.rotation.x = Math.PI * 0.5;
  panBar.position.set(0.025, 0, -0.28);
  panRosette.add(panBar);

  const panGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.19, 12), mats.gripRubber);
  panGrip.rotation.x = Math.PI * 0.5;
  panGrip.position.set(0.025, 0, -0.58);
  panRosette.add(panGrip);

  // 19mm Studio Bridge Plate & Twin Carbon Support Rods
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.065, 0.38), mats.anodizedBlack);
  bridge.position.set(0, 0.105, 0.04);
  tiltGroup.add(bridge);

  for (const sx of [-0.052, 0.052]) {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.94, 10), mats.carbonFiber);
    rod.rotation.x = Math.PI * 0.5;
    rod.position.set(sx, 0.105, 0.3);
    tiltGroup.add(rod);
  }

  // Flagship Modular Anodized Magnesium Cinema Body
  const bodyY = 0.28;
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.29, 0.48), mats.matteMagnesium);
  body.position.set(0, bodyY, -0.02);
  tiltGroup.add(body);

  const topPlate = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.026, 0.44), mats.anodizedBlack);
  topPlate.position.set(0, bodyY + 0.155, -0.02);
  tiltGroup.add(topPlate);
  addCheesePlateHoles(tiltGroup, mats.gunmetalAccent, 0.22, 0.44, bodyY + 0.168, 4, 6);

  const handleFront = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.14, 0.045), mats.anodizedBlack);
  handleFront.position.set(0, bodyY + 0.22, 0.12);
  tiltGroup.add(handleFront);
  const handleRear = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.14, 0.045), mats.anodizedBlack);
  handleRear.position.set(0, bodyY + 0.22, -0.18);
  tiltGroup.add(handleRear);
  const handleBar = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.046, 0.4), mats.gripRubber);
  handleBar.position.set(0, bodyY + 0.285, -0.04);
  tiltGroup.add(handleBar);

  for (let i = 0; i < 6; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.275, 0.012, 0.018), mats.anodizedBlack);
    fin.position.set(0, bodyY - 0.07 + i * 0.026, -0.16);
    tiltGroup.add(fin);
  }

  const tallyFront = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.022, 0.022), mats.tallyOff);
  tallyFront.position.set(0, bodyY + 0.12, 0.22);
  tiltGroup.add(tallyFront);
  const tallyRear = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.024, 0.022), mats.tallyOff);
  tallyRear.position.set(0, bodyY + 0.12, -0.26);
  tiltGroup.add(tallyRear);

  const oled = createDynamicOledDisplay("CINE-PRO 65", "24.000");
  const oledBezel = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.12, 0.21), mats.anodizedBlack);
  oledBezel.position.set(-0.134, bodyY + 0.02, 0.04);
  tiltGroup.add(oledBezel);
  const oledScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.19, 0.095), oled.mat);
  oledScreen.rotation.y = -Math.PI * 0.5;
  oledScreen.position.set(-0.147, bodyY + 0.02, 0.04);
  tiltGroup.add(oledScreen);

  const monArm = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.24, 8), mats.gunmetalAccent);
  monArm.position.set(0.11, bodyY + 0.23, 0.04);
  monArm.rotation.z = -0.58;
  tiltGroup.add(monArm);
  const monBody = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.03), mats.anodizedBlack);
  monBody.position.set(0.21, bodyY + 0.33, 0.04);
  monBody.rotation.y = -0.28;
  tiltGroup.add(monBody);
  const monFace = new THREE.Mesh(new THREE.PlaneGeometry(0.215, 0.118), oled.mat);
  monFace.position.set(0.205, bodyY + 0.33, 0.023);
  monFace.rotation.y = Math.PI - 0.28;
  tiltGroup.add(monFace);

  const battery = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.21, 0.12), mats.anodizedBlack);
  battery.position.set(0, bodyY - 0.01, -0.31);
  tiltGroup.add(battery);
  const battStripe = new THREE.Mesh(new THREE.BoxGeometry(0.175, 0.018, 0.04), mats.accentYellow);
  battStripe.position.set(0, bodyY + 0.06, -0.31);
  tiltGroup.add(battStripe);

  const evfBracket = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.032, 0.04), mats.gunmetalAccent);
  evfBracket.position.set(-0.14, bodyY + 0.11, -0.08);
  tiltGroup.add(evfBracket);
  const evfTube = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.26, 16), mats.anodizedBlack);
  evfTube.rotation.x = Math.PI * 0.5;
  evfTube.position.set(-0.175, bodyY + 0.11, -0.15);
  tiltGroup.add(evfTube);
  const evfCup = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.014, 10, 18), mats.gripRubber);
  evfCup.position.set(-0.175, bodyY + 0.11, -0.28);
  tiltGroup.add(evfCup);

  // Master Anamorphic 50mm T1.4 Cinema Prime + Properly Axial-Spinning Gold FIZ Spur Gear!
  const lens = buildCinemaLens(mats, {
    length: 0.44,
    frontR: 0.145,
    rearR: 0.105,
    accentMat: mats.accentYellow,
    hasMotor: true,
  });
  lens.group.position.set(0, bodyY, 0.21);
  tiltGroup.add(lens.group);

  // Museum-Grade Flared Trapezoidal Carbon Matte Box Shield clamped onto the 19mm rods!
  const matteBox = buildSwingAwayMatteBox(mats, {
    wBack: 0.34,
    hBack: 0.25,
    wFront: 0.5,
    hFront: 0.32,
    hoodDepth: 0.18,
    lensR: 0.145,
    rodDropY: bodyY - 0.105,
  });
  matteBox.root.position.set(0, bodyY, 0.67);
  tiltGroup.add(matteBox.root);

  let matteSwingOpen = false;
  let swingAmt = 0;
  let frameCounter = 0;
  let oledTimer = 0;

  return {
    id: "cam-cinepro",
    name: "CINE-PRO 65 LF — Flagship Studio Digital Cine",
    subtitle: "Large-Format 6.5K RAW • Flared Carbon Matte Box Shield + 3-Stage Filter Cage • Axial Gold FIZ Spur Gear • Fluid Tripod",
    specs: [
      ["Format", "65mm Open-Gate Digital RAW (24/60 FPS)"],
      ["Optics", "50mm T1.4 Prime • 9-Blade Iris + Gold FIZ"],
      ["Lens Shield", "Flared Carbon Matte Box + French Flags"],
      ["Support", "150mm Fluid Head & Carbon Studio Tripod"],
    ],
    specialLabel: "Swing Matte Box Shield",
    root,
    toggleSpecial() {
      matteSwingOpen = !matteSwingOpen;
      return matteSwingOpen ? "MATTE BOX SWUNG OPEN" : "MATTE BOX LOCKED";
    },
    update(dt, { recording, iris01, focus01, panRad, tiltRad }) {
      panGroup.rotation.y = panRad;
      tiltGroup.rotation.x = -tiltRad;

      swingAmt += ((matteSwingOpen ? 1 : 0) - swingAmt) * Math.min(1, dt * 4.5);
      matteBox.setState(swingAmt, swingAmt);
      lens.setOptics(iris01, focus01);

      tallyFront.material = recording ? mats.tallyRec : mats.tallyOff;
      tallyRear.material = recording ? mats.tallyRec : mats.tallyOff;

      if (recording) frameCounter += dt * 24;
      oledTimer += dt;
      if (oledTimer > 0.12) {
        oledTimer = 0;
        const tStop = 1.4 + iris01 * 14.6;
        const focusM = 0.6 + Math.pow(focus01, 2.2) * 24;
        oled.redraw(recording, frameCounter, tStop, focusM);
      }
    },
  };
}

// =========================================================================================================================================
// 02 — CHRONO-65 IMAX (65MM 15-PERF LARGE-FORMAT FILM CAMERA ON ELEVATING STUDIO DOLLY!)
// =========================================================================================================================================
export function createImax65FilmCamera(mats) {
  const root = new THREE.Group();
  root.name = "CinemaCam_Chrono65IMAX";

  const dollyBase = new THREE.Group();
  root.add(dollyBase);

  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.12, 1.38), mats.castIron);
  deck.position.y = 0.25;
  dollyBase.add(deck);
  const deckTrim = new THREE.Mesh(new THREE.BoxGeometry(1.09, 0.028, 1.41), mats.accentYellow);
  deckTrim.position.y = 0.31;
  dollyBase.add(deckTrim);

  const wheelGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.1, 20);
  wheelGeo.rotateZ(Math.PI * 0.5);
  for (const sz of [-0.48, 0.48]) {
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 1.28, 12), mats.gunmetalAccent);
    axle.rotation.z = Math.PI * 0.5;
    axle.position.set(0, 0.18, sz);
    dollyBase.add(axle);

    for (const sx of [-0.62, 0.62]) {
      const fork = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, 0.09), mats.castIron);
      fork.position.set(sx * 0.85, 0.22, sz);
      dollyBase.add(fork);

      const w = new THREE.Mesh(wheelGeo, mats.gripRubber);
      w.position.set(sx, 0.18, sz);
      dollyBase.add(w);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.11, 14), mats.machinedAluminum);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(sx, 0.18, sz);
      dollyBase.add(hub);
    }
  }

  const colCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.08, 24), mats.gunmetalAccent);
  colCollar.position.y = 0.34;
  dollyBase.add(colCollar);

  const outerCol = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.68, 22), mats.anodizedBlack);
  outerCol.position.y = 0.68;
  dollyBase.add(outerCol);

  const riserGroup = new THREE.Group();
  riserGroup.position.y = 1.05;
  dollyBase.add(riserGroup);

  const chromeRam = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.88, 22), mats.polishedChrome);
  chromeRam.position.y = -0.34;
  riserGroup.add(chromeRam);

  const riserFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.17, 0.075, 24), mats.anodizedBlack);
  riserFlange.position.y = 0.09;
  riserGroup.add(riserFlange);

  const panGroup = new THREE.Group();
  panGroup.position.y = 0.14;
  riserGroup.add(panGroup);

  const panDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.18, 0.08, 24), mats.gunmetalAccent);
  panGroup.add(panDisc);

  const tiltGroup = new THREE.Group();
  tiltGroup.position.y = 0.11;
  panGroup.add(tiltGroup);

  const headBlock = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.16, 0.44), mats.gunmetalAccent);
  tiltGroup.add(headBlock);

  const bodyY = 0.29;
  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.44, 0.62), mats.machinedAluminum);
  mainBody.position.set(0, bodyY, 0.02);
  tiltGroup.add(mainBody);

  for (const sx of [-1, 1]) {
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.34, 0.48), mats.anodizedBlack);
    plate.position.set(sx * 0.235, bodyY, 0.02);
    tiltGroup.add(plate);
  }
  const tally = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.028, 0.024), mats.tallyOff);
  tally.position.set(0, bodyY + 0.18, 0.33);
  tiltGroup.add(tally);

  // Twin-Chamber Horizontal 1000ft 65mm Film Magazine with Visible Spinning Reels
  const magGroup = new THREE.Group();
  magGroup.position.set(0, bodyY + 0.36, -0.14);
  tiltGroup.add(magGroup);

  const magHousing = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.32, 0.88), mats.anodizedBlack);
  magGroup.add(magHousing);

  const magHatchPivot = new THREE.Group();
  magHatchPivot.position.set(-0.28, 0.165, 0);
  magGroup.add(magHatchPivot);
  const magWindow = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.022, 0.84), mats.smokedGlass);
  magWindow.position.set(0.27, 0, 0);
  magHatchPivot.add(magWindow);

  const reels = [];
  for (const rz of [-0.21, 0.21]) {
    const reelGrp = new THREE.Group();
    reelGrp.position.set(0, 0.04, rz);
    magGroup.add(reelGrp);

    const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.016, 24), mats.machinedAluminum);
    flange.position.y = 0.075;
    reelGrp.add(flange);

    const filmRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.12, 24), mats.filmRibbon);
    reelGrp.add(filmRoll);

    for (let s = 0; s < 4; s++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.018, 0.026), mats.accentRed);
      bar.position.y = 0.088;
      bar.rotation.y = (s / 4) * Math.PI;
      reelGrp.add(bar);
    }
    reels.push(reelGrp);
  }

  const filmStrip = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.1, 0.42), mats.filmRibbon);
  filmStrip.position.set(0.18, 0.04, 0);
  magGroup.add(filmStrip);

  const dialFace = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.022, 18), mats.whiteDisc);
  dialFace.rotation.z = Math.PI * 0.5;
  dialFace.position.set(-0.242, bodyY + 0.06, -0.14);
  tiltGroup.add(dialFace);
  const footageNeedle = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.065, 0.012), mats.accentRed);
  footageNeedle.position.set(-0.255, bodyY + 0.06, -0.14);
  tiltGroup.add(footageNeedle);

  const finderMount = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.055, 0.08), mats.gunmetalAccent);
  finderMount.position.set(-0.25, bodyY - 0.05, -0.12);
  tiltGroup.add(finderMount);
  const finder = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, 0.44, 16), mats.machinedAluminum);
  finder.rotation.x = Math.PI * 0.5;
  finder.position.set(-0.28, bodyY - 0.05, -0.26);
  tiltGroup.add(finder);

  // Giant Wide-Angle 65mm Prime Cinema Lens + Axial Gold FIZ Spur Gear + Wide Clip-On Matte Box Shield!
  const lens = buildCinemaLens(mats, {
    length: 0.48,
    frontR: 0.195,
    rearR: 0.14,
    barrelMat: mats.anodizedBlack,
    accentMat: mats.accentRed,
    hasMotor: true,
  });
  lens.group.position.set(0, bodyY - 0.02, 0.32);
  tiltGroup.add(lens.group);

  const imaxShield = buildSwingAwayMatteBox(mats, {
    wBack: 0.44,
    hBack: 0.34,
    wFront: 0.62,
    hFront: 0.42,
    hoodDepth: 0.17,
    lensR: 0.195,
    clipOn: true,
  });
  imaxShield.root.position.set(0, bodyY - 0.02, 0.81);
  tiltGroup.add(imaxShield.root);

  let elevated = false;
  let elevAmt = 0;

  return {
    id: "cam-imax65",
    name: "CHRONO-65 IMAX — 65mm Large-Format Film Camera",
    subtitle: "Horizontal 15-Perf 65mm Movement • Twin Visible Spinning 1000ft Reels • Wide Flared Matte Shield • Elevating Studio Dolly",
    specs: [
      ["Film Gauge", "65mm 15-Perf Horizontal (1000ft Mag)"],
      ["Optics", "Giant 28mm T2.0 Prime + Wide Matte Shield"],
      ["Transport", "Spinning Supply/Take-Up Reels + Footage Dial"],
      ["Support", "4-Wheel Track Dolly + Hydraulic Column"],
    ],
    specialLabel: "Elevate Dolly & Open Mag",
    root,
    toggleSpecial() {
      elevated = !elevated;
      return elevated ? "DOLLY HIGH + MAG OPEN" : "DOLLY LOW + SEALED";
    },
    update(dt, { recording, iris01, focus01, panRad, tiltRad }) {
      panGroup.rotation.y = panRad;
      tiltGroup.rotation.x = -tiltRad;
      lens.setOptics(iris01, focus01);
      imaxShield.setState(0, elevAmt * 0.45);

      elevAmt += ((elevated ? 1 : 0) - elevAmt) * Math.min(1, dt * 3.0);
      riserGroup.position.y = 1.05 + elevAmt * 0.45;
      magHatchPivot.rotation.z = elevAmt * 1.12;

      tally.material = recording ? mats.tallyRec : mats.tallyOff;

      const speed = recording ? 7.5 : 0.4;
      for (const r of reels) r.rotation.y -= speed * dt;
      footageNeedle.rotation.x += (recording ? 2.4 : 0.0) * dt;
    },
  };
}

// =========================================================================================================================================
// 03 — PHANTOM-HS 1000 (1000 FPS ULTRA-HIGH-SPEED CINEMA CAMERA ON MOTORIZED TRACKING SLIDER!)
// =========================================================================================================================================
export function createHighSpeedSliderCineCamera(mats) {
  const root = new THREE.Group();
  root.name = "CinemaCam_PhantomHS1000";

  // ── 1. Precision Dual-Rail Motorized Cinema Slider Track on Twin Heavy Low-Boy Studio Stands (Y = 0!) ──
  const railSpan = 2.0;
  const railY = 0.96;

  for (const sx of [-0.88, 0.88]) {
    // Heavy studio floor footplate & vertical telescoping column
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.04, 0.62), mats.castIron);
    foot.position.set(sx, 0.02, 0);
    root.add(foot);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.052, railY - 0.02, 16), mats.anodizedBlack);
    col.position.set(sx, railY * 0.5, 0);
    root.add(col);
    const endBlock = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.28), mats.gunmetalAccent);
    endBlock.position.set(sx, railY, 0);
    root.add(endBlock);
  }

  // Twin Gleaming Precision Hardened-Steel Slider Rails + Central Belt Drive Motor
  for (const sz of [-0.085, 0.085]) {
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, railSpan, 16), mats.polishedChrome);
    rail.rotation.z = Math.PI * 0.5;
    rail.position.set(0, railY, sz);
    root.add(rail);
  }
  const driveMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.16, 16), mats.anodizedBlack);
  driveMotor.position.set(0.95, railY - 0.09, 0);
  root.add(driveMotor);
  const driveBelt = new THREE.Mesh(new THREE.BoxGeometry(railSpan - 0.18, 0.012, 0.024), mats.gripRubber);
  driveBelt.position.set(0, railY - 0.02, 0);
  root.add(driveBelt);

  // Motorized Sliding Camera Carriage gliding smoothly left-to-right along the rails!
  const sliderCarriage = new THREE.Group();
  sliderCarriage.position.set(0, railY, 0);
  root.add(sliderCarriage);

  const carPlate = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.065, 0.26), mats.anodizedBlack);
  carPlate.position.y = 0.04;
  sliderCarriage.add(carPlate);
  for (const sx of [-0.14, 0.14]) {
    for (const sz of [-0.085, 0.085]) {
      const bearing = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.065, 14), mats.gunmetalAccent);
      bearing.rotation.z = Math.PI * 0.5;
      bearing.position.set(sx, 0, sz);
      sliderCarriage.add(bearing);
    }
  }

  // Compact Motorized Pan/Tilt Head seated squarely on sliderCarriage
  const panGroup = new THREE.Group();
  panGroup.position.y = 0.12;
  sliderCarriage.add(panGroup);

  const panCol = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.135, 0.1, 22), mats.gunmetalAccent);
  panGroup.add(panCol);

  const tiltGroup = new THREE.Group();
  tiltGroup.position.y = 0.075;
  panGroup.add(tiltGroup);

  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.06, 0.44), mats.anodizedBlack);
  tiltGroup.add(bridge);

  for (const sx of [-0.052, 0.052]) {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.96, 10), mats.carbonFiber);
    rod.rotation.x = Math.PI * 0.5;
    rod.position.set(sx, 0.01, 0.28);
    tiltGroup.add(rod);
  }

  // ── 2. Sculpted Elongated High-Speed 1000 FPS Cinema Body (Billet Aluminum + Crimson Accents + Heatsink Fins!) ──
  const bodyY = 0.18;
  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.56), mats.anodizedBlack);
  mainBody.position.set(0, bodyY, -0.02);
  tiltGroup.add(mainBody);

  // Signature High-Speed Crimson Billet Side Frames + Horizontal Cooling Heatsink Fins
  for (const sx of [-1, 1]) {
    const railTrim = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.042, 0.54), mats.accentRed);
    railTrim.position.set(sx * 0.122, bodyY + 0.11, -0.02);
    tiltGroup.add(railTrim);
    for (let i = 0; i < 6; i++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.014, 0.44), mats.machinedAluminum);
      fin.position.set(sx * 0.122, bodyY - 0.08 + i * 0.03, -0.04);
      tiltGroup.add(fin);
    }
  }

  // Hot-Swap Solid-State 4TB CineMag Cartridge on Top Deck (slides & ejects smoothly in Special Mode!)
  const magBay = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.04, 0.28), mats.gunmetalAccent);
  magBay.position.set(0, bodyY + 0.15, -0.1);
  tiltGroup.add(magBay);

  const cineMag = new THREE.Group();
  cineMag.position.set(0, bodyY + 0.2, -0.1);
  tiltGroup.add(cineMag);
  const magBlock = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.085, 0.24), mats.machinedAluminum);
  cineMag.add(magBlock);
  const magStripe = new THREE.Mesh(new THREE.BoxGeometry(0.165, 0.018, 0.16), mats.accentRed);
  magStripe.position.y = 0.025;
  cineMag.add(magStripe);

  // Forward Top Carry Handle + Live 1000 FPS Side OLED Display
  const handlePost = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.13, 0.06), mats.anodizedBlack);
  handlePost.position.set(0, bodyY + 0.2, 0.16);
  tiltGroup.add(handlePost);
  const handleGrip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.042, 0.24), mats.gripRubber);
  handleGrip.position.set(0, bodyY + 0.26, 0.12);
  tiltGroup.add(handleGrip);

  const oled = createDynamicOledDisplay("PHANTOM 4K", "1000.0");
  const oledBezel = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.12, 0.21), mats.anodizedBlack);
  oledBezel.position.set(-0.132, bodyY + 0.02, 0.1);
  tiltGroup.add(oledBezel);
  const oledFace = new THREE.Mesh(new THREE.PlaneGeometry(0.19, 0.095), oled.mat);
  oledFace.rotation.y = -Math.PI * 0.5;
  oledFace.position.set(-0.144, bodyY + 0.02, 0.1);
  tiltGroup.add(oledFace);

  const tally = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.022, 0.022), mats.tallyOff);
  tally.position.set(0, bodyY + 0.115, 0.26);
  tiltGroup.add(tally);

  // High-Speed 85mm T1.4 Macro Cinema Prime + Axial Gold FIZ Spur Gear + Flared Carbon Matte Box Shield!
  const lens = buildCinemaLens(mats, {
    length: 0.44,
    frontR: 0.14,
    rearR: 0.105,
    accentMat: mats.accentRed,
    hasMotor: true,
  });
  lens.group.position.set(0, bodyY, 0.25);
  tiltGroup.add(lens.group);

  const matteBox = buildSwingAwayMatteBox(mats, {
    wBack: 0.33,
    hBack: 0.24,
    wFront: 0.49,
    hFront: 0.31,
    hoodDepth: 0.18,
    lensR: 0.14,
    rodDropY: bodyY - 0.01,
  });
  matteBox.root.position.set(0, bodyY, 0.71);
  tiltGroup.add(matteBox.root);

  let magEjected = false;
  let ejectAmt = 0;
  let elapsed = 0;
  let frameCounter = 0;
  let oledTimer = 0;

  return {
    id: "cam-phantom",
    name: "PHANTOM-HS 1000 — Ultra-High-Speed Slider Cine",
    subtitle: "4K 1000 FPS Slow-Motion Body • Motorized Precision Tracking Slider • Hot-Swap 4TB CineMag • Flared Carbon Matte Box Shield",
    specs: [
      ["Speed", "4K 1,000 FPS Ultra-Slow-Motion RAW"],
      ["Storage", "Hot-Swap 4TB Top-Load CineMag Cartridge"],
      ["Optics", "85mm T1.4 Prime + Gold FIZ + Flared Shield"],
      ["Motion Rig", "2.0m Motorized Dual-Rail Cinema Slider"],
    ],
    specialLabel: "Eject CineMag & Open Shield",
    root,
    toggleSpecial() {
      magEjected = !magEjected;
      return magEjected ? "CINEMAG EJECTED + SHIELD OPEN" : "CINEMAG LOCKED";
    },
    update(dt, { recording, iris01, focus01, panRad, tiltRad }) {
      elapsed += dt;
      // Smooth continuous motorized lateral tracking glide along the dual steel slider rails!
      const slideX = Math.sin(elapsed * 0.65) * 0.54;
      sliderCarriage.position.x = slideX;

      // Subtle parallax pan counter-tracking the center subject as carriage slides!
      panGroup.rotation.y = panRad - slideX * 0.28;
      tiltGroup.rotation.x = -tiltRad;

      ejectAmt += ((magEjected ? 1 : 0) - ejectAmt) * Math.min(1, dt * 4.2);
      cineMag.position.y = bodyY + 0.2 + ejectAmt * 0.06;
      cineMag.position.z = -0.1 - ejectAmt * 0.14;
      matteBox.setState(ejectAmt * 0.85, ejectAmt);

      lens.setOptics(iris01, focus01);
      tally.material = recording ? mats.tallyRec : mats.tallyOff;

      if (recording) frameCounter += dt * 48;
      oledTimer += dt;
      if (oledTimer > 0.1) {
        oledTimer = 0;
        oled.redraw(recording, frameCounter, 1.4 + iris01 * 14.6, 0.6 + Math.pow(focus01, 2.2) * 24);
      }
    },
  };
}

// =========================================================================================================================================
// 04 — APEX-RONIN CINE (3-AXIS BRUSHLESS GYRO GIMBAL SUSPENDED FROM EASYRIG STUDIO BOOM!)
// =========================================================================================================================================
export function createGyroGimbalCineCamera(mats) {
  const root = new THREE.Group();
  root.name = "CinemaCam_ApexRoninGimbal";

  const standBase = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.5, 0.05, 28), mats.castIron);
  standBase.position.y = 0.025;
  root.add(standBase);

  const rearMast = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, 2.28, 16), mats.anodizedBlack);
  rearMast.position.set(0, 1.15, -0.34);
  root.add(rearMast);

  const mastFoot = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.42), mats.castIron);
  mastFoot.position.set(0, 0.06, -0.17);
  root.add(mastFoot);

  const topArm = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.068, 0.44), mats.gunmetalAccent);
  topArm.position.set(0, 2.26, -0.15);
  root.add(topArm);

  const suspCable = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.32, 10), mats.polishedChrome);
  suspCable.position.set(0, 2.1, 0);
  root.add(suspCable);

  const ringRadius = 0.54;
  const ringRig = new THREE.Group();
  ringRig.position.set(0, 1.44, 0);
  root.add(ringRig);

  const hookClamp = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.09, 12), mats.polishedChrome);
  hookClamp.position.set(0, ringRadius + 0.04, 0);
  ringRig.add(hookClamp);

  const ringTorus = new THREE.Mesh(new THREE.TorusGeometry(ringRadius, 0.022, 12, 40), mats.carbonFiber);
  ringRig.add(ringTorus);

  for (const sx of [-1, 1]) {
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.24, 12), mats.gripRubber);
    grip.position.set(sx * ringRadius, 0, 0);
    ringRig.add(grip);
  }
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.044, 0.058), mats.anodizedBlack);
  topBar.position.set(0, ringRadius - 0.01, 0);
  ringRig.add(topBar);

  const yawMotor = new THREE.Group();
  yawMotor.position.set(0, ringRadius - 0.055, 0);
  ringRig.add(yawMotor);

  const yawHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.065, 20), mats.anodizedBlack);
  yawMotor.add(yawHousing);
  const yawStripe = new THREE.Mesh(new THREE.TorusGeometry(0.063, 0.006, 8, 20), mats.accentRed);
  yawStripe.rotation.x = Math.PI * 0.5;
  yawMotor.add(yawStripe);

  const topDrop = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.048, 0.22), mats.carbonFiber);
  topDrop.position.set(0, -0.04, -0.09);
  yawMotor.add(topDrop);
  const dropArm = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.45, 0.048), mats.carbonFiber);
  dropArm.position.set(0, -0.24, -0.18);
  yawMotor.add(dropArm);

  const rollMotor = new THREE.Group();
  rollMotor.position.set(0, -0.45, -0.18);
  yawMotor.add(rollMotor);
  const rollCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.06, 20), mats.anodizedBlack);
  rollCyl.rotation.x = Math.PI * 0.5;
  rollMotor.add(rollCyl);

  const yokeBar = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.042, 0.042), mats.carbonFiber);
  yokeBar.position.set(0, 0, 0.04);
  rollMotor.add(yokeBar);
  for (const sx of [-1, 1]) {
    const sideArm = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.042, 0.26), mats.carbonFiber);
    sideArm.position.set(sx * 0.22, 0, 0.16);
    rollMotor.add(sideArm);
    const pMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.055, 18), mats.anodizedBlack);
    pMotor.rotation.z = Math.PI * 0.5;
    pMotor.position.set(sx * 0.215, 0, 0.26);
    rollMotor.add(pMotor);
    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.14, 12), mats.gunmetalAccent);
    spindle.rotation.z = Math.PI * 0.5;
    spindle.position.set(sx * 0.15, 0, 0.26);
    rollMotor.add(spindle);
  }

  const pitchMotor = new THREE.Group();
  pitchMotor.position.set(0, 0, 0.26);
  rollMotor.add(pitchMotor);

  const cubeBody = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.2, 0.26), mats.matteMagnesium);
  pitchMotor.add(cubeBody);
  const redAccent = new THREE.Mesh(new THREE.BoxGeometry(0.226, 0.022, 0.16), mats.accentRed);
  redAccent.position.y = 0.085;
  pitchMotor.add(redAccent);

  for (const sx of [-0.06, 0.06]) {
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.008, 0.16, 8), mats.anodizedBlack);
    ant.position.set(sx, 0.16, -0.08);
    pitchMotor.add(ant);
  }

  const tally = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.018, 0.018), mats.tallyOff);
  tally.position.set(0, 0.08, 0.13);
  pitchMotor.add(tally);

  const oled = createDynamicOledDisplay("APEX 8K-G", "120.00");
  const rearMon = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.09), oled.mat);
  rearMon.rotation.y = Math.PI;
  rearMon.position.set(0, 0.01, -0.132);
  pitchMotor.add(rearMon);

  const lens = buildCinemaLens(mats, {
    length: 0.34,
    frontR: 0.11,
    rearR: 0.084,
    accentMat: mats.accentRed,
    hasMotor: true,
  });
  lens.group.position.set(0, 0, 0.125);
  pitchMotor.add(lens.group);

  // Compact Ultralight Clip-On Flared Carbon Matte Box Shield on the Gimbal Lens!
  const miniShield = buildSwingAwayMatteBox(mats, {
    wBack: 0.25,
    hBack: 0.19,
    wFront: 0.36,
    hFront: 0.24,
    hoodDepth: 0.12,
    lensR: 0.11,
    clipOn: true,
  });
  miniShield.root.position.set(0, 0, 0.47);
  pitchMotor.add(miniShield.root);

  let stabDemo = true;
  let demoAmt = 1;
  let elapsed = 0;
  let frameCounter = 0;
  let oledTimer = 0;
  const _hookW = new THREE.Vector3();
  const _topPt = new THREE.Vector3(0, 2.26, 0);
  const _up = new THREE.Vector3(0, 1, 0);

  return {
    id: "cam-gimbal",
    name: "APEX-RONIN CINE — 3-Axis Gyro Gimbal Rig",
    subtitle: "8K 120FPS Cinema Cube • 3-Axis Brushless Motors • Clip-On Flared Carbon Shield • EasyRig Active Horizon Lock",
    specs: [
      ["Stabilization", "3-Axis Brushless Yaw / Roll / Pitch Motors"],
      ["Camera Cube", "8K 120FPS Box Cine + Wireless Video TX"],
      ["Optics", "35mm T1.5 Prime + Gold FIZ + Carbon Shield"],
      ["Suspension", "Overhead EasyRig Arch + Active Horizon Lock"],
    ],
    specialLabel: "Toggle Active Gyro Shake Demo",
    root,
    toggleSpecial() {
      stabDemo = !stabDemo;
      return stabDemo ? "ACTIVE GYRO LOCK DEMO" : "STATIC SUSPENDED";
    },
    update(dt, { recording, iris01, focus01, panRad, tiltRad }) {
      elapsed += dt;
      demoAmt += ((stabDemo ? 1 : 0) - demoAmt) * Math.min(1, dt * 4.0);

      const ringRoll = Math.sin(elapsed * 2.1) * 0.28 * demoAmt;
      const ringPitch = Math.cos(elapsed * 1.65) * 0.22 * demoAmt;
      const ringYaw = Math.sin(elapsed * 1.2) * 0.2 * demoAmt;
      const bobY = Math.sin(elapsed * 3.3) * 0.06 * demoAmt;

      ringRig.position.y = 1.44 + bobY;
      ringRig.rotation.set(ringPitch, ringYaw, ringRoll);

      ringRig.updateMatrixWorld(true);
      hookClamp.getWorldPosition(_hookW);
      root.worldToLocal(_hookW);
      const dir = _hookW.clone().sub(_topPt);
      const len = Math.max(0.08, dir.length());
      suspCable.scale.set(1, len / 0.32, 1);
      suspCable.position.copy(_topPt).addScaledVector(dir, 0.5);
      suspCable.quaternion.setFromUnitVectors(_up, dir.normalize());

      yawMotor.rotation.y = -ringYaw + panRad;
      rollMotor.rotation.z = -ringRoll;
      pitchMotor.rotation.x = -ringPitch - tiltRad;

      lens.setOptics(iris01, focus01);
      miniShield.setState(0, 0.15);
      tally.material = recording ? mats.tallyRec : mats.tallyOff;

      if (recording) frameCounter += dt * 24;
      oledTimer += dt;
      if (oledTimer > 0.12) {
        oledTimer = 0;
        oled.redraw(recording, frameCounter, 1.5 + iris01 * 14.5, 0.6 + Math.pow(focus01, 2.2) * 24);
      }
    },
  };
}

// =========================================================================================================================================
// 05 — TITAN-CRANE 30 (TELESCOPING STUDIO TECHNOCRANE & 3-AXIS ROBOTIC REMOTE HEAD!)
// =========================================================================================================================================
export function createTechnocraneCamera(mats) {
  const root = new THREE.Group();
  root.name = "CinemaCam_TitanCrane30";

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.18, 1.62), mats.castIron);
  chassis.position.y = 0.34;
  root.add(chassis);

  const wGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.12, 20);
  wGeo.rotateZ(Math.PI * 0.5);
  for (const sz of [-0.62, 0.62]) {
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.32, 12), mats.gunmetalAccent);
    axle.rotation.z = Math.PI * 0.5;
    axle.position.set(0, 0.22, sz);
    root.add(axle);

    for (const sx of [-0.62, 0.62]) {
      const fork = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.16, 0.1), mats.castIron);
      fork.position.set(sx * 0.85, 0.26, sz);
      root.add(fork);

      const w = new THREE.Mesh(wGeo, mats.gripRubber);
      w.position.set(sx, 0.22, sz);
      root.add(w);
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.13, 14), mats.machinedAluminum);
      rim.rotation.z = Math.PI * 0.5;
      rim.position.set(sx, 0.22, sz);
      root.add(rim);
    }
  }

  const craneYaw = new THREE.Group();
  craneYaw.position.set(0, 0.42, -0.15);
  root.add(craneYaw);

  const baseRing = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.1, 24), mats.gunmetalAccent);
  craneYaw.add(baseRing);

  const turretPost = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 1.12, 22), mats.anodizedBlack);
  turretPost.position.y = 0.56;
  craneYaw.add(turretPost);

  const yokeBase = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.09, 0.34), mats.gunmetalAccent);
  yokeBase.position.y = 1.12;
  craneYaw.add(yokeBase);
  for (const sx of [-0.17, 0.17]) {
    const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.32, 0.24), mats.gunmetalAccent);
    cheek.position.set(sx, 1.26, 0);
    craneYaw.add(cheek);
  }
  const pivotPin = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.44, 16), mats.polishedChrome);
  pivotPin.rotation.z = Math.PI * 0.5;
  pivotPin.position.y = 1.32;
  craneYaw.add(pivotPin);

  const boomPitch = new THREE.Group();
  boomPitch.position.set(0, 1.32, 0);
  craneYaw.add(boomPitch);

  const outerBoom = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, 2.85), mats.carbonFiber);
  outerBoom.position.set(0, 0, 0.28);
  boomPitch.add(outerBoom);

  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.248, 0.032, 2.6), mats.accentYellow);
  stripe.position.set(0, 0.08, 0.28);
  boomPitch.add(stripe);

  const weightRail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.85), mats.gunmetalAccent);
  weightRail.position.set(0, 0, -1.18);
  boomPitch.add(weightRail);
  for (let i = 0; i < 6; i++) {
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.34, 0.068), mats.castIron);
    plate.position.set(0, 0.02, -0.96 - i * 0.082);
    boomPitch.add(plate);
  }

  const frontCollar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.3, 0.12), mats.gunmetalAccent);
  frontCollar.position.set(0, 0, 1.68);
  boomPitch.add(frontCollar);

  const innerBoomGroup = new THREE.Group();
  innerBoomGroup.position.set(0, 0, 1.15);
  boomPitch.add(innerBoomGroup);

  const innerTube = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.18, 2.15), mats.gunmetalAccent);
  innerTube.position.set(0, 0, 0.1);
  innerBoomGroup.add(innerTube);

  const noseClevis = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.18), mats.anodizedBlack);
  noseClevis.position.set(0, 0, 1.16);
  innerBoomGroup.add(noseClevis);

  const levelHead = new THREE.Group();
  levelHead.position.set(0, -0.02, 1.16);
  innerBoomGroup.add(levelHead);

  const noseBracket = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.26, 18), mats.anodizedBlack);
  noseBracket.position.y = -0.12;
  levelHead.add(noseBracket);

  const remotePan = new THREE.Group();
  remotePan.position.y = -0.25;
  levelHead.add(remotePan);

  const lArmTop = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.06, 0.09), mats.anodizedBlack);
  remotePan.add(lArmTop);
  for (const sx of [-1, 1]) {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.44, 0.09), mats.anodizedBlack);
    side.position.set(sx * 0.22, -0.22, 0);
    remotePan.add(side);
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.16, 12), mats.polishedChrome);
    axle.rotation.z = Math.PI * 0.5;
    axle.position.set(sx * 0.15, -0.34, 0);
    remotePan.add(axle);
  }

  const remoteTilt = new THREE.Group();
  remoteTilt.position.y = -0.34;
  remotePan.add(remoteTilt);

  const camBody = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.42), mats.matteMagnesium);
  remoteTilt.add(camBody);

  const tally = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.022, 0.022), mats.tallyOff);
  tally.position.set(0, 0.11, 0.21);
  remoteTilt.add(tally);

  // Long 24-290mm T2.8 Cinema Telephoto Zoom + Axial Gold FIZ Spur Gear + Clip-On Flared Matte Shield!
  const zoomLens = buildCinemaLens(mats, {
    length: 0.62,
    frontR: 0.135,
    rearR: 0.095,
    accentMat: mats.accentYellow,
    isZoom: true,
    hasMotor: true,
  });
  zoomLens.group.position.set(0, 0, 0.2);
  remoteTilt.add(zoomLens.group);

  const zoomShield = buildSwingAwayMatteBox(mats, {
    wBack: 0.31,
    hBack: 0.23,
    wFront: 0.44,
    hFront: 0.29,
    hoodDepth: 0.15,
    lensR: 0.135,
    clipOn: true,
  });
  zoomShield.root.position.set(0, 0, 0.85);
  remoteTilt.add(zoomShield.root);

  let craneSweeping = true;
  let sweepAmt = 1;
  let elapsed = 0;

  return {
    id: "cam-technocrane",
    name: "TITAN-CRANE 30 — Telescoping Technocrane Rig",
    subtitle: "Multi-Stage Telescoping Carbon Boom • Underslung 3-Axis Robotic Remote Head • 24–290mm Zoom + Flared Carbon Matte Shield",
    specs: [
      ["Crane Boom", "Telescoping Carbon Truss + Auto-Leveling"],
      ["Remote Head", "Underslung 3-Axis Robotic Pan/Tilt/Roll"],
      ["Optics", "24–290mm T2.8 Zoom + Gold FIZ + Shield"],
      ["Balance", "6× Cast-Iron Counterweight Plates + Dolly"],
    ],
    specialLabel: "Toggle Telescoping Crane Sweep",
    root,
    toggleSpecial() {
      craneSweeping = !craneSweeping;
      return craneSweeping ? "CRANE TELESCOPING" : "CRANE PARKED";
    },
    update(dt, { recording, iris01, focus01, panRad, tiltRad }) {
      elapsed += dt;
      sweepAmt += ((craneSweeping ? 1 : 0) - sweepAmt) * Math.min(1, dt * 3.0);

      const ext = (0.5 + 0.5 * Math.sin(elapsed * 0.72)) * 0.82 * sweepAmt;
      const pitch = (-0.12 - Math.sin(elapsed * 0.55) * 0.24) * sweepAmt;
      const yaw = Math.sin(elapsed * 0.42) * 0.48 * sweepAmt;

      craneYaw.rotation.y = yaw;
      boomPitch.rotation.x = pitch;
      innerBoomGroup.position.z = 1.15 + ext;

      levelHead.rotation.x = -pitch;

      remotePan.rotation.y = panRad - yaw * 0.6;
      remoteTilt.rotation.x = -tiltRad;

      zoomLens.setOptics(iris01, focus01);
      // Track front zoom barrel travel cleanly with clip-on matte box!
      zoomShield.root.position.z = 0.84 + focus01 * 0.12;
      zoomShield.setState(0, 0.25);
      tally.material = recording ? mats.tallyRec : mats.tallyOff;
    },
  };
}
