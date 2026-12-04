import * as THREE from "three";
import { createPropGlowSprite } from "./PropMaterials.js";

/*==========================================================================================================================================
  SCI-FI PROP STUDIO — 3 AAA ANIMATED INDUSTRIAL / SCI-FI ROBOTS (HARD-SURFACE CAD DETAIL, ZERO CRUDE PRIMITIVES!)
    1. createKR9000WeldingCell     -> KR-9000 TITAN 6-Axis Heavy Plasma-Welding Arm + Exact Analytical IK + Clamped Titanium Hull Coupon Jig
    2. createAtlasMK4Quadruped     -> ATLAS-MK4 Heavy Industrial Quadruped Walker + 360° LiDAR + 4-DOF Dorsal Manipulator + Valve Inspection
    3. createMantisX7AssemblyDroid -> MANTIS-X7 Dual-Arm Tracked Maintenance Droid + Telescoping Mast + Synchronized Twin-Arm Assembly
==========================================================================================================================================*/

function extrudePoly(pts, depth, bevel = 0.025) {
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

function createCableTube(points, radius, mat) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  return new THREE.Mesh(new THREE.TubeGeometry(curve, 16, radius, 8, false), mat);
}

// Local high-density golden welding spark emitter for robots
function createLocalSparkSystem(parent) {
  const count = 180;
  const pos = new Float32Array(count * 3);
  const vel = Array.from({ length: count }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  for (let i = 0; i < count; i++) pos[i * 3 + 1] = -999;

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    map: createPropGlowSprite("spark"),
    size: 0.24,
    transparent: true,
    opacity: 0.96,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  parent.add(pts);

  let cursor = 0;
  function emit(x, y, z, nx, ny, nz, n = 6, speed = 3.5) {
    const arr = geo.attributes.position.array;
    for (let i = 0; i < n; i++) {
      const idx = cursor % count;
      cursor++;
      arr[idx * 3] = x + (Math.random() - 0.5) * 0.04;
      arr[idx * 3 + 1] = y + (Math.random() - 0.5) * 0.04;
      arr[idx * 3 + 2] = z + (Math.random() - 0.5) * 0.04;
      vel[idx] = {
        vx: (nx + (Math.random() - 0.5) * 1.2) * speed,
        vy: (ny + Math.random() * 0.8) * speed,
        vz: (nz + (Math.random() - 0.5) * 1.2) * speed,
        life: 0.35 + Math.random() * 0.45,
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
        v.vy -= 9.8 * dt;
        arr[i * 3] += v.vx * dt;
        arr[i * 3 + 1] += v.vy * dt;
        arr[i * 3 + 2] += v.vz * dt;
        if (arr[i * 3 + 1] < 0.04) {
          arr[i * 3 + 1] = 0.04;
          v.vy = Math.abs(v.vy) * 0.42;
          v.vx *= 0.8;
          v.vz *= 0.8;
        }
      } else {
        arr[i * 3 + 1] = -999;
      }
    }
    geo.attributes.position.needsUpdate = true;
  }

  return { emit, update };
}

// =========================================================================================================================================
// ROBOT 01 — KR-9000 TITAN HEAVY 6-AXIS PLASMA-WELDING ARM + CLAMPED TITANIUM HULL TEST COUPON JIG (EXACT IK!)
// =========================================================================================================================================
export function createKR9000WeldingCell(mats) {
  const root = new THREE.Group();
  root.name = "Robot_KR9000";

  // Exact analytical IK dimensions (1:1 metric studio scale)
  const baseY = 0.92;
  const shY = 0.58; // shoulder Y above baseYaw -> total shoulder Y = 1.50m
  const shZ = 0.22; // shoulder forward offset
  const L1 = 1.65; // lower boom length along +Y
  const L2 = 1.85; // forearm (1.28) + wrist/torch nozzle tip (0.57) along +Y

  // ── 1. Bolted Octagonal Turntable Base Plinth at Z = -0.85 ──
  const robotBase = new THREE.Group();
  robotBase.position.set(0, 0, -0.85);
  root.add(robotBase);

  const floorPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.16, 8), mats.darkArmor);
  floorPlate.position.set(0, 0.08, 0);
  robotBase.add(floorPlate);

  // 8 perimeter anchor bolts around base flange
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.1, 6), mats.chrome);
    bolt.position.set(Math.cos(a) * 0.86, 0.18, Math.sin(a) * 0.86);
    robotBase.add(bolt);
  }

  const hazardRing = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.82, 0.18, 24), mats.hazard);
  hazardRing.position.set(0, 0.25, 0);
  robotBase.add(hazardRing);

  const pedDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.7, 0.58, 20), mats.gunmetal);
  pedDrum.position.set(0, 0.62, 0);
  robotBase.add(pedDrum);

  const statusRingMat = new THREE.MeshStandardMaterial({
    color: "#22c55e",
    emissive: "#22c55e",
    emissiveIntensity: 3.6,
  });
  const statusRing = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.032, 10, 32), statusRingMat);
  statusRing.rotation.x = Math.PI * 0.5;
  statusRing.position.set(0, 0.88, 0);
  robotBase.add(statusRing);

  // ── AXIS 1: Sculpted Cast-Alloy Base Yaw Turret ──
  const baseYaw = new THREE.Group();
  baseYaw.position.set(0, baseY, 0);
  robotBase.add(baseYaw);

  const turretProfile = extrudePoly(
    [
      [-0.58, 0.0],
      [0.62, 0.0],
      [0.54, 0.72],
      [0.12, 0.82],
      [-0.48, 0.68],
    ],
    0.72,
    0.04
  );
  turretProfile.rotateY(Math.PI * 0.5);
  const turretMesh = new THREE.Mesh(turretProfile, mats.kukaRed);
  baseYaw.add(turretMesh);

  // Rear twin hydraulic accumulator cylinders & servo cooling fins
  const accum = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.82, 16), mats.darkArmor);
  accum.rotation.z = Math.PI * 0.5;
  accum.position.set(0, 0.36, -0.58);
  baseYaw.add(accum);

  // ── AXIS 2: Contoured Cast-Alloy Lower Boom (Link 1 along +Y = 1.65m) ──
  const shoulderPitch = new THREE.Group();
  shoulderPitch.position.set(0, shY, shZ);
  baseYaw.add(shoulderPitch);

  const shHub = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.96, 18), mats.darkArmor);
  shHub.rotation.z = Math.PI * 0.5;
  shoulderPitch.add(shHub);

  // Sculpted tapered cast crimson twin side cheeks (NOT plain boxes!)
  const cheekGeo = extrudePoly(
    [
      [-0.24, -0.18],
      [0.24, -0.18],
      [0.18, L1 + 0.14],
      [-0.18, L1 + 0.14],
    ],
    0.15,
    0.025
  );
  cheekGeo.rotateY(Math.PI * 0.5);

  for (const s of [-1, 1]) {
    const cheek = new THREE.Mesh(cheekGeo, mats.kukaRed);
    cheek.position.set(s * 0.28, 0, 0);
    shoulderPitch.add(cheek);

    // Recessed carbon-fiber stiffening web inlay + hydraulic counterbalance cylinder
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.75, 12), mats.gunmetal);
    barrel.position.set(s * 0.42, 0.38, -0.22);
    barrel.rotation.x = 0.14;
    shoulderPitch.add(barrel);

    const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.85, 10), mats.chrome);
    piston.position.set(s * 0.42, 0.92, -0.12);
    piston.rotation.x = 0.14;
    shoulderPitch.add(piston);
  }

  const innerWeb = new THREE.Mesh(new THREE.BoxGeometry(0.32, L1 * 0.8, 0.26), mats.carbon);
  innerWeb.position.set(0, L1 * 0.5, 0);
  shoulderPitch.add(innerWeb);

  // Braided black flex cable dress pack arching cleanly behind lower boom
  shoulderPitch.add(
    createCableTube(
      [
        [0.32, 0.12, -0.32],
        [0.52, 0.85, -0.52],
        [0.28, L1 - 0.1, -0.22],
      ],
      0.042,
      mats.rubber
    )
  );

  // ── AXIS 3: Planetary Elbow Gearbox + Tapered Forearm + 3-Axis Spherical Wrist + Plasma Torch (L2 = 1.85m along +Y) ──
  const elbowPitch = new THREE.Group();
  elbowPitch.position.set(0, L1, 0);
  shoulderPitch.add(elbowPitch);

  const elbowDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.82, 18), mats.darkArmor);
  elbowDrum.rotation.z = Math.PI * 0.5;
  elbowPitch.add(elbowDrum);

  const rearDrivePack = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.52, 14), mats.kukaRed);
  rearDrivePack.position.set(0, -0.36, -0.12);
  elbowPitch.add(rearDrivePack);

  const forearmLen = 1.28;
  const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.21, forearmLen, 16), mats.kukaRed);
  forearm.position.set(0, forearmLen * 0.5, 0);
  elbowPitch.add(forearm);

  const clampRing = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.19, 0.18, 16), mats.gunmetal);
  clampRing.position.set(0, 0.45, 0);
  elbowPitch.add(clampRing);

  elbowPitch.add(
    createCableTube(
      [
        [-0.22, 0.08, -0.22],
        [-0.32, 0.65, -0.18],
        [-0.12, forearmLen, -0.08],
      ],
      0.03,
      mats.rubber
    )
  );

  // ── AXIS 4/5/6: Spherical Gimbal Wrist + Dual-Shroud Plasma Welding Torch (y = 1.28 .. 1.85m) ──
  const wrist = new THREE.Group();
  wrist.position.set(0, forearmLen, 0);
  elbowPitch.add(wrist);

  wrist.add(new THREE.Mesh(new THREE.SphereGeometry(0.145, 16, 12), mats.darkArmor));

  const torchHead = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.3, 0.22), mats.gunmetal);
  torchHead.position.set(0, 0.18, 0);
  wrist.add(torchHead);

  // Optical seam-tracking micro-camera mounted on side of torch head
  const camPod = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.1), mats.yellowSolid);
  camPod.position.set(0.12, 0.24, 0.06);
  wrist.add(camPod);

  const copperNozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.068, 0.26, 12), mats.copper);
  copperNozzle.position.set(0, 0.44, 0);
  wrist.add(copperNozzle);

  const tipMarker = new THREE.Object3D();
  tipMarker.position.set(0, 0.57, 0);
  wrist.add(tipMarker);

  const arcSphere = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), mats.glowCyan);
  arcSphere.position.set(0, 0.57, 0);
  arcSphere.visible = false;
  wrist.add(arcSphere);

  const arcLight = new THREE.PointLight(0x70e0ff, 0, 8, 1.5);
  arcLight.position.set(0, 0.6, 0);
  wrist.add(arcLight);

  const laserCone = new THREE.Mesh(
    new THREE.ConeGeometry(0.32, 1.2, 16, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0x22ff88,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  laserCone.rotation.x = Math.PI;
  laserCone.position.set(0, 0.57 + 0.6, 0);
  laserCone.visible = false;
  wrist.add(laserCone);

  // ── 2. Clamped Sculpted Titanium Aerospace Rib Welding Fixture Table (Z = +1.35m) ──
  const jig = new THREE.Group();
  jig.position.set(0, 0, 1.35);
  root.add(jig);

  const tableBase = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.85, 0.95), mats.darkArmor);
  tableBase.position.set(0, 0.425, 0);
  jig.add(tableBase);
  const tableTop = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 1.05), mats.grate);
  tableTop.position.set(0, 0.9, 0);
  jig.add(tableTop);

  // Sculpted angled aerospace titanium hull-rib test coupon clamped securely on jig!
  const couponProfile = extrudePoly(
    [
      [-0.9, 0.0],
      [0.9, 0.0],
      [0.75, 1.05],
      [-0.75, 1.05],
    ],
    0.16,
    0.025
  );
  const coupon = new THREE.Mesh(couponProfile, mats.titanium);
  coupon.position.set(0, 0.95, 0);
  coupon.rotation.x = -0.22; // Angled slightly toward robot for realistic weld access
  jig.add(coupon);

  // 2 yellow pneumatic hold-down toggle clamps gripping the titanium coupon
  for (const sx of [-0.72, 0.72]) {
    const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.34, 0.38), mats.yellowSolid);
    clamp.position.set(sx, 1.08, 0.08);
    jig.add(clamp);
  }

  // Glowing molten weld hotspot directly on the titanium coupon seam!
  const weldHotspot = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), mats.moltenHotspot);
  weldHotspot.visible = false;
  root.add(weldHotspot);

  const sparks = createLocalSparkSystem(root);

  function solveIK(wx, wy, wz) {
    // Convert world target to robotBase local space
    const lx = wx - robotBase.position.x;
    const ly = wy - robotBase.position.y;
    const lz = wz - robotBase.position.z;

    const yaw = Math.atan2(lx, lz);
    const horiz = Math.hypot(lx, lz);
    const tz = horiz - shZ;
    const ty = ly - (baseY + shY);

    const r = Math.max(Math.abs(L1 - L2) + 0.15, Math.min(L1 + L2 - 0.04, Math.hypot(tz, ty)));
    const cosB = Math.max(-1, Math.min(1, (r * r - L1 * L1 - L2 * L2) / (2 * L1 * L2)));
    const beta = Math.acos(cosB);
    const gamma = Math.atan2(tz, ty);
    const delta = Math.atan2(L2 * Math.sin(beta), L1 + L2 * Math.cos(beta));
    const alpha = gamma - delta;

    baseYaw.rotation.y = yaw;
    shoulderPitch.rotation.x = alpha;
    elbowPitch.rotation.x = beta;
  }

  let mode = "weld"; // "weld" | "overdrive" | "inspect" | "park"

  return {
    id: "robot-kr9000",
    category: "Robot",
    name: "KR-9000 TITAN 6-Axis Plasma Welder",
    subtitle: "Cast-Alloy 6-DOF Arm • Exact Analytical IK • Active Titanium Rib Seam Welding Cell",
    specs: [
      ["Payload / Reach", "650 kg • 3.50 m Envelope"],
      ["Kinematics", "6-DOF + Dual Hydraulic Assist"],
      ["End Effector", "Dual-Shroud Plasma + Seam Cam"],
      ["Workpiece", "Clamped Titanium Hull Rib Jig"],
    ],
    actions: [
      { id: "weld", label: "Auto Weld Seam" },
      { id: "overdrive", label: "Plasma Overdrive" },
      { id: "inspect", label: "Laser Scan" },
      { id: "park", label: "Park Posture" },
    ],
    hasScrub: false,
    setAction(act) {
      mode = act;
    },
    root,
    update(dt, elapsed) {
      if (mode === "park") {
        statusRingMat.color.setHex(0xf59e0b);
        statusRingMat.emissive.setHex(0xf59e0b);
        solveIK(0, 1.85, -0.15);
        arcSphere.visible = false;
        arcLight.intensity = 0;
        weldHotspot.visible = false;
        laserCone.visible = false;
      } else if (mode === "inspect") {
        statusRingMat.color.setHex(0x22ff88);
        statusRingMat.emissive.setHex(0x22ff88);
        const sx = Math.sin(elapsed * 1.1) * 0.65;
        const sy = 1.65 + Math.cos(elapsed * 1.6) * 0.25;
        solveIK(sx, sy, 0.58);
        arcSphere.visible = false;
        arcLight.intensity = 0;
        weldHotspot.visible = false;
        laserCone.visible = true;
      } else {
        const fast = mode === "overdrive";
        statusRingMat.color.setHex(fast ? 0x38bdf8 : 0x22c55e);
        statusRingMat.emissive.setHex(fast ? 0x38bdf8 : 0x22c55e);
        laserCone.visible = false;

        // Trace exact glowing weld seam across the angled titanium test coupon face (z ≈ 1.25 - (y-0.95)*tan(0.22))
        const spd = fast ? 1.8 : 0.78;
        const tx = Math.sin(elapsed * spd) * 0.62;
        const ty = 1.48 + Math.sin(elapsed * spd * 2.0) * 0.26;
        const tz = 1.26 - (ty - 0.95) * Math.tan(0.22);

        solveIK(tx, ty, tz);
        const flicker = Math.random() > 0.14;
        arcSphere.visible = flicker;
        arcLight.intensity = flicker ? (fast ? 18 : 11) : 0;
        weldHotspot.visible = true;
        weldHotspot.position.set(tx, ty, tz - 0.015);

        if (flicker && Math.random() < (fast ? 0.95 : 0.65)) {
          sparks.emit(tx, ty, tz - 0.02, 0, 0.35, -1.0, fast ? 10 : 5, fast ? 4.5 : 3.2);
        }
      }
      sparks.update(dt);
    },
  };
}

// =========================================================================================================================================
// ROBOT 02 — ATLAS-MK4 HEAVY INDUSTRIAL QUADRUPED INSPECTION & UTILITY WALKER (4× 3-DOF LEGS + 360° LIDAR + DORSAL ARM!)
// =========================================================================================================================================
export function createAtlasMK4Quadruped(mats) {
  const root = new THREE.Group();
  root.name = "Robot_ATLASMK4";

  // ── 1. Industrial Floor Valve Inspection Target Placed Ahead of Robot (Z = +1.35m) ──
  const valveProp = new THREE.Group();
  valveProp.position.set(0, 0, 1.35);
  root.add(valveProp);

  const valvePlinth = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.22, 8), mats.darkArmor);
  valvePlinth.position.set(0, 0.11, 0);
  valveProp.add(valvePlinth);
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.56, 14), mats.gunmetal);
  pipe.position.set(0, 0.44, 0);
  valveProp.add(pipe);
  const valveWheel = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.032, 10, 20), mats.kukaRed);
  valveWheel.rotation.x = Math.PI * 0.5;
  valveWheel.position.set(0, 0.72, 0);
  valveProp.add(valveWheel);

  // ── 2. Sculpted Faceted Armored Quadruped Chassis ──
  const body = new THREE.Group();
  body.position.set(0, 1.05, -0.2);
  root.add(body);

  // Extruded angular side-profile armored carapace
  const chassisGeo = extrudePoly(
    [
      [-0.86, -0.18],
      [0.92, -0.18],
      [1.06, 0.04],
      [0.84, 0.24],
      [-0.78, 0.24],
      [-0.98, 0.06],
    ],
    0.58,
    0.035
  );
  chassisGeo.rotateY(Math.PI * 0.5);
  const chassisMesh = new THREE.Mesh(chassisGeo, mats.yellowCoat);
  body.add(chassisMesh);

  // Dorsal carbon-fiber electronics deck + rear cooling heatsink fins
  const topDeck = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.08, 1.48), mats.carbon);
  topDeck.position.set(0, 0.27, 0);
  body.add(topDeck);

  for (let i = -3; i <= 3; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.14, 0.32), mats.gunmetal);
    fin.position.set(i * 0.065, 0.12, -0.88);
    body.add(fin);
  }

  // Side removable battery pack bays with live 4-segment green LED charge strips!
  const statusLedMat = new THREE.MeshStandardMaterial({
    color: "#4ade80",
    emissive: "#22c55e",
    emissiveIntensity: 3.8,
  });
  for (const sx of [-1, 1]) {
    const batt = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.68), mats.darkArmor);
    batt.position.set(sx * 0.31, 0.02, -0.05);
    body.add(batt);

    for (let k = 0; k < 4; k++) {
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 0.09), statusLedMat);
      seg.position.set(sx * 0.355, 0.06, -0.24 + k * 0.14);
      body.add(seg);
    }

    // Safety roll-bar grab handles
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.65, 8), mats.chrome);
    handle.rotation.x = Math.PI * 0.5;
    handle.position.set(sx * 0.26, 0.34, -0.45);
    body.add(handle);
  }

  // Front armored optical stereo sensor visor + twin bright white LED headlamps
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.16, 0.14), mats.glassDark);
  visor.position.set(0, 0.04, 1.02);
  body.add(visor);
  for (const sx of [-0.15, 0.15]) {
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.05, 12), mats.glowWhite);
    lamp.rotation.x = Math.PI * 0.5;
    lamp.position.set(sx, 0.04, 1.08);
    body.add(lamp);
  }

  // Spinning 360° Multi-Spectral LiDAR Sensor Turret on rear dorsal spine!
  const lidarTurret = new THREE.Group();
  lidarTurret.position.set(0, 0.38, -0.48);
  body.add(lidarTurret);
  lidarTurret.add(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.16, 16), mats.darkArmor));
  const lidarLens = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 16), mats.glassDark);
  lidarLens.position.set(0, 0.04, 0);
  lidarTurret.add(lidarLens);
  const lidarRing = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.015, 8, 24), mats.glowCyan);
  lidarRing.rotation.x = Math.PI * 0.5;
  lidarRing.position.set(0, 0.04, 0);
  lidarTurret.add(lidarRing);

  // ── 3. Dorsal 4-DOF Articulated Utility Manipulator Arm with Parallel Gripper & Scanner! ──
  const armYaw = new THREE.Group();
  armYaw.position.set(0, 0.31, 0.42);
  body.add(armYaw);
  armYaw.add(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.14, 16), mats.gunmetal));

  const armUpper = new THREE.Group();
  armUpper.position.set(0, 0.1, 0);
  armYaw.add(armUpper);
  const upperTube = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.58, 0.14), mats.darkArmor);
  upperTube.position.set(0, 0.29, 0);
  armUpper.add(upperTube);

  const armFore = new THREE.Group();
  armFore.position.set(0, 0.58, 0);
  armUpper.add(armFore);
  armFore.add(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.16, 12), mats.yellowSolid).rotateZ(Math.PI * 0.5));
  const foreTube = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.062, 0.56, 12), mats.titanium);
  foreTube.position.set(0, 0.28, 0);
  armFore.add(foreTube);

  // Dual articulated parallel gripper jaws + green diagnostic laser cone
  const jawLeft = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.22, 0.06), mats.chrome);
  jawLeft.position.set(-0.07, 0.66, 0);
  armFore.add(jawLeft);
  const jawRight = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.22, 0.06), mats.chrome);
  jawRight.position.set(0.07, 0.66, 0);
  armFore.add(jawRight);

  const armLaser = new THREE.Mesh(
    new THREE.ConeGeometry(0.18, 0.72, 14, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0x22ff88,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  armLaser.rotation.x = Math.PI;
  armLaser.position.set(0, 0.65 + 0.36, 0);
  armLaser.visible = false;
  armFore.add(armLaser);

  // ── 4. 4 Identical Hyper-Detailed 3-DOF Articulated Quadruped Legs! ──
  const femurLen = 0.58;
  const tibiaLen = 0.62;
  const femurGeo = extrudePoly(
    [
      [-0.085, 0.08],
      [0.085, 0.08],
      [0.06, -femurLen - 0.04],
      [-0.06, -femurLen - 0.04],
    ],
    0.1,
    0.018
  );
  femurGeo.rotateY(Math.PI * 0.5);

  const legs = [];
  const legDefs = [
    { name: "FL", sx: -1, sz: 1, phase: 0 },
    { name: "FR", sx: 1, sz: 1, phase: Math.PI },
    { name: "RL", sx: -1, sz: -1, phase: Math.PI },
    { name: "RR", sx: 1, sz: -1, phase: 0 },
  ];

  for (const ld of legDefs) {
    // Hip abduction drum bolted onto flank of chassis
    const hipMount = new THREE.Group();
    hipMount.position.set(ld.sx * 0.34, -0.02, ld.sz * 0.68);
    body.add(hipMount);

    const abdDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.24, 16), mats.darkArmor);
    abdDrum.rotation.x = Math.PI * 0.5;
    hipMount.add(abdDrum);

    // Hip pitch planetary servo housing
    const hipPitch = new THREE.Group();
    hipPitch.position.set(ld.sx * 0.14, 0, 0);
    hipMount.add(hipPitch);

    const servoDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.16, 16), mats.gunmetal);
    servoDrum.rotation.z = Math.PI * 0.5;
    hipPitch.add(servoDrum);

    const accentRing = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.018, 8, 18), mats.yellowSolid);
    accentRing.rotation.y = Math.PI * 0.5;
    accentRing.position.set(ld.sx * 0.085, 0, 0);
    hipPitch.add(accentRing);

    // Sculpted upper femur + chrome hydraulic damper piston
    const femurMesh = new THREE.Mesh(femurGeo, mats.carbon);
    hipPitch.add(femurMesh);

    const damper = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.42, 10), mats.chrome);
    damper.position.set(0, -0.28, -0.09);
    hipPitch.add(damper);

    // Knee pitch actuator + tapered titanium shin tibia + rubberized cleated footpad
    const kneePitch = new THREE.Group();
    kneePitch.position.set(0, -femurLen, 0);
    hipPitch.add(kneePitch);

    const kneeJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.16, 14), mats.darkArmor);
    kneeJoint.rotation.z = Math.PI * 0.5;
    kneePitch.add(kneeJoint);

    const tibia = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.036, tibiaLen, 12), mats.titanium);
    tibia.position.set(0, -tibiaLen * 0.5, 0);
    kneePitch.add(tibia);

    const footPad = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 10), mats.rubber);
    footPad.scale.set(1.15, 0.72, 1.35);
    footPad.position.set(0, -tibiaLen, 0);
    kneePitch.add(footPad);

    legs.push({ ...ld, hipMount, hipPitch, kneePitch });
  }

  let mode = "trot"; // "trot" | "inspect" | "crouch"

  return {
    id: "robot-atlas",
    category: "Robot",
    name: "ATLAS-MK4 Heavy Quadruped Walker",
    subtitle: "4× 3-DOF Articulated Legs • 360° LiDAR Dome • 4-DOF Dorsal Manipulator & Valve Inspection",
    specs: [
      ["Locomotion", "12-DOF Diagonal-Pair Trot Gait"],
      ["Payload Deck", "4-DOF Dorsal Manipulator + Gripper"],
      ["Perception", "360° LiDAR + Stereo Optical Visor"],
      ["Power System", "Dual Hot-Swap Li-Solid Cells"],
    ],
    actions: [
      { id: "trot", label: "Patrol Trot" },
      { id: "inspect", label: "Inspect Valve" },
      { id: "crouch", label: "Standby Crouch" },
    ],
    hasScrub: false,
    setAction(act) {
      mode = act;
    },
    root,
    update(dt, elapsed) {
      lidarTurret.rotation.y += dt * 4.5;

      if (mode === "trot") {
        statusLedMat.color.setHex(0x4ade80);
        statusLedMat.emissive.setHex(0x22c55e);
        armLaser.visible = false;

        // Smooth balanced quadruped trot gait!
        const freq = 5.2;
        body.position.y = 1.04 + Math.abs(Math.sin(elapsed * freq)) * 0.045;
        body.rotation.x = Math.sin(elapsed * freq) * 0.025;
        body.rotation.z = Math.cos(elapsed * freq * 0.5) * 0.02;

        for (const leg of legs) {
          const ph = elapsed * freq + leg.phase;
          const swing = Math.sin(ph);
          const lift = Math.max(0, Math.cos(ph));
          leg.hipPitch.rotation.x = -0.34 + swing * 0.34;
          leg.kneePitch.rotation.x = 0.72 + lift * 0.42 - swing * 0.14;
        }

        // Fold dorsal utility arm neatly over chassis during patrol trot
        armYaw.rotation.y += (0 - armYaw.rotation.y) * Math.min(1, dt * 6);
        armUpper.rotation.x += (-0.95 - armUpper.rotation.x) * Math.min(1, dt * 6);
        armFore.rotation.x += (2.15 - armFore.rotation.x) * Math.min(1, dt * 6);
        jawLeft.position.x = -0.055;
        jawRight.position.x = 0.055;
      } else if (mode === "inspect") {
        statusLedMat.color.setHex(0x38bdf8);
        statusLedMat.emissive.setHex(0x0ea5e9);
        armLaser.visible = true;

        // Kneel forward into stable inspection posture aimed directly at floor valve manifold!
        body.position.y += (0.86 - body.position.y) * Math.min(1, dt * 5);
        body.rotation.x += (0.12 - body.rotation.x) * Math.min(1, dt * 5);
        body.rotation.z += (0 - body.rotation.z) * Math.min(1, dt * 5);

        for (const leg of legs) {
          const targetHip = leg.sz > 0 ? -0.68 : -0.45;
          const targetKnee = leg.sz > 0 ? 1.32 : 0.96;
          leg.hipPitch.rotation.x += (targetHip - leg.hipPitch.rotation.x) * Math.min(1, dt * 6);
          leg.kneePitch.rotation.x += (targetKnee - leg.kneePitch.rotation.x) * Math.min(1, dt * 6);
        }

        // Extend dorsal manipulator forward over valve wheel & cycle parallel gripper jaws!
        armYaw.rotation.y = Math.sin(elapsed * 1.4) * 0.24;
        armUpper.rotation.x += (0.85 - armUpper.rotation.x) * Math.min(1, dt * 5);
        armFore.rotation.x += (1.15 + Math.sin(elapsed * 2.2) * 0.12 - armFore.rotation.x) * Math.min(1, dt * 5);
        const grip = 0.045 + (0.5 + 0.5 * Math.sin(elapsed * 3.5)) * 0.045;
        jawLeft.position.x = -grip;
        jawRight.position.x = grip;
        valveWheel.rotation.y = Math.sin(elapsed * 1.2) * 0.6;
      } else {
        // Compact Standby Crouch
        statusLedMat.color.setHex(0xfde047);
        statusLedMat.emissive.setHex(0xf59e0b);
        armLaser.visible = false;

        body.position.y += (0.48 - body.position.y) * Math.min(1, dt * 5);
        body.rotation.x += (0 - body.rotation.x) * Math.min(1, dt * 5);
        body.rotation.z += (0 - body.rotation.z) * Math.min(1, dt * 5);

        for (const leg of legs) {
          leg.hipPitch.rotation.x += (-1.12 - leg.hipPitch.rotation.x) * Math.min(1, dt * 6);
          leg.kneePitch.rotation.x += (2.18 - leg.kneePitch.rotation.x) * Math.min(1, dt * 6);
        }
        armYaw.rotation.y += (0 - armYaw.rotation.y) * Math.min(1, dt * 5);
        armUpper.rotation.x += (-1.15 - armUpper.rotation.x) * Math.min(1, dt * 5);
        armFore.rotation.x += (2.35 - armFore.rotation.x) * Math.min(1, dt * 5);
      }
    },
  };
}

// =========================================================================================================================================
// ROBOT 03 — MANTIS-X7 DUAL-ARM TRACKED MAINTENANCE & MICRO-ASSEMBLY DROID (CATERPILLAR TREADS + TELESCOPING MAST + TWIN ARMS!)
// =========================================================================================================================================
export function createMantisX7AssemblyDroid(mats) {
  const root = new THREE.Group();
  root.name = "Robot_MANTISX7";

  // ── 1. Heavy Dual-Tread Tracked Chassis Base (Real Road Wheels, Drive Sprockets & Individual Track Pads!) ──
  const chassis = new THREE.Group();
  root.add(chassis);

  const lowerTub = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.42, 1.72), mats.darkArmor);
  lowerTub.position.set(0, 0.42, 0);
  chassis.add(lowerTub);

  const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.18, 0.16), mats.hazard);
  frontBumper.position.set(0, 0.34, 0.92);
  chassis.add(frontBumper);

  const treadWheels = [];
  for (const sx of [-1, 1]) {
    const tx = sx * 0.74;
    // Armored yellow top fender skirt above each caterpillar track
    const fender = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.1, 1.98), mats.yellowCoat);
    fender.position.set(tx, 0.68, 0);
    chassis.add(fender);

    // Side track suspension beam
    const bogieBeam = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 1.56), mats.gunmetal);
    bogieBeam.position.set(tx, 0.34, 0);
    chassis.add(bogieBeam);

    // 5 Road Wheels & Drive Sprockets per side!
    for (const wz of [-0.74, -0.37, 0.0, 0.37, 0.74]) {
      const r = Math.abs(wz) > 0.6 ? 0.25 : 0.2;
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.34, 14), mats.gunmetal);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(tx, Math.abs(wz) > 0.6 ? 0.34 : 0.26, wz);
      chassis.add(wheel);

      const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.45, r * 0.45, 0.38, 6), mats.yellowSolid);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.copy(wheel.position);
      chassis.add(hub);
      treadWheels.push(wheel);
    }

    // Molded dark rubber track belt loop + individual top/bottom grouser cleats!
    const topBelt = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.06, 1.52), mats.rubber);
    topBelt.position.set(tx, 0.58, 0);
    chassis.add(topBelt);
    const botBelt = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.06, 1.52), mats.rubber);
    botBelt.position.set(tx, 0.04, 0);
    chassis.add(botBelt);

    for (let z = -0.68; z <= 0.68; z += 0.17) {
      const cleatB = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.035, 0.07), mats.darkArmor);
      cleatB.position.set(tx, 0.02, z);
      chassis.add(cleatB);
      const cleatT = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.035, 0.07), mats.darkArmor);
      cleatT.position.set(tx, 0.61, z);
      chassis.add(cleatT);
    }
  }

  // ── 2. Telescoping Hydraulic Central Pedestal Mast (Elevates Smoothly!) ──
  const mastBase = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.4, 0.55, 16), mats.gunmetal);
  mastBase.position.set(0, 0.88, -0.1);
  chassis.add(mastBase);

  const torsoLift = new THREE.Group();
  torsoLift.position.set(0, 1.45, -0.1);
  chassis.add(torsoLift);

  // Twin polished chrome vertical guide rods sliding into mastBase
  for (const sx of [-0.22, 0.22]) {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.25, 12), mats.chrome);
    rod.position.set(sx, -0.45, 0);
    torsoLift.add(rod);
  }

  // Sculpted Armored Torso Core (White Ceramic + Gunmetal Chassis + Glowing Cyan Status Core!)
  const torsoGeo = extrudePoly(
    [
      [-0.44, 0.0],
      [0.44, 0.0],
      [0.58, 0.68],
      [0.36, 0.92],
      [-0.36, 0.92],
      [-0.58, 0.68],
    ],
    0.58,
    0.04
  );
  const torsoCore = new THREE.Mesh(torsoGeo, mats.whiteCeramic);
  torsoLift.add(torsoCore);

  const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.52, 0.14), mats.darkArmor);
  chestPlate.position.set(0, 0.48, 0.31);
  torsoLift.add(chestPlate);

  const chestStrip = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.08, 0.06), mats.glowCyan);
  chestStrip.position.set(0, 0.64, 0.38);
  torsoLift.add(chestStrip);

  // ── 3. Articulated 2-Axis Optical Sensor Head (Stereo Telephoto Lenses + Laser Rangefinder!) ──
  const headYaw = new THREE.Group();
  headYaw.position.set(0, 0.96, 0.05);
  torsoLift.add(headYaw);
  headYaw.add(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.18, 12), mats.gunmetal));

  const headPitch = new THREE.Group();
  headPitch.position.set(0, 0.18, 0);
  headYaw.add(headPitch);

  const headHousing = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.24, 0.34), mats.whiteCeramic);
  headPitch.add(headHousing);

  const faceVisor = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.15, 0.08), mats.glassDark);
  faceVisor.position.set(0, 0.01, 0.16);
  headPitch.add(faceVisor);

  // Dual glowing cyan optical telephoto camera eyes
  for (const sx of [-0.11, 0.11]) {
    const eyeRing = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.012, 8, 18), mats.glowCyan);
    eyeRing.position.set(sx, 0.01, 0.21);
    headPitch.add(eyeRing);
  }

  const headLaser = new THREE.Mesh(
    new THREE.ConeGeometry(0.24, 1.5, 16, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  headLaser.rotation.x = -Math.PI * 0.5;
  headLaser.position.set(0, 0, 0.2 + 0.75);
  headLaser.visible = false;
  headPitch.add(headLaser);

  // ── 4. LEFT ARM — Heavy 5-DOF Manipulator with 3-Jaw Hydraulic Vice-Clamp Holding an Aerospace Actuator Core! ──
  const leftShoulder = new THREE.Group();
  leftShoulder.position.set(-0.62, 0.68, 0.04);
  torsoLift.add(leftShoulder);
  leftShoulder.add(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.22, 16), mats.darkArmor).rotateZ(Math.PI * 0.5));

  const leftUpper = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.68, 0.18), mats.yellowCoat);
  leftUpper.position.set(-0.08, -0.34, 0);
  leftShoulder.add(leftUpper);

  const leftElbow = new THREE.Group();
  leftElbow.position.set(-0.08, -0.68, 0);
  leftShoulder.add(leftElbow);
  leftElbow.add(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.2, 14), mats.gunmetal).rotateZ(Math.PI * 0.5));

  const leftFore = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.095, 0.62, 14), mats.titanium);
  leftFore.position.set(0, -0.31, 0);
  leftElbow.add(leftFore);

  // 3-Jaw Parallel Hydraulic Gripper holding a machined Cylindrical Aerospace Thruster-Valve Workpiece!
  const leftWrist = new THREE.Group();
  leftWrist.position.set(0, -0.64, 0);
  leftElbow.add(leftWrist);
  leftWrist.add(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.1, 14), mats.darkArmor));

  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.24, 0.06), mats.chrome);
    jaw.position.set(Math.cos(a) * 0.13, -0.14, Math.sin(a) * 0.13);
    leftWrist.add(jaw);
  }

  // Real physical aerospace actuator core workpiece gripped cleanly by the 3 jaws!
  const workpiece = new THREE.Group();
  workpiece.position.set(0, -0.22, 0);
  leftWrist.add(workpiece);
  workpiece.add(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.26, 12), mats.brass));
  workpiece.add(new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.028, 8, 16), mats.gunmetal).rotateX(Math.PI * 0.5));

  // ── 5. RIGHT ARM — Precision 5-DOF Rotary Torque-Driver & Micro-Plasma Spot Welder! ──
  const rightShoulder = new THREE.Group();
  rightShoulder.position.set(0.62, 0.68, 0.04);
  torsoLift.add(rightShoulder);
  rightShoulder.add(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.22, 16), mats.darkArmor).rotateZ(Math.PI * 0.5));

  const rightUpper = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.68, 0.18), mats.yellowCoat);
  rightUpper.position.set(0.08, -0.34, 0);
  rightShoulder.add(rightUpper);

  const rightElbow = new THREE.Group();
  rightElbow.position.set(0.08, -0.68, 0);
  rightShoulder.add(rightElbow);
  rightElbow.add(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.2, 14), mats.gunmetal).rotateZ(Math.PI * 0.5));

  const rightFore = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.095, 0.62, 14), mats.titanium);
  rightFore.position.set(0, -0.31, 0);
  rightElbow.add(rightFore);

  const torqueTool = new THREE.Group();
  torqueTool.position.set(0, -0.64, 0);
  rightElbow.add(torqueTool);
  torqueTool.add(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.18, 12), mats.kukaRed));

  const rotaryBit = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.055, 0.24, 6), mats.copper);
  rotaryBit.position.set(0, -0.18, 0);
  torqueTool.add(rotaryBit);

  const spotFlash = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), mats.glowCyan);
  spotFlash.position.set(0, -0.31, 0);
  spotFlash.visible = false;
  torqueTool.add(spotFlash);

  const sparks = createLocalSparkSystem(root);
  const _flashWorld = new THREE.Vector3();

  let mode = "assemble"; // "assemble" | "scan" | "stow"

  return {
    id: "robot-mantis",
    category: "Robot",
    name: "MANTIS-X7 Dual-Arm Assembly Droid",
    subtitle: "Tracked Heavy Base • Telescoping Torso • Synchronized 3-Jaw Clamp + Rotary Spot-Welder",
    specs: [
      ["Mobility", "Dual-Tread Heavy Suspension"],
      ["Elevation", "Telescoping Dual-Rod Mast (+0.6m)"],
      ["Left Arm", "5-DOF 3-Jaw Hydraulic Vice Gripper"],
      ["Right Arm", "5-DOF Rotary Torque + Spot Welder"],
    ],
    actions: [
      { id: "assemble", label: "Assemble Core" },
      { id: "scan", label: "Elevate & Scan" },
      { id: "stow", label: "Compact Stow" },
    ],
    hasScrub: false,
    setAction(act) {
      mode = act;
    },
    root,
    update(dt, elapsed) {
      if (mode === "assemble") {
        headLaser.visible = false;
        torsoLift.position.y += (1.52 - torsoLift.position.y) * Math.min(1, dt * 4);
        headYaw.rotation.y = Math.sin(elapsed * 0.9) * 0.14;
        headPitch.rotation.x = 0.42;

        // Left arm holds & rotates the brass aerospace actuator core steadily in front of chest
        leftShoulder.rotation.x = -0.78;
        leftShoulder.rotation.z = 0.22;
        leftElbow.rotation.x = -0.95;
        leftElbow.rotation.z = 0.34;
        leftWrist.rotation.y = elapsed * 0.65;

        // Right arm engages workpiece rhythmically, spinning its rotary driver & firing spot-welds!
        const pulse = 0.5 + 0.5 * Math.sin(elapsed * 2.4);
        rightShoulder.rotation.x = -0.82;
        rightShoulder.rotation.z = -0.22;
        rightElbow.rotation.x = -0.98 + (1 - pulse) * 0.18;
        rightElbow.rotation.z = -0.34;
        rotaryBit.rotation.y += dt * 14.0;

        const welding = pulse > 0.72 && Math.random() > 0.25;
        spotFlash.visible = welding;
        if (welding) {
          root.updateMatrixWorld(true);
          spotFlash.getWorldPosition(_flashWorld);
          root.worldToLocal(_flashWorld);
          sparks.emit(_flashWorld.x, _flashWorld.y, _flashWorld.z, 0.3, 0.4, 0.8, 5, 2.8);
        }
      } else if (mode === "scan") {
        spotFlash.visible = false;
        headLaser.visible = true;
        // Elevate torso & roll caterpillar track wheels smoothly while sweeping optical head!
        torsoLift.position.y += (1.92 - torsoLift.position.y) * Math.min(1, dt * 3);
        headYaw.rotation.y = Math.sin(elapsed * 1.1) * 0.72;
        headPitch.rotation.x = 0.12 + Math.sin(elapsed * 0.7) * 0.12;

        for (const w of treadWheels) w.rotation.x += dt * 2.8;

        leftShoulder.rotation.x += (-0.35 - leftShoulder.rotation.x) * Math.min(1, dt * 5);
        leftShoulder.rotation.z += (0.05 - leftShoulder.rotation.z) * Math.min(1, dt * 5);
        leftElbow.rotation.x += (-0.65 - leftElbow.rotation.x) * Math.min(1, dt * 5);
        leftElbow.rotation.z += (0 - leftElbow.rotation.z) * Math.min(1, dt * 5);

        rightShoulder.rotation.x += (-0.35 - rightShoulder.rotation.x) * Math.min(1, dt * 5);
        rightShoulder.rotation.z += (-0.05 - rightShoulder.rotation.z) * Math.min(1, dt * 5);
        rightElbow.rotation.x += (-0.65 - rightElbow.rotation.x) * Math.min(1, dt * 5);
        rightElbow.rotation.z += (0 - rightElbow.rotation.z) * Math.min(1, dt * 5);
      } else {
        // Compact Transit Stow
        spotFlash.visible = false;
        headLaser.visible = false;
        torsoLift.position.y += (1.18 - torsoLift.position.y) * Math.min(1, dt * 4);
        headYaw.rotation.y += (0 - headYaw.rotation.y) * Math.min(1, dt * 5);
        headPitch.rotation.x += (0.28 - headPitch.rotation.x) * Math.min(1, dt * 5);

        leftShoulder.rotation.x += (0.15 - leftShoulder.rotation.x) * Math.min(1, dt * 5);
        leftShoulder.rotation.z += (0.06 - leftShoulder.rotation.z) * Math.min(1, dt * 5);
        leftElbow.rotation.x += (-1.85 - leftElbow.rotation.x) * Math.min(1, dt * 5);
        leftElbow.rotation.z += (0.1 - leftElbow.rotation.z) * Math.min(1, dt * 5);

        rightShoulder.rotation.x += (0.15 - rightShoulder.rotation.x) * Math.min(1, dt * 5);
        rightShoulder.rotation.z += (-0.06 - rightShoulder.rotation.z) * Math.min(1, dt * 5);
        rightElbow.rotation.x += (-1.85 - rightElbow.rotation.x) * Math.min(1, dt * 5);
        rightElbow.rotation.z += (-0.1 - rightElbow.rotation.z) * Math.min(1, dt * 5);
      }
      sparks.update(dt);
    },
  };
}
