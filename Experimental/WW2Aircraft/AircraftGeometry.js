import * as THREE from "three";

/*==========================================================================================================================================
  PARAMETRIC WW2 AEROSPACE GEOMETRY ENGINE
  Smooth lofted multi-station fuselages, true cambered NACA 2412 airfoil wings (elliptical, tapered, inverted gull-wing!),
  twisted airfoil propeller blades with dynamic blur disc, and sculpted twin-row radial piston engines with animated cowl flaps.
==========================================================================================================================================*/

/**
 * Smooth multi-station lofted fuselage mesh along Z (+Z = nose, -Z = tail).
 * Each station: { z, rx, ryTop, ryBot, yc = 0, sq = 2.0 }
 */
export function buildLoftedFuselage(stations, radialSegs = 28) {
  const positions = [];
  const uvs = [];
  const indices = [];

  const nStations = stations.length;
  for (let s = 0; s < nStations; s++) {
    const st = stations[s];
    const yc = st.yc ?? 0;
    const sq = st.sq ?? 2.0; // 2 = pure ellipse, >2 = subtly squared fuselage deck
    const vCoord = s / Math.max(1, nStations - 1);

    for (let r = 0; r <= radialSegs; r++) {
      const u = r / radialSegs;
      const theta = u * Math.PI * 2;
      const c = Math.cos(theta);
      const sn = Math.sin(theta);
      const signC = Math.sign(c);
      const signS = Math.sign(sn);
      const rx = Math.max(0.004, st.rx);
      const ry = Math.max(0.004, sn >= 0 ? st.ryTop : st.ryBot);

      const x = signC * Math.pow(Math.abs(c), 2 / sq) * rx;
      const y = yc + signS * Math.pow(Math.abs(sn), 2 / sq) * ry;
      positions.push(x, y, st.z);
      uvs.push(u * 2, vCoord * 4);
    }
  }

  const stride = radialSegs + 1;
  for (let s = 0; s < nStations - 1; s++) {
    for (let r = 0; r < radialSegs; r++) {
      const a = s * stride + r;
      const b = a + 1;
      const c = (s + 1) * stride + r;
      const d = c + 1;
      // Winding ensures outward normals along +Z -> -Z station order
      if (stations[nStations - 1].z < stations[0].z) {
        indices.push(a, c, b, b, c, d);
      } else {
        indices.push(a, b, c, b, d, c);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sample a cambered NACA-style airfoil profile around parameter t in [0..1] (closed loop TE -> upper -> LE -> lower -> TE).
 * Returns { uZ (from +0.5 LE to -0.5 TE), uY (thickness/camber) }.
 */
function sampleAirfoilLoop(segCount = 24, thickness = 0.13, camber = 0.025) {
  const pts = [];
  for (let i = 0; i <= segCount; i++) {
    const phi = (i / segCount) * Math.PI * 2; // 0 = TE, PI = LE, 2PI = TE
    // Cosine clustering concentrates vertices cleanly at leading & trailing edges
    const xc = 0.5 * (1 + Math.cos(phi)); // 1 at TE -> 0 at LE -> 1 at TE
    const yt =
      5 *
      thickness *
      (0.2969 * Math.sqrt(Math.max(0, xc)) - 0.126 * xc - 0.3516 * xc * xc + 0.2843 * xc * xc * xc - 0.1015 * Math.pow(xc, 4));
    const yc = camber * 4 * xc * (1 - xc);
    const upper = phi <= Math.PI;
    const y = yc + (upper ? yt : -yt);
    // Leading edge at +Z, trailing edge at -Z, aerodynamic center near 0.28c
    const z = 0.32 - xc;
    pts.push({ z, y });
  }
  return pts;
}

/**
 * Build a true 3D lofted airfoil wing or tail surface from spanwise sections.
 * Each section: { x, y, zLE, chord, thickness = 0.13, camber = 0.025, twist = 0 }
 * Works for either right wing (+X increasing) or left wing (-X decreasing) — automatic outward normal winding!
 */
export function buildAirfoilSurface(sections, profileSegs = 22, capEnds = true) {
  const positions = [];
  const uvs = [];
  const indices = [];

  const nSec = sections.length;
  const xDir = sections[nSec - 1].x >= sections[0].x ? 1 : -1;

  for (let s = 0; s < nSec; s++) {
    const sec = sections[s];
    const loop = sampleAirfoilLoop(profileSegs, sec.thickness ?? 0.13, sec.camber ?? 0.024);
    const tw = sec.twist ?? 0;
    const cosT = Math.cos(tw);
    const sinT = Math.sin(tw);
    const spanU = s / Math.max(1, nSec - 1);

    for (let p = 0; p < loop.length; p++) {
      // Shift loop so LE is at zLE and TE is at zLE - chord
      const localZ = (loop[p].z - 0.32) * sec.chord; // 0 at LE, -chord at TE
      const localY = loop[p].y * sec.chord;
      const rz = localZ * cosT - localY * sinT;
      const ry = localZ * sinT + localY * cosT;
      positions.push(sec.x, sec.y + ry, sec.zLE + rz);
      uvs.push(spanU * 2.4, (p / profileSegs) * 2.0);
    }
  }

  const stride = profileSegs + 1;
  for (let s = 0; s < nSec - 1; s++) {
    for (let p = 0; p < profileSegs; p++) {
      const a = s * stride + p;
      const b = a + 1;
      const c = (s + 1) * stride + p;
      const d = c + 1;
      if (xDir > 0) {
        indices.push(a, c, b, b, c, d);
      } else {
        indices.push(a, b, c, b, d, c);
      }
    }
  }

  // Cap tip & root cleanly so no open foil edges exist
  if (capEnds) {
    for (const endIdx of [0, nSec - 1]) {
      const sec = sections[endIdx];
      const base = endIdx * stride;
      const centerIdx = positions.length / 3;
      positions.push(sec.x, sec.y, sec.zLE - sec.chord * 0.45);
      uvs.push(0.5, 0.5);
      const flip = (endIdx === 0) !== (xDir > 0);
      for (let p = 0; p < profileSegs; p++) {
        if (flip) indices.push(centerIdx, base + p, base + p + 1);
        else indices.push(centerIdx, base + p + 1, base + p);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Build a vertical tail fin (symmetric NACA 0010 airfoil extruded vertically along +Y).
 * Each section: { y, zLE, chord, thickness = 0.1 }
 */
export function buildVerticalFin(sections, profileSegs = 20) {
  const mapped = sections.map((s) => ({
    x: s.y,
    y: 0,
    zLE: s.zLE,
    chord: s.chord,
    thickness: s.thickness ?? 0.1,
    camber: 0,
  }));
  const geo = buildAirfoilSurface(mapped, profileSegs, true);
  // Rotate +X -> +Y cleanly
  geo.rotateZ(Math.PI * 0.5);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Build a sculpted WW2 Propeller Assembly:
 * - Aerodynamic spinner cone
 * - `bladeCount` twisted paddle/pointed airfoil blades with yellow warning tips
 * - Speed-reactive translucent spinning propeller-blur disc (scales smoothly with throttle!)
 */
export function buildTwistedPropeller(mats, opts = {}) {
  const bladeCount = opts.bladeCount ?? 3;
  const radius = opts.radius ?? 1.55;
  const spinnerLen = opts.spinnerLen ?? 0.65;
  const spinnerR = opts.spinnerR ?? 0.34;
  const spinnerMat = opts.spinnerMat || mats.spinnerRed;
  const bladeWidth = opts.bladeWidth ?? 0.19;

  const group = new THREE.Group();
  group.name = "PropellerAssembly";

  // Aerodynamic paraboloid spinner cone
  const spinPts = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const r = spinnerR * Math.pow(1 - t, 0.56);
    spinPts.push(new THREE.Vector2(Math.max(0.003, r), t * spinnerLen));
  }
  const spinnerGeo = new THREE.LatheGeometry(spinPts, 24);
  spinnerGeo.rotateX(Math.PI * 0.5); // Tip points +Z
  const spinner = new THREE.Mesh(spinnerGeo, spinnerMat);
  group.add(spinner);

  // Solid blades group (fades gently when prop hits full combat RPM!)
  const bladesGroup = new THREE.Group();
  group.add(bladesGroup);

  const bladeSecs = [
    { x: spinnerR * 0.65, y: 0, zLE: 0.04, chord: bladeWidth * 0.45, thickness: 0.34, camber: 0.01, twist: 0.72 },
    { x: radius * 0.38, y: 0, zLE: bladeWidth * 0.46, chord: bladeWidth * 0.96, thickness: 0.14, camber: 0.03, twist: 0.54 },
    { x: radius * 0.72, y: 0, zLE: bladeWidth * 0.48, chord: bladeWidth * 1.0, thickness: 0.09, camber: 0.025, twist: 0.34 },
    { x: radius * 0.94, y: 0, zLE: bladeWidth * 0.34, chord: bladeWidth * 0.68, thickness: 0.07, camber: 0.02, twist: 0.22 },
    { x: radius, y: 0, zLE: bladeWidth * 0.14, chord: bladeWidth * 0.26, thickness: 0.06, camber: 0.01, twist: 0.18 },
  ];
  const bladeGeo = buildAirfoilSurface(bladeSecs, 14, true);
  bladeGeo.rotateX(Math.PI * 0.5);

  const tipGeo = new THREE.BoxGeometry(radius * 0.11, bladeWidth * 0.62, 0.026);

  for (let i = 0; i < bladeCount; i++) {
    const holder = new THREE.Group();
    holder.rotation.z = (i / bladeCount) * Math.PI * 2;
    const b = new THREE.Mesh(bladeGeo, mats.propBlack);
    b.position.z = spinnerLen * 0.22;
    holder.add(b);

    const tip = new THREE.Mesh(tipGeo, mats.propYellowTip);
    tip.position.set(radius * 0.91, 0, spinnerLen * 0.22);
    tip.rotation.x = 0.22;
    holder.add(tip);
    bladesGroup.add(holder);
  }

  // Dedicated per-propeller blur disc material instance so different aircraft/throttles don't cross-talk
  const blurMat = mats.propBlurMat.clone();
  const blurDisc = new THREE.Mesh(new THREE.CircleGeometry(radius * 1.01, 40), blurMat);
  blurDisc.position.z = spinnerLen * 0.22;
  group.add(blurDisc);

  return {
    group,
    bladesGroup,
    blurDisc,
    blurMat,
    update(dt, rpmNorm) {
      // rpmNorm in [0..1] -> smooth spin speed + realistic motion-blur transition
      const omega = 2.5 + rpmNorm * 46;
      group.rotation.z += omega * dt;
      const blurAlpha = Math.max(0, Math.min(0.88, (rpmNorm - 0.22) * 1.15));
      blurMat.opacity = blurAlpha;
      bladesGroup.visible = rpmNorm < 0.72;
    },
  };
}

/**
 * Build a detailed exposed WW2 Radial Piston Engine (crankcase, 9/14/18 finned cylinders, pushrods, & animated cowl flaps).
 */
export function buildRadialEngineCore(mats, opts = {}) {
  const radius = opts.radius ?? 0.62;
  const cylCount = opts.cylCount ?? 9;
  const cowlMat = opts.cowlMat || mats.navyBlue;

  const group = new THREE.Group();
  group.name = "RadialEngineCore";

  // Reduction gear nose crankcase
  const caseMesh = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.34, radius * 0.42, 0.42, 18), mats.engineSteel);
  caseMesh.rotation.x = Math.PI * 0.5;
  caseMesh.position.z = 0.14;
  group.add(caseMesh);

  // Ignition harness ring
  const harness = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.42, 0.022, 8, 20), mats.exhaustBronze);
  harness.position.z = 0.16;
  group.add(harness);

  // Star of air-cooled finned cylinders + valve pushrods
  const cylGeo = new THREE.CylinderGeometry(radius * 0.135, radius * 0.125, radius * 0.52, 10);
  const headGeo = new THREE.BoxGeometry(radius * 0.24, radius * 0.14, radius * 0.22);
  const rodGeo = new THREE.CylinderGeometry(0.012, 0.012, radius * 0.5, 6);

  for (let i = 0; i < cylCount; i++) {
    const a = (i / cylCount) * Math.PI * 2;
    const holder = new THREE.Group();
    holder.rotation.z = a;
    const cyl = new THREE.Mesh(cylGeo, mats.engineSteel);
    cyl.position.set(0, radius * 0.58, 0.0);
    holder.add(cyl);

    const head = new THREE.Mesh(headGeo, mats.bareAluminum);
    head.position.set(0, radius * 0.86, 0.0);
    holder.add(head);

    for (const sx of [-0.04, 0.04]) {
      const rod = new THREE.Mesh(rodGeo, mats.oleoChrome);
      rod.position.set(sx, radius * 0.56, 0.11);
      holder.add(rod);
    }
    group.add(holder);
  }

  // Animated Radial Cooling Cowl Flaps ring around the rear of the cowling!
  const cowlFlaps = [];
  const flapCount = 12;
  const flapGeo = new THREE.BoxGeometry((2 * Math.PI * radius) / flapCount * 0.84, 0.028, 0.22);
  flapGeo.translate(0, 0, -0.11); // Pivot at front hinge
  for (let i = 0; i < flapCount; i++) {
    const a = (i / flapCount) * Math.PI * 2;
    const pivot = new THREE.Group();
    pivot.position.set(Math.cos(a) * (radius * 1.03), Math.sin(a) * (radius * 1.03), -0.45);
    pivot.rotation.z = a - Math.PI * 0.5;
    const flap = new THREE.Mesh(flapGeo, cowlMat);
    pivot.add(flap);
    group.add(pivot);
    cowlFlaps.push(flap);
  }

  return {
    group,
    setCowlFlaps(open01) {
      const ang = open01 * 0.34;
      for (const f of cowlFlaps) f.rotation.x = -ang;
    },
  };
}

/**
 * Build a shared detailed WW2 Cockpit Tub (seat, armor headrest, control stick, instrument coaming, gunsight — NO people!).
 */
export function buildCockpitInterior(mats, scale = 1.0) {
  const g = new THREE.Group();
  g.scale.setScalar(scale);

  // Tub floor & side consoles
  const floor = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.06, 1.15), mats.zincChromate);
  floor.position.set(0, -0.25, 0);
  g.add(floor);

  for (const sx of [-1, 1]) {
    const consoleM = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.26, 0.95), mats.zincChromate);
    consoleM.position.set(sx * 0.31, -0.1, 0.02);
    g.add(consoleM);
  }

  // Armored bucket seat & headrest
  const seatPan = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.06, 0.42), mats.zincChromate);
  seatPan.position.set(0, -0.14, -0.18);
  g.add(seatPan);
  const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 0.05), mats.zincChromate);
  seatBack.position.set(0, 0.14, -0.37);
  seatBack.rotation.x = -0.18;
  g.add(seatBack);
  const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.07), mats.leatherBrown);
  headrest.position.set(0, 0.44, -0.42);
  g.add(headrest);

  // Control column / spade-grip stick
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.44, 8), mats.gunMetal);
  stick.position.set(0, -0.02, 0.16);
  stick.rotation.x = 0.15;
  g.add(stick);

  // Instrument panel & reflector gunsight
  const dash = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.34, 0.08), mats.gunMetal);
  dash.position.set(0, 0.12, 0.48);
  g.add(dash);
  const sightGlass = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.015), mats.canopyGlass);
  sightGlass.position.set(0, 0.36, 0.48);
  sightGlass.rotation.x = -0.55;
  g.add(sightGlass);

  return g;
}

/**
 * Build an authentic articulated WW2 Retractable Oleo Landing Gear Leg (strut, scissor torque links, axle, wheel, rubber tire).
 */
export function buildLandingGearLeg(mats, opts = {}) {
  const len = opts.len ?? 1.18;
  const wheelR = opts.wheelR ?? 0.32;
  const wheelW = opts.wheelW ?? 0.16;
  const sideSign = opts.sideSign ?? 1;

  const pivot = new THREE.Group();
  pivot.name = "LandingGearPivot";

  // Upper painted hydraulic cylinder
  const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.052, len * 0.62, 12), mats.bareAluminum);
  upper.position.y = -len * 0.31;
  pivot.add(upper);

  // Lower gleaming chrome oleo piston
  const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, len * 0.48, 12), mats.oleoChrome);
  lower.position.y = -len * 0.78;
  pivot.add(lower);

  // Torque scissor links
  const scissor = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.18, 0.14), mats.engineSteel);
  scissor.position.set(0, -len * 0.64, -0.08);
  pivot.add(scissor);

  // Axle & Wheel/Tire
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, wheelW + 0.12, 10), mats.engineSteel);
  axle.rotation.z = Math.PI * 0.5;
  axle.position.set(sideSign * (wheelW * 0.55), -len, 0);
  pivot.add(axle);

  const wheelGrp = new THREE.Group();
  wheelGrp.position.set(sideSign * (wheelW * 0.62), -len, 0);
  pivot.add(wheelGrp);

  const tire = new THREE.Mesh(new THREE.TorusGeometry(wheelR * 0.74, wheelR * 0.27, 12, 24), mats.tireRubber);
  tire.rotation.y = Math.PI * 0.5;
  wheelGrp.add(tire);

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(wheelR * 0.54, wheelR * 0.54, wheelW * 0.85, 16), mats.bareAluminum);
  hub.rotation.z = Math.PI * 0.5;
  wheelGrp.add(hub);

  return { pivot, wheelGrp };
}

export function createGunFlash(mat, scale = 1.0) {
  const g = new THREE.Group();
  g.visible = false;
  const pGeo = new THREE.PlaneGeometry(0.28 * scale, 0.85 * scale);
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Mesh(pGeo, mat);
    m.rotation.x = Math.PI * 0.5;
    m.rotation.y = (i / 3) * Math.PI;
    m.position.z = 0.42 * scale;
    g.add(m);
  }
  return g;
}
