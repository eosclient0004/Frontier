import * as THREE from "three";
import { createPropGlowSprite } from "./PropMaterials.js";

/*==========================================================================================================================================
  SCI-FI PROP STUDIO — 3 AAA ANIMATED SCI-FI AIRLOCKS / BLAST DOORS (CAD-GRADE DETAIL, ZERO OVERLAPS!)
    1. createIris8Airlock     -> IRIS-8 Heavy Radial Bulkhead Airlock (8 interlocking titanium iris blades + toothed ring gear + 4 lock clamps + vent mist)
    2. createAegisV4BlastDoor -> AEGIS-V4 4-Leaf Interlocking Chevron Blast Door (recessed wall pockets + spinning lead-screw + 4 chrome deadbolts)
    3. createTitan9VaultAirlock -> TITAN-9 Deep-Space Pressurized Airlock Chamber (cutaway pressure hull + 6-bolt rotating cam-wheel + hydraulic swing door)
==========================================================================================================================================*/

function extrudeShape(shape, depth, bevel = 0.03) {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -depth * 0.5);
  return geo;
}

function createPolygonShape(pts) {
  const s = new THREE.Shape();
  s.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]);
  s.closePath();
  return s;
}

// Reusable Steam / Depressurization Mist Emitter attached to each Airlock
function createVentMistSystem(parent, emitters) {
  const count = 90;
  const pos = new Float32Array(count * 3);
  const vel = Array.from({ length: count }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  for (let i = 0; i < count; i++) pos[i * 3 + 1] = -999;

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    map: createPropGlowSprite("steam"),
    size: 0.72,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  parent.add(points);

  let cursor = 0;
  function burst(intensity = 1) {
    const arr = geo.attributes.position.array;
    for (const em of emitters) {
      const n = Math.max(2, Math.round(4 * intensity));
      for (let i = 0; i < n; i++) {
        const idx = cursor % count;
        cursor++;
        arr[idx * 3] = em.pos[0] + (Math.random() - 0.5) * 0.12;
        arr[idx * 3 + 1] = em.pos[1] + (Math.random() - 0.5) * 0.12;
        arr[idx * 3 + 2] = em.pos[2] + (Math.random() - 0.5) * 0.12;
        vel[idx] = {
          vx: em.dir[0] * (1.2 + Math.random() * 1.4) + (Math.random() - 0.5) * 0.5,
          vy: em.dir[1] * (1.2 + Math.random() * 1.4) + (Math.random() - 0.5) * 0.4,
          vz: em.dir[2] * (1.2 + Math.random() * 1.4) + (Math.random() - 0.5) * 0.5,
          life: 0.55 + Math.random() * 0.55,
        };
      }
    }
    geo.attributes.position.needsUpdate = true;
  }

  function update(dt) {
    const arr = geo.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const v = vel[i];
      if (v.life > 0) {
        v.life -= dt;
        arr[i * 3] += v.vx * dt;
        arr[i * 3 + 1] += v.vy * dt;
        arr[i * 3 + 2] += v.vz * dt;
        v.vx *= 0.94;
        v.vy = v.vy * 0.95 + 0.3 * dt;
        v.vz *= 0.94;
      } else {
        arr[i * 3 + 1] = -999;
      }
    }
    geo.attributes.position.needsUpdate = true;
  }

  return { burst, update };
}

// Helper: Wall Control Terminal with live glowing status LED bar
function createWallControlPanel(mats, statusMat) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.72, 0.16), mats.darkArmor);
  g.add(body);
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.34, 0.04), mats.chrome);
  bezel.position.set(0, 0.12, 0.08);
  g.add(bezel);
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.28, 0.03), statusMat);
  screen.position.set(0, 0.12, 0.095);
  g.add(screen);
  // 6 tactile keypad buttons
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      const btn = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.04), mats.titanium);
      btn.position.set(-0.1 + c * 0.1, -0.14 - r * 0.09, 0.085);
      g.add(btn);
    }
  }
  return g;
}

// =========================================================================================================================================
// AIRLOCK 01 — IRIS-8 HEAVY RADIAL BULKHEAD AIRLOCK (8-BLADE INTERLOCKING TITANIUM IRIS + TOOTHED RING GEAR + 4 HYDRAULIC CLAMPS!)
// =========================================================================================================================================
export function createIris8Airlock(mats) {
  const root = new THREE.Group();
  root.name = "Airlock_IRIS8";
  const centerY = 2.42; // Center of 3.2m circular pressure hatchway

  const statusMat = new THREE.MeshStandardMaterial({
    color: "#4ade80",
    emissive: "#22c55e",
    emissiveIntensity: 3.8,
  });

  // ── 1. Heavy Steel Grated Threshold Floor Plinth (Y = 0 .. 0.32m) ──
  const floorBase = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.28, 2.5), mats.darkArmor);
  floorBase.position.set(0, 0.14, 0);
  root.add(floorBase);

  const grateDeck = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.06, 2.3), mats.grate);
  grateDeck.position.set(0, 0.29, 0);
  root.add(grateDeck);

  for (const sz of [-1.22, 1.22]) {
    const curb = new THREE.Mesh(new THREE.BoxGeometry(5.55, 0.12, 0.14), mats.hazard);
    curb.position.set(0, 0.26, sz);
    root.add(curb);
  }

  // ── 2. Sculpted Chamfered Octagonal Outer Pressure Bulkhead with Circular Bore (R = 1.62m) ──
  const outerOct = new THREE.Shape();
  const Ro = 2.68;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const x = Math.cos(a) * Ro;
    const y = Math.sin(a) * Ro;
    if (i === 0) outerOct.moveTo(x, y);
    else outerOct.lineTo(x, y);
  }
  outerOct.closePath();

  const boreHole = new THREE.Path();
  boreHole.absarc(0, 0, 1.62, 0, Math.PI * 2, true);
  outerOct.holes.push(boreHole);

  const bulkhead = new THREE.Mesh(extrudeShape(outerOct, 0.86, 0.06), mats.gunmetal);
  bulkhead.position.set(0, centerY, 0);
  root.add(bulkhead);

  // Heavy outer titanium armor rim collar with 24 machined hex flange bolts
  const rimShape = new THREE.Shape();
  rimShape.absarc(0, 0, 2.38, 0, Math.PI * 2, false);
  const rimHole = new THREE.Path();
  rimHole.absarc(0, 0, 1.72, 0, Math.PI * 2, true);
  rimShape.holes.push(rimHole);

  for (const sz of [-0.46, 0.46]) {
    const collar = new THREE.Mesh(extrudeShape(rimShape, 0.14, 0.02), mats.titanium);
    collar.position.set(0, centerY, sz);
    root.add(collar);

    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.1, 6), mats.chrome);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(Math.cos(a) * 2.18, centerY + Math.sin(a) * 2.18, sz + Math.sign(sz) * 0.08);
      root.add(bolt);
    }
  }

  // Dual black vulcanized rubber pressure O-ring gaskets lining the circular bore
  for (const sz of [-0.28, 0.28]) {
    const oRing = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.055, 10, 48), mats.rubber);
    oRing.position.set(0, centerY, sz);
    root.add(oRing);
  }

  // Heavy side structural gusset buttresses anchoring octagonal bulkhead squarely to the floor plinth
  for (const sx of [-1, 1]) {
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.85, 1.4), mats.darkArmor);
    foot.position.set(sx * 2.35, 1.15, 0);
    root.add(foot);

    const yellowBadge = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.42, 1.44), mats.yellowCoat);
    yellowBadge.position.set(sx * 2.35, 0.72, 0);
    root.add(yellowBadge);
  }

  // ── 3. Visible Rotating Brass/Steel Toothed Actuator Ring Gear (Drives all 8 Iris Blades!) ──
  const actuatorRing = new THREE.Group();
  actuatorRing.position.set(0, centerY, 0.34);
  root.add(actuatorRing);

  const ringTorus = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.08, 10, 48), mats.brass);
  actuatorRing.add(ringTorus);

  // 36 machined radial gear teeth around the actuator ring
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.12), mats.brass);
    tooth.position.set(Math.cos(a) * 2.02, Math.sin(a) * 2.02, 0);
    tooth.rotation.z = a;
    actuatorRing.add(tooth);
  }

  // Twin side hydraulic drive pistons visibly linked to the actuator ring perimeter!
  const driveRods = [];
  for (const sx of [-1, 1]) {
    const cylHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.95, 14), mats.yellowSolid);
    cylHousing.position.set(sx * 2.38, centerY + 0.55, 0.34);
    root.add(cylHousing);

    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.85, 12), mats.chrome);
    rod.position.set(sx * 2.38, centerY + 0.05, 0.34);
    root.add(rod);
    driveRods.push({ rod, side: sx, baseY: centerY + 0.05 });
  }

  // ── 4. 8 Sculpted Overlapping Titanium Iris Leaves (Interleaving with Zero Clipping!) ──
  // Each blade pivots at radius R_p = 1.84m around local Z.
  // Closed angle = 0 -> blade tip reaches cleanly to center (0,0) and seals tightly against adjacent blades!
  // Open angle = -1.06 rad (~61°) -> entire blade swings cleanly behind the R = 1.62m bore rim!
  const bladeShape = createPolygonShape([
    [0.0, 0.0], // Pivot origin (at R = 1.84)
    [-0.58, -0.32], // Outer trailing heel
    [-1.88, -0.18], // Center sealing apex
    [-1.62, 0.42], // Leading curved overlap wing
    [-0.45, 0.48], // Upper shoulder
  ]);
  const bladeGeo = extrudeShape(bladeShape, 0.068, 0.012);

  const irisBlades = [];
  const N = 8;
  const R_pivot = 1.84;
  for (let i = 0; i < N; i++) {
    const theta = (i / N) * Math.PI * 2;
    const pivot = new THREE.Group();
    // Stagger alternating blades cleanly in Z by ±0.055m so zero Z-fighting/interpenetration occurs!
    const zOff = (i % 2 === 0 ? 1 : -1) * 0.058;
    pivot.position.set(Math.cos(theta) * R_pivot, centerY + Math.sin(theta) * R_pivot, zOff);
    pivot.rotation.z = theta;
    root.add(pivot);

    const leaf = new THREE.Mesh(bladeGeo, i % 2 === 0 ? mats.titanium : mats.gunmetal);
    pivot.add(leaf);

    // Raised beveled stiffening rib + machined pivot boss on each iris blade
    const rib = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.14, 0.095), mats.darkArmor);
    rib.position.set(-0.92, 0.08, 0);
    rib.rotation.z = -0.12;
    pivot.add(rib);

    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.18, 12), mats.chrome);
    pin.rotation.x = Math.PI * 0.5;
    pivot.add(pin);

    irisBlades.push({ pivot, baseTheta: theta });
  }

  // ── 5. 4 Heavy Radial Hydraulic Dog-Clamps (Retract Outward Before Iris Blades Rotate!) ──
  const lockClamps = [];
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const clampHolder = new THREE.Group();
    clampHolder.position.set(0, centerY, 0.48);
    clampHolder.rotation.z = a;
    root.add(clampHolder);

    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.36, 0.24), mats.darkArmor);
    housing.position.set(2.12, 0, 0);
    clampHolder.add(housing);

    const boltJaw = new THREE.Group();
    boltJaw.position.set(1.68, 0, 0);
    clampHolder.add(boltJaw);

    const pistonRod = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.55, 10), mats.chrome);
    pistonRod.rotation.z = Math.PI * 0.5;
    pistonRod.position.set(0.18, 0, 0);
    boltJaw.add(pistonRod);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.22), mats.yellowSolid);
    boltJaw.add(head);

    lockClamps.push({ boltJaw });
  }

  // ── 6. Overhead Pressurization Status Light Bar + Wall Keypad Terminal + Vent Mist Nozzles ──
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.22, 0.96), mats.darkArmor);
  topBar.position.set(0, centerY + 2.66, 0);
  root.add(topBar);
  const topLed = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.09, 1.0), statusMat);
  topLed.position.set(0, centerY + 2.66, 0);
  root.add(topLed);

  const keypad = createWallControlPanel(mats, statusMat);
  keypad.position.set(2.38, 1.55, 0.72);
  root.add(keypad);

  const ventMist = createVentMistSystem(root, [
    { pos: [-1.45, centerY + 1.15, 0.5], dir: [-0.8, 0.3, 1.0] },
    { pos: [1.45, centerY + 1.15, 0.5], dir: [0.8, 0.3, 1.0] },
  ]);

  // ── Animation State Machine ──
  let mode = "auto"; // "auto" | "open" | "closed" | "emergency" | "manual"
  let openAmt = 0; // 0 = sealed, 1 = fully open
  let manualTarget = 0;
  let lastStage = "sealed";

  function applyKinematics(p, elapsed) {
    // Stage 1 (p = 0 .. 0.25): Retract 4 radial hydraulic dog-clamps!
    const lockU = Math.min(1, p / 0.25);
    const lockSmooth = lockU * lockU * (3 - 2 * lockU);
    for (const c of lockClamps) {
      c.boltJaw.position.x = 1.66 + lockSmooth * 0.36;
    }

    // Stage 2 (p = 0.25 .. 1.0): Rotate toothed brass actuator ring & pivot all 8 iris blades cleanly into annular pocket!
    const irisU = Math.max(0, (p - 0.25) / 0.75);
    const irisSmooth = irisU * irisU * (3 - 2 * irisU);
    actuatorRing.rotation.z = irisSmooth * 0.68;

    for (const dr of driveRods) {
      dr.rod.position.y = dr.baseY + dr.side * irisSmooth * 0.34;
    }
    for (const b of irisBlades) {
      b.pivot.rotation.z = b.baseTheta - irisSmooth * 1.12;
    }

    // Update live pressure status LEDs
    if (mode === "emergency") {
      const blink = Math.sin(elapsed * 12) > 0;
      statusMat.color.setHex(blink ? 0xff4444 : 0x661111);
      statusMat.emissive.setHex(blink ? 0xef4444 : 0x330505);
    } else if (p < 0.03) {
      statusMat.color.setHex(0x4ade80);
      statusMat.emissive.setHex(0x22c55e);
    } else if (p > 0.97) {
      statusMat.color.setHex(0x7dd3fc);
      statusMat.emissive.setHex(0x0ea5e9);
    } else {
      statusMat.color.setHex(0xfde047);
      statusMat.emissive.setHex(0xf59e0b);
    }

    // Fire depressurization mist jets when transitioning through unlock stage!
    const stage = p < 0.05 ? "sealed" : p > 0.95 ? "open" : "moving";
    if (stage === "moving" && lastStage === "sealed") {
      ventMist.burst(1.3);
    }
    lastStage = stage;
  }

  return {
    id: "airlock-iris8",
    category: "Airlock",
    name: "IRIS-8 Radial Bulkhead Airlock",
    subtitle: "8-Blade Interlocking Titanium Iris • Toothed Actuator Ring • 4 Hydraulic Dog-Clamps",
    specs: [
      ["Clear Aperture", "3.24 m Circular Bore"],
      ["Actuation", "36-Tooth Ring Gear + Dual Rams"],
      ["Locking System", "4× Radial Hydraulic Dog-Clamps"],
      ["Seal Class", "Dual Vulcanized Vacuum O-Rings"],
    ],
    actions: [
      { id: "auto", label: "Auto Cycle" },
      { id: "open", label: "Open Iris" },
      { id: "closed", label: "Seal & Lock" },
      { id: "emergency", label: "Emergency Seal" },
    ],
    hasScrub: true,
    setAction(act) {
      mode = act;
      if (act === "emergency") ventMist.burst(1.5);
    },
    setManualProgress(v) {
      mode = "manual";
      manualTarget = Math.max(0, Math.min(1, v));
    },
    getProgress: () => openAmt,
    root,
    update(dt, elapsed) {
      let target = openAmt;
      if (mode === "auto") {
        // Smooth 9-second open/hold/close/hold industrial airlock cycle
        const cyc = (elapsed * 0.14) % 1.0;
        if (cyc < 0.35) target = cyc / 0.35;
        else if (cyc < 0.55) target = 1;
        else if (cyc < 0.85) target = 1 - (cyc - 0.55) / 0.3;
        else target = 0;
        openAmt = target;
      } else if (mode === "open") {
        openAmt = Math.min(1, openAmt + dt * 0.55);
      } else if (mode === "closed") {
        openAmt = Math.max(0, openAmt - dt * 0.55);
      } else if (mode === "emergency") {
        openAmt = Math.max(0, openAmt - dt * 1.65);
      } else if (mode === "manual") {
        openAmt += (manualTarget - openAmt) * Math.min(1, dt * 10);
      }

      applyKinematics(openAmt, elapsed);
      ventMist.update(dt);
    },
  };
}

// =========================================================================================================================================
// AIRLOCK 02 — AEGIS-V4 4-LEAF INTERLOCKING CHEVRON BLAST DOOR (RECESSED POCKETS + SPINNING LEAD-SCREW + 4 CHROME DEADBOLTS!)
// =========================================================================================================================================
export function createAegisV4BlastDoor(mats) {
  const root = new THREE.Group();
  root.name = "Airlock_AEGISV4";

  const statusMat = new THREE.MeshStandardMaterial({
    color: "#4ade80",
    emissive: "#22c55e",
    emissiveIntensity: 3.8,
  });

  // ── 1. Floor Threshold Deck with Recessed Drainage Grating & Flush White LED Threshold Strip ──
  const deck = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.28, 2.5), mats.darkArmor);
  deck.position.set(0, 0.14, 0);
  root.add(deck);

  const grate = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.06, 2.2), mats.grate);
  grate.position.set(0, 0.29, 0);
  root.add(grate);

  const floorLed = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.04, 0.1), mats.glowWhite);
  floorLed.position.set(0, 0.31, 0);
  root.add(floorLed);

  for (const sz of [-1.22, 1.22]) {
    const curb = new THREE.Mesh(new THREE.BoxGeometry(6.75, 0.12, 0.14), mats.hazard);
    curb.position.set(0, 0.26, sz);
    root.add(curb);
  }

  // ── 2. Monumental Chamfered Bulkhead Portal with REAL Recessed Side Pocket Cavities! ──
  // Front & Back armored portal walls at Z = ±0.46 leave a real 0.56m-deep hollow pocket cavity from X = ±1.6 to ±3.25!
  const portalOuter = createPolygonShape([
    [-3.35, 0.28],
    [3.35, 0.28],
    [3.35, 3.65],
    [2.55, 4.55],
    [-2.55, 4.55],
    [-3.35, 3.65],
  ]);
  const doorOpening = new THREE.Path();
  doorOpening.moveTo(-1.58, 0.28);
  doorOpening.lineTo(-1.58, 3.35);
  doorOpening.lineTo(-1.18, 3.72);
  doorOpening.lineTo(1.18, 3.72);
  doorOpening.lineTo(1.58, 3.35);
  doorOpening.lineTo(1.58, 0.28);
  doorOpening.closePath();
  portalOuter.holes.push(doorOpening);

  const faceGeo = extrudeShape(portalOuter, 0.3, 0.04);
  for (const sz of [-0.46, 0.46]) {
    const face = new THREE.Mesh(faceGeo, mats.gunmetal);
    face.position.set(0, 0, sz);
    root.add(face);
  }

  // Outer pocket end-walls & top bulkhead roof enclosing the recessed door pockets cleanly!
  for (const sx of [-1, 1]) {
    const endCap = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.4, 1.22), mats.darkArmor);
    endCap.position.set(sx * 3.32, 1.98, 0);
    root.add(endCap);

    // Side structural armor ribs & yellow warning bumper plates
    const badge = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.44, 0.08), mats.yellowCoat);
    badge.position.set(sx * 2.45, 2.95, 0.64);
    root.add(badge);
  }
  const topCap = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.32, 1.22), mats.darkArmor);
  topCap.position.set(0, 4.46, 0);
  root.add(topCap);

  // ── 3. Overhead Exposed Spinning Lead-Screw Linear Actuator Drive & Central Servo Gearbox ──
  const leadScrew = new THREE.Group();
  leadScrew.position.set(0, 4.18, 0.68);
  root.add(leadScrew);

  const mainShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 5.2, 12), mats.chrome);
  mainShaft.rotation.z = Math.PI * 0.5;
  leadScrew.add(mainShaft);

  // Visible helical-style machined thread rings so rotation is unmistakably visible!
  for (let x = -2.4; x <= 2.4; x += 0.22) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.022, 6, 10), mats.brass);
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.x = x * 2.2;
    ring.position.set(x, 0, 0);
    leadScrew.add(ring);
  }

  // Central planetary gearbox & twin end pillow-block bearings
  const gearbox = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.52, 0.48), mats.darkArmor);
  gearbox.position.set(0, 4.18, 0.66);
  root.add(gearbox);
  const topLed = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.1, 0.52), statusMat);
  topLed.position.set(0, 4.48, 0.66);
  root.add(topLed);

  for (const sx of [-2.55, 2.55]) {
    const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.36, 0.32), mats.titanium);
    pillow.position.set(sx, 4.18, 0.68);
    root.add(pillow);
  }

  // ── 4. 4 Sculpted Interlocking Chevron Armor Leaves (Male/Female V-Seam + 4 Retracting Chrome Deadbolts!) ──
  // Lower-Left Leaf (y = 0.30 .. 2.02, male chevron tooth pointing right at y = 1.15)
  const lowerLeftShape = createPolygonShape([
    [-1.62, 0.3],
    [-0.02, 0.3],
    [0.24, 1.15],
    [-0.02, 2.0],
    [-1.62, 2.0],
  ]);
  const lowerRightShape = createPolygonShape([
    [0.02, 0.3],
    [1.62, 0.3],
    [1.62, 2.0],
    [0.02, 2.0],
    [0.28, 1.15],
  ]);
  const upperLeftShape = createPolygonShape([
    [-1.62, 2.02],
    [-0.02, 2.02],
    [-0.26, 2.86],
    [-0.02, 3.74],
    [-1.22, 3.74],
    [-1.62, 3.35],
  ]);
  const upperRightShape = createPolygonShape([
    [0.02, 2.02],
    [1.62, 2.02],
    [1.62, 3.35],
    [1.22, 3.74],
    [0.02, 3.74],
    [-0.22, 2.86],
  ]);

  const leaves = [];
  const leafSpecs = [
    { name: "LL", shape: lowerLeftShape, side: -1, yBand: 0, boltY: 1.15 },
    { name: "LR", shape: lowerRightShape, side: 1, yBand: 0, boltY: 1.15 },
    { name: "UL", shape: upperLeftShape, side: -1, yBand: 1, boltY: 2.86 },
    { name: "UR", shape: upperRightShape, side: 1, yBand: 1, boltY: 2.86 },
  ];

  const deadbolts = [];
  for (const sp of leafSpecs) {
    const grp = new THREE.Group();
    root.add(grp);

    const slab = new THREE.Mesh(extrudeShape(sp.shape, 0.36, 0.03), mats.titanium);
    grp.add(slab);

    // Front & back recessed armor stiffener ribs + warning stencil plate
    for (const sz of [-0.21, 0.21]) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.24, 0.06), mats.darkArmor);
      rib.position.set(sp.side * 0.85, sp.boltY + (sp.yBand ? 0.38 : -0.38), sz);
      grp.add(rib);

      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.14, 0.05), mats.hazard);
      stripe.position.set(sp.side * 0.85, sp.boltY + (sp.yBand ? -0.45 : 0.45), sz);
      grp.add(stripe);
    }

    // Heavy horizontal chrome cylindrical deadbolt housed on each left leaf (sliding across seam into right leaf!)
    if (sp.side === -1) {
      const boltHousing = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.28, 0.48), mats.darkArmor);
      boltHousing.position.set(-0.56, sp.boltY, 0);
      grp.add(boltHousing);

      const boltPin = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.78, 12), mats.chrome);
      boltPin.rotation.z = Math.PI * 0.5;
      boltPin.position.set(-0.08, sp.boltY, 0);
      grp.add(boltPin);
      deadbolts.push({ boltPin, baseX: -0.08 });
    } else {
      // Mating chrome deadbolt receiver socket on right leaf
      const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.3, 0.48), mats.yellowSolid);
      receiver.position.set(0.56, sp.boltY, 0);
      grp.add(receiver);
    }

    leaves.push({ grp, side: sp.side, yBand: sp.yBand });
  }

  // Sliding lead-screw drive carriages physically coupling the overhead screw shaft to the upper leaves!
  const driveNuts = [];
  for (const sx of [-1, 1]) {
    const nut = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.34), mats.yellowSolid);
    nut.position.set(sx * 0.85, 4.18, 0.68);
    root.add(nut);
    driveNuts.push({ nut, side: sx });
  }

  // Wall-mounted control terminal + red emergency manual override wheel
  const keypad = createWallControlPanel(mats, statusMat);
  keypad.position.set(2.42, 1.65, 0.68);
  root.add(keypad);

  const manualWheel = new THREE.Group();
  manualWheel.position.set(-2.42, 1.55, 0.68);
  root.add(manualWheel);
  manualWheel.add(new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.038, 10, 24), mats.kukaRed));
  for (let i = 0; i < 3; i++) {
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.56, 8), mats.kukaRed);
    spoke.rotation.z = (i / 3) * Math.PI;
    manualWheel.add(spoke);
  }

  const ventMist = createVentMistSystem(root, [
    { pos: [-1.52, 0.55, 0.35], dir: [-0.4, 0.5, 1.1] },
    { pos: [1.52, 0.55, 0.35], dir: [0.4, 0.5, 1.1] },
  ]);

  let mode = "auto";
  let openAmt = 0;
  let manualTarget = 0;
  let lastStage = "sealed";

  function applyKinematics(p, elapsed) {
    // Stage 1 (0 .. 0.25): Rotate manual unlock wheel + retract 4 heavy chrome deadbolts into left leaves!
    const boltU = Math.min(1, p / 0.25);
    const boltSmooth = boltU * boltU * (3 - 2 * boltU);
    manualWheel.rotation.z = -boltSmooth * Math.PI * 1.5;
    for (const db of deadbolts) {
      db.boltPin.position.x = db.baseX - boltSmooth * 0.46;
    }

    // Stage 2 (0.25 .. 1.0): Spin overhead lead-screw & retract all 4 chevron leaves cleanly into recessed side pockets!
    const slideU = Math.max(0, (p - 0.25) / 0.75);
    const slideSmooth = slideU * slideU * (3 - 2 * slideU);
    leadScrew.rotation.x = slideSmooth * Math.PI * 12;

    for (const lf of leaves) {
      // Lower leaves travel 1.62m into side pockets; upper leaves travel 1.56m so zero protrusion out outer wall!
      const dist = lf.yBand === 0 ? 1.62 : 1.56;
      lf.grp.position.x = lf.side * slideSmooth * dist;
    }
    for (const dn of driveNuts) {
      dn.nut.position.x = dn.side * (0.85 + slideSmooth * 1.48);
    }

    if (mode === "emergency") {
      const blink = Math.sin(elapsed * 12) > 0;
      statusMat.color.setHex(blink ? 0xff4444 : 0x661111);
      statusMat.emissive.setHex(blink ? 0xef4444 : 0x330505);
    } else if (p < 0.03) {
      statusMat.color.setHex(0x4ade80);
      statusMat.emissive.setHex(0x22c55e);
    } else if (p > 0.97) {
      statusMat.color.setHex(0x7dd3fc);
      statusMat.emissive.setHex(0x0ea5e9);
    } else {
      statusMat.color.setHex(0xfde047);
      statusMat.emissive.setHex(0xf59e0b);
    }

    const stage = p < 0.05 ? "sealed" : p > 0.95 ? "open" : "moving";
    if (stage === "moving" && lastStage === "sealed") ventMist.burst(1.2);
    lastStage = stage;
  }

  return {
    id: "airlock-aegisv4",
    category: "Airlock",
    name: "AEGIS-V4 Interlocking Chevron Blast Door",
    subtitle: "4-Leaf Mating V-Teeth Armor • Recessed Wall Pockets • Overhead Lead-Screw & 4 Chrome Deadbolts",
    specs: [
      ["Passage Clear", "3.16 m W × 3.44 m H"],
      ["Drive Mechanism", "Overhead Threaded Lead-Screw"],
      ["Locking System", "4× Horizontal Chrome Deadbolts"],
      ["Leaf Retraction", "Full Recessed Bulkhead Pockets"],
    ],
    actions: [
      { id: "auto", label: "Auto Cycle" },
      { id: "open", label: "Open Door" },
      { id: "closed", label: "Lock & Seal" },
      { id: "emergency", label: "Emergency Slam" },
    ],
    hasScrub: true,
    setAction(act) {
      mode = act;
      if (act === "emergency") ventMist.burst(1.4);
    },
    setManualProgress(v) {
      mode = "manual";
      manualTarget = Math.max(0, Math.min(1, v));
    },
    getProgress: () => openAmt,
    root,
    update(dt, elapsed) {
      if (mode === "auto") {
        const cyc = (elapsed * 0.14) % 1.0;
        if (cyc < 0.35) openAmt = cyc / 0.35;
        else if (cyc < 0.55) openAmt = 1;
        else if (cyc < 0.85) openAmt = 1 - (cyc - 0.55) / 0.3;
        else openAmt = 0;
      } else if (mode === "open") {
        openAmt = Math.min(1, openAmt + dt * 0.55);
      } else if (mode === "closed") {
        openAmt = Math.max(0, openAmt - dt * 0.55);
      } else if (mode === "emergency") {
        openAmt = Math.max(0, openAmt - dt * 1.75);
      } else if (mode === "manual") {
        openAmt += (manualTarget - openAmt) * Math.min(1, dt * 10);
      }
      applyKinematics(openAmt, elapsed);
      ventMist.update(dt);
    },
  };
}

// =========================================================================================================================================
// AIRLOCK 03 — TITAN-9 DEEP-SPACE PRESSURIZED AIRLOCK CHAMBER (CUTAWAY PRESSURE HULL + 6-BOLT CAM WHEEL + HYDRAULIC SWING VAULT DOOR!)
// =========================================================================================================================================
export function createTitan9VaultAirlock(mats) {
  const root = new THREE.Group();
  root.name = "Airlock_TITAN9";

  const chamberLedMat = new THREE.MeshStandardMaterial({
    color: "#38bdf8",
    emissive: "#0ea5e9",
    emissiveIntensity: 3.6,
  });

  // ── 1. Ribbed Octagonal Deep-Space Pressurized Airlock Chamber Module (Z = -2.8 .. +0.6m) ──
  const chamberOuter = createPolygonShape([
    [-2.05, 0.0],
    [2.05, 0.0],
    [2.45, 0.8],
    [2.45, 3.25],
    [1.75, 4.05],
    [-1.75, 4.05],
    [-2.45, 3.25],
    [-2.45, 0.8],
  ]);
  const chamberInner = new THREE.Path();
  chamberInner.moveTo(-1.45, 0.36);
  chamberInner.lineTo(-1.82, 0.95);
  chamberInner.lineTo(-1.82, 3.05);
  chamberInner.lineTo(-1.28, 3.62);
  chamberInner.lineTo(1.28, 3.62);
  chamberInner.lineTo(1.82, 3.05);
  chamberInner.lineTo(1.82, 0.95);
  chamberInner.lineTo(1.45, 0.36);
  chamberInner.closePath();
  chamberOuter.holes.push(chamberInner);

  const hullBarrel = new THREE.Mesh(extrudeShape(chamberOuter, 3.2, 0.05), mats.gunmetal);
  hullBarrel.position.set(0, 0, -1.1);
  root.add(hullBarrel);

  // 4 heavy external structural I-beam pressure stiffening rings wrapping the chamber barrel
  const ribOuter = createPolygonShape([
    [-2.18, 0.0],
    [2.18, 0.0],
    [2.62, 0.85],
    [2.62, 3.28],
    [1.86, 4.2],
    [-1.86, 4.2],
    [-2.62, 3.28],
    [-2.62, 0.85],
  ]);
  ribOuter.holes.push(chamberInner);
  const ribGeo = extrudeShape(ribOuter, 0.2, 0.02);
  for (const rz of [-2.45, -1.55, -0.65, 0.25]) {
    const ring = new THREE.Mesh(ribGeo, mats.darkArmor);
    ring.position.set(0, 0, rz);
    root.add(ring);
  }

  // Interior steel-grate floor deck, overhead atmospheric LED bars, & rear pressure bulkhead
  const floorGrate = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.08, 3.4), mats.grate);
  floorGrate.position.set(0, 0.38, -1.1);
  root.add(floorGrate);

  for (const sx of [-1.15, 1.15]) {
    const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 2.8), chamberLedMat);
    ledStrip.position.set(sx, 3.55, -1.1);
    root.add(ledStrip);
  }

  // Rear secondary bulkhead hatch wall closing the back of the pressure chamber cleanly
  const rearWall = new THREE.Mesh(new THREE.BoxGeometry(3.7, 3.4, 0.28), mats.darkArmor);
  rearWall.position.set(0, 2.0, -2.72);
  root.add(rearWall);
  const rearHatch = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.5, 0.16), mats.titanium);
  rearHatch.position.set(0, 1.75, -2.55);
  root.add(rearHatch);

  // Front entrance entry ramp & threshold seal plate
  const entryThreshold = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.36, 1.2), mats.darkArmor);
  entryThreshold.position.set(0, 0.18, 0.9);
  root.add(entryThreshold);
  const frontCurb = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.1, 0.18), mats.hazard);
  frontCurb.position.set(0, 0.35, 1.45);
  root.add(frontCurb);

  // Heavy Front Door Frame Flange (Z = +0.55) with 6 machined bolt receiver sockets!
  const doorFrameShape = createPolygonShape([
    [-1.95, 0.36],
    [1.95, 0.36],
    [1.95, 3.72],
    [-1.95, 3.72],
  ]);
  const doorCutout = new THREE.Path();
  doorCutout.moveTo(-1.12, 0.42);
  doorCutout.lineTo(-1.12, 3.16);
  doorCutout.lineTo(-0.78, 3.46);
  doorCutout.lineTo(0.78, 3.46);
  doorCutout.lineTo(1.12, 3.16);
  doorCutout.lineTo(1.12, 0.42);
  doorCutout.closePath();
  doorFrameShape.holes.push(doorCutout);

  const frontFrame = new THREE.Mesh(extrudeShape(doorFrameShape, 0.26, 0.03), mats.titanium);
  frontFrame.position.set(0, 0, 0.56);
  root.add(frontFrame);

  // ── 2. Massive Articulated Dual-Knuckle Hinge Pillar & Live Telescopic Hydraulic Ram! ──
  // Hinge axis sits cleanly at X = +1.42, Z = +0.86 so the 0.36m-thick door swings outward 95° with ZERO frame collision!
  const hingePivot = new THREE.Group();
  hingePivot.position.set(1.42, 0, 0.86);
  root.add(hingePivot);

  // Fixed Bulkhead Hinge Clevis Brackets (top & bottom)
  for (const hy of [1.05, 2.85]) {
    const fixedClevis = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.34, 0.48), mats.darkArmor);
    fixedClevis.position.set(1.42, hy, 0.68);
    root.add(fixedClevis);

    const hingePin = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.58, 12), mats.chrome);
    hingePin.position.set(1.42, hy, 0.86);
    root.add(hingePin);
  }

  // ── 3. HERO 2-TON ARMORED VAULT DOOR SLAB (In hingePivot local space: center is at x = -1.42, z = -0.06) ──
  const doorSlabGroup = new THREE.Group();
  doorSlabGroup.position.set(-1.42, 0, -0.06);
  hingePivot.add(doorSlabGroup);

  const slabShape = createPolygonShape([
    [-1.24, 0.4],
    [1.24, 0.4],
    [1.24, 3.22],
    [0.84, 3.56],
    [-0.84, 3.56],
    [-1.24, 3.22],
  ]);
  const viewportHole = new THREE.Path();
  viewportHole.absarc(0, 2.75, 0.34, 0, Math.PI * 2, true);
  slabShape.holes.push(viewportHole);

  const doorBody = new THREE.Mesh(extrudeShape(slabShape, 0.32, 0.035), mats.titanium);
  doorSlabGroup.add(doorBody);

  // Armored thick circular glass porthole + bolted chrome bezel ring
  const portholeGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.14, 24), mats.glassDark);
  portholeGlass.rotation.x = Math.PI * 0.5;
  portholeGlass.position.set(0, 2.75, 0);
  doorSlabGroup.add(portholeGlass);

  const portholeRim = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.055, 10, 24), mats.darkArmor);
  portholeRim.position.set(0, 2.75, 0.18);
  doorSlabGroup.add(portholeRim);

  // Perimeter black rubber pressure seal on back face of vault door
  const gasket = new THREE.Mesh(new THREE.BoxGeometry(2.38, 3.04, 0.06), mats.rubber);
  gasket.position.set(0, 1.94, -0.18);
  doorSlabGroup.add(gasket);

  // Heavy articulated hinge arms bolted onto right edge of vault door connecting squarely to hinge pin (x = +1.42)!
  for (const hy of [1.05, 2.85]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.24, 0.22), mats.yellowSolid);
    arm.position.set(1.24, hy, 0.06);
    doorSlabGroup.add(arm);
  }

  // Yellow industrial hazard trim bar across bottom of vault door
  const lowerBar = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.28, 0.08), mats.yellowCoat);
  lowerBar.position.set(0, 0.72, 0.18);
  doorSlabGroup.add(lowerBar);

  // ── 4. Central 6-Spoke Rotating Cam-Lock Wheel Driving 6 Radial Chrome Locking Bolts! ──
  const camCenterY = 1.72;
  const camWheel = new THREE.Group();
  camWheel.position.set(0, camCenterY, 0.24);
  doorSlabGroup.add(camWheel);

  camWheel.add(new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.055, 10, 24), mats.brass));
  camWheel.add(new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.16, 16), mats.darkArmor).rotateX(Math.PI * 0.5));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.45, 8), mats.chrome);
    spoke.position.set(Math.cos(a) * 0.23, Math.sin(a) * 0.23, 0);
    spoke.rotation.z = a + Math.PI * 0.5;
    camWheel.add(spoke);
  }

  // 6 Radial Chrome Locking Bolts that physically retract inward out of the frame when cam wheel turns!
  const radialBolts = [];
  const boltAngles = [0, 0.52, Math.PI - 0.52, Math.PI, Math.PI + 0.52, -0.52];
  for (const a of boltAngles) {
    const holder = new THREE.Group();
    holder.position.set(0, camCenterY, 0.16);
    holder.rotation.z = a;
    doorSlabGroup.add(holder);

    const guide = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.16), mats.darkArmor);
    guide.position.set(0.88, 0, 0);
    holder.add(guide);

    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.86, 10), mats.chrome);
    rod.rotation.z = Math.PI * 0.5;
    rod.position.set(0.95, 0, 0);
    holder.add(rod);

    radialBolts.push({ rod, baseX: 0.95 });
  }

  // ── 5. Dynamic Telescopic Hydraulic Swing Cylinder (Stays Anchored to Frame & Swinging Door Every Frame!) ──
  const frameAnchor = new THREE.Vector3(2.15, 2.0, 0.55);
  const doorAnchorObj = new THREE.Object3D();
  doorAnchorObj.position.set(0.68, 2.0, 0.22); // On face of vault door!
  doorSlabGroup.add(doorAnchorObj);

  const ramBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.0, 12), mats.yellowSolid);
  root.add(ramBarrel);
  const ramPiston = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 1.0, 12), mats.chrome);
  root.add(ramPiston);

  // Wall control terminal on left bulkhead flank
  const keypad = createWallControlPanel(mats, chamberLedMat);
  keypad.position.set(-1.62, 1.72, 0.72);
  root.add(keypad);

  const ventMist = createVentMistSystem(root, [
    { pos: [-0.9, 3.35, -0.6], dir: [0.2, -1.2, 0.3] },
    { pos: [0.9, 3.35, -0.6], dir: [-0.2, -1.2, 0.3] },
  ]);

  let mode = "auto";
  let openAmt = 0;
  let manualTarget = 0;
  let lastStage = "sealed";
  const _doorAnchorW = new THREE.Vector3();
  const _dir = new THREE.Vector3();
  const _up = new THREE.Vector3(0, 1, 0);

  function updateHydraulicRam() {
    root.updateMatrixWorld(true);
    doorAnchorObj.getWorldPosition(_doorAnchorW);
    // Convert world doorAnchor to root local space
    root.worldToLocal(_doorAnchorW);

    _dir.subVectors(_doorAnchorW, frameAnchor);
    const dist = Math.max(0.4, _dir.length());
    const n = _dir.clone().normalize();

    // Barrel extends 52% from frameAnchor toward doorAnchor
    const barrelLen = 0.88;
    ramBarrel.scale.set(1, barrelLen, 1);
    ramBarrel.position.copy(frameAnchor).addScaledVector(n, barrelLen * 0.5);
    ramBarrel.quaternion.setFromUnitVectors(_up, n);

    // Chrome piston rod spans from frameAnchor to doorAnchor cleanly
    ramPiston.scale.set(1, dist, 1);
    ramPiston.position.copy(frameAnchor).addScaledVector(n, dist * 0.5);
    ramPiston.quaternion.setFromUnitVectors(_up, n);
  }

  function applyKinematics(p, elapsed) {
    // Stage 1 (0 .. 0.30): Rotate 6-spoke cam wheel & retract all 6 radial chrome locking bolts!
    const lockU = Math.min(1, p / 0.3);
    const lockSmooth = lockU * lockU * (3 - 2 * lockU);
    camWheel.rotation.z = -lockSmooth * (Math.PI * 0.65);
    for (const rb of radialBolts) {
      rb.rod.position.x = rb.baseX - lockSmooth * 0.34;
    }

    // Stage 2 (0.30 .. 1.0): Swing heavy 2-ton vault door smoothly outward to 95°!
    const swingU = Math.max(0, (p - 0.3) / 0.7);
    const swingSmooth = swingU * swingU * (3 - 2 * swingU);
    hingePivot.rotation.y = swingSmooth * 1.66; // +95° clean outward swing!

    updateHydraulicRam();

    // Chamber pressure lighting feedback
    if (mode === "emergency") {
      const blink = Math.sin(elapsed * 12) > 0;
      chamberLedMat.color.setHex(blink ? 0xff4444 : 0x551010);
      chamberLedMat.emissive.setHex(blink ? 0xef4444 : 0x330505);
    } else if (p < 0.03) {
      chamberLedMat.color.setHex(0x4ade80);
      chamberLedMat.emissive.setHex(0x22c55e);
    } else if (p > 0.97) {
      chamberLedMat.color.setHex(0x38bdf8);
      chamberLedMat.emissive.setHex(0x0ea5e9);
    } else {
      chamberLedMat.color.setHex(0xfde047);
      chamberLedMat.emissive.setHex(0xf59e0b);
    }

    const stage = p < 0.05 ? "sealed" : p > 0.95 ? "open" : "moving";
    if (stage === "moving" && lastStage === "sealed") ventMist.burst(1.4);
    lastStage = stage;
  }

  return {
    id: "airlock-titan9",
    category: "Airlock",
    name: "TITAN-9 Pressurized Vault Airlock Chamber",
    subtitle: "Ribbed Pressure Hull • 6-Bolt Rotating Cam-Lock Wheel • Dynamic Hydraulic Swing Door",
    specs: [
      ["Chamber Volume", "Ribbed Octagonal Pressure Lock"],
      ["Door Mechanism", "95° Dual-Knuckle Hydraulic Swing"],
      ["Locking System", "6-Spoke Cam Wheel + 6 Radial Bolts"],
      ["Viewport", "Armored Borosilicate Porthole"],
    ],
    actions: [
      { id: "auto", label: "Auto Cycle" },
      { id: "open", label: "Unseal & Swing" },
      { id: "closed", label: "Close & Dog" },
      { id: "emergency", label: "Vacuum Lockdown" },
    ],
    hasScrub: true,
    setAction(act) {
      mode = act;
      if (act === "emergency") ventMist.burst(1.6);
    },
    setManualProgress(v) {
      mode = "manual";
      manualTarget = Math.max(0, Math.min(1, v));
    },
    getProgress: () => openAmt,
    root,
    update(dt, elapsed) {
      if (mode === "auto") {
        const cyc = (elapsed * 0.13) % 1.0;
        if (cyc < 0.36) openAmt = cyc / 0.36;
        else if (cyc < 0.56) openAmt = 1;
        else if (cyc < 0.86) openAmt = 1 - (cyc - 0.56) / 0.3;
        else openAmt = 0;
      } else if (mode === "open") {
        openAmt = Math.min(1, openAmt + dt * 0.5);
      } else if (mode === "closed") {
        openAmt = Math.max(0, openAmt - dt * 0.5);
      } else if (mode === "emergency") {
        openAmt = Math.max(0, openAmt - dt * 1.6);
      } else if (mode === "manual") {
        openAmt += (manualTarget - openAmt) * Math.min(1, dt * 10);
      }
      applyKinematics(openAmt, elapsed);
      ventMist.update(dt);
    },
  };
}
