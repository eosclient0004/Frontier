import * as THREE from "three";
import { mulberry32, setChainSegmentMatrix, createSkyDome, buildTerrainMesh } from "../shared/envUtils.js";
import { createCarConvoy } from "../shared/carConvoy.js";
import { createMechanicalScorpion } from "../scorpion/mechaScorpion.js";
import { TAIL_REST } from "../scorpion/tail-ik.js";
import {
  applyTailFrame,
  createTetrapodGait,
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

  // Crisp daylight + studio three-point fill so titanium/bronze armor & sulci pop with high contrast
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

  const rockMat = new THREE.MeshStandardMaterial({ color: 0x6b5442, roughness: 0.88, metalness: 0.08, flatShading: true });
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff7b22 });
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + 0.2;
    const r = 44 + (i % 3) * 24;
    const rx = Math.cos(a) * r, rz = Math.sin(a) * r, ry = heightAt(rx, rz);
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(3.0 + (i % 3) * 1.3, 1), rockMat);
    rock.scale.set(1.2, 0.8 + (i % 2) * 0.45, 1.1);
    rock.position.set(rx, ry + 1.6, rz);
    rock.rotation.set(rng(), rng() * Math.PI, rng());
    rock.castShadow = rock.receiveShadow = true;
    scene.add(rock);
    if (i % 2 === 0) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 4.2, 8), rockMat);
      post.position.set(rx * 1.18, heightAt(rx * 1.18, rz * 1.18) + 2.0, rz * 1.18);
      const lamp = new THREE.Mesh(new THREE.OctahedronGeometry(0.6, 0), beaconMat);
      lamp.position.y = 2.4;
      post.add(lamp);
      scene.add(post);
    }
  }

  // 6 Armored Rally Interceptors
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

  // ============================================================================
  // MECHANICAL EMPEROR SCORPION (NO PINCERS · OMNI-DIRECTIONAL GAIT · TAIL WINCH)
  // ============================================================================
  const SCORP_SCALE = 3.8;
  const rig = createMechanicalScorpion();
  rig.root.scale.setScalar(SCORP_SCALE);
  scene.add(rig.root);

  const cheliceraL = rig.body.getObjectByName("Chelicera_L");
  const cheliceraR = rig.body.getObjectByName("Chelicera_R");

  const scorpLight = new THREE.PointLight(0xff7722, 4.5, 72, 1.4);
  scorpLight.position.set(0, 2.2, 1.8);
  rig.body.add(scorpLight);

  // Single Heavy Tail-Winch Cable (16-segment steel line) + Grapple Anchor Hook + Tension Pulses
  const CABLE_SEGS = 16;
  const cableInst = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.095, 0.095, 1.0, 7),
    rig.materials.sting,
    CABLE_SEGS
  );
  cableInst.frustumCulled = false;

  const hookGrp = new THREE.Group();
  const hookBody = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.45, 6), rig.materials.ridge);
  hookBody.rotation.x = Math.PI * 0.5;
  hookGrp.add(hookBody);
  for (let p = 0; p < 3; p++) {
    const a = (p / 3) * Math.PI * 2;
    const barb = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.65, 5), rig.materials.sting);
    barb.position.set(Math.cos(a) * 0.34, Math.sin(a) * 0.34, -0.35);
    barb.rotation.z = -Math.cos(a) * 0.6;
    barb.rotation.x = -Math.PI * 0.35;
    hookGrp.add(barb);
  }
  hookGrp.visible = false;
  scene.add(cableInst, hookGrp);

  const pulseInst = new THREE.InstancedMesh(
    new THREE.TorusGeometry(0.36, 0.08, 6, 12),
    rig.materials.furnaceGlow,
    6
  );
  pulseInst.frustumCulled = false;
  scene.add(pulseInst);

  // Target Lock Ring on ground beneath the 1 focused quarry car
  const lockRingMat = new THREE.MeshBasicMaterial({ color: 0xff8c2a, transparent: true, opacity: 0.72, side: THREE.DoubleSide });
  const targetLockRing = new THREE.Mesh(new THREE.RingGeometry(3.2, 3.85, 32), lockRingMat);
  targetLockRing.rotation.x = -Math.PI * 0.5;
  targetLockRing.visible = false;
  scene.add(targetLockRing);

  // Footstep & Drag Dust Puffs
  const DUST_MAX = 48;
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

  // Initial pose & world-space tetrapod gait engine
  let simTime = 0;
  const pos = new THREE.Vector3(0, heightAt(0, 0), 0);
  let yaw = 0.0;
  let yawRate = 0;
  const moveVel = new THREE.Vector3();
  let bodyHeightSmooth = pos.y;
  let bodyPitchSmooth = 0;
  let bodyRollSmooth = 0;
  let stepImpulse = 0;

  const gait = createTetrapodGait(rig, SCORP_SCALE, heightAt, pos, yaw);

  // Single-Target Focus + Tail-Tip Cable Winch State
  let focusedCar = null;

  // Tail Winch State Machine: "ready" | "windup" | "firing" | "attached" | "retracting"
  let winchState = "ready";
  let winchTimer = 0;
  let winchDuration = 0.36;
  let winchCooldown = 0.7;
  let dartProgress = 0;
  let cableLen = 34;
  let attachTime = 0;
  let drumAngle = 0;
  let winchSurgeTimer = 0;

  // Smooth Tail IK State (warm-started + rate-limited joints so tail NEVER snaps!)
  const tailAimSmooth = new THREE.Vector3(0, 8, 5);
  let tailAimInit = false;
  let tailYawSmoothed = 0;
  let telsonAngleSmooth = 0.36;
  const tailRotSmooth = [...TAIL_REST];
  let tailBaseYawSmooth = 0;
  let tailSmoothedInit = false;

  const dummy = new THREE.Object3D();
  const _fwd = new THREE.Vector3();
  const _right = new THREE.Vector3();
  const _desiredVel = new THREE.Vector3();
  const _cur = new THREE.Vector3();
  const _prevCable = new THREE.Vector3();
  const _fairleadWorld = new THREE.Vector3();
  const _carAttach = new THREE.Vector3();
  const _tailGoal = new THREE.Vector3();

  function pickSingleQuarry(driveInput) {
    if (focusedCar && focusedCar.phase === "racing") {
      if (pos.distanceTo(focusedCar.pos) < 92 || winchState === "attached") {
        return focusedCar;
      }
    }
    let best = null;
    let bestScore = Infinity;
    for (const c of convoy.cars) {
      if (c.phase !== "racing") continue;
      let score = pos.distanceTo(c.pos);
      if (c.id === 0 && driveInput && (driveInput.throttle !== 0 || driveInput.steer !== 0)) {
        score *= 0.68;
      }
      if (score < bestScore) {
        bestScore = score;
        best = c;
      }
    }
    return best || convoy.cars[0];
  }

  function releaseWinch(cooldown = 0.9) {
    winchState = "retracting";
    winchTimer = 0.28;
    winchCooldown = cooldown;
    dartProgress = 0;
    attachTime = 0;
    hookGrp.visible = false;
  }

  function update(dt, params, targetOverride, driveInput = null, cameraPos = null) {
    const speedMult = params.speed ?? 1.0;
    const winchReach = params.winchReach ?? 1.0;
    const tailReach = params.tailReach ?? 1.0;
    simTime += dt;

    convoy.update(dt, driveInput, cameraPos);

    if (winchSurgeTimer > 0) winchSurgeTimer = Math.max(0, winchSurgeTimer - dt);

    // 1. Lock onto ONE vehicle at a time
    focusedCar = pickSingleQuarry(driveInput);
    const quarry = focusedCar;
    const bestD = quarry ? pos.distanceTo(quarry.pos) : 999;

    if (quarry && quarry.phase !== "wrecked") {
      targetLockRing.visible = true;
      targetLockRing.position.set(quarry.pos.x, heightAt(quarry.pos.x, quarry.pos.z) + 0.24, quarry.pos.z);
      targetLockRing.scale.setScalar(1.0 + 0.08 * Math.sin(simTime * 8));
      lockRingMat.color.setHex(winchState === "attached" ? 0xff4e22 : 0xff8c2a);
    } else {
      targetLockRing.visible = false;
    }

    // 2. Facing Yaw (always faces the locked quarry or click target)
    const attachedActive = (winchState === "attached" && quarry && quarry.phase === "racing");
    let lookX, lookZ;
    if (quarry && quarry.phase === "racing") {
      const leadT = attachedActive ? 0.08 : clampRange(bestD / 48, 0.05, 0.40);
      lookX = quarry.pos.x + quarry.vel.x * leadT;
      lookZ = quarry.pos.z + quarry.vel.z * leadT;
    } else if (targetOverride) {
      lookX = targetOverride.x;
      lookZ = targetOverride.z;
    } else {
      lookX = Math.cos(simTime * 0.4) * 35;
      lookZ = Math.sin(simTime * 0.4) * 35;
    }

    const desiredYaw = Math.atan2(lookX - pos.x, lookZ - pos.z);
    let dyaw = desiredYaw - yaw;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;

    const maxTurnRate = 2.0 * (0.7 + 0.3 * speedMult);
    const targetYawRate = THREE.MathUtils.clamp(dyaw * 3.0, -maxTurnRate, maxTurnRate);
    yawRate += (targetYawRate - yawRate) * Math.min(1, dt * 7.5);
    yaw += yawRate * dt;

    _fwd.set(Math.sin(yaw), 0, Math.cos(yaw)).normalize();
    _right.set(_fwd.z, 0, -_fwd.x);

    // 3. Omni-Directional Locomotion: Forward intercept, OR Backwards & Sideways Strafe to Pull Vehicles Back!
    _desiredVel.set(0, 0, 0);
    let locomotionLabel = "Pursuing";

    if (targetOverride) {
      const toClickX = targetOverride.x - pos.x;
      const toClickZ = targetOverride.z - pos.z;
      const dClick = Math.hypot(toClickX, toClickZ);
      if (dClick > 1.5) {
        const spd = Math.min(18.0 * speedMult, dClick * 2.2);
        _desiredVel.set((toClickX / dClick) * spd, 0, (toClickZ / dClick) * spd);
      }
      locomotionLabel = attachedActive ? "Towing to Waypoint" : "Moving to Waypoint";
    } else if (attachedActive) {
      // Attached to tail winch: walk BACKWARDS and SIDEWAYS to haul & drag the vehicle back!
      const strafeOsc = Math.sin(simTime * 0.85);
      const backWeight = bestD < 26.0 ? 1.0 : 0.78;
      const sideWeight = strafeOsc * 0.75;
      _desiredVel.addScaledVector(_fwd, -backWeight);
      _desiredVel.addScaledVector(_right, sideWeight);
      if (_desiredVel.lengthSq() > 1e-4) _desiredVel.normalize();
      const haulSpd = (winchSurgeTimer > 0 ? 9.0 : 14.5) * speedMult;
      _desiredVel.multiplyScalar(haulSpd);
      locomotionLabel = Math.abs(strafeOsc) > 0.42 ? "Back-Strafing & Hauling" : "Walking Backwards (Pulling)";
    } else if (quarry && quarry.phase === "racing") {
      if (bestD < 21.0) {
        // Vehicle/player is close by: backpedal & strafe sideways while firing winch to pull them back!
        const strafeOsc = Math.sin(simTime * 1.05);
        _desiredVel.addScaledVector(_fwd, -0.82);
        _desiredVel.addScaledVector(_right, strafeOsc * 0.72);
        if (_desiredVel.lengthSq() > 1e-4) _desiredVel.normalize();
        _desiredVel.multiplyScalar(15.5 * speedMult);
        locomotionLabel = "Backpedaling & Strafing";
      } else if (bestD < 32.0) {
        // Medium range: crab-strafe sideways to flank and match velocity for winch shot
        const strafeDir = Math.sin(simTime * 0.75) >= 0 ? 1 : -1;
        _desiredVel.addScaledVector(_fwd, 0.45);
        _desiredVel.addScaledVector(_right, strafeDir * 0.88);
        _desiredVel.normalize().multiplyScalar(17.0 * speedMult);
        locomotionLabel = "Side-Strafing Quarry";
      } else {
        // Far range: pursue forward
        _desiredVel.copy(_fwd).multiplyScalar(19.5 * speedMult);
        locomotionLabel = "Pursuing Quarry";
      }
    }

    moveVel.lerp(_desiredVel, Math.min(1, dt * 5.0));
    pos.x += moveVel.x * dt;
    pos.z += moveVel.z * dt;
    const rLimit = 68;
    const rNow = Math.hypot(pos.x, pos.z);
    if (rNow > rLimit) {
      pos.x *= rLimit / rNow;
      pos.z *= rLimit / rNow;
    }

    const isTautPull = attachedActive && bestD > cableLen * 0.92;
    const braceMode = isTautPull || winchState === "windup";

    // 4. World-space Omni-Directional Tetrapod Gait (plants feet cleanly forwards, backwards, & sideways!)
    const gaitOut = gait.update(dt, pos, yaw, moveVel, yawRate, { braceMode });
    for (const td of gaitOut.touchdowns) {
      spawnDust(td.x, td.y, td.z, 0.85, 0.85);
      stepImpulse = Math.max(stepImpulse, 0.022 * SCORP_SCALE);
    }
    stepImpulse *= Math.exp(-dt * 14.0);

    // 5. Terrain-fitted Chassis Suspension, Pitch & Roll (leans against pull direction!)
    const braceCrouch = braceMode ? -0.065 * SCORP_SCALE : 0;
    const breath = Math.sin(simTime * 2.5) * 0.013 * SCORP_SCALE;
    const targetBodyY = gaitOut.avgFootY + braceCrouch + breath - stepImpulse;
    bodyHeightSmooth += (targetBodyY - bodyHeightSmooth) * Math.min(1, dt * 10.0);
    pos.y = bodyHeightSmooth;

    const fwdVelLocal = moveVel.dot(_fwd);
    const rightVelLocal = moveVel.dot(_right);
    const leanPitch = THREE.MathUtils.clamp(-fwdVelLocal * 0.004, -0.07, 0.07) + (isTautPull ? -0.05 : 0);
    const targetPitch = gaitOut.terrainPitch + leanPitch;
    const targetRoll = gaitOut.terrainRoll - yawRate * 0.04 + THREE.MathUtils.clamp(rightVelLocal * 0.003, -0.06, 0.06);
    bodyPitchSmooth += (targetPitch - bodyPitchSmooth) * Math.min(1, dt * 7.5);
    bodyRollSmooth += (targetRoll - bodyRollSmooth) * Math.min(1, dt * 7.5);

    rig.root.position.set(pos.x, pos.y, pos.z);
    rig.root.rotation.set(0, yaw, 0);
    rig.body.position.set(0, 0, 0);
    rig.body.rotation.set(bodyPitchSmooth, 0, bodyRollSmooth, "YXZ");

    // 6. Mesosoma (7 Abdomen Segments) + Chelicerae Articulation
    const segCount = rig.mesosoma.segments.length;
    const spineYawGain = -yawRate * 0.062;
    const spinePitchGain = winchState === "windup" ? 0.032 : (isTautPull ? -0.022 : Math.sin(simTime * 2.5) * 0.007);
    for (let si = 0; si < segCount; si++) {
      const seg = rig.mesosoma.segments[si];
      seg.node.rotation.y = spineYawGain * (0.6 + si * 0.12);
      seg.node.rotation.x = spinePitchGain;
    }

    const mouthFreq = attachedActive ? 11.0 : 3.8;
    if (cheliceraL) {
      cheliceraL.rotation.y = -0.08 + Math.sin(simTime * mouthFreq) * 0.11;
      cheliceraL.rotation.x = Math.cos(simTime * mouthFreq * 0.7) * 0.05;
    }
    if (cheliceraR) {
      cheliceraR.rotation.y = 0.08 - Math.sin(simTime * mouthFreq + 1.1) * 0.11;
      cheliceraR.rotation.x = Math.cos(simTime * mouthFreq * 0.7 + 0.8) * 0.05;
    }

    gait.applyLegsToRig();

    // 7. Tail-Tip Cable Winch State Machine (Fires immediately when close or in range!)
    winchCooldown = Math.max(0, winchCooldown - dt);
    winchTimer = Math.max(0, winchTimer - dt);
    const maxWinchDist = 56.0 * winchReach;

    if (winchState === "ready") {
      const effectiveCd = bestD < 24.0 ? Math.min(winchCooldown, 0.15) : winchCooldown;
      if (effectiveCd <= 0 && quarry && quarry.phase === "racing" && bestD < maxWinchDist) {
        winchState = "windup";
        winchDuration = 0.36;
        winchTimer = winchDuration;
      }
    } else if (winchState === "windup" && winchTimer <= 0) {
      if (!quarry || quarry.phase !== "racing") {
        winchState = "ready";
      } else {
        winchState = "firing";
        winchDuration = 0.30;
        winchTimer = winchDuration;
        dartProgress = 0.02;
      }
    } else if (winchState === "firing") {
      if (!quarry || quarry.phase !== "racing" || bestD > maxWinchDist * 1.25) {
        releaseWinch(0.7);
      } else {
        dartProgress = Math.min(1.0, dartProgress + dt * 3.8);
        drumAngle -= dt * 22.0; // Cable payout rotation
        if (dartProgress >= 1.0) {
          winchState = "attached";
          attachTime = 0;
          cableLen = clampRange(bestD * 0.92, 11.0, maxWinchDist);
          spawnDust(quarry.pos.x, quarry.pos.y + 0.5, quarry.pos.z, 1.1, 1.3);
        }
      }
    } else if (winchState === "attached") {
      if (!quarry || quarry.phase !== "racing" || bestD > maxWinchDist * 1.5 || attachTime > 7.5) {
        releaseWinch(0.85);
      } else {
        attachTime += dt;
        // Reel cable shorter while also walking backwards/sideways to pull car back!
        const reelRate = winchSurgeTimer > 0 ? 14.0 : 6.8;
        cableLen = Math.max(11.5, cableLen - reelRate * dt);
        drumAngle += dt * (winchSurgeTimer > 0 ? 18.0 : 9.0);
      }
    } else if (winchState === "retracting") {
      drumAngle += dt * 14.0;
      if (winchTimer <= 0) winchState = "ready";
    }

    // 8. Smooth Natural Tail IK (No snapping — cosine easing + warm-start + rate-limited joints!)
    const quarryDir = quarry ? quarry.pos.clone().sub(pos) : _fwd.clone();
    const qYaw = Math.atan2(quarryDir.x, quarryDir.z);
    let relTailYaw = qYaw - yaw;
    while (relTailYaw > Math.PI) relTailYaw -= Math.PI * 2;
    while (relTailYaw < -Math.PI) relTailYaw += Math.PI * 2;
    const desiredTailYaw = clampRange(relTailYaw, -0.68, 0.68);
    tailYawSmoothed += (desiredTailYaw - tailYawSmoothed) * Math.min(1, dt * 4.2);
    const tailFwdX = Math.sin(yaw + tailYawSmoothed);
    const tailFwdZ = Math.cos(yaw + tailYawSmoothed);

    let desiredTelsonAngle = 0.36;
    let tailLerpSpeed = 5.2;

    if (winchState === "windup") {
      const u = 1.0 - clampRange(winchTimer / Math.max(0.01, winchDuration), 0, 1);
      const ease = 0.5 - 0.5 * Math.cos(Math.PI * u);
      _tailGoal.set(
        pos.x + tailFwdX * THREE.MathUtils.lerp(1.38, -0.15, ease) * SCORP_SCALE,
        pos.y + THREE.MathUtils.lerp(2.22, 2.78, ease) * SCORP_SCALE,
        pos.z + tailFwdZ * THREE.MathUtils.lerp(1.38, -0.15, ease) * SCORP_SCALE
      );
      desiredTelsonAngle = THREE.MathUtils.lerp(0.36, -0.18, ease);
      tailLerpSpeed = 6.5;
    } else if (winchState === "firing") {
      const u = clampRange(dartProgress, 0, 1);
      const ease = 0.5 - 0.5 * Math.cos(Math.PI * u);
      _tailGoal.set(
        pos.x + tailFwdX * THREE.MathUtils.lerp(-0.15, 1.85, ease) * SCORP_SCALE * tailReach,
        pos.y + THREE.MathUtils.lerp(2.78, 1.98, ease) * SCORP_SCALE,
        pos.z + tailFwdZ * THREE.MathUtils.lerp(-0.15, 1.85, ease) * SCORP_SCALE * tailReach
      );
      desiredTelsonAngle = THREE.MathUtils.lerp(-0.18, 0.14, ease);
      tailLerpSpeed = 8.5;
    } else if (winchState === "attached" && quarry) {
      const toCar = quarry.pos.clone().sub(pos).setY(0);
      const len = toCar.length() || 1;
      toCar.divideScalar(len);
      const pullNod = isTautPull ? -0.16 * SCORP_SCALE + Math.sin(simTime * 5.2) * 0.04 * SCORP_SCALE : 0;
      _tailGoal.set(
        pos.x + toCar.x * 1.62 * SCORP_SCALE * tailReach,
        pos.y + 2.06 * SCORP_SCALE + pullNod,
        pos.z + toCar.z * 1.62 * SCORP_SCALE * tailReach
      );
      desiredTelsonAngle = 0.22;
      tailLerpSpeed = 5.8;
    } else {
      const sway = Math.sin(simTime * 1.8) * 0.20 * SCORP_SCALE;
      const bob = Math.cos(simTime * 3.1) * 0.065 * SCORP_SCALE;
      _tailGoal.set(
        pos.x + tailFwdX * 1.38 * SCORP_SCALE * tailReach + _right.x * sway,
        pos.y + (2.22 + bob) * SCORP_SCALE,
        pos.z + tailFwdZ * 1.38 * SCORP_SCALE * tailReach + _right.z * sway
      );
      desiredTelsonAngle = 0.38;
      tailLerpSpeed = 4.8;
    }

    telsonAngleSmooth += (desiredTelsonAngle - telsonAngleSmooth) * Math.min(1, dt * 5.5);

    if (!tailAimInit) {
      tailAimSmooth.copy(_tailGoal);
      tailAimInit = true;
    } else {
      tailAimSmooth.lerp(_tailGoal, Math.min(1, dt * tailLerpSpeed));
    }

    rig.root.updateMatrixWorld(true);
    // Warm-start IK from previous smooth pose (80% prev + 20% rest) to prevent solver branch jumps
    const warmPref = tailRotSmooth.map((r, i) => r * 0.80 + TAIL_REST[i] * 0.20);
    const tailFrame = solveTailWorld(rig, tailAimSmooth, telsonAngleSmooth, warmPref);

    if (!tailSmoothedInit) {
      for (let i = 0; i < 6; i++) tailRotSmooth[i] = tailFrame.rotations[i];
      tailBaseYawSmooth = tailFrame.yaw;
      tailSmoothedInit = true;
    } else {
      const maxJointStep = (winchState === "firing" ? 5.2 : 3.2) * dt;
      const alpha = Math.min(1, dt * (winchState === "firing" ? 10.5 : 7.0));
      for (let i = 0; i < 6; i++) {
        const delta = clampRange((tailFrame.rotations[i] - tailRotSmooth[i]) * alpha, -maxJointStep, maxJointStep);
        tailRotSmooth[i] += delta;
      }
      const yawDelta = clampRange((tailFrame.yaw - tailBaseYawSmooth) * alpha, -maxJointStep, maxJointStep);
      tailBaseYawSmooth += yawDelta;
    }

    applyTailFrame(rig, { rotations: tailRotSmooth, yaw: tailBaseYawSmooth });
    if (rig.winchDrum) rig.winchDrum.rotation.x = drumAngle;
    rig.root.updateMatrixWorld(true);
    rig.stingTip.getWorldPosition(_fairleadWorld);

    // 9. Render Single Tail-Winch Cable + Pull Vehicles Back When Attached or Close!
    let pulseIdx = 0;
    const showCable = (winchState === "firing" || winchState === "attached") && quarry && quarry.phase === "racing";

    if (showCable) {
      _carAttach.copy(quarry.pos).add(new THREE.Vector3(0, 1.15, 0));
      const cableEnd = _fairleadWorld.clone().lerp(_carAttach, winchState === "firing" ? dartProgress : 1.0);

      hookGrp.visible = true;
      hookGrp.position.copy(cableEnd);
      hookGrp.lookAt(_carAttach.clone().add(quarry.forward));

      const distNow = _fairleadWorld.distanceTo(_carAttach);
      const slack = winchState === "attached" ? Math.max(0, cableLen - distNow) : 0;
      const sagAmt = winchState === "firing"
        ? 2.4 * (1.0 - dartProgress)
        : Math.min(3.0, slack * 0.30 + 0.14);

      _prevCable.copy(_fairleadWorld);
      for (let si = 1; si <= CABLE_SEGS; si++) {
        const u = si / CABLE_SEGS;
        _cur.lerpVectors(_fairleadWorld, cableEnd, u);
        const arch = Math.sin(u * Math.PI);
        _cur.y -= arch * sagAmt;
        if (winchState === "attached" && distNow >= cableLen * 0.92) {
          const vib = Math.sin(simTime * 56 + u * 12) * 0.09 * arch;
          _cur.x += _right.x * vib;
          _cur.z += _right.z * vib;
        }
        setChainSegmentMatrix(cableInst, si - 1, _prevCable, _cur, 1.0, 1.08);
        _prevCable.copy(_cur);
      }

      if (winchState === "attached") {
        // Strong progressive slow -> stop, AND physical backward/sideways pull toward receding winch!
        const prog = clampRange(attachTime / 1.5, 0, 1);
        const slowFactor = winchSurgeTimer > 0
          ? 0.0
          : (prog > 0.65 ? 0.0 : THREE.MathUtils.lerp(0.38, 0.04, prog));

        convoy.applySlow(quarry, slowFactor, 1.1, 5.5 * dt, null, "TAIL WINCH");

        // Pull vehicle backwards/sideways along the cable whenever taut OR close by!
        const stretch = Math.max(0, distNow - cableLen);
        if (distNow >= cableLen * 0.88 || bestD < 24.0) {
          // Pull target is behind the scorpion in the direction it is walking backwards/sideways!
          const pullTarget = _fairleadWorld.clone().addScaledVector(moveVel, 0.35);
          const pullStrength = (winchSurgeTimer > 0 ? 72.0 : 48.0) + stretch * 5.2;
          convoy.applyTetherPull(quarry, pullTarget, pullStrength, dt);

          for (let k = 0; k < 5; k++) {
            const u = ((1.0 - (simTime * 2.4 + k * 0.20) % 1) + 1) % 1;
            _cur.lerpVectors(_fairleadWorld, _carAttach, u);
            dummy.position.copy(_cur);
            dummy.lookAt(_fairleadWorld);
            dummy.scale.setScalar(1.0);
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
      winchState === "windup" ? 4.4 :
      (winchState === "attached" && isTautPull) ? 5.2 : 2.6;
    scorpLight.intensity = (winchState === "attached" && isTautPull) ? 6.5 : 4.2;

    // 10. Update Dust Puffs
    for (let i = 0; i < DUST_MAX; i++) {
      const p = dustParticles[i];
      if (p.life > 0) {
        p.life -= dt;
        p.pos.addScaledVector(p.vel, dt);
        p.vel.multiplyScalar(Math.exp(-dt * 4.0));
        const u = Math.max(0, p.life / p.maxLife);
        dummy.position.copy(p.pos);
        dummy.rotation.set(u * 2, u * 3, 0);
        dummy.scale.setScalar(Math.max(0.01, p.scale * (0.7 + (1 - u) * 1.4) * Math.min(1, u * 3)));
      } else {
        dummy.position.set(0, -300, 0);
        dummy.scale.setScalar(0.001);
      }
      dummy.updateMatrix();
      dustInst.setMatrixAt(i, dummy.matrix);
    }
    dustInst.instanceMatrix.needsUpdate = true;

    sky.material.uniforms.uTime.value = simTime;
    const stats = convoy.getStats();
    const quarryPct = quarry ? Math.round((quarry.currentSpeed / quarry.baseSpeed) * 100) : 100;

    let statusText = `${locomotionLabel} Car #${quarry ? quarry.id + 1 : 1}`;
    if (winchState === "windup") statusText = `Coiling Tail Winch -> Car #${quarry?.id + 1 ?? 1}`;
    else if (winchState === "firing") statusText = `Launching Winch Hook -> Car #${quarry?.id + 1 ?? 1}`;
    else if (winchState === "attached" && quarry) statusText = `${locomotionLabel} Car #${quarry.id + 1} (${quarryPct}%)!`;

    return {
      status: statusText,
      metrics: [
        ["Locked Target", quarry ? `Car #${quarry.id + 1} (${quarryPct}%)` : "None"],
        ["Tail Winch", winchState === "attached" ? `Hauling ${cableLen.toFixed(1)}m` : winchState.toUpperCase()],
        ["Slowed/Stopped", `${stats.slowedNow} (${stats.totalSlowHits} hits)`],
        ["Stopped Dead", `${stats.stoppedNow} Immobilized`],
        ["Cars Wrecked", `${stats.totalWrecks}`]
      ],
      carSummaries: convoy.getCarSummaries(),
      focus: pos.clone().add(new THREE.Vector3(0, 3.2, 0)),
      leadCar: convoy.cars[0],
      anchor: pos.clone().add(new THREE.Vector3(-_fwd.z * 28, 14, _fwd.x * 28)),
      debugGait: gait,
      debugWinch: { state: winchState, focusedCarId: quarry ? quarry.id : -1, cableLen },
      debugMotion: { fwdVel: fwdVelLocal, rightVel: rightVelLocal, tailRot: [...tailRotSmooth] }
    };
  }

  return {
    meta: {
      id: "scorpion",
      name: "6 · Mecha Emperor Scorpion",
      subtitle: "Omni-Directional Tetrapod Gait · Smooth Tail-Tip Winch · Back/Side Pull-Back",
      environmentName: "Industrial Basalt Proving Ground",
      howItWorks: "Pincers removed — focuses on 1 vehicle at a time, walks forwards/backwards/sideways with zero foot sliding, and fires a smooth IK tail-tip cable winch to slow, stop, and haul vehicles (including player Car #1) backwards and off-course.",
      actionLabel: "Launch / Surge Tail Winch (Space)",
      controls: [
        { key: "speed", label: "Walk Speed", min: 0.3, max: 2.0, step: 0.05, default: 1.0, unit: "x" },
        { key: "winchReach", label: "Winch Cable Range", min: 0.6, max: 1.5, step: 0.05, default: 1.0, unit: "x" },
        { key: "tailReach", label: "Tail IK Reach", min: 0.7, max: 1.3, step: 0.05, default: 1.0, unit: "x" }
      ],
      defaultCamera: { offset: new THREE.Vector3(24, 12, 24), lookOffset: new THREE.Vector3(0, 3, 0) }
    },
    scene,
    heightAt,
    update,
    onTriggerAction: () => {
      if (winchState === "ready") {
        winchState = "windup";
        winchDuration = 0.28;
        winchTimer = winchDuration;
        winchCooldown = 0.12;
      } else if (winchState === "attached") {
        winchSurgeTimer = 1.25;
      }
    },
    getSamplePoints: () => [pos, ...rig.tail.map(t => t.getWorldPosition(new THREE.Vector3()))],
    dispose: () => {
      terrain.geometry.dispose();
      terrain.material.dispose();
    }
  };
}

function clampRange(v, min, max) {
  return Math.max(min, Math.min(max, v));
}
