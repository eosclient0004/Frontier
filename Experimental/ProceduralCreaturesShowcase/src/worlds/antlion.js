import * as THREE from "three";
import {
  mulberry32,
  solve2BoneIK,
  setBoneInstanceMatrix,
  createSkyDome,
  buildTerrainMesh
} from "../shared/envUtils.js";
import { createCarConvoy } from "../shared/carConvoy.js";

export function createAntlionWorld(seed = 1) {
  const rng = mulberry32(seed + 909);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xd69d5c, 0.0020);

  const sunDir = new THREE.Vector3(0.58, 0.56, -0.58).normalize();
  const sky = createSkyDome({
    zenith: 0x2d5b8c,
    mid: 0xb78b5e,
    horizon: 0xf7cf92,
    sunColor: 0xfff2c6,
    sunDir,
    cloudIntensity: 0.28
  });
  scene.add(sky);

  scene.add(new THREE.HemisphereLight(0xffe7bd, 0x70461e, 1.45));
  const sun = new THREE.DirectionalLight(0xffe7b8, 3.0);
  sun.position.copy(sunDir).multiplyScalar(240);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 20;
  sun.shadow.camera.far = 450;
  sun.shadow.camera.left = -130;
  sun.shadow.camera.right = 130;
  sun.shadow.camera.top = 130;
  sun.shadow.camera.bottom = -130;
  scene.add(sun);

  // ============================================================================
  // SPIRALLING CLIFF AMPHITHEATER & GIANT CENTRAL ANTLION FUNNEL PIT
  // 2.2-turn spiral sandstone ledge descending +22m -> -10.5m into a -18.5m pit!
  // ============================================================================
  const SPIRAL_TURNS = 2.2;
  const MAX_PHI = SPIRAL_TURNS * Math.PI * 2;
  const R_START = 88;
  const R_END = 22;
  const Y_START = 22.0;
  const Y_END = -10.5;

  function spiralStateAtPhi(phi) {
    const t = THREE.MathUtils.clamp(phi / MAX_PHI, 0, 1);
    return {
      r: THREE.MathUtils.lerp(R_START, R_END, t),
      y: THREE.MathUtils.lerp(Y_START, Y_END, t),
      t
    };
  }

  function spiralSampleXZ(u, out) {
    const phi = THREE.MathUtils.clamp(u, 0, 1) * MAX_PHI;
    const { r } = spiralStateAtPhi(phi);
    out.x = Math.cos(phi) * r;
    out.z = Math.sin(phi) * r;
  }

  function heightAt(x, z) {
    const r = Math.hypot(x, z);
    const dunes = Math.sin(x * 0.045) * 1.4 + Math.cos(z * 0.04) * 1.3;
    let h;
    if (r <= 18.0) {
      // Deep central conical sand-funnel pit floor
      const u = r / 18.0;
      h = -18.5 + Math.pow(u, 1.45) * 8.0;
    } else if (r <= 94.0) {
      const u = (r - 18.0) / 76.0;
      const wall = -10.5 + Math.pow(u, 0.82) * 34.5;
      // Stratified horizontal sandstone cliff bands
      const strata = Math.sin(wall * 0.72) * 0.55;
      h = wall + strata;
    } else {
      const outer = (r - 94.0) * 0.32;
      h = 24.0 + outer + dunes;
    }

    // Carve the continuous 2.2-turn spiralling cliff road ledge into the crater wall
    let ang = Math.atan2(z, x);
    if (ang < 0) ang += Math.PI * 2;

    let bestWeight = 0;
    let bestRoadY = h;
    for (let k = 0; k < 3; k++) {
      const phi = ang + k * Math.PI * 2;
      if (phi > MAX_PHI + 0.25) continue;
      const { r: rRoad, y: yRoad } = spiralStateAtPhi(phi);
      const endFade = phi > MAX_PHI ? Math.max(0, 1 - (phi - MAX_PHI) / 0.25) : 1.0;
      const dist = Math.abs(r - rRoad);
      if (dist < 11.8) {
        const t = THREE.MathUtils.clamp((dist - 5.4) / 6.4, 0, 1);
        const w = (1 - t * t * (3 - 2 * t)) * endFade;
        if (w > bestWeight) {
          bestWeight = w;
          bestRoadY = yRoad;
        }
      }
    }
    return THREE.MathUtils.lerp(h, bestRoadY, bestWeight);
  }

  const terrain = buildTerrainMesh({
    size: 460,
    segments: 150,
    heightFn: heightAt,
    roughness: 0.94,
    metalness: 0.03,
    colorFn: (x, y, z, out) => {
      const r = Math.hypot(x, z);
      const strata = 0.5 + 0.5 * Math.sin(y * 0.85 + Math.sin(x * 0.08) * 0.6);
      const pitGlow = THREE.MathUtils.clamp(1 - r / 24, 0, 1);
      // Warm sandstone cliff striations + darker compacted central sand pit
      out.setRGB(
        THREE.MathUtils.lerp(0.68 + strata * 0.14, 0.44, pitGlow),
        THREE.MathUtils.lerp(0.46 + strata * 0.11, 0.30, pitGlow),
        THREE.MathUtils.lerp(0.25 + strata * 0.06, 0.17, pitGlow)
      );
    }
  });
  scene.add(terrain);

  // Spiralling Cliff Boulders, Sandstone Spires & Rock Outcrops lining the cliff edges!
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x7c5333, roughness: 0.92, flatShading: true });
  const darkRockMat = new THREE.MeshStandardMaterial({ color: 0x573822, roughness: 0.90, flatShading: true });
  const cliffRocks = [];
  for (let i = 0; i < 68; i++) {
    const phi = (i / 68) * (MAX_PHI + 0.6);
    const { r } = spiralStateAtPhi(Math.min(phi, MAX_PHI));
    const side = i % 2 === 0 ? 1 : -1;
    // Place boulders just outside/inside the cliff road shoulder so they frame the spiral cliff dramatically
    const rr = i < 52 ? r + side * (7.2 + rng() * 5.2) : 94 + rng() * 24;
    const rx = Math.cos(phi + rng() * 0.08) * rr;
    const rz = Math.sin(phi + rng() * 0.08) * rr;
    const ry = heightAt(rx, rz);
    const rad = 2.0 + rng() * 3.6;
    const boulder = new THREE.Mesh(
      new THREE.DodecahedronGeometry(rad, 1),
      i % 3 === 0 ? darkRockMat : rockMat
    );
    boulder.position.set(rx, ry + rad * 0.42, rz);
    boulder.scale.set(1.0 + rng() * 0.5, 0.75 + rng() * 0.9, 1.0 + rng() * 0.5);
    boulder.rotation.set(rng() * 3, rng() * 3, rng() * 3);
    boulder.castShadow = true;
    boulder.receiveShadow = true;
    scene.add(boulder);
    cliffRocks.push(boulder);
  }

  // Cave Tunnel Arches at the Top Rim Entrance & Bottom Pit Exit
  const tunnelDarkMat = new THREE.MeshBasicMaterial({ color: 0x100a06 });
  for (const phiEnd of [0.02, MAX_PHI - 0.02]) {
    const { r, y } = spiralStateAtPhi(phiEnd);
    const px = Math.cos(phiEnd) * r;
    const pz = Math.sin(phiEnd) * r;
    const archGrp = new THREE.Group();
    archGrp.position.set(px, y, pz);
    archGrp.rotation.y = -phiEnd;
    const arch = new THREE.Mesh(new THREE.TorusGeometry(6.2, 2.2, 8, 16, Math.PI), darkRockMat);
    arch.position.y = 0.6;
    const portal = new THREE.Mesh(new THREE.CircleGeometry(5.6, 14, 0, Math.PI), tunnelDarkMat);
    portal.position.y = 0.6;
    archGrp.add(arch, portal);
    scene.add(archGrp);
  }

  // Subtle swirling sand-ripple rings inside the central pit floor
  const funnelRings = [];
  for (let i = 0; i < 6; i++) {
    const r = 4.5 + i * 2.5;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(r, r + 0.45, 32),
      new THREE.MeshBasicMaterial({ color: 0xe6b97a, transparent: true, opacity: 0.28, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, heightAt(r, 0) + 0.25, 0);
    scene.add(ring);
    funnelRings.push({ mesh: ring, r });
  }

  // ============================================================================
  // SCULPTED SAND-FUNNEL ANTLION (Ribbed Oval Abdomen + Serrated Sickle Mandibles + 6 IK Legs)
  // ============================================================================
  const chitinDark = new THREE.MeshStandardMaterial({ color: 0x3b2c20, roughness: 0.58, metalness: 0.14 });
  const chitinTan = new THREE.MeshStandardMaterial({ color: 0x705336, roughness: 0.66, metalness: 0.08 });
  const bristleMat = new THREE.MeshStandardMaterial({ color: 0x997950, roughness: 0.78 });
  const mandibleMat = new THREE.MeshStandardMaterial({ color: 0x22160f, roughness: 0.34, metalness: 0.26 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.12, metalness: 0.5 });

  const antlionRoot = new THREE.Group();
  scene.add(antlionRoot);

  // Plump ribbed 6-ring oval abdomen
  const abdPts = [
    new THREE.Vector2(0.01, -4.6),
    new THREE.Vector2(1.4, -4.1),
    new THREE.Vector2(2.6, -2.6),
    new THREE.Vector2(3.15, -0.5),
    new THREE.Vector2(2.75, 1.8),
    new THREE.Vector2(1.45, 3.2),
    new THREE.Vector2(0.01, 3.5)
  ];
  const abdGeo = new THREE.LatheGeometry(abdPts, 18);
  abdGeo.rotateX(Math.PI / 2);
  const abdomen = new THREE.Mesh(abdGeo, chitinTan);
  abdomen.scale.set(1.12, 0.78, 1.0);
  abdomen.position.set(0, 1.4, -3.2);
  abdomen.castShadow = true;
  antlionRoot.add(abdomen);

  for (let r = 0; r < 5; r++) {
    const zOff = -1.2 - r * 1.1;
    const rad = 2.95 - Math.abs(r - 2) * 0.42;
    const rib = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.18, 6, 18), chitinDark);
    rib.scale.set(1.06, 0.72, 1.0);
    rib.position.set(0, 1.4, zOff);
    antlionRoot.add(rib);

    for (const sx of [-1, 1]) {
      const spine = new THREE.Mesh(new THREE.ConeGeometry(0.16, 1.05, 5), bristleMat);
      spine.position.set(sx * rad * 1.05, 1.35, zOff);
      spine.rotation.z = -sx * 1.15;
      spine.rotation.x = -0.35;
      antlionRoot.add(spine);
    }
  }

  // Sculpted Prothorax & Head Capsule
  const thorax = new THREE.Mesh(new THREE.SphereGeometry(1.65, 14, 12), chitinDark);
  thorax.scale.set(1.05, 0.72, 1.35);
  thorax.position.set(0, 1.5, 1.6);
  thorax.castShadow = true;
  antlionRoot.add(thorax);

  const head = new THREE.Mesh(new THREE.SphereGeometry(1.42, 14, 12), chitinDark);
  head.scale.set(1.28, 0.68, 1.05);
  head.position.set(0, 1.65, 3.55);
  head.castShadow = true;
  antlionRoot.add(head);

  for (const sx of [-1, 1]) {
    const eyeTubercle = new THREE.Mesh(new THREE.SphereGeometry(0.36, 8, 8), chitinTan);
    eyeTubercle.position.set(sx * 1.38, 1.92, 4.15);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), eyeMat);
    eye.position.set(sx * 1.56, 2.04, 4.32);
    antlionRoot.add(eyeTubercle, eye);
  }

  // Giant Curved Serrated Sickle-Shaped Mandibles
  const mandibles = [];
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 1.05, 1.55, 4.45);
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(side * 1.25, 0.15, 1.85),
      new THREE.Vector3(side * 1.45, 0.32, 3.85),
      new THREE.Vector3(side * 0.45, 0.45, 5.45),
      new THREE.Vector3(-side * 0.55, 0.48, 6.25)
    ]);
    const fangGeo = new THREE.TubeGeometry(curve, 18, 0.34, 8, false);
    const fPos = fangGeo.attributes.position;
    for (let vi = 0; vi < fPos.count; vi++) {
      const z = fPos.getZ(vi);
      const frac = THREE.MathUtils.clamp(z / 6.25, 0, 1);
      const center = curve.getPoint(frac);
      const scaleR = Math.max(0.14, 1.0 - frac * 0.85);
      fPos.setXYZ(
        vi,
        center.x + (fPos.getX(vi) - center.x) * scaleR,
        center.y + (fPos.getY(vi) - center.y) * scaleR,
        center.z + (fPos.getZ(vi) - center.z) * scaleR
      );
    }
    fangGeo.computeVertexNormals();
    const fangMesh = new THREE.Mesh(fangGeo, mandibleMat);
    fangMesh.castShadow = true;
    pivot.add(fangMesh);

    for (const u of [0.35, 0.54, 0.72]) {
      const pt = curve.getPoint(u);
      const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.82, 5), mandibleMat);
      tooth.position.set(pt.x - side * 0.35, pt.y, pt.z);
      tooth.rotation.z = side * Math.PI * 0.45;
      tooth.rotation.x = 0.2;
      pivot.add(tooth);
    }

    antlionRoot.add(pivot);
    mandibles.push({ pivot, side });
  }

  // 6 Multi-Jointed 2-Bone IK Digging Legs
  const LEG_COUNT = 6;
  const L1 = 2.6;
  const L2 = 3.0;
  const femurGeo = new THREE.CylinderGeometry(0.28, 0.22, 1.0, 8);
  const tibiaGeo = new THREE.CylinderGeometry(0.20, 0.10, 1.0, 7);
  const jointGeo = new THREE.SphereGeometry(0.30, 8, 8);
  const upperInst = new THREE.InstancedMesh(femurGeo, chitinDark, LEG_COUNT);
  const lowerInst = new THREE.InstancedMesh(tibiaGeo, bristleMat, LEG_COUNT);
  const jointInst = new THREE.InstancedMesh(jointGeo, chitinTan, LEG_COUNT);
  upperInst.castShadow = lowerInst.castShadow = true;
  upperInst.frustumCulled = lowerInst.frustumCulled = jointInst.frustumCulled = false;
  scene.add(upperInst, lowerInst, jointInst);

  const legs = [];
  for (let i = 0; i < LEG_COUNT; i++) {
    const row = Math.floor(i / 2);
    const side = i % 2 === 0 ? -1 : 1;
    legs.push({
      row,
      side,
      zOff: (1 - row) * 1.45 + 0.8,
      footPos: new THREE.Vector3(side * 4.2, heightAt(side * 4.2, 0), (1 - row) * 1.5),
      startPos: new THREE.Vector3(),
      targetPos: new THREE.Vector3(),
      stepping: false,
      stepT: 0,
      phaseBias: (row + (side > 0 ? 1 : 0)) % 2
    });
  }

  // ============================================================================
  // THROWN BOULDER PROJECTILES (Antlion hurls spinning desert rocks up onto the spiralling cliff!)
  // ============================================================================
  const THROWN_ROCK_COUNT = 16;
  const thrownRockGeo = new THREE.DodecahedronGeometry(1.55, 1);
  const thrownRockInst = new THREE.InstancedMesh(thrownRockGeo, rockMat, THROWN_ROCK_COUNT);
  thrownRockInst.castShadow = true;
  thrownRockInst.frustumCulled = false;
  scene.add(thrownRockInst);
  const thrownRocks = Array.from({ length: THROWN_ROCK_COUNT }, () => ({
    active: false,
    pos: new THREE.Vector3(0, -200, 0),
    vel: new THREE.Vector3(),
    spin: new THREE.Vector3(),
    rot: new THREE.Vector3(),
    scale: 1.0,
    life: 0
  }));
  let rockCursor = 0;
  let totalRocksThrown = 0;

  // Kicking Sand & Shattered Rock Dust Particles
  const SAND_COUNT = 120;
  const sandParts = [];
  const sandGeo = new THREE.DodecahedronGeometry(0.9, 0);
  const sandMat = new THREE.MeshBasicMaterial({ color: 0xe3ba7c, transparent: true, opacity: 0.56 });
  const sandInst = new THREE.InstancedMesh(sandGeo, sandMat, SAND_COUNT);
  sandInst.frustumCulled = false;
  scene.add(sandInst);
  for (let i = 0; i < SAND_COUNT; i++) {
    sandParts.push({ pos: new THREE.Vector3(0, -150, 0), vel: new THREE.Vector3(), life: 0 });
  }
  let sandCursor = 0;
  function spawnSandBurst(x, y, z, vx, vy, vz, count = 8) {
    for (let k = 0; k < count; k++) {
      const p = sandParts[sandCursor];
      sandCursor = (sandCursor + 1) % SAND_COUNT;
      p.pos.set(x + (rng() - 0.5) * 3.0, y + 0.8, z + (rng() - 0.5) * 3.0);
      p.vel.set(vx + (rng() - 0.5) * 14, vy + rng() * 12, vz + (rng() - 0.5) * 14);
      p.life = 0.85 + rng() * 0.45;
    }
  }

  function throwRockAt(targetPos, speedBoost = 1.0) {
    const rk = thrownRocks[rockCursor];
    rockCursor = (rockCursor + 1) % THROWN_ROCK_COUNT;
    const startX = antPos.x + (rng() - 0.5) * 2.4;
    const startY = antPos.y + 3.0;
    const startZ = antPos.z + (rng() - 0.5) * 2.4;
    const distXZ = Math.hypot(targetPos.x - startX, targetPos.z - startZ);
    const flightTime = THREE.MathUtils.clamp(distXZ / (38.0 * speedBoost), 0.55, 2.1);
    const grav = 28.0;
    rk.active = true;
    rk.pos.set(startX, startY, startZ);
    rk.vel.set(
      (targetPos.x - startX) / flightTime,
      (targetPos.y + 1.2 - startY + 0.5 * grav * flightTime * flightTime) / flightTime,
      (targetPos.z - startZ) / flightTime
    );
    rk.spin.set((rng() - 0.5) * 9, (rng() - 0.5) * 9, (rng() - 0.5) * 9);
    rk.rot.set(0, 0, 0);
    rk.scale = 0.85 + rng() * 0.65;
    rk.life = flightTime + 0.8;
    totalRocksThrown++;
    spawnSandBurst(startX, startY, startZ, rk.vel.x * 0.25, 10, rk.vel.z * 0.25, 6);
  }

  const convoy = createCarConvoy(scene, {
    carCount: 6,
    customSampleXZ: spiralSampleXZ,
    openTrack: true,
    laneWidth: 2.2,
    kerbWidth: 5.5,
    heightFn: heightAt,
    baseSpeed: 28,
    accentColor: 0xffaa44
  });

  let simTime = 0;
  let yaw = 0;
  let snapAnim = 0;
  let rockCooldown = 0.4;
  let totalSnaps = 0;
  const antPos = new THREE.Vector3(0, heightAt(0, 0), 0);

  const dummy = new THREE.Object3D();
  const _fwd = new THREE.Vector3();
  const _right = new THREE.Vector3();
  const _up = new THREE.Vector3(0, 1, 0);
  const _hip = new THREE.Vector3();
  const _ideal = new THREE.Vector3();
  const _pole = new THREE.Vector3();
  const _joint = new THREE.Vector3();
  const _end = new THREE.Vector3();
  const _leadTarget = new THREE.Vector3();

  function update(dt, params, targetOverride, driveInput = null) {
    const speedMult = params.speed ?? 1.0;
    const vortexPull = params.vortexPull ?? 1.0;
    const snapRate = params.snapRate ?? 1.0;
    simTime += dt;
    if (rockCooldown > 0) rockCooldown -= dt;
    if (snapAnim > 0) snapAnim = Math.max(0, snapAnim - dt * 2.2 * snapRate);

    convoy.update(dt, driveInput);

    // Orient Antlion from pit floor toward nearest car on the spiralling cliff!
    const quarry = convoy.pickClosestCar(antPos);
    let aimX = Math.cos(simTime * 0.5) * 20;
    let aimZ = Math.sin(simTime * 0.5) * 20;
    if (targetOverride) {
      aimX = targetOverride.x;
      aimZ = targetOverride.z;
    } else if (quarry) {
      aimX = quarry.pos.x;
      aimZ = quarry.pos.z;
    }

    const desiredYaw = Math.atan2(aimX - antPos.x, aimZ - antPos.z);
    let dyaw = desiredYaw - yaw;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;
    yaw += THREE.MathUtils.clamp(dyaw, -2.8 * speedMult * dt, 2.8 * speedMult * dt);

    _fwd.set(Math.sin(yaw), 0, Math.cos(yaw)).normalize();
    _right.set(_fwd.z, 0, -_fwd.x);

    // Lunge inside the central sand-funnel pit toward prey
    const homeGoalX = THREE.MathUtils.clamp(aimX * 0.25, -9.5, 9.5);
    const homeGoalZ = THREE.MathUtils.clamp(aimZ * 0.25, -9.5, 9.5);
    antPos.x += (homeGoalX - antPos.x) * Math.min(1, dt * 2.0 * speedMult);
    antPos.z += (homeGoalZ - antPos.z) * Math.min(1, dt * 2.0 * speedMult);
    antPos.y = heightAt(antPos.x, antPos.z);

    // Pitch upward slightly when hurling rocks up at the spiralling cliff!
    const rockPitch = rockCooldown > 0.55 ? -0.32 : 0.16;
    antlionRoot.position.copy(antPos);
    antlionRoot.rotation.set(rockPitch + Math.sin(simTime * 3.0) * 0.04, yaw, 0);

    // Open & snap serrated sickle mandibles
    const jawOpen = snapAnim > 0.45 ? 0.58 : 0.34 * (1 - snapAnim * 2.0);
    const jawAngle = THREE.MathUtils.clamp(jawOpen, -0.14, 0.62);
    mandibles[0].pivot.rotation.y = -jawAngle;
    mandibles[1].pivot.rotation.y = jawAngle;

    // 6 IK legs anchored to pit sand
    for (let li = 0; li < LEG_COUNT; li++) {
      const leg = legs[li];
      const partner = legs[li ^ 1];
      _hip.copy(antPos).addScaledVector(_fwd, leg.zOff).addScaledVector(_right, leg.side * 1.65);
      _hip.y += 1.45;
      _ideal.copy(antPos).addScaledVector(_fwd, leg.zOff + 0.6).addScaledVector(_right, leg.side * 4.2);
      _ideal.y = heightAt(_ideal.x, _ideal.z);

      if (!leg.stepping) {
        const d = Math.hypot(leg.footPos.x - _ideal.x, leg.footPos.z - _ideal.z);
        const gate = ((Math.floor(simTime * 4.5) + leg.phaseBias) % 2) === 0;
        if (d > 1.8 && (!partner.stepping || d > 2.8) && gate) {
          leg.stepping = true;
          leg.stepT = 0;
          leg.startPos.copy(leg.footPos);
          leg.targetPos.copy(_ideal);
        }
      }
      if (leg.stepping) {
        leg.stepT += dt * 5.8 * speedMult;
        if (leg.stepT >= 1) {
          leg.stepping = false;
          leg.footPos.copy(leg.targetPos);
        } else {
          leg.footPos.lerpVectors(leg.startPos, leg.targetPos, leg.stepT);
          leg.footPos.y += Math.sin(leg.stepT * Math.PI) * 1.15;
        }
      }

      _pole.copy(_right).multiplyScalar(leg.side * 0.7).addScaledVector(_up, 0.85).normalize();
      solve2BoneIK(_hip, leg.footPos, L1, L2, _pole, _joint, _end);
      setBoneInstanceMatrix(upperInst, li, _hip, _joint, 1.0);
      setBoneInstanceMatrix(lowerInst, li, _joint, _end, 1.0);
      dummy.position.copy(_joint);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1.0);
      dummy.updateMatrix();
      jointInst.setMatrixAt(li, dummy.matrix);
    }
    upperInst.instanceMatrix.needsUpdate = true;
    lowerInst.instanceMatrix.needsUpdate = true;
    jointInst.instanceMatrix.needsUpdate = true;

    // Antlion Hurls Parabolic Rocks Up Onto the Spiralling Cliff at Leading Cars!
    if (quarry && rockCooldown <= 0) {
      rockCooldown = 0.75 / snapRate;
      snapAnim = Math.max(snapAnim, 0.75);
      const distQ = antPos.distanceTo(quarry.pos);
      const leadT = THREE.MathUtils.clamp(distQ / 40.0, 0.4, 1.4);
      _leadTarget.copy(quarry.pos).addScaledVector(quarry.vel, leadT * 0.85);
      _leadTarget.y = heightAt(_leadTarget.x, _leadTarget.z);
      throwRockAt(_leadTarget, speedMult);
    }

    // Update Thrown Boulder Projectiles & Rock-Impact Shockwaves
    for (let i = 0; i < THROWN_ROCK_COUNT; i++) {
      const rk = thrownRocks[i];
      if (!rk.active) {
        dummy.position.set(0, -250, 0);
        dummy.scale.setScalar(0.001);
        dummy.updateMatrix();
        thrownRockInst.setMatrixAt(i, dummy.matrix);
        continue;
      }
      rk.life -= dt;
      rk.vel.y -= 28.0 * dt;
      rk.pos.addScaledVector(rk.vel, dt);
      rk.rot.addScaledVector(rk.spin, dt);

      // Direct aerial / cliff impact check against rally cars
      let hitCar = false;
      for (const c of convoy.cars) {
        if (c.phase !== "racing") continue;
        if (rk.pos.distanceTo(c.pos) < 5.6) {
          convoy.applySlow(c, 0.16, 2.1, 18, rk.vel.clone().multiplyScalar(0.45), "BOULDER IMPACT");
          spawnSandBurst(rk.pos.x, rk.pos.y, rk.pos.z, 0, 14, 0, 12);
          rk.active = false;
          hitCar = true;
          break;
        }
      }

      if (rk.active) {
        const gy = heightAt(rk.pos.x, rk.pos.z);
        if (rk.pos.y <= gy + 0.85 || rk.life <= 0) {
          // Splash shockwave near landing point on the spiralling cliff!
          spawnSandBurst(rk.pos.x, gy + 0.5, rk.pos.z, 0, 12, 0, 10);
          for (const c of convoy.cars) {
            if (c.phase !== "racing") continue;
            if (c.pos.distanceTo(rk.pos) < 9.5) {
              convoy.applySlow(c, 0.28, 1.8, 10, null, "ROCK THROW");
            }
          }
          rk.active = false;
        }
      }

      dummy.position.copy(rk.pos);
      dummy.rotation.set(rk.rot.x, rk.rot.y, rk.rot.z);
      dummy.scale.setScalar(rk.active && !hitCar ? rk.scale : 0.001);
      dummy.updateMatrix();
      thrownRockInst.setMatrixAt(i, dummy.matrix);
    }
    thrownRockInst.instanceMatrix.needsUpdate = true;

    // Sand-Funnel Vortex Pull on cars descending the lower spiral + Close Mandible Snaps!
    for (const c of convoy.cars) {
      if (c.phase !== "racing") continue;
      const dPit = Math.hypot(c.pos.x, c.pos.z);
      if (dPit < 42.0) {
        const pull = (1 - dPit / 42.0) * 20.0 * vortexPull;
        convoy.applyTetherPull(c, new THREE.Vector3(0, c.pos.y, 0), pull, dt);
        convoy.applySlow(c, 0.45, 0.8, 3 * dt, null, "SAND FUNNEL");
      }

      const dAnt = c.pos.distanceTo(antPos);
      if (dAnt < 16.5) {
        if (snapAnim <= 0.05) {
          snapAnim = 1.0;
          totalSnaps++;
          spawnSandBurst(antPos.x, antPos.y + 1.0, antPos.z, _fwd.x * 16, 12, _fwd.z * 16, 12);
        }
        convoy.applySlow(c, 0.12, 2.1, 45 * dt, _fwd.clone().multiplyScalar(14), "MANDIBLE SNAP");
      }
    }

    for (let i = 0; i < funnelRings.length; i++) {
      funnelRings[i].mesh.rotation.z = simTime * (0.28 + i * 0.05);
    }

    for (let i = 0; i < SAND_COUNT; i++) {
      const p = sandParts[i];
      if (p.life > 0) {
        p.life -= dt;
        p.vel.y -= 24 * dt;
        p.pos.addScaledVector(p.vel, dt);
        dummy.position.copy(p.pos);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(Math.max(0.1, (1.2 - p.life * 0.4) * 1.4));
      } else {
        dummy.position.set(0, -150, 0);
        dummy.scale.setScalar(0.01);
      }
      dummy.updateMatrix();
      sandInst.setMatrixAt(i, dummy.matrix);
    }
    sandInst.instanceMatrix.needsUpdate = true;
    sky.material.uniforms.uTime.value = simTime;

    const stats = convoy.getStats();
    return {
      status: snapAnim > 0.1 ? "Antlion Hurling Boulders Up the Spiralling Cliff!" : "Spiral Cliff Funnel Vortex Active",
      metrics: [
        ["Spiral Cliff", `${SPIRAL_TURNS} Turns · 32.5m Drop`],
        ["Slowed Cars", `${stats.slowedNow} (${stats.totalSlowHits} hits)`],
        ["Rocks Thrown", `${totalRocksThrown}`],
        ["Mandible Snaps", `${totalSnaps}`]
      ],
      carSummaries: convoy.getCarSummaries(),
      focus: antPos.clone().add(new THREE.Vector3(0, 3.0, 0)),
      leadCar: convoy.cars[0],
      anchor: antPos.clone().add(new THREE.Vector3(42, 34, 42)),
      debugAntlion: {
        spiralTurns: SPIRAL_TURNS,
        cliffHeightDrop: Y_START - Y_END,
        cliffRockCount: cliffRocks.length,
        legCount: LEG_COUNT,
        totalRocksThrown,
        totalSnaps
      }
    };
  }

  return {
    meta: {
      id: "antlion",
      name: "9 · Sand-Funnel Antlion",
      subtitle: "Spiralling Sandstone Cliff Crater, Rock-Throwing Antlion & 6 IK Legs",
      environmentName: "Spiralling Sandstone Cliff & Sand-Funnel Crater",
      howItWorks: "Rally cars descend a 2.2-turn spiralling sandstone cliff toward a deep central sand-funnel pit while the giant Antlion hurls parabolic boulders up at the cliffside cars and snaps trapped vehicles.",
      actionLabel: "Hurl Boulder Barrage (Space)",
      controls: [
        { key: "speed", label: "Simulation Speed", min: 0.3, max: 2.0, step: 0.05, default: 1.0, unit: "x" },
        { key: "vortexPull", label: "Funnel Vortex Pull", min: 0.3, max: 2.2, step: 0.1, default: 1.0, unit: "x" },
        { key: "snapRate", label: "Rock Throw Rate", min: 0.4, max: 2.5, step: 0.1, default: 1.0, unit: "x" }
      ],
      defaultCamera: { offset: new THREE.Vector3(46, 36, 46), lookOffset: new THREE.Vector3(0, 2, 0) }
    },
    scene,
    heightAt,
    update,
    onTriggerAction: () => {
      snapAnim = 1.0;
      totalSnaps++;
      for (const c of convoy.cars.slice(0, 4)) {
        throwRockAt(c.pos, 1.1);
      }
      spawnSandBurst(antPos.x, antPos.y + 1.5, antPos.z, 0, 20, 0, 20);
    },
    getSamplePoints: () => [antPos],
    dispose: () => {
      terrain.geometry.dispose();
      terrain.material.dispose();
    }
  };
}
