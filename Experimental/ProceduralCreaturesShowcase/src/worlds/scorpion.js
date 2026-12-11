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
  // MECHANICAL EMPEROR SCORPION (GRIPPER PINCERS + TAIL-TIP CABLE WINCH + 1-TARGET LOCK)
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

  // Single Heavy Tail-Winch Cable (16-segment catenary/taut steel line) + Grapple Anchor Hook + Tension Sparks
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

  // Footstep & Impact Dust Puffs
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

  // Shockwave Rings for close-range Gripper Clamp Slams
  const SHOCK_MAX = 4;
  const shockRings = [];
  for (let i = 0; i < SHOCK_MAX; i++) {
    const mat = new THREE.MeshBasicMaterial({ color: 0xff8a2b, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.75, 1.0, 32), mat);
    ring.rotation.x = -Math.PI * 0.5;
    ring.visible = false;
    scene.add(ring);
    shockRings.push({ mesh: ring, mat, life: 0, maxLife: 0.55, maxRadius: 16 });
  }
  let shockCursor = 0;
  function spawnShockwave(x, y, z, maxRadius = 14, color = 0xff8a2b) {
    const s = shockRings[shockCursor];
    shockCursor = (shockCursor + 1) % SHOCK_MAX;
    s.mesh.position.set(x, y + 0.3, z);
    s.mesh.scale.setScalar(1.0);
    s.mat.color.setHex(color);
    s.mat.opacity = 0.9;
    s.life = s.maxLife;
    s.maxRadius = maxRadius;
    s.mesh.visible = true;
  }

  // Initial pose & world-space tetrapod gait engine
  let simTime = 0;
  const pos = new THREE.Vector3(0, heightAt(0, 0), 0);
  let yaw = 0.0;
  let curSpeed = 0;
  let yawRate = 0;
  let bodyHeightSmooth = pos.y;
  let bodyPitchSmooth = 0;
  let bodyRollSmooth = 0;
  let stepImpulse = 0;

  const gait = createTetrapodGait(rig, SCORP_SCALE, heightAt, pos, yaw);

  // Per-pedipalp gripper claw state (arms are pure mechanical pincers!)
  const claws = [
    { contactSmooth: new THREE.Vector3(0, 3, 10), yawSmooth: 0, pitchSmooth: 0, jawSmooth: -0.24, initialized: false },
    { contactSmooth: new THREE.Vector3(0, 3, 10), yawSmooth: 0, pitchSmooth: 0, jawSmooth: -0.24, initialized: false }
  ];

  // Single-Target Focus + Tail-Tip Cable Winch State
  let focusedCar = null;
  let focusCooldown = 0;
  let clampedCar = null;
  let clampTimer = 0;
  let clampDuration = 1.75;
  let clampCooldown = 0;
  let slamRecoverTimer = 0;
  const _clawTipL = new THREE.Vector3();
  const _clawTipR = new THREE.Vector3();

  // Tail Winch State Machine: "ready" | "windup" | "firing" | "attached" | "retracting"
  let winchState = "ready";
  let winchTimer = 0;
  let winchCooldown = 0.9;
  let dartProgress = 0;
  let cableLen = 36;
  let attachTime = 0;
  let drumAngle = 0;
  let winchSurgeTimer = 0;
  let tailAimSmooth = new THREE.Vector3(0, 8, 5);
  let tailAimInit = false;
  let tailYawSmoothed = 0;

  const dummy = new THREE.Object3D();
  const _fwd = new THREE.Vector3();
  const _right = new THREE.Vector3();
  const _bodyVel = new THREE.Vector3();
  const _cur = new THREE.Vector3();
  const _prevCable = new THREE.Vector3();
  const _fairleadWorld = new THREE.Vector3();
  const _desiredContact = new THREE.Vector3();
  const _carAttach = new THREE.Vector3();
  const _tailGoal = new THREE.Vector3();

  function pickSingleQuarry(driveInput) {
    // Keep existing focused car while it's still racing/grabbed & within breakaway range
    if (focusedCar && (focusedCar.phase === "racing" || focusedCar.phase === "grabbed")) {
      if (pos.distanceTo(focusedCar.pos) < 88 || winchState === "attached" || clampedCar === focusedCar) {
        return focusedCar;
      }
    }
    // Otherwise lock onto ONE closest active vehicle (prioritizing player Car #1 slightly when driven)
    let best = null;
    let bestScore = Infinity;
    for (const c of convoy.cars) {
      if (c.phase !== "racing") continue;
      let score = pos.distanceTo(c.pos);
      if (c.id === 0 && driveInput && (driveInput.throttle !== 0 || driveInput.steer !== 0)) {
        score *= 0.72;
      }
      if (score < bestScore) {
        bestScore = score;
        best = c;
      }
    }
    return best || convoy.cars[0];
  }

  function releaseWinch(cooldown = 1.2) {
    winchState = "retracting";
    winchTimer = 0.25;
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

    if (clampCooldown > 0) clampCooldown = Math.max(0, clampCooldown - dt);
    if (slamRecoverTimer > 0) slamRecoverTimer = Math.max(0, slamRecoverTimer - dt);
    if (focusCooldown > 0) focusCooldown = Math.max(0, focusCooldown - dt);
    if (winchSurgeTimer > 0) winchSurgeTimer = Math.max(0, winchSurgeTimer - dt);

    // 1. Focus on ONE vehicle at a time
    focusedCar = pickSingleQuarry(driveInput);
    const quarry = focusedCar;
    const bestD = quarry ? pos.distanceTo(quarry.pos) : 999;

    // Ground lock ring under the single focused quarry
    if (quarry && quarry.phase !== "wrecked") {
      targetLockRing.visible = true;
      targetLockRing.position.set(quarry.pos.x, heightAt(quarry.pos.x, quarry.pos.z) + 0.24, quarry.pos.z);
      targetLockRing.scale.setScalar(1.0 + 0.08 * Math.sin(simTime * 8));
      lockRingMat.color.setHex(winchState === "attached" ? 0xff4e22 : clampedCar === quarry ? 0xffaa33 : 0xff8c2a);
    } else {
      targetLockRing.visible = false;
    }

    // 2. Locomotion Steering — Scorpion CAN walk, circle, close in, or drag while attached to winch!
    let goalX, goalZ;
    const attachedActive = (winchState === "attached" && quarry && quarry.phase === "racing");

    if (targetOverride) {
      goalX = targetOverride.x;
      goalZ = targetOverride.z;
    } else if (clampedCar) {
      goalX = clampedCar.pos.x;
      goalZ = clampedCar.pos.z;
    } else if (attachedActive) {
      // While player/car is attached to the tail winch:
      // Alternate between closing in to grip with claws and circling/towing sideways!
      if (cableLen < 22.0 || attachTime > 2.2) {
        goalX = quarry.pos.x;
        goalZ = quarry.pos.z;
      } else {
        // Walk across/away from the car's line to actively tow/pull it with the tail winch!
        const towSide = (Math.floor(simTime * 0.45) % 2 === 0) ? 1 : -1;
        const perpX = -quarry.forward.z * towSide;
        const perpZ = quarry.forward.x * towSide;
        goalX = quarry.pos.x - quarry.forward.x * 16 + perpX * 16;
        goalZ = quarry.pos.z - quarry.forward.z * 16 + perpZ * 16;
      }
    } else if (quarry && quarry.phase === "racing") {
      const leadT = clampRange(bestD / 44, 0.05, 0.50);
      goalX = quarry.pos.x + quarry.vel.x * leadT;
      goalZ = quarry.pos.z + quarry.vel.z * leadT;
    } else {
      goalX = Math.cos(simTime * 0.4) * 35;
      goalZ = Math.sin(simTime * 0.4) * 35;
    }

    const distToGoal = Math.hypot(goalX - pos.x, goalZ - pos.z);
    const desiredYaw = Math.atan2(goalX - pos.x, goalZ - pos.z);
    let dyaw = desiredYaw - yaw;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;

    const maxTurnRate = (clampedCar ? 0.9 : 2.1) * (0.7 + 0.3 * speedMult);
    const targetYawRate = THREE.MathUtils.clamp(dyaw * 3.2, -maxTurnRate, maxTurnRate);
    yawRate += (targetYawRate - yawRate) * Math.min(1, dt * 8.0);
    yaw += yawRate * dt;

    _fwd.set(Math.sin(yaw), 0, Math.cos(yaw)).normalize();
    _right.set(_fwd.z, 0, -_fwd.x);

    // Dynamic walk speed: moves smoothly both freely AND while winching/towing an attached vehicle
    let desiredSpeed = 19.5 * speedMult;
    const isTautPull = attachedActive && bestD > cableLen * 0.96;
    if (clampedCar) {
      desiredSpeed = 1.0;
    } else if (winchState === "windup") {
      desiredSpeed = 7.5 * speedMult;
    } else if (attachedActive) {
      // Can winch-in stationary/slowly OR actively walk/drag while player is attached!
      if (targetOverride) {
        desiredSpeed = distToGoal > 3.0 ? 15.0 * speedMult : 1.5;
      } else if (winchSurgeTimer > 0) {
        desiredSpeed = 3.0 * speedMult; // Dig in hard on surge!
      } else {
        // Rhythmic alternation: walk & tow for 1.8s, brace & reel hard for 1.2s
        const cycle = (attachTime % 3.0);
        desiredSpeed = (cycle < 1.8) ? (13.5 * speedMult) : (4.2 * speedMult);
      }
    } else if (targetOverride && distToGoal < 6.0) {
      desiredSpeed = distToGoal * 1.8;
    }

    desiredSpeed *= Math.max(0.48, 1.0 - Math.abs(dyaw) * 0.25);
    curSpeed += (desiredSpeed - curSpeed) * Math.min(1, dt * 5.2);

    _bodyVel.copy(_fwd).multiplyScalar(curSpeed);
    pos.x += _bodyVel.x * dt;
    pos.z += _bodyVel.z * dt;
    const rLimit = 78;
    const rNow = Math.hypot(pos.x, pos.z);
    if (rNow > rLimit) {
      pos.x *= rLimit / rNow;
      pos.z *= rLimit / rNow;
    }

    const braceMode = isTautPull || clampedCar !== null || winchState === "windup";

    // 3. World-space Tetrapod Gait (feet plant onto terrain with zero sliding!)
    const gaitOut = gait.update(dt, pos, yaw, _bodyVel, yawRate, { braceMode });
    for (const td of gaitOut.touchdowns) {
      spawnDust(td.x, td.y, td.z, 0.85, 0.85);
      stepImpulse = Math.max(stepImpulse, 0.024 * SCORP_SCALE);
    }
    stepImpulse *= Math.exp(-dt * 14.0);

    // 4. Terrain-fitted Chassis Suspension, Pitch, Roll & Brace Pose
    const braceCrouch = braceMode ? -0.075 * SCORP_SCALE : 0;
    const breath = Math.sin(simTime * 2.6) * 0.014 * SCORP_SCALE;
    const targetBodyY = gaitOut.avgFootY + braceCrouch + breath - stepImpulse;
    bodyHeightSmooth += (targetBodyY - bodyHeightSmooth) * Math.min(1, dt * 11.0);
    pos.y = bodyHeightSmooth;

    const bracePitch = isTautPull ? -0.07 : (clampedCar ? 0.08 : 0);
    const targetPitch = gaitOut.terrainPitch + bracePitch;
    const targetRoll = gaitOut.terrainRoll - yawRate * 0.045;
    bodyPitchSmooth += (targetPitch - bodyPitchSmooth) * Math.min(1, dt * 8.5);
    bodyRollSmooth += (targetRoll - bodyRollSmooth) * Math.min(1, dt * 8.5);

    rig.root.position.set(pos.x, pos.y, pos.z);
    rig.root.rotation.set(0, yaw, 0);
    rig.body.position.set(0, 0, 0);
    rig.body.rotation.set(bodyPitchSmooth, 0, bodyRollSmooth, "YXZ");

    // 5. Mesosoma (7 Abdomen Segments) + Chelicerae Articulation
    const segCount = rig.mesosoma.segments.length;
    const spineYawGain = -yawRate * 0.068;
    const spinePitchGain = winchState === "windup" ? 0.04 : (isTautPull ? -0.025 : Math.sin(simTime * 2.6) * 0.008);
    for (let si = 0; si < segCount; si++) {
      const seg = rig.mesosoma.segments[si];
      seg.node.rotation.y = spineYawGain * (0.6 + si * 0.12);
      seg.node.rotation.x = spinePitchGain;
    }

    const mouthFreq = (attachedActive || clampedCar) ? 13.0 : 4.0;
    if (cheliceraL) {
      cheliceraL.rotation.y = -0.08 + Math.sin(simTime * mouthFreq) * 0.12;
      cheliceraL.rotation.x = Math.cos(simTime * mouthFreq * 0.7) * 0.06;
    }
    if (cheliceraR) {
      cheliceraR.rotation.y = 0.08 - Math.sin(simTime * mouthFreq + 1.1) * 0.12;
      cheliceraR.rotation.x = Math.cos(simTime * mouthFreq * 0.7 + 0.8) * 0.06;
    }

    gait.applyLegsToRig();

    // 6. Realistic Mechanical Gripper Grab, Hoist, Crush & Slam State Machine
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

        // Hoist vehicle up off the desert floor & pull inward toward chelicerae, then slam down!
        const liftY = Math.sin(hoistPhase * Math.PI * 0.5) * 1.15 * (1.0 - slamPhase * 0.95);
        const reachDist = THREE.MathUtils.lerp(3.05, 2.52, hoistPhase) + slamPhase * 0.65;
        const pinPos = pos.clone().addScaledVector(_fwd, reachDist * SCORP_SCALE);
        const groundY = heightAt(pinPos.x, pinPos.z) + 0.22;
        pinPos.y = groundY + liftY;

        clampedCar.pos.lerp(pinPos, Math.min(1, dt * 14));
        // Orient vehicle cleanly broadside between the two pincer jaws with shake while hoisted
        const shake = playerStruggling ? Math.sin(simTime * 38) * 0.14 : Math.sin(simTime * 16) * 0.05;
        const targetForward = _right.clone().addScaledVector(_fwd, shake).normalize();
        clampedCar.forward.lerp(targetForward, Math.min(1, dt * 7)).normalize();

        if (clampTimer <= 0) {
          const released = clampedCar;
          clampedCar = null;
          clampCooldown = 3.6;
          slamRecoverTimer = 0.34;
          if (released.hp <= 42) {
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
          winchCooldown = 1.1;
        }
      }
    } else if (clampCooldown <= 0 && quarry && quarry.phase === "racing") {
      rig.root.updateMatrixWorld(true);
      rig.pedipalps[0].muzzle.getWorldPosition(_clawTipL);
      rig.pedipalps[1].muzzle.getWorldPosition(_clawTipR);
      const dL = _clawTipL.distanceTo(quarry.pos);
      const dR = _clawTipR.distanceTo(quarry.pos);
      const toCar = quarry.pos.clone().sub(pos);
      const dist = toCar.length();
      const fwdDot = toCar.dot(_fwd) / Math.max(0.01, dist);
      // Only grab once at least one reaching pincer physically contacts the vehicle hull!
      if ((Math.min(dL, dR) < 5.6 && dist < 17.5 && fwdDot > 0.25) || (dist < 11.8 && fwdDot > 0.40)) {
        clampedCar = quarry;
        clampedCar.phase = "grabbed";
        clampDuration = 1.75;
        clampTimer = clampDuration;
        spawnDust(quarry.pos.x, quarry.pos.y + 0.6, quarry.pos.z, 1.1, 1.2);
        if (winchState === "attached" || winchState === "firing") {
          releaseWinch(1.6);
        }
      }
    }

    // 7. Articulated Crab/Scorpion Pincer Grippers (Pronation Roll + Hull-Hugging Flank Grab)
    for (let pi = 0; pi < rig.pedipalps.length; pi++) {
      const p = rig.pedipalps[pi];
      const cs = claws[pi];
      let desiredYaw, desiredPitch, desiredRoll, desiredJaw;
      const rollSmooth = cs.rollSmooth ?? (p.side * 0.55);

      if (clampedCar) {
        // Left claw grips the Left end/flank of the hoisted car; Right claw grips the Right end/flank (no arm crossing!)
        const elapsed = clampDuration - clampTimer;
        const slamPhase = clampRange((0.28 - clampTimer) / 0.28, 0, 1);

        _desiredContact.copy(clampedCar.pos)
          .addScaledVector(_right, p.side * 1.48)
          .addScaledVector(_fwd, -0.55)
          .add(new THREE.Vector3(0, 1.05 - slamPhase * 0.48, 0));
        // Point claws cleanly inward from each side onto the car's hood & rear fenders
        const toHull = clampedCar.pos.clone().add(new THREE.Vector3(0, 1.05 - slamPhase * 0.48, 0)).sub(_desiredContact);
        desiredYaw = Math.atan2(toHull.x, toHull.z);
        desiredPitch = 0.08 + slamPhase * 0.42;
        desiredRoll = p.side * 0.88; // Tilted vertically so upper/lower crusher teeth bite top & bottom!
        // Open gap ~1.35m (-0.25 rad) so jaws grip the hull cleanly without clipping through!
        desiredJaw = elapsed < 0.16 ? -0.58 : -0.25 + 0.03 * Math.sin(simTime * 28 + pi);
      } else if (slamRecoverTimer > 0) {
        // Follow-through slam pose right after releasing/throwing the car
        _desiredContact.copy(pos)
          .addScaledVector(_fwd, 2.75 * SCORP_SCALE)
          .addScaledVector(_right, p.side * 1.15 * SCORP_SCALE)
          .add(new THREE.Vector3(0, 0.45 * SCORP_SCALE, 0));
        desiredYaw = yaw - p.side * 0.18;
        desiredPitch = 0.35;
        desiredRoll = p.side * 0.60;
        desiredJaw = -0.52;
      } else if (quarry && quarry.phase === "racing" && bestD < 25.0) {
        // Reaching lunge: Left claw reaches left side of car, Right claw reaches right side, jaws flared wide!
        const flankTarget = quarry.pos.clone()
          .addScaledVector(_right, p.side * 1.55)
          .add(new THREE.Vector3(0, 1.12, 0));

        // Clamp reach within physical arm radius (~2.95 * SCORP_SCALE from shoulder)
        const shoulder = pos.clone()
          .addScaledVector(_fwd, 1.15 * SCORP_SCALE)
          .addScaledVector(_right, p.side * 0.47 * SCORP_SCALE)
          .add(new THREE.Vector3(0, 0.77 * SCORP_SCALE, 0));
        const reachVec = flankTarget.clone().sub(shoulder);
        const maxArm = 2.95 * SCORP_SCALE;
        if (reachVec.length() > maxArm) reachVec.setLength(maxArm);
        _desiredContact.copy(shoulder).add(reachVec);

        const toTarget = flankTarget.clone().sub(shoulder);
        desiredYaw = Math.atan2(toTarget.x, toTarget.z);
        desiredPitch = clampRange(-toTarget.y / Math.max(1, reachVec.length()), -0.35, 0.35);
        desiredRoll = p.side * 0.82;
        desiredJaw = -0.76 + 0.10 * Math.sin(simTime * 11 + pi);
      } else {
        // Organic pronated scorpion/crab threat posture (tilted armor outward, rhythmic jaw clack)
        const sway = Math.sin(simTime * 2.3 + pi * 1.2);
        const bob = Math.cos(simTime * 2.3 + pi * 1.2);
        _desiredContact.copy(pos)
          .addScaledVector(_fwd, (2.48 + 0.14 * sway) * SCORP_SCALE)
          .addScaledVector(_right, p.side * (1.28 + 0.08 * bob) * SCORP_SCALE)
          .add(new THREE.Vector3(0, (0.84 + 0.06 * sway) * SCORP_SCALE, 0));
        desiredYaw = yaw - p.side * 0.26 + 0.08 * sway;
        desiredPitch = -0.06 + 0.05 * bob;
        desiredRoll = p.side * (0.56 + 0.08 * sway);
        desiredJaw = -0.22 - 0.14 * Math.abs(Math.sin(simTime * 1.8 + pi * 0.9));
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
      });
    }

    // 8. Tail-Tip Cable Winch State Machine (Replaces Stinger — Locks & Reels 1 Focused Vehicle!)
    winchCooldown = Math.max(0, winchCooldown - dt);
    winchTimer = Math.max(0, winchTimer - dt);
    const maxWinchDist = 56.0 * winchReach;

    if (winchState === "ready") {
      if (!clampedCar && winchCooldown <= 0 && quarry && quarry.phase === "racing" && bestD < maxWinchDist && bestD > 13.5) {
        winchState = "windup";
        winchTimer = 0.24;
      }
    } else if (winchState === "windup" && winchTimer <= 0) {
      if (!quarry || quarry.phase !== "racing") {
        winchState = "ready";
      } else {
        winchState = "firing";
        dartProgress = 0.02;
      }
    } else if (winchState === "firing") {
      if (!quarry || quarry.phase !== "racing" || bestD > maxWinchDist * 1.25) {
        releaseWinch(0.8);
      } else {
        dartProgress = Math.min(1.0, dartProgress + dt * 4.4);
        drumAngle -= dt * 26.0; // Fast cable payout spin!
        if (dartProgress >= 1.0) {
          winchState = "attached";
          attachTime = 0;
          cableLen = clampRange(bestD * 0.96, 12.0, maxWinchDist);
          spawnDust(quarry.pos.x, quarry.pos.y + 0.5, quarry.pos.z, 1.1, 1.3);
        }
      }
    } else if (winchState === "attached") {
      if (!quarry || quarry.phase !== "racing" || bestD > maxWinchDist * 1.45 || attachTime > 6.5) {
        releaseWinch(1.1);
      } else {
        attachTime += dt;
        // Reel cable shorter continuously (faster on Space surge!), dragging car in!
        const reelRate = winchSurgeTimer > 0 ? 15.0 : 8.2;
        cableLen = Math.max(10.5, cableLen - reelRate * dt);
        drumAngle += dt * (winchSurgeTimer > 0 ? 18.0 : 9.5); // Visible spool reel-in rotation!
      }
    } else if (winchState === "retracting") {
      drumAngle += dt * 16.0;
      if (winchTimer <= 0) winchState = "ready";
    }

    // 9. Tail IK Aiming (Tracks single focused quarry & bends under taut winch load!)
    const quarryDir = quarry ? quarry.pos.clone().sub(pos) : _fwd.clone();
    const qYaw = Math.atan2(quarryDir.x, quarryDir.z);
    let relTailYaw = qYaw - yaw;
    while (relTailYaw > Math.PI) relTailYaw -= Math.PI * 2;
    while (relTailYaw < -Math.PI) relTailYaw += Math.PI * 2;
    const desiredTailYaw = clampRange(relTailYaw, -0.72, 0.72);
    tailYawSmoothed += (desiredTailYaw - tailYawSmoothed) * Math.min(1, dt * 6.5);
    const tailFwdX = Math.sin(yaw + tailYawSmoothed);
    const tailFwdZ = Math.cos(yaw + tailYawSmoothed);

    let telsonAngle = 0.36;
    let tailLerpSpeed = 9.0;

    if (winchState === "windup") {
      _tailGoal.set(
        pos.x - tailFwdX * 0.30 * SCORP_SCALE,
        pos.y + 2.85 * SCORP_SCALE,
        pos.z - tailFwdZ * 0.30 * SCORP_SCALE
      );
      telsonAngle = -0.30;
      tailLerpSpeed = 14.0;
    } else if (winchState === "firing") {
      _tailGoal.set(
        pos.x + tailFwdX * 1.92 * SCORP_SCALE * tailReach,
        pos.y + 1.95 * SCORP_SCALE,
        pos.z + tailFwdZ * 1.92 * SCORP_SCALE * tailReach
      );
      telsonAngle = 0.08;
      tailLerpSpeed = 22.0;
    } else if (winchState === "attached" && quarry) {
      // Fairlead leans toward the taut winch cable direction!
      const toCar = quarry.pos.clone().sub(pos).setY(0);
      const len = toCar.length() || 1;
      toCar.divideScalar(len);
      const pullDip = isTautPull ? -0.22 * SCORP_SCALE : 0;
      _tailGoal.set(
        pos.x + toCar.x * 1.68 * SCORP_SCALE * tailReach,
        pos.y + 2.02 * SCORP_SCALE + pullDip,
        pos.z + toCar.z * 1.68 * SCORP_SCALE * tailReach
      );
      telsonAngle = 0.20;
      tailLerpSpeed = 11.0;
    } else {
      const sway = Math.sin(simTime * 2.1) * 0.22 * SCORP_SCALE;
      const bob = Math.cos(simTime * 3.8) * 0.08 * SCORP_SCALE;
      _tailGoal.set(
        pos.x + tailFwdX * 1.38 * SCORP_SCALE * tailReach + _right.x * sway,
        pos.y + (2.22 + bob) * SCORP_SCALE,
        pos.z + tailFwdZ * 1.38 * SCORP_SCALE * tailReach + _right.z * sway
      );
      telsonAngle = 0.38;
      tailLerpSpeed = 8.5;
    }

    if (!tailAimInit) {
      tailAimSmooth.copy(_tailGoal);
      tailAimInit = true;
    } else {
      tailAimSmooth.lerp(_tailGoal, Math.min(1, dt * tailLerpSpeed));
    }

    rig.root.updateMatrixWorld(true);
    const tailFrame = solveTailWorld(rig, tailAimSmooth, telsonAngle, TAIL_REST);
    applyTailFrame(rig, tailFrame);
    if (rig.winchDrum) rig.winchDrum.rotation.x = drumAngle;
    rig.root.updateMatrixWorld(true);
    rig.stingTip.getWorldPosition(_fairleadWorld);

    // 10. Render Single Tail-Winch Steel Cable + Grapple Hook + Apply Physical Winch Drag/Pull!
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
        ? 2.6 * (1.0 - dartProgress)
        : Math.min(3.5, slack * 0.32 + 0.18);

      _prevCable.copy(_fairleadWorld);
      for (let si = 1; si <= CABLE_SEGS; si++) {
        const u = si / CABLE_SEGS;
        _cur.lerpVectors(_fairleadWorld, cableEnd, u);
        const arch = Math.sin(u * Math.PI);
        _cur.y -= arch * sagAmt;
        if (winchState === "attached" && distNow >= cableLen * 0.96) {
          const vib = Math.sin(simTime * 62 + u * 14) * 0.11 * arch;
          _cur.x += _right.x * vib;
          _cur.z += _right.z * vib;
        }
        setChainSegmentMatrix(cableInst, si - 1, _prevCable, _cur, 1.0, 1.08);
        _prevCable.copy(_cur);
      }

      if (winchState === "attached") {
        // Progressive speed drag + strong physical tether pull toward tail fairlead!
        const prog = clampRange(attachTime / 1.8, 0, 1);
        const slowFactor = winchSurgeTimer > 0
          ? 0.0
          : (prog > 0.72 ? 0.05 : THREE.MathUtils.lerp(0.45, 0.10, prog));

        convoy.applySlow(quarry, slowFactor, 1.1, 6.5 * dt, null, "TAIL WINCH");

        // When cable is taut (dist >= cableLen), haul/tow the vehicle toward the scorpion!
        const stretch = Math.max(0, distNow - cableLen);
        if (distNow >= cableLen * 0.94) {
          const pullStrength = (winchSurgeTimer > 0 ? 48.0 : 28.0) + stretch * 4.5;
          convoy.applyTetherPull(quarry, _fairleadWorld, pullStrength, dt);

          // Tension pulse rings traveling from vehicle back to the spinning tail winch!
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
      winchState === "windup" ? 4.8 :
      (winchState === "attached" && isTautPull) ? 5.6 : 2.6;
    scorpLight.intensity = (winchState === "attached" && isTautPull) ? 7.0 : 4.2;

    // 11. Update Dust Puffs & Shockwave Rings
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

    for (const s of shockRings) {
      if (s.life <= 0) continue;
      s.life -= dt;
      const u = 1 - Math.max(0, s.life / s.maxLife);
      s.mesh.scale.setScalar(1 + u * s.maxRadius);
      s.mat.opacity = Math.max(0, (1 - u) * 0.85);
      if (s.life <= 0) s.mesh.visible = false;
    }

    sky.material.uniforms.uTime.value = simTime;
    const stats = convoy.getStats();
    const quarryPct = quarry ? (quarry.phase === "grabbed" ? 0 : Math.round((quarry.currentSpeed / quarry.baseSpeed) * 100)) : 100;

    let statusText = quarry ? `Hunting Car #${quarry.id + 1} (Tetrapod Gait)` : "Patrolling Basin";
    if (clampedCar) {
      statusText = `Gripper Claws Pinning Car #${clampedCar.id + 1} (0%)!`;
    } else if (winchState === "windup") {
      statusText = `Aiming Tail Winch at Car #${quarry?.id + 1 ?? 1}!`;
    } else if (winchState === "firing") {
      statusText = `Firing Tail Winch Hook -> Car #${quarry?.id + 1 ?? 1}!`;
    } else if (winchState === "attached" && quarry) {
      statusText = curSpeed > 7.5
        ? `Towing & Reeling Car #${quarry.id + 1} (${quarryPct}%)!`
        : `Braced — Reeling Car #${quarry.id + 1} In (${quarryPct}%)!`;
    }

    return {
      status: statusText,
      metrics: [
        ["Locked Target", quarry ? `Car #${quarry.id + 1} (${quarryPct}%)` : "None"],
        ["Tail Winch", winchState === "attached" ? `Reeling ${cableLen.toFixed(1)}m` : winchState.toUpperCase()],
        ["Slowed/Stopped", `${stats.slowedNow} (${stats.totalSlowHits} hits)`],
        ["Stopped Dead", `${stats.stoppedNow} Immobilized`],
        ["Cars Wrecked", `${stats.totalWrecks}`]
      ],
      carSummaries: convoy.getCarSummaries(),
      focus: pos.clone().add(new THREE.Vector3(0, 3.2, 0)),
      leadCar: convoy.cars[0],
      anchor: pos.clone().add(new THREE.Vector3(-_fwd.z * 28, 14, _fwd.x * 28)),
      debugGait: gait,
      debugWinch: { state: winchState, focusedCarId: quarry ? quarry.id : -1, cableLen }
    };
  }

  return {
    meta: {
      id: "scorpion",
      name: "6 · Mecha Emperor Scorpion",
      subtitle: "Sculpted Gripper Pincers · Tail-Tip Cable Winch · 1-Target Lock & Mobile Tow",
      environmentName: "Industrial Basalt Proving Ground",
      howItWorks: "Focuses on 1 vehicle at a time: launches a braided steel cable from the tail-tip winch spool (replacing the stinger), reels or walks/tows while attached (even vs. player Car #1), and clamps reeled-in targets between its serrated pincer grippers.",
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
        winchTimer = 0.16;
        winchCooldown = 0.16;
      } else if (winchState === "attached") {
        winchSurgeTimer = 1.2;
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
