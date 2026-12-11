import * as THREE from "three";
import { mulberry32, createSkyDome } from "../shared/envUtils.js";

export function createSwarmWorld(seed = 1) {
  const rng = mulberry32(seed + 505);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x7d8c5e, 0.0022);

  const sunDir = new THREE.Vector3(0.42, 0.64, 0.64).normalize();
  const sky = createSkyDome({
    zenith: 0x265e8a,
    mid: 0x76a29c,
    horizon: 0xf4df9c,
    sunColor: 0xfff5c0,
    sunDir,
    cloudIntensity: 0.42
  });
  scene.add(sky);

  scene.add(new THREE.HemisphereLight(0xfff0b8, 0x2f4826, 1.35));
  const sun = new THREE.DirectionalLight(0xffeeb0, 3.0);
  sun.position.copy(sunDir).multiplyScalar(220);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 20;
  sun.shadow.camera.far = 420;
  sun.shadow.camera.left = -130;
  sun.shadow.camera.right = 130;
  sun.shadow.camera.top = 130;
  sun.shadow.camera.bottom = -130;
  scene.add(sun);

  const ROAD_HALF_W = 15.5;

  // Straight Runner Highway Terrain: smooth rolling highway along +Z, canyon hills on left & right
  function heightAt(x, z) {
    const roadWave = Math.sin(z * 0.014) * 1.6 + Math.cos(z * 0.0065) * 1.1;
    const bankDist = Math.max(0, Math.abs(x) - (ROAD_HALF_W + 1.5));
    const valleyWall = Math.pow(bankDist, 1.24) * 0.46;
    const sideNoise = bankDist > 0 ? Math.sin(x * 0.085 + z * 0.032) * Math.min(2.6, bankDist * 0.14) : 0;
    return roadWave + valleyWall + sideNoise;
  }

  // Endless Recycled Terrain Mesh (shifts in 40m grid steps ahead of player so runner track never ends!)
  const TERRAIN_W = 300;
  const TERRAIN_L = 560;
  const SEG_X = 64;
  const SEG_Z = 112;
  const TERRAIN_STEP = 40;
  const terrainGeo = new THREE.PlaneGeometry(TERRAIN_W, TERRAIN_L, SEG_X, SEG_Z);
  terrainGeo.rotateX(-Math.PI / 2);
  const posAttr = terrainGeo.attributes.position;
  const colAttr = new THREE.BufferAttribute(new Float32Array(posAttr.count * 3), 3);
  terrainGeo.setAttribute("color", colAttr);
  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.90,
    metalness: 0.04
  });
  const terrain = new THREE.Mesh(terrainGeo, terrainMat);
  terrain.receiveShadow = true;
  scene.add(terrain);

  let lastTerrainOriginZ = Infinity;
  const _colTmp = new THREE.Color();
  function syncEndlessTerrain(centerZ) {
    const snappedZ = Math.floor(centerZ / TERRAIN_STEP) * TERRAIN_STEP + 140;
    if (snappedZ === lastTerrainOriginZ) return;
    lastTerrainOriginZ = snappedZ;
    terrain.position.z = snappedZ;

    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vz = posAttr.getZ(i) + snappedZ;
      const vy = heightAt(vx, vz);
      posAttr.setY(i, vy);

      const onRoad = Math.abs(vx) <= ROAD_HALF_W;
      const onShoulder = Math.abs(vx) <= ROAD_HALF_W + 1.6;
      if (onRoad) {
        const stripe = 0.5 + 0.5 * Math.sin(vz * 0.25);
        _colTmp.setRGB(0.16 + stripe * 0.015, 0.18 + stripe * 0.015, 0.20 + stripe * 0.015);
      } else if (onShoulder) {
        _colTmp.setRGB(0.46, 0.40, 0.24);
      } else {
        const grass = 0.5 + 0.5 * Math.sin(vx * 0.09 + vz * 0.06);
        const slopeTint = THREE.MathUtils.clamp((vy - 4) / 24, 0, 1);
        _colTmp.setRGB(
          0.22 + grass * 0.13 + slopeTint * 0.22,
          0.35 + grass * 0.14 + slopeTint * 0.10,
          0.14 + slopeTint * 0.14
        );
      }
      colAttr.setXYZ(i, _colTmp.r, _colTmp.g, _colTmp.b);
    }
    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
    terrainGeo.computeVertexNormals();
  }
  syncEndlessTerrain(0);

  // Endless Recycled Highway Lane Dashes & Runner Edge Kerbs
  const LANE_SEG_COUNT = 56;
  const LANE_SPACING = 10.0;
  const dashGeo = new THREE.BoxGeometry(0.45, 0.10, 4.6);
  const dashMat = new THREE.MeshBasicMaterial({ color: 0xf4c542 });
  const dashInst = new THREE.InstancedMesh(dashGeo, dashMat, LANE_SEG_COUNT * 2);
  dashInst.frustumCulled = false;

  const kerbGeo = new THREE.BoxGeometry(0.95, 0.42, 6.4);
  const kerbMat = new THREE.MeshBasicMaterial({ color: 0xffaa2b, transparent: true, opacity: 0.78 });
  const kerbInst = new THREE.InstancedMesh(kerbGeo, kerbMat, LANE_SEG_COUNT * 2);
  kerbInst.frustumCulled = false;
  scene.add(dashInst, kerbInst);

  // Endless Recycled Towering Monolith Gates & Grass Clusters lining the straight track
  const MONOLITH_COUNT = 16;
  const MONOLITH_SPAN = 560;
  const monolithMat = new THREE.MeshStandardMaterial({ color: 0x5c6053, roughness: 0.88, flatShading: true });
  const mossMat = new THREE.MeshStandardMaterial({ color: 0x4b772e, roughness: 0.9 });
  const monoliths = [];
  for (let i = 0; i < MONOLITH_COUNT; i++) {
    const side = (i % 2 === 0) ? -1 : 1;
    const x = side * (22.0 + rng() * 16.0);
    const z = -60 + i * (MONOLITH_SPAN / MONOLITH_COUNT);
    const h = 24 + rng() * 20;
    const w = 5.5 + rng() * 3.5;
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(w, h, w * 0.85), monolithMat);
    pillar.rotation.set((rng() - 0.5) * 0.10, rng() * Math.PI, (rng() - 0.5) * 0.10);
    pillar.castShadow = true;
    pillar.receiveShadow = true;
    scene.add(pillar);
    monoliths.push({ mesh: pillar, x, z, h, r: w * 0.7 });
  }

  const GRASS_COUNT = 140;
  const grassGeo = new THREE.ConeGeometry(0.75, 2.8, 4);
  const grassInst = new THREE.InstancedMesh(grassGeo, mossMat, GRASS_COUNT);
  grassInst.frustumCulled = false;
  scene.add(grassInst);
  const grassData = [];
  for (let i = 0; i < GRASS_COUNT; i++) {
    const side = (i % 2 === 0) ? -1 : 1;
    grassData.push({
      x: side * (18.5 + rng() * 38.0),
      z: -60 + rng() * MONOLITH_SPAN,
      rotY: rng() * Math.PI,
      scale: 0.8 + rng() * 1.1
    });
  }

  // Sunlit pollen motes tiled around the player
  const POLLEN_COUNT = 220;
  const pollenOffsets = [];
  for (let i = 0; i < POLLEN_COUNT; i++) {
    pollenOffsets.push({ x: (rng() - 0.5) * 90, y: 2 + rng() * 24, z: -40 + rng() * 220 });
  }
  const pollenPos = new Float32Array(POLLEN_COUNT * 3);
  const pollenGeo = new THREE.BufferGeometry();
  pollenGeo.setAttribute("position", new THREE.BufferAttribute(pollenPos, 3));
  scene.add(new THREE.Points(pollenGeo, new THREE.PointsMaterial({ color: 0xfff3a8, size: 0.65, transparent: true, opacity: 0.65 })));

  // ============================================================================
  // STRAIGHT RUNNER-GAME CONVOY (PLAYER LEAD CAR + 5 ESCORT RALLY CARS)
  // ============================================================================
  const cars = [];
  const carGroup = new THREE.Group();
  scene.add(carGroup);
  const bodyColors = [0xff4b2b, 0x2ec4ff, 0xf2b705, 0x4de88c, 0xc768ff, 0xff8a3d];
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1a1f26, roughness: 0.42, metalness: 0.88 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xcfd6de, roughness: 0.18, metalness: 0.94 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x8ae0ff, roughness: 0.14, metalness: 0.72, emissive: 0x0f2f40 });
  const headGlow = new THREE.MeshBasicMaterial({ color: 0xfff5cc });
  const tireGeo = new THREE.CylinderGeometry(0.76, 0.76, 0.62, 14);
  tireGeo.rotateZ(Math.PI / 2);
  const rimGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.66, 8);
  rimGeo.rotateZ(Math.PI / 2);
  const hullGeo = new THREE.CylinderGeometry(1.15, 1.55, 5.4, 6);
  hullGeo.rotateX(Math.PI / 2);
  hullGeo.scale(1.18, 0.56, 1.0);

  const laneStarts = [0.0, -9.5, 9.5, -5.0, 5.0, -10.5];
  const zOffsets = [0.0, 14.0, 26.0, 42.0, 58.0, -14.0];

  for (let i = 0; i < 6; i++) {
    const g = new THREE.Group();
    const chassis = new THREE.Group();
    g.add(chassis);
    const paintMat = new THREE.MeshStandardMaterial({
      color: bodyColors[i % bodyColors.length],
      roughness: 0.30,
      metalness: 0.72
    });
    const tailGlowMat = new THREE.MeshStandardMaterial({
      color: 0xff2a18,
      emissive: 0x550800,
      emissiveIntensity: 1.0,
      roughness: 0.25
    });

    const lowerTub = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.58, 5.5), darkMetal);
    lowerTub.position.y = 0.72;
    lowerTub.castShadow = true;
    chassis.add(lowerTub);

    const upperBody = new THREE.Mesh(hullGeo, paintMat);
    upperBody.position.set(0, 1.05, 0.05);
    upperBody.castShadow = true;
    chassis.add(upperBody);

    const cabin = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.18, 2.5, 6), glassMat);
    cabin.rotation.x = Math.PI / 2;
    cabin.scale.set(1.1, 0.68, 1.0);
    cabin.position.set(0, 1.52, -0.25);
    chassis.add(cabin);

    const bullBar = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.12, 6, 10, Math.PI), chromeMat);
    bullBar.rotation.x = Math.PI / 2;
    bullBar.position.set(0, 0.75, 2.75);
    chassis.add(bullBar);

    const spoiler = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.14, 0.72), darkMetal);
    spoiler.position.set(0, 1.85, -2.45);
    spoiler.rotation.x = 0.16;
    chassis.add(spoiler);

    for (const sx of [-0.95, 0.95]) {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.55, 0.35), chromeMat);
      strut.position.set(sx, 1.56, -2.4);
      const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.6, 8), chromeMat);
      exhaust.rotation.x = Math.PI / 2;
      exhaust.position.set(sx * 0.55, 0.85, -2.85);
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.24, 0.2), headGlow);
      hl.position.set(sx, 0.96, 2.75);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.25, 0.22), tailGlowMat);
      tl.position.set(sx, 1.05, -2.75);
      chassis.add(strut, exhaust, hl, tl);
    }

    const wheels = [];
    for (const wx of [-1.45, 1.45]) {
      for (const wz of [1.72, -1.72]) {
        const wg = new THREE.Group();
        wg.position.set(wx, 0.76, wz);
        const tire = new THREE.Mesh(tireGeo, darkMetal);
        const rim = new THREE.Mesh(rimGeo, chromeMat);
        tire.castShadow = true;
        wg.add(tire, rim);
        g.add(wg);
        wheels.push(wg);
      }
    }

    const barBg = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 0.32),
      new THREE.MeshBasicMaterial({ color: 0x0b0e14, transparent: true, opacity: 0.75, side: THREE.DoubleSide })
    );
    barBg.position.set(0, 3.2, 0);
    const barFillMat = new THREE.MeshBasicMaterial({ color: 0x4de88c, side: THREE.DoubleSide });
    const barFill = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.20), barFillMat);
    barFill.position.set(0, 0, 0.02);
    barBg.add(barFill);
    if (i === 0) barBg.visible = false; // Keep player's own windshield view completely unobstructed by HUD bars!
    g.add(barBg);

    carGroup.add(g);
    const sx = laneStarts[i];
    const sz = zOffsets[i];
    cars.push({
      id: i,
      group: g,
      chassis,
      wheels,
      barBg,
      barFill,
      barFillMat,
      tailGlowMat,
      laneTargetX: sx,
      pos: new THREE.Vector3(sx, heightAt(sx, sz) + 0.12, sz),
      vel: new THREE.Vector3(0, 0, 32),
      forward: new THREE.Vector3(0, 0, 1),
      baseSpeed: i === 0 ? 32 : 30 + (i % 3) * 2.2,
      currentSpeed: 32,
      phase: "racing",
      wakeTimer: 0,
      wakeFactor: 1.0,
      pitchBias: 0,
      rollBias: 0
    });
  }

  let totalWakeHits = 0;
  let totalWrecks = 0;

  // ============================================================================
  // RANDOM VIEW-BLOCKING & NON-TOUCHING SPLITTING CLOCKWORK RAZOR-SWARM
  // ============================================================================
  const MAX_UNITS = 420;
  const brassBodyMat = new THREE.MeshStandardMaterial({ color: 0xc28a36, roughness: 0.34, metalness: 0.85 });
  const stingerMat = new THREE.MeshBasicMaterial({ color: 0xff7818 });
  const wingDiscMat = new THREE.MeshBasicMaterial({
    color: 0xfff5cc,
    transparent: true,
    opacity: 0.38,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  const bodyGeo = new THREE.CylinderGeometry(0.28, 0.50, 2.2, 6);
  bodyGeo.rotateX(Math.PI / 2);
  const bodyInst = new THREE.InstancedMesh(bodyGeo, brassBodyMat, MAX_UNITS);
  bodyInst.castShadow = true;
  bodyInst.frustumCulled = false;

  const stingerGeo = new THREE.ConeGeometry(0.24, 0.95, 5);
  stingerGeo.rotateX(-Math.PI / 2);
  const stingerInst = new THREE.InstancedMesh(stingerGeo, stingerMat, MAX_UNITS);
  stingerInst.frustumCulled = false;

  const wingGeo = new THREE.CircleGeometry(1.12, 8);
  wingGeo.rotateX(Math.PI / 2);
  const wingLeftInst = new THREE.InstancedMesh(wingGeo, wingDiscMat, MAX_UNITS);
  const wingRightInst = new THREE.InstancedMesh(wingGeo, wingDiscMat, MAX_UNITS);
  wingLeftInst.frustumCulled = false;
  wingRightInst.frustumCulled = false;

  scene.add(bodyInst, stingerInst, wingLeftInst, wingRightInst);

  const playerCar = cars[0];
  const boids = [];
  for (let i = 0; i < MAX_UNITS; i++) {
    // Spawn randomized swarm wall directly in front of player down the +Z highway!
    const rx = (rng() - 0.5) * 26.0;
    const ry = 2.0 + rng() * 7.8;
    const rz = 9.0 + rng() * 44.0;
    boids.push({
      pos: new THREE.Vector3(rx, heightAt(rx, rz) + ry, rz),
      vel: new THREE.Vector3((rng() - 0.5) * 14, (rng() - 0.5) * 4, 24 + rng() * 14),
      randX: (rng() - 0.5) * 26.0,
      randY: 1.8 + rng() * 7.6,
      randZ: 7.0 + rng() * 40.0,
      phase: rng() * Math.PI * 2,
      freq: 1.4 + rng() * 2.4,
      spdScale: 0.78 + rng() * 0.46
    });
  }

  let simTime = 0;
  let surgeTimer = 0;
  let minVehicleClearanceObserved = Infinity;
  const dummy = new THREE.Object3D();
  const envDummy = new THREE.Object3D();
  const _sep = new THREE.Vector3();
  const _ali = new THREE.Vector3();
  const _coh = new THREE.Vector3();
  const _goal = new THREE.Vector3();
  const _acc = new THREE.Vector3();
  const _right = new THREE.Vector3();
  const _up = new THREE.Vector3(0, 1, 0);
  const _fwd = new THREE.Vector3();
  const _look = new THREE.Vector3();
  const _swarmFrontCenter = new THREE.Vector3();

  function update(dt, params, targetOverride, driveInput = null, cameraPos = null) {
    const activeCount = Math.min(MAX_UNITS, Math.max(60, Math.round(params.swarmSize ?? 320)));
    const cohesionW = params.cohesion ?? 1.0;
    const speedMult = params.speed ?? 1.0;
    simTime += dt;
    if (surgeTimer > 0) surgeTimer = Math.max(0, surgeTimer - dt);

    // 1. Update Straight-Track Runner Convoy (+Z direction)
    for (let i = 0; i < cars.length; i++) {
      const c = cars[i];
      if (c.wakeTimer > 0) {
        c.wakeTimer -= dt;
        if (c.wakeTimer <= 0) c.wakeFactor = 1.0;
      }

      const targetSpd = c.baseSpeed * c.wakeFactor;
      if (i === 0 && driveInput && (driveInput.throttle !== 0 || driveInput.steer !== 0)) {
        // Player drives Car #1 along the straight highway!
        const driveGoal = driveInput.throttle >= 0
          ? targetSpd * (0.55 + 0.65 * driveInput.throttle)
          : 12.0;
        c.currentSpeed += (driveGoal - c.currentSpeed) * Math.min(1, dt * 4.5);
        const steerX = driveInput.steer * 15.5;
        c.pos.x = THREE.MathUtils.clamp(c.pos.x + steerX * dt, -(ROAD_HALF_W - 2.2), ROAD_HALF_W - 2.2);
        c.pos.z += c.currentSpeed * dt;
        c.forward.set(THREE.MathUtils.clamp(steerX * 0.025, -0.32, 0.32), 0, 1).normalize();
        c.rollBias += (THREE.MathUtils.clamp(-driveInput.steer * 0.09, -0.1, 0.1) - c.rollBias) * Math.min(1, dt * 8);
      } else {
        // Auto-cruise straight runner AI (gentle lane weaving through the splitting swarm)
        c.currentSpeed += (targetSpd - c.currentSpeed) * Math.min(1, dt * 3.5);
        const weaveTarget = i === 0
          ? Math.sin(simTime * 0.55) * 6.5
          : c.laneTargetX + Math.sin(simTime * 0.48 + i * 1.7) * 3.2;
        const clampedTargetX = THREE.MathUtils.clamp(weaveTarget, -(ROAD_HALF_W - 2.4), ROAD_HALF_W - 2.4);
        const dx = clampedTargetX - c.pos.x;
        const latVel = THREE.MathUtils.clamp(dx * 1.4, -9.0, 9.0);
        c.pos.x += latVel * dt;
        c.pos.z += c.currentSpeed * dt;
        c.forward.set(latVel / Math.max(12, c.currentSpeed), 0, 1).normalize();
        c.rollBias += (THREE.MathUtils.clamp(-latVel * 0.008, -0.08, 0.08) - c.rollBias) * Math.min(1, dt * 7);

        // Keep escort cars grouped around the player along the endless highway
        if (i > 0) {
          const dzRel = c.pos.z - playerCar.pos.z;
          if (dzRel < -45) c.pos.z = playerCar.pos.z + 95 + (i % 3) * 14;
          else if (dzRel > 125) c.pos.z = playerCar.pos.z - 30;
        }
      }

      const gy = heightAt(c.pos.x, c.pos.z);
      c.pos.y = gy + 0.12;
      c.vel.copy(c.forward).multiplyScalar(c.currentSpeed);

      c.group.position.copy(c.pos);
      const aheadY = heightAt(c.pos.x + c.forward.x * 3.0, c.pos.z + c.forward.z * 3.0);
      _look.set(c.pos.x + c.forward.x * 5, aheadY + 0.12, c.pos.z + c.forward.z * 5);
      c.group.lookAt(_look);
      c.chassis.rotation.set(0, 0, c.rollBias);

      for (const w of c.wheels) w.rotation.x += c.currentSpeed * dt * 1.4;
      c.tailGlowMat.emissive.setHex(c.wakeTimer > 0 ? 0xff4400 : 0x550800);
      c.tailGlowMat.emissiveIntensity = c.wakeTimer > 0 ? 2.2 : 0.9;

      const pct = THREE.MathUtils.clamp(c.currentSpeed / c.baseSpeed, 0, 1);
      c.barFill.scale.x = Math.max(0.05, pct);
      c.barFill.position.x = -(1 - Math.max(0.05, pct)) * 1.5;
      c.barFillMat.color.setHex(pct < 0.85 ? 0x38e8ff : 0x4de88c);
      if (cameraPos) c.barBg.lookAt(cameraPos);
    }

    // 2. Tile Endless Runner Terrain, Road Dashes, Kerbs, Monoliths & Grass
    const pZ = playerCar.pos.z;
    syncEndlessTerrain(pZ);

    const baseSeg = Math.floor(pZ / LANE_SPACING) - 8;
    for (let si = 0; si < LANE_SEG_COUNT; si++) {
      const segZ = (baseSeg + si) * LANE_SPACING;
      for (let li = 0; li < 2; li++) {
        const lx = li === 0 ? -5.0 : 5.0;
        envDummy.position.set(lx, heightAt(lx, segZ) + 0.06, segZ);
        envDummy.rotation.set(0, 0, 0);
        envDummy.scale.setScalar(1.0);
        envDummy.updateMatrix();
        dashInst.setMatrixAt(si * 2 + li, envDummy.matrix);

        const kx = li === 0 ? -ROAD_HALF_W : ROAD_HALF_W;
        envDummy.position.set(kx, heightAt(kx, segZ) + 0.22, segZ);
        envDummy.updateMatrix();
        kerbInst.setMatrixAt(si * 2 + li, envDummy.matrix);
      }
    }
    dashInst.instanceMatrix.needsUpdate = true;
    kerbInst.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < MONOLITH_COUNT; i++) {
      const m = monoliths[i];
      if (m.z < pZ - 90) m.z += MONOLITH_SPAN;
      const my = heightAt(m.x, m.z);
      m.mesh.position.set(m.x, my + m.h * 0.45, m.z);
    }

    for (let i = 0; i < GRASS_COUNT; i++) {
      const g = grassData[i];
      if (g.z < pZ - 80) g.z += MONOLITH_SPAN;
      envDummy.position.set(g.x, heightAt(g.x, g.z) + 1.1, g.z);
      envDummy.rotation.set(0, g.rotY, 0);
      envDummy.scale.setScalar(g.scale);
      envDummy.updateMatrix();
      grassInst.setMatrixAt(i, envDummy.matrix);
    }
    grassInst.instanceMatrix.needsUpdate = true;

    const pArr = pollenGeo.attributes.position.array;
    for (let i = 0; i < POLLEN_COUNT; i++) {
      const po = pollenOffsets[i];
      pArr[i * 3] = playerCar.pos.x + po.x;
      pArr[i * 3 + 1] = heightAt(playerCar.pos.x + po.x, pZ + po.z) + po.y;
      pArr[i * 3 + 2] = pZ + ((po.z - (pZ % 220) + 260) % 220) - 40;
    }
    pollenGeo.attributes.position.needsUpdate = true;

    // 3. Random, View-Blocking Swarm directly IN FRONT of Player — SPLITS Around Vehicles Without Touching!
    const lateralBias = (targetOverride && Math.abs(targetOverride.z - pZ) < 120)
      ? THREE.MathUtils.clamp(targetOverride.x, -12, 12) * 0.45
      : 0;
    const frontWindowMinZ = surgeTimer > 0 ? 7.0 : 8.0;
    const frontWindowSpanZ = surgeTimer > 0 ? 22.0 : 40.0;

    let frontBlockingCount = 0;
    const carWakeHits = new Int32Array(cars.length);
    const leftSplitCounts = new Int32Array(cars.length);
    const rightSplitCounts = new Int32Array(cars.length);
    _swarmFrontCenter.set(0, 0, 0);

    const sampleStep = Math.max(1, Math.floor(activeCount / 18));
    for (let i = 0; i < activeCount; i++) {
      const b = boids[i];

      // Periodically drift individual random anchor + recycle stragglers ahead of player windshield
      if (b.pos.z < pZ - 14.0 || b.pos.z > pZ + 96.0) {
        b.randX = (rng() - 0.5) * 26.0;
        b.randY = 1.8 + rng() * 7.4;
        b.randZ = frontWindowMinZ + rng() * frontWindowSpanZ;
        b.pos.set(
          THREE.MathUtils.clamp(playerCar.pos.x + b.randX, -ROAD_HALF_W + 0.5, ROAD_HALF_W - 0.5),
          heightAt(playerCar.pos.x + b.randX, pZ + b.randZ) + b.randY,
          pZ + b.randZ + 26.0 + rng() * 18.0
        );
        b.vel.set((rng() - 0.5) * 14, (rng() - 0.5) * 4, playerCar.currentSpeed * 0.8);
      }

      _sep.set(0, 0, 0);
      _ali.set(0, 0, 0);
      _coh.set(0, 0, 0);
      let sCnt = 0, nCnt = 0;

      for (let j = i % sampleStep; j < activeCount; j += sampleStep) {
        if (i === j) continue;
        const o = boids[j];
        const dx = b.pos.x - o.pos.x;
        const dy = b.pos.y - o.pos.y;
        const dz = b.pos.z - o.pos.z;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < 28.0 && d2 > 0.001) {
          const inv = 1.0 / d2;
          _sep.x += dx * inv;
          _sep.y += dy * inv;
          _sep.z += dz * inv;
          sCnt++;
        }
        if (d2 < 360.0) {
          _ali.add(o.vel);
          _coh.add(o.pos);
          nCnt++;
        }
      }

      _acc.set(0, 0, 0);
      if (sCnt > 0) _acc.addScaledVector(_sep, 24.0);
      if (nCnt > 0) {
        _ali.divideScalar(nCnt).sub(b.vel);
        _coh.divideScalar(nCnt).sub(b.pos);
        _acc.addScaledVector(_ali, 0.72);
        _acc.addScaledVector(_coh, 0.34 * cohesionW);
      }

      // Random turbulent swirl in front of the player (blocking view down the highway!)
      const turbX = Math.sin(simTime * b.freq + b.phase) * 16.0 + Math.cos(simTime * 2.7 + i * 0.37) * 9.0;
      const turbY = Math.cos(simTime * (b.freq * 1.15) + b.phase * 1.3) * 7.5;
      const turbZ = Math.sin(simTime * 1.3 + b.phase * 0.8) * 10.0;

      const goalX = THREE.MathUtils.clamp(playerCar.pos.x + lateralBias + b.randX + Math.sin(simTime * 0.9 + b.phase) * 3.5, -14.5, 14.5);
      const goalZ = pZ + b.randZ;
      const goalY = heightAt(goalX, goalZ) + b.randY;

      _goal.set(goalX - b.pos.x, goalY - b.pos.y, goalZ - b.pos.z);
      _acc.x += _goal.x * 2.2 + turbX;
      _acc.y += _goal.y * 2.6 + turbY;
      _acc.z += _goal.z * 3.1 + turbZ;

      // NON-TOUCHING SWARM SPLIT: Each car parts the swarm laterally & upward without touching!
      const SPLIT_RAD_X = 4.5;
      const SPLIT_RAD_Y = 3.4;
      const SPLIT_RAD_Z = 6.2;
      for (let ci = 0; ci < cars.length; ci++) {
        const c = cars[ci];
        const dx = b.pos.x - c.pos.x;
        const dy = b.pos.y - (c.pos.y + 1.1);
        const dz = b.pos.z - c.pos.z;

        // Anticipatory split cone ahead of moving cars so swarm parts smoothly as vehicles drive through!
        if (dz > -6.5 && dz < 16.0 && Math.abs(dx) < 6.8 && dy > -2.5 && dy < 5.5) {
          const latSign = Math.abs(dx) > 0.25 ? Math.sign(dx) : ((i % 2 === 0) ? 1 : -1);
          const fwdProx = 1.0 - THREE.MathUtils.clamp(Math.max(0, dz) / 16.0, 0, 1);
          const latProx = 1.0 - Math.abs(dx) / 6.8;
          const splitStrength = (0.35 + 0.65 * fwdProx) * (0.4 + 0.6 * latProx);
          _acc.x += latSign * 145.0 * splitStrength;
          _acc.y += (dy >= 0 ? 52.0 : 28.0) * splitStrength;
          if (latSign < 0) leftSplitCounts[ci]++;
          else rightSplitCounts[ci]++;
        }

        // Turbulence wake count (cars experience mild wind-shear drag blasting through dense parted swarm, 0 contact!)
        const distSq = dx * dx + dy * dy + dz * dz;
        if (distSq < 121.0) {
          carWakeHits[ci]++;
        }
      }

      b.vel.addScaledVector(_acc, dt);
      // Keep swarm moving forward smoothly with the runner highway + random speed variation
      const baseCruiseZ = playerCar.currentSpeed * b.spdScale;
      const minSpd = Math.max(14, baseCruiseZ * 0.72) * speedMult;
      const maxSpd = Math.max(54, baseCruiseZ * 1.65) * speedMult;
      const spd = b.vel.length();
      if (spd > maxSpd) b.vel.multiplyScalar(maxSpd / spd);
      else if (spd < minSpd) b.vel.multiplyScalar(minSpd / (spd || 1));

      b.pos.addScaledVector(b.vel, dt);

      // Hard No-Touch Ellipsoid Hull Clearance: vehicles NEVER touch any wasp!
      for (let ci = 0; ci < cars.length; ci++) {
        const c = cars[ci];
        const rx = b.pos.x - c.pos.x;
        const ry = b.pos.y - (c.pos.y + 1.15);
        const rz = b.pos.z - c.pos.z;
        const nx = rx / SPLIT_RAD_X;
        const ny = ry / SPLIT_RAD_Y;
        const nz = rz / SPLIT_RAD_Z;
        const normD2 = nx * nx + ny * ny + nz * nz;
        if (normD2 < 1.0) {
          const normD = Math.sqrt(normD2);
          if (normD > 1e-4) {
            const scaleOut = 1.04 / normD;
            b.pos.x = c.pos.x + rx * scaleOut;
            b.pos.y = c.pos.y + 1.15 + ry * scaleOut;
            b.pos.z = c.pos.z + rz * scaleOut;
            const outDirX = rx >= 0 ? 1 : -1;
            if (b.vel.x * outDirX < 18) b.vel.x = outDirX * 22;
            b.vel.y = Math.max(b.vel.y, 4.0);
          } else {
            const side = (i % 2 === 0) ? 1 : -1;
            b.pos.x = c.pos.x + side * SPLIT_RAD_X * 1.06;
            b.pos.y = c.pos.y + 2.4;
          }
        }
        const dCar = b.pos.distanceTo(new THREE.Vector3(c.pos.x, c.pos.y + 1.15, c.pos.z));
        if (dCar < minVehicleClearanceObserved) minVehicleClearanceObserved = dCar;
      }

      // Clamp inside valley walls & above terrain
      b.pos.x = THREE.MathUtils.clamp(b.pos.x, -(ROAD_HALF_W + 4.0), ROAD_HALF_W + 4.0);
      const gMin = heightAt(b.pos.x, b.pos.z) + 1.5;
      if (b.pos.y < gMin) {
        b.pos.y = gMin;
        if (b.vel.y < 0) b.vel.y *= -0.45;
      }

      // Count wasps actively blocking the player's forward view corridor
      const dzPlayer = b.pos.z - pZ;
      const dxPlayer = Math.abs(b.pos.x - playerCar.pos.x);
      const dyPlayer = b.pos.y - playerCar.pos.y;
      if (dzPlayer > 5.0 && dzPlayer < 48.0 && dxPlayer < 13.5 && dyPlayer > 1.2 && dyPlayer < 9.5) {
        frontBlockingCount++;
      }

      _swarmFrontCenter.add(b.pos);

      // Update InstancedMesh transforms (body, stinger, twin blurred rotor wings)
      _fwd.copy(b.vel).normalize();
      _right.crossVectors(_up, _fwd).normalize();

      dummy.position.copy(b.pos);
      dummy.lookAt(b.pos.x + _fwd.x, b.pos.y + _fwd.y, b.pos.z + _fwd.z);
      dummy.scale.setScalar(1.0);
      dummy.updateMatrix();
      bodyInst.setMatrixAt(i, dummy.matrix);

      dummy.position.copy(b.pos).addScaledVector(_fwd, -1.05);
      dummy.scale.setScalar(0.85 + 0.25 * Math.sin(simTime * 16 + i));
      dummy.updateMatrix();
      stingerInst.setMatrixAt(i, dummy.matrix);

      const flutter = Math.sin(simTime * 55 + i * 1.7) * 0.32;
      dummy.position.copy(b.pos).addScaledVector(_right, -0.9).add(new THREE.Vector3(0, 0.32 + flutter, 0));
      dummy.scale.set(1.0, 1.0, 1.0);
      dummy.updateMatrix();
      wingLeftInst.setMatrixAt(i, dummy.matrix);

      dummy.position.copy(b.pos).addScaledVector(_right, 0.9).add(new THREE.Vector3(0, 0.32 - flutter, 0));
      dummy.updateMatrix();
      wingRightInst.setMatrixAt(i, dummy.matrix);
    }

    for (let i = activeCount; i < MAX_UNITS; i++) {
      dummy.position.set(0, -300, 0);
      dummy.scale.setScalar(0.001);
      dummy.updateMatrix();
      bodyInst.setMatrixAt(i, dummy.matrix);
      stingerInst.setMatrixAt(i, dummy.matrix);
      wingLeftInst.setMatrixAt(i, dummy.matrix);
      wingRightInst.setMatrixAt(i, dummy.matrix);
    }

    bodyInst.instanceMatrix.needsUpdate = true;
    stingerInst.instanceMatrix.needsUpdate = true;
    wingLeftInst.instanceMatrix.needsUpdate = true;
    wingRightInst.instanceMatrix.needsUpdate = true;
    _swarmFrontCenter.divideScalar(activeCount);

    // Mild aerodynamic wake turbulence when blasting straight through a thick wall of parted wasps (no touching!)
    for (let ci = 0; ci < cars.length; ci++) {
      const cnt = carWakeHits[ci];
      if (cnt >= 10) {
        const c = cars[ci];
        if (c.wakeTimer <= 0.05) totalWakeHits++;
        c.wakeFactor = Math.max(0.76, 1.0 - cnt * 0.008);
        c.wakeTimer = 0.65;
      }
    }

    sky.material.uniforms.uTime.value = simTime;
    const slowedNow = cars.filter(c => c.wakeTimer > 0).length;
    const isSplitting = leftSplitCounts.some(v => v >= 2) && rightSplitCounts.some(v => v >= 2);

    const statusLabel =
      surgeTimer > 0 ? `Swarm Curtain Blocking View (${frontBlockingCount} ahead)!` :
      isSplitting ? `Swarm Splitting Around Vehicles (${frontBlockingCount} blocking view)` :
      `Swarm Ahead on Straight Runner Track (${frontBlockingCount} blocking)`;

    return {
      status: statusLabel,
      metrics: [
        ["Swarm Ahead", `${frontBlockingCount}/${activeCount} blocking view`],
        ["Slowed (Wake)", `${slowedNow} (${totalWakeHits} hits)`],
        ["Wrecks", `${totalWrecks} (Non-Touching)`],
        ["Runner Dist", `${Math.round(pZ)} m`]
      ],
      carSummaries: cars.map(c => ({
        id: c.id + 1,
        pct: Math.round((c.currentSpeed / c.baseSpeed) * 100),
        state: c.wakeTimer > 0 ? "WAKE DRAG" : "RACING"
      })),
      focus: playerCar.pos.clone().add(new THREE.Vector3(0, 2.2, 8.0)),
      leadCar: playerCar,
      anchor: playerCar.pos.clone().add(new THREE.Vector3(0, 6.0, -15.0)),
      debugSwarm: {
        activeCount,
        frontBlockingCount,
        minVehicleClearance: minVehicleClearanceObserved,
        playerPos: playerCar.pos.clone(),
        cars: cars.map(c => ({ pos: c.pos.clone() })),
        leftSplits: Array.from(leftSplitCounts),
        rightSplits: Array.from(rightSplitCounts)
      }
    };
  }

  return {
    meta: {
      id: "swarm",
      name: "5 · Clockwork Razor-Swarm",
      subtitle: "Straight Runner Track · Random View-Blocking Swarm · Splits Without Touching",
      environmentName: "Overgrown Sunlit Monolith Valley",
      howItWorks: "Endless straight runner highway: a random swarm of 320+ mechanical wasps fills your forward view, then dynamically parts and splits left/right/up as vehicles drive straight through without touching them.",
      actionLabel: "Swarm Curtain Surge (Space)",
      defaultCamMode: "drive",
      controls: [
        { key: "speed", label: "Flight Speed", min: 0.3, max: 2.0, step: 0.05, default: 1.0, unit: "x" },
        { key: "swarmSize", label: "Swarm Unit Count", min: 80, max: 420, step: 10, default: 320, unit: "" },
        { key: "cohesion", label: "Flock Cohesion", min: 0.2, max: 2.2, step: 0.1, default: 1.0, unit: "x" }
      ],
      defaultCamera: { offset: new THREE.Vector3(0, 4.8, -13.0), lookOffset: new THREE.Vector3(0, 2.2, 8.0) }
    },
    scene,
    heightAt,
    update,
    onTriggerAction: () => { surgeTimer = 3.5; },
    getSamplePoints: () => boids.slice(0, 32).map(b => b.pos),
    dispose: () => {
      terrain.geometry.dispose();
      terrain.material.dispose();
    }
  };
}
