import * as THREE from "three";

/**
 * High-Detail Armored Rally Convoy + Track Circuit + Physical Braking/Tether Drag,
 * Tire Skid Dust/Sparks, Brake-Light Flares & In-World Speed Bars.
 */
export function createCarConvoy(scene, {
  carCount = 6,
  trackRadiusX = 72,
  trackRadiusZ = 58,
  wobbleAmp = 10,
  wobbleFreq = 2,
  heightFn,
  baseSpeed = 30,
  accentColor = 0xff7b29,
  hoverMode = false,
  customSampleXZ = null,
  laneWidth = 4.5,
  kerbWidth = 9.5,
  openTrack = false
}) {
  const cars = [];
  const carGroup = new THREE.Group();
  scene.add(carGroup);

  const trackPts = [];
  const TRACK_SAMPLES = customSampleXZ ? 360 : 240;

  function sampleRawXZ(u, out) {
    if (customSampleXZ) {
      customSampleXZ(u, out);
      return;
    }
    const a = u * Math.PI * 2;
    const rMod = 1.0 + (wobbleAmp / Math.max(20, trackRadiusX)) * Math.sin(a * wobbleFreq);
    out.x = Math.cos(a) * trackRadiusX * rMod;
    out.z = Math.sin(a) * trackRadiusZ * (1.0 + 0.12 * Math.cos(a * 3));
  }

  for (let i = 0; i < TRACK_SAMPLES; i++) {
    const u = i / TRACK_SAMPLES;
    const p = { x: 0, z: 0 };
    sampleRawXZ(u, p);
    trackPts.push(new THREE.Vector3(p.x, heightFn(p.x, p.z), p.z));
  }
  let actualTrackLength = 0;
  const edgeLimit = openTrack ? TRACK_SAMPLES - 1 : TRACK_SAMPLES;
  for (let i = 0; i < edgeLimit; i++) {
    actualTrackLength += trackPts[i].distanceTo(trackPts[(i + 1) % TRACK_SAMPLES]);
  }

  // Crisp track corridor kerbs so the race line reads clearly from every angle
  const markerGeo = new THREE.BoxGeometry(1.1, 0.35, 3.8);
  const markerMat = new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0.55 });
  const markerInst = new THREE.InstancedMesh(markerGeo, markerMat, TRACK_SAMPLES);
  const mDummy = new THREE.Object3D();
  for (let i = 0; i < TRACK_SAMPLES; i++) {
    const p = trackPts[i];
    const pNext = openTrack
      ? trackPts[Math.min(TRACK_SAMPLES - 1, i + 1)]
      : trackPts[(i + 1) % TRACK_SAMPLES];
    const pPrev = openTrack && i === TRACK_SAMPLES - 1 ? trackPts[i - 1] : p;
    const sideSign = (i % 2 === 0) ? -1 : 1;
    const dx = (openTrack && i === TRACK_SAMPLES - 1 ? p.x - pPrev.x : pNext.x - p.x);
    const dz = (openTrack && i === TRACK_SAMPLES - 1 ? p.z - pPrev.z : pNext.z - p.z);
    const len = Math.hypot(dx, dz) || 1;
    const rx = -dz / len;
    const rz = dx / len;
    const mx = p.x + rx * sideSign * kerbWidth;
    const mz = p.z + rz * sideSign * kerbWidth;
    mDummy.position.set(mx, heightFn(mx, mz) + 0.22, mz);
    mDummy.lookAt(mx + dx, mDummy.position.y, mz + dz);
    mDummy.updateMatrix();
    markerInst.setMatrixAt(i, mDummy.matrix);
  }
  markerInst.instanceMatrix.needsUpdate = true;
  scene.add(markerInst);

  // Skid smoke & spark particle pool for braking / wheel-locked / tethered vehicles
  const SKID_MAX = 96;
  const skidGeo = new THREE.DodecahedronGeometry(0.45, 0);
  const skidMat = new THREE.MeshBasicMaterial({ color: 0xd9c2a3, transparent: true, opacity: 0.52 });
  const skidInst = new THREE.InstancedMesh(skidGeo, skidMat, SKID_MAX);
  skidInst.frustumCulled = false;
  scene.add(skidInst);
  const skidParticles = Array.from({ length: SKID_MAX }, () => ({
    pos: new THREE.Vector3(0, -300, 0),
    vel: new THREE.Vector3(),
    life: 0,
    maxLife: 0.6,
    scale: 1
  }));
  let skidCursor = 0;

  function spawnSkidPuff(x, y, z, vx, vy, vz, scale = 1.0, maxLife = 0.55) {
    const p = skidParticles[skidCursor];
    skidCursor = (skidCursor + 1) % SKID_MAX;
    p.pos.set(x, y, z);
    p.vel.set(vx, vy, vz);
    p.life = maxLife;
    p.maxLife = maxLife;
    p.scale = scale;
  }

  function getTrackStateAtU(u, outPos, outTan, outRight) {
    const wrapped = openTrack ? THREE.MathUtils.clamp(u, 0, 0.999) : ((u % 1) + 1) % 1;
    const fIdx = wrapped * (openTrack ? TRACK_SAMPLES - 1 : TRACK_SAMPLES);
    const i0 = Math.floor(fIdx) % TRACK_SAMPLES;
    const i1 = openTrack ? Math.min(TRACK_SAMPLES - 1, i0 + 1) : (i0 + 1) % TRACK_SAMPLES;
    const frac = fIdx - Math.floor(fIdx);
    outPos.lerpVectors(trackPts[i0], trackPts[i1], frac);
    outPos.y = heightFn(outPos.x, outPos.z);
    outTan.subVectors(trackPts[i1], trackPts[i0]);
    outTan.y = 0;
    if (outTan.lengthSq() < 1e-4) outTan.set(1, 0, 0);
    outTan.normalize();
    outRight.set(-outTan.z, 0, outTan.x);
  }

  const bodyColors = [0xff4b2b, 0x2ec4ff, 0xf2b705, 0x4de88c, 0xc768ff, 0xff8a3d];
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1a1f26, roughness: 0.42, metalness: 0.88 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xcfd6de, roughness: 0.18, metalness: 0.94 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x8ae0ff, roughness: 0.14, metalness: 0.72, emissive: 0x0f2f40 });
  const headGlow = new THREE.MeshBasicMaterial({ color: 0xfff5cc });
  const tireGeo = new THREE.CylinderGeometry(0.76, 0.76, 0.62, 14);
  tireGeo.rotateZ(Math.PI / 2);
  const rimGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.66, 8);
  rimGeo.rotateZ(Math.PI / 2);

  // Tapered sculpted wedge hull profile
  const hullGeo = new THREE.CylinderGeometry(1.15, 1.55, 5.4, 6);
  hullGeo.rotateX(Math.PI / 2);
  hullGeo.scale(1.18, 0.56, 1.0);

  for (let i = 0; i < carCount; i++) {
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

    // Sculpted lower tub + sloped armored body
    const lowerTub = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.58, 5.5), darkMetal);
    lowerTub.position.y = 0.72;
    lowerTub.castShadow = true;
    chassis.add(lowerTub);

    const upperBody = new THREE.Mesh(hullGeo, paintMat);
    upperBody.position.set(0, 1.05, 0.05);
    upperBody.castShadow = true;
    chassis.add(upperBody);

    // Armored cockpit canopy + roll-bar
    const cabin = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.18, 2.5, 6), glassMat);
    cabin.rotation.x = Math.PI / 2;
    cabin.scale.set(1.1, 0.68, 1.0);
    cabin.position.set(0, 1.52, -0.25);
    chassis.add(cabin);

    // Front bull-bar + split rear wing spoiler + twin exhaust nozzles + brake lights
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
    if (!hoverMode) {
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
    } else {
      for (const sx of [-1.25, 1.25]) {
        const pod = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.16, 6, 14), new THREE.MeshBasicMaterial({ color: 0x3bf0ff }));
        pod.rotation.x = Math.PI / 2;
        pod.position.set(sx, 0.45, 0);
        chassis.add(pod);
      }
    }

    // Subtle ground-contact electromagnetic lock ring under chassis (replaces old goofy wireframe icosahedron)
    const lockMat = new THREE.MeshBasicMaterial({ color: 0xff7b22, transparent: true, opacity: 0.72, side: THREE.DoubleSide });
    const lockRing = new THREE.Mesh(new THREE.RingGeometry(2.1, 2.55, 24), lockMat);
    lockRing.rotation.x = -Math.PI / 2;
    lockRing.position.y = 0.22;
    lockRing.visible = false;
    g.add(lockRing);

    // Floating 3D Speed Indicator Bar above car (clean non-spinning / camera-facing)
    const barBg = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 0.34),
      new THREE.MeshBasicMaterial({ color: 0x0b0e14, transparent: true, opacity: 0.78, side: THREE.DoubleSide })
    );
    barBg.position.set(0, 3.3, 0);
    const barFillMat = new THREE.MeshBasicMaterial({ color: 0x4de88c, side: THREE.DoubleSide });
    const barFill = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.22), barFillMat);
    barFill.position.set(0, 0, 0.02);
    barBg.add(barFill);
    g.add(barBg);

    carGroup.add(g);

    const u0 = i / carCount;
    const p0 = new THREE.Vector3();
    const t0 = new THREE.Vector3();
    const r0 = new THREE.Vector3();
    getTrackStateAtU(u0, p0, t0, r0);

    cars.push({
      id: i,
      group: g,
      chassis,
      wheels,
      slowCage: lockRing,
      lockRing,
      lockMat,
      barBg,
      barFill,
      barFillMat,
      paintMat,
      tailGlowMat,
      trackU: u0,
      laneOffset: ((i % 3) - 1) * laneWidth,
      pos: p0.clone().addScaledVector(r0, ((i % 3) - 1) * laneWidth),
      vel: t0.clone().multiplyScalar(baseSpeed),
      forward: t0.clone(),
      baseSpeed: baseSpeed * (0.94 + (i % 3) * 0.06),
      currentSpeed: baseSpeed,
      slowTimer: 0,
      slowFactor: 1.0,
      slowReason: "",
      stunTimer: 0,
      tetherVel: new THREE.Vector3(),
      pitchBias: 0,
      rollBias: 0,
      skidClock: 0,
      hp: 100,
      phase: "racing",
      wreckVel: new THREE.Vector3(),
      wreckAngVel: new THREE.Vector3(),
      respawnTimer: 0,
      hitFlash: 0
    });
  }

  const _p = new THREE.Vector3();
  const _t = new THREE.Vector3();
  const _r = new THREE.Vector3();
  const _aim = new THREE.Vector3();
  const _dir = new THREE.Vector3();
  const _look = new THREE.Vector3();
  const _pullDir = new THREE.Vector3();
  const _avoidRight = new THREE.Vector3();

  let totalSlowHits = 0;
  let totalWrecks = 0;

  function applySlow(car, factor, duration, damage = 0, pushVec = null, reason = "SLOWED") {
    if (!car || car.phase !== "racing") return;
    if (car.slowTimer <= 0.05 && car.stunTimer <= 0.05) totalSlowHits++;
    car.slowFactor = Math.min(car.slowFactor, THREE.MathUtils.clamp(factor, 0.0, 1.0));
    car.slowTimer = Math.max(car.slowTimer, duration);
    car.slowReason = reason;
    car.hitFlash = Math.max(car.hitFlash, 0.25);
    if (factor <= 0.03) {
      car.stunTimer = Math.max(car.stunTimer, Math.min(duration, 0.5));
    }
    if (damage > 0) {
      car.hp = Math.max(0, car.hp - damage);
      if (car.hp <= 0) {
        wreckCar(car, pushVec);
      }
    }
  }

  function applyStun(car, duration, reason = "EMP LOCKED") {
    if (!car || car.phase !== "racing") return;
    if (car.slowTimer <= 0.05 && car.stunTimer <= 0.05) totalSlowHits++;
    car.stunTimer = Math.max(car.stunTimer, duration);
    car.slowTimer = Math.max(car.slowTimer, duration);
    car.slowFactor = 0.0;
    car.slowReason = reason;
    car.hitFlash = 0.42;
  }

  /**
   * Physical cable tether / claw drag force: pulls vehicle laterally/backward,
   * causes chassis yaw tug & nose-pitch, and emits tire skid dust.
   */
  function applyTetherPull(car, towardWorld, pullStrength, dt) {
    if (!car || car.phase !== "racing") return;
    _pullDir.subVectors(towardWorld, car.pos);
    _pullDir.y = 0;
    const dist = _pullDir.length();
    if (dist < 1e-4) return;
    _pullDir.divideScalar(dist);

    // Pull velocity & lateral yaw/roll tug toward the winch cable
    car.tetherVel.addScaledVector(_pullDir, pullStrength * dt);
    const fwdDot = car.forward.x * _pullDir.x + car.forward.z * _pullDir.z;
    const sideCross = car.forward.x * _pullDir.z - car.forward.z * _pullDir.x;
    car.rollBias = THREE.MathUtils.clamp(car.rollBias - sideCross * pullStrength * 0.008 * dt, -0.22, 0.22);
    // Gentle fishtail when pulled obliquely (doesn't flip 180 when pulled straight from behind)
    const yawFactor = sideCross * (0.35 + 0.65 * Math.max(0, fwdDot));
    const angleTurn = THREE.MathUtils.clamp(yawFactor * pullStrength * 0.015 * dt, -1.3 * dt, 1.3 * dt);
    const cos = Math.cos(angleTurn), sin = Math.sin(angleTurn);
    const fx = car.forward.x * cos - car.forward.z * sin;
    const fz = car.forward.x * sin + car.forward.z * cos;
    car.forward.set(fx, 0, fz).normalize();
  }

  function wreckCar(car, impulseVec = null) {
    if (!car || car.phase === "wrecked") return;
    car.phase = "wrecked";
    car.respawnTimer = 4.2;
    car.lockRing.visible = false;
    car.barBg.visible = false;
    car.tetherVel.set(0, 0, 0);
    car.chassis.rotation.set(0, 0, 0);
    car.wreckVel.set(
      (impulseVec ? impulseVec.x : 0) + (Math.random() - 0.5) * 16,
      15 + Math.random() * 9,
      (impulseVec ? impulseVec.z : 0) + (Math.random() - 0.5) * 16
    );
    car.wreckAngVel.set((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6);
    totalWrecks++;
  }

  function pickClosestCar(fromPos, maxDist = Infinity) {
    let best = null;
    let bestD = maxDist;
    for (const c of cars) {
      if (c.phase !== "racing") continue;
      const d = fromPos.distanceTo(c.pos);
      if (d < bestD) { bestD = d; best = c; }
    }
    return best;
  }

  function update(dt, playerDriveInput = null, cameraPos = null, obstacles = null) {
    const nowSec = performance.now() * 0.001;

    for (let i = 0; i < cars.length; i++) {
      const c = cars[i];
      if (c.hitFlash > 0) c.hitFlash = Math.max(0, c.hitFlash - dt);

      if (c.phase === "wrecked") {
        c.respawnTimer -= dt;
        c.wreckVel.y -= 28 * dt;
        c.pos.addScaledVector(c.wreckVel, dt);
        const gy = heightFn(c.pos.x, c.pos.z);
        if (c.pos.y < gy + 0.7) {
          c.pos.y = gy + 0.7;
          c.wreckVel.multiplyScalar(0.55);
          c.wreckAngVel.multiplyScalar(0.7);
        }
        c.group.position.copy(c.pos);
        c.group.rotation.x += c.wreckAngVel.x * dt;
        c.group.rotation.y += c.wreckAngVel.y * dt;
        c.group.rotation.z += c.wreckAngVel.z * dt;

        if (c.respawnTimer <= 0) {
          c.phase = "racing";
          c.hp = 100;
          c.slowTimer = 0;
          c.slowFactor = 1.0;
          c.slowReason = "";
          c.stunTimer = 0;
          c.tetherVel.set(0, 0, 0);
          c.pitchBias = 0;
          c.rollBias = 0;
          c.barBg.visible = true;
          c.trackU = (c.trackU + 0.25) % 1;
          getTrackStateAtU(c.trackU, _p, _t, _r);
          c.pos.copy(_p).addScaledVector(_r, c.laneOffset);
          c.forward.copy(_t);
          c.currentSpeed = c.baseSpeed * 0.5;
          c.group.rotation.set(0, 0, 0);
        }
        continue;
      }

      if (c.phase === "grabbed") {
        c.currentSpeed = 0;
        c.vel.set(0, 0, 0);
        c.tetherVel.set(0, 0, 0);
        c.group.position.copy(c.pos);
        _look.set(c.pos.x + c.forward.x * 4, c.pos.y, c.pos.z + c.forward.z * 4);
        c.group.lookAt(_look);
        c.chassis.rotation.set(Math.sin(nowSec * 36) * 0.03, 0, Math.cos(nowSec * 29) * 0.04);
        c.barBg.visible = false;
        c.lockRing.visible = false;
        c.tailGlowMat.emissive.setHex(0xff2200);
        c.tailGlowMat.emissiveIntensity = 3.2;
        continue;
      }

      c.barBg.visible = true;
      if (c.slowTimer > 0) {
        c.slowTimer -= dt;
        if (c.slowTimer <= 0) {
          c.slowFactor = 1.0;
          c.slowReason = "";
        }
      }
      if (c.stunTimer > 0) {
        c.stunTimer = Math.max(0, c.stunTimer - dt);
      }

      const activeMult = (c.stunTimer > 0) ? 0.0 : c.slowFactor;
      const targetSpd = c.baseSpeed * activeMult;
      const prevSpeed = c.currentSpeed;

      if (i === 0 && playerDriveInput && (playerDriveInput.throttle !== 0 || playerDriveInput.steer !== 0)) {
        const yawTurn = -playerDriveInput.steer * 2.1 * dt;
        const cos = Math.cos(yawTurn), sin = Math.sin(yawTurn);
        const fx = c.forward.x * cos - c.forward.z * sin;
        const fz = c.forward.x * sin + c.forward.z * cos;
        c.forward.set(fx, 0, fz).normalize();
        const driveGoal = (playerDriveInput.throttle >= 0 ? targetSpd * (0.4 + 0.85 * playerDriveInput.throttle) : -12 * Math.max(0.25, activeMult));
        const rate = driveGoal < c.currentSpeed ? 9.5 : 3.2;
        c.currentSpeed += (driveGoal - c.currentSpeed) * Math.min(1, dt * rate);
        c.pos.addScaledVector(c.forward, c.currentSpeed * dt);
        const rMax = Math.max(trackRadiusX, trackRadiusZ) + 28;
        const rNow = Math.hypot(c.pos.x, c.pos.z);
        if (rNow > rMax) {
          c.pos.x *= rMax / rNow;
          c.pos.z *= rMax / rNow;
        }
      } else {
        // Compute obstacle / scorpion avoidance so AI cars swerve & brake instead of blindly running into scorpions
        let avoidLat = 0;
        let evadeSlow = 1.0;
        let maxUrgency = 0;
        if (obstacles && obstacles.length > 0) {
          _avoidRight.set(-c.forward.z, 0, c.forward.x);
          for (let oi = 0; oi < obstacles.length; oi++) {
            const obs = obstacles[oi];
            const rad = obs.radius ?? 10.5;
            const dx = obs.pos.x - c.pos.x;
            const dz = obs.pos.z - c.pos.z;
            const fwdProj = dx * c.forward.x + dz * c.forward.z;
            const latProj = dx * _avoidRight.x + dz * _avoidRight.z;
            const safeCorridor = rad + 7.5;
            if (fwdProj > -4.0 && fwdProj < 42.0 && Math.abs(latProj) < safeCorridor) {
              const fwdU = 1.0 - THREE.MathUtils.clamp(Math.max(0, fwdProj) / 42.0, 0, 1);
              const latU = 1.0 - Math.abs(latProj) / safeCorridor;
              const urgency = fwdU * (0.35 + 0.65 * latU);
              const outDot = c.pos.x * _avoidRight.x + c.pos.z * _avoidRight.z;
              const evadeSide = Math.abs(latProj) > 1.4 ? (latProj > 0 ? -1 : 1) : (outDot >= 0 ? 1 : -1);
              avoidLat += evadeSide * (1.2 + 3.4 * urgency);
              maxUrgency = Math.max(maxUrgency, urgency);
              if (fwdProj > 0 && fwdProj < 26.0 && Math.abs(latProj) < rad + 3.2) {
                evadeSlow = Math.min(evadeSlow, 0.50 + 0.38 * (fwdProj / 26.0));
              }
            }
            const distSq = dx * dx + dz * dz;
            const minClear = rad + 1.8;
            if (c.slowReason !== "TAIL WINCH" && distSq < minClear * minClear && distSq > 1e-4) {
              const dist = Math.sqrt(distSq);
              const push = (minClear - dist) * 1.8;
              c.pos.x -= (dx / dist) * push * dt * 8.0;
              c.pos.z -= (dz / dist) * push * dt * 8.0;
            }
          }
        }

        const effectiveTargetSpd = targetSpd * evadeSlow;
        // Asymmetric braking vs engine recovery acceleration
        const accelRate = effectiveTargetSpd < c.currentSpeed ? (activeMult < 0.15 ? 8.5 : 6.0) : 2.6;
        c.currentSpeed += (effectiveTargetSpd - c.currentSpeed) * Math.min(1, dt * accelRate);
        if (effectiveTargetSpd === 0 && c.currentSpeed < 0.35) c.currentSpeed = 0;

        const estCirc = customSampleXZ ? actualTrackLength : Math.PI * (trackRadiusX + trackRadiusZ);
        if (openTrack) {
          c.trackU += (c.currentSpeed * dt) / estCirc;
          if (c.trackU >= 0.985) {
            c.trackU = 0.015;
            getTrackStateAtU(c.trackU, _p, _t, _r);
            c.pos.copy(_p).addScaledVector(_r, c.laneOffset);
            c.forward.copy(_t);
            c.tetherVel.set(0, 0, 0);
          } else {
            getTrackStateAtU(Math.min(0.998, c.trackU + 0.025), _p, _t, _r);
          }
        } else {
          c.trackU = (c.trackU + (c.currentSpeed * dt) / estCirc) % 1;
          getTrackStateAtU((c.trackU + 0.035) % 1, _p, _t, _r);
        }
        _aim.copy(_p).addScaledVector(_r, c.laneOffset);
        _dir.subVectors(_aim, c.pos);
        _dir.y = 0;
        if (_dir.lengthSq() > 1e-4) {
          _dir.normalize();
          if (Math.abs(avoidLat) > 0.01) {
            _dir.addScaledVector(_avoidRight, THREE.MathUtils.clamp(avoidLat, -3.6, 3.6)).normalize();
          }
          const steerAuthority = THREE.MathUtils.clamp(c.currentSpeed / c.baseSpeed, 0.08, 1.0);
          const turnGain = 4.8 + maxUrgency * 6.5;
          c.forward.lerp(_dir, Math.min(1, dt * turnGain * steerAuthority)).normalize();
        }
        c.pos.addScaledVector(c.forward, c.currentSpeed * dt);
      }

      // Apply & damp cable tether pull displacement
      if (c.tetherVel.lengthSq() > 1e-4) {
        c.pos.addScaledVector(c.tetherVel, dt);
        c.tetherVel.multiplyScalar(Math.exp(-dt * 7.5));
      }

      const gy = heightFn(c.pos.x, c.pos.z);
      c.pos.y = gy + (hoverMode ? 1.4 + Math.sin(nowSec * 6 + i) * 0.25 : 0.12);
      c.vel.copy(c.forward).multiplyScalar(c.currentSpeed).add(c.tetherVel);

      c.group.position.copy(c.pos);
      const aheadY = heightFn(c.pos.x + c.forward.x * 2.5, c.pos.z + c.forward.z * 2.5);
      _look.set(c.pos.x + c.forward.x * 4, aheadY + (hoverMode ? 1.4 : 0.12), c.pos.z + c.forward.z * 4);
      c.group.lookAt(_look);

      // Realistic chassis nose-dive under braking + shudder when EMP-locked
      const accel = (c.currentSpeed - prevSpeed) / Math.max(0.001, dt);
      const targetPitch = THREE.MathUtils.clamp(-accel * 0.0045, -0.14, 0.10);
      c.pitchBias += (targetPitch - c.pitchBias) * Math.min(1, dt * 10);
      c.rollBias *= Math.exp(-dt * 5.0);
      const shudder = (c.stunTimer > 0) ? Math.sin(nowSec * 52 + i * 2.1) * 0.028 : 0;
      c.chassis.rotation.set(c.pitchBias + shudder, 0, c.rollBias + shudder * 0.8);

      // Wheels spin proportionally to speed — visibly LOCK UP when stunned or mag-locked!
      const wheelLocked = c.stunTimer > 0 || (c.slowTimer > 0 && c.slowFactor <= 0.18);
      if (!wheelLocked) {
        for (const w of c.wheels) w.rotation.x += c.currentSpeed * dt * 1.4;
      }

      // Brake lights flare bright red whenever slowed/braking/stopped
      const braking = c.slowTimer > 0 || c.stunTimer > 0 || accel < -4.0;
      c.tailGlowMat.emissive.setHex(braking ? 0xff2200 : 0x550800);
      c.tailGlowMat.emissiveIntensity = braking ? 3.2 : 0.9;

      // Skid dust & brake sparks when decelerating / skidding / tethered
      if (!hoverMode && (c.slowTimer > 0 || c.stunTimer > 0) && (c.currentSpeed > 1.2 || c.tetherVel.lengthSq() > 0.6)) {
        c.skidClock += dt;
        if (c.skidClock >= 0.055) {
          c.skidClock = 0;
          const rx = -c.forward.z, rz = c.forward.x;
          const side = (Math.random() > 0.5 ? 1 : -1) * 1.35;
          spawnSkidPuff(
            c.pos.x - c.forward.x * 1.8 + rx * side,
            c.pos.y + 0.45,
            c.pos.z - c.forward.z * 1.8 + rz * side,
            (Math.random() - 0.5) * 2.2 - c.forward.x * 2.0,
            1.6 + Math.random() * 1.8,
            (Math.random() - 0.5) * 2.2 - c.forward.z * 2.0,
            0.85 + Math.random() * 0.55,
            0.52
          );
        }
      }

      // Floating speed bar (cleanly billboarded to camera if provided, NO awkward rotation spin!)
      const speedPct = THREE.MathUtils.clamp(c.currentSpeed / c.baseSpeed, 0.0, 1.0);
      c.barFill.scale.x = Math.max(0.03, speedPct);
      c.barFill.position.x = -(1 - Math.max(0.03, speedPct)) * 1.6;
      const isStopped = speedPct <= 0.06;
      c.barFillMat.color.setHex(
        isStopped ? 0xff5a36 :
        speedPct < 0.55 ? 0x38e8ff :
        speedPct < 0.85 ? 0xffa630 : 0x4de88c
      );
      if (cameraPos) {
        c.barBg.lookAt(cameraPos);
      } else {
        c.barBg.rotation.set(0, 0, 0);
      }

      // Subtle pulsing ground electromagnetic ring when slowed/locked
      c.lockRing.visible = c.slowTimer > 0 || c.stunTimer > 0;
      if (c.lockRing.visible) {
        const pulse = 0.92 + 0.14 * Math.sin(nowSec * 12 + i);
        c.lockRing.scale.setScalar(pulse);
        c.lockMat.color.setHex(isStopped ? 0xff5a22 : 0x38e8ff);
        c.lockMat.opacity = isStopped ? 0.85 : 0.55;
      }
      c.paintMat.emissive.setHex(c.hitFlash > 0 ? 0xff4411 : 0x000000);
    }

    // Update skid smoke / dust puffs
    for (let i = 0; i < SKID_MAX; i++) {
      const p = skidParticles[i];
      if (p.life > 0) {
        p.life -= dt;
        p.pos.addScaledVector(p.vel, dt);
        p.vel.y += 0.6 * dt;
        p.vel.multiplyScalar(Math.exp(-dt * 2.5));
        const u = Math.max(0, p.life / p.maxLife);
        const s = p.scale * (0.65 + (1 - u) * 1.25) * Math.min(1, u * 3);
        mDummy.position.copy(p.pos);
        mDummy.rotation.set(u * 2, u * 3, 0);
        mDummy.scale.setScalar(Math.max(0.01, s));
      } else {
        mDummy.position.set(0, -300, 0);
        mDummy.scale.setScalar(0.001);
      }
      mDummy.updateMatrix();
      skidInst.setMatrixAt(i, mDummy.matrix);
    }
    skidInst.instanceMatrix.needsUpdate = true;
  }

  function getSlowedCount() {
    let n = 0;
    for (const c of cars) if (c.phase === "racing" && (c.slowTimer > 0 || c.stunTimer > 0)) n++;
    return n;
  }

  function getStoppedCount() {
    let n = 0;
    for (const c of cars) {
      if (c.phase === "grabbed" || (c.phase === "racing" && (c.currentSpeed / c.baseSpeed) <= 0.08 && (c.slowTimer > 0 || c.stunTimer > 0))) {
        n++;
      }
    }
    return n;
  }

  return {
    cars,
    getTrackStateAtU,
    applySlow,
    applyStun,
    applyTetherPull,
    wreckCar,
    pickClosestCar,
    update,
    getSlowedCount,
    getStoppedCount,
    getCarSummaries: () => cars.map(c => {
      const pct = c.phase === "wrecked" ? 0 : c.phase === "grabbed" ? 0 : Math.round((c.currentSpeed / c.baseSpeed) * 100);
      const state =
        c.phase === "wrecked" ? "WRECKED" :
        c.phase === "grabbed" ? "CLAMPED" :
        (c.stunTimer > 0 || (pct <= 6 && c.slowTimer > 0)) ? "STOPPED" :
        (c.slowTimer > 0) ? (c.slowReason || "SLOWED") : "RACING";
      return { id: c.id + 1, pct, state };
    }),
    getStats: () => ({ slowedNow: getSlowedCount(), stoppedNow: getStoppedCount(), totalSlowHits, totalWrecks })
  };
}
