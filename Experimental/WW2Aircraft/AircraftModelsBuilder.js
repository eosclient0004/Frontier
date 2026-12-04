import * as THREE from "three";
import {
  buildAirfoilSurface,
  buildCockpitInterior,
  buildLandingGearLeg,
  buildLoftedFuselage,
  buildRadialEngineCore,
  buildTwistedPropeller,
  buildVerticalFin,
  createGunFlash,
} from "./AircraftGeometry.js";

/*==========================================================================================================================================
  3 ICONIC WW2 AIRCRAFT VARIATIONS — SCULPTED AEROSPACE GEOMETRY + FULL MECHANICAL & FLIGHT ANIMATIONS
    01. SPITFIRE-IX   — Elliptical-Wing Inline-V12 Fighter (Sliding Canopy, Retractable Gear, 20mm Cannons + .303 MGs, Split Flaps)
    02. CORSAIR-F4U   — Inverted Gull-Wing Carrier Fighter (Hydraulic Folding Carrier Wings, 14-Cyl Radial + Cowl Flaps, Arrestor Hook)
    03. MITCHELL-B25  — Twin-Engine H-Tail Medium Bomber (Twin Props, Clamshell Bomb Bay + Dropping 500lb Bombs, Rotating Dorsal Turret)
  Every aircraft supports:
    - Live Throttle (0..100%) spinning twisted propellers -> realistic high-RPM translucent prop-blur disc
    - Retractable Landing Gear + Wheel-Well Doors + authentic Ground Tail-Dragger / Tricycle Stance (Y = 0)
    - Live Flight Control Surfaces (Pitch Elevators, Roll Ailerons, Yaw Rudders, Landing Flaps)
    - Weapons Fire / Bomb Drop + Aircraft-Specific Special Mechanical Animation
    - Static Tarmac vs. Airborne In-Flight Banking Mode!
==========================================================================================================================================*/

function createTracerPool(sceneParent, mat, count = 12) {
  const pool = [];
  const geo = new THREE.CylinderGeometry(0.022, 0.022, 1.45, 6);
  geo.rotateX(Math.PI * 0.5);
  for (let i = 0; i < count; i++) {
    const m = new THREE.Mesh(geo, mat);
    m.visible = false;
    sceneParent.add(m);
    pool.push({ mesh: m, active: false, life: 0, velZ: 68 });
  }
  return {
    spawn(x, y, z) {
      const slot = pool.find((p) => !p.active) || pool[0];
      slot.active = true;
      slot.life = 0.42;
      slot.mesh.visible = true;
      slot.mesh.position.set(x, y, z);
    },
    update(dt) {
      for (const p of pool) {
        if (!p.active) continue;
        p.life -= dt;
        p.mesh.position.z += p.velZ * dt;
        if (p.life <= 0) {
          p.active = false;
          p.mesh.visible = false;
        }
      }
    },
  };
}

function createWingRoundel(mat, radius, yOffset = 0.01) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(radius * 2, radius * 2), mat);
  m.rotation.x = -Math.PI * 0.5;
  m.position.y = yOffset;
  return m;
}

function createSideRoundel(mat, radius, sideSign) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(radius * 2, radius * 2), mat);
  m.rotation.y = sideSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
  return m;
}

// =========================================================================================================================================
// 01 — SPITFIRE-IX (CLASSIC ELLIPTICAL-WING INLINE-V12 WW2 FIGHTER)
// =========================================================================================================================================
export function createSpitfireFighter(mats) {
  const root = new THREE.Group();
  root.name = "Aircraft_SpitfireIX";

  const airframe = new THREE.Group();
  root.add(airframe);

  // ── 1. Sculpted Streamlined Inline-V12 Fuselage (+Z nose to -Z tail, 9.1m length) ──
  const fuseStations = [
    { z: 3.65, rx: 0.28, ryTop: 0.28, ryBot: 0.28, yc: 0.04, sq: 2.0 },
    { z: 3.1, rx: 0.36, ryTop: 0.44, ryBot: 0.42, yc: 0.02, sq: 2.15 },
    { z: 2.1, rx: 0.43, ryTop: 0.54, ryBot: 0.56, yc: 0.0, sq: 2.2 },
    { z: 1.0, rx: 0.48, ryTop: 0.58, ryBot: 0.62, yc: -0.02, sq: 2.15 },
    { z: -0.1, rx: 0.47, ryTop: 0.55, ryBot: 0.6, yc: -0.02, sq: 2.1 },
    { z: -1.25, rx: 0.4, ryTop: 0.5, ryBot: 0.52, yc: 0.0, sq: 2.0 },
    { z: -2.6, rx: 0.28, ryTop: 0.4, ryBot: 0.38, yc: 0.05, sq: 2.0 },
    { z: -4.1, rx: 0.16, ryTop: 0.28, ryBot: 0.26, yc: 0.12, sq: 2.0 },
    { z: -5.15, rx: 0.07, ryTop: 0.19, ryBot: 0.17, yc: 0.16, sq: 2.0 },
    { z: -5.35, rx: 0.02, ryTop: 0.12, ryBot: 0.1, yc: 0.16, sq: 2.0 },
  ];
  const fuselage = new THREE.Mesh(buildLoftedFuselage(fuseStations, 28), mats.rafCamo);
  airframe.add(fuselage);

  // Iconic RAF Sky-colored rear fuselage identification band
  const skyBand = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.29, 0.55, 24), mats.rafSkyBand);
  skyBand.rotation.x = Math.PI * 0.5;
  skyBand.position.set(0, 0.06, -3.05);
  skyBand.scale.set(0.95, 1.32, 1.0);
  airframe.add(skyBand);

  // Chin Merlin Carburettor Scoop under engine nose
  const chinScoop = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 1.15), mats.rafBelly);
  chinScoop.position.set(0, -0.58, 1.75);
  airframe.add(chinScoop);
  const chinMouth = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.17, 0.06), mats.gunMetal);
  chinMouth.position.set(0, -0.58, 2.32);
  airframe.add(chinMouth);

  // 12 Sculpted Merlin V12 Exhaust Stacks (6 per side) + high-RPM exhaust glow sprites!
  const exhaustGlows = [];
  const stackGeo = new THREE.CylinderGeometry(0.036, 0.044, 0.22, 8);
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const st = new THREE.Mesh(stackGeo, mats.exhaustBronze);
      st.position.set(sx * 0.42, 0.12, 2.9 - i * 0.25);
      st.rotation.z = sx * 1.12;
      st.rotation.y = sx * 0.35;
      airframe.add(st);

      if (i % 2 === 0) {
        const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.34), mats.exhaustFlameMat);
        fl.position.set(sx * 0.52, 0.12, 2.78 - i * 0.25);
        fl.rotation.x = Math.PI * 0.5;
        fl.rotation.y = sx * Math.PI * 0.5;
        fl.visible = false;
        airframe.add(fl);
        exhaustGlows.push(fl);
      }
    }
  }

  // Side Fuselage RAF Roundels
  for (const sx of [-1, 1]) {
    const r = createSideRoundel(mats.rafRoundel, 0.34, sx);
    r.position.set(sx * 0.36, 0.04, -2.05);
    airframe.add(r);
  }

  // ── 2. 4-Blade Twisted Propeller + Pointed Red Spinner ──
  const prop = buildTwistedPropeller(mats, {
    bladeCount: 4,
    radius: 1.56,
    spinnerLen: 0.72,
    spinnerR: 0.31,
    spinnerMat: mats.spinnerRed,
    bladeWidth: 0.17,
  });
  prop.group.position.set(0, 0.04, 3.63);
  airframe.add(prop.group);

  // ── 3. Detailed Cockpit + Framed Sliding Teardrop Canopy! ──
  const cockpit = buildCockpitInterior(mats, 0.92);
  cockpit.position.set(0, 0.26, -0.35);
  airframe.add(cockpit);

  // Fixed front armored windscreen
  const windScreen = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.36), mats.canopyGlass);
  windScreen.position.set(0, 0.65, 0.24);
  windScreen.rotation.x = 0.58;
  airframe.add(windScreen);

  // Sliding Teardrop Hood Canopy on rails!
  const canopySlider = new THREE.Group();
  canopySlider.position.set(0, 0.52, -0.34);
  airframe.add(canopySlider);

  const hoodGlass = new THREE.Mesh(new THREE.SphereGeometry(0.36, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), mats.canopyGlass);
  hoodGlass.scale.set(0.95, 1.08, 2.25);
  canopySlider.add(hoodGlass);

  // Structural metal canopy hoops
  for (const zf of [-0.52, 0.05, 0.56]) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.022, 8, 18, Math.PI), mats.rafCamo);
    hoop.position.set(0, 0.01, zf);
    canopySlider.add(hoop);
  }

  // Radio mast behind canopy
  const mast = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.65, 0.09), mats.rafCamo);
  mast.position.set(0, 0.78, -1.35);
  mast.rotation.x = -0.18;
  airframe.add(mast);

  // ── 4. Iconic Sculpted Elliptical Airfoil Wings (11.2m span!) ──
  const ailerons = [];
  const flaps = [];
  const gunFlashes = [];
  const gunMuzzles = [];
  const mainGears = [];

  for (const sx of [-1, 1]) {
    const wingSecs = [];
    const span = 5.55;
    const steps = 11;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps; // 0 = root (0.38m) -> 1 = rounded tip (5.55m)
      const x = sx * (0.38 + u * (span - 0.38));
      // True elliptical chord distribution: c(u) = c0 * sqrt(1 - u^2)
      const ell = Math.sqrt(Math.max(0.012, 1 - u * u * 0.985));
      const chord = 2.38 * ell;
      const zLE = 1.48 - (1 - ell) * 0.78;
      const y = -0.34 + u * 0.48; // 5° upward dihedral!
      wingSecs.push({
        x,
        y,
        zLE,
        chord,
        thickness: 0.135 - u * 0.045,
        camber: 0.024,
        twist: -u * 0.03, // Aerodynamic washout at tips
      });
    }
    const wingMesh = new THREE.Mesh(buildAirfoilSurface(wingSecs, 22, true), mats.rafCamo);
    airframe.add(wingMesh);

    // Top-wing RAF Roundel
    const wRoundel = createWingRoundel(mats.rafRoundel, 0.76, 0.01);
    wRoundel.position.set(sx * 3.35, -0.34 + 0.56 * 0.48 + 0.16, 0.52);
    wRoundel.rotation.z = -sx * 0.085;
    airframe.add(wRoundel);

    // Wingtip Navigation Lights (Port = Red, Starboard = Green)
    const nav = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), sx < 0 ? mats.navRed : mats.navGreen);
    nav.position.set(sx * 5.56, 0.14, 0.58);
    airframe.add(nav);

    // Under-wing Asymmetric Radiator & Oil Cooler Scoops
    const rad = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.32, 1.05), mats.rafBelly);
    rad.position.set(sx * 1.48, -0.52, 0.18);
    airframe.add(rad);

    // Animated Outboard Aileron
    const ailPivot = new THREE.Group();
    ailPivot.position.set(sx * 3.75, -0.02, -0.18);
    ailPivot.rotation.z = sx * 0.085;
    airframe.add(ailPivot);
    const ailMesh = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.055, 0.34), mats.rafCamo);
    ailMesh.position.z = -0.17;
    ailPivot.add(ailMesh);
    ailerons.push({ pivot: ailPivot, sx });

    // Animated Inboard Split Landing Flap
    const flapPivot = new THREE.Group();
    flapPivot.position.set(sx * 1.65, -0.3, -0.68);
    flapPivot.rotation.z = sx * 0.085;
    airframe.add(flapPivot);
    const flapMesh = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.045, 0.42), mats.rafBelly);
    flapMesh.position.z = -0.21;
    flapPivot.add(flapMesh);
    flaps.push(flapPivot);

    // Protruding 20mm Hispano Cannon Barrel + 2× .303 MG Ports!
    const cannonBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.042, 1.15, 10), mats.gunMetal);
    cannonBarrel.rotation.x = Math.PI * 0.5;
    cannonBarrel.position.set(sx * 2.15, -0.2, 1.75);
    airframe.add(cannonBarrel);

    const flash = createGunFlash(mats.muzzleFlashMat, 1.05);
    flash.position.set(sx * 2.15, -0.2, 2.34);
    airframe.add(flash);
    gunFlashes.push(flash);
    gunMuzzles.push(new THREE.Vector3(sx * 2.15, -0.2, 2.45));

    // Retractable Outward-Folding Main Landing Gear + Gear Cover Door!
    const leg = buildLandingGearLeg(mats, { len: 1.28, wheelR: 0.32, wheelW: 0.16, sideSign: sx });
    leg.pivot.position.set(sx * 0.96, -0.34, 0.88);
    airframe.add(leg.pivot);

    const door = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.05, 0.34), mats.rafBelly);
    door.position.set(sx * 0.11, -0.58, 0.02);
    leg.pivot.add(door);

    mainGears.push({ pivot: leg.pivot, wheelGrp: leg.wheelGrp, sx });
  }

  // ── 5. Elliptical Tailplane + Elevators + Sculpted Vertical Fin & Rudder ──
  const elevators = [];
  for (const sx of [-1, 1]) {
    const hSecs = [
      { x: sx * 0.12, y: 0.24, zLE: -4.12, chord: 1.02, thickness: 0.1, camber: 0 },
      { x: sx * 0.95, y: 0.24, zLE: -4.22, chord: 0.84, thickness: 0.09, camber: 0 },
      { x: sx * 1.62, y: 0.24, zLE: -4.45, chord: 0.44, thickness: 0.08, camber: 0 },
    ];
    airframe.add(new THREE.Mesh(buildAirfoilSurface(hSecs, 16, true), mats.rafCamo));

    const elPivot = new THREE.Group();
    elPivot.position.set(sx * 0.82, 0.24, -4.85);
    airframe.add(elPivot);
    const elMesh = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.05, 0.36), mats.rafCamo);
    elMesh.position.z = -0.18;
    elPivot.add(elMesh);
    elevators.push(elPivot);
  }

  const finSecs = [
    { y: 0.16, zLE: -3.72, chord: 1.48, thickness: 0.11 },
    { y: 0.95, zLE: -4.18, chord: 1.02, thickness: 0.095 },
    { y: 1.56, zLE: -4.55, chord: 0.52, thickness: 0.085 },
  ];
  airframe.add(new THREE.Mesh(buildVerticalFin(finSecs, 18), mats.rafCamo));

  const rudderPivot = new THREE.Group();
  rudderPivot.position.set(0, 0.85, -5.06);
  airframe.add(rudderPivot);
  const rudderMesh = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.38, 0.44), mats.rafCamo);
  rudderMesh.position.z = -0.22;
  rudderPivot.add(rudderMesh);

  // Tailwheel
  const tailWheelPivot = new THREE.Group();
  tailWheelPivot.position.set(0, -0.05, -4.62);
  airframe.add(tailWheelPivot);
  const twStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.38, 8), mats.engineSteel);
  twStrut.position.y = -0.18;
  tailWheelPivot.add(twStrut);
  const twTire = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.048, 8, 16), mats.tireRubber);
  twTire.rotation.y = Math.PI * 0.5;
  twTire.position.y = -0.38;
  tailWheelPivot.add(twTire);

  const tracers = createTracerPool(airframe, mats.muzzleFlashMat, 14);

  // State
  let canopyOpen = false;
  let canopyAmt = 0;
  let gearAmt = 1; // 1 = extended, 0 = retracted flush
  let flapAmt = 0;
  let flightAmt = 0;
  let fireTimer = 0;
  let tracerAcc = 0;
  let elapsed = 0;

  return {
    id: "ww2-spitfire",
    name: "SPITFIRE Mk.IX — Elliptical Fighter",
    subtitle: "Inline V12 • 4-Blade Twisted Prop • Sculpted NACA Elliptical Wing • 2× 20mm Cannons + Sliding Canopy",
    specs: [
      ["Powerplant", "Supercharged V12 + 12 Exhaust Stacks"],
      ["Wing Planform", "True Lofted Elliptical Airfoil (11.2m)"],
      ["Armament", "2× 20mm Hispano Cannons + 4× .303 MGs"],
      ["Special Mech", "Rail-Mounted Sliding Teardrop Canopy"],
    ],
    specialLabel: "Slide Canopy Open/Close",
    fireLabel: "FIRE 20MM CANNONS (SPACE)",
    root,
    toggleSpecial() {
      canopyOpen = !canopyOpen;
      return canopyOpen ? "CANOPY OPEN" : "CANOPY CLOSED";
    },
    triggerFire() {
      fireTimer = 0.55;
    },
    update(dt, { throttle, gearDown, flapsDown, flightMode, pitchCmd, rollCmd, yawCmd }) {
      elapsed += dt;
      prop.update(dt, throttle);

      // Subtle exhaust flame flicker at high combat throttle!
      for (const fl of exhaustGlows) {
        fl.visible = throttle > 0.72 && Math.random() > 0.35;
      }

      // Smooth Canopy Slide backward along cockpit rails
      canopyAmt += ((canopyOpen ? 1 : 0) - canopyAmt) * Math.min(1, dt * 4.5);
      canopySlider.position.z = -0.34 - canopyAmt * 0.72;

      // Retractable Main Landing Gear (folds outward flush into elliptical wing!) + Tail Wheel
      const targetGear = flightMode ? 0 : gearDown ? 1 : 0;
      gearAmt += (targetGear - gearAmt) * Math.min(1, dt * 2.6);
      const gSmooth = gearAmt * gearAmt * (3 - 2 * gearAmt);
      for (const mg of mainGears) {
        mg.pivot.rotation.z = mg.sx * (1 - gSmooth) * 1.48;
        mg.pivot.rotation.x = (1 - gSmooth) * 0.14;
      }
      tailWheelPivot.rotation.x = -(1 - gSmooth) * 1.28;

      // Live Flight Control Surfaces
      flapAmt += ((flapsDown ? 1 : 0) - flapAmt) * Math.min(1, dt * 3.5);
      for (const f of flaps) f.rotation.x = flapAmt * 0.85;
      for (const a of ailerons) a.pivot.rotation.x = a.sx * rollCmd * 0.42;
      for (const e of elevators) e.rotation.x = pitchCmd * 0.45;
      rudderPivot.rotation.y = yawCmd * 0.48;

      // Authentic Ground Tail-Dragger Stance (main wheels & tailwheel flush on Y = 0!) vs Airborne Banking Flight!
      flightAmt += ((flightMode ? 1 : 0) - flightAmt) * Math.min(1, dt * 2.2);
      const groundY = 1.8 + (1 - gSmooth) * 0.25;
      const groundPitch = -0.195 * gSmooth; // Nose-up tail-dragger attitude!
      const flyY = 2.85 + Math.sin(elapsed * 1.1) * 0.22;
      const flyRoll = Math.sin(elapsed * 0.75) * 0.26 + rollCmd * 0.25;
      const flyPitch = Math.cos(elapsed * 0.9) * 0.06 - pitchCmd * 0.14;

      airframe.position.y = THREE.MathUtils.lerp(groundY, flyY, flightAmt);
      airframe.rotation.x = THREE.MathUtils.lerp(groundPitch, flyPitch, flightAmt);
      airframe.rotation.z = THREE.MathUtils.lerp(0, flyRoll, flightAmt);

      // 20mm Cannon Firing Muzzle Flashes + Tracers!
      if (fireTimer > 0) {
        fireTimer -= dt;
        tracerAcc += dt;
        for (const fl of gunFlashes) {
          fl.visible = Math.random() > 0.25;
          fl.rotation.z = Math.random() * Math.PI;
        }
        if (tracerAcc >= 0.075) {
          tracerAcc = 0;
          for (const mz of gunMuzzles) tracers.spawn(mz.x, mz.y, mz.z);
        }
      } else {
        for (const fl of gunFlashes) fl.visible = false;
      }
      tracers.update(dt);
    },
  };
}

// =========================================================================================================================================
// 02 — CORSAIR-F4U (INVERTED GULL-WING NAVAL CARRIER FIGHTER WITH FOLDING WINGS!)
// =========================================================================================================================================
export function createCorsairFighter(mats) {
  const root = new THREE.Group();
  root.name = "Aircraft_CorsairF4U";

  const airframe = new THREE.Group();
  root.add(airframe);

  // ── 1. Muscular Radial-Engine Fuselage (+Z radial cowl to -Z tail, 10.1m length) ──
  const fuseStations = [
    { z: 4.18, rx: 0.56, ryTop: 0.56, ryBot: 0.56, yc: 0.05, sq: 2.0 },
    { z: 3.92, rx: 0.68, ryTop: 0.68, ryBot: 0.68, yc: 0.05, sq: 2.0 },
    { z: 2.85, rx: 0.68, ryTop: 0.68, ryBot: 0.68, yc: 0.05, sq: 2.0 },
    { z: 1.65, rx: 0.64, ryTop: 0.66, ryBot: 0.65, yc: 0.04, sq: 2.05 },
    { z: 0.2, rx: 0.58, ryTop: 0.62, ryBot: 0.62, yc: 0.02, sq: 2.05 },
    { z: -1.15, rx: 0.5, ryTop: 0.58, ryBot: 0.56, yc: 0.03, sq: 2.0 },
    { z: -2.75, rx: 0.36, ryTop: 0.48, ryBot: 0.44, yc: 0.08, sq: 2.0 },
    { z: -4.45, rx: 0.2, ryTop: 0.34, ryBot: 0.3, yc: 0.14, sq: 2.0 },
    { z: -5.45, rx: 0.08, ryTop: 0.22, ryBot: 0.18, yc: 0.18, sq: 2.0 },
    { z: -5.65, rx: 0.02, ryTop: 0.12, ryBot: 0.1, yc: 0.18, sq: 2.0 },
  ];
  airframe.add(new THREE.Mesh(buildLoftedFuselage(fuseStations, 28), mats.navyBlue));

  // Open Cowling Lip Ring + Exposed 14-Cylinder Double Wasp Radial Engine + Animated Cowl Flaps!
  const cowlLip = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.095, 12, 28), mats.navyBlue);
  cowlLip.position.set(0, 0.05, 4.12);
  airframe.add(cowlLip);

  const radial = buildRadialEngineCore(mats, { radius: 0.63, cylCount: 14, cowlMat: mats.navyBlue });
  radial.group.position.set(0, 0.05, 3.85);
  airframe.add(radial.group);

  // Huge 3-Blade Hamilton Standard Propeller (4.0m diameter!)
  const prop = buildTwistedPropeller(mats, {
    bladeCount: 3,
    radius: 1.92,
    spinnerLen: 0.42,
    spinnerR: 0.24,
    spinnerMat: mats.spinnerWhite,
    bladeWidth: 0.22,
  });
  prop.group.position.set(0, 0.05, 4.22);
  airframe.add(prop.group);

  // Side Fuselage US Star & Bars
  for (const sx of [-1, 1]) {
    const st = createSideRoundel(mats.usStar, 0.42, sx);
    st.position.set(sx * 0.46, 0.06, -2.05);
    airframe.add(st);
  }

  // Rear-Set Birdcage Bubble Canopy + Cockpit Interior
  const cockpit = buildCockpitInterior(mats, 0.96);
  cockpit.position.set(0, 0.32, -0.78);
  airframe.add(cockpit);

  const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.41, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), mats.canopyGlass);
  canopy.position.set(0, 0.56, -0.72);
  canopy.scale.set(0.95, 1.05, 2.35);
  airframe.add(canopy);
  for (const zf of [-1.25, -0.72, -0.15]) {
    const frame = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.024, 8, 18, Math.PI), mats.navyBlue);
    frame.position.set(0, 0.57, zf);
    airframe.add(frame);
  }

  // ── 2. Iconic INVERTED GULL-WING with HYDRAULIC CARRIER WING-FOLD JOINTS! ──
  const wingFoldPivots = [];
  const ailerons = [];
  const flaps = [];
  const mainGears = [];
  const gunFlashes = [];
  const gunMuzzles = [];

  const knuckleX = 1.98;
  const knuckleY = -0.78;

  for (const sx of [-1, 1]) {
    // Inner Anhedral Gull-Wing Center Section (slopes DOWN from fuselage to main-gear knuckle!)
    const innerSecs = [
      { x: sx * 0.52, y: -0.34, zLE: 1.85, chord: 2.55, thickness: 0.155, camber: 0.026 },
      { x: sx * 1.25, y: -0.58, zLE: 1.82, chord: 2.48, thickness: 0.15, camber: 0.025 },
      { x: sx * knuckleX, y: knuckleY, zLE: 1.78, chord: 2.36, thickness: 0.14, camber: 0.024 },
    ];
    airframe.add(new THREE.Mesh(buildAirfoilSurface(innerSecs, 20, true), mats.navyBlue));

    // Leading-edge wing-root oil cooler intake slots (signature Corsair feature!)
    const intake = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.18), mats.gunMetal);
    intake.position.set(sx * 0.92, -0.46, 1.86);
    intake.rotation.z = -sx * 0.28;
    airframe.add(intake);

    // Hydraulic Carrier Wing-Fold Hinge Pivot at the Gull-Wing Knuckle!
    const foldPivot = new THREE.Group();
    foldPivot.position.set(sx * knuckleX, knuckleY, 0.65);
    airframe.add(foldPivot);

    // Visible chrome fold-hinge actuator knuckles
    const hingeCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.42, 10), mats.oleoChrome);
    hingeCyl.rotation.x = Math.PI * 0.5;
    hingeCyl.position.set(0, 0.12, 0);
    foldPivot.add(hingeCyl);

    // Outer Dihedral Wing Panel (local coordinates relative to foldPivot — folds smoothly upward 104°!)
    const outerSecs = [
      { x: 0, y: 0, zLE: 1.12, chord: 2.34, thickness: 0.14, camber: 0.024 },
      { x: sx * 1.45, y: 0.24, zLE: 0.98, chord: 1.98, thickness: 0.125, camber: 0.022 },
      { x: sx * 2.95, y: 0.5, zLE: 0.78, chord: 1.48, thickness: 0.11, camber: 0.02 },
      { x: sx * 3.92, y: 0.66, zLE: 0.58, chord: 0.92, thickness: 0.09, camber: 0.015 },
      { x: sx * 4.18, y: 0.7, zLE: 0.36, chord: 0.42, thickness: 0.08, camber: 0.01 },
    ];
    foldPivot.add(new THREE.Mesh(buildAirfoilSurface(outerSecs, 20, true), mats.navyBlue));

    // Port Upper Wing US Star & Bars
    if (sx < 0) {
      const wStar = createWingRoundel(mats.usStar, 0.78, 0.02);
      wStar.position.set(sx * 2.35, 0.56, -0.05);
      wStar.rotation.z = -0.16;
      foldPivot.add(wStar);
    }

    // Wingtip Navigation Light
    const nav = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), sx < 0 ? mats.navRed : mats.navGreen);
    nav.position.set(sx * 4.19, 0.71, 0.15);
    foldPivot.add(nav);

    // Animated Outer Aileron (moves with folding wing!)
    const ailPivot = new THREE.Group();
    ailPivot.position.set(sx * 2.65, 0.46, -0.68);
    ailPivot.rotation.z = sx * 0.165;
    foldPivot.add(ailPivot);
    const ailMesh = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.055, 0.36), mats.navyBlue);
    ailMesh.position.z = -0.18;
    ailPivot.add(ailMesh);
    ailerons.push({ pivot: ailPivot, sx });

    // Inboard Landing Flap
    const flapPivot = new THREE.Group();
    flapPivot.position.set(sx * 1.28, -0.58, -0.62);
    flapPivot.rotation.z = -sx * 0.28;
    airframe.add(flapPivot);
    const flapMesh = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.05, 0.46), mats.navyMidBlue);
    flapMesh.position.z = -0.23;
    flapPivot.add(flapMesh);
    flaps.push(flapPivot);

    // 3× .50-Cal Wing MG Ports + Under-wing Twin HVAR Rockets on each outer panel!
    for (let g = 0; g < 3; g++) {
      const gx = sx * (0.65 + g * 0.24);
      const gy = 0.08 + g * 0.04;
      const port = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.26, 8), mats.gunMetal);
      port.rotation.x = Math.PI * 0.5;
      port.position.set(gx, gy, 1.06 - g * 0.03);
      foldPivot.add(port);

      if (g === 1) {
        const flash = createGunFlash(mats.muzzleFlashMat, 0.95);
        flash.position.set(gx, gy, 1.24);
        foldPivot.add(flash);
        gunFlashes.push(flash);
        gunMuzzles.push({ node: flash });
      }
    }

    for (const rx of [1.45, 2.05]) {
      const rkt = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 1.22, 10), mats.oliveDrab);
      rkt.rotation.x = Math.PI * 0.5;
      rkt.position.set(sx * rx, 0.06 + rx * 0.16 - 0.26, 0.22);
      foldPivot.add(rkt);
    }

    // Rearward-Retracting Twisting Corsair Main Gear mounted right at the low gull-wing knuckle!
    const leg = buildLandingGearLeg(mats, { len: 1.08, wheelR: 0.34, wheelW: 0.18, sideSign: sx });
    leg.pivot.position.set(sx * knuckleX, knuckleY - 0.06, 1.15);
    airframe.add(leg.pivot);
    const gDoor = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.92, 0.04), mats.navyBlue);
    gDoor.position.set(0, -0.48, 0.11);
    leg.pivot.add(gDoor);
    mainGears.push({ pivot: leg.pivot, sx });

    wingFoldPivots.push({ pivot: foldPivot, sx });
  }

  // ── 3. Tailplane + Elevators + Tall Fin/Rudder + Deployable Carrier Arrestor Tailhook! ──
  const elevators = [];
  for (const sx of [-1, 1]) {
    const hSecs = [
      { x: sx * 0.16, y: 0.26, zLE: -4.25, chord: 1.15, thickness: 0.1, camber: 0 },
      { x: sx * 1.15, y: 0.26, zLE: -4.4, chord: 0.92, thickness: 0.09, camber: 0 },
      { x: sx * 1.98, y: 0.26, zLE: -4.65, chord: 0.48, thickness: 0.08, camber: 0 },
    ];
    airframe.add(new THREE.Mesh(buildAirfoilSurface(hSecs, 16, true), mats.navyBlue));

    const elPivot = new THREE.Group();
    elPivot.position.set(sx * 1.02, 0.26, -5.12);
    airframe.add(elPivot);
    const elMesh = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.055, 0.38), mats.navyBlue);
    elMesh.position.z = -0.19;
    elPivot.add(elMesh);
    elevators.push(elPivot);
  }

  const finSecs = [
    { y: 0.18, zLE: -3.85, chord: 1.62, thickness: 0.11 },
    { y: 1.15, zLE: -4.35, chord: 1.08, thickness: 0.095 },
    { y: 1.82, zLE: -4.68, chord: 0.56, thickness: 0.085 },
  ];
  airframe.add(new THREE.Mesh(buildVerticalFin(finSecs, 18), mats.navyBlue));

  const rudderPivot = new THREE.Group();
  rudderPivot.position.set(0, 0.95, -5.32);
  airframe.add(rudderPivot);
  const rudderMesh = new THREE.Mesh(new THREE.BoxGeometry(0.065, 1.58, 0.46), mats.navyBlue);
  rudderMesh.position.z = -0.23;
  rudderPivot.add(rudderMesh);

  // Carrier Deck Arrestor Tailhook (deploys downward cleanly!)
  const hookPivot = new THREE.Group();
  hookPivot.position.set(0, -0.05, -4.62);
  airframe.add(hookPivot);
  const hookBar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.15, 8), mats.oleoChrome);
  hookBar.rotation.x = Math.PI * 0.5;
  hookBar.position.z = -0.55;
  hookPivot.add(hookBar);
  const hookClaw = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.025, 8, 12, Math.PI * 1.3), mats.gunMetal);
  hookClaw.rotation.y = Math.PI * 0.5;
  hookClaw.position.set(0, -0.04, -1.14);
  hookPivot.add(hookClaw);

  // Tailwheel
  const tailWheelPivot = new THREE.Group();
  tailWheelPivot.position.set(0, -0.06, -4.2);
  airframe.add(tailWheelPivot);
  const twStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.42, 8), mats.engineSteel);
  twStrut.position.y = -0.2;
  tailWheelPivot.add(twStrut);
  const twTire = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.05, 8, 16), mats.tireRubber);
  twTire.rotation.y = Math.PI * 0.5;
  twTire.position.y = -0.42;
  tailWheelPivot.add(twTire);

  const tracers = createTracerPool(airframe, mats.muzzleFlashMat, 14);
  const _wPos = new THREE.Vector3();

  let wingsFolded = false;
  let foldAmt = 0;
  let gearAmt = 1;
  let flapAmt = 0;
  let flightAmt = 0;
  let fireTimer = 0;
  let tracerAcc = 0;
  let elapsed = 0;

  return {
    id: "ww2-corsair",
    name: "CORSAIR F4U — Carrier Gull-Wing Fighter",
    subtitle: "Inverted Gull-Wing • Hydraulic Folding Carrier Wings • 14-Cyl Radial + Cowl Flaps • Arrestor Hook",
    specs: [
      ["Powerplant", "Twin-Row 14-Cyl Radial + Cowl Flaps"],
      ["Propeller", "3-Blade 4.0m Hamilton Standard"],
      ["Carrier Mech", "Hydraulic 104° Wing Fold + Tailhook"],
      ["Armament", "6× .50-Cal Wing MGs + 4× HVAR Rockets"],
    ],
    specialLabel: "Fold Carrier Wings + Hook",
    fireLabel: "FIRE 6× .50-CAL MGS (SPACE)",
    root,
    toggleSpecial() {
      wingsFolded = !wingsFolded;
      return wingsFolded ? "CARRIER STOW (FOLDED)" : "FLIGHT SPREAD";
    },
    triggerFire() {
      fireTimer = 0.55;
    },
    update(dt, { throttle, gearDown, flapsDown, flightMode, pitchCmd, rollCmd, yawCmd }) {
      elapsed += dt;
      prop.update(dt, throttle);
      radial.setCowlFlaps(Math.min(1, 0.15 + throttle * 0.85));

      // Carrier Hydraulic Wing-Fold (automatically unfolds in flight mode!) + Arrestor Hook!
      const targetFold = flightMode ? 0 : wingsFolded ? 1 : 0;
      foldAmt += (targetFold - foldAmt) * Math.min(1, dt * 2.1);
      const fSmooth = foldAmt * foldAmt * (3 - 2 * foldAmt);
      for (const wf of wingFoldPivots) {
        wf.pivot.rotation.z = wf.sx * fSmooth * 1.82; // Clean 104° upward carrier stowage!
      }
      hookPivot.rotation.x = fSmooth * 0.65;

      // Rearward-retracting + 90°-twisting Corsair Main Landing Gear!
      const targetGear = flightMode ? 0 : gearDown ? 1 : 0;
      gearAmt += (targetGear - gearAmt) * Math.min(1, dt * 2.6);
      const gSmooth = gearAmt * gearAmt * (3 - 2 * gearAmt);
      for (const mg of mainGears) {
        mg.pivot.rotation.x = -(1 - gSmooth) * 1.52;
        mg.pivot.rotation.y = mg.sx * (1 - gSmooth) * 1.5;
      }
      tailWheelPivot.rotation.x = -(1 - gSmooth) * 1.3;

      // Flight controls
      flapAmt += ((flapsDown ? 1 : 0) - flapAmt) * Math.min(1, dt * 3.5);
      for (const f of flaps) f.rotation.x = flapAmt * 0.82;
      for (const a of ailerons) a.pivot.rotation.x = a.sx * rollCmd * 0.42;
      for (const e of elevators) e.rotation.x = pitchCmd * 0.45;
      rudderPivot.rotation.y = yawCmd * 0.48;

      // Ground Tail-Dragger vs Airborne Flight Attitude
      flightAmt += ((flightMode ? 1 : 0) - flightAmt) * Math.min(1, dt * 2.2);
      const groundY = 2.03 + (1 - gSmooth) * 0.25;
      const groundPitch = -0.22 * gSmooth;
      const flyY = 2.95 + Math.sin(elapsed * 1.05) * 0.24;
      const flyRoll = Math.sin(elapsed * 0.7) * 0.28 + rollCmd * 0.25;
      const flyPitch = Math.cos(elapsed * 0.85) * 0.06 - pitchCmd * 0.14;

      airframe.position.y = THREE.MathUtils.lerp(groundY, flyY, flightAmt);
      airframe.rotation.x = THREE.MathUtils.lerp(groundPitch, flyPitch, flightAmt);
      airframe.rotation.z = THREE.MathUtils.lerp(0, flyRoll, flightAmt);

      if (fireTimer > 0 && fSmooth < 0.15) {
        fireTimer -= dt;
        tracerAcc += dt;
        for (const fl of gunFlashes) {
          fl.visible = Math.random() > 0.25;
          fl.rotation.z = Math.random() * Math.PI;
        }
        if (tracerAcc >= 0.07) {
          tracerAcc = 0;
          airframe.updateMatrixWorld(true);
          for (const gm of gunMuzzles) {
            gm.node.getWorldPosition(_wPos);
            airframe.worldToLocal(_wPos);
            tracers.spawn(_wPos.x, _wPos.y, _wPos.z);
          }
        }
      } else {
        for (const fl of gunFlashes) fl.visible = false;
      }
      tracers.update(dt);
    },
  };
}

// =========================================================================================================================================
// 03 — MITCHELL-B25 (TWIN-ENGINE H-TAIL MEDIUM BOMBER WITH BOMB BAY + DROPPING BOMBS + DORSAL TURRET!)
// =========================================================================================================================================
export function createMitchellBomber(mats) {
  const root = new THREE.Group();
  root.name = "Aircraft_MitchellB25";

  const airframe = new THREE.Group();
  root.add(airframe);

  // ── 1. Twin-Deck Medium Bomber Fuselage (12.8m showcase length, Olive Drab + Glazed Bombardier Nose!) ──
  const fuseStations = [
    { z: 4.55, rx: 0.42, ryTop: 0.42, ryBot: 0.42, yc: 0.04, sq: 2.2 },
    { z: 3.4, rx: 0.68, ryTop: 0.68, ryBot: 0.68, yc: 0.06, sq: 2.35 },
    { z: 1.9, rx: 0.78, ryTop: 0.92, ryBot: 0.8, yc: 0.08, sq: 2.45 },
    { z: 0.0, rx: 0.8, ryTop: 0.92, ryBot: 0.82, yc: 0.08, sq: 2.45 },
    { z: -1.9, rx: 0.72, ryTop: 0.8, ryBot: 0.72, yc: 0.14, sq: 2.35 },
    { z: -3.9, rx: 0.56, ryTop: 0.64, ryBot: 0.56, yc: 0.24, sq: 2.2 },
    { z: -5.8, rx: 0.36, ryTop: 0.44, ryBot: 0.38, yc: 0.34, sq: 2.1 },
    { z: -6.95, rx: 0.22, ryTop: 0.28, ryBot: 0.24, yc: 0.4, sq: 2.0 },
  ];
  airframe.add(new THREE.Mesh(buildLoftedFuselage(fuseStations, 28), mats.oliveDrab));

  // Glazed Bombardier Nose Greenhouse + Interior Norden Bombsight + Nose .50-Cal Gun!
  const noseGlass = new THREE.Mesh(new THREE.SphereGeometry(0.64, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52), mats.canopyGlass);
  noseGlass.rotation.x = Math.PI * 0.5;
  noseGlass.position.set(0, 0.04, 4.42);
  noseGlass.scale.set(0.74, 0.74, 1.55);
  airframe.add(noseGlass);

  const bombsight = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, 0.22), mats.gunMetal);
  bombsight.position.set(0, -0.04, 4.82);
  airframe.add(bombsight);

  const noseGun = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 0.88, 8), mats.gunMetal);
  noseGun.rotation.x = Math.PI * 0.5;
  noseGun.position.set(0, 0.04, 5.45);
  airframe.add(noseGun);

  // Stepped Twin-Seat Bomber Cockpit Greenhouse
  const cockpit = buildCockpitInterior(mats, 1.15);
  cockpit.position.set(0, 0.68, 2.35);
  airframe.add(cockpit);

  const cockGlass = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.46, 1.38), mats.canopyGlass);
  cockGlass.position.set(0, 1.05, 2.38);
  airframe.add(cockGlass);
  const cockRoof = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.06, 1.15), mats.oliveDrab);
  cockRoof.position.set(0, 1.29, 2.22);
  airframe.add(cockRoof);

  // Rotating 360° Dorsal Twin-.50-Cal Gun Turret!
  const turretYaw = new THREE.Group();
  turretYaw.position.set(0, 0.92, -1.65);
  airframe.add(turretYaw);

  const turretRing = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.14, 20), mats.engineSteel);
  turretYaw.add(turretRing);
  const turretDome = new THREE.Mesh(new THREE.SphereGeometry(0.44, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.54), mats.canopyGlass);
  turretDome.position.y = 0.06;
  turretYaw.add(turretDome);

  const turretPitch = new THREE.Group();
  turretPitch.position.set(0, 0.24, 0.14);
  turretYaw.add(turretPitch);
  const turretFlashes = [];
  for (const sx of [-0.14, 0.14]) {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.98, 8), mats.gunMetal);
    b.rotation.x = Math.PI * 0.5;
    b.position.set(sx, 0, 0.55);
    turretPitch.add(b);
    const fl = createGunFlash(mats.muzzleFlashMat, 0.8);
    fl.position.set(sx, 0, 1.06);
    turretPitch.add(fl);
    turretFlashes.push(fl);
  }

  // Side Fuselage US Star & Bars
  for (const sx of [-1, 1]) {
    const st = createSideRoundel(mats.usStar, 0.52, sx);
    st.position.set(sx * 0.66, 0.22, -3.1);
    airframe.add(st);
  }

  // ── 2. Ventral Clamshell Bomb Bay + Internal Rack of 4× Dropping 500lb GP Bombs! ──
  const bayInterior = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.52, 2.25), mats.zincChromate);
  bayInterior.position.set(0, -0.48, 0.28);
  airframe.add(bayInterior);

  const bombDoors = [];
  for (const sx of [-1, 1]) {
    const dPivot = new THREE.Group();
    dPivot.position.set(sx * 0.62, -0.74, 0.28);
    airframe.add(dPivot);
    const dMesh = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.05, 2.28), mats.bareAluminum);
    dMesh.position.set(-sx * 0.31, 0, 0);
    dPivot.add(dMesh);
    bombDoors.push({ pivot: dPivot, sx });
  }

  const bombs = [];
  const bombCoords = [
    [-0.24, -0.42, 0.68],
    [0.24, -0.42, 0.68],
    [-0.24, -0.42, -0.22],
    [0.24, -0.42, -0.22],
  ];
  for (const [bx, by, bz] of bombCoords) {
    const bg = new THREE.Group();
    bg.position.set(bx, by, bz);
    airframe.add(bg);

    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.085, 0.72, 12), mats.bombOlive);
    body.rotation.x = Math.PI * 0.5;
    bg.add(body);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), mats.bombYellowBand);
    nose.position.z = 0.34;
    nose.scale.set(1, 1, 1.35);
    bg.add(nose);
    const fins = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.22), mats.bombOlive);
    fins.position.z = -0.42;
    bg.add(fins);

    bombs.push({ group: bg, home: new THREE.Vector3(bx, by, bz), state: "stowed", vy: 0, dropDelay: 0 });
  }

  // ── 3. High-Aspect Mid-Mount Tapered Wings + Twin Radial Engine Nacelles + Dual 3-Blade Props! ──
  const props = [];
  const radials = [];
  const ailerons = [];
  const flaps = [];
  const mainGears = [];

  for (const sx of [-1, 1]) {
    const wingSecs = [
      { x: sx * 0.72, y: 0.22, zLE: 1.65, chord: 2.85, thickness: 0.15, camber: 0.025 },
      { x: sx * 2.55, y: 0.34, zLE: 1.56, chord: 2.62, thickness: 0.14, camber: 0.024 },
      { x: sx * 5.2, y: 0.42, zLE: 1.32, chord: 2.02, thickness: 0.12, camber: 0.02 },
      { x: sx * 7.65, y: 0.48, zLE: 1.04, chord: 1.24, thickness: 0.1, camber: 0.016 },
      { x: sx * 8.05, y: 0.49, zLE: 0.82, chord: 0.62, thickness: 0.085, camber: 0.01 },
    ];
    airframe.add(new THREE.Mesh(buildAirfoilSurface(wingSecs, 22, true), mats.oliveDrab));

    // Port Upper Wing US Star & Bars
    if (sx < 0) {
      const wStar = createWingRoundel(mats.usStar, 0.92, 0.02);
      wStar.position.set(sx * 5.4, 0.62, 0.35);
      airframe.add(wStar);
    }

    // Wingtip Navigation Light
    const nav = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), sx < 0 ? mats.navRed : mats.navGreen);
    nav.position.set(sx * 8.06, 0.5, 0.52);
    airframe.add(nav);

    // Sculpted Twin Engine Nacelle at x = ±2.55m!
    const nacStations = [
      { z: 3.18, rx: 0.48, ryTop: 0.48, ryBot: 0.48, yc: 0, sq: 2.0 },
      { z: 2.95, rx: 0.58, ryTop: 0.58, ryBot: 0.58, yc: 0, sq: 2.0 },
      { z: 1.45, rx: 0.56, ryTop: 0.58, ryBot: 0.58, yc: 0, sq: 2.0 },
      { z: -0.35, rx: 0.46, ryTop: 0.44, ryBot: 0.48, yc: 0.04, sq: 2.0 },
      { z: -1.45, rx: 0.16, ryTop: 0.18, ryBot: 0.18, yc: 0.08, sq: 2.0 },
    ];
    const nac = new THREE.Mesh(buildLoftedFuselage(nacStations, 22), mats.oliveDrab);
    nac.position.set(sx * 2.55, 0.18, 0);
    airframe.add(nac);

    // Radial Engine + Cowl Flaps inside each nacelle
    const rad = buildRadialEngineCore(mats, { radius: 0.52, cylCount: 9, cowlMat: mats.oliveDrab });
    rad.group.position.set(sx * 2.55, 0.18, 2.95);
    airframe.add(rad.group);
    radials.push(rad);

    // Synchronized 3-Blade Propeller per engine!
    const pr = buildTwistedPropeller(mats, {
      bladeCount: 3,
      radius: 1.62,
      spinnerLen: 0.42,
      spinnerR: 0.22,
      spinnerMat: mats.bareAluminum,
      bladeWidth: 0.18,
    });
    pr.group.position.set(sx * 2.55, 0.18, 3.24);
    airframe.add(pr.group);
    props.push(pr);

    // Outboard Aileron & Inboard Split Flap
    const ailPivot = new THREE.Group();
    ailPivot.position.set(sx * 6.25, 0.44, -0.45);
    airframe.add(ailPivot);
    const ailMesh = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.06, 0.38), mats.oliveDrab);
    ailMesh.position.z = -0.19;
    ailPivot.add(ailMesh);
    ailerons.push({ pivot: ailPivot, sx });

    const flapPivot = new THREE.Group();
    flapPivot.position.set(sx * 3.85, 0.36, -0.82);
    airframe.add(flapPivot);
    const flapMesh = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.055, 0.48), mats.bareAluminum);
    flapMesh.position.z = -0.24;
    flapPivot.add(flapMesh);
    flaps.push(flapPivot);

    // Retractable Main Landing Gear under each Engine Nacelle!
    const leg = buildLandingGearLeg(mats, { len: 1.65, wheelR: 0.42, wheelW: 0.22, sideSign: sx });
    leg.pivot.position.set(sx * 2.55, -0.18, 0.72);
    airframe.add(leg.pivot);
    mainGears.push(leg.pivot);
  }

  // Steerable Retractable Nose Landing Gear (Tricycle Stance!)
  const noseLeg = buildLandingGearLeg(mats, { len: 1.48, wheelR: 0.32, wheelW: 0.18, sideSign: 0 });
  noseLeg.pivot.position.set(0, -0.35, 3.25);
  airframe.add(noseLeg.pivot);

  // ── 4. Iconic H-TAIL Twin Vertical Stabilizers & Twin Rudders! ──
  const elevators = [];
  const rudders = [];
  for (const sx of [-1, 1]) {
    const hSecs = [
      { x: sx * 0.22, y: 0.42, zLE: -5.45, chord: 1.38, thickness: 0.1, camber: 0 },
      { x: sx * 1.45, y: 0.42, zLE: -5.52, chord: 1.3, thickness: 0.095, camber: 0 },
      { x: sx * 2.58, y: 0.42, zLE: -5.62, chord: 1.22, thickness: 0.09, camber: 0 },
    ];
    airframe.add(new THREE.Mesh(buildAirfoilSurface(hSecs, 16, true), mats.oliveDrab));

    const elPivot = new THREE.Group();
    elPivot.position.set(sx * 1.35, 0.42, -6.58);
    airframe.add(elPivot);
    const elMesh = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.06, 0.42), mats.oliveDrab);
    elMesh.position.z = -0.21;
    elPivot.add(elMesh);
    elevators.push(elPivot);

    // Twin End-Plate Oval Vertical Fins at x = ±2.58m!
    const finSecs = [
      { y: -0.58, zLE: -5.55, chord: 1.18, thickness: 0.09 },
      { y: 0.42, zLE: -5.32, chord: 1.56, thickness: 0.1 },
      { y: 1.65, zLE: -5.55, chord: 1.18, thickness: 0.09 },
    ];
    const fin = new THREE.Mesh(buildVerticalFin(finSecs, 16), mats.oliveDrab);
    fin.position.x = sx * 2.58;
    airframe.add(fin);

    const rudPivot = new THREE.Group();
    rudPivot.position.set(sx * 2.58, 0.54, -6.68);
    airframe.add(rudPivot);
    const rudMesh = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.02, 0.46), mats.oliveDrab);
    rudMesh.position.z = -0.23;
    rudPivot.add(rudMesh);
    rudders.push(rudPivot);
  }

  let bayOpen = false;
  let bayAmt = 0;
  let gearAmt = 1;
  let flapAmt = 0;
  let flightAmt = 0;
  let fireTimer = 0;
  let elapsed = 0;

  return {
    id: "ww2-mitchell",
    name: "MITCHELL B-25 — Twin-Tail Medium Bomber",
    subtitle: "Twin Radial Props • Iconic H-Tail • Rotating Dorsal Turret • Clamshell Bomb Bay + Dropping 500lb Bombs",
    specs: [
      ["Powerplants", "2× Wing-Mounted Radials + 3-Blade Props"],
      ["Empennage", "Twin H-Tail Stabilizers & Twin Rudders"],
      ["Ordnance Bay", "Clamshell Doors + 4× Dropping 500lb Bombs"],
      ["Defensive", "360° Rotating Dorsal Twin-.50 Turret"],
    ],
    specialLabel: "Open Bomb Bay Doors",
    fireLabel: "DROP BOMBS & FIRE TURRET (SPACE)",
    root,
    toggleSpecial() {
      bayOpen = !bayOpen;
      return bayOpen ? "BOMB BAY OPEN" : "BOMB BAY CLOSED";
    },
    triggerFire() {
      bayOpen = true;
      fireTimer = 0.65;
      // Release all stowed bombs sequentially! (If already dropped, reload & drop again!)
      const anyStowed = bombs.some((b) => b.state === "stowed");
      if (!anyStowed) {
        bombs.forEach((b) => {
          b.state = "stowed";
          b.group.visible = true;
          b.group.position.copy(b.home);
          b.group.rotation.set(0, 0, 0);
          b.vy = 0;
        });
      }
      bombs.forEach((b, idx) => {
        b.state = "queued";
        b.dropDelay = 0.25 + idx * 0.18;
        b.vy = 0;
      });
    },
    update(dt, { throttle, gearDown, flapsDown, flightMode, pitchCmd, rollCmd, yawCmd }) {
      elapsed += dt;
      for (const p of props) p.update(dt, throttle);
      for (const r of radials) r.setCowlFlaps(Math.min(1, 0.15 + throttle * 0.85));

      // Continuous Dorsal Turret Patrol Sweep!
      turretYaw.rotation.y = Math.sin(elapsed * 0.72) * 1.45;
      turretPitch.rotation.x = -0.18 - Math.abs(Math.cos(elapsed * 0.9)) * 0.22;

      // Clamshell Bomb Bay Doors
      bayAmt += ((bayOpen ? 1 : 0) - bayAmt) * Math.min(1, dt * 3.6);
      for (const d of bombDoors) {
        d.pivot.rotation.z = -d.sx * bayAmt * 1.42;
      }

      // Bomb Dropping Ballistic Physics!
      for (const b of bombs) {
        if (b.state === "queued") {
          b.dropDelay -= dt;
          if (b.dropDelay <= 0 && bayAmt > 0.55) {
            b.state = "falling";
          }
        } else if (b.state === "falling") {
          b.vy -= 9.8 * dt;
          b.group.position.y += b.vy * dt;
          b.group.position.z -= 1.8 * dt;
          b.group.rotation.x = Math.min(0.65, b.group.rotation.x + dt * 0.85);
          if (b.group.position.y < -4.2) {
            b.state = "dropped";
            b.group.visible = false;
          }
        }
      }

      // Retractable Tricycle Gear (folds straight back into nacelles & nose well!)
      const targetGear = flightMode ? 0 : gearDown ? 1 : 0;
      gearAmt += (targetGear - gearAmt) * Math.min(1, dt * 2.5);
      const gSmooth = gearAmt * gearAmt * (3 - 2 * gearAmt);
      for (const mg of mainGears) mg.rotation.x = -(1 - gSmooth) * 1.54;
      noseLeg.pivot.rotation.x = -(1 - gSmooth) * 1.55;

      // Flight Controls (Ailerons, Elevators, Twin H-Tail Rudders, Flaps)
      flapAmt += ((flapsDown ? 1 : 0) - flapAmt) * Math.min(1, dt * 3.5);
      for (const f of flaps) f.rotation.x = flapAmt * 0.78;
      for (const a of ailerons) a.pivot.rotation.x = a.sx * rollCmd * 0.42;
      for (const e of elevators) e.rotation.x = pitchCmd * 0.45;
      for (const r of rudders) r.rotation.y = yawCmd * 0.48;

      // Level Tricycle Ground Stance (Y = 0) vs Airborne Cruise Banking!
      flightAmt += ((flightMode ? 1 : 0) - flightAmt) * Math.min(1, dt * 2.0);
      const groundY = 2.25 + (1 - gSmooth) * 0.25;
      const flyY = 3.45 + Math.sin(elapsed * 0.85) * 0.2;
      const flyRoll = Math.sin(elapsed * 0.55) * 0.16 + rollCmd * 0.2;
      const flyPitch = Math.cos(elapsed * 0.7) * 0.04 - pitchCmd * 0.1;

      airframe.position.y = THREE.MathUtils.lerp(groundY, flyY, flightAmt);
      airframe.rotation.x = THREE.MathUtils.lerp(0, flyPitch, flightAmt);
      airframe.rotation.z = THREE.MathUtils.lerp(0, flyRoll, flightAmt);

      if (fireTimer > 0) {
        fireTimer -= dt;
        for (const fl of turretFlashes) {
          fl.visible = Math.random() > 0.25;
          fl.rotation.z = Math.random() * Math.PI;
        }
      } else {
        for (const fl of turretFlashes) fl.visible = false;
      }
    },
  };
}
