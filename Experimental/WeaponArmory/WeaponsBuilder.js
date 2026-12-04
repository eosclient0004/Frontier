import * as THREE from "three";
import { csgSubtractMany } from "./BooleanCSG.js";
import { createArmorySprite } from "./ArmoryMaterials.js";

/*==========================================================================================================================================
  HEAVY WEAPON ARMORY — 3 ULTRA-REALISTIC CSG-BOOLEAN & MECHANICALLY SIMULATED HEAVY WEAPONS
  All 3 weapons mount cleanly at standardized trunnion origin (0, 0, 0) facing +Z, fitting Vehicle / Wall / Pedestal / Bare mounts!
    1. createVulcanMinigun    -> VULCAN-M61X 6-Barrel 20mm Rotary Minigun (Spin-up inertia, linked chute, delinker, barrel heat, brass ejection)
    2. createVanguardHeavyMG  -> M2-VANGUARD 14.5mm/.50 Heavy Machine Gun (CSG hollow receiver & perforated shroud, short-recoil barrel + bolt + spring + belt feed!)
    3. createTitanAutocannon  -> RH-45 TITAN 45mm Automated Autocannon (CSG 3-chamber muzzle brake, -0.34m long recoil, vertical sliding breechblock, hydropneumatic rams!)
==========================================================================================================================================*/

function extrudePoly(pts, depth, bevel = 0.015) {
  const s = new THREE.Shape();
  s.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -depth * 0.5);
  return geo;
}

// Universal NATO Dual-Lug Trunnion Receiver Adapter (mating cleanly with WeaponMountsBuilder yoke at 0,0,0!)
function createTrunnionAdapter(mats, yOffset = -0.16) {
  const g = new THREE.Group();
  const block = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.36), mats.parkerized);
  block.position.set(0, yOffset + 0.08, 0);
  g.add(block);
  const trunnionPin = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.56, 14), mats.machinedSteel);
  trunnionPin.rotation.z = Math.PI * 0.5;
  trunnionPin.position.set(0, 0, 0);
  g.add(trunnionPin);
  return g;
}

// Reusable 3D Physical Brass Shell Casing Ejector Pool (bounces off studio floor Y = 0!)
function createShellEjector(sceneWorldRoot, mats, { radius = 0.014, length = 0.11, count = 48 }) {
  const shells = [];
  const geo = new THREE.CylinderGeometry(radius * 0.88, radius, length, 10);
  const rimGeo = new THREE.CylinderGeometry(radius * 1.12, radius * 1.12, length * 0.1, 10);

  for (let i = 0; i < count; i++) {
    const grp = new THREE.Group();
    grp.add(new THREE.Mesh(geo, mats.brass));
    const rim = new THREE.Mesh(rimGeo, mats.brass);
    rim.position.y = -length * 0.48;
    grp.add(rim);
    grp.visible = false;
    sceneWorldRoot.add(grp);
    shells.push({
      mesh: grp,
      vx: 0,
      vy: 0,
      vz: 0,
      rx: 0,
      ry: 0,
      rz: 0,
      life: 0,
    });
  }

  let cursor = 0;
  function eject(worldPos, worldVel) {
    const s = shells[cursor % count];
    cursor++;
    s.mesh.visible = true;
    s.mesh.position.copy(worldPos);
    s.mesh.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
    s.vx = worldVel.x + (Math.random() - 0.5) * 0.55;
    s.vy = worldVel.y + (Math.random() - 0.5) * 0.45;
    s.vz = worldVel.z + (Math.random() - 0.5) * 0.55;
    s.rx = (Math.random() - 0.5) * 28;
    s.ry = (Math.random() - 0.5) * 24;
    s.rz = (Math.random() - 0.5) * 28;
    s.life = 2.6;
  }

  function update(dt) {
    for (const s of shells) {
      if (s.life > 0) {
        s.life -= dt;
        s.vy -= 9.8 * dt;
        s.mesh.position.x += s.vx * dt;
        s.mesh.position.y += s.vy * dt;
        s.mesh.position.z += s.vz * dt;
        s.mesh.rotation.x += s.rx * dt;
        s.mesh.rotation.y += s.ry * dt;
        s.mesh.rotation.z += s.rz * dt;
        if (s.mesh.position.y < radius + 0.01) {
          s.mesh.position.y = radius + 0.01;
          s.vy = Math.abs(s.vy) * 0.42;
          s.vx *= 0.68;
          s.vz *= 0.68;
          s.rx *= 0.55;
          s.ry *= 0.55;
          s.rz *= 0.55;
        }
        if (s.life <= 0) s.mesh.visible = false;
      }
    }
  }

  function clear() {
    for (const s of shells) {
      s.life = 0;
      s.mesh.visible = false;
    }
  }

  return { eject, update, clear };
}

// Reusable Gunsmoke Plume Emitter
function createGunsmokeSystem(sceneWorldRoot) {
  const count = 90;
  const pos = new Float32Array(count * 3);
  const vel = Array.from({ length: count }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  for (let i = 0; i < count; i++) pos[i * 3 + 1] = -999;

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    map: createArmorySprite("smoke"),
    size: 0.65,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  sceneWorldRoot.add(pts);

  let cursor = 0;
  function puff(worldPos, worldDir, n = 4, speed = 2.6) {
    const arr = geo.attributes.position.array;
    for (let i = 0; i < n; i++) {
      const idx = cursor % count;
      cursor++;
      arr[idx * 3] = worldPos.x + (Math.random() - 0.5) * 0.08;
      arr[idx * 3 + 1] = worldPos.y + (Math.random() - 0.5) * 0.08;
      arr[idx * 3 + 2] = worldPos.z + (Math.random() - 0.5) * 0.08;
      vel[idx] = {
        vx: worldDir.x * speed * (0.5 + Math.random()) + (Math.random() - 0.5) * 0.8,
        vy: worldDir.y * speed * (0.5 + Math.random()) + 0.35 + Math.random() * 0.4,
        vz: worldDir.z * speed * (0.5 + Math.random()) + (Math.random() - 0.5) * 0.8,
        life: 0.75 + Math.random() * 0.85,
      };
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
        v.vy = v.vy * 0.96 + 0.25 * dt;
        v.vz *= 0.94;
      } else {
        arr[i * 3 + 1] = -999;
      }
    }
    geo.attributes.position.needsUpdate = true;
  }

  return { puff, update };
}

// Reusable Multi-Plane Star Muzzle Flash + Side-Port Blast Jets
function createMuzzleFlashGroup(mats, scale = 1.0, sidePorts = 0) {
  const g = new THREE.Group();
  g.visible = false;

  // Forward cruciform star flash planes
  const planeGeo = new THREE.PlaneGeometry(0.42 * scale, 0.95 * scale);
  for (let i = 0; i < 3; i++) {
    const p = new THREE.Mesh(planeGeo, mats.muzzleFlashMat);
    p.rotation.x = Math.PI * 0.5;
    p.rotation.y = (i / 3) * Math.PI;
    p.position.z = 0.48 * scale;
    g.add(p);
  }
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.14 * scale, 10, 8), mats.muzzleCoreMat);
  core.scale.set(1, 1, 2.2);
  core.position.z = 0.22 * scale;
  g.add(core);

  // Side muzzle-brake blast jets (for .50 MG and 45mm Autocannon!)
  for (let i = 0; i < sidePorts; i++) {
    const zOff = -0.14 * scale - i * 0.14 * scale;
    for (const sx of [-1, 1]) {
      const jet = new THREE.Mesh(new THREE.ConeGeometry(0.11 * scale, 0.56 * scale, 8), mats.muzzleFlashMat);
      jet.rotation.z = sx * -Math.PI * 0.5;
      jet.rotation.y = sx * -0.25;
      jet.position.set(sx * 0.3 * scale, 0, zOff);
      g.add(jet);
    }
  }

  const light = new THREE.PointLight(0xffb448, 0, 9 * scale, 1.6);
  light.position.set(0, 0, 0.35 * scale);
  g.add(light);

  return { group: g, light };
}

// Create a single realistic 3D Cartridge (Brass Case + Copper Bullet + Dark Link)
function createCartridgeMesh(mats, radius = 0.014, caseLen = 0.095, bulletLen = 0.048) {
  const g = new THREE.Group();
  const casing = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.9, radius, caseLen, 10), mats.brass);
  casing.rotation.x = Math.PI * 0.5;
  g.add(casing);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.65, radius * 0.88, caseLen * 0.18, 10), mats.brass);
  neck.rotation.x = Math.PI * 0.5;
  neck.position.z = caseLen * 0.56;
  g.add(neck);

  const bullet = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.65, bulletLen, 10), mats.copper);
  bullet.rotation.x = Math.PI * 0.5;
  bullet.position.z = caseLen * 0.65 + bulletLen * 0.5;
  g.add(bullet);

  const link = new THREE.Mesh(new THREE.TorusGeometry(radius * 1.15, radius * 0.25, 6, 12), mats.anodizedBlack);
  link.position.z = -caseLen * 0.05;
  g.add(link);
  return g;
}

// =========================================================================================================================================
// WEAPON 01 — VULCAN-M61X 6-BARREL 20MM ROTARY MINIGUN (TRUE BOOLEAN CLAMPS & DELINKER + SPIN-UP INERTIA + THERMAL BARRELS!)
// =========================================================================================================================================
export function createVulcanMinigun(mats, worldFxRoot) {
  const root = new THREE.Group();
  root.name = "Weapon_VULCAN_M61X";

  // Standardized trunnion mounting cradle at (0, 0, 0)
  root.add(createTrunnionAdapter(mats, -0.18));

  // Vibrating gun chassis group
  const chassis = new THREE.Group();
  chassis.position.set(0, 0.16, 0);
  root.add(chassis);

  // Per-weapon dynamic thermal glow material for the 6 barrels!
  const barrelHeatMat = mats.bluedSteel.clone();
  barrelHeatMat.emissive = new THREE.Color("#ff4400");
  barrelHeatMat.emissiveIntensity = 0;

  // ── 1. CSG-Boolean Machined Rotary Receiver & Delinker Feeder Housing (Real Ejection Chute Cutout!) ──
  const housingBase = new THREE.CylinderGeometry(0.185, 0.195, 0.68, 16);
  housingBase.rotateX(Math.PI * 0.5);
  const csgCutters = [
    // Real machined top-right brass ejection port cutout!
    {
      geometry: new THREE.BoxGeometry(0.14, 0.14, 0.22),
      matrix: new THREE.Matrix4().makeTranslation(0.12, 0.12, -0.04),
    },
    // Real left-side belt-feed delinker slot!
    {
      geometry: new THREE.BoxGeometry(0.14, 0.12, 0.24),
      matrix: new THREE.Matrix4().makeTranslation(-0.15, -0.02, -0.02),
    },
  ];
  const receiverGeo = csgSubtractMany(housingBase, csgCutters);
  const receiverMesh = new THREE.Mesh(receiverGeo, mats.parkerized);
  receiverMesh.position.set(0, 0, -0.02);
  chassis.add(receiverMesh);

  // Removable / Cutaway Top Delinker Inspection Cover (toggled translucent in Cutaway Mode!)
  const topCoverMesh = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.44), mats.bluedSteel);
  topCoverMesh.position.set(0, 0.18, -0.02);
  chassis.add(topCoverMesh);

  // Internal visible brass rotary bolt-rotor & cam-track core (visible through CSG ports & Cutaway mode!)
  const internalRotor = new THREE.Group();
  internalRotor.position.set(0, 0, -0.02);
  chassis.add(internalRotor);
  const rotorDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.54, 12), mats.machinedSteel);
  rotorDrum.rotation.x = Math.PI * 0.5;
  internalRotor.add(rotorDrum);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const boltLug = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.032, 0.48), mats.chrome);
    boltLug.position.set(Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0);
    internalRotor.add(boltLug);
  }

  // ── 2. Ribbed Electric Rotor Drive Motor Mounted Atop Receiver + Braided Power Cable ──
  const motorBody = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.44, 16), mats.anodizedBlack);
  motorBody.rotation.x = Math.PI * 0.5;
  motorBody.position.set(-0.08, 0.28, -0.06);
  chassis.add(motorBody);
  for (let z = -0.22; z <= 0.12; z += 0.045) {
    const fin = new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.098, 0.015, 16), mats.machinedSteel);
    fin.rotation.x = Math.PI * 0.5;
    fin.position.set(-0.08, 0.28, z);
    chassis.add(fin);
  }
  const gearDrive = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.18, 0.1), mats.parkerized);
  gearDrive.position.set(-0.04, 0.22, 0.22);
  chassis.add(gearDrive);

  // Side Laser Target Designator & Rangefinder Pod
  const laserPod = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.1, 0.28), mats.anodizedBlack);
  laserPod.position.set(0.22, 0.06, 0.16);
  chassis.add(laserPod);
  const laserLens = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.04, 12), mats.safetyRed);
  laserLens.rotation.x = Math.PI * 0.5;
  laserLens.position.set(0.22, 0.06, 0.31);
  chassis.add(laserLens);

  // Rear Twin Folding Spade Grips + Safety Red Butterfly Trigger Guard
  const rearCap = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.185, 0.12, 16), mats.parkerized);
  rearCap.rotation.x = Math.PI * 0.5;
  rearCap.position.set(0, 0, -0.4);
  chassis.add(rearCap);
  for (const sx of [-0.14, 0.14]) {
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.026, 0.24, 10), mats.gripPolymer);
    grip.position.set(sx, 0.0, -0.52);
    chassis.add(grip);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.14), mats.parkerized);
    bar.position.set(sx, 0.1, -0.46);
    chassis.add(bar);
    const barB = bar.clone();
    barB.position.y = -0.1;
    chassis.add(barB);
  }
  const triggerBtn = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.055, 0.04), mats.safetyRed);
  triggerBtn.position.set(0, 0.05, -0.48);
  chassis.add(triggerBtn);

  // ── 3. Rotating 6-Barrel Cluster + 3 TRUE BOOLEAN Perforated Circular Barrel Clamp Discs! ──
  const barrelCluster = new THREE.Group();
  barrelCluster.position.set(0, 0, 0.32);
  chassis.add(barrelCluster);

  const boltCircleR = 0.088;
  const barrelLen = 1.38;

  // LatheGeometry stepped fluted 20mm gun barrel profile!
  const bPts = [
    new THREE.Vector2(0.028, 0.0),
    new THREE.Vector2(0.028, 0.22),
    new THREE.Vector2(0.023, 0.26),
    new THREE.Vector2(0.021, 1.24),
    new THREE.Vector2(0.025, 1.26),
    new THREE.Vector2(0.025, barrelLen),
    new THREE.Vector2(0.012, barrelLen),
    new THREE.Vector2(0.012, 1.3),
  ];
  const singleBarrelGeo = new THREE.LatheGeometry(bPts, 14);
  singleBarrelGeo.rotateX(Math.PI * 0.5);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const bMesh = new THREE.Mesh(singleBarrelGeo, barrelHeatMat);
    bMesh.position.set(Math.cos(a) * boltCircleR, Math.sin(a) * boltCircleR, 0);
    barrelCluster.add(bMesh);
  }

  // Central machined chrome drive rotor axle
  const centerAxle = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, barrelLen - 0.08, 12), mats.chrome);
  centerAxle.rotation.x = Math.PI * 0.5;
  centerAxle.position.z = (barrelLen - 0.08) * 0.5;
  barrelCluster.add(centerAxle);

  // TRUE BOOLEAN 6-Barrel Perforated Clamp Disc (Outer Disc MINUS 6 barrel bores, center axle & 6 cooling lightening holes!)
  const clampShape = new THREE.Shape();
  clampShape.absarc(0, 0, 0.138, 0, Math.PI * 2, false);
  const centerHole = new THREE.Path();
  centerHole.absarc(0, 0, 0.028, 0, Math.PI * 2, true);
  clampShape.holes.push(centerHole);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const bHole = new THREE.Path();
    bHole.absarc(Math.cos(a) * boltCircleR, Math.sin(a) * boltCircleR, 0.025, 0, Math.PI * 2, true);
    clampShape.holes.push(bHole);

    // Interstitial cooling lightening port holes!
    const a2 = a + Math.PI / 6;
    const cHole = new THREE.Path();
    cHole.absarc(Math.cos(a2) * 0.072, Math.sin(a2) * 0.072, 0.016, 0, Math.PI * 2, true);
    clampShape.holes.push(cHole);
  }
  const clampGeo = new THREE.ExtrudeGeometry(clampShape, {
    depth: 0.048,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
  });
  clampGeo.translate(0, 0, -0.024);

  for (const cz of [0.42, 0.88, 1.3]) {
    const clamp = new THREE.Mesh(clampGeo, cz > 1.2 ? mats.anodizedBlack : mats.machinedSteel);
    clamp.position.z = cz;
    barrelCluster.add(clamp);
  }

  // ── 4. Side-Mounted 500-Round Rotary Drum + Articulated Flex Chute + Moving 20mm Brass Belt! ──
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.42, 20), mats.vulcanDrum);
  drum.rotation.x = Math.PI * 0.5;
  drum.position.set(-0.36, -0.22, -0.06);
  chassis.add(drum);

  const beltCartridges = [];
  const beltCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.36, -0.06, -0.04),
    new THREE.Vector3(-0.32, 0.04, -0.03),
    new THREE.Vector3(-0.18, 0.0, -0.02),
  ]);
  // Ribbed steel flex-chute frame rails
  const chuteTube = new THREE.Mesh(new THREE.TubeGeometry(beltCurve, 12, 0.035, 8, false), mats.anodizedBlack);
  chuteTube.position.y = -0.04;
  chassis.add(chuteTube);

  for (let i = 0; i < 10; i++) {
    const rd = createCartridgeMesh(mats, 0.013, 0.088, 0.042);
    chassis.add(rd);
    beltCartridges.push({ mesh: rd, u: i / 10 });
  }

  // Ejection port & muzzle anchors
  const ejectPort = new THREE.Object3D();
  ejectPort.position.set(0.18, 0.14, -0.04);
  chassis.add(ejectPort);

  const muzzleFlash = createMuzzleFlashGroup(mats, 1.05, 0);
  muzzleFlash.group.position.set(0, boltCircleR, 0.32 + barrelLen); // Fires strictly from top 12-o'clock barrel!
  chassis.add(muzzleFlash.group);

  const ejector = createShellEjector(worldFxRoot, mats, { radius: 0.013, length: 0.09, count: 56 });
  const smoke = createGunsmokeSystem(worldFxRoot);

  let spinSpeed = 0; // rad/s (max 58 rad/s visual ~ 2400 RPM)
  let fireTimer = 0;
  let barrelHeat = 0;
  let roundsFired = 0;
  let flashTime = 0;
  let beltOffset = 0;
  let cutaway = false;

  const _wPos = new THREE.Vector3();
  const _wDir = new THREE.Vector3();
  const _wRight = new THREE.Vector3();
  const _wUp = new THREE.Vector3();

  return {
    id: "weapon-vulcan",
    name: "VULCAN-M61X 20mm Rotary Minigun",
    subtitle: "6-Barrel Electrically Driven Gatling • Boolean Perforated Clamps • Spin-Up Inertia & Thermal Glow",
    specs: [
      ["Caliber / Rate", "20×102mm • 2,400 RPM Electric"],
      ["Action Type", "6-Barrel External-Motor Gatling"],
      ["Boolean Features", "3× 13-Hole Clamps • CSG Delinker"],
      ["Mount Standard", "STANAG Dual-Lug Trunnion Cradle"],
    ],
    fireModes: ["auto", "burst"],
    root,
    setCutaway(on) {
      cutaway = on;
      topCoverMesh.material = on ? mats.cutawayGlass : mats.bluedSteel;
    },
    resetStats() {
      roundsFired = 0;
      barrelHeat = 0;
      spinSpeed = 0;
      ejector.clear();
    },
    getTelemetry() {
      return {
        rpm: Math.round((spinSpeed / 58) * 2400),
        tempC: Math.round(28 + barrelHeat * 680),
        rounds: roundsFired,
        state: spinSpeed > 32 ? "FIRING" : spinSpeed > 2 ? "SPOOLING" : "READY",
      };
    },
    update(dt, controls) {
      const wantFire = controls.firing;
      const targetSpin = wantFire ? 58 : 0;
      const accel = wantFire ? 105 : 42; // Authentic electric motor spool-up & coast-down inertia!
      if (spinSpeed < targetSpin) spinSpeed = Math.min(targetSpin, spinSpeed + accel * dt);
      else spinSpeed = Math.max(targetSpin, spinSpeed - accel * dt);

      barrelCluster.rotation.z += spinSpeed * dt;
      internalRotor.rotation.z += spinSpeed * dt;

      // Only discharge rounds once rotor exceeds firing threshold (> 58% RPM)!
      const firingNow = wantFire && spinSpeed >= 34;
      if (firingNow) {
        const rate = 28; // visual 28 shots/sec
        fireTimer += dt * rate;
        barrelHeat = Math.min(1, barrelHeat + dt * 0.24);
        chassis.position.z = (Math.random() - 0.5) * 0.012;
        chassis.position.y = 0.16 + (Math.random() - 0.5) * 0.008;

        while (fireTimer >= 1) {
          fireTimer -= 1;
          roundsFired++;
          flashTime = 0.032;
          beltOffset = (beltOffset + 0.1) % 1;

          root.updateMatrixWorld(true);
          ejectPort.getWorldPosition(_wPos);
          _wRight.set(1, 0, 0).transformDirection(chassis.matrixWorld);
          _wUp.set(0, 1, 0).transformDirection(chassis.matrixWorld);
          _wDir.set(0, 0, 1).transformDirection(chassis.matrixWorld);

          const ejectVel = _wRight.clone().multiplyScalar(2.4).addScaledVector(_wUp, 2.2).addScaledVector(_wDir, -0.4);
          ejector.eject(_wPos, ejectVel);

          if (roundsFired % 2 === 0) {
            muzzleFlash.group.getWorldPosition(_wPos);
            smoke.puff(_wPos, _wDir, 2, 3.8);
          }
        }
      } else {
        barrelHeat = Math.max(0, barrelHeat - dt * 0.12);
        chassis.position.z *= 0.85;
        chassis.position.y += (0.16 - chassis.position.y) * Math.min(1, dt * 12);
      }

      // Advance visible 20mm cartridges smoothly along the curved flex ammo belt!
      for (const c of beltCartridges) {
        const u = (c.u + beltOffset) % 1;
        beltCurve.getPoint(u, c.mesh.position);
      }

      // Dynamic barrel thermal glow (dark steel -> dull cherry -> glowing orange-red!)
      barrelHeatMat.emissiveIntensity = Math.pow(barrelHeat, 1.8) * 3.8;

      if (flashTime > 0) {
        flashTime -= dt;
        muzzleFlash.group.visible = true;
        muzzleFlash.group.rotation.z = Math.random() * Math.PI * 2;
        const sc = 0.85 + Math.random() * 0.45;
        muzzleFlash.group.scale.set(sc, sc, sc);
        muzzleFlash.light.intensity = 16;
      } else {
        muzzleFlash.group.visible = false;
        muzzleFlash.light.intensity = 0;
      }

      ejector.update(dt);
      smoke.update(dt);
    },
  };
}

// =========================================================================================================================================
// WEAPON 02 — M2-VANGUARD .50 / 14.5MM HEAVY BELT-FED MACHINE GUN (TRUE CSG HOLLOW RECEIVER + SHROUD + SHORT-RECOIL BOLT & SPRING!)
// =========================================================================================================================================
export function createVanguardHeavyMG(mats, worldFxRoot) {
  const root = new THREE.Group();
  root.name = "Weapon_M2_VANGUARD";

  root.add(createTrunnionAdapter(mats, -0.15));

  const chassis = new THREE.Group();
  chassis.position.set(0, 0.15, 0);
  root.add(chassis);

  const barrelHeatMat = mats.bluedSteel.clone();
  barrelHeatMat.emissive = new THREE.Color("#ff4800");
  barrelHeatMat.emissiveIntensity = 0;

  // ── 1. CSG-SUBTRACTED HOLLOW STEEL RECEIVER BODY (Real Bolt Raceway + Left Feed Slot + Bottom/Right Ejection Port!) ──
  const recOuter = new THREE.BoxGeometry(0.22, 0.24, 0.92);
  const recCutters = [
    // Deep recessed internal bolt raceway cavity open to the top cover!
    {
      geometry: new THREE.BoxGeometry(0.145, 0.18, 0.72),
      matrix: new THREE.Matrix4().makeTranslation(0, 0.055, -0.02),
    },
    // Right-side machined brass ejection port window!
    {
      geometry: new THREE.BoxGeometry(0.12, 0.095, 0.22),
      matrix: new THREE.Matrix4().makeTranslation(0.1, 0.01, 0.08),
    },
    // Left-side belt feed window!
    {
      geometry: new THREE.BoxGeometry(0.12, 0.085, 0.2),
      matrix: new THREE.Matrix4().makeTranslation(-0.1, 0.03, 0.12),
    },
  ];
  const receiverGeo = csgSubtractMany(recOuter, recCutters);
  const receiverMesh = new THREE.Mesh(receiverGeo, mats.parkerized);
  chassis.add(receiverMesh);

  // Hinged Top Feed-Tray Cover + Full-Length Machined MIL-STD-1913 Picatinny Rail + Holographic Reflex Sight!
  const topCoverPivot = new THREE.Group();
  topCoverPivot.position.set(0, 0.125, 0.42); // Hinged cleanly at front of receiver!
  chassis.add(topCoverPivot);

  const coverLid = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.045, 0.78), mats.bluedSteel);
  coverLid.position.set(0, 0.02, -0.4);
  topCoverPivot.add(coverLid);

  // 16 machined Picatinny rail lugs along top cover
  const railSpine = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.022, 0.56), mats.anodizedBlack);
  railSpine.position.set(0, 0.052, -0.36);
  topCoverPivot.add(railSpine);
  for (let i = 0; i < 14; i++) {
    const lug = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.016, 0.022), mats.anodizedBlack);
    lug.position.set(0, 0.064, -0.12 - i * 0.038);
    topCoverPivot.add(lug);
  }

  // Detailed Hooded Holographic Reflex Optic with Tinted Lens & Glowing Red Reticle Dot!
  const optic = new THREE.Group();
  optic.position.set(0, 0.135, -0.42);
  topCoverPivot.add(optic);
  optic.add(new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.04, 0.16), mats.anodizedBlack));
  for (const sx of [-0.042, 0.042]) {
    const hoodWall = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.09, 0.13), mats.anodizedBlack);
    hoodWall.position.set(sx, 0.055, 0);
    optic.add(hoodWall);
  }
  const hoodTop = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.014, 0.13), mats.anodizedBlack);
  hoodTop.position.set(0, 0.1, 0);
  optic.add(hoodTop);
  const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.072, 0.075), mats.opticGlass);
  lens.position.set(0, 0.055, 0.01);
  optic.add(lens);
  const redDot = new THREE.Mesh(new THREE.SphereGeometry(0.007, 8, 8), mats.reticleRed);
  redDot.position.set(0, 0.055, 0.015);
  optic.add(redDot);

  // ── 2. INTERNAL WORKING MECHANISM (Visible Through Ejection Port & Open/Cutaway Top Cover!) ──
  // Machined Chrome/Steel Reciprocating Bolt Carrier + Side Charging Handle
  const boltCarrier = new THREE.Group();
  boltCarrier.position.set(0, 0.02, 0.1);
  chassis.add(boltCarrier);

  const boltBlock = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.11, 0.28), mats.machinedSteel);
  boltCarrier.add(boltBlock);
  const boltFace = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.06, 12), mats.chrome);
  boltFace.rotation.x = Math.PI * 0.5;
  boltFace.position.z = 0.16;
  boltCarrier.add(boltFace);

  // Right-side knurled charging handle sliding visibly outside the receiver!
  const chStem = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.028, 0.032), mats.parkerized);
  chStem.position.set(0.12, 0.02, -0.04);
  boltCarrier.add(chStem);
  const chKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.075, 10), mats.gripPolymer);
  chKnob.rotation.z = Math.PI * 0.5;
  chKnob.position.set(0.17, 0.02, -0.04);
  boltCarrier.add(chKnob);

  // REAL Visible Helical Coiled Steel Recoil Spring behind the bolt (compresses dynamically with every shot!)
  const springGroup = new THREE.Group();
  springGroup.position.set(0, 0.02, -0.34); // Anchored at rear buffer plate!
  chassis.add(springGroup);
  const springPts = [];
  const turns = 12;
  for (let i = 0; i <= 72; i++) {
    const t = i / 72;
    const a = t * turns * Math.PI * 2;
    springPts.push(new THREE.Vector3(Math.cos(a) * 0.032, Math.sin(a) * 0.032, t * 0.3));
  }
  const springCurve = new THREE.CatmullRomCurve3(springPts);
  springGroup.add(new THREE.Mesh(new THREE.TubeGeometry(springCurve, 72, 0.007, 6, false), mats.chrome));

  // ── 3. CSG-SUBTRACTED PERFORATED BARREL COOLING JACKET + RECIPROCATING SHORT-RECOIL FLUTED BARREL + CSG 3-BAFFLE MUZZLE BRAKE! ──
  const shroudOuter = new THREE.CylinderGeometry(0.072, 0.076, 0.52, 16);
  shroudOuter.rotateX(Math.PI * 0.5);
  const shroudCutters = [
    {
      geometry: new THREE.CylinderGeometry(0.052, 0.052, 0.56, 14).rotateX(Math.PI * 0.5),
      matrix: null,
    },
  ];
  for (let z = -0.16; z <= 0.16; z += 0.11) {
    shroudCutters.push({
      geometry: new THREE.BoxGeometry(0.18, 0.032, 0.065),
      matrix: new THREE.Matrix4().makeTranslation(0, 0, z),
    });
    shroudCutters.push({
      geometry: new THREE.BoxGeometry(0.032, 0.18, 0.065),
      matrix: new THREE.Matrix4().makeTranslation(0, 0, z + 0.055),
    });
  }
  const shroudGeo = csgSubtractMany(shroudOuter, shroudCutters);
  const shroudMesh = new THREE.Mesh(shroudGeo, mats.parkerized);
  shroudMesh.position.set(0, 0.02, 0.72);
  chassis.add(shroudMesh);

  // Reciprocating Short-Recoil Fluted Heavy Barrel Assembly!
  const barrelGroup = new THREE.Group();
  barrelGroup.position.set(0, 0.02, 0.44);
  chassis.add(barrelGroup);

  const bProfile = [
    new THREE.Vector2(0.044, 0.0),
    new THREE.Vector2(0.044, 0.28),
    new THREE.Vector2(0.034, 0.34),
    new THREE.Vector2(0.028, 1.38),
    new THREE.Vector2(0.034, 1.42),
    new THREE.Vector2(0.015, 1.42),
    new THREE.Vector2(0.015, 1.32),
  ];
  const heavyBarrelGeo = new THREE.LatheGeometry(bProfile, 16);
  heavyBarrelGeo.rotateX(Math.PI * 0.5);
  barrelGroup.add(new THREE.Mesh(heavyBarrelGeo, barrelHeatMat));

  // Quick-Change Barrel Carry Handle
  const carryArm = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.14, 0.04), mats.parkerized);
  carryArm.position.set(0.04, 0.09, 0.56);
  carryArm.rotation.z = -0.45;
  barrelGroup.add(carryArm);
  const carryGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.16, 10), mats.gripPolymer);
  carryGrip.rotation.x = Math.PI * 0.5;
  carryGrip.position.set(0.08, 0.15, 0.64);
  barrelGroup.add(carryGrip);

  // CSG-SUBTRACTED 3-Baffle Heavy Muzzle Brake (Real hollow bore + 3 angled side gas vents!)
  const brakeBlock = new THREE.BoxGeometry(0.095, 0.085, 0.24);
  const brakeCutters = [
    {
      geometry: new THREE.CylinderGeometry(0.02, 0.02, 0.28, 12).rotateX(Math.PI * 0.5),
      matrix: null,
    },
    {
      geometry: new THREE.BoxGeometry(0.14, 0.048, 0.04),
      matrix: new THREE.Matrix4().makeTranslation(0, 0, -0.06),
    },
    {
      geometry: new THREE.BoxGeometry(0.14, 0.048, 0.04),
      matrix: new THREE.Matrix4().makeTranslation(0, 0, 0.0),
    },
    {
      geometry: new THREE.BoxGeometry(0.14, 0.048, 0.04),
      matrix: new THREE.Matrix4().makeTranslation(0, 0, 0.06),
    },
  ];
  const brakeGeo = csgSubtractMany(brakeBlock, brakeCutters);
  const brakeMesh = new THREE.Mesh(brakeGeo, mats.anodizedBlack);
  brakeMesh.position.set(0, 0, 1.5);
  barrelGroup.add(brakeMesh);

  // ── 4. Rear Twin Buffered Spade Grips + Butterfly Thumb Trigger ──
  const backplate = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.08), mats.parkerized);
  backplate.position.set(0, 0, -0.48);
  chassis.add(backplate);
  for (const sx of [-0.14, 0.14]) {
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.22, 10), mats.gripPolymer);
    grip.position.set(sx, 0.0, -0.59);
    chassis.add(grip);
    const lugT = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.025, 0.12), mats.parkerized);
    lugT.position.set(sx, 0.1, -0.54);
    chassis.add(lugT);
    const lugB = lugT.clone();
    lugB.position.y = -0.1;
    chassis.add(lugB);
  }
  const butterfly = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.045, 0.03), mats.safetyRed);
  butterfly.position.set(0, 0.06, -0.55);
  chassis.add(butterfly);

  // ── 5. Side-Mounted Olive-Drab 100-Round Ammo Box + Articulated Linked Brass .50 BMG Belt! ──
  const ammoCan = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 0.34), mats.oliveAmmo);
  ammoCan.position.set(-0.34, -0.1, 0.12);
  chassis.add(ammoCan);

  const beltCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.34, 0.06, 0.12),
    new THREE.Vector3(-0.26, 0.11, 0.12),
    new THREE.Vector3(-0.08, 0.03, 0.12),
  ]);
  const beltRounds = [];
  for (let i = 0; i < 9; i++) {
    const rd = createCartridgeMesh(mats, 0.011, 0.085, 0.044);
    chassis.add(rd);
    beltRounds.push({ mesh: rd, u: i / 9 });
  }

  const ejectPort = new THREE.Object3D();
  ejectPort.position.set(0.14, 0.01, 0.08);
  chassis.add(ejectPort);

  const muzzleFlash = createMuzzleFlashGroup(mats, 0.95, 2);
  muzzleFlash.group.position.set(0, 0, 1.62);
  barrelGroup.add(muzzleFlash.group);

  const ejector = createShellEjector(worldFxRoot, mats, { radius: 0.011, length: 0.088, count: 44 });
  const smoke = createGunsmokeSystem(worldFxRoot);

  // Short-Recoil Mechanical Cycle State (cyclePhase: 0 = locked in battery, 0..1 = single complete firing cycle!)
  let cyclePhase = 0;
  let cycling = false;
  let burstLeft = 0;
  let barrelHeat = 0;
  let roundsFired = 0;
  let flashTime = 0;
  let ejectedThisCycle = false;
  let beltAdvance = 0;
  let cutaway = false;

  const _wPos = new THREE.Vector3();
  const _wDir = new THREE.Vector3();
  const _wRight = new THREE.Vector3();
  const _wUp = new THREE.Vector3();

  function triggerShot() {
    cycling = true;
    cyclePhase = 0;
    ejectedThisCycle = false;
    roundsFired++;
    flashTime = 0.045;
    barrelHeat = Math.min(1, barrelHeat + 0.045);

    root.updateMatrixWorld(true);
    muzzleFlash.group.getWorldPosition(_wPos);
    _wDir.set(0, 0, 1).transformDirection(chassis.matrixWorld);
    smoke.puff(_wPos, _wDir, 3, 4.2);
  }

  return {
    id: "weapon-vanguard",
    name: "M2-VANGUARD 14.5mm Heavy MG",
    subtitle: "CSG Hollow Receiver & Perforated Shroud • Short-Recoil Barrel, Bolt Carrier, Spring & Linked Belt",
    specs: [
      ["Caliber / Rate", "14.5×114mm • 540 RPM Belt-Fed"],
      ["Action Type", "Short-Recoil Operated Closed-Bolt"],
      ["Boolean Features", "CSG Receiver, Shroud & 3-Port Brake"],
      ["Inspection Mode", "Hinged Top Cover Opens Live!"],
    ],
    fireModes: ["auto", "burst", "single"],
    root,
    setCutaway(on) {
      cutaway = on;
    },
    fireSingle() {
      if (!cycling) triggerShot();
    },
    fireBurst() {
      burstLeft = 3;
      if (!cycling) {
        burstLeft--;
        triggerShot();
      }
    },
    resetStats() {
      roundsFired = 0;
      barrelHeat = 0;
      cycling = false;
      cyclePhase = 0;
      burstLeft = 0;
      ejector.clear();
    },
    getTelemetry() {
      return {
        rpm: cycling ? 540 : 0,
        tempC: Math.round(28 + barrelHeat * 560),
        rounds: roundsFired,
        state: cycling ? (cyclePhase < 0.5 ? "RECOIL" : "CHAMBER") : "LOCKED",
      };
    },
    update(dt, controls) {
      // Smoothly hinge open the top feed-tray cover when Cutaway / Inspection mode is active!
      const targetCoverRot = cutaway ? -0.92 : 0;
      topCoverPivot.rotation.x += (targetCoverRot - topCoverPivot.rotation.x) * Math.min(1, dt * 8);

      if (!cycling) {
        if (controls.firing && controls.fireMode === "auto") {
          triggerShot();
        } else if (burstLeft > 0) {
          burstLeft--;
          triggerShot();
        }
      }

      if (cycling) {
        // 540 RPM = 9 cycles/sec (scaled cleanly by slow-motion dt!)
        cyclePhase += dt * 9.0;

        // 0.00 .. 0.45: Barrel recoils rearward (-0.065m), Bolt Carrier drives back (-0.19m) compressing helical spring!
        // 0.45 .. 0.52: Eject spent brass casing out right CSG port & ratchet belt forward 1 round!
        // 0.52 .. 1.00: Recoil spring drives bolt & barrel smoothly forward to chamber next round!
        const backCurve = cyclePhase < 0.48 ? Math.sin((cyclePhase / 0.48) * Math.PI * 0.5) : Math.cos(((cyclePhase - 0.48) / 0.52) * Math.PI * 0.5);
        const recoilFrac = Math.max(0, backCurve);

        barrelGroup.position.z = 0.44 - recoilFrac * 0.068;
        boltCarrier.position.z = 0.1 - recoilFrac * 0.195;
        // Physically compress the visible coiled recoil spring!
        springGroup.scale.z = Math.max(0.32, 1.0 - recoilFrac * 0.62);

        if (cyclePhase >= 0.44 && !ejectedThisCycle) {
          ejectedThisCycle = true;
          beltAdvance = (beltAdvance + 1 / 9) % 1;
          root.updateMatrixWorld(true);
          ejectPort.getWorldPosition(_wPos);
          _wRight.set(1, 0, 0).transformDirection(chassis.matrixWorld);
          _wUp.set(0, 1, 0).transformDirection(chassis.matrixWorld);
          _wDir.set(0, 0, 1).transformDirection(chassis.matrixWorld);
          const vel = _wRight.clone().multiplyScalar(2.6).addScaledVector(_wUp, 1.3).addScaledVector(_wDir, -0.3);
          ejector.eject(_wPos, vel);
        }

        if (cyclePhase >= 1.0) {
          cycling = false;
          cyclePhase = 0;
          barrelGroup.position.z = 0.44;
          boltCarrier.position.z = 0.1;
          springGroup.scale.z = 1.0;
        }
      } else {
        barrelHeat = Math.max(0, barrelHeat - dt * 0.1);
      }

      // Position brass belt cartridges smoothly
      for (const rd of beltRounds) {
        const u = (rd.u + beltAdvance) % 1;
        beltCurve.getPoint(u, rd.mesh.position);
      }

      barrelHeatMat.emissiveIntensity = Math.pow(barrelHeat, 1.8) * 3.2;

      if (flashTime > 0) {
        flashTime -= dt;
        muzzleFlash.group.visible = true;
        muzzleFlash.group.rotation.z = Math.random() * Math.PI * 2;
        muzzleFlash.light.intensity = 18;
      } else {
        muzzleFlash.group.visible = false;
        muzzleFlash.light.intensity = 0;
      }

      ejector.update(dt);
      smoke.update(dt);
    },
  };
}

// =========================================================================================================================================
// WEAPON 03 — RH-45 TITAN 45MM AUTOMATED HEAVY AUTOCANNON (CSG 3-CHAMBER BRAKE + LONG-RECOIL HYDROPNEUMATIC RAMS + VERTICAL BREECHBLOCK!)
// =========================================================================================================================================
export function createTitanAutocannon(mats, worldFxRoot) {
  const root = new THREE.Group();
  root.name = "Weapon_RH45_TITAN";

  root.add(createTrunnionAdapter(mats, -0.22));

  const cradle = new THREE.Group();
  cradle.position.set(0, 0.2, 0);
  root.add(cradle);

  const barrelHeatMat = mats.bluedSteel.clone();
  barrelHeatMat.emissive = new THREE.Color("#ff4400");
  barrelHeatMat.emissiveIntensity = 0;

  // ── 1. Armored Chamfered Monolithic Cannon Cradle + Twin Lower Hydropneumatic Recoil Cylinders! ──
  const cradleBodyGeo = extrudePoly(
    [
      [-0.24, -0.2],
      [0.24, -0.2],
      [0.28, 0.08],
      [0.18, 0.24],
      [-0.18, 0.24],
      [-0.28, 0.08],
    ],
    1.18,
    0.025
  );
  const cradleMesh = new THREE.Mesh(cradleBodyGeo, mats.armorDeck);
  cradleMesh.position.set(0, 0, 0.12);
  cradle.add(cradleMesh);

  // Removable / Cutaway Armored Top Breech Shroud Hood
  const topShroud = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.68), mats.parkerized);
  topShroud.position.set(0, 0.24, -0.32);
  cradle.add(topShroud);

  // Twin Fixed Lower Hydropneumatic Recoil Cylinder Barrels Mounted Under Cradle
  for (const sx of [-0.14, 0.14]) {
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.96, 16), mats.parkerized);
    cyl.rotation.x = Math.PI * 0.5;
    cyl.position.set(sx, -0.14, 0.56);
    cradle.add(cyl);

    const endCap = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.08, 16), mats.machinedSteel);
    endCap.rotation.x = Math.PI * 0.5;
    endCap.position.set(sx, -0.14, 1.04);
    cradle.add(endCap);
  }

  // Twin Dual-Feed Drum Magazines (Left: APFSDS, Right: HE-Frag) + Armored Coaxial Sensor Pod!
  for (const sx of [-1, 1]) {
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.26, 20), mats.cannonDrum);
    drum.rotation.z = Math.PI * 0.5;
    drum.position.set(sx * 0.42, 0.02, -0.18);
    cradle.add(drum);

    const chute = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.24), mats.anodizedBlack);
    chute.position.set(sx * 0.28, 0.06, -0.18);
    cradle.add(chute);
  }

  // ── 2. LONG-RECOIL SLIDING BARREL + BORE EVACUATOR + CSG BREECH + CSG 3-CHAMBER ARTILLERY MUZZLE BRAKE (-0.34m TRAVEL!) ──
  const recoilingGroup = new THREE.Group();
  recoilingGroup.position.set(0, 0.06, 0);
  cradle.add(recoilingGroup);

  // Twin Polished Chrome Recoil Buffer Pistons (attached to recoiling barrel yoke, sliding inside fixed cylinders!)
  const recoilYoke = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.24, 0.14), mats.machinedSteel);
  recoilYoke.position.set(0, -0.08, 0.88);
  recoilingGroup.add(recoilYoke);
  for (const sx of [-0.14, 0.14]) {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.85, 12), mats.chrome);
    rod.rotation.x = Math.PI * 0.5;
    rod.position.set(sx, -0.2, 0.48);
    recoilingGroup.add(rod);
  }

  // CSG-SUBTRACTED Armored Rear Breech Ring Housing (Real Vertical Breechblock Channel + Rear Ejection Bore!)
  const breechOuter = new THREE.BoxGeometry(0.32, 0.3, 0.42);
  const breechCutters = [
    // Central 45mm rear chamber bore!
    {
      geometry: new THREE.CylinderGeometry(0.065, 0.065, 0.46, 14).rotateX(Math.PI * 0.5),
      matrix: null,
    },
    // Vertical sliding breechblock channel open at bottom/top!
    {
      geometry: new THREE.BoxGeometry(0.18, 0.36, 0.14),
      matrix: new THREE.Matrix4().makeTranslation(0, 0, -0.08),
    },
  ];
  const breechGeo = csgSubtractMany(breechOuter, breechCutters);
  const breechMesh = new THREE.Mesh(breechGeo, mats.machinedSteel);
  breechMesh.position.set(0, 0, -0.44);
  recoilingGroup.add(breechMesh);

  // REAL Vertical-Sliding Heavy Steel Breechblock (Drops Open at Full Recoil to Eject 45mm Shell!)
  const breechBlock = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 0.12), mats.chrome);
  breechBlock.position.set(0, 0, -0.52);
  recoilingGroup.add(breechBlock);

  // Visible Fresh 45mm Shell That Chambers Forward When Breech Is Open!
  const chamberRound = createCartridgeMesh(mats, 0.032, 0.22, 0.11);
  chamberRound.position.set(0, 0, -0.72);
  chamberRound.visible = false;
  recoilingGroup.add(chamberRound);

  // Stepped Tapered 2.35m Long 45mm Rifled Autocannon Barrel + Mid-Barrel Fume Extractor (Bore Evacuator)!
  const cPts = [
    new THREE.Vector2(0.092, -0.24),
    new THREE.Vector2(0.092, 0.38),
    new THREE.Vector2(0.072, 0.46),
    new THREE.Vector2(0.064, 0.96),
    new THREE.Vector2(0.105, 1.04), // Cylindrical fume extractor / bore evacuator bulge!
    new THREE.Vector2(0.105, 1.48),
    new THREE.Vector2(0.056, 1.54),
    new THREE.Vector2(0.048, 2.26),
    new THREE.Vector2(0.056, 2.28),
    new THREE.Vector2(0.028, 2.28),
    new THREE.Vector2(0.028, 2.1),
  ];
  const cannonBarrelGeo = new THREE.LatheGeometry(cPts, 20);
  cannonBarrelGeo.rotateX(Math.PI * 0.5);
  recoilingGroup.add(new THREE.Mesh(cannonBarrelGeo, barrelHeatMat));

  // Ventilated Thermal Shroud Collar Around Rear Barrel
  const thermalShroud = new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.102, 0.46, 12), mats.parkerized);
  thermalShroud.rotation.x = Math.PI * 0.5;
  thermalShroud.position.set(0, 0, 0.72);
  recoilingGroup.add(thermalShroud);

  // CSG-SUBTRACTED Monolithic 3-Chamber Trapezoidal Heavy Artillery Muzzle Brake!
  const mbBase = new THREE.BoxGeometry(0.19, 0.15, 0.46);
  const mbCutters = [
    // Central 45mm projectile bore!
    {
      geometry: new THREE.CylinderGeometry(0.034, 0.034, 0.52, 14).rotateX(Math.PI * 0.5),
      matrix: null,
    },
    // 3 deep transverse blast baffle chambers you can literally see clean through!
    {
      geometry: new THREE.BoxGeometry(0.24, 0.092, 0.085),
      matrix: new THREE.Matrix4().makeTranslation(0, 0, -0.12),
    },
    {
      geometry: new THREE.BoxGeometry(0.24, 0.092, 0.085),
      matrix: new THREE.Matrix4().makeTranslation(0, 0, 0.0),
    },
    {
      geometry: new THREE.BoxGeometry(0.24, 0.092, 0.085),
      matrix: new THREE.Matrix4().makeTranslation(0, 0, 0.12),
    },
  ];
  const mbGeo = csgSubtractMany(mbBase, mbCutters);
  const mbMesh = new THREE.Mesh(mbGeo, mats.anodizedBlack);
  mbMesh.position.set(0, 0, 2.48);
  recoilingGroup.add(mbMesh);

  // Rear Brass Shell Ejection Chute Anchor & Massive Multi-Port Muzzle Blast!
  const ejectChute = new THREE.Object3D();
  ejectChute.position.set(0, -0.02, -0.74);
  recoilingGroup.add(ejectChute);

  const muzzleFlash = createMuzzleFlashGroup(mats, 1.65, 3);
  muzzleFlash.group.position.set(0, 0, 2.7);
  recoilingGroup.add(muzzleFlash.group);

  const ejector = createShellEjector(worldFxRoot, mats, { radius: 0.032, length: 0.24, count: 24 });
  const smoke = createGunsmokeSystem(worldFxRoot);

  let cyclePhase = 0;
  let cycling = false;
  let burstLeft = 0;
  let barrelHeat = 0;
  let roundsFired = 0;
  let flashTime = 0;
  let ejectedThisCycle = false;

  const _wPos = new THREE.Vector3();
  const _wDir = new THREE.Vector3();
  const _wUp = new THREE.Vector3();

  function triggerCannonShot() {
    cycling = true;
    cyclePhase = 0;
    ejectedThisCycle = false;
    roundsFired++;
    flashTime = 0.075;
    barrelHeat = Math.min(1, barrelHeat + 0.12);

    root.updateMatrixWorld(true);
    muzzleFlash.group.getWorldPosition(_wPos);
    _wDir.set(0, 0, 1).transformDirection(cradle.matrixWorld);
    smoke.puff(_wPos, _wDir, 9, 5.2);
  }

  return {
    id: "weapon-titan45",
    name: "RH-45 TITAN 45mm Autocannon",
    subtitle: "CSG 3-Chamber Artillery Brake • -0.34m Long-Recoil Hydropneumatic Rams • Vertical Sliding Breechblock",
    specs: [
      ["Caliber / Rate", "45×310mm APFSDS • 160 RPM"],
      ["Action Type", "Long-Recoil Vertical Sliding Breech"],
      ["Boolean Features", "CSG 3-Chamber Brake & Breech Ring"],
      ["Recoil System", "Twin Chrome Hydropneumatic Rams"],
    ],
    fireModes: ["single", "burst", "auto"],
    root,
    setCutaway(on) {
      topShroud.material = on ? mats.cutawayGlass : mats.parkerized;
    },
    fireSingle() {
      if (!cycling) triggerCannonShot();
    },
    fireBurst() {
      burstLeft = 3;
      if (!cycling) {
        burstLeft--;
        triggerCannonShot();
      }
    },
    resetStats() {
      roundsFired = 0;
      barrelHeat = 0;
      cycling = false;
      cyclePhase = 0;
      burstLeft = 0;
      ejector.clear();
    },
    getTelemetry() {
      return {
        rpm: cycling ? 160 : 0,
        tempC: Math.round(28 + barrelHeat * 520),
        rounds: roundsFired,
        state: cycling
          ? cyclePhase < 0.25
            ? "LONG RECOIL"
            : cyclePhase < 0.65
              ? "BREECH OPEN"
              : "RECUPERATE"
          : "IN BATTERY",
      };
    },
    update(dt, controls) {
      if (!cycling) {
        if (controls.firing && controls.fireMode === "auto") {
          triggerCannonShot();
        } else if (burstLeft > 0) {
          burstLeft--;
          triggerCannonShot();
        }
      }

      if (cycling) {
        // 160 RPM = 2.67 shots/sec -> clearly visible long-recoil + breech drop + eject + reload!
        cyclePhase += dt * 2.65;

        // 0.00 .. 0.22: Violent high-energy recoil rearward (-0.34m) compressing chrome hydropneumatic rams!
        // 0.22 .. 0.62: Vertical breechblock drops open (-0.18m), ejects huge 45mm brass shell rearward, chambers fresh round!
        // 0.62 .. 1.00: Breech snaps shut & hydropneumatic recuperators drive barrel smoothly back into battery!
        let recoilZ = 0;
        let breechDrop = 0;
        chamberRound.visible = false;

        if (cyclePhase < 0.22) {
          const u = cyclePhase / 0.22;
          recoilZ = -0.34 * Math.sin(u * Math.PI * 0.5);
        } else if (cyclePhase < 0.65) {
          const u = (cyclePhase - 0.22) / 0.43;
          recoilZ = -0.34 * (1 - u * 0.3);
          breechDrop = -0.18 * Math.sin(u * Math.PI);

          if (!ejectedThisCycle && u > 0.12) {
            ejectedThisCycle = true;
            root.updateMatrixWorld(true);
            ejectChute.getWorldPosition(_wPos);
            _wDir.set(0, 0, 1).transformDirection(cradle.matrixWorld);
            _wUp.set(0, 1, 0).transformDirection(cradle.matrixWorld);
            const vel = _wDir.clone().multiplyScalar(-3.2).addScaledVector(_wUp, 0.9);
            ejector.eject(_wPos, vel);
          }

          if (u > 0.35 && u < 0.9) {
            chamberRound.visible = true;
            const loadU = (u - 0.35) / 0.55;
            chamberRound.position.z = -0.82 + loadU * 0.36;
          }
        } else {
          const u = Math.min(1, (cyclePhase - 0.65) / 0.35);
          const smooth = u * u * (3 - 2 * u);
          recoilZ = -0.238 * (1 - smooth);
          breechDrop = 0;
        }

        recoilingGroup.position.z = recoilZ;
        breechBlock.position.y = breechDrop;

        if (cyclePhase >= 1.0) {
          cycling = false;
          cyclePhase = 0;
          recoilingGroup.position.z = 0;
          breechBlock.position.y = 0;
          chamberRound.visible = false;
        }
      } else {
        barrelHeat = Math.max(0, barrelHeat - dt * 0.08);
      }

      barrelHeatMat.emissiveIntensity = Math.pow(barrelHeat, 1.8) * 3.0;

      if (flashTime > 0) {
        flashTime -= dt;
        muzzleFlash.group.visible = true;
        muzzleFlash.group.rotation.z = Math.random() * Math.PI * 2;
        const sc = 0.9 + Math.random() * 0.35;
        muzzleFlash.group.scale.set(sc, sc, sc);
        muzzleFlash.light.intensity = 28;
      } else {
        muzzleFlash.group.visible = false;
        muzzleFlash.light.intensity = 0;
      }

      ejector.update(dt);
      smoke.update(dt);
    },
  };
}
