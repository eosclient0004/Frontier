import * as THREE from "three";
import {
  mulberry32,
  createSkyDome
} from "../shared/envUtils.js";

export function createBuffaloWorld(seed = 1) {
  const rng = mulberry32(seed + 808);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xd8a86e, 0.0042);

  const sunDir = new THREE.Vector3(-0.35, 0.42, 0.84).normalize();
  const sky = createSkyDome({
    zenith: 0x3b6fa0,
    mid: 0xc29362,
    horizon: 0xf6cf95,
    sunColor: 0xfff0c8,
    sunDir,
    cloudIntensity: 0.35
  });
  scene.add(sky);

  scene.add(new THREE.HemisphereLight(0xffebc4, 0x6b4b28, 1.45));
  const sun = new THREE.DirectionalLight(0xffe6b8, 3.0);
  sun.position.copy(sunDir).multiplyScalar(220);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 20;
  sun.shadow.camera.far = 420;
  sun.shadow.camera.left = -110;
  sun.shadow.camera.right = 110;
  sun.shadow.camera.top = 110;
  sun.shadow.camera.bottom = -110;
  scene.add(sun);

  // ============================================================================
  // ENDLESS STRAIGHT SAVANNA RUNNER CORRIDOR (+Z) — CUBEFIELD-STYLE STAMPEDE
  // ============================================================================
  const CORRIDOR_HALF_W = 42.0;

  function heightAt(x, z) {
    const ax = Math.abs(x);
    const bank = Math.max(0, ax - (CORRIDOR_HALF_W + 4.0));
    const ridge = Math.min(26, Math.pow(bank, 1.25) * 0.48);
    const undulation = Math.sin(z * 0.018) * 0.55 + Math.cos(x * 0.09) * 0.18;
    return undulation + ridge;
  }

  const TERRAIN_LEN = 380;
  const TERRAIN_SEG_Z = 84;
  const TERRAIN_SEG_X = 48;
  const terrainGeo = new THREE.PlaneGeometry(170, TERRAIN_LEN, TERRAIN_SEG_X, TERRAIN_SEG_Z);
  terrainGeo.rotateX(-Math.PI / 2);
  const tPos = terrainGeo.attributes.position;
  const tCol = new Float32Array(tPos.count * 3);
  terrainGeo.setAttribute("color", new THREE.BufferAttribute(tCol, 3));
  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.94,
    metalness: 0.02
  });
  const terrain = new THREE.Mesh(terrainGeo, terrainMat);
  terrain.receiveShadow = true;
  scene.add(terrain);

  function syncEndlessTerrain(anchorZ) {
    const snappedZ = Math.floor(anchorZ / 16) * 16;
    terrain.position.z = snappedZ + 95;
    const colors = terrainGeo.attributes.color;
    for (let i = 0; i < tPos.count; i++) {
      const lx = tPos.getX(i);
      const lz = tPos.getZ(i);
      const wz = lz + terrain.position.z;
      const wy = heightAt(lx, wz);
      tPos.setY(i, wy);
      const ax = Math.abs(lx);
      if (ax < CORRIDOR_HALF_W) {
        // Trampled golden-ochre savanna dust plain
        const trackShade = 0.5 + 0.5 * Math.sin(lx * 0.35 + wz * 0.08);
        colors.setXYZ(i, 0.56 + trackShade * 0.08, 0.42 + trackShade * 0.06, 0.24 + trackShade * 0.04);
      } else {
        // Dry savanna grass flanks & sunbaked ridge
        const grass = 0.5 + 0.5 * Math.sin(lx * 0.16 + wz * 0.11);
        colors.setXYZ(i, 0.46 + grass * 0.10, 0.42 + grass * 0.08, 0.20);
      }
    }
    tPos.needsUpdate = true;
    colors.needsUpdate = true;
    terrainGeo.computeVertexNormals();
  }
  syncEndlessTerrain(0);

  // Endless Savanna Acacia Trees & Termite Mounds flanking the stampede plain
  const ACACIA_COUNT = 34;
  const ACACIA_SPAN = 360;
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4f3825, roughness: 0.92, flatShading: true });
  const canopyMat = new THREE.MeshStandardMaterial({ color: 0x566b2f, roughness: 0.85, flatShading: true });
  const acacias = [];
  for (let i = 0; i < ACACIA_COUNT; i++) {
    const grp = new THREE.Group();
    const h = 7.5 + rng() * 5.0;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.85, h, 6), trunkMat);
    trunk.position.y = h * 0.5;
    trunk.castShadow = true;
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(5.5 + rng() * 3.5, 2.2, 1.4, 8), canopyMat);
    crown.position.y = h + 0.3;
    crown.castShadow = true;
    grp.add(trunk, crown);
    scene.add(grp);
    const side = i % 2 === 0 ? -1 : 1;
    acacias.push({
      mesh: grp,
      x: side * (CORRIDOR_HALF_W + 7.5 + rng() * 20.0),
      z: (i / ACACIA_COUNT) * ACACIA_SPAN - 40
    });
  }

  // ============================================================================
  // SHELTER BOULDERS ON THE ROAD (Cars can shelter behind them; bulls go around!)
  // ============================================================================
  const ROCK_COUNT = 16;
  const ROCK_SPAN = 320;
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x6f6254, roughness: 0.92, metalness: 0.05, flatShading: true });
  const rockAccentMat = new THREE.MeshStandardMaterial({ color: 0x574c41, roughness: 0.94, flatShading: true });
  const shelterHaloMat = new THREE.MeshBasicMaterial({
    color: 0x66e8a8,
    transparent: true,
    opacity: 0.22,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const rocks = [];
  for (let i = 0; i < ROCK_COUNT; i++) {
    const grp = new THREE.Group();
    const rad = 3.6 + rng() * 1.1;
    const main = new THREE.Mesh(new THREE.DodecahedronGeometry(rad, 1), rockMat);
    main.scale.set(1.15, 0.78, 1.05);
    main.position.y = rad * 0.45;
    main.castShadow = true;
    main.receiveShadow = true;
    grp.add(main);

    const sub = new THREE.Mesh(new THREE.DodecahedronGeometry(rad * 0.65, 0), rockAccentMat);
    sub.position.set((rng() - 0.5) * rad * 0.9, rad * 0.35, (rng() - 0.5) * rad * 0.6);
    sub.castShadow = true;
    grp.add(sub);

    // Subtle shelter zone marker right behind the rock (-Z side facing incoming bulls)
    const halo = new THREE.Mesh(new THREE.RingGeometry(rad * 0.9, rad * 1.3, 20), shelterHaloMat);
    halo.rotation.x = -Math.PI / 2;
    halo.position.set(0, 0.25, -rad * 1.6);
    grp.add(halo);

    scene.add(grp);
    const rx = (rng() - 0.5) * (CORRIDOR_HALF_W * 1.5);
    const rz = 42.0 + (i / ROCK_COUNT) * ROCK_SPAN;
    rocks.push({
      mesh: grp,
      x: rx,
      z: rz,
      radius: rad * 1.08
    });
  }

  // ============================================================================
  // PLAYER & RUNNER CONVOY (Weaving Through the Stampeding Buffalo Field!)
  // ============================================================================
  const carGroup = new THREE.Group();
  scene.add(carGroup);
  const cars = [];
  const CAR_COUNT = 3;
  const carColors = [0xff7a1a, 0x3ec8ff, 0xf2cf44];
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x20252d, roughness: 0.45, metalness: 0.72 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xd4dce4, roughness: 0.22, metalness: 0.92 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x16181c, roughness: 0.85 });
  const tireGeo = new THREE.CylinderGeometry(0.76, 0.76, 0.54, 12);
  tireGeo.rotateZ(Math.PI / 2);

  for (let i = 0; i < CAR_COUNT; i++) {
    const g = new THREE.Group();
    const chassis = new THREE.Group();
    g.add(chassis);
    const paint = new THREE.MeshStandardMaterial({ color: carColors[i], roughness: 0.24, metalness: 0.55 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.95, 4.9), paint);
    body.position.y = 0.92;
    body.castShadow = true;
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.72, 2.3), darkMetal);
    cabin.position.set(0, 1.56, -0.2);
    const bullBar = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.12, 6, 10, Math.PI), chromeMat);
    bullBar.rotation.x = Math.PI / 2;
    bullBar.position.set(0, 0.75, 2.48);
    const tailGlowMat = new THREE.MeshStandardMaterial({ color: 0x3a0500, emissive: 0x660a00, emissiveIntensity: 0.9 });
    for (const sx of [-0.78, 0.78]) {
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.22, 0.18), tailGlowMat);
      tl.position.set(sx, 1.0, -2.48);
      chassis.add(tl);
    }
    chassis.add(body, cabin, bullBar);

    const wheels = [];
    for (const wx of [-1.28, 1.28]) {
      for (const wz of [1.58, -1.58]) {
        const w = new THREE.Mesh(tireGeo, tireMat);
        w.position.set(wx, 0.76, wz);
        w.castShadow = true;
        g.add(w);
        wheels.push(w);
      }
    }

    const barBg = new THREE.Mesh(
      new THREE.PlaneGeometry(3.0, 0.30),
      new THREE.MeshBasicMaterial({ color: 0x0b0e14, transparent: true, opacity: 0.75, side: THREE.DoubleSide })
    );
    barBg.position.set(0, 3.0, 0);
    const barFillMat = new THREE.MeshBasicMaterial({ color: 0x4de88c, side: THREE.DoubleSide });
    const barFill = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 0.18), barFillMat);
    barFill.position.set(0, 0, 0.02);
    barBg.add(barFill);
    if (i === 0) barBg.visible = false;
    g.add(barBg);

    carGroup.add(g);
    const startX = i === 0 ? 0 : (i === 1 ? -18.0 : 18.0);
    const startZ = i === 0 ? 0 : -10 - i * 6;
    const baseSpd = i === 0 ? 31 : 29 + i * 1.5;
    cars.push({
      id: i,
      group: g,
      chassis,
      wheels,
      barBg,
      barFill,
      barFillMat,
      tailGlowMat,
      pos: new THREE.Vector3(startX, heightAt(startX, startZ) + 0.12, startZ),
      vel: new THREE.Vector3(0, 0, baseSpd),
      forward: new THREE.Vector3(0, 0, 1),
      baseSpeed: baseSpd,
      currentSpeed: baseSpd,
      laneHomeX: startX,
      steerVel: 0,
      avoidLockX: startX,
      slowTimer: 0,
      slowFactor: 1.0,
      hitCooldown: 0,
      rollBias: 0,
      pitchBias: 0
    });
  }

  // ============================================================================
  // STAMPEDING CAPE BUFFALO HERD (CUBEFIELD-STYLE INCOMING OBSTACLES!)
  // InstancedMesh rigid-part assembly for 64 galloping buffalos at 60 FPS!
  // ============================================================================
  const MAX_BUFFALO = 72;
  const hideMat = new THREE.MeshStandardMaterial({ color: 0x26211e, roughness: 0.86, flatShading: true });
  const humpMat = new THREE.MeshStandardMaterial({ color: 0x1a1513, roughness: 0.92, flatShading: true });
  const hornMat = new THREE.MeshStandardMaterial({ color: 0xd4c9b2, roughness: 0.38, metalness: 0.08, flatShading: true });
  const bossMat = new THREE.MeshStandardMaterial({ color: 0x423a32, roughness: 0.65, flatShading: true });
  const chargerEyeMat = new THREE.MeshBasicMaterial({ color: 0xff3b1f });

  // Torso barrel + hunched shoulder hump + head + boss + twin curved horns + 4 galloping legs + charger eyes
  const torsoGeo = new THREE.BoxGeometry(2.15, 1.95, 4.1);
  const humpGeo = new THREE.DodecahedronGeometry(1.45, 0);
  const headGeo = new THREE.BoxGeometry(1.45, 1.35, 1.55);
  const bossGeo = new THREE.BoxGeometry(1.85, 0.58, 0.85);
  const hornGeo = new THREE.ConeGeometry(0.28, 1.55, 6);
  const legGeo = new THREE.CylinderGeometry(0.26, 0.18, 1.65, 6);
  const eyeGeo = new THREE.SphereGeometry(0.24, 6, 6);

  const torsoInst = new THREE.InstancedMesh(torsoGeo, hideMat, MAX_BUFFALO);
  const humpInst = new THREE.InstancedMesh(humpGeo, humpMat, MAX_BUFFALO);
  const headInst = new THREE.InstancedMesh(headGeo, hideMat, MAX_BUFFALO);
  const bossInst = new THREE.InstancedMesh(bossGeo, bossMat, MAX_BUFFALO);
  const hornLInst = new THREE.InstancedMesh(hornGeo, hornMat, MAX_BUFFALO);
  const hornRInst = new THREE.InstancedMesh(hornGeo, hornMat, MAX_BUFFALO);
  const legInst = new THREE.InstancedMesh(legGeo, hideMat, MAX_BUFFALO * 4);
  const chargerEyeInst = new THREE.InstancedMesh(eyeGeo, chargerEyeMat, MAX_BUFFALO * 2);

  for (const im of [torsoInst, humpInst, headInst, bossInst, hornLInst, hornRInst, legInst, chargerEyeInst]) {
    im.castShadow = im !== chargerEyeInst;
    im.frustumCulled = false;
    scene.add(im);
  }

  const buffalos = [];
  function spawnBuffalo(b, minZ, maxZ, idx) {
    // ~30% are aggressive Player-Targeting Charger Bulls; ~70% are lane stampede bulls
    b.isCharger = (idx % 3 === 0);
    b.x = (rng() - 0.5) * (CORRIDOR_HALF_W * 1.88);
    b.z = minZ + rng() * (maxZ - minZ);
    b.scale = b.isCharger ? (1.08 + rng() * 0.22) : (0.86 + rng() * 0.26);
    b.speed = b.isCharger ? (19.0 + rng() * 7.0) : (15.0 + rng() * 8.0);
    b.vx = 0;
    b.rockSide = rng() < 0.5 ? -1 : 1;
    b.phase = rng() * Math.PI * 2;
    b.freq = 9.5 + rng() * 3.5;

    // Ensure initial spawn does not overlap a road rock
    for (const rk of rocks) {
      const dx = b.x - rk.x;
      const dz = b.z - rk.z;
      const minD = rk.radius + 3.0;
      if (dx * dx + dz * dz < minD * minD) {
        b.x = THREE.MathUtils.clamp(rk.x + (dx >= 0 ? 1 : -1) * (minD + 1.5), -(CORRIDOR_HALF_W - 2), CORRIDOR_HALF_W - 2);
      }
    }
  }

  for (let i = 0; i < MAX_BUFFALO; i++) {
    const b = { x: 0, z: 0, vx: 0, isCharger: false, rockSide: 1, scale: 1, speed: 19, phase: 0, freq: 10 };
    spawnBuffalo(b, 48.0, 300.0, i);
    buffalos.push(b);
  }

  // Stampede Hoof Dust Clouds
  const DUST_MAX = 140;
  const dustParts = [];
  const dustGeo = new THREE.DodecahedronGeometry(1.15, 0);
  const dustMat = new THREE.MeshBasicMaterial({ color: 0xd9b382, transparent: true, opacity: 0.42 });
  const dustInst = new THREE.InstancedMesh(dustGeo, dustMat, DUST_MAX);
  dustInst.frustumCulled = false;
  scene.add(dustInst);
  for (let i = 0; i < DUST_MAX; i++) {
    dustParts.push({ pos: new THREE.Vector3(0, -150, 0), vel: new THREE.Vector3(), life: 0 });
  }
  let dustCursor = 0;
  function spawnDust(x, y, z) {
    const d = dustParts[dustCursor];
    dustCursor = (dustCursor + 1) % DUST_MAX;
    d.pos.set(x + (rng() - 0.5) * 1.4, y + 0.5, z + 1.8);
    d.vel.set((rng() - 0.5) * 3, 1.8 + rng() * 2.5, 4 + rng() * 5);
    d.life = 0.75 + rng() * 0.45;
  }

  let simTime = 0;
  let surgeTimer = 0;
  let totalHornHits = 0;
  let totalWrecks = 0;

  const playerCar = cars[0];
  const dummy = new THREE.Object3D();
  const _look = new THREE.Vector3();

  function update(dt, params, targetOverride, driveInput = null) {
    const activeCount = Math.min(MAX_BUFFALO, Math.max(16, Math.round(params.herdSize ?? 38)));
    const stampedeSpeed = params.stampedeSpeed ?? 1.0;
    const speedMult = params.speed ?? 1.0;
    if (surgeTimer > 0) surgeTimer = Math.max(0, surgeTimer - dt);
    simTime += dt;

    const pZ = playerCar.pos.z;

    // 0. Recycle & place road shelter rocks ahead along +Z
    let maxRockZ = pZ + 60;
    for (let i = 0; i < ROCK_COUNT; i++) {
      if (rocks[i].z > maxRockZ) maxRockZ = rocks[i].z;
    }
    let playerSheltered = false;
    for (let i = 0; i < ROCK_COUNT; i++) {
      const rk = rocks[i];
      if (rk.z < pZ - 26.0) {
        rk.z = maxRockZ + 18.0 + rng() * 12.0;
        maxRockZ = rk.z;
        rk.x = (rng() - 0.5) * (CORRIDOR_HALF_W * 1.5);
      }
      rk.mesh.position.set(rk.x, heightAt(rk.x, rk.z), rk.z);
      if (rk.z > pZ + 1.0 && rk.z < pZ + 18.0 && Math.abs(playerCar.pos.x - rk.x) < rk.radius + 1.4) {
        playerSheltered = true;
      }
    }

    // 1. Update Charging Buffalo Herd (Lane Stampede Bulls + Player-Targeting Charger Bulls; ALL go around rocks!)
    let aheadCount = 0;
    let chargerCount = 0;
    let chargerSteerEvents = 0;
    let minBullRockClearance = Infinity;
    let sumVelZ = 0;
    const spawnMin = surgeTimer > 0 ? pZ + 120.0 : pZ + 180.0;
    const spawnMax = surgeTimer > 0 ? pZ + 250.0 : pZ + 320.0;

    for (let i = 0; i < activeCount; i++) {
      const b = buffalos[i];
      const chargeV = b.speed * stampedeSpeed * speedMult * (surgeTimer > 0 ? 1.32 : 1.0);
      b.z -= chargeV * dt;

      if (b.z < pZ - 22.0) {
        spawnBuffalo(b, spawnMin, spawnMax, i);
      }

      const dz = b.z - pZ;
      if (dz > 4.0 && dz < 160.0) aheadCount++;
      if (b.isCharger) chargerCount++;
      sumVelZ -= chargeV;

      // Steering: Charger bulls aim at player unless blocked by a rock; ALL bulls detour smoothly around road rocks!
      let targetVx = 0;
      let blockedByRock = false;
      for (let ri = 0; ri < ROCK_COUNT; ri++) {
        const rk = rocks[ri];
        const rdz = b.z - rk.z; // positive when rock is ahead of oncoming bull (-Z)
        const rdx = b.x - rk.x;
        const avoidW = rk.radius + 3.2;
        if (rdz > -4.0 && rdz < 28.0 && Math.abs(rdx) < avoidW) {
          blockedByRock = true;
          const goSide = Math.abs(rdx) > 0.35 ? Math.sign(rdx) : b.rockSide;
          const urgency = 1.0 - THREE.MathUtils.clamp(Math.max(0, rdz) / 28.0, 0, 1);
          targetVx += goSide * (18.0 + 18.0 * urgency);
        }
      }

      if (b.isCharger && !blockedByRock && dz > 5.0 && dz < 120.0) {
        const toPlayerX = playerCar.pos.x - b.x;
        if (Math.abs(toPlayerX) > 0.6) {
          targetVx += THREE.MathUtils.clamp(toPlayerX * 0.9, -11.5, 11.5);
          chargerSteerEvents++;
        }
      }

      b.vx += (targetVx - b.vx) * Math.min(1, dt * 6.5);
      b.x = THREE.MathUtils.clamp(b.x + b.vx * dt, -(CORRIDOR_HALF_W - 1.8), CORRIDOR_HALF_W - 1.8);

      // Hard clearance around every road rock so bulls NEVER pass through shelter boulders!
      for (let ri = 0; ri < ROCK_COUNT; ri++) {
        const rk = rocks[ri];
        const dx = b.x - rk.x;
        const dzR = b.z - rk.z;
        const minD = rk.radius + 2.0 * b.scale;
        const distSq = dx * dx + dzR * dzR;
        if (distSq < minD * minD) {
          const dist = Math.sqrt(distSq) || 0.01;
          const nx = Math.abs(dx) > 0.1 ? dx / dist : b.rockSide;
          const nz = dzR / dist;
          b.x = rk.x + nx * (minD + 0.15);
          b.z = rk.z + nz * (minD + 0.15);
        }
        const clearD = Math.hypot(b.x - rk.x, b.z - rk.z) - rk.radius;
        if (clearD < minBullRockClearance) minBullRockClearance = clearD;
      }

      const gy = heightAt(b.x, b.z);
      const s = b.scale;
      const gallopCycle = simTime * b.freq * speedMult + b.phase;
      const bounce = Math.abs(Math.sin(gallopCycle)) * 0.48 * s;
      const pitch = Math.cos(gallopCycle) * 0.14;
      const steerYaw = Math.atan2(-b.vx, chargeV);
      const yaw = Math.PI + THREE.MathUtils.clamp(steerYaw, -0.55, 0.55); // Facing -Z + steer angle!

      // Torso
      dummy.position.set(b.x, gy + 1.65 * s + bounce, b.z);
      dummy.rotation.set(pitch, yaw, 0);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      torsoInst.setMatrixAt(i, dummy.matrix);

      // Shoulder hump
      const fx = Math.sin(yaw);
      const fz = Math.cos(yaw);
      dummy.position.set(b.x + fx * 0.85 * s, gy + 2.35 * s + bounce, b.z + fz * 0.85 * s);
      dummy.rotation.set(pitch, yaw, 0);
      dummy.scale.set(1.05 * s, 0.95 * s, 1.25 * s);
      dummy.updateMatrix();
      humpInst.setMatrixAt(i, dummy.matrix);

      // Lowered charging head + central horn boss
      dummy.position.set(b.x + fx * 2.35 * s, gy + 1.42 * s + bounce, b.z + fz * 2.35 * s);
      dummy.rotation.set(0.32 + pitch, yaw, 0);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      headInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(b.x + fx * 2.55 * s, gy + 2.02 * s + bounce, b.z + fz * 2.55 * s);
      dummy.rotation.set(0.28 + pitch, yaw, 0);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      bossInst.setMatrixAt(i, dummy.matrix);

      // Wide sweeping Cape Buffalo Horns
      const rx = fz;
      const rz = -fx;
      dummy.position.set(b.x + fx * 2.48 * s - rx * 1.05 * s, gy + 2.05 * s + bounce, b.z + fz * 2.48 * s - rz * 1.05 * s);
      dummy.rotation.set(0.15, yaw - Math.PI, 1.05);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      hornLInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(b.x + fx * 2.48 * s + rx * 1.05 * s, gy + 2.05 * s + bounce, b.z + fz * 2.48 * s + rz * 1.05 * s);
      dummy.rotation.set(0.15, yaw - Math.PI, -1.05);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      hornRInst.setMatrixAt(i, dummy.matrix);

      // Glowing crimson eyes on Player-Targeting Charger Bulls so players spot them coming!
      if (b.isCharger) {
        for (let ei = 0; ei < 2; ei++) {
          const es = ei === 0 ? -1 : 1;
          dummy.position.set(
            b.x + fx * 2.95 * s + rx * es * 0.56 * s,
            gy + 1.65 * s + bounce,
            b.z + fz * 2.95 * s + rz * es * 0.56 * s
          );
          dummy.rotation.set(0, 0, 0);
          dummy.scale.setScalar(s);
          dummy.updateMatrix();
          chargerEyeInst.setMatrixAt(i * 2 + ei, dummy.matrix);
        }
      } else {
        for (let ei = 0; ei < 2; ei++) {
          dummy.position.set(0, -300, 0);
          dummy.scale.setScalar(0.001);
          dummy.updateMatrix();
          chargerEyeInst.setMatrixAt(i * 2 + ei, dummy.matrix);
        }
      }

      // 4 Galloping Legs
      const legOffsets = [
        [-0.78, -1.35, 0.0],
        [0.78, -1.35, 0.45],
        [-0.78, 1.35, Math.PI],
        [0.78, 1.35, Math.PI + 0.45]
      ];
      for (let li = 0; li < 4; li++) {
        const [lx, lz, lPhase] = legOffsets[li];
        const swing = Math.sin(gallopCycle + lPhase) * 0.72;
        dummy.position.set(
          b.x + lx * s,
          gy + 0.85 * s + Math.max(0, Math.cos(gallopCycle + lPhase)) * 0.45 * s,
          b.z + lz * s + Math.sin(swing) * 0.35 * s
        );
        dummy.rotation.set(swing, 0, 0);
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        legInst.setMatrixAt(i * 4 + li, dummy.matrix);
      }

      if (dz > -8 && dz < 75 && rng() < 0.08) {
        spawnDust(b.x, gy, b.z);
      }
    }

    for (let i = activeCount; i < MAX_BUFFALO; i++) {
      dummy.position.set(0, -300, 0);
      dummy.scale.setScalar(0.001);
      dummy.updateMatrix();
      torsoInst.setMatrixAt(i, dummy.matrix);
      humpInst.setMatrixAt(i, dummy.matrix);
      headInst.setMatrixAt(i, dummy.matrix);
      bossInst.setMatrixAt(i, dummy.matrix);
      hornLInst.setMatrixAt(i, dummy.matrix);
      hornRInst.setMatrixAt(i, dummy.matrix);
      for (let li = 0; li < 4; li++) legInst.setMatrixAt(i * 4 + li, dummy.matrix);
      for (let ei = 0; ei < 2; ei++) chargerEyeInst.setMatrixAt(i * 2 + ei, dummy.matrix);
    }
    for (const im of [torsoInst, humpInst, headInst, bossInst, hornLInst, hornRInst, legInst, chargerEyeInst]) {
      im.instanceMatrix.needsUpdate = true;
    }

    // 2. Update Runner Vehicles (+Z direction) with Cubefield Obstacle Avoidance & Horn-Ram Collisions
    for (let ci = 0; ci < cars.length; ci++) {
      const c = cars[ci];
      if (c.slowTimer > 0) {
        c.slowTimer -= dt;
        if (c.slowTimer <= 0) c.slowFactor = 1.0;
      }
      if (c.hitCooldown > 0) c.hitCooldown -= dt;

      const targetSpd = c.baseSpeed * c.slowFactor * speedMult;
      if (ci === 0 && driveInput && (driveInput.throttle !== 0 || driveInput.steer !== 0)) {
        // Player manual driving: in +Z forward view, +X is screen-LEFT and -X is screen-RIGHT!
        const goalSpd = driveInput.throttle >= 0
          ? targetSpd * (0.75 + 0.45 * driveInput.throttle)
          : 15.0;
        c.currentSpeed += (goalSpd - c.currentSpeed) * Math.min(1, dt * 5.0);
        const targetSteerV = -driveInput.steer * 26.0;
        c.steerVel += (targetSteerV - c.steerVel) * Math.min(1, dt * 11.0);
        c.pos.x = THREE.MathUtils.clamp(c.pos.x + c.steerVel * dt, -(CORRIDOR_HALF_W - 2.2), CORRIDOR_HALF_W - 2.2);
        c.pos.z += c.currentSpeed * dt;
        c.forward.set(THREE.MathUtils.clamp(c.steerVel * 0.015, -0.35, 0.35), 0, 1).normalize();
        c.rollBias += (THREE.MathUtils.clamp(driveInput.steer * 0.10, -0.12, 0.12) - c.rollBias) * Math.min(1, dt * 8);
      } else {
        // Smooth gap-seeking AI (samples candidate lanes around car so there is ZERO sign-flip vibration!)
        c.currentSpeed += (targetSpd - c.currentSpeed) * Math.min(1, dt * 4.0);
        const lookAhead = ci === 0 ? 52.0 : 38.0;
        let bestX = c.avoidLockX;
        let bestScore = -1e9;
        for (let cand = -34; cand <= 34; cand += 4.25) {
          let clearance = 999;
          for (let bi = 0; bi < activeCount; bi++) {
            const b = buffalos[bi];
            const dz = b.z - c.pos.z;
            if (dz > -1.5 && dz < lookAhead) {
              const dx = Math.abs(cand - b.x);
              const scoreDist = dx + dz * 0.14;
              if (scoreDist < clearance) clearance = scoreDist;
            }
          }
          // Avoid colliding directly into road rocks (while still allowing cars to tuck behind them!)
          for (let ri = 0; ri < ROCK_COUNT; ri++) {
            const rk = rocks[ri];
            const dz = rk.z - c.pos.z;
            if (dz > -1.5 && dz < 26.0 && Math.abs(cand - rk.x) < rk.radius + 1.9) {
              clearance = Math.min(clearance, Math.abs(cand - rk.x) * 0.4);
            }
          }
          // Slightly prefer staying near current X & lane home to prevent jittery lane hopping
          const travelCost = Math.abs(cand - c.pos.x) * 0.18 + Math.abs(cand - c.laneHomeX) * 0.04;
          const totalScore = Math.min(clearance, 14.0) - travelCost;
          if (totalScore > bestScore) {
            bestScore = totalScore;
            bestX = cand;
          }
        }
        c.avoidLockX += (bestX - c.avoidLockX) * Math.min(1, dt * 5.0);
        const desiredSteer = THREE.MathUtils.clamp((c.avoidLockX - c.pos.x) * 2.4, -20.0, 20.0);
        c.steerVel += (desiredSteer - c.steerVel) * Math.min(1, dt * 8.0);
        c.pos.x = THREE.MathUtils.clamp(c.pos.x + c.steerVel * dt, -(CORRIDOR_HALF_W - 2.2), CORRIDOR_HALF_W - 2.2);
        c.pos.z += c.currentSpeed * dt;
        c.forward.set(THREE.MathUtils.clamp(c.steerVel / Math.max(16, c.currentSpeed), -0.32, 0.32), 0, 1).normalize();
        c.rollBias += (THREE.MathUtils.clamp(-c.steerVel * 0.005, -0.09, 0.09) - c.rollBias) * Math.min(1, dt * 7);

        if (ci > 0) {
          const dzRel = c.pos.z - pZ;
          if (dzRel < -36) c.pos.z = pZ + 95 + ci * 12;
          else if (dzRel > 125) c.pos.z = pZ - 22;
        }
      }

      // Smooth slide around road shelter rocks so cars NEVER get stuck or clip inside boulders!
      for (let ri = 0; ri < ROCK_COUNT; ri++) {
        const rk = rocks[ri];
        const dxR = c.pos.x - rk.x;
        const dzR = c.pos.z - rk.z;
        const minCarD = rk.radius + 1.65;
        const dSq = dxR * dxR + dzR * dzR;
        if (dSq < minCarD * minCarD) {
          const d = Math.sqrt(dSq) || 0.01;
          const pushX = Math.abs(dxR) > 0.1 ? dxR / d : (ci % 2 === 0 ? 1 : -1);
          const pushZ = dzR / d;
          c.pos.x = THREE.MathUtils.clamp(rk.x + pushX * (minCarD + 0.05), -(CORRIDOR_HALF_W - 2.0), CORRIDOR_HALF_W - 2.0);
          c.pos.z = rk.z + pushZ * (minCarD + 0.05);
        }
      }

      // Clean non-vibrating Horn-Ram Collision (tight visual hitbox, smooth slowdown, zero bounce-lock!)
      for (let bi = 0; bi < activeCount; bi++) {
        const b = buffalos[bi];
        const dx = c.pos.x - b.x;
        const dz = c.pos.z - b.z;
        if (Math.abs(dx) < 1.55 * b.scale && Math.abs(dz) < 2.3 * b.scale && c.hitCooldown <= 0) {
          if (c.slowTimer <= 0.05) totalHornHits++;
          c.slowFactor = 0.42;
          c.slowTimer = 1.1;
          c.currentSpeed = Math.min(c.currentSpeed, c.baseSpeed * 0.45);
          c.hitCooldown = 1.6;
          spawnDust(b.x, heightAt(b.x, b.z), b.z);
          if (ci > 0 && rng() < 0.18) totalWrecks++;
        }
      }

      const gy = heightAt(c.pos.x, c.pos.z);
      c.pos.y = gy + 0.12;
      c.vel.copy(c.forward).multiplyScalar(c.currentSpeed);
      c.group.position.copy(c.pos);
      const aheadY = heightAt(c.pos.x + c.forward.x * 3, c.pos.z + c.forward.z * 3);
      _look.set(c.pos.x + c.forward.x * 5, aheadY + 0.12, c.pos.z + c.forward.z * 5);
      c.group.lookAt(_look);
      c.chassis.rotation.set(0, 0, c.rollBias);

      for (const w of c.wheels) w.rotation.x += c.currentSpeed * dt * 1.4;
      c.tailGlowMat.emissive.setHex(c.slowTimer > 0 ? 0xff2200 : 0x550800);
      c.tailGlowMat.emissiveIntensity = c.slowTimer > 0 ? 2.8 : 0.9;
      const pct = THREE.MathUtils.clamp(c.currentSpeed / c.baseSpeed, 0, 1);
      c.barFill.scale.x = Math.max(0.05, pct);
      c.barFill.position.x = -(1 - Math.max(0.05, pct)) * 1.4;
      c.barFillMat.color.setHex(pct < 0.45 ? 0xff4b3e : pct < 0.85 ? 0xf6b93b : 0x4de88c);
    }

    // 3. Endless Savanna Terrain & Acacia Trees
    syncEndlessTerrain(pZ);
    for (let i = 0; i < ACACIA_COUNT; i++) {
      const a = acacias[i];
      if (a.z < pZ - 50) a.z += ACACIA_SPAN;
      a.mesh.position.set(a.x, heightAt(a.x, a.z), a.z);
    }

    // 4. Stampede Dust Plumes
    for (let i = 0; i < DUST_MAX; i++) {
      const d = dustParts[i];
      if (d.life > 0) {
        d.life -= dt;
        d.pos.addScaledVector(d.vel, dt);
        dummy.position.copy(d.pos);
        dummy.scale.setScalar(Math.max(0.1, (1.2 - d.life * 0.5) * 1.9));
      } else {
        dummy.position.set(0, -150, 0);
        dummy.scale.setScalar(0.01);
      }
      dummy.updateMatrix();
      dustInst.setMatrixAt(i, dummy.matrix);
    }
    dustInst.instanceMatrix.needsUpdate = true;
    sky.material.uniforms.uTime.value = simTime;

    const slowedNow = cars.filter(c => c.slowTimer > 0).length;
    return {
      status: surgeTimer > 0 ? "MASSIVE BUFFALO STAMPEDE SURGE!" : playerSheltered ? "Sheltered Behind Rock — Bulls Splitting Around!" : "Dodging Stampede & Player-Charging Bulls",
      metrics: [
        ["Charging Herd", `${aheadCount}/${activeCount} (${chargerCount} chargers)`],
        ["Slowed (Horn Ram)", `${slowedNow} (${totalHornHits} hits)`],
        ["Shelter Rocks", playerSheltered ? "IN COVER" : `${ROCK_COUNT} on road`],
        ["Runner Dist", `${Math.round(pZ)} m`]
      ],
      carSummaries: cars.map(c => ({
        id: c.id + 1,
        pct: Math.round((c.currentSpeed / c.baseSpeed) * 100),
        state: c.slowTimer > 0 ? "HORN RAM" : (c.id === 0 && playerSheltered) ? "SHELTERED" : "RACING"
      })),
      focus: playerCar.pos.clone().add(new THREE.Vector3(0, 2.2, 8.0)),
      leadCar: playerCar,
      anchor: playerCar.pos.clone().add(new THREE.Vector3(0, 5.2, -13.0)),
      debugBuffalo: {
        activeCount,
        aheadCount,
        chargerCount,
        chargerSteerEvents,
        rockCount: ROCK_COUNT,
        minBullRockClearance,
        avgVelZ: sumVelZ / activeCount,
        playerZ: pZ,
        totalHornHits
      }
    };
  }

  return {
    meta: {
      id: "buffalo",
      name: "8 · Savanna Buffalo Stampede",
      subtitle: "Cubefield Stampede · Player-Charging Bulls & Road Shelter Rocks",
      environmentName: "Golden Sunlit Savanna Stampede Gorge",
      howItWorks: "Endless straight runner corridor: dodge lane-charging buffalos and red-eyed Charger Bulls that steer toward you. Pull behind large road rocks for shelter—all bulls detour cleanly around the boulders!",
      actionLabel: "Stampede Surge (Space)",
      defaultCamMode: "drive",
      controls: [
        { key: "speed", label: "Runner Speed", min: 0.3, max: 2.0, step: 0.05, default: 1.0, unit: "x" },
        { key: "herdSize", label: "Herd Density", min: 16, max: 72, step: 2, default: 38, unit: "" },
        { key: "stampedeSpeed", label: "Charge Speed", min: 0.5, max: 2.0, step: 0.05, default: 1.0, unit: "x" }
      ],
      defaultCamera: { offset: new THREE.Vector3(0, 4.6, -12.5), lookOffset: new THREE.Vector3(0, 2.2, 8.0) }
    },
    scene,
    heightAt,
    update,
    onTriggerAction: () => { surgeTimer = 3.5; },
    getSamplePoints: () => buffalos.slice(0, 32).map(b => new THREE.Vector3(b.x, heightAt(b.x, b.z) + 1.6, b.z)),
    dispose: () => {
      terrain.geometry.dispose();
      terrain.material.dispose();
    }
  };
}
