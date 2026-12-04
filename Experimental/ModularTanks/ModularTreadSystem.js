import * as THREE from "three";

/*==========================================================================================================================================
  REUSABLE MODULAR TANK TREAD & TORSION-BAR SUSPENSION MODULE (`createModularTreadPod`)
  100% self-contained, parameterized running-gear pod reusable across ANY tank architecture (2-track MBT, 4-pod Quad Crawler, Wide Siege):
    - Exact arc-length-parameterized closed continuous track loop wrapping Drive Sprocket, Idler, Return Rollers & Road Wheels
    - 3-layer InstancedMesh sculpted track shoes (Forged Alloy Grouser + Vulcanized Rubber Pad + Twin Center Guide Horns)
    - Real 14-tooth Rear Drive Sprocket, Front Tension Idler + Hydraulic Tensioner Ram, Return Rollers & Pivoting Torsion-Bar Road Wheels
    - Synchronized 1:1 angular wheel rotation (`ω = v / R`) + live dynamic per-wheel bump deflection flexing bottom track shoes!
    - Standardized inner Bolted Modular Hardpoint Flange (`getMountInterface()`) so ANY hull bolts cleanly onto the pod!
==========================================================================================================================================*/

function buildClosedTrackPolyline({ halfLen, sprocketY, sprocketR, idlerY, idlerR, roadBottomY, topY, firstRoadZ, lastRoadZ }) {
  const pts = [];
  const push = (z, y, isBottom = false) => pts.push({ z, y, isBottom });

  // 1. Rear Drive Sprocket outer arc (from bottom-rear tangent around back to top tangent)
  const spTrackR = sprocketR + 0.045;
  const spStartA = -Math.PI * 0.62;
  const spEndA = Math.PI * 0.5;
  const spSegs = 12;
  for (let i = 0; i <= spSegs; i++) {
    const a = spStartA + (spEndA - spStartA) * (i / spSegs);
    // Rear is -Z, so cos(a) points toward +Z; negate Z offset to wrap around -Z side
    const ang = Math.PI - a;
    push(-halfLen + Math.cos(ang) * spTrackR, sprocketY + Math.sin(ang) * spTrackR, false);
  }

  // 2. Top Track Run from Rear Sprocket to Front Idler with subtle natural catenary sag between return rollers!
  const topSegs = 16;
  const zTopStart = -halfLen;
  const zTopEnd = halfLen;
  for (let i = 1; i < topSegs; i++) {
    const u = i / topSegs;
    const z = zTopStart + (zTopEnd - zTopStart) * u;
    const sag = -Math.abs(Math.sin(u * Math.PI * 3)) * 0.018;
    push(z, topY + sag, false);
  }

  // 3. Front Tension Idler outer arc (from top tangent around front +Z to bottom-front tangent)
  const idTrackR = idlerR + 0.045;
  const idStartA = Math.PI * 0.5;
  const idEndA = -Math.PI * 0.62;
  const idSegs = 12;
  for (let i = 0; i <= idSegs; i++) {
    const a = idStartA + (idEndA - idStartA) * (i / idSegs);
    push(halfLen + Math.cos(a) * idTrackR, idlerY + Math.sin(a) * idTrackR, false);
  }

  // 4. Bottom Ground-Contact Run under Road Wheels (+firstRoadZ -> -lastRoadZ)
  const botSegs = 20;
  for (let i = 0; i <= botSegs; i++) {
    const u = i / botSegs;
    const z = firstRoadZ + (lastRoadZ - firstRoadZ) * u;
    push(z, roadBottomY, true);
  }

  // Precompute exact cumulative arc lengths around the closed loop
  const cumLen = [0];
  let totalLen = 0;
  for (let i = 1; i <= pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i % pts.length];
    totalLen += Math.hypot(b.z - a.z, b.y - a.y);
    cumLen.push(totalLen);
  }

  function sample(s) {
    let wrapped = s % totalLen;
    if (wrapped < 0) wrapped += totalLen;

    // Binary search segment
    let lo = 0;
    let hi = pts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (cumLen[mid] <= wrapped) lo = mid;
      else hi = mid - 1;
    }
    const a = pts[lo];
    const b = pts[(lo + 1) % pts.length];
    const segLen = Math.max(1e-6, cumLen[lo + 1] - cumLen[lo]);
    const t = (wrapped - cumLen[lo]) / segLen;
    const z = a.z + (b.z - a.z) * t;
    const y = a.y + (b.y - a.y) * t;
    const dz = b.z - a.z;
    const dy = b.y - a.y;
    // Outward normal angle for track shoe orientation
    const angle = Math.atan2(dy, dz);
    return { z, y, angle, isBottom: a.isBottom && b.isBottom };
  }

  return { totalLen, sample };
}

export function createModularTreadPod(mats, config = {}) {
  const length = config.length ?? 4.6; // Total wheel-center span from rear sprocket to front idler
  const width = config.width ?? 0.64; // Track shoe width
  const roadWheelCount = config.roadWheelCount ?? 6;
  const sideSign = config.sideSign ?? -1; // -1 = Left Pod, +1 = Right Pod
  const skirtMat = config.skirtMat || mats.pearlArmor;
  const hasSkirt = config.hasSkirt !== false;

  const halfLen = length * 0.5;
  const shoeThick = 0.072;
  const roadR = config.roadR ?? 0.31;
  const sprocketR = config.sprocketR ?? 0.33;
  const idlerR = config.idlerR ?? 0.3;

  const roadRestY = roadR + shoeThick; // Wheel bottom touches track inner face at y = shoeThick!
  const sprocketY = roadRestY + 0.28;
  const idlerY = roadRestY + 0.25;
  const topY = Math.max(sprocketY + sprocketR, idlerY + idlerR) + 0.045;

  const firstRoadZ = halfLen - 0.56;
  const lastRoadZ = -halfLen + 0.58;

  const root = new THREE.Group();
  root.name = `ModularTreadPod_${sideSign < 0 ? "L" : "R"}`;

  // ── 1. Heavy Internal Structural Torsion-Bar Suspension Beam & Standardized Inner Mounting Flange! ──
  const innerX = -sideSign * (width * 0.5 + 0.08);
  const spineBeam = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.38, length - 0.45), mats.subframe);
  spineBeam.position.set(-sideSign * (width * 0.16), roadRestY + 0.2, 0);
  root.add(spineBeam);

  // Standardized Bolted Modular Hardpoint Interface Flange on INNER face (connects cleanly to ANY tank hull!)
  const mountFlange = new THREE.Group();
  mountFlange.position.set(innerX, roadRestY + 0.24, 0);
  root.add(mountFlange);

  const railPlate = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.34, length * 0.72), mats.machinedSteel);
  mountFlange.add(railPlate);

  // 3 heavy circular hydraulic/power coupler sockets + 8 structural shear bolts along the modular flange!
  for (const cz of [-length * 0.24, 0, length * 0.24]) {
    const socket = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.16, 14), mats.subframe);
    socket.rotation.z = Math.PI * 0.5;
    socket.position.set(-sideSign * 0.04, 0, cz);
    mountFlange.add(socket);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.018, 8, 16), mats.accentAmber);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(-sideSign * 0.12, 0, cz);
    mountFlange.add(ring);
  }
  for (let i = 0; i < 6; i++) {
    const bz = -length * 0.3 + (i / 5) * (length * 0.6);
    for (const by of [-0.12, 0.12]) {
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.16, 6), mats.chrome);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(-sideSign * 0.04, by, bz);
      mountFlange.add(bolt);
    }
  }

  // ── 2. Rear 14-Tooth Machined Drive Sprocket Wheel (at Z = -halfLen) ──
  const sprocketGroup = new THREE.Group();
  sprocketGroup.position.set(0, sprocketY, -halfLen);
  root.add(sprocketGroup);

  const spHub = new THREE.Mesh(new THREE.CylinderGeometry(sprocketR * 0.58, sprocketR * 0.62, width * 0.82, 16), mats.subframe);
  spHub.rotation.z = Math.PI * 0.5;
  sprocketGroup.add(spHub);

  // Twin outer machined drive rings with 14 REAL engaging drive teeth each!
  for (const sx of [-width * 0.34, width * 0.34]) {
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(sprocketR * 0.9, sprocketR * 0.9, 0.06, 20), mats.machinedSteel);
    disc.rotation.z = Math.PI * 0.5;
    disc.position.x = sx;
    sprocketGroup.add(disc);

    for (let t = 0; t < 14; t++) {
      const a = (t / 14) * Math.PI * 2;
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.065, 0.075), mats.machinedSteel);
      tooth.position.set(sx, Math.sin(a) * sprocketR, Math.cos(a) * sprocketR);
      tooth.rotation.x = -a;
      sprocketGroup.add(tooth);
    }
  }
  const spCap = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, width * 0.96, 8), mats.accentAmber);
  spCap.rotation.z = Math.PI * 0.5;
  sprocketGroup.add(spCap);

  // ── 3. Front Tension Idler Wheel + Exposed Chrome Hydraulic Track Tensioner Ram (at Z = +halfLen) ──
  const idlerGroup = new THREE.Group();
  idlerGroup.position.set(0, idlerY, halfLen);
  root.add(idlerGroup);

  for (const sx of [-width * 0.28, width * 0.28]) {
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(idlerR, idlerR, 0.12, 20), mats.machinedSteel);
    rim.rotation.z = Math.PI * 0.5;
    rim.position.x = sx;
    idlerGroup.add(rim);
  }
  const idHub = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, width * 0.84, 14), mats.subframe);
  idHub.rotation.z = Math.PI * 0.5;
  idlerGroup.add(idHub);

  // Chrome track-tensioner hydraulic piston linking spine beam to front idler axle
  const tensionRod = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.52, 10), mats.chrome);
  tensionRod.rotation.x = Math.PI * 0.5;
  tensionRod.position.set(-sideSign * 0.1, idlerY, halfLen - 0.34);
  root.add(tensionRod);

  // ── 4. Independently Articulated Dual-Rim Torsion-Bar Road Wheels + Swing Arms + Shock Dampers! ──
  const roadWheels = [];
  for (let i = 0; i < roadWheelCount; i++) {
    const u = roadWheelCount > 1 ? i / (roadWheelCount - 1) : 0.5;
    const wz = firstRoadZ + (lastRoadZ - firstRoadZ) * u;

    // Pivoting swing-arm anchored forward-upward on the suspension spine
    const armPivot = new THREE.Group();
    armPivot.position.set(-sideSign * (width * 0.24), roadRestY + 0.16, wz + 0.22);
    root.add(armPivot);

    const armBar = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.09, 0.32), mats.subframe);
    armBar.position.set(0, -0.08, -0.11);
    armBar.rotation.x = 0.62;
    armPivot.add(armBar);

    const damper = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.28, 8), mats.chrome);
    damper.position.set(0, 0.04, -0.18);
    damper.rotation.x = -0.35;
    armPivot.add(damper);

    // Dual-rim rubber-tired road wheel assembly (leaves center channel open for track guide horns!)
    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(0, roadRestY, wz);
    root.add(wheelGroup);

    for (const sx of [-width * 0.26, width * 0.26]) {
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(roadR, roadR, 0.13, 20), mats.rubberPad);
      tire.rotation.z = Math.PI * 0.5;
      tire.position.x = sx;
      wheelGroup.add(tire);

      const disc = new THREE.Mesh(new THREE.CylinderGeometry(roadR * 0.74, roadR * 0.74, 0.145, 16), mats.machinedSteel);
      disc.rotation.z = Math.PI * 0.5;
      disc.position.x = sx;
      wheelGroup.add(disc);
    }
    const axleCap = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, width * 0.86, 12), mats.subframe);
    axleCap.rotation.z = Math.PI * 0.5;
    wheelGroup.add(axleCap);

    // 4 visible hub bolts so rolling rotation is unmistakable!
    for (let b = 0; b < 4; b++) {
      const a = (b / 4) * Math.PI * 2;
      const lug = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, width * 0.9, 6), mats.chrome);
      lug.rotation.z = Math.PI * 0.5;
      lug.position.set(0, Math.sin(a) * 0.15, Math.cos(a) * 0.15);
      wheelGroup.add(lug);
    }

    roadWheels.push({
      z: wz,
      baseY: roadRestY,
      lift: 0,
      wheelGroup,
      armPivot,
    });
  }

  // ── 5. Upper Return Rollers Supporting Top Track Run! ──
  const returnRollers = [];
  const rollerCount = Math.max(2, Math.floor(roadWheelCount * 0.5));
  const rollerR = 0.11;
  for (let i = 0; i < rollerCount; i++) {
    const u = (i + 0.5) / rollerCount;
    const rz = -halfLen * 0.75 + u * (length * 0.75);
    const roller = new THREE.Mesh(new THREE.CylinderGeometry(rollerR, rollerR, width * 0.68, 14), mats.subframe);
    roller.rotation.z = Math.PI * 0.5;
    roller.position.set(0, topY - rollerR - 0.025, rz);
    root.add(roller);
    returnRollers.push(roller);
  }

  // ── 6. Minimalist Sci-Fi Removable Armored Side Fender Skirt (Toggleable to Inspect Full Suspension!) ──
  const skirtGroup = new THREE.Group();
  root.add(skirtGroup);
  if (hasSkirt) {
    const skShape = new THREE.Shape();
    const skH = topY + 0.16;
    skShape.moveTo(-halfLen - 0.34, sprocketY - 0.06);
    skShape.lineTo(-halfLen - 0.18, skH);
    skShape.lineTo(halfLen + 0.18, skH);
    skShape.lineTo(halfLen + 0.34, idlerY - 0.06);
    skShape.lineTo(halfLen + 0.14, roadRestY + 0.16);
    skShape.lineTo(-halfLen - 0.14, roadRestY + 0.16);
    skShape.closePath();

    const skGeo = new THREE.ExtrudeGeometry(skShape, {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
    });
    skGeo.rotateY(Math.PI * 0.5);
    const outerSkirt = new THREE.Mesh(skGeo, skirtMat);
    outerSkirt.position.set(sideSign * (width * 0.5 + 0.07), 0, 0);
    skirtGroup.add(outerSkirt);

    // Top minimalist chamfered fender cover plate above track run
    const topFender = new THREE.Mesh(new THREE.BoxGeometry(width + 0.16, 0.08, length + 0.42), skirtMat);
    topFender.position.set(sideSign * 0.03, skH + 0.02, 0);
    skirtGroup.add(topFender);

    // Subtle minimalist accent strip along outer skirt
    const accent = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.045, length * 0.65), mats.accentAmber);
    accent.position.set(sideSign * (width * 0.5 + 0.17), skH - 0.14, 0);
    skirtGroup.add(accent);
  }

  // ── 7. EXACT CONTINUOUS TRACK-SHOE BELT (3-Layer InstancedMesh: Alloy Grouser + Rubber Pad + Center Guide Horns!) ──
  const loop = buildClosedTrackPolyline({
    halfLen,
    sprocketY,
    sprocketR,
    idlerY,
    idlerR,
    roadBottomY: shoeThick * 0.5,
    topY,
    firstRoadZ,
    lastRoadZ,
  });

  const shoePitch = 0.215; // Exact physical link pitch (meters)
  const shoeCount = Math.max(24, Math.round(loop.totalLen / shoePitch));

  const grouserGeo = new THREE.BoxGeometry(width, shoeThick * 0.65, shoePitch * 0.84);
  // Local +Y = OUTWARD (ground-contact rubber pad), Local -Y = INWARD (center steel guide horn between dual road wheels!)
  const padGeo = new THREE.BoxGeometry(width * 0.82, shoeThick * 0.42, shoePitch * 0.64);
  padGeo.translate(0, shoeThick * 0.34, 0);
  const hornGeo = new THREE.BoxGeometry(0.065, 0.095, shoePitch * 0.42);
  hornGeo.translate(0, -shoeThick * 0.65, 0);

  const grouserInst = new THREE.InstancedMesh(grouserGeo, mats.trackAlloy, shoeCount);
  const padInst = new THREE.InstancedMesh(padGeo, mats.rubberPad, shoeCount);
  const hornInst = new THREE.InstancedMesh(hornGeo, mats.machinedSteel, shoeCount);
  grouserInst.frustumCulled = false;
  padInst.frustumCulled = false;
  hornInst.frustumCulled = false;
  root.add(grouserInst, padInst, hornInst);

  let scrollDist = 0;
  const _dummy = new THREE.Object3D();

  // Helper: Interpolate bottom-track bump lift cleanly from adjacent road wheels!
  function sampleWheelLiftAtZ(z) {
    if (roadWheels.length === 0) return 0;
    if (z >= roadWheels[0].z) return roadWheels[0].lift * Math.max(0, 1 - (z - roadWheels[0].z) / 0.45);
    const last = roadWheels[roadWheels.length - 1];
    if (z <= last.z) return last.lift * Math.max(0, 1 - (last.z - z) / 0.45);
    for (let i = 0; i < roadWheels.length - 1; i++) {
      const a = roadWheels[i];
      const b = roadWheels[i + 1];
      if (z <= a.z && z >= b.z) {
        const t = (a.z - z) / Math.max(1e-5, a.z - b.z);
        return a.lift + (b.lift - a.lift) * t;
      }
    }
    return 0;
  }

  function update(dt, linearVel = 0, terrainHeightFn = null) {
    // 1. Advance continuous belt distance & rotate ALL wheels at exact rolling speed (ω = v / R, ZERO slip!)
    scrollDist += linearVel * dt;
    const dDist = linearVel * dt;
    sprocketGroup.rotation.x += dDist / sprocketR;
    idlerGroup.rotation.x += dDist / idlerR;
    for (const rr of returnRollers) rr.rotation.x += dDist / rollerR;

    // 2. Articulate each Torsion-Bar Road Wheel & Swing Arm over live terrain bumps!
    const podWorldZ = root.position.z;
    for (const rw of roadWheels) {
      rw.wheelGroup.rotation.x += dDist / roadR;
      const targetLift = terrainHeightFn ? Math.max(0, Math.min(0.18, terrainHeightFn(podWorldZ + rw.z))) : 0;
      rw.lift += (targetLift - rw.lift) * Math.min(1, dt * 16);
      rw.wheelGroup.position.y = rw.baseY + rw.lift;
      rw.armPivot.rotation.x = -rw.lift * 2.4;
    }

    // 3. Position & orient every single one of the sculpted 3D track shoes along the closed tangent path!
    const stepLen = loop.totalLen / shoeCount;
    for (let i = 0; i < shoeCount; i++) {
      const s = i * stepLen + scrollDist;
      const pt = loop.sample(s);
      let y = pt.y;
      let rotX = -pt.angle;

      // Bottom-run shoes physically flex upward to hug deflected road wheels over bumps!
      if (pt.isBottom) {
        const liftHere = sampleWheelLiftAtZ(pt.z);
        const liftAhead = sampleWheelLiftAtZ(pt.z - 0.14);
        y += liftHere;
        // Bottom run runs from +Z to -Z (angle ≈ PI), flip shoe normal downward toward ground!
        rotX = Math.PI + Math.atan2(liftAhead - liftHere, 0.14);
      }

      _dummy.position.set(0, y, pt.z);
      _dummy.rotation.set(rotX, 0, 0);
      _dummy.updateMatrix();
      grouserInst.setMatrixAt(i, _dummy.matrix);
      padInst.setMatrixAt(i, _dummy.matrix);
      hornInst.setMatrixAt(i, _dummy.matrix);
    }
    grouserInst.instanceMatrix.needsUpdate = true;
    padInst.instanceMatrix.needsUpdate = true;
    hornInst.instanceMatrix.needsUpdate = true;
  }

  // Initialize shoe placement cleanly at t = 0
  update(0, 0, null);

  return {
    root,
    skirtGroup,
    sprocketGroup,
    roadWheels,
    shoeCount,
    dimensions: { length, width, topY, innerX },
    setSkirtVisible(v) {
      skirtGroup.visible = v;
    },
    update,
  };
}
