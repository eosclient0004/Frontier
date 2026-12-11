import * as THREE from "three";
import { mulberry32, setChainSegmentMatrix, createSkyDome, buildTerrainMesh } from "../shared/envUtils.js";
import { createCarConvoy } from "../shared/carConvoy.js";
import { createMechanicalScorpion } from "../scorpion/mechaScorpion.js";
import { TAIL_REST } from "../scorpion/tail-ik.js";
import {
  applyTailFrame,
  createTetrapodGait,
  posePalpFrame,
  solveTailWorld
} from "../scorpion/kinematics.js";

export function createScorpionWorld(seed = 1) {
  const rng = mulberry32(seed + 606);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xc49c78, 0.0016);

  const sunDir = new THREE.Vector3(0.45, 0.62, 0.64).normalize();
  const sky = createSkyDome({
    zenith: 0x3b5878,
    mid: 0x8ea0ab,
    horizon: 0xe8c39b,
    sunColor: 0xfff0d4,
    sunDir,
    cloudIntensity: 0.42
  });
  scene.add(sky);

  scene.add(new THREE.HemisphereLight(0xfff4e2, 0x6b5642, 1.55));
  const keyLight = new THREE.DirectionalLight(0xfff1d6, 3.2);
  keyLight.position.copy(sunDir).multiplyScalar(220);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 20;
  keyLight.shadow.camera.far = 420;
  keyLight.shadow.camera.left = -120;
  keyLight.shadow.camera.right = 120;
  keyLight.shadow.camera.top = 120;
  keyLight.shadow.camera.bottom = -120;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xaad4ff, 1.35);
  rimLight.position.set(-140, 85, -140);
  scene.add(rimLight);

  function heightAt(x, z) {
    const dune = Math.sin(x * 0.042) * 2.2 + Math.cos(z * 0.036) * 1.9;
    const basin = Math.max(0, (Math.hypot(x, z) - 74) * 0.20);
    return dune + basin;
  }

  const terrain = buildTerrainMesh({
    size: 460,
    segments: 120,
    heightFn: heightAt,
    roughness: 0.90,
    metalness: 0.04,
    colorFn: (x, y, z, out) => {
      const ripple = 0.5 + 0.5 * Math.sin(x * 0.18 + z * 0.12);
      const rDist = Math.abs(Math.hypot(x, z) - 66);
      const roadMix = Math.max(0, 1.0 - rDist / 16.0);
      out.setRGB(
        0.64 + ripple * 0.05 - roadMix * 0.16,
        0.52 + ripple * 0.04 - roadMix * 0.13,
        0.38 + ripple * 0.03 - roadMix * 0.10
      );
    }
  });
  scene.add(terrain);

  const ARENA_WALL_R = 65.5;
  const worldObstacles = [];
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x6b5442, roughness: 0.88, metalness: 0.08, flatShading: true });
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff7b22 });
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + 0.2;
    const r = (i % 3 === 1) ? 84 : (32 + (i % 2) * 14);
    const rx = Math.cos(a) * r, rz = Math.sin(a) * r, ry = heightAt(rx, rz);
    const rockRad = 2.8 + (i % 3) * 1.1;
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(rockRad, 1), rockMat);
    rock.scale.set(1.15, 0.8 + (i % 2) * 0.45, 1.1);
    rock.position.set(rx, ry + 1.5, rz);
    rock.rotation.set(rng(), rng() * Math.PI, rng());
    rock.castShadow = rock.receiveShadow = true;
    scene.add(rock);
    worldObstacles.push({ x: rx, z: rz, radius: rockRad * 1.15 });
    if (i % 2 === 0) {
      const px = rx * 1.14, pz = rz * 1.14;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 4.2, 8), rockMat);
      post.position.set(px, heightAt(px, pz) + 2.0, pz);
      const lamp = new THREE.Mesh(new THREE.OctahedronGeometry(0.6, 0), beaconMat);
      lamp.position.y = 2.4;
      post.add(lamp);
      scene.add(post);
      worldObstacles.push({ x: px, z: pz, radius: 1.4 });
    }
  }

  // 6 Armored Rally Interceptors (with Scorpion Obstacle Avoidance!)
  const convoy = createCarConvoy(scene, {
    carCount: 6,
    trackRadiusX: 70,
    trackRadiusZ: 58,
    wobbleAmp: 10,
    wobbleFreq: 2,
    heightFn: heightAt,
    baseSpeed: 30,
    accentColor: 0xff7b22
  });

  // Shared Shockwave Rings for Pincer Slams & Underground Eruptions
  const waves = [];
  for (let i = 0; i < 8; i++) {
    const mat = new THREE.MeshBasicMaterial({ color: 0xff7b22, transparent: true, opacity: 0, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(new THREE.RingGeometry(1.0, 2.2, 28), mat);
    mesh.rotation.x = -Math.PI * 0.5;
    mesh.visible = false;
    scene.add(mesh);
    waves.push({ mesh, mat, t: 0, maxR: 12 });
  }
  function spawnShockwave(x, y, z, maxR = 13, color = 0xff7b22) {
    const w = waves.find(v => v.t <= 0) || waves[0];
    w.mesh.position.set(x, y + 0.3, z);
    w.mesh.scale.setScalar(0.5);
    w.mesh.visible = true;
    w.mat.color.setHex(color);
    w.mat.opacity = 0.88;
    w.t = 0.48;
    w.maxR = maxR;
  }

  // Shared Footstep, Drag, Burrow & Impact Dust Pool
  const DUST_MAX = 96;
  const dustInst = new THREE.InstancedMesh(
    new THREE.DodecahedronGeometry(0.45, 0),
    new THREE.MeshBasicMaterial({ color: 0xc9aa84, transparent: true, opacity: 0.42 }),
    DUST_MAX
  );
  dustInst.frustumCulled = false;
  scene.add(dustInst);
  const dustParticles = Array.from({ length: DUST_MAX }, () => ({
    pos: new THREE.Vector3(0, -300, 0),
    vel: new THREE.Vector3(),
    life: 0,
    maxLife: 0.5,
    scale: 1
  }));
  let dustCursor = 0;
  function spawnDust(x, y, z, scale = 1.0, speedScale = 1.0) {
    const p = dustParticles[dustCursor];
    dustCursor = (dustCursor + 1) % DUST_MAX;
    p.pos.set(x, y, z);
    p.vel.set((Math.random() - 0.5) * 3.5 * speedScale, 1.2 + Math.random() * 1.5, (Math.random() - 0.5) * 3.5 * speedScale);
    p.life = 0.45 + Math.random() * 0.25;
    p.maxLife = p.life;
    p.scale = scale;
  }

  const scorpLight = new THREE.PointLight(0xff7722, 4.5, 76, 1.4);
  scorpLight.position.set(0, 2.2, 1.8);

  const CABLE_SEGS = 14;
  const cableGeo = new THREE.CylinderGeometry(0.09, 0.09, 1.0, 6);
  const hookConeGeo = new THREE.ConeGeometry(0.40, 1.40, 6);
  const hookBarbGeo = new THREE.ConeGeometry(0.13, 0.62, 5);
  const pulseGeo = new THREE.TorusGeometry(0.35, 0.075, 6, 10);
  const lockRingGeo = new THREE.RingGeometry(3.2, 3.85, 28);
  const moundGeo = new THREE.DodecahedronGeometry(2.4, 1);
  const moundMat = new THREE.MeshStandardMaterial({ color: 0x8a6d4f, roughness: 0.96, metalness: 0.02, flatShading: true });
  const tremorRingGeo = new THREE.RingGeometry(2.5, 3.3, 24);

  let simTime = 0;

  // ============================================================================
  // PACK OF 4 MECHANICAL EMPEROR SCORPIONS (UNDERGROUND BURROW + COLLISION FREE)
  // ============================================================================
  function createScorpionUnit(unitIdx, startX, startZ, startYaw, scale, sectorX, sectorZ) {
    const bodyRadius = 8.6 * (scale / 3.8);
    const rig = createMechanicalScorpion();
    rig.root.scale.setScalar(scale);
    scene.add(rig.root);

    if (unitIdx === 0) rig.body.add(scorpLight);

    const cheliceraL = rig.body.getObjectByName("Chelicera_L");
    const cheliceraR = rig.body.getObjectByName("Chelicera_R");

    const cableInst = new THREE.InstancedMesh(cableGeo, rig.materials.sting, CABLE_SEGS);
    cableInst.frustumCulled = false;

    const hookGrp = new THREE.Group();
    const hookBody = new THREE.Mesh(hookConeGeo, rig.materials.ridge);
    hookBody.rotation.x = Math.PI * 0.5;
    hookGrp.add(hookBody);
    for (let p = 0; p < 3; p++) {
      const a = (p / 3) * Math.PI * 2;
      const barb = new THREE.Mesh(hookBarbGeo, rig.materials.sting);
      barb.position.set(Math.cos(a) * 0.32, Math.sin(a) * 0.32, -0.34);
      barb.rotation.z = -Math.cos(a) * 0.6;
      barb.rotation.x = -Math.PI * 0.35;
      hookGrp.add(barb);
    }
    hookGrp.visible = false;
    scene.add(cableInst, hookGrp);

    const pulseInst = new THREE.InstancedMesh(pulseGeo, rig.materials.furnaceGlow, 6);
    pulseInst.frustumCulled = false;
    scene.add(pulseInst);

    const lockRingMat = new THREE.MeshBasicMaterial({ color: 0xff8c2a, transparent: true, opacity: 0.68, side: THREE.DoubleSide });
    const targetLockRing = new THREE.Mesh(lockRingGeo, lockRingMat);
    targetLockRing.rotation.x = -Math.PI * 0.5;
    targetLockRing.visible = false;
    scene.add(targetLockRing);

    // Underground tunneling mound & magma tremor ring
    const burrowGrp = new THREE.Group();
    const burrowMound = new THREE.Mesh(moundGeo, moundMat);
    burrowMound.scale.set(1.25 * (scale / 3.8), 0.52, 1.35 * (scale / 3.8));
    burrowMound.position.y = 0.25;
    burrowGrp.add(burrowMound);
    const tremorMat = new THREE.MeshBasicMaterial({ color: 0xff7b22, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
    const tremorRing = new THREE.Mesh(tremorRingGeo, tremorMat);
    tremorRing.rotation.x = -Math.PI * 0.5;
    tremorRing.position.y = 0.22;
    tremorRing.scale.setScalar(scale / 3.8);
    burrowGrp.add(tremorRing);
    burrowGrp.visible = false;
    scene.add(burrowGrp);

    const pos = new THREE.Vector3(startX, heightAt(startX, startZ), startZ);
    let yaw = startYaw;
    let yawRate = 0;
    const moveVel = new THREE.Vector3();
    let bodyHeightSmooth = pos.y;
    let bodyPitchSmooth = 0;
    let bodyRollSmooth = 0;
    let stepImpulse = 0;

    const gait = createTetrapodGait(rig, scale, heightAt, pos, yaw);

    const claws = [
      { contactSmooth: new THREE.Vector3(0, 3, 10), yawSmooth: 0, pitchSmooth: 0, rollSmooth: -0.55, jawSmooth: -0.24, initialized: false },
      { contactSmooth: new THREE.Vector3(0, 3, 10), yawSmooth: 0, pitchSmooth: 0, rollSmooth: 0.55, jawSmooth: -0.24, initialized: false }
    ];

    let focusedCar = null;
    let clampedCar = null;
    let clampTimer = 0;
    let clampDuration = 1.7;
    let clampCooldown = unitIdx * 0.7;
    let slamRecoverTimer = 0;

    let winchState = "ready";
    let winchTimer = 0;
    let winchDuration = 0.36;
    let winchCooldown = 0.5 + unitIdx * 0.45;
    let dartProgress = 0;
    let cableLen = 32;
    let attachTime = 0;
    let drumAngle = 0;
    let winchSurgeTimer = 0;

    // Underground Burrowing State Machine: "surface" | "diving" | "underground" | "emerging"
    let burrowState = "surface";
    let burrowTimer = 0;
    let burrowDuration = 0.85;
    let burrowCooldown = [6.8, 2.2, 4.6, 8.2][unitIdx] ?? 5.0;
    let burrowDepth = 0;
    let burrowDustClock = 0;

    const tailAimSmoothLocal = new THREE.Vector3(0, 2.80, -0.65);
    let tailAimInit = false;
    let tailYawSmoothed = 0;
    let telsonAngleSmooth = 0.36;
    const tailRotSmooth = [...TAIL_REST];
    let tailBaseYawSmooth = 0;
    let tailSmoothedInit = false;

    const dummy = new THREE.Object3D();
    const _fwd = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
    const _right = new THREE.Vector3(_fwd.z, 0, -_fwd.x);
    const _desiredVel = new THREE.Vector3();
    const _avoidVec = new THREE.Vector3();
    const _cur = new THREE.Vector3();
    const _prevCable = new THREE.Vector3();
    const _fairleadWorld = new THREE.Vector3();
    const _desiredContact = new THREE.Vector3();
    const _carAttach = new THREE.Vector3();
    const _tailGoal = new THREE.Vector3();
    const _clawTipL = new THREE.Vector3();
    const _clawTipR = new THREE.Vector3();

    let lastLocomotionLabel = "Pursuing";
    let lastFwdVel = 0;
    let lastRightVel = 0;

    function releaseWinch(cooldown = 0.9) {
      winchState = "retracting";
      winchTimer = 0.26;
      winchCooldown = cooldown;
      dartProgress = 0;
      attachTime = 0;
      hookGrp.visible = false;
    }

    function startBurrow() {
      if (burrowState !== "surface" || clampedCar || winchState === "attached" || winchState === "firing") return;
      if (winchState === "windup") winchState = "ready";
      burrowState = "diving";
      burrowDuration = 0.80;
      burrowTimer = burrowDuration;
      spawnShockwave(pos.x, heightAt(pos.x, pos.z), pos.z, 10 * (scale / 3.8), 0xd49a56);
      for (let k = 0; k < 5; k++) spawnDust(pos.x, pos.y + 0.5, pos.z, 1.35, 1.5);
    }

    function pickSingleQuarry(driveInput, allUnits) {
      if (clampedCar && (clampedCar.phase === "grabbed" || clampedCar.phase === "racing")) {
        return clampedCar;
      }
      if (focusedCar && focusedCar.phase === "racing") {
        const d = pos.distanceTo(focusedCar.pos);
        if (d < 82 || winchState === "attached") return focusedCar;
      }
      let best = null;
      let bestScore = Infinity;
      for (const c of convoy.cars) {
        if (c.phase !== "racing") continue;
        let score = pos.distanceTo(c.pos);
        const claimed = allUnits.some(u => u !== unit && (u.getFocusedCar() === c || u.getClampedCar() === c));
        if (claimed) score *= 1.85;
        if (unitIdx === 0 && c.id === 0 && driveInput && (driveInput.throttle !== 0 || driveInput.steer !== 0)) {
          score *= 0.68;
        }
        if (score < bestScore) {
          bestScore = score;
          best = c;
        }
      }
      return best || convoy.cars[unitIdx % convoy.cars.length];
    }

    // PASS 1: Burrow transitions + steering & predictive avoidance (packs + rocks + arena walls)
    function stepMovement(dt, params, targetOverride, driveInput, allUnits) {
      const speedMult = params.speed ?? 1.0;

      if (clampCooldown > 0) clampCooldown = Math.max(0, clampCooldown - dt);
      if (slamRecoverTimer > 0) slamRecoverTimer = Math.max(0, slamRecoverTimer - dt);
      if (winchSurgeTimer > 0) winchSurgeTimer = Math.max(0, winchSurgeTimer - dt);
      if (burrowCooldown > 0 && burrowState === "surface") burrowCooldown = Math.max(0, burrowCooldown - dt);

      // 1. Focus on ONE vehicle at a time
      focusedCar = pickSingleQuarry(driveInput, allUnits);
      const quarry = focusedCar;
      const bestD = quarry ? pos.distanceTo(quarry.pos) : 999;

      // 2. Burrowing state machine
      if (burrowState === "surface") {
        const canDive = !clampedCar && winchState !== "attached" && winchState !== "firing" && winchState !== "windup";
        const shouldAmbushDive = burrowCooldown <= 0 && canDive && (bestD > 30.0 || (unitIdx > 0 && bestD > 19.0));
        if (shouldAmbushDive) {
          startBurrow();
        }
      } else if (burrowState === "diving") {
        burrowTimer -= dt;
        const u = 1.0 - clampRange(burrowTimer / burrowDuration, 0, 1);
        const ease = 0.5 - 0.5 * Math.cos(Math.PI * u);
        burrowDepth = ease * 4.4 * scale;
        burrowDustClock += dt;
        if (burrowDustClock >= 0.08) {
          burrowDustClock = 0;
          spawnDust(pos.x, heightAt(pos.x, pos.z) + 0.3, pos.z, 1.25, 1.3);
        }
        if (burrowTimer <= 0) {
          burrowState = "underground";
          burrowDuration = 2.2 + (unitIdx % 2) * 0.7;
          burrowTimer = burrowDuration;
          burrowDepth = 4.4 * scale;
        }
      } else if (burrowState === "underground") {
        burrowTimer -= dt;
        burrowDepth = 4.4 * scale;
        burrowDustClock += dt;
        if (burrowDustClock >= 0.07) {
          burrowDustClock = 0;
          spawnDust(pos.x, heightAt(pos.x, pos.z) + 0.35, pos.z, 1.05 * (scale / 3.8), 1.1);
        }
        // Emerge when timer finishes OR we reached ambush intercept near quarry without crowding
        const distToAmbush = quarry ? pos.distanceTo(quarry.pos) : 999;
        const crowded = allUnits.some(o => o !== unit && Math.hypot(pos.x - o.pos.x, pos.z - o.pos.z) < (bodyRadius + o.bodyRadius + 4.5));
        const inWall = worldObstacles.some(w => Math.hypot(pos.x - w.x, pos.z - w.z) < (bodyRadius + w.radius + 1.5));
        if (!crowded && !inWall && (burrowTimer <= 0 || (burrowTimer < burrowDuration - 1.1 && distToAmbush < 24.0))) {
          burrowState = "emerging";
          burrowDuration = 0.72;
          burrowTimer = burrowDuration;
          gait.reset(pos, yaw);
          bodyHeightSmooth = heightAt(pos.x, pos.z) + 0.055 * scale;
          spawnShockwave(pos.x, heightAt(pos.x, pos.z), pos.z, 13 * (scale / 3.8), 0xff8c2a);
          for (let k = 0; k < 6; k++) spawnDust(pos.x, heightAt(pos.x, pos.z) + 0.4, pos.z, 1.45, 1.7);
        }
      } else if (burrowState === "emerging") {
        burrowTimer -= dt;
        const u = 1.0 - clampRange(burrowTimer / burrowDuration, 0, 1);
        const ease = 0.5 - 0.5 * Math.cos(Math.PI * u);
        burrowDepth = (1.0 - ease) * 4.4 * scale;
        if (burrowTimer <= 0) {
          burrowState = "surface";
          burrowDepth = 0;
          burrowCooldown = 9.5 + unitIdx * 2.2;
          gait.reset(pos, yaw);
        }
      }

      if (quarry && quarry.phase !== "wrecked") {
        targetLockRing.visible = true;
        targetLockRing.position.set(quarry.pos.x, heightAt(quarry.pos.x, quarry.pos.z) + 0.24, quarry.pos.z);
        targetLockRing.scale.setScalar(1.0 + 0.08 * Math.sin(simTime * 8 + unitIdx));
        lockRingMat.color.setHex(
          winchState === "attached" ? 0xff4e22 :
          clampedCar === quarry ? 0xffaa33 : 0xff8c2a
        );
      } else {
        targetLockRing.visible = false;
      }

      // 3. Facing Yaw
      const attachedActive = (winchState === "attached" && quarry && quarry.phase === "racing");
      let lookX, lookZ;
      if (clampedCar) {
        lookX = clampedCar.pos.x;
        lookZ = clampedCar.pos.z;
      } else if (quarry && quarry.phase === "racing") {
        const leadT = attachedActive ? 0.08 : clampRange(bestD / 46, 0.05, 0.38);
        lookX = quarry.pos.x + quarry.vel.x * leadT;
        lookZ = quarry.pos.z + quarry.vel.z * leadT;
      } else if (targetOverride && unitIdx === 0) {
        lookX = targetOverride.x;
        lookZ = targetOverride.z;
      } else {
        lookX = sectorX + Math.cos(simTime * 0.4 + unitIdx) * 24;
        lookZ = sectorZ + Math.sin(simTime * 0.4 + unitIdx) * 24;
      }

      const desiredYaw = Math.atan2(lookX - pos.x, lookZ - pos.z);
      let dyaw = desiredYaw - yaw;
      while (dyaw > Math.PI) dyaw -= Math.PI * 2;
      while (dyaw < -Math.PI) dyaw += Math.PI * 2;

      const maxTurnRate = (clampedCar ? 0.95 : 2.15) * (0.7 + 0.3 * speedMult);
      const targetYawRate = THREE.MathUtils.clamp(dyaw * 3.0, -maxTurnRate, maxTurnRate);
      yawRate += (targetYawRate - yawRate) * Math.min(1, dt * 7.5);
      yaw += yawRate * dt;

      _fwd.set(Math.sin(yaw), 0, Math.cos(yaw)).normalize();
      _right.set(_fwd.z, 0, -_fwd.x);

      // 4. Omni-Directional Locomotion (Underground Tunneling, Forward Intercept, Pincer Lunge, Back/Side Pull-Back)
      _desiredVel.set(0, 0, 0);
      lastLocomotionLabel = "Pursuing";

      if (burrowState === "underground") {
        const aimX = quarry ? quarry.pos.x + quarry.forward.x * 20 : sectorX;
        const aimZ = quarry ? quarry.pos.z + quarry.forward.z * 20 : sectorZ;
        const tx = aimX - pos.x;
        const tz = aimZ - pos.z;
        const td = Math.hypot(tx, tz) || 1;
        _desiredVel.set((tx / td) * 24.5 * speedMult, 0, (tz / td) * 24.5 * speedMult);
        lastLocomotionLabel = "Tunneling Underground";
      } else if (burrowState === "diving") {
        _desiredVel.copy(_fwd).multiplyScalar(6.5 * speedMult);
        lastLocomotionLabel = "Burrowing Underground";
      } else if (burrowState === "emerging") {
        _desiredVel.copy(_fwd).multiplyScalar(7.5 * speedMult);
        lastLocomotionLabel = "Erupting from Sand!";
      } else if (clampedCar) {
        _desiredVel.copy(_fwd).multiplyScalar(-1.2);
        lastLocomotionLabel = "Crushing in Pincers";
      } else if (targetOverride && unitIdx === 0) {
        const toClickX = targetOverride.x - pos.x;
        const toClickZ = targetOverride.z - pos.z;
        const dClick = Math.hypot(toClickX, toClickZ);
        if (dClick > 1.5) {
          const spd = Math.min(18.0 * speedMult, dClick * 2.2);
          _desiredVel.set((toClickX / dClick) * spd, 0, (toClickZ / dClick) * spd);
        }
        lastLocomotionLabel = attachedActive ? "Towing to Waypoint" : "Moving to Waypoint";
      } else if (attachedActive) {
        const strafeOsc = Math.sin(simTime * 0.85 + unitIdx * 1.3);
        const backWeight = bestD < 25.0 ? 1.0 : 0.78;
        const sideWeight = strafeOsc * 0.76;
        _desiredVel.addScaledVector(_fwd, -backWeight);
        _desiredVel.addScaledVector(_right, sideWeight);
        if (_desiredVel.lengthSq() > 1e-4) _desiredVel.normalize();
        const haulSpd = (winchSurgeTimer > 0 ? 9.0 : 14.2) * speedMult;
        _desiredVel.multiplyScalar(haulSpd);
        lastLocomotionLabel = Math.abs(strafeOsc) > 0.42 ? "Back-Strafing & Hauling" : "Walking Backwards (Pulling)";
      } else if (quarry && quarry.phase === "racing") {
        const wantsPincerGrab = winchState !== "attached" && winchState !== "firing" && clampCooldown <= 0 && bestD < 16.5 * (scale / 3.8);
        if (wantsPincerGrab) {
          _desiredVel.copy(_fwd).multiplyScalar(17.5 * speedMult);
          lastLocomotionLabel = "Closing for Pincer Grab";
        } else if (bestD < 21.0) {
          const strafeOsc = Math.sin(simTime * 1.05 + unitIdx);
          _desiredVel.addScaledVector(_fwd, -0.82);
          _desiredVel.addScaledVector(_right, strafeOsc * 0.72);
          if (_desiredVel.lengthSq() > 1e-4) _desiredVel.normalize();
          _desiredVel.multiplyScalar(15.2 * speedMult);
          lastLocomotionLabel = "Backpedaling & Strafing";
        } else if (bestD < 32.0) {
          const strafeDir = Math.sin(simTime * 0.75 + unitIdx) >= 0 ? 1 : -1;
          _desiredVel.addScaledVector(_fwd, 0.45);
          _desiredVel.addScaledVector(_right, strafeDir * 0.88);
          _desiredVel.normalize().multiplyScalar(16.8 * speedMult);
          lastLocomotionLabel = "Side-Strafing Quarry";
        } else {
          _desiredVel.copy(_fwd).multiplyScalar(18.8 * speedMult);
          lastLocomotionLabel = "Pursuing Quarry";
        }
      }

      // 5. Predictive Collision Avoidance: NEVER bump into other scorpions, rocks, posts, or arena walls!
      if (!clampedCar) {
        _avoidVec.set(0, 0, 0);

        // A) Fellow Scorpions avoidance (radial + tangential sidestep)
        for (const other of allUnits) {
          if (other === unit) continue;
          const dx = pos.x - other.pos.x;
          const dz = pos.z - other.pos.z;
          const d = Math.hypot(dx, dz);
          const safeDist = bodyRadius + other.bodyRadius + 10.0;
          if (d < safeDist && d > 0.01) {
            const w = (safeDist - d) / safeDist;
            const nx = dx / d, nz = dz / d;
            // Radial push + slight right-hand tangential sidestep so approaching scorpions pass cleanly
            _avoidVec.x += (nx - nz * 0.35) * w * 26.0;
            _avoidVec.z += (nz + nx * 0.35) * w * 26.0;
          }
        }

        // B) Rocks & Beacon Posts avoidance
        for (let wi = 0; wi < worldObstacles.length; wi++) {
          const wObj = worldObstacles[wi];
          const dx = pos.x - wObj.x;
          const dz = pos.z - wObj.z;
          const d = Math.hypot(dx, dz);
          const safeDist = bodyRadius + wObj.radius + 6.5;
          if (d < safeDist && d > 0.01) {
            const w = (safeDist - d) / safeDist;
            const nx = dx / d, nz = dz / d;
            _avoidVec.x += (nx - nz * 0.45) * w * 24.0;
            _avoidVec.z += (nz + nx * 0.45) * w * 24.0;
          }
        }

        // C) Arena Perimeter Wall avoidance (soft curve inward before hitting ARENA_WALL_R)
        const rCur = Math.hypot(pos.x, pos.z);
        const softWallR = ARENA_WALL_R - bodyRadius - 5.0;
        if (rCur > softWallR && rCur > 0.01) {
          const w = clampRange((rCur - softWallR) / 10.0, 0, 1.5);
          _avoidVec.x -= (pos.x / rCur) * w * 24.0;
          _avoidVec.z -= (pos.z / rCur) * w * 24.0;
        }

        _desiredVel.add(_avoidVec);
        const maxSpd = (burrowState === "underground" ? 26.0 : 20.5) * speedMult;
        if (_desiredVel.length() > maxSpd) _desiredVel.setLength(maxSpd);
      }

      moveVel.lerp(_desiredVel, Math.min(1, dt * 5.5));
      pos.x += moveVel.x * dt;
      pos.z += moveVel.z * dt;
    }

    // PASS 3: Gait, Rig, Pincers, Tail Winch & Burrow Visuals (after collision resolution!)
    function stepRigAndCombat(dt, params, driveInput, allUnits) {
      const winchReach = params.winchReach ?? 1.0;
      const tailReach = params.tailReach ?? 1.0;
      const quarry = focusedCar;
      const bestD = quarry ? pos.distanceTo(quarry.pos) : 999;
      const attachedActive = (burrowState === "surface" && winchState === "attached" && quarry && quarry.phase === "racing");
      const isTautPull = attachedActive && bestD > cableLen * 0.92;
      const braceMode = isTautPull || clampedCar !== null || winchState === "windup";

      // Burrow mound visual when diving, underground, or emerging
      const groundH = heightAt(pos.x, pos.z);
      if (burrowState !== "surface") {
        burrowGrp.visible = true;
        burrowGrp.position.set(pos.x, groundH + 0.05, pos.z);
        burrowMound.rotation.y += dt * 4.5;
        const pulse = 0.95 + 0.16 * Math.sin(simTime * 16 + unitIdx);
        tremorRing.scale.setScalar((scale / 3.8) * pulse);
        tremorMat.opacity = burrowState === "underground" ? 0.58 : 0.72;
      } else {
        burrowGrp.visible = false;
      }

      if (burrowState === "underground") {
        rig.root.visible = false;
        pos.y = groundH - burrowDepth;
        // Release/hide winch while underground
        if (winchState !== "ready") releaseWinch(0.6);
        hookGrp.visible = false;
        dummy.position.set(0, -300, 0);
        dummy.scale.setScalar(0.001);
        dummy.updateMatrix();
        for (let si = 0; si < CABLE_SEGS; si++) cableInst.setMatrixAt(si, dummy.matrix);
        for (let pi = 0; pi < 6; pi++) pulseInst.setMatrixAt(pi, dummy.matrix);
        cableInst.instanceMatrix.needsUpdate = true;
        pulseInst.instanceMatrix.needsUpdate = true;
        lastFwdVel = moveVel.dot(_fwd);
        lastRightVel = moveVel.dot(_right);
        return;
      }

      rig.root.visible = true;

      // World-space Omni-Directional Tetrapod Gait
      const gaitOut = gait.update(dt, pos, yaw, moveVel, yawRate, { braceMode });
      if (burrowState === "surface") {
        for (const td of gaitOut.touchdowns) {
          spawnDust(td.x, td.y, td.z, 0.80 * (scale / 3.8), 0.85);
          stepImpulse = Math.max(stepImpulse, 0.022 * scale);
        }
      }
      stepImpulse *= Math.exp(-dt * 14.0);

      // Terrain-fitted Chassis Suspension, Pitch & Roll + Burrow Dive/Emerge Pitch
      const braceCrouch = braceMode ? -0.068 * scale : 0;
      const breath = Math.sin(simTime * 2.5 + unitIdx) * 0.013 * scale;
      const targetBodyY = gaitOut.avgFootY + braceCrouch + breath - stepImpulse;
      bodyHeightSmooth += (targetBodyY - bodyHeightSmooth) * Math.min(1, dt * 10.0);
      pos.y = bodyHeightSmooth - burrowDepth;

      lastFwdVel = moveVel.dot(_fwd);
      lastRightVel = moveVel.dot(_right);
      const burrowPitch = burrowState === "diving" ? 0.44 : (burrowState === "emerging" ? -0.40 : 0);
      const leanPitch = THREE.MathUtils.clamp(-lastFwdVel * 0.004, -0.07, 0.07) + (isTautPull ? -0.05 : (clampedCar ? 0.07 : 0)) + burrowPitch;
      const targetPitch = gaitOut.terrainPitch + leanPitch;
      const targetRoll = gaitOut.terrainRoll - yawRate * 0.04 + THREE.MathUtils.clamp(lastRightVel * 0.003, -0.06, 0.06);
      bodyPitchSmooth += (targetPitch - bodyPitchSmooth) * Math.min(1, dt * 7.5);
      bodyRollSmooth += (targetRoll - bodyRollSmooth) * Math.min(1, dt * 7.5);

      rig.root.position.set(pos.x, pos.y, pos.z);
      rig.root.rotation.set(0, yaw, 0);
      rig.body.position.set(0, 0, 0);
      rig.body.rotation.set(bodyPitchSmooth, 0, bodyRollSmooth, "YXZ");

      // Mesosoma & Chelicerae Articulation
      const segCount = rig.mesosoma.segments.length;
      const spineYawGain = -yawRate * 0.062;
      const spinePitchGain = winchState === "windup" ? 0.032 : (isTautPull ? -0.022 : Math.sin(simTime * 2.5 + unitIdx) * 0.007);
      for (let si = 0; si < segCount; si++) {
        rig.mesosoma.segments[si].node.rotation.y = spineYawGain * (0.6 + si * 0.12);
        rig.mesosoma.segments[si].node.rotation.x = spinePitchGain;
      }

      const mouthFreq = (attachedActive || clampedCar) ? 12.0 : 3.8;
      if (cheliceraL) {
        cheliceraL.rotation.y = -0.08 + Math.sin(simTime * mouthFreq + unitIdx) * 0.11;
        cheliceraL.rotation.x = Math.cos(simTime * mouthFreq * 0.7) * 0.05;
      }
      if (cheliceraR) {
        cheliceraR.rotation.y = 0.08 - Math.sin(simTime * mouthFreq + 1.1 + unitIdx) * 0.11;
        cheliceraR.rotation.x = Math.cos(simTime * mouthFreq * 0.7 + 0.8) * 0.05;
      }

      gait.applyLegsToRig();

      // Crusher Pincer Grab, Hoist, Crush & Slam State Machine (only on surface!)
      if (clampedCar) {
        const playerStruggling = (clampedCar.id === 0 && driveInput && (driveInput.throttle !== 0 || driveInput.steer !== 0));
        clampTimer -= dt * (playerStruggling ? 1.45 : 1.0);
        if (clampedCar.phase !== "grabbed" && clampedCar.phase !== "racing") {
          clampedCar = null;
        } else {
          clampedCar.phase = "grabbed";
          const elapsed = clampDuration - clampTimer;
          const hoistPhase = clampRange(elapsed / 0.38, 0, 1);
          const slamPhase = clampRange((0.28 - clampTimer) / 0.28, 0, 1);

          const liftY = Math.sin(hoistPhase * Math.PI * 0.5) * 1.15 * (1.0 - slamPhase * 0.95);
          const reachDist = THREE.MathUtils.lerp(3.05, 2.52, hoistPhase) + slamPhase * 0.65;
          const pinPos = pos.clone().addScaledVector(_fwd, reachDist * scale);
          const groundY = heightAt(pinPos.x, pinPos.z) + 0.22;
          pinPos.y = groundY + liftY;

          clampedCar.pos.lerp(pinPos, Math.min(1, dt * 14));
          const shake = playerStruggling ? Math.sin(simTime * 38) * 0.14 : Math.sin(simTime * 16) * 0.05;
          const targetForward = _right.clone().addScaledVector(_fwd, shake).normalize();
          clampedCar.forward.lerp(targetForward, Math.min(1, dt * 7)).normalize();

          if (clampTimer <= 0) {
            const released = clampedCar;
            clampedCar = null;
            clampCooldown = 3.8;
            slamRecoverTimer = 0.34;
            if (released.hp <= 40) {
              convoy.wreckCar(released, _fwd.clone().multiplyScalar(22));
              spawnShockwave(released.pos.x, groundY, released.pos.z, 15, 0xff5a22);
              spawnDust(released.pos.x, groundY + 0.3, released.pos.z, 1.5, 1.6);
              focusedCar = null;
            } else {
              released.phase = "racing";
              released.pos.y = groundY;
              convoy.applyStun(released, 2.8, "CLAW CRUSHED");
              released.hp = Math.max(15, released.hp - 30);
              spawnShockwave(released.pos.x, groundY, released.pos.z, 12, 0xff9b3a);
              spawnDust(released.pos.x, groundY + 0.3, released.pos.z, 1.3, 1.4);
            }
            winchCooldown = 1.0;
          }
        }
      } else if (burrowState === "surface" && winchState !== "attached" && winchState !== "firing" && clampCooldown <= 0 && quarry && quarry.phase === "racing") {
        rig.root.updateMatrixWorld(true);
        rig.pedipalps[0].muzzle.getWorldPosition(_clawTipL);
        rig.pedipalps[1].muzzle.getWorldPosition(_clawTipR);
        const dL = _clawTipL.distanceTo(quarry.pos);
        const dR = _clawTipR.distanceTo(quarry.pos);
        const toCar = quarry.pos.clone().sub(pos);
        const dist = toCar.length();
        const fwdDot = toCar.dot(_fwd) / Math.max(0.01, dist);
        const unitScaleRatio = scale / 3.8;
        if (Math.min(dL, dR) < 3.6 * unitScaleRatio && dist < 13.0 * unitScaleRatio && fwdDot > 0.50) {
          clampedCar = quarry;
          clampedCar.phase = "grabbed";
          clampDuration = 1.7;
          clampTimer = clampDuration;
          spawnDust(quarry.pos.x, quarry.pos.y + 0.6, quarry.pos.z, 1.1, 1.2);
        }
      }

      // Articulated Crusher Pincers (Pedipalps)
      for (let pi = 0; pi < rig.pedipalps.length; pi++) {
        const p = rig.pedipalps[pi];
        const cs = claws[pi];
        let desiredYaw, desiredPitch, desiredRoll, desiredJaw;
        const rollSmooth = cs.rollSmooth ?? (p.side * 0.55);

        if (clampedCar) {
          const elapsed = clampDuration - clampTimer;
          const slamPhase = clampRange((0.28 - clampTimer) / 0.28, 0, 1);
          _desiredContact.copy(clampedCar.pos)
            .addScaledVector(_right, p.side * 1.45)
            .addScaledVector(_fwd, -0.55)
            .add(new THREE.Vector3(0, 1.05 - slamPhase * 0.48, 0));
          const toHull = clampedCar.pos.clone().add(new THREE.Vector3(0, 1.05 - slamPhase * 0.48, 0)).sub(_desiredContact);
          desiredYaw = Math.atan2(toHull.x, toHull.z);
          desiredPitch = 0.08 + slamPhase * 0.42;
          desiredRoll = p.side * 0.88;
          desiredJaw = elapsed < 0.16 ? -0.58 : -0.25 + 0.03 * Math.sin(simTime * 28 + pi);
        } else if (slamRecoverTimer > 0) {
          _desiredContact.copy(pos)
            .addScaledVector(_fwd, 2.75 * scale)
            .addScaledVector(_right, p.side * 1.15 * scale)
            .add(new THREE.Vector3(0, 0.45 * scale, 0));
          desiredYaw = yaw - p.side * 0.18;
          desiredPitch = 0.35;
          desiredRoll = p.side * 0.60;
          desiredJaw = -0.52;
        } else if (burrowState === "surface" && winchState !== "attached" && winchState !== "firing" && quarry && quarry.phase === "racing" && bestD < 15.5 * (scale / 3.8)) {
          const flankTarget = quarry.pos.clone()
            .addScaledVector(_right, p.side * 1.55)
            .add(new THREE.Vector3(0, 1.12, 0));
          const shoulder = pos.clone()
            .addScaledVector(_fwd, 1.15 * scale)
            .addScaledVector(_right, p.side * 0.47 * scale)
            .add(new THREE.Vector3(0, 0.77 * scale, 0));
          const reachVec = flankTarget.clone().sub(shoulder);
          const maxArm = 2.95 * scale;
          if (reachVec.length() > maxArm) reachVec.setLength(maxArm);
          _desiredContact.copy(shoulder).add(reachVec);

          const toTarget = flankTarget.clone().sub(shoulder);
          desiredYaw = Math.atan2(toTarget.x, toTarget.z);
          desiredPitch = clampRange(-toTarget.y / Math.max(1, reachVec.length()), -0.35, 0.35);
          desiredRoll = p.side * 0.82;
          desiredJaw = -0.76 + 0.10 * Math.sin(simTime * 11 + pi);
        } else {
          const sway = Math.sin(simTime * 2.3 + pi * 1.2 + unitIdx);
          const bob = Math.cos(simTime * 2.3 + pi * 1.2 + unitIdx);
          _desiredContact.copy(pos)
            .addScaledVector(_fwd, (2.48 + 0.14 * sway) * scale)
            .addScaledVector(_right, p.side * (1.28 + 0.08 * bob) * scale)
            .add(new THREE.Vector3(0, (0.84 + 0.06 * sway) * scale, 0));
          desiredYaw = yaw - p.side * 0.26 + 0.08 * sway;
          desiredPitch = -0.06 + 0.05 * bob;
          desiredRoll = p.side * (0.56 + 0.08 * sway);
          desiredJaw = -0.22 - 0.14 * Math.abs(Math.sin(simTime * 1.8 + pi * 0.9 + unitIdx));
        }

        if (!cs.initialized) {
          cs.contactSmooth.copy(_desiredContact);
          cs.yawSmooth = desiredYaw;
          cs.pitchSmooth = desiredPitch;
          cs.rollSmooth = desiredRoll;
          cs.jawSmooth = desiredJaw;
          cs.initialized = true;
        } else {
          const lerpRate = clampedCar ? 16 : 11;
          cs.contactSmooth.lerp(_desiredContact, Math.min(1, dt * lerpRate));
          let dy = desiredYaw - cs.yawSmooth;
          while (dy > Math.PI) dy -= Math.PI * 2;
          while (dy < -Math.PI) dy += Math.PI * 2;
          cs.yawSmooth += dy * Math.min(1, dt * lerpRate);
          cs.pitchSmooth += (desiredPitch - cs.pitchSmooth) * Math.min(1, dt * lerpRate);
          cs.rollSmooth = rollSmooth + (desiredRoll - rollSmooth) * Math.min(1, dt * lerpRate);
          cs.jawSmooth += (desiredJaw - cs.jawSmooth) * Math.min(1, dt * 16);
        }

        posePalpFrame(p, rig, {
          contact: cs.contactSmooth,
          yaw: cs.yawSmooth,
          pitch: cs.pitchSmooth,
          roll: cs.rollSmooth,
          jawAngle: cs.jawSmooth
        }, new THREE.Vector3(0, 0, 1.48));
      }

      // Tail-Tip Cable Winch State Machine (only on surface!)
      winchCooldown = Math.max(0, winchCooldown - dt);
      winchTimer = Math.max(0, winchTimer - dt);
      const maxWinchDist = 54.0 * winchReach;

      if (burrowState !== "surface") {
        if (winchState !== "ready" && winchState !== "retracting") releaseWinch(0.6);
      } else if (winchState === "ready") {
        const effectiveCd = bestD < 24.0 ? Math.min(winchCooldown, 0.18) : winchCooldown;
        if (!clampedCar && effectiveCd <= 0 && quarry && quarry.phase === "racing" && bestD < maxWinchDist) {
          winchState = "windup";
          winchDuration = 0.36;
          winchTimer = winchDuration;
        }
      } else if (winchState === "windup" && winchTimer <= 0) {
        if (!quarry || quarry.phase !== "racing" || clampedCar) {
          winchState = "ready";
        } else {
          winchState = "firing";
          winchDuration = 0.30;
          winchTimer = winchDuration;
          dartProgress = 0.02;
        }
      } else if (winchState === "firing") {
        if (!quarry || quarry.phase !== "racing" || bestD > maxWinchDist * 1.25 || clampedCar) {
          releaseWinch(0.7);
        } else {
          dartProgress = Math.min(1.0, dartProgress + dt * 3.8);
          drumAngle -= dt * 22.0;
          if (dartProgress >= 1.0) {
            winchState = "attached";
            attachTime = 0;
            cableLen = clampRange(bestD * 0.92, 11.0, maxWinchDist);
            spawnDust(quarry.pos.x, quarry.pos.y + 0.5, quarry.pos.z, 1.0, 1.2);
          }
        }
      } else if (winchState === "attached") {
        if (!quarry || quarry.phase !== "racing" || bestD > maxWinchDist * 1.5 || attachTime > 7.5 || clampedCar) {
          releaseWinch(0.85);
        } else {
          attachTime += dt;
          const reelRate = winchSurgeTimer > 0 ? 14.0 : 6.8;
          cableLen = Math.max(11.5, cableLen - reelRate * dt);
          drumAngle += dt * (winchSurgeTimer > 0 ? 18.0 : 9.0);
        }
      } else if (winchState === "retracting") {
        drumAngle += dt * 14.0;
        if (winchTimer <= 0) winchState = "ready";
      }

      // Smooth Natural Tail IK in Body-Local Space
      const quarryDir = quarry ? quarry.pos.clone().sub(pos) : _fwd.clone();
      const qYaw = Math.atan2(quarryDir.x, quarryDir.z);
      let relTailYaw = qYaw - yaw;
      while (relTailYaw > Math.PI) relTailYaw -= Math.PI * 2;
      while (relTailYaw < -Math.PI) relTailYaw += Math.PI * 2;
      const desiredTailYaw = clampRange(relTailYaw, -0.55, 0.55);
      tailYawSmoothed += (desiredTailYaw - tailYawSmoothed) * Math.min(1, dt * 4.0);

      let arcDist = 1.48 * tailReach;
      let arcHeight = 2.15;
      let swayLocalX = 0;
      let desiredTelsonAngle = 0.36;
      let tailLerpSpeed = 5.2;

      if (burrowState === "diving" || burrowState === "emerging") {
        // Tuck tail into clean natural TAIL_REST C-arc while diving/emerging through sand
        const tuckRate = Math.min(1, dt * 6.5);
        for (let i = 0; i < 6; i++) {
          tailRotSmooth[i] += (TAIL_REST[i] - tailRotSmooth[i]) * tuckRate;
        }
        tailBaseYawSmooth += (0 - tailBaseYawSmooth) * tuckRate;
        tailAimSmoothLocal.set(0, 2.80, -0.65);
        tailAimInit = true;
        tailSmoothedInit = true;
      } else {
        if (winchState === "windup") {
          const u = 1.0 - clampRange(winchTimer / Math.max(0.01, winchDuration), 0, 1);
          const ease = 0.5 - 0.5 * Math.cos(Math.PI * u);
          arcDist = THREE.MathUtils.lerp(1.48 * tailReach, 1.05, ease);
          arcHeight = THREE.MathUtils.lerp(2.15, 2.30, ease);
          desiredTelsonAngle = THREE.MathUtils.lerp(0.36, 0.08, ease);
          tailLerpSpeed = 6.5;
        } else if (winchState === "firing") {
          const u = clampRange(dartProgress, 0, 1);
          const ease = 0.5 - 0.5 * Math.cos(Math.PI * u);
          arcDist = THREE.MathUtils.lerp(1.05, 2.16 * tailReach, ease);
          arcHeight = THREE.MathUtils.lerp(2.30, 1.98, ease);
          desiredTelsonAngle = THREE.MathUtils.lerp(0.08, 0.26, ease);
          tailLerpSpeed = 7.8;
        } else if (winchState === "attached" && quarry) {
          const pullNod = isTautPull ? -0.10 + Math.sin(simTime * 5.2) * 0.035 : 0;
          arcDist = 1.92 * tailReach;
          arcHeight = 2.05 + pullNod;
          desiredTelsonAngle = 0.28;
          tailLerpSpeed = 5.8;
        } else {
          swayLocalX = Math.sin(simTime * 1.8 + unitIdx) * 0.14;
          const bob = Math.cos(simTime * 3.1 + unitIdx) * 0.05;
          arcDist = 1.48 * tailReach;
          arcHeight = 2.15 + bob;
          desiredTelsonAngle = 0.36;
          tailLerpSpeed = 4.8;
        }

        _tailGoal.set(
          Math.sin(tailYawSmoothed) * arcDist + swayLocalX,
          0.655 + arcHeight,
          -2.13 + Math.cos(tailYawSmoothed) * arcDist
        );

        telsonAngleSmooth += ((desiredTelsonAngle + bodyPitchSmooth * 0.7) - telsonAngleSmooth) * Math.min(1, dt * 5.5);

        if (!tailAimInit) {
          tailAimSmoothLocal.copy(_tailGoal);
          tailAimInit = true;
        } else {
          tailAimSmoothLocal.lerp(_tailGoal, Math.min(1, dt * tailLerpSpeed));
        }

        rig.root.updateMatrixWorld(true);
        const tailTargetWorld = rig.body.localToWorld(tailAimSmoothLocal.clone());
        const warmPref = tailRotSmooth.map((r, i) => r * 0.80 + TAIL_REST[i] * 0.20);
        const tailFrame = solveTailWorld(rig, tailTargetWorld, telsonAngleSmooth, warmPref);

        if (!tailSmoothedInit) {
          for (let i = 0; i < 6; i++) tailRotSmooth[i] = tailFrame.rotations[i];
          tailBaseYawSmooth = tailFrame.yaw;
          tailSmoothedInit = true;
        } else {
          const maxJointRate = 3.1 * dt;
          const blend = Math.min(1, dt * 9.5);
          for (let i = 0; i < 6; i++) {
            const delta = THREE.MathUtils.clamp((tailFrame.rotations[i] - tailRotSmooth[i]) * blend, -maxJointRate, maxJointRate);
            tailRotSmooth[i] += delta;
          }
          const yawDelta = THREE.MathUtils.clamp((tailFrame.yaw - tailBaseYawSmooth) * blend, -maxJointRate * 0.85, maxJointRate * 0.85);
          tailBaseYawSmooth += yawDelta;
        }
      }

      applyTailFrame(rig, { rotations: tailRotSmooth, yaw: tailBaseYawSmooth });
      if (rig.winchDrum) rig.winchDrum.rotation.x = drumAngle;

      // Render Winch Cable + Pull-Back Physics
      rig.root.updateMatrixWorld(true);
      rig.stingTip.getWorldPosition(_fairleadWorld);
      let pulseIdx = 0;

      if ((winchState === "firing" || winchState === "attached") && quarry) {
        _carAttach.copy(quarry.pos).add(new THREE.Vector3(0, 1.05, 0));
        const endWorld = winchState === "firing"
          ? _fairleadWorld.clone().lerp(_carAttach, dartProgress)
          : _carAttach;

        const distNow = _fairleadWorld.distanceTo(endWorld);
        const sag = winchState === "firing" ? 0.55 * (1 - dartProgress) : Math.max(0.06, Math.min(2.2, (cableLen - distNow) * 0.28));
        _prevCable.copy(_fairleadWorld);
        for (let si = 0; si < CABLE_SEGS; si++) {
          const u = (si + 1) / CABLE_SEGS;
          _cur.lerpVectors(_fairleadWorld, endWorld, u);
          _cur.y -= Math.sin(u * Math.PI) * sag;
          setChainSegmentMatrix(cableInst, si, _prevCable, _cur, 1.0);
          _prevCable.copy(_cur);
        }

        hookGrp.visible = true;
        hookGrp.position.copy(endWorld);
        hookGrp.lookAt(_fairleadWorld);
        hookGrp.scale.setScalar(scale / 3.8);

        if (winchState === "attached") {
          const prog = clampRange(attachTime / 1.5, 0, 1);
          const slowFactor = winchSurgeTimer > 0
            ? 0.0
            : (prog > 0.65 ? 0.0 : THREE.MathUtils.lerp(0.38, 0.04, prog));

          convoy.applySlow(quarry, slowFactor, 1.1, 5.0 * dt, null, "TAIL WINCH");

          const stretch = Math.max(0, distNow - cableLen);
          if (distNow >= cableLen * 0.88 || bestD < 24.0) {
            const pullTarget = _fairleadWorld.clone().addScaledVector(moveVel, 0.35);
            const pullStrength = (winchSurgeTimer > 0 ? 72.0 : 48.0) + stretch * 5.2;
            convoy.applyTetherPull(quarry, pullTarget, pullStrength, dt);

            for (let k = 0; k < 5; k++) {
              const u = ((1.0 - (simTime * 2.4 + k * 0.20) % 1) + 1) % 1;
              _cur.lerpVectors(_fairleadWorld, _carAttach, u);
              dummy.position.copy(_cur);
              dummy.lookAt(_fairleadWorld);
              dummy.scale.setScalar(scale / 3.8);
              dummy.updateMatrix();
              pulseInst.setMatrixAt(pulseIdx++, dummy.matrix);
            }
          }
        }
      } else {
        hookGrp.visible = false;
        dummy.position.set(0, -300, 0);
        dummy.scale.setScalar(0.001);
        dummy.updateMatrix();
        for (let si = 0; si < CABLE_SEGS; si++) {
          cableInst.setMatrixAt(si, dummy.matrix);
        }
      }

      while (pulseIdx < 6) {
        dummy.position.set(0, -300, 0);
        dummy.scale.setScalar(0.001);
        dummy.updateMatrix();
        pulseInst.setMatrixAt(pulseIdx++, dummy.matrix);
      }
      cableInst.instanceMatrix.needsUpdate = true;
      pulseInst.instanceMatrix.needsUpdate = true;

      rig.materials.furnaceGlow.emissiveIntensity =
        clampedCar ? 5.8 :
        winchState === "windup" ? 4.4 :
        (winchState === "attached" && isTautPull) ? 5.2 : 2.6;
      if (unitIdx === 0) {
        scorpLight.intensity = clampedCar ? 7.2 : (winchState === "attached" && isTautPull) ? 6.5 : 4.2;
      }
    }

    const unit = {
      unitIdx,
      scale,
      bodyRadius,
      pos,
      moveVel,
      rig,
      gait,
      getBurrowState: () => burrowState,
      getFocusedCar: () => focusedCar,
      getClampedCar: () => clampedCar,
      getStatus: () => {
        const q = focusedCar;
        const qPct = q ? Math.round((q.currentSpeed / q.baseSpeed) * 100) : 100;
        if (burrowState !== "surface") return `${lastLocomotionLabel} -> Ambush Car #${q?.id + 1 ?? 1}`;
        if (clampedCar) return `CRUSHING Car #${clampedCar.id + 1} in Pincers!`;
        if (winchState === "windup") return `Coiling Tail Winch -> Car #${q?.id + 1 ?? 1}`;
        if (winchState === "firing") return `Launching Winch Hook -> Car #${q?.id + 1 ?? 1}`;
        if (winchState === "attached" && q) return `${lastLocomotionLabel} Car #${q.id + 1} (${qPct}%)!`;
        return `${lastLocomotionLabel} Car #${q?.id + 1 ?? 1}`;
      },
      getDebugState: () => ({
        pos: pos.clone(),
        bodyRadius,
        burrowState,
        gait,
        pedipalps: rig.pedipalps.length,
        winch: { state: winchState, focusedCarId: focusedCar ? focusedCar.id : -1, cableLen },
        motion: { fwdVel: lastFwdVel, rightVel: lastRightVel, tailRot: [...tailRotSmooth] },
        clamped: !!clampedCar
      }),
      getForward: () => _fwd,
      resetGait: () => {
        gait.reset(pos, yaw);
        bodyHeightSmooth = heightAt(pos.x, pos.z) + 0.055 * scale;
        pos.y = bodyHeightSmooth;
      },
      onAction: () => {
        if (burrowState === "surface" && !clampedCar && winchState === "ready") {
          winchState = "windup";
          winchDuration = 0.28;
          winchTimer = winchDuration;
          winchCooldown = 0.12;
        } else if (winchState === "attached") {
          winchSurgeTimer = 1.25;
        }
      },
      stepMovement,
      stepRigAndCombat
    };
    return unit;
  }

  // Spawn 4 Scorpions well-separated inside the Proving Ground clear of rocks
  const scorpions = [
    createScorpionUnit(0, 0, 0, 0.0, 3.8, 0, 0),
    createScorpionUnit(1, -20, -15, 0.8, 3.35, -20, -15),
    createScorpionUnit(2, 22, -14, -1.1, 3.25, 22, -14),
    createScorpionUnit(3, 4, 22, 2.7, 3.45, 4, 22)
  ];

  // Hard Non-Overlapping Clearance Solver (Pass 2: Scorpion-Scorpion + Scorpion-Wall/Rock)
  function resolvePackAndWallCollisions() {
    for (let iter = 0; iter < 3; iter++) {
      // 1. Scorpion-to-Scorpion separation
      for (let i = 0; i < scorpions.length; i++) {
        const a = scorpions[i];
        for (let j = i + 1; j < scorpions.length; j++) {
          const b = scorpions[j];
          // Underground scorpions can pass beneath surface scorpions, only separate same-layer or both non-underground
          const bothBelow = a.getBurrowState() === "underground" && b.getBurrowState() === "underground";
          const bothAbove = a.getBurrowState() !== "underground" && b.getBurrowState() !== "underground";
          if (!bothAbove && !bothBelow) continue;

          const minPair = a.bodyRadius + b.bodyRadius + 1.8;
          const dx = b.pos.x - a.pos.x;
          const dz = b.pos.z - a.pos.z;
          const d = Math.hypot(dx, dz);
          if (d < minPair) {
            const nx = d > 1e-4 ? dx / d : 1;
            const nz = d > 1e-4 ? dz / d : 0;
            const overlap = minPair - d;
            const aPinned = a.getClampedCar() !== null;
            const bPinned = b.getClampedCar() !== null;
            const wA = aPinned ? 0 : (bPinned ? 1.0 : 0.5);
            const wB = bPinned ? 0 : (aPinned ? 1.0 : 0.5);
            a.pos.x -= nx * overlap * wA;
            a.pos.z -= nz * overlap * wA;
            b.pos.x += nx * overlap * wB;
            b.pos.z += nz * overlap * wB;
            // Cancel inward velocity component so they glide cleanly instead of bumping
            const relV = (b.moveVel.x - a.moveVel.x) * nx + (b.moveVel.z - a.moveVel.z) * nz;
            if (relV < 0) {
              a.moveVel.x += nx * relV * wA;
              a.moveVel.z += nz * relV * wA;
              b.moveVel.x -= nx * relV * wB;
              b.moveVel.z -= nz * relV * wB;
            }
          }
        }
      }

      // 2. Scorpion-to-Rock / Post / Arena Wall clearance
      for (let i = 0; i < scorpions.length; i++) {
        const s = scorpions[i];
        for (let wi = 0; wi < worldObstacles.length; wi++) {
          const wObj = worldObstacles[wi];
          const minClear = s.bodyRadius + wObj.radius + 0.8;
          const dx = s.pos.x - wObj.x;
          const dz = s.pos.z - wObj.z;
          const d = Math.hypot(dx, dz);
          if (d < minClear) {
            const nx = d > 1e-4 ? dx / d : 1;
            const nz = d > 1e-4 ? dz / d : 0;
            s.pos.x = wObj.x + nx * minClear;
            s.pos.z = wObj.z + nz * minClear;
            const vn = s.moveVel.x * nx + s.moveVel.z * nz;
            if (vn < 0) {
              s.moveVel.x -= nx * vn;
              s.moveVel.z -= nz * vn;
            }
          }
        }
        const maxR = ARENA_WALL_R - s.bodyRadius;
        const rNow = Math.hypot(s.pos.x, s.pos.z);
        if (rNow > maxR && rNow > 1e-4) {
          const nx = s.pos.x / rNow, nz = s.pos.z / rNow;
          s.pos.x = nx * maxR;
          s.pos.z = nz * maxR;
          const vn = s.moveVel.x * nx + s.moveVel.z * nz;
          if (vn > 0) {
            s.moveVel.x -= nx * vn;
            s.moveVel.z -= nz * vn;
          }
        }
      }
    }
  }

  const obstacleList = scorpions.map(s => ({ pos: s.pos, radius: 8.2 * (s.scale / 3.8) }));
  // Ensure initial spawns are 100% clear of all rocks/posts/walls and feet start planted
  resolvePackAndWallCollisions();
  for (const s of scorpions) s.resetGait();
  const dummyGlobal = new THREE.Object3D();

  function update(dt, params, targetOverride, driveInput = null, cameraPos = null) {
    simTime += dt;

    // Update obstacle radii so AI cars dodge surface/emerging scorpions (not invisible deep tunnelers)
    for (let i = 0; i < scorpions.length; i++) {
      const s = scorpions[i];
      obstacleList[i].radius = s.getBurrowState() === "underground" ? 0.0 : 8.2 * (s.scale / 3.8);
    }

    // 1. Update Cars WITH Scorpion Obstacle Avoidance
    convoy.update(dt, driveInput, cameraPos, obstacleList);

    // 2. Pass 1: Scorpion steering & velocity integration
    for (let i = 0; i < scorpions.length; i++) {
      scorpions[i].stepMovement(dt, params, targetOverride, driveInput, scorpions);
    }

    // 3. Pass 2: Enforce zero scorpion-scorpion & scorpion-wall overlaps
    resolvePackAndWallCollisions();

    // 4. Pass 3: Gait, Legs, Pincers, Tail Winch & Burrow visuals at resolved coordinates
    for (let i = 0; i < scorpions.length; i++) {
      scorpions[i].stepRigAndCombat(dt, params, driveInput, scorpions);
    }

    // 5. Update Shockwaves & Dust Particles
    for (const w of waves) {
      if (w.t > 0) {
        w.t -= dt;
        const u = 1.0 - Math.max(0, w.t / 0.48);
        w.mesh.scale.setScalar(0.5 + u * w.maxR * 0.55);
        w.mat.opacity = 0.85 * (1.0 - u);
        if (w.t <= 0) w.mesh.visible = false;
      }
    }

    for (let i = 0; i < DUST_MAX; i++) {
      const p = dustParticles[i];
      if (p.life > 0) {
        p.life -= dt;
        p.pos.addScaledVector(p.vel, dt);
        p.vel.multiplyScalar(Math.exp(-dt * 4.0));
        const u = Math.max(0, p.life / p.maxLife);
        dummyGlobal.position.copy(p.pos);
        dummyGlobal.rotation.set(u * 2, u * 3, 0);
        dummyGlobal.scale.setScalar(Math.max(0.01, p.scale * (0.7 + (1 - u) * 1.4) * Math.min(1, u * 3)));
      } else {
        dummyGlobal.position.set(0, -300, 0);
        dummyGlobal.scale.setScalar(0.001);
      }
      dummyGlobal.updateMatrix();
      dustInst.setMatrixAt(i, dummyGlobal.matrix);
    }
    dustInst.instanceMatrix.needsUpdate = true;

    sky.material.uniforms.uTime.value = simTime;
    const stats = convoy.getStats();
    const alpha = scorpions[0];
    const alphaQ = alpha.getFocusedCar();
    const alphaPct = alphaQ ? Math.round((alphaQ.currentSpeed / alphaQ.baseSpeed) * 100) : 100;
    const clampedCount = scorpions.filter(s => s.getClampedCar() !== null).length;
    const winchedCount = scorpions.filter(s => s.getDebugState().winch.state === "attached").length;
    const burrowCount = scorpions.filter(s => s.getBurrowState() !== "surface").length;
    const alphaFwd = alpha.getForward();

    const focusY = alpha.getBurrowState() === "surface" ? alpha.pos.y : heightAt(alpha.pos.x, alpha.pos.z);

    return {
      status: alpha.getStatus(),
      metrics: [
        ["Active Pack", `${scorpions.length} Scorpions (${burrowCount} burrowing, ${clampedCount} grabbing, ${winchedCount} winching)`],
        ["Alpha Target", alphaQ ? `Car #${alphaQ.id + 1} (${alphaPct}%)` : "None"],
        ["Slowed/Stopped", `${stats.slowedNow} (${stats.totalSlowHits} hits)`],
        ["Stopped Dead", `${stats.stoppedNow} Immobilized`],
        ["Cars Wrecked", `${stats.totalWrecks}`]
      ],
      carSummaries: convoy.getCarSummaries(),
      focus: new THREE.Vector3(alpha.pos.x, focusY + 3.2, alpha.pos.z),
      leadCar: convoy.cars[0],
      anchor: alpha.pos.clone().add(new THREE.Vector3(-alphaFwd.z * 28, 14, alphaFwd.x * 28)),
      debugGait: alpha.gait,
      debugWinch: alpha.getDebugState().winch,
      debugMotion: alpha.getDebugState().motion,
      debugScorpions: scorpions.map(s => s.getDebugState()),
      debugWalls: worldObstacles,
      debugArenaWallR: ARENA_WALL_R
    };
  }

  return {
    meta: {
      id: "scorpion",
      name: "6 · Mecha Emperor Scorpion Pack",
      subtitle: "4 Scorpions · Underground Burrowing · Crusher Pincers · Smooth Tail Winches",
      environmentName: "Industrial Basalt Proving Ground",
      howItWorks: "A pack of 4 Mecha Emperor Scorpions stalks the proving ground, dives underground to ambush targets, steers clear of rocks, walls, and packmates, grabs close cars with crusher pincers, and hauls distant vehicles backwards/sideways with smooth IK tail winches.",
      actionLabel: "Pack Surge Tail Winches (Space)",
      controls: [
        { key: "speed", label: "Walk Speed", min: 0.3, max: 2.0, step: 0.05, default: 1.0, unit: "x" },
        { key: "winchReach", label: "Winch Cable Range", min: 0.6, max: 1.5, step: 0.05, default: 1.0, unit: "x" },
        { key: "tailReach", label: "Tail IK Reach", min: 0.7, max: 1.3, step: 0.05, default: 1.0, unit: "x" }
      ],
      defaultCamera: { offset: new THREE.Vector3(28, 15, 28), lookOffset: new THREE.Vector3(0, 3, 0) }
    },
    scene,
    heightAt,
    update,
    onTriggerAction: () => {
      for (const s of scorpions) s.onAction();
    },
    getSamplePoints: () => [
      ...scorpions.map(s => s.pos),
      ...scorpions[0].rig.tail.map(t => t.getWorldPosition(new THREE.Vector3()))
    ],
    dispose: () => {
      terrain.geometry.dispose();
      terrain.material.dispose();
    }
  };
}

function clampRange(v, min, max) {
  return Math.max(min, Math.min(max, v));
}
