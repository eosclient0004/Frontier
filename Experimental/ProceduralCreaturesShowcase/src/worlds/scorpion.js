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
  // MECHANICAL EMPEROR SCORPION (TERRAIN-PLANTED TETRAPOD GAIT + HARPOONS + EMP TAIL)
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

  // Multi-Segment Steel Harpoon Cables (12 segments x 2 claws) + Embedded Anchor Darts + Tension Sparks
  const CABLE_SEGS = 12;
  const cableInst = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.085, 0.085, 1.0, 6),
    rig.materials.sting,
    CABLE_SEGS * 2
  );
  cableInst.frustumCulled = false;

  const dartGeo = new THREE.ConeGeometry(0.38, 1.35, 6);
  dartGeo.rotateX(Math.PI * 0.5);
  const dartInst = new THREE.InstancedMesh(dartGeo, rig.materials.furnaceGlow, 2);
  dartInst.frustumCulled = false;

  const pulseInst = new THREE.InstancedMesh(
    new THREE.TorusGeometry(0.36, 0.08, 6, 12),
    rig.materials.furnaceGlow,
    8
  );
  pulseInst.frustumCulled = false;
  scene.add(cableInst, dartInst, pulseInst);

  // Footstep & Shockwave Dust Puffs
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

  // EMP / Kinetic Shockwave Rings (for direct tail stinger slams & clamp slams)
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
  function spawnShockwave(x, y, z, maxRadius = 16, color = 0xff8a2b) {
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

  // Magnetic Road-Anchor Snare Mines (deployed by tail mortar in path of speeding cars)
  const ANCHOR_MAX = 8;
  const anchors = [];
  for (let i = 0; i < ANCHOR_MAX; i++) {
    const grp = new THREE.Group();
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.1, 0.55, 8), rig.materials.ridge);
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.75, 0), rig.materials.furnaceGlow);
    core.position.y = 0.65;
    grp.add(disc, core);
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2;
      const prong = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.35, 5), rig.materials.sting);
      prong.position.set(Math.cos(a) * 1.65, 0.45, Math.sin(a) * 1.65);
      prong.rotation.z = -Math.cos(a) * 0.55;
      prong.rotation.x = Math.sin(a) * 0.55;
      grp.add(prong);
    }
    const fieldMat = new THREE.MeshBasicMaterial({ color: 0xff7b22, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
    const fieldRing = new THREE.Mesh(new THREE.RingGeometry(10.5, 11.8, 32), fieldMat);
    fieldRing.rotation.x = -Math.PI * 0.5;
    fieldRing.position.y = 0.18;
    const innerRing = new THREE.Mesh(new THREE.RingGeometry(4.2, 4.9, 24), fieldMat);
    innerRing.rotation.x = -Math.PI * 0.5;
    innerRing.position.y = 0.18;
    grp.add(fieldRing, innerRing);
    grp.visible = false;
    scene.add(grp);
    anchors.push({ grp, fieldMat, fieldRing, innerRing, pos: new THREE.Vector3(), vel: new THREE.Vector3(), landed: false, life: 0 });
  }
  let anchorCursor = 0;

  function launchMagAnchor(origin, targetPos) {
    const a = anchors[anchorCursor];
    anchorCursor = (anchorCursor + 1) % ANCHOR_MAX;
    a.pos.copy(origin);
    const toTarget = targetPos.clone().sub(origin);
    const flightT = 0.52;
    a.vel.set(
      toTarget.x / flightT,
      (targetPos.y - origin.y) / flightT + 0.5 * 38 * flightT,
      toTarget.z / flightT
    );
    a.landed = false;
    a.life = 7.2;
    a.grp.position.copy(a.pos);
    a.fieldRing.visible = false;
    a.innerRing.visible = false;
    a.grp.visible = true;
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

  // Per-pedipalp claw & harpoon winch state
  const claws = [
    {
      targetCar: null,
      latchTime: 0,
      dartProgress: 0,
      cooldown: 0,
      contactSmooth: new THREE.Vector3(0, 3, 10),
      yawSmooth: 0,
      pitchSmooth: 0,
      jawSmooth: -0.24,
      initialized: false
    },
    {
      targetCar: null,
      latchTime: 0,
      dartProgress: 0,
      cooldown: 0,
      contactSmooth: new THREE.Vector3(0, 3, 10),
      yawSmooth: 0,
      pitchSmooth: 0,
      jawSmooth: -0.24,
      initialized: false
    }
  ];

  // Physical clamp-and-pin state (scorpion grabs close car to dead stop)
  let clampedCar = null;
  let clampTimer = 0;
  let clampCooldown = 0;

  // Tail strike state machine: "stalk" | "windup" | "strike" | "recover"
  let tailPhase = "stalk";
  let tailPhaseTimer = 0;
  let tailCooldown = 1.1;
  let tailStrikeCar = null;
  let tailStrikePoint = new THREE.Vector3();
  let tailStrikeIsDirect = false;
  let tailAimSmooth = new THREE.Vector3(0, 8, 5);
  let tailAimInit = false;
  let tailYawSmoothed = 0;

  const dummy = new THREE.Object3D();
  const _fwd = new THREE.Vector3();
  const _right = new THREE.Vector3();
  const _bodyVel = new THREE.Vector3();
  const _cur = new THREE.Vector3();
  const _prevCable = new THREE.Vector3();
  const _muzzleWorld = new THREE.Vector3();
  const _stingWorld = new THREE.Vector3();
  const _desiredContact = new THREE.Vector3();
  const _carHit = new THREE.Vector3();
  const _tailGoal = new THREE.Vector3();

  function pickHuntingQuarry() {
    // Prefer moving racing cars near the scorpion, avoiding already wrecked cars
    let best = null;
    let bestScore = Infinity;
    for (const c of convoy.cars) {
      if (c.phase !== "racing") continue;
      const d = pos.distanceTo(c.pos);
      const stoppedPenalty = (c.stunTimer > 0.6 || (c.currentSpeed / c.baseSpeed) < 0.08) ? 26 : 0;
      const score = d + stoppedPenalty;
      if (score < bestScore) {
        bestScore = score;
        best = c;
      }
    }
    return best || convoy.pickClosestCar(pos) || convoy.cars[0];
  }

  function update(dt, params, targetOverride, driveInput = null, cameraPos = null) {
    const speedMult = params.speed ?? 1.0;
    const winchReach = params.winchReach ?? 1.0;
    const tailReach = params.tailReach ?? 1.0;
    simTime += dt;

    convoy.update(dt, driveInput, cameraPos);

    if (clampCooldown > 0) clampCooldown = Math.max(0, clampCooldown - dt);

    // 1. Target selection & predatory locomotion speed modulation
    const quarry = pickHuntingQuarry();
    const bestD = quarry ? pos.distanceTo(quarry.pos) : 999;

    let goalX, goalZ;
    if (targetOverride) {
      goalX = targetOverride.x;
      goalZ = targetOverride.z;
    } else if (clampedCar) {
      goalX = clampedCar.pos.x;
      goalZ = clampedCar.pos.z;
    } else if (quarry) {
      const leadT = clampRange(bestD / 42, 0.05, 0.55);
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

    const maxTurnRate = (clampedCar ? 0.9 : 2.15) * (0.7 + 0.3 * speedMult);
    const targetYawRate = THREE.MathUtils.clamp(dyaw * 3.2, -maxTurnRate, maxTurnRate);
    yawRate += (targetYawRate - yawRate) * Math.min(1, dt * 8.0);
    yaw += yawRate * dt;

    _fwd.set(Math.sin(yaw), 0, Math.cos(yaw)).normalize();
    _right.set(_fwd.z, 0, -_fwd.x);

    const activeWinchCount = claws.filter(c => c.targetCar && c.dartProgress >= 1.0).length;
    const braceMode = activeWinchCount > 0 || clampedCar !== null || tailPhase === "windup";

    let desiredSpeed = 19.5 * speedMult;
    if (clampedCar) {
      desiredSpeed = 1.2;
    } else if (tailPhase === "windup" || tailPhase === "strike") {
      desiredSpeed = 5.5 * speedMult;
    } else if (activeWinchCount >= 2) {
      desiredSpeed = 4.0 * speedMult; // Dig in and haul both cables!
    } else if (activeWinchCount === 1) {
      desiredSpeed = 9.5 * speedMult;
    } else if (targetOverride && distToGoal < 6.0) {
      desiredSpeed = distToGoal * 1.8;
    }

    // Slow slightly during sharp turns so legs step naturally
    desiredSpeed *= Math.max(0.45, 1.0 - Math.abs(dyaw) * 0.28);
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

    // 2. World-space Tetrapod Gait (feet stay planted on ground; touchdowns trigger dust + suspension impulse!)
    const gaitOut = gait.update(dt, pos, yaw, _bodyVel, yawRate, { braceMode });
    for (const td of gaitOut.touchdowns) {
      spawnDust(td.x, td.y, td.z, 0.85, 0.85);
      stepImpulse = Math.max(stepImpulse, 0.025 * SCORP_SCALE);
    }
    stepImpulse *= Math.exp(-dt * 14.0);

    // 3. Terrain-fitted Chassis Suspension, Pitch, Roll & Brace Pose
    const braceCrouch = braceMode ? -0.075 * SCORP_SCALE : 0;
    const windupLift = tailPhase === "windup" ? -0.09 * SCORP_SCALE : (tailPhase === "strike" ? 0.06 * SCORP_SCALE : 0);
    const breath = Math.sin(simTime * 2.6) * 0.014 * SCORP_SCALE;
    const targetBodyY = gaitOut.avgFootY + braceCrouch + windupLift + breath - stepImpulse;
    bodyHeightSmooth += (targetBodyY - bodyHeightSmooth) * Math.min(1, dt * 11.0);
    pos.y = bodyHeightSmooth;

    const bracePitch = activeWinchCount > 0 ? -0.08 : (clampedCar ? 0.07 : 0);
    const windupPitch = tailPhase === "windup" ? -0.11 : (tailPhase === "strike" ? 0.09 : 0);
    const targetPitch = gaitOut.terrainPitch + bracePitch + windupPitch;
    const targetRoll = gaitOut.terrainRoll - yawRate * 0.045;
    bodyPitchSmooth += (targetPitch - bodyPitchSmooth) * Math.min(1, dt * 8.5);
    bodyRollSmooth += (targetRoll - bodyRollSmooth) * Math.min(1, dt * 8.5);

    rig.root.position.set(pos.x, pos.y, pos.z);
    rig.root.rotation.set(0, yaw, 0);
    rig.body.position.set(0, 0, 0);
    rig.body.rotation.set(bodyPitchSmooth, 0, bodyRollSmooth, "YXZ");

    // 4. Mesosoma (7 Abdomen Segments) + Chelicerae Articulation
    const segCount = rig.mesosoma.segments.length;
    const spineYawGain = -yawRate * 0.068;
    const spinePitchGain = tailPhase === "windup" ? 0.045 : (tailPhase === "strike" ? -0.035 : Math.sin(simTime * 2.6) * 0.008);
    for (let si = 0; si < segCount; si++) {
      const seg = rig.mesosoma.segments[si];
      seg.node.rotation.y = spineYawGain * (0.6 + si * 0.12);
      seg.node.rotation.x = spinePitchGain;
    }

    const mouthFreq = (activeWinchCount > 0 || clampedCar) ? 14.0 : 4.2;
    if (cheliceraL) {
      cheliceraL.rotation.y = -0.08 + Math.sin(simTime * mouthFreq) * 0.12;
      cheliceraL.rotation.x = Math.cos(simTime * mouthFreq * 0.7) * 0.06;
    }
    if (cheliceraR) {
      cheliceraR.rotation.y = 0.08 - Math.sin(simTime * mouthFreq + 1.1) * 0.12;
      cheliceraR.rotation.x = Math.cos(simTime * mouthFreq * 0.7 + 0.8) * 0.06;
    }

    // Apply world-planted legs after body & mesosoma transforms are updated!
    gait.applyLegsToRig();

    // 5. Physical Claw Clamp / Pin Mechanic (stops close cars dead in their tracks!)
    if (clampedCar) {
      clampTimer -= dt;
      if (clampedCar.phase !== "grabbed" && clampedCar.phase !== "racing") {
        clampedCar = null;
      } else {
        clampedCar.phase = "grabbed";
        const pinPos = pos.clone()
          .addScaledVector(_fwd, 2.85 * SCORP_SCALE)
          .add(new THREE.Vector3(0, 0, 0));
        pinPos.y = heightAt(pinPos.x, pinPos.z) + 0.25;
        clampedCar.pos.lerp(pinPos, Math.min(1, dt * 12));
        clampedCar.forward.lerp(_right, Math.min(1, dt * 6)).normalize();

        if (clampTimer <= 0) {
          // Release with hard EMP lockup OR hurl aside if low HP
          const released = clampedCar;
          clampedCar = null;
          clampCooldown = 3.2;
          if (released.hp <= 38) {
            convoy.wreckCar(released, _fwd.clone().multiplyScalar(24));
            spawnShockwave(released.pos.x, released.pos.y, released.pos.z, 14, 0xff5a22);
          } else {
            released.phase = "racing";
            convoy.applyStun(released, 2.4, "CLAW CRUSHED");
            released.hp = Math.max(15, released.hp - 28);
            spawnShockwave(released.pos.x, released.pos.y, released.pos.z, 11, 0xff9b3a);
          }
        }
      }
    } else if (clampCooldown <= 0) {
      for (const c of convoy.cars) {
        if (c.phase !== "racing") continue;
        const toCar = c.pos.clone().sub(pos);
        const dist = toCar.length();
        const fwdDot = toCar.dot(_fwd) / Math.max(0.01, dist);
        if (dist < 13.5 && fwdDot > 0.35) {
          clampedCar = c;
          clampedCar.phase = "grabbed";
          clampTimer = 1.45;
          // Trigger an immediate overhead tail strike on the pinned car!
          if (tailPhase === "stalk") {
            tailPhase = "windup";
            tailPhaseTimer = 0.28;
            tailStrikeCar = clampedCar;
            tailStrikeIsDirect = true;
          }
          break;
        }
      }
    }

    // 6. Twin Pedipalp Arms & Harpoon-Winch Cables (Fixed IK + Catenary Tension Cables + Reel Drag)
    let activeTethers = 0;
    let pulseIdx = 0;
    const maxWinchDist = 48.0 * winchReach;

    for (let pi = 0; pi < rig.pedipalps.length; pi++) {
      const p = rig.pedipalps[pi];
      const cs = claws[pi];
      if (cs.cooldown > 0) cs.cooldown -= dt;

      // Acquire or retain target car
      if (clampedCar) {
        cs.targetCar = clampedCar;
        cs.dartProgress = 0;
      } else {
        const keepCurrent = cs.targetCar &&
          cs.targetCar.phase === "racing" &&
          pos.distanceTo(cs.targetCar.pos) < maxWinchDist * 1.15 &&
          cs.latchTime < 3.6;

        if (!keepCurrent) {
          if (cs.targetCar && cs.latchTime >= 3.6) {
            cs.cooldown = 0.75;
          }
          cs.targetCar = null;
          cs.latchTime = 0;
          cs.dartProgress = 0;
          if (cs.cooldown <= 0) {
            // Prefer distinct cars per claw if two are in range
            const otherCar = claws[1 - pi].targetCar;
            const candidate = convoy.cars.find(c =>
              c.phase === "racing" &&
              c !== otherCar &&
              pos.distanceTo(c.pos) < maxWinchDist
            ) || convoy.cars.find(c =>
              c.phase === "racing" &&
              pos.distanceTo(c.pos) < maxWinchDist
            );
            if (candidate) {
              cs.targetCar = candidate;
              cs.latchTime = 0;
              cs.dartProgress = 0.01;
            }
          }
        }
      }

      let desiredYaw, desiredPitch, desiredJaw;
      if (clampedCar) {
        // Both claws physically reach out and clamp the pinned vehicle's flanks!
        _desiredContact.copy(clampedCar.pos)
          .addScaledVector(_fwd, -0.5)
          .addScaledVector(_right, p.side * 1.25)
          .add(new THREE.Vector3(0, 1.35, 0));
        desiredYaw = yaw - p.side * 0.25;
        desiredPitch = 0.08;
        desiredJaw = 0.06; // Clamped tight!
      } else if (cs.targetCar) {
        cs.latchTime += dt;
        const toCar = cs.targetCar.pos.clone().sub(pos);
        const carWorldYaw = Math.atan2(toCar.x, toCar.z);
        let relYaw = carWorldYaw - yaw;
        while (relYaw > Math.PI) relYaw -= Math.PI * 2;
        while (relYaw < -Math.PI) relYaw += Math.PI * 2;
        const clampedYaw = yaw + THREE.MathUtils.clamp(relYaw, -1.05, 1.05);

        // Recoil backward slightly as cable snaps taut!
        const recoil = cs.dartProgress >= 1.0 ? -0.18 - 0.08 * Math.sin(simTime * 18 + pi) : 0.22;
        _desiredContact.copy(pos)
          .addScaledVector(_fwd, (2.68 + recoil) * SCORP_SCALE)
          .addScaledVector(_right, p.side * 1.28 * SCORP_SCALE)
          .add(new THREE.Vector3(0, 0.86 * SCORP_SCALE, 0));
        desiredYaw = clampedYaw;
        desiredPitch = cs.dartProgress < 1.0 ? -0.12 : 0.04;
        desiredJaw = cs.dartProgress < 0.8 ? -0.62 : -0.12 + 0.08 * Math.sin(simTime * 16 + pi);
      } else {
        // Classic aggressive scorpion guard pose swaying gently with gait
        const sway = Math.sin(simTime * 2.4 + pi * 1.1);
        const bob = Math.cos(simTime * 2.4 + pi * 1.1);
        _desiredContact.copy(pos)
          .addScaledVector(_fwd, (2.55 + 0.14 * sway) * SCORP_SCALE)
          .addScaledVector(_right, p.side * (1.28 + 0.09 * bob) * SCORP_SCALE)
          .add(new THREE.Vector3(0, (0.82 + 0.07 * sway) * SCORP_SCALE, 0));
        desiredYaw = yaw - p.side * 0.28 + 0.08 * sway;
        desiredPitch = -0.06 + 0.05 * bob;
        desiredJaw = -0.26 + 0.08 * sway;
      }

      if (!cs.initialized) {
        cs.contactSmooth.copy(_desiredContact);
        cs.yawSmooth = desiredYaw;
        cs.pitchSmooth = desiredPitch;
        cs.jawSmooth = desiredJaw;
        cs.initialized = true;
      } else {
        cs.contactSmooth.lerp(_desiredContact, Math.min(1, dt * 11));
        let dy = desiredYaw - cs.yawSmooth;
        while (dy > Math.PI) dy -= Math.PI * 2;
        while (dy < -Math.PI) dy += Math.PI * 2;
        cs.yawSmooth += dy * Math.min(1, dt * 11);
        cs.pitchSmooth += (desiredPitch - cs.pitchSmooth) * Math.min(1, dt * 11);
        cs.jawSmooth += (desiredJaw - cs.jawSmooth) * Math.min(1, dt * 14);
      }

      posePalpFrame(p, rig, {
        contact: cs.contactSmooth,
        yaw: cs.yawSmooth,
        pitch: cs.pitchSmooth,
        roll: 0.0,
        jawAngle: cs.jawSmooth
      });
      rig.root.updateMatrixWorld(true);
      p.muzzle.getWorldPosition(_muzzleWorld);

      // Update Harpoon Dart + Multi-Segment Cable + Progressive Winch Braking
      if (!clampedCar && cs.targetCar && cs.targetCar.phase === "racing") {
        cs.dartProgress = Math.min(1.0, cs.dartProgress + dt * 5.5);
        _carHit.copy(cs.targetCar.pos).add(new THREE.Vector3(0, 1.15, 0));
        const cableEnd = _muzzleWorld.clone().lerp(_carHit, cs.dartProgress);

        // Dart mesh at tip
        dummy.position.copy(cableEnd);
        dummy.lookAt(_carHit.clone().add(new THREE.Vector3(0, 0.01, 0)));
        if (cs.dartProgress >= 1.0) dummy.lookAt(cs.targetCar.pos.clone().add(cs.targetCar.forward));
        dummy.scale.setScalar(1.0);
        dummy.updateMatrix();
        dartInst.setMatrixAt(pi, dummy.matrix);

        // Multi-segment cable: slight whip/sag during flight, razor-taut vibration when latched!
        const sagAmt = cs.dartProgress < 1.0 ? 2.4 * (1.0 - cs.dartProgress) : 0.35;
        _prevCable.copy(_muzzleWorld);
        for (let si = 1; si <= CABLE_SEGS; si++) {
          const u = si / CABLE_SEGS;
          _cur.lerpVectors(_muzzleWorld, cableEnd, u);
          const arch = Math.sin(u * Math.PI);
          _cur.y -= arch * sagAmt;
          if (cs.dartProgress >= 1.0) {
            const vib = Math.sin(simTime * 58 + u * 12 + pi) * 0.10 * arch;
            _cur.x += _right.x * vib;
            _cur.z += _right.z * vib;
          }
          setChainSegmentMatrix(cableInst, pi * CABLE_SEGS + (si - 1), _prevCable, _cur, 0.9, 1.08);
          _prevCable.copy(_cur);
        }

        if (cs.dartProgress >= 1.0) {
          activeTethers++;
          // Progressive braking: slows car smoothly from 42% -> 14% -> 0% DEAD STOP!
          const prog = clampRange(cs.latchTime / 1.5, 0, 1);
          const slowTarget = prog > 0.78 ? 0.0 : THREE.MathUtils.lerp(0.40, 0.08, prog);
          convoy.applySlow(cs.targetCar, slowTarget, 1.1, 7.5 * dt, null, "HARPOON WINCH");
          convoy.applyTetherPull(cs.targetCar, _muzzleWorld, 15.5, dt);

          for (let k = 0; k < 4; k++) {
            const u = ((1.0 - (simTime * 2.2 + k * 0.25) % 1) + 1) % 1;
            _cur.lerpVectors(_muzzleWorld, _carHit, u);
            dummy.position.copy(_cur);
            dummy.lookAt(_muzzleWorld);
            dummy.scale.setScalar(1.0);
            dummy.updateMatrix();
            pulseInst.setMatrixAt(pulseIdx++, dummy.matrix);
          }
        }
      } else {
        dummy.position.set(0, -300, 0);
        dummy.scale.setScalar(0.001);
        dummy.updateMatrix();
        dartInst.setMatrixAt(pi, dummy.matrix);
        for (let si = 0; si < CABLE_SEGS; si++) {
          cableInst.setMatrixAt(pi * CABLE_SEGS + si, dummy.matrix);
        }
      }
    }
    while (pulseIdx < 8) {
      dummy.position.set(0, -300, 0);
      dummy.scale.setScalar(0.001);
      dummy.updateMatrix();
      pulseInst.setMatrixAt(pulseIdx++, dummy.matrix);
    }
    cableInst.instanceMatrix.needsUpdate = true;
    dartInst.instanceMatrix.needsUpdate = true;
    pulseInst.instanceMatrix.needsUpdate = true;

    // 7. 5-Segment Metasoma Tail IK State Machine (Stalk -> Windup -> Direct EMP Slam / Mag-Lock Mortar -> Recover)
    tailCooldown = Math.max(0, tailCooldown - dt);
    tailPhaseTimer = Math.max(0, tailPhaseTimer - dt);

    if (tailPhase === "stalk") {
      if (tailCooldown <= 0 && quarry && bestD < 82) {
        tailPhase = "windup";
        tailPhaseTimer = 0.34;
        tailStrikeCar = quarry;
        tailStrikeIsDirect = (clampedCar !== null) || (bestD < 25 * tailReach);
      }
    } else if (tailPhase === "windup" && tailPhaseTimer <= 0) {
      tailPhase = "strike";
      tailPhaseTimer = 0.24;
      const strikeCar = (tailStrikeCar && tailStrikeCar.phase !== "wrecked") ? tailStrikeCar : quarry;
      if (tailStrikeIsDirect && strikeCar && pos.distanceTo(strikeCar.pos) < 28 * tailReach) {
        tailStrikePoint.copy(strikeCar.pos).add(new THREE.Vector3(0, 1.35, 0));
      } else {
        tailStrikeIsDirect = false;
        const aimP = strikeCar
          ? strikeCar.pos.clone().addScaledVector(strikeCar.vel, 0.50)
          : pos.clone().addScaledVector(_fwd, 28);
        aimP.y = heightAt(aimP.x, aimP.z) + 0.3;
        tailStrikePoint.copy(aimP);
      }
    } else if (tailPhase === "strike" && tailPhaseTimer <= 0) {
      // Execute impact at apex of forward tail whip!
      rig.root.updateMatrixWorld(true);
      rig.stingTip.getWorldPosition(_stingWorld);

      if (tailStrikeIsDirect && tailStrikeCar && tailStrikeCar.phase !== "wrecked") {
        // Direct EMP Stinger Slam -> freezes vehicle at 0% speed + shockwave!
        if (tailStrikeCar.phase === "racing") {
          convoy.applyStun(tailStrikeCar, 3.2, "EMP STINGER");
          tailStrikeCar.hp = Math.max(10, tailStrikeCar.hp - 24);
        }
        spawnShockwave(tailStrikeCar.pos.x, tailStrikeCar.pos.y, tailStrikeCar.pos.z, 18, 0xff7b22);
        spawnDust(tailStrikeCar.pos.x, tailStrikeCar.pos.y + 0.5, tailStrikeCar.pos.z, 1.4, 1.8);
      } else {
        launchMagAnchor(_stingWorld, tailStrikePoint);
      }
      tailPhase = "recover";
      tailPhaseTimer = 0.38;
      tailCooldown = 1.65;
    } else if (tailPhase === "recover" && tailPhaseTimer <= 0) {
      tailPhase = "stalk";
    }

    // Compute desired world-space tail target & telson pitch
    let telsonAngle = 0.38;
    let tailLerpSpeed = 9.0;
    const quarryDir = quarry ? quarry.pos.clone().sub(pos) : _fwd.clone();
    const qYaw = Math.atan2(quarryDir.x, quarryDir.z);
    let relTailYaw = qYaw - yaw;
    while (relTailYaw > Math.PI) relTailYaw -= Math.PI * 2;
    while (relTailYaw < -Math.PI) relTailYaw += Math.PI * 2;
    const desiredTailYaw = clampRange(relTailYaw, -0.68, 0.68);
    tailYawSmoothed += (desiredTailYaw - tailYawSmoothed) * Math.min(1, dt * 6.0);
    const tailFwdX = Math.sin(yaw + tailYawSmoothed);
    const tailFwdZ = Math.cos(yaw + tailYawSmoothed);

    if (tailPhase === "windup") {
      // Coil high and back over abdomen
      _tailGoal.set(
        pos.x - tailFwdX * 0.35 * SCORP_SCALE,
        pos.y + 2.88 * SCORP_SCALE,
        pos.z - tailFwdZ * 0.35 * SCORP_SCALE
      );
      telsonAngle = -0.35;
      tailLerpSpeed = 14.0;
    } else if (tailPhase === "strike") {
      if (tailStrikeIsDirect && tailStrikeCar) {
        // Whip forward straight onto target car roof!
        const toTarget = tailStrikeCar.pos.clone().sub(pos);
        const horiz = Math.hypot(toTarget.x, toTarget.z) || 1;
        const reach = Math.min(horiz, 2.35 * SCORP_SCALE * tailReach);
        _tailGoal.set(
          pos.x + (toTarget.x / horiz) * reach,
          Math.max(pos.y + 0.65 * SCORP_SCALE, tailStrikeCar.pos.y + 1.15),
          pos.z + (toTarget.z / horiz) * reach
        );
        telsonAngle = 1.05;
      } else {
        // Mortar snap forward
        _tailGoal.set(
          pos.x + tailFwdX * 1.95 * SCORP_SCALE * tailReach,
          pos.y + 1.85 * SCORP_SCALE,
          pos.z + tailFwdZ * 1.95 * SCORP_SCALE * tailReach
        );
        telsonAngle = 0.15;
      }
      tailLerpSpeed = 24.0;
    } else {
      // Stalking / Recovering S-curve posture with subtle organic stride counter-sway
      const sway = Math.sin(simTime * 2.1) * 0.24 * SCORP_SCALE;
      const bob = Math.cos(simTime * 3.8) * 0.08 * SCORP_SCALE;
      _tailGoal.set(
        pos.x + tailFwdX * 1.38 * SCORP_SCALE * tailReach + _right.x * sway,
        pos.y + (2.22 + bob) * SCORP_SCALE,
        pos.z + tailFwdZ * 1.38 * SCORP_SCALE * tailReach + _right.z * sway
      );
      telsonAngle = 0.42;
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
    rig.root.updateMatrixWorld(true);

    // Glow intensification during windup/strike
    rig.materials.furnaceGlow.emissiveIntensity = tailPhase === "windup" ? 5.2 : tailPhase === "strike" ? 6.5 : 2.8;
    scorpLight.intensity = tailPhase === "windup" || tailPhase === "strike" ? 7.5 : 4.2;

    // 8. Update Mag-Lock Road-Anchor Mines & Electromagnetic Snare Fields
    for (const a of anchors) {
      if (a.life <= 0) continue;
      a.life -= dt;
      if (!a.landed) {
        a.vel.y -= 38 * dt;
        a.pos.addScaledVector(a.vel, dt);
        const gy = heightAt(a.pos.x, a.pos.z);
        if (a.pos.y <= gy + 0.30) {
          a.pos.y = gy + 0.30;
          a.landed = true;
          a.fieldRing.visible = true;
          a.innerRing.visible = true;
          spawnShockwave(a.pos.x, a.pos.y, a.pos.z, 12.5, 0xff7b22);
          spawnDust(a.pos.x, a.pos.y, a.pos.z, 1.2, 1.4);
        }
        a.grp.position.copy(a.pos);
        a.grp.rotation.y += dt * 7;
      } else {
        a.grp.rotation.y = 0;
        const pulse = 0.94 + 0.08 * Math.sin(simTime * 11);
        a.fieldRing.scale.setScalar(pulse);
        a.innerRing.scale.setScalar(1.0 + 0.14 * Math.cos(simTime * 11));
        a.fieldMat.opacity = Math.min(0.65, a.life * 0.22);
        for (const c of convoy.cars) {
          if (c.phase !== "racing") continue;
          const d = Math.hypot(c.pos.x - a.pos.x, c.pos.z - a.pos.z);
          if (d < 5.0) {
            // Core magnetic lock: full stop!
            convoy.applySlow(c, 0.0, 1.5, 6 * dt, null, "MAG-LOCK");
          } else if (d < 12.2) {
            // Outer snare zone: heavy deceleration to 12%
            convoy.applySlow(c, 0.12, 1.6, 5 * dt, null, "MAG-LOCK");
          }
        }
      }
      if (a.life <= 0) a.grp.visible = false;
    }

    // 9. Update Dust Puffs & Shockwave Rings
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

    let statusText = "Stalking Convoy (Tetrapod Gait)";
    if (clampedCar) statusText = `Claw-Clamp Immobilizing Car #${clampedCar.id + 1}!`;
    else if (tailPhase === "windup") statusText = "Coiling Tail — Charging EMP Strike!";
    else if (tailPhase === "strike") statusText = tailStrikeIsDirect ? "Direct EMP Stinger Slam!" : "Launching Mag-Lock Snare!";
    else if (activeTethers > 0) statusText = `Harpoon-Winch Bracing (${activeTethers} tethered)!`;

    return {
      status: statusText,
      metrics: [
        ["Anatomy", `${rig.stats.parts} Machined Parts`],
        ["Slowed/Stopped", `${stats.slowedNow} (${stats.totalSlowHits} hits)`],
        ["Stopped Dead", `${stats.stoppedNow} Immobilized`],
        ["Mag-Anchors", `${anchors.filter(a => a.life > 0).length} Active`],
        ["Cars Wrecked", `${stats.totalWrecks}`]
      ],
      carSummaries: convoy.getCarSummaries(),
      focus: pos.clone().add(new THREE.Vector3(0, 3.2, 0)),
      leadCar: convoy.cars[0],
      anchor: pos.clone().add(new THREE.Vector3(-_fwd.z * 28, 14, _fwd.x * 28)),
      debugGait: gait
    };
  }

  return {
    meta: {
      id: "scorpion",
      name: "6 · Mecha Emperor Scorpion",
      subtitle: "Terrain-Planted Tetrapod Gait · Harpoon Winch Brace · Claw Clamp & EMP Tail Mortar",
      environmentName: "Industrial Basalt Proving Ground",
      howItWorks: "All 8 7-link legs plant onto world terrain with alternating tetrapod stepping (zero sliding). Harpoon-Winch claws tether and brake vehicles, close-range Claw-Clamps pin cars at 0%, and the IK tail slams EMP stinger strikes or fires Mag-Lock road-snare mines.",
      actionLabel: "Trigger EMP Tail Slam (Space)",
      controls: [
        { key: "speed", label: "Walk Speed", min: 0.3, max: 2.0, step: 0.05, default: 1.0, unit: "x" },
        { key: "winchReach", label: "Harpoon Winch Range", min: 0.6, max: 1.5, step: 0.05, default: 1.0, unit: "x" },
        { key: "tailReach", label: "Tail IK Strike Reach", min: 0.7, max: 1.3, step: 0.05, default: 1.0, unit: "x" }
      ],
      defaultCamera: { offset: new THREE.Vector3(24, 12, 24), lookOffset: new THREE.Vector3(0, 3, 0) }
    },
    scene,
    heightAt,
    update,
    onTriggerAction: () => {
      if (tailPhase === "stalk" || tailPhase === "recover") {
        tailPhase = "windup";
        tailPhaseTimer = 0.22;
        tailCooldown = 0.22;
        tailStrikeCar = pickHuntingQuarry();
        tailStrikeIsDirect = tailStrikeCar ? pos.distanceTo(tailStrikeCar.pos) < 30 : false;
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
