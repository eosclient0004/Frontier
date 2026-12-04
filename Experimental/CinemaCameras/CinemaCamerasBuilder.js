import * as THREE from "three";
import { createDynamicOledDisplay } from "./CameraMaterials.js";
import { buildCinemaLens, buildStudioTripod, buildSwingAwayMatteBox } from "./CameraComponents.js";

/*==========================================================================================================================================
  5 DISTINCT CINEMA CAMERA TYPES — 100% MECHANICALLY CONNECTED (ZERO FLOATING PARTS, ZERO AIR GAPS!)
    01. CINE-PRO 65 LF  — Flagship Large-Format Digital Cinema Camera (19mm Rods, Swing-Away Matte Box, FIZ Motor, Fluid Tripod)
    02. CHRONO-65 IMAX  — 65mm Large-Format Film Camera on Elevating Studio Dolly (Spinning Dual 1000ft Reels + Visible Film Loop!)
    03. MITCHELL-NC 35  — Golden-Age 35mm Twin-Drum Studio Camera (Indexing 3-Lens Revolving Turret + Geared Pan/Tilt Handwheels!)
    04. APEX-RONIN CINE — 3-Axis Brushless Gyro-Stabilized Cinema Gimbal on Overhead EasyRig Studio Boom (Active Horizon Lock!)
    05. TITAN-CRANE 30  — Telescoping Studio Technocrane & Robotic Remote Head (Trunnion Yoke + Telescoping Boom + Telephoto Zoom!)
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

  // Heavy Carbon Tripod sitting squarely on Y = 0 (bowl top at y = 1.30)
  const tripod = buildStudioTripod(mats, 1.24);
  root.add(tripod);

  // Fluid Head Pan Base seated directly onto tripod Mitchell bowl
  const panGroup = new THREE.Group();
  panGroup.position.y = 1.32;
  root.add(panGroup);

  const headBase = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.12, 24), mats.anodizedBlack);
  panGroup.add(headBase);

  // Fluid Head Tilt Rocker seated squarely inside pan base
  const tiltGroup = new THREE.Group();
  tiltGroup.position.y = 0.12;
  panGroup.add(tiltGroup);

  const headCradle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.28), mats.gunmetalAccent);
  tiltGroup.add(headCradle);

  // Unified Side-Rosette Pan Handle Assembly (ZERO detached grip!)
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

  // 19mm Studio Bridge Plate bolted squarely on top of headCradle (y = 0.08..0.14)
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.065, 0.38), mats.anodizedBlack);
  bridge.position.set(0, 0.105, 0.04);
  tiltGroup.add(bridge);

  // Twin 19mm Carbon Support Rods passing straight through bridge plate to support Matte Box!
  for (const sx of [-0.052, 0.052]) {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.94, 10), mats.carbonFiber);
    rod.rotation.x = Math.PI * 0.5;
    rod.position.set(sx, 0.105, 0.3);
    tiltGroup.add(rod);
  }

  // Flagship Modular Anodized Magnesium Cinema Body bolted flush onto bridge plate!
  const bodyY = 0.28;
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.29, 0.48), mats.matteMagnesium);
  body.position.set(0, bodyY, -0.02);
  tiltGroup.add(body);

  // Chamfered Top Cheese Plate + Top Carry Handle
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

  // Side Cooling Louver Vent Fins + Glowing REC Tally LEDs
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

  // Live Dynamic Side OLED Timecode & Optical Telemetry Screen (Operator Left Side!)
  const oled = createDynamicOledDisplay("CINE-PRO 65", "24.000");
  const oledBezel = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.12, 0.21), mats.anodizedBlack);
  oledBezel.position.set(-0.134, bodyY + 0.02, 0.04);
  tiltGroup.add(oledBezel);
  const oledScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.19, 0.095), oled.mat);
  oledScreen.rotation.y = -Math.PI * 0.5;
  oledScreen.position.set(-0.147, bodyY + 0.02, 0.04);
  tiltGroup.add(oledScreen);

  // Tilting 7-inch Director's Monitor on Solid Articulated Arm bolted into topPlate!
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

  // Rear Dual V-Mount Cine Battery Brick + Optical EVF Arm & Eyepiece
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

  // Master Anamorphic 50mm T1.4 Cinema Prime Lens + Clamped Wireless FIZ Motor!
  const lens = buildCinemaLens(mats, {
    length: 0.44,
    frontR: 0.145,
    rearR: 0.105,
    accentMat: mats.accentYellow,
    hasMotor: true,
  });
  lens.group.position.set(0, bodyY, 0.21);
  tiltGroup.add(lens.group);

  // Swing-Away 3-Stage Carbon Matte Box clamped directly onto the twin 19mm rods at Z = 0.65!
  const matteBox = buildSwingAwayMatteBox(mats, 0.4, 0.28, bodyY - 0.105);
  matteBox.root.position.set(0, bodyY, 0.64);
  tiltGroup.add(matteBox.root);

  let matteSwingOpen = false;
  let swingAmt = 0;
  let frameCounter = 0;
  let oledTimer = 0;

  return {
    id: "cam-cinepro",
    name: "CINE-PRO 65 LF — Flagship Studio Digital Cine",
    subtitle: "Large-Format 6.5K Digital Sensor • 50mm T1.4 Master Prime + 9-Blade Iris • Wireless FIZ Motor • Swing-Away Carbon Matte Box",
    specs: [
      ["Format", "65mm Open-Gate Digital RAW (24/60 FPS)"],
      ["Optics", "50mm T1.4 Prime • 9-Blade Mech Iris"],
      ["Rigging", "19mm Rods + FIZ Motor + Swing Matte Box"],
      ["Support", "150mm Fluid Head & Carbon Studio Tripod"],
    ],
    specialLabel: "Swing Matte Box & Flags",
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

  // ── 1. Heavy Wheeled Studio Track Dolly Base (sits cleanly on Y = 0, outboard axles — ZERO deck clipping!) ──
  const dollyBase = new THREE.Group();
  root.add(dollyBase);

  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.12, 1.38), mats.castIron);
  deck.position.y = 0.25;
  dollyBase.add(deck);
  const deckTrim = new THREE.Mesh(new THREE.BoxGeometry(1.09, 0.028, 1.41), mats.accentYellow);
  deckTrim.position.y = 0.31;
  dollyBase.add(deckTrim);

  // Twin solid horizontal steel axles spanning out to the 4 pneumatic studio dolly wheels!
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

  // Hydraulic Elevating Center Pedestal Column (ZERO gap between chrome piston, flange, & pan/tilt head!)
  const colCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.08, 24), mats.gunmetalAccent);
  colCollar.position.y = 0.34;
  dollyBase.add(colCollar);

  const outerCol = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.68, 22), mats.anodizedBlack);
  outerCol.position.y = 0.68;
  dollyBase.add(outerCol);

  const riserGroup = new THREE.Group();
  riserGroup.position.y = 1.05;
  dollyBase.add(riserGroup);

  // Gleaming chrome hydraulic piston spanning deeply inside outerCol right up into the bolted top flange!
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

  // ── 2. Massive Billet-Aluminum 65mm Blimped Film Movement Body seated flush on headBlock! ──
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

  // ── 3. Towering Twin-Chamber Horizontal 1000ft 65mm Film Magazine seated flush on top of mainBody! ──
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

  // Side Rotary Footage Counter Dial + Optical Reflex Viewfinder bolted cleanly onto body!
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

  // Giant Wide-Angle 65mm Prime Cinema Lens (28mm T2.0) + Clamped FIZ Motor!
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

  let elevated = false;
  let elevAmt = 0;

  return {
    id: "cam-imax65",
    name: "CHRONO-65 IMAX — 65mm Large-Format Film Camera",
    subtitle: "Horizontal 15-Perf 65mm Movement • Twin Visible Spinning 1000ft Film Reels • Giant 28mm 65mm Prime • Elevating Studio Dolly",
    specs: [
      ["Film Gauge", "65mm 15-Perf Horizontal (1000ft Mag)"],
      ["Optics", "Giant 28mm T2.0 65mm Prime + 9-Blade Iris"],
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
// 03 — MITCHELL-NC 35 (GOLDEN-AGE HOLLYWOOD 35MM TWIN-DRUM STUDIO CAMERA WITH 3-LENS REVOLVING TURRET!)
// =========================================================================================================================================
export function createVintageMitchell35Camera(mats) {
  const root = new THREE.Group();
  root.name = "CinemaCam_MitchellNC35";

  // Heavy Carbon Tripod on Y = 0 (bowl top at y = 1.24)
  root.add(buildStudioTripod(mats, 1.18));

  // Classic Studio Geared Pan/Tilt Head seated solidly on tripod bowl (ZERO gap!)
  const panGroup = new THREE.Group();
  panGroup.position.y = 1.29;
  root.add(panGroup);

  const gearBox = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.34), mats.vintagePewter);
  panGroup.add(gearBox);

  // Twin Chrome Geared Handwheels mounted on protruding machined steel shafts!
  const makeHandwheel = () => {
    const g = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.1, 12), mats.gunmetalAccent);
    shaft.rotation.x = Math.PI * 0.5;
    shaft.position.z = -0.05;
    g.add(shaft);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.014, 10, 22), mats.polishedChrome);
    g.add(rim);
    for (let i = 0; i < 3; i++) {
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.21, 8), mats.polishedChrome);
      sp.rotation.z = (i / 3) * Math.PI;
      g.add(sp);
    }
    const crank = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.07, 8), mats.gripRubber);
    crank.rotation.x = Math.PI * 0.5;
    crank.position.set(0.11, 0, 0.04);
    g.add(crank);
    return g;
  };

  const panWheel = makeHandwheel();
  panWheel.position.set(-0.22, -0.01, 0.05);
  panWheel.rotation.y = -Math.PI * 0.5;
  panGroup.add(panWheel);

  const tiltWheel = makeHandwheel();
  tiltWheel.position.set(0.05, -0.01, -0.23);
  tiltWheel.rotation.y = Math.PI;
  panGroup.add(tiltWheel);

  // Geared Rocker Tilt Cradle seated flush on top of gearBox (ZERO air gap!)
  const tiltGroup = new THREE.Group();
  tiltGroup.position.y = 0.11;
  panGroup.add(tiltGroup);

  const rocker = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.28, 18), mats.gunmetalAccent);
  rocker.rotation.z = Math.PI * 0.5;
  rocker.position.y = -0.02;
  tiltGroup.add(rocker);

  const cradle = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.07, 0.42), mats.anodizedBlack);
  cradle.position.y = 0.055;
  tiltGroup.add(cradle);

  // Hammered Pewter Classic Hollywood 35mm Camera Body seated flush on cradle!
  const bodyY = 0.26;
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.36, 0.44), mats.vintagePewter);
  body.position.set(0, bodyY, -0.02);
  tiltGroup.add(body);

  // Iconic "Mickey-Mouse-Ears" Twin 1000ft Circular 35mm Magazine Drums bolted into body top
  const magBase = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.26), mats.vintagePewter);
  magBase.position.set(0, bodyY + 0.24, -0.02);
  tiltGroup.add(magBase);

  const earSpinners = [];
  for (const sz of [-0.2, 0.16]) {
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.12, 28), mats.anodizedBlack);
    drum.rotation.z = Math.PI * 0.5;
    drum.position.set(0, bodyY + 0.44, sz);
    tiltGroup.add(drum);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.205, 0.012, 8, 28), mats.polishedChrome);
    rim.rotation.y = Math.PI * 0.5;
    rim.position.set(-0.062, bodyY + 0.44, sz);
    tiltGroup.add(rim);

    const hub = new THREE.Group();
    hub.position.set(-0.066, bodyY + 0.44, sz);
    tiltGroup.add(hub);
    const knob = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.16, 0.024), mats.machinedBrass);
    hub.add(knob);
    earSpinners.push(hub);
  }

  // Side Parallax Rack-Over Optical Viewfinder bolted solidly into camera left cheek!
  const finderBracket = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 0.16), mats.gunmetalAccent);
  finderBracket.position.set(-0.16, bodyY + 0.04, 0.02);
  tiltGroup.add(finderBracket);
  const sideFinder = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.11, 0.38), mats.vintagePewter);
  sideFinder.position.set(-0.22, bodyY + 0.04, 0.02);
  tiltGroup.add(sideFinder);
  const finderGlass = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 0.02), mats.lensCoatedBlue);
  finderGlass.position.set(-0.22, bodyY + 0.04, 0.215);
  tiltGroup.add(finderGlass);
  const rearCup = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.028, 0.12, 14), mats.gripRubber);
  rearCup.rotation.x = Math.PI * 0.5;
  rearCup.position.set(-0.22, bodyY + 0.04, -0.22);
  tiltGroup.add(rearCup);

  const brassDial = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.028, 18), mats.machinedBrass);
  brassDial.rotation.z = Math.PI * 0.5;
  brassDial.position.set(0.158, bodyY - 0.04, -0.05);
  tiltGroup.add(brassDial);

  const tally = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), mats.tallyOff);
  tally.position.set(0, bodyY + 0.19, 0.19);
  tiltGroup.add(tally);

  // Revolving 3-Lens Optical Turret (25mm / 50mm / 100mm)
  const turretPivot = new THREE.Group();
  turretPivot.position.set(0, bodyY + 0.02, 0.205);
  tiltGroup.add(turretPivot);

  const turretPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.185, 0.05, 28), mats.polishedChrome);
  turretPlate.rotation.x = Math.PI * 0.5;
  turretPivot.add(turretPlate);

  const turretLenses = [];
  const lensSpecs = [
    { length: 0.24, frontR: 0.072, rearR: 0.058, accentMat: mats.machinedBrass },
    { length: 0.34, frontR: 0.082, rearR: 0.062, accentMat: mats.accentRed },
    { length: 0.48, frontR: 0.095, rearR: 0.065, accentMat: mats.polishedChrome },
  ];
  for (let i = 0; i < 3; i++) {
    const a = -Math.PI * 0.5 + (i / 3) * Math.PI * 2;
    const l = buildCinemaLens(mats, {
      ...lensSpecs[i],
      barrelMat: mats.polishedChrome,
      hasMotor: false,
    });
    l.group.position.set(Math.cos(a) * 0.092, Math.sin(a) * 0.092, 0.016);
    turretPivot.add(l.group);
    turretLenses.push(l);
  }

  let turretIndex = 0;
  let turretAngle = 0;
  let prevPan = 0;
  let prevTilt = 0;

  return {
    id: "cam-mitchell35",
    name: "MITCHELL-NC 35 — Golden-Age 35mm Studio Camera",
    subtitle: "Iconic Twin-Drum 1000ft Magazine • Revolving 3-Lens Turret (25/50/100mm) • Geared Pan/Tilt Chrome Handwheels",
    specs: [
      ["Film Gauge", "35mm 4-Perf Twin-Ear 1000ft Magazine"],
      ["Lens Turret", "Revolving 3-Prime Turret (25 / 50 / 100mm)"],
      ["Controls", "Geared Studio Head + Twin Chrome Wheels"],
      ["Finish", "Hammered Pewter, Chrome & Brass Verniers"],
    ],
    specialLabel: "Rotate 3-Lens Turret (120°)",
    root,
    toggleSpecial() {
      turretIndex = (turretIndex + 1) % 3;
      const names = ["25mm WIDE GATE", "50mm NORMAL GATE", "100mm TELE GATE"];
      return names[turretIndex];
    },
    update(dt, { recording, iris01, focus01, panRad, tiltRad }) {
      panGroup.rotation.y = panRad;
      tiltGroup.rotation.x = -tiltRad;

      panWheel.rotation.x += (panRad - prevPan) * 10;
      tiltWheel.rotation.z += (tiltRad - prevTilt) * 10;
      prevPan = panRad;
      prevTilt = tiltRad;

      const targetA = -turretIndex * ((Math.PI * 2) / 3);
      turretAngle += (targetA - turretAngle) * Math.min(1, dt * 6.5);
      turretPivot.rotation.z = turretAngle;

      for (const l of turretLenses) l.setOptics(iris01, focus01);
      tally.material = recording ? mats.tallyRec : mats.tallyOff;

      const spin = recording ? 9.0 : 0.3;
      for (const sp of earSpinners) sp.rotation.x -= spin * dt;
    },
  };
}

// =========================================================================================================================================
// 04 — APEX-RONIN CINE (3-AXIS BRUSHLESS GYRO GIMBAL SUSPENDED FROM EASYRIG STUDIO BOOM — ZERO FLOATING RING!)
// =========================================================================================================================================
export function createGyroGimbalCineCamera(mats) {
  const root = new THREE.Group();
  root.name = "CinemaCam_ApexRoninGimbal";

  // Heavy Studio C-Stand & Overhead EasyRig Suspension Arch on Y = 0 (physically suspends the Gimbal Ring from above!)
  const standBase = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.5, 0.05, 28), mats.castIron);
  standBase.position.y = 0.025;
  root.add(standBase);

  const rearMast = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, 2.28, 16), mats.anodizedBlack);
  rearMast.position.set(0, 1.15, -0.34);
  root.add(rearMast);

  const mastFoot = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.42), mats.castIron);
  mastFoot.position.set(0, 0.06, -0.17);
  root.add(mastFoot);

  // Overhead EasyRig Cantilever Boom Arm arching forward to exact ring top pivot (0, 2.24, 0)
  const topArm = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.068, 0.44), mats.gunmetalAccent);
  topArm.position.set(0, 2.26, -0.15);
  root.add(topArm);

  // Elastic Dynamic Suspension Cable connecting overhead EasyRig boom directly into the gimbal ring top handle!
  const suspCable = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.32, 10), mats.polishedChrome);
  suspCable.position.set(0, 2.1, 0);
  root.add(suspCable);

  // Outer Operator Dual-Grip Carbon Ring Handle suspended from EasyRig Hook!
  const ringRadius = 0.54;
  const ringRig = new THREE.Group();
  ringRig.position.set(0, 1.44, 0);
  root.add(ringRig);

  // Ring-top swivel hook bracket where suspension cable connects cleanly!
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

  // ── 3-AXIS BRUSHLESS GIMBAL CAGE (YAW -> ROLL -> PITCH MOTORS!) ──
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
    // Solid spindle connecting pitch motor directly into cinema cube side cheeks!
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
    subtitle: "8K 120FPS Cinema Cube • 3-Axis Brushless Stabilization Motors • EasyRig Suspended Carbon Ring • Active Horizon Lock",
    specs: [
      ["Stabilization", "3-Axis Brushless Yaw / Roll / Pitch Motors"],
      ["Camera Cube", "8K 120FPS Box Cine + Wireless Video TX"],
      ["Optics", "35mm T1.5 Compact Cine Prime + FIZ Motor"],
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

      // Dynamically stretch & aim EasyRig suspension cable cleanly from boom tip to moving ring hook!
      ringRig.updateMatrixWorld(true);
      hookClamp.getWorldPosition(_hookW);
      root.worldToLocal(_hookW);
      const dir = _hookW.clone().sub(_topPt);
      const len = Math.max(0.08, dir.length());
      suspCable.scale.set(1, len / 0.32, 1);
      suspCable.position.copy(_topPt).addScaledVector(dir, 0.5);
      suspCable.quaternion.setFromUnitVectors(_up, dir.normalize());

      // Exact inverse brushless counter-rotation holds cinema camera rock-steady!
      yawMotor.rotation.y = -ringYaw + panRad;
      rollMotor.rotation.z = -ringRoll;
      pitchMotor.rotation.x = -ringPitch - tiltRad;

      lens.setOptics(iris01, focus01);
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
// 05 — TITAN-CRANE 30 (TELESCOPING STUDIO TECHNOCRANE & 3-AXIS ROBOTIC REMOTE HEAD — 100% SOLIDLY CONNECTED!)
// =========================================================================================================================================
export function createTechnocraneCamera(mats) {
  const root = new THREE.Group();
  root.name = "CinemaCam_TitanCrane30";

  // ── 1. Heavy 4-Wheel Studio Technocrane Chassis Base with Solid Steel Axles & Forks (Y = 0!) ──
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

  // Heavy Central Rotating Crane Post + Twin-Cheek Trunnion Pivot Yoke!
  const craneYaw = new THREE.Group();
  craneYaw.position.set(0, 0.42, -0.15);
  root.add(craneYaw);

  const baseRing = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.1, 24), mats.gunmetalAccent);
  craneYaw.add(baseRing);

  const turretPost = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 1.12, 22), mats.anodizedBlack);
  turretPost.position.y = 0.56;
  craneYaw.add(turretPost);

  // Twin Trunnion Yoke Cheeks cradling the boom pivot pin!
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

  // Pivoting Telescoping Crane Boom Arm seated squarely inside the Trunnion Yoke!
  const boomPitch = new THREE.Group();
  boomPitch.position.set(0, 1.32, 0);
  craneYaw.add(boomPitch);

  const outerBoom = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, 2.85), mats.carbonFiber);
  outerBoom.position.set(0, 0, 0.28);
  boomPitch.add(outerBoom);

  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.248, 0.032, 2.6), mats.accentYellow);
  stripe.position.set(0, 0.08, 0.28);
  boomPitch.add(stripe);

  // Solid Rear Counterweight Carrier Rail + 6 Stacked Cast-Iron Counterweight Plates!
  const weightRail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.85), mats.gunmetalAccent);
  weightRail.position.set(0, 0, -1.18);
  boomPitch.add(weightRail);
  for (let i = 0; i < 6; i++) {
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.34, 0.068), mats.castIron);
    plate.position.set(0, 0.02, -0.96 - i * 0.082);
    boomPitch.add(plate);
  }

  // Front Telescoping Guide Collar on outer boom nose
  const frontCollar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.3, 0.12), mats.gunmetalAccent);
  frontCollar.position.set(0, 0, 1.68);
  boomPitch.add(frontCollar);

  // Telescoping Inner Boom Stage 2 (slides cleanly inside outerBoom with permanent overlap!)
  const innerBoomGroup = new THREE.Group();
  innerBoomGroup.position.set(0, 0, 1.15);
  boomPitch.add(innerBoomGroup);

  const innerTube = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.18, 2.15), mats.gunmetalAccent);
  innerTube.position.set(0, 0, 0.1);
  innerBoomGroup.add(innerTube);

  // Solid Nose Leveling Clevis & Pivot Pin connecting innerTube directly to levelHead!
  const noseClevis = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.18), mats.anodizedBlack);
  noseClevis.position.set(0, 0, 1.16);
  innerBoomGroup.add(noseClevis);

  const levelHead = new THREE.Group();
  levelHead.position.set(0, -0.02, 1.16);
  innerBoomGroup.add(levelHead);

  const noseBracket = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.26, 18), mats.anodizedBlack);
  noseBracket.position.y = -0.12;
  levelHead.add(noseBracket);

  // ── 2. Underslung 3-Axis Robotic Remote Stabilized Head + Cinema Body + Long Telephoto Zoom! ──
  const remotePan = new THREE.Group();
  remotePan.position.y = -0.25;
  levelHead.add(remotePan);

  const lArmTop = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.06, 0.09), mats.anodizedBlack);
  remotePan.add(lArmTop);
  for (const sx of [-1, 1]) {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.44, 0.09), mats.anodizedBlack);
    side.position.set(sx * 0.22, -0.22, 0);
    remotePan.add(side);
    // Solid tilt-axis spindle shafts connecting remote yoke directly into cinema body!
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

  // Long 24-290mm T2.8 Cinema Telephoto Zoom Lens + Clamped FIZ Motor!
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

  let craneSweeping = true;
  let sweepAmt = 1;
  let elapsed = 0;

  return {
    id: "cam-technocrane",
    name: "TITAN-CRANE 30 — Telescoping Technocrane Rig",
    subtitle: "Multi-Stage Telescoping Carbon Boom • Underslung 3-Axis Robotic Remote Head • 24–290mm T2.8 Cine Telephoto Zoom",
    specs: [
      ["Crane Boom", "Telescoping Carbon Truss + Auto-Leveling"],
      ["Remote Head", "Underslung 3-Axis Robotic Pan/Tilt/Roll"],
      ["Optics", "24–290mm T2.8 Cine Zoom + 9-Blade Iris"],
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
      tally.material = recording ? mats.tallyRec : mats.tallyOff;
    },
  };
}
