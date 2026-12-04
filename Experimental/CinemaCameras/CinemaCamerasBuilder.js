import * as THREE from "three";
import { createDynamicOledDisplay } from "./CameraMaterials.js";
import { buildCinemaLens, buildStudioTripod, buildSwingAwayMatteBox } from "./CameraComponents.js";

/*==========================================================================================================================================
  5 DISTINCT CINEMA CAMERA TYPES — PRECISION OPTICAL, FILM, & STUDIO RIG DESIGNS WITH REAL-TIME ANIMATIONS
    01. CINE-PRO 65 LF  — Flagship Large-Format Digital Cinema Camera (19mm Rods, Swing-Away Matte Box, FIZ Motor, Fluid Tripod)
    02. CHRONO-65 IMAX  — 65mm Large-Format Film Camera on Elevating Studio Dolly (Spinning Dual 1000ft Reels + Visible Film Loop!)
    03. MITCHELL-NC 35  — Golden-Age 35mm Twin-Drum Studio Camera (Indexing 3-Lens Revolving Turret + Geared Pan/Tilt Handwheels!)
    04. APEX-RONIN CINE — 3-Axis Brushless Gyro-Stabilized Cinema Gimbal (Active Horizon-Stabilization Ring-Shake Demo!)
    05. TITAN-CRANE 30  — Telescoping Studio Technocrane & Robotic Remote Head (Telescoping Boom + Counterweights + Telephoto Zoom!)
==========================================================================================================================================*/

function addCheesePlateHoles(parent, mat, w, d, y, nx = 4, nz = 5) {
  const holeGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.006, 8);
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

  // Heavy Carbon Tripod sitting cleanly on Y = 0
  const tripod = buildStudioTripod(mats, 1.24);
  root.add(tripod);

  // Fluid Head Pan/Tilt Assembly
  const panGroup = new THREE.Group();
  panGroup.position.y = 1.31;
  root.add(panGroup);

  const headBase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.1, 24), mats.anodizedBlack);
  panGroup.add(headBase);

  const tiltGroup = new THREE.Group();
  tiltGroup.position.y = 0.14;
  panGroup.add(tiltGroup);

  const headCradle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.28), mats.gunmetalAccent);
  headCradle.position.y = -0.02;
  tiltGroup.add(headCradle);

  // Dual Telescoping Pan Bar Handle sticking back-right
  const panBar = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.72, 10), mats.anodizedBlack);
  panBar.rotation.x = Math.PI * 0.5 + 0.35;
  panBar.position.set(0.17, -0.14, -0.34);
  tiltGroup.add(panBar);
  const panGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.2, 10), mats.gripRubber);
  panGrip.rotation.x = Math.PI * 0.5 + 0.35;
  panGrip.position.set(0.17, -0.26, -0.66);
  tiltGroup.add(panGrip);

  // 19mm Studio Bridge Plate & Twin Carbon Support Rods
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.055, 0.38), mats.anodizedBlack);
  bridge.position.set(0, 0.09, 0.04);
  tiltGroup.add(bridge);

  for (const sx of [-0.052, 0.052]) {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.98, 10), mats.carbonFiber);
    rod.rotation.x = Math.PI * 0.5;
    rod.position.set(sx, 0.09, 0.34);
    tiltGroup.add(rod);
  }

  // Flagship Modular Anodized Magnesium Cinema Body
  const bodyY = 0.29;
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.29, 0.48), mats.matteMagnesium);
  body.position.set(0, bodyY, -0.02);
  tiltGroup.add(body);

  // Chamfered Top Cheese Plate + Top Carry Handle
  const topPlate = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.024, 0.44), mats.anodizedBlack);
  topPlate.position.set(0, bodyY + 0.155, -0.02);
  tiltGroup.add(topPlate);
  addCheesePlateHoles(tiltGroup, mats.gunmetalAccent, 0.22, 0.44, bodyY + 0.168, 4, 6);

  const handleFront = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.13, 0.045), mats.anodizedBlack);
  handleFront.position.set(0, bodyY + 0.22, 0.12);
  tiltGroup.add(handleFront);
  const handleRear = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.13, 0.045), mats.anodizedBlack);
  handleRear.position.set(0, bodyY + 0.22, -0.18);
  tiltGroup.add(handleRear);
  const handleBar = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.044, 0.4), mats.gripRubber);
  handleBar.position.set(0, bodyY + 0.285, -0.04);
  tiltGroup.add(handleBar);

  // Side Cooling Louver Vent Fins + Glowing REC Tally LEDs!
  for (let i = 0; i < 6; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.275, 0.012, 0.018), mats.anodizedBlack);
    fin.position.set(0, bodyY - 0.07 + i * 0.026, -0.16);
    tiltGroup.add(fin);
  }

  const tallyFront = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.022, 0.018), mats.tallyOff);
  tallyFront.position.set(0, bodyY + 0.12, 0.225);
  tiltGroup.add(tallyFront);
  const tallyRear = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.024, 0.018), mats.tallyOff);
  tallyRear.position.set(0, bodyY + 0.12, -0.265);
  tiltGroup.add(tallyRear);

  // Live Dynamic Side OLED Timecode & Optical Telemetry Screen (Operator Left Side!)
  const oled = createDynamicOledDisplay("CINE-PRO 65", "24.000");
  const oledBezel = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.12, 0.21), mats.anodizedBlack);
  oledBezel.position.set(-0.136, bodyY + 0.02, 0.04);
  tiltGroup.add(oledBezel);
  const oledScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.19, 0.095), oled.mat);
  oledScreen.rotation.y = -Math.PI * 0.5;
  oledScreen.position.set(-0.148, bodyY + 0.02, 0.04);
  tiltGroup.add(oledScreen);

  // Tilting 7-inch On-Board Director's Reference Monitor on Articulated Arm!
  const monArm = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.22, 8), mats.gunmetalAccent);
  monArm.position.set(0.12, bodyY + 0.24, 0.04);
  monArm.rotation.z = -0.55;
  tiltGroup.add(monArm);
  const monBody = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.028), mats.anodizedBlack);
  monBody.position.set(0.22, bodyY + 0.34, 0.04);
  monBody.rotation.y = -0.28;
  tiltGroup.add(monBody);
  const monFace = new THREE.Mesh(new THREE.PlaneGeometry(0.215, 0.118), oled.mat);
  monFace.position.set(0.215, bodyY + 0.34, 0.024);
  monFace.rotation.y = Math.PI - 0.28;
  tiltGroup.add(monFace);

  // Rear Dual V-Mount Cine Battery Brick + Optical EVF Eyepiece
  const battery = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.21, 0.11), mats.anodizedBlack);
  battery.position.set(0, bodyY - 0.01, -0.32);
  tiltGroup.add(battery);
  const battStripe = new THREE.Mesh(new THREE.BoxGeometry(0.175, 0.018, 0.04), mats.accentYellow);
  battStripe.position.set(0, bodyY + 0.06, -0.32);
  tiltGroup.add(battStripe);

  const evfTube = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.26, 16), mats.anodizedBlack);
  evfTube.rotation.x = Math.PI * 0.5;
  evfTube.position.set(-0.175, bodyY + 0.12, -0.14);
  tiltGroup.add(evfTube);
  const evfCup = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.014, 10, 18), mats.gripRubber);
  evfCup.position.set(-0.175, bodyY + 0.12, -0.27);
  tiltGroup.add(evfCup);

  // Master Anamorphic 50mm T1.4 Cinema Prime Lens + Meshing Wireless FIZ Motor!
  const lens = buildCinemaLens(mats, {
    length: 0.44,
    frontR: 0.145,
    rearR: 0.105,
    accentMat: mats.accentYellow,
    hasMotor: true,
  });
  lens.group.position.set(0, bodyY, 0.22);
  tiltGroup.add(lens.group);

  // Swing-Away 3-Stage Carbon Matte Box + French Flags mounted on the 19mm rods!
  const matteBox = buildSwingAwayMatteBox(mats, 0.42, 0.28);
  matteBox.swingPivot.position.set(-0.25, bodyY, 0.65);
  tiltGroup.add(matteBox.swingPivot);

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

  // ── 1. Wheeled Studio Track Dolly Base (sits cleanly on Y = 0!) ──
  const dollyBase = new THREE.Group();
  root.add(dollyBase);

  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.1, 1.42), mats.castIron);
  deck.position.y = 0.24;
  dollyBase.add(deck);
  const deckTrim = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.03, 1.45), mats.accentYellow);
  deckTrim.position.y = 0.28;
  dollyBase.add(deckTrim);

  // 4 Studio Pneumatic Rubber Dolly Wheels
  const wheelGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.1, 20);
  wheelGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-0.52, 0.52]) {
    for (const sz of [-0.52, 0.52]) {
      const w = new THREE.Mesh(wheelGeo, mats.gripRubber);
      w.position.set(sx, 0.18, sz);
      dollyBase.add(w);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.11, 14), mats.machinedAluminum);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(sx, 0.18, sz);
      dollyBase.add(hub);
    }
  }

  // Hydraulic Elevating Center Pedestal Column!
  const outerCol = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.72, 22), mats.anodizedBlack);
  outerCol.position.y = 0.64;
  dollyBase.add(outerCol);

  const riserGroup = new THREE.Group();
  riserGroup.position.y = 1.05;
  dollyBase.add(riserGroup);

  const chromeRam = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.75, 22), mats.polishedChrome);
  chromeRam.position.y = -0.25;
  riserGroup.add(chromeRam);

  const panGroup = new THREE.Group();
  panGroup.position.y = 0.16;
  riserGroup.add(panGroup);

  const tiltGroup = new THREE.Group();
  tiltGroup.position.y = 0.16;
  panGroup.add(tiltGroup);

  const headBlock = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.18, 0.44), mats.gunmetalAccent);
  tiltGroup.add(headBlock);

  // ── 2. Massive Billet-Aluminum 65mm Blimped Film Movement Body ──
  const bodyY = 0.34;
  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.44, 0.62), mats.machinedAluminum);
  mainBody.position.set(0, bodyY, 0.02);
  tiltGroup.add(mainBody);

  // Black Blimp Sound-Deadening Cheek Plates & REC Tally
  for (const sx of [-1, 1]) {
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.34, 0.48), mats.anodizedBlack);
    plate.position.set(sx * 0.235, bodyY, 0.02);
    tiltGroup.add(plate);
  }
  const tally = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.028, 0.024), mats.tallyOff);
  tally.position.set(0, bodyY + 0.18, 0.335);
  tiltGroup.add(tally);

  // ── 3. Towering Twin-Chamber Horizontal 1000ft 65mm Film Magazine with SPINNING VISIBLE REELS!! ──
  const magGroup = new THREE.Group();
  magGroup.position.set(0, bodyY + 0.38, -0.14);
  tiltGroup.add(magGroup);

  const magHousing = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.32, 0.88), mats.anodizedBlack);
  magGroup.add(magHousing);

  // Smoked Glass Top Inspection Window Hatch (hinges open cleanly in Special Mode!)
  const magHatchPivot = new THREE.Group();
  magHatchPivot.position.set(-0.28, 0.165, 0);
  magGroup.add(magHatchPivot);
  const magWindow = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.022, 0.84), mats.smokedGlass);
  magWindow.position.set(0.27, 0, 0);
  magHatchPivot.add(magWindow);

  // Twin Spinning 65mm Film Supply & Take-Up Reels + Animated Film Strip!
  const reels = [];
  for (const rz of [-0.21, 0.21]) {
    const reelGrp = new THREE.Group();
    reelGrp.position.set(0, 0.04, rz);
    magGroup.add(reelGrp);

    // Film spool flange & 65mm amber film roll
    const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.015, 24), mats.machinedAluminum);
    flange.position.y = 0.075;
    reelGrp.add(flange);

    const filmRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.11, 24), mats.filmRibbon);
    reelGrp.add(filmRoll);

    // 4 Machined Spoke Cutout Bars so spinning motion is crystal clear!
    for (let s = 0; s < 4; s++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.018, 0.026), mats.accentRed);
      bar.position.y = 0.088;
      bar.rotation.y = (s / 4) * Math.PI;
      reelGrp.add(bar);
    }
    reels.push(reelGrp);
  }

  // Visible 65mm Film Ribbon Loop connecting Supply -> Gate -> Take-Up
  const filmStrip = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.1, 0.42), mats.filmRibbon);
  filmStrip.position.set(0.18, 0.04, 0);
  magGroup.add(filmStrip);

  // Side Rotary Footage Counter Dial + Optical Reflex Viewfinder
  const footageNeedle = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.065, 0.012), mats.accentRed);
  footageNeedle.position.set(-0.255, bodyY + 0.06, -0.14);
  tiltGroup.add(footageNeedle);
  const dialFace = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.016, 18), mats.whiteDisc);
  dialFace.rotation.z = Math.PI * 0.5;
  dialFace.position.set(-0.246, bodyY + 0.06, -0.14);
  tiltGroup.add(dialFace);

  const finder = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, 0.44, 16), mats.machinedAluminum);
  finder.rotation.x = Math.PI * 0.5;
  finder.position.set(-0.28, bodyY - 0.05, -0.26);
  tiltGroup.add(finder);

  // Giant Wide-Angle 65mm Prime Cinema Lens (28mm T2.0) with massive coated glass & 9-blade iris!
  const lens = buildCinemaLens(mats, {
    length: 0.48,
    frontR: 0.195,
    rearR: 0.14,
    barrelMat: mats.anodizedBlack,
    accentMat: mats.accentRed,
    hasMotor: true,
  });
  lens.group.position.set(0, bodyY - 0.02, 0.33);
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

      // Spin twin 65mm reels & rotary footage counter while rolling film!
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

  // Heavy Tripod on Y = 0
  root.add(buildStudioTripod(mats, 1.18));

  // Classic Studio Geared Pan/Tilt Head with Twin Spinning Chrome Handwheels!
  const panGroup = new THREE.Group();
  panGroup.position.y = 1.25;
  root.add(panGroup);

  const gearBox = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.34), mats.vintagePewter);
  panGroup.add(gearBox);

  // Pan Handwheel (left side) & Tilt Handwheel (rear)
  const makeHandwheel = () => {
    const g = new THREE.Group();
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
  panWheel.position.set(-0.22, -0.02, 0.06);
  panWheel.rotation.y = -Math.PI * 0.5;
  panGroup.add(panWheel);

  const tiltWheel = makeHandwheel();
  tiltWheel.position.set(0.06, -0.02, -0.22);
  panGroup.add(tiltWheel);

  const tiltGroup = new THREE.Group();
  tiltGroup.position.y = 0.16;
  panGroup.add(tiltGroup);

  const cradle = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.07, 0.42), mats.anodizedBlack);
  tiltGroup.add(cradle);

  // Hammered Pewter Classic Hollywood 35mm Camera Body
  const bodyY = 0.26;
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.36, 0.44), mats.vintagePewter);
  body.position.set(0, bodyY, -0.02);
  tiltGroup.add(body);

  // Iconic "Mickey-Mouse-Ears" Twin 1000ft Circular 35mm Magazine Drums on Top!
  const magBase = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.24), mats.vintagePewter);
  magBase.position.set(0, bodyY + 0.24, -0.04);
  tiltGroup.add(magBase);

  const earSpinners = [];
  for (const sz of [-0.21, 0.17]) {
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.12, 28), mats.anodizedBlack);
    drum.rotation.z = Math.PI * 0.5;
    drum.position.set(0, bodyY + 0.44, sz);
    tiltGroup.add(drum);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.205, 0.012, 8, 28), mats.polishedChrome);
    rim.rotation.y = Math.PI * 0.5;
    rim.position.set(-0.062, bodyY + 0.44, sz);
    tiltGroup.add(rim);

    // External chrome reel-hub spin indicators
    const hub = new THREE.Group();
    hub.position.set(-0.066, bodyY + 0.44, sz);
    tiltGroup.add(hub);
    const knob = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.16, 0.024), mats.machinedBrass);
    hub.add(knob);
    earSpinners.push(hub);
  }

  // Side Parallax Rack-Over Optical Viewfinder + Brass Vernier Dials!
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

  const brassDial = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.025, 18), mats.machinedBrass);
  brassDial.rotation.z = Math.PI * 0.5;
  brassDial.position.set(0.16, bodyY - 0.04, -0.05);
  tiltGroup.add(brassDial);

  const tally = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), mats.tallyOff);
  tally.position.set(0, bodyY + 0.2, 0.19);
  tiltGroup.add(tally);

  // ── ICONIC REVOLVING 3-LENS OPTICAL TURRET (25mm Wide / 50mm Normal / 100mm Telephoto!) ──
  const turretPivot = new THREE.Group();
  turretPivot.position.set(0, bodyY + 0.02, 0.21);
  tiltGroup.add(turretPivot);

  const turretPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.185, 0.045, 28), mats.polishedChrome);
  turretPlate.rotation.x = Math.PI * 0.5;
  turretPivot.add(turretPlate);

  const turretLenses = [];
  const lensSpecs = [
    { length: 0.24, frontR: 0.072, rearR: 0.058, accentMat: mats.machinedBrass }, // 25mm Wide
    { length: 0.34, frontR: 0.082, rearR: 0.062, accentMat: mats.accentRed }, // 50mm Standard
    { length: 0.48, frontR: 0.095, rearR: 0.065, accentMat: mats.polishedChrome }, // 100mm Telephoto
  ];
  for (let i = 0; i < 3; i++) {
    const a = -Math.PI * 0.5 + (i / 3) * Math.PI * 2; // Index 0 sits at bottom taking-gate position
    const l = buildCinemaLens(mats, {
      ...lensSpecs[i],
      barrelMat: mats.polishedChrome,
      hasMotor: false,
    });
    l.group.position.set(Math.cos(a) * 0.092, Math.sin(a) * 0.092, 0.018);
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

      // Spin geared studio handwheels proportionally to actual pan & tilt delta!
      panWheel.rotation.x += (panRad - prevPan) * 10;
      tiltWheel.rotation.z += (tiltRad - prevTilt) * 10;
      prevPan = panRad;
      prevTilt = tiltRad;

      // Smoothly index 3-Lens Turret 120° per click!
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
// 04 — APEX-RONIN CINE (3-AXIS BRUSHLESS GYRO-STABILIZED CINEMA GIMBAL RIG WITH ACTIVE HORIZON STABILIZATION!)
// =========================================================================================================================================
export function createGyroGimbalCineCamera(mats) {
  const root = new THREE.Group();
  root.name = "CinemaCam_ApexRoninGimbal";

  // Studio Docking Stand on Y = 0
  const standBase = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.04, 24), mats.anodizedBlack);
  standBase.position.y = 0.02;
  root.add(standBase);
  const standPost = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 0.78, 12), mats.gunmetalAccent);
  standPost.position.y = 0.41;
  root.add(standPost);

  // Outer Operator Dual-Grip Carbon Ring Handle (shakes & tilts dramatically during Horizon Stabilization Test!)
  const ringRig = new THREE.Group();
  ringRig.position.y = 1.48;
  root.add(ringRig);

  const ringRadius = 0.56;
  const ringTorus = new THREE.Mesh(new THREE.TorusGeometry(ringRadius, 0.022, 12, 40), mats.carbonFiber);
  ringRig.add(ringTorus);

  // Ergonomic Rubber Side Handgrips + Top Crossbar
  for (const sx of [-1, 1]) {
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.24, 12), mats.gripRubber);
    grip.position.set(sx * ringRadius, 0, 0);
    ringRig.add(grip);
  }
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.042, 0.055), mats.anodizedBlack);
  topBar.position.set(0, ringRadius - 0.01, 0);
  ringRig.add(topBar);

  // ── 3-AXIS BRUSHLESS GIMBAL CAGE (YAW -> ROLL -> PITCH MOTORS!) ──
  const yawMotor = new THREE.Group();
  yawMotor.position.set(0, ringRadius - 0.06, 0);
  ringRig.add(yawMotor);

  const yawHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.065, 20), mats.anodizedBlack);
  yawMotor.add(yawHousing);
  const yawStripe = new THREE.Mesh(new THREE.TorusGeometry(0.063, 0.006, 8, 20), mats.accentRed);
  yawStripe.rotation.x = Math.PI * 0.5;
  yawMotor.add(yawStripe);

  // Drop Arm from Yaw Motor down to Roll Motor
  const dropArm = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.46, 0.048), mats.carbonFiber);
  dropArm.position.set(0, -0.24, -0.18);
  yawMotor.add(dropArm);
  const topDrop = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.048, 0.22), mats.carbonFiber);
  topDrop.position.set(0, -0.04, -0.09);
  yawMotor.add(topDrop);

  // Roll Brushless Motor
  const rollMotor = new THREE.Group();
  rollMotor.position.set(0, -0.46, -0.18);
  yawMotor.add(rollMotor);
  const rollCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.06, 20), mats.anodizedBlack);
  rollCyl.rotation.x = Math.PI * 0.5;
  rollMotor.add(rollCyl);

  // U-Shaped Pitch Cradle Arms wrapping the Cinema Cube
  const yokeBar = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.042, 0.042), mats.carbonFiber);
  yokeBar.position.set(0, 0, 0.04);
  rollMotor.add(yokeBar);
  for (const sx of [-1, 1]) {
    const sideArm = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.042, 0.26), mats.carbonFiber);
    sideArm.position.set(sx * 0.22, 0, 0.16);
    rollMotor.add(sideArm);
    const pMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.048, 18), mats.anodizedBlack);
    pMotor.rotation.z = Math.PI * 0.5;
    pMotor.position.set(sx * 0.23, 0, 0.26);
    rollMotor.add(pMotor);
  }

  // Pitch Axis Camera Payload Group!
  const pitchMotor = new THREE.Group();
  pitchMotor.position.set(0, 0, 0.26);
  rollMotor.add(pitchMotor);

  // Compact High-Speed 8K Cinema Cube Camera
  const cubeBody = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.26), mats.matteMagnesium);
  pitchMotor.add(cubeBody);
  const redAccent = new THREE.Mesh(new THREE.BoxGeometry(0.208, 0.022, 0.16), mats.accentRed);
  redAccent.position.y = 0.085;
  pitchMotor.add(redAccent);

  // Wireless Video Transmitter + Dual Shark-Fin Antennas!
  for (const sx of [-0.06, 0.06]) {
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.008, 0.16, 8), mats.anodizedBlack);
    ant.position.set(sx, 0.18, -0.08);
    pitchMotor.add(ant);
  }

  const tally = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.018, 0.016), mats.tallyOff);
  tally.position.set(0, 0.08, 0.135);
  pitchMotor.add(tally);

  // Live Rear Mini Monitor on Cube
  const oled = createDynamicOledDisplay("APEX 8K-G", "120.00");
  const rearMon = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.09), oled.mat);
  rearMon.rotation.y = Math.PI;
  rearMon.position.set(0, 0.01, -0.132);
  pitchMotor.add(rearMon);

  // Compact Cinema Prime Lens + FIZ Motor
  const lens = buildCinemaLens(mats, {
    length: 0.34,
    frontR: 0.11,
    rearR: 0.084,
    accentMat: mats.accentRed,
    hasMotor: true,
  });
  lens.group.position.set(0, 0, 0.13);
  pitchMotor.add(lens.group);

  let stabDemo = true; // Active horizon-stabilization demo ON by default!
  let demoAmt = 1;
  let elapsed = 0;
  let frameCounter = 0;
  let oledTimer = 0;

  return {
    id: "cam-gimbal",
    name: "APEX-RONIN CINE — 3-Axis Gyro Gimbal Rig",
    subtitle: "8K 120FPS Cinema Cube • 3-Axis Brushless Stabilization Motors • Dual-Grip Carbon Ring • Active Horizon Lock",
    specs: [
      ["Stabilization", "3-Axis Brushless Yaw / Roll / Pitch Motors"],
      ["Camera Cube", "8K 120FPS Box Cine + Wireless Video TX"],
      ["Optics", "35mm T1.5 Compact Cine Prime + FIZ Motor"],
      ["Demo Mode", "Operator Ring Shake vs Rock-Steady Horizon"],
    ],
    specialLabel: "Toggle Active Gyro Shake Demo",
    root,
    toggleSpecial() {
      stabDemo = !stabDemo;
      return stabDemo ? "ACTIVE GYRO LOCK DEMO" : "STATIC DOCKED";
    },
    update(dt, { recording, iris01, focus01, panRad, tiltRad }) {
      elapsed += dt;
      demoAmt += ((stabDemo ? 1 : 0) - demoAmt) * Math.min(1, dt * 4.0);

      // Operator Ring pitches, rolls & yaws dynamically while Gimbal Motors apply EXACT inverse counter-rotation!
      const ringRoll = Math.sin(elapsed * 2.1) * 0.32 * demoAmt;
      const ringPitch = Math.cos(elapsed * 1.65) * 0.24 * demoAmt;
      const ringYaw = Math.sin(elapsed * 1.2) * 0.22 * demoAmt;
      const bobY = Math.sin(elapsed * 3.3) * 0.08 * demoAmt;

      ringRig.position.y = 1.48 + bobY;
      ringRig.rotation.set(ringPitch, ringYaw, ringRoll);

      // Counter-rotate all 3 brushless axes to hold horizon rock-steady + apply user pan/tilt smoothly!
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
// 05 — TITAN-CRANE 30 (TELESCOPING STUDIO TECHNOCRANE & 3-AXIS ROBOTIC REMOTE HEAD!)
// =========================================================================================================================================
export function createTechnocraneCamera(mats) {
  const root = new THREE.Group();
  root.name = "CinemaCam_TitanCrane30";

  // ── 1. Heavy 4-Wheel Studio Technocrane Chassis Base (sits cleanly on Y = 0!) ──
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.18, 1.62), mats.castIron);
  chassis.position.y = 0.34;
  root.add(chassis);

  const wGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.12, 20);
  wGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-0.62, 0.62]) {
    for (const sz of [-0.62, 0.62]) {
      const w = new THREE.Mesh(wGeo, mats.gripRubber);
      w.position.set(sx, 0.22, sz);
      root.add(w);
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.13, 14), mats.machinedAluminum);
      rim.rotation.z = Math.PI * 0.5;
      rim.position.set(sx, 0.22, sz);
      root.add(rim);
    }
  }

  // Heavy Central Rotating Crane Post
  const craneYaw = new THREE.Group();
  craneYaw.position.set(0, 0.44, -0.15);
  root.add(craneYaw);

  const turretPost = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 1.18, 22), mats.anodizedBlack);
  turretPost.position.y = 0.59;
  craneYaw.add(turretPost);

  // Pivoting Telescoping Crane Boom Arm!
  const boomPitch = new THREE.Group();
  boomPitch.position.set(0, 1.24, 0);
  craneYaw.add(boomPitch);

  // Outer Stage 1 Carbon-Truss Boom Tube + Rear Counterweight Cradle!
  const outerBoom = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, 2.85), mats.carbonFiber);
  outerBoom.position.set(0, 0, 0.28);
  boomPitch.add(outerBoom);

  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.248, 0.032, 2.6), mats.accentYellow);
  stripe.position.set(0, 0.08, 0.28);
  boomPitch.add(stripe);

  // Stacked Cast-Iron Studio Counterweight Plates at the Rear Tail (-Z)!
  for (let i = 0; i < 6; i++) {
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.34, 0.065), mats.castIron);
    plate.position.set(0, 0.02, -0.96 - i * 0.08);
    boomPitch.add(plate);
  }

  // Telescoping Inner Boom Stage 2 (extends forward dynamically along +Z!)
  const innerBoomGroup = new THREE.Group();
  innerBoomGroup.position.set(0, 0, 1.45);
  boomPitch.add(innerBoomGroup);

  const innerTube = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.18, 1.85), mats.gunmetalAccent);
  innerTube.position.set(0, 0, 0.2);
  innerBoomGroup.add(innerTube);

  // Auto-Leveling Underslung Nose Bracket (counter-rotates boomPitch so Remote Head stays perfectly plumb!)
  const levelHead = new THREE.Group();
  levelHead.position.set(0, -0.05, 1.14);
  innerBoomGroup.add(levelHead);

  const noseBracket = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.22, 18), mats.anodizedBlack);
  noseBracket.position.y = -0.11;
  levelHead.add(noseBracket);

  // ── 2. Underslung 3-Axis Robotic Remote Stabilized Head + Cinema Body + Long Telephoto Zoom! ──
  const remotePan = new THREE.Group();
  remotePan.position.y = -0.24;
  levelHead.add(remotePan);

  const lArmTop = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.055, 0.08), mats.anodizedBlack);
  remotePan.add(lArmTop);
  for (const sx of [-1, 1]) {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.44, 0.08), mats.anodizedBlack);
    side.position.set(sx * 0.22, -0.22, 0);
    remotePan.add(side);
  }

  const remoteTilt = new THREE.Group();
  remoteTilt.position.y = -0.34;
  remotePan.add(remoteTilt);

  const camBody = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.42), mats.matteMagnesium);
  remoteTilt.add(camBody);

  const tally = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.022, 0.018), mats.tallyOff);
  tally.position.set(0, 0.11, 0.215);
  remoteTilt.add(tally);

  // Long 24-290mm T2.8 Cinema Telephoto Zoom Lens with Telescoping Barrel + FIZ Motor!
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

      // Smooth telescoping boom extension + majestic crane jib arc!
      const ext = (0.5 + 0.5 * Math.sin(elapsed * 0.72)) * 0.95 * sweepAmt;
      const pitch = (-0.12 - Math.sin(elapsed * 0.55) * 0.24) * sweepAmt;
      const yaw = Math.sin(elapsed * 0.42) * 0.48 * sweepAmt;

      craneYaw.rotation.y = yaw;
      boomPitch.rotation.x = pitch;
      innerBoomGroup.position.z = 1.05 + ext;

      // Parallel leveling linkage keeps underslung remote head strictly vertical/plumb!
      levelHead.rotation.x = -pitch;

      remotePan.rotation.y = panRad - yaw * 0.6;
      remoteTilt.rotation.x = -tiltRad;

      zoomLens.setOptics(iris01, focus01);
      tally.material = recording ? mats.tallyRec : mats.tallyOff;
    },
  };
}
