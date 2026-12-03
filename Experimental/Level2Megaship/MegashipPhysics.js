import * as THREE from "three";

/*==========================================================================================================================================
  LEVEL 2 — REAL 6-DOF RIGID-BODY FALLING & IMPACT-TORQUE PHYSICS ENGINE
  NO RANDOM TURNING! Every roll, pitch, and yaw of the 1.44 km megaship is caused by REAL physical forces & torques:
    - τ = r × J  from off-center explosions, debris/asteroid collisions, and asymmetric thruster blowouts
    - Real atmospheric descent altitude (62 km -> 2 km) with exponential air density ρ(h), fall velocity, aero drag, & re-entry heating
    - Exact ship-local effective gravity vector g_local = q^-1 * g_world so interior cargo & racers react to every real physical impact!
==========================================================================================================================================*/

export function createMegashipPhysics() {
  // Principal moments of inertia for a 1.44 km × 290 m capital space station (scaled to intuitive impulse units)
  // Rolling around Z (longitudinal spine) has lower inertia than pitching around X or yawing around Y!
  const invInertia = new THREE.Vector3(1 / 1900, 1 / 2200, 1 / 620);

  const state = {
    regime: "atmosphere", // "atmosphere" (Real falling descent!) | "space" (Orbital drift + asteroid collisions!)
    altitudeM: 46000, // Starts at 46 km Stratosphere dropping rapidly into dense atmosphere & clouds!
    fallSpeedMps: 295, // Real downward fall speed (m/s)
    machNumber: 4.8,
    airDensity: 0.015,
    reentryHeat: 0.85, // 0..1 intensity of incandescent plasma bow-shockwave

    // True 3D rigid-body orientation & angular velocity (rad/s) in ship-local axes
    quaternion: new THREE.Quaternion(),
    euler: new THREE.Euler(0, 0, 0, "YXZ"),
    angVel: new THREE.Vector3(0, 0, 0),

    // Asymmetric damaged thruster torque (when an engine nacelle blows out!)
    asymmetricTorque: new THREE.Vector3(0, 0, 0),
    asymmetricTimer: 0,

    // Optional damaged emergency RCS stabilizer (damps runaway spin so ship settles at dramatic 35°–90° tilts instead of 300 rpm)
    rcsDamper: true,

    // Telemetry for the user HUD so they ALWAYS know WHAT physical event caused the ship to turn!
    lastCause: "INITIAL ORBITAL ENTRY — STRUCTURAL INTEGRITY CRITICAL",
    lastCauseAge: 0,
    lastTorqueMag: 0,
    impactJolt: 0,
  };

  // Scratch vectors to avoid per-frame allocations
  const _r = new THREE.Vector3();
  const _f = new THREE.Vector3();
  const _tau = new THREE.Vector3();
  const _dq = new THREE.Quaternion();
  const _invQ = new THREE.Quaternion();
  const _gWorld = new THREE.Vector3();
  const _gLocal = new THREE.Vector3();

  /**
   * Apply a REAL physical off-center force impulse at ship-local hit point `localPos` with force `localImpulse`!
   * Computes exact cross-product torque τ = r × J and updates rigid-body angular velocity ω += I^-1 * τ.
   */
  function applyPhysicalImpulse(localPos, localImpulse, causeLabel = "HULL IMPACT") {
    _r.copy(localPos);
    _f.copy(localImpulse);
    _tau.crossVectors(_r, _f);

    // Apply angular velocity delta: Δω = I^-1 * τ
    const dwx = _tau.x * invInertia.x * 0.0018;
    const dwy = _tau.y * invInertia.y * 0.0018;
    const dwz = _tau.z * invInertia.z * 0.0018;

    state.angVel.x = THREE.MathUtils.clamp(state.angVel.x + dwx, -0.75, 0.75);
    state.angVel.y = THREE.MathUtils.clamp(state.angVel.y + dwy, -0.45, 0.45);
    state.angVel.z = THREE.MathUtils.clamp(state.angVel.z + dwz, -1.25, 1.25);

    const rollDegPerSec = Math.round(THREE.MathUtils.radToDeg(dwz));
    const pitchDegPerSec = Math.round(THREE.MathUtils.radToDeg(dwx));
    state.lastTorqueMag = _tau.length();
    state.lastCause = `${causeLabel} → TORQUE (ROLL ${rollDegPerSec >= 0 ? "+" : ""}${rollDegPerSec}°/s, PITCH ${pitchDegPerSec >= 0 ? "+" : ""}${pitchDegPerSec}°/s)`;
    state.lastCauseAge = 0;
    state.impactJolt = Math.min(1.5, state.impactJolt + 0.95);

    return { dwx, dwy, dwz };
  }

  /**
   * Simulate an asymmetric main engine blowout (sustained roll + nose-down torque for several seconds!)
   */
  function triggerThrusterBlowout(side = 1) {
    // Blowout on starboard (+X) creates sustained negative roll torque + slight nose pitch
    state.asymmetricTorque.set(-0.08, side * 0.05, -side * 0.34);
    state.asymmetricTimer = 5.5;
    // Plus immediate detonation shock impulse at the nacelle!
    applyPhysicalImpulse(
      new THREE.Vector3(side * 125, 8, -320),
      new THREE.Vector3(-side * 180, -950, 220),
      side > 0 ? "STARBOARD ENGINE NACELLE BLOWOUT" : "PORT THRUSTER MANIFOLD EXPLOSION"
    );
  }

  function resetOrbitalDrop() {
    state.altitudeM = 58000;
    state.fallSpeedMps = 340;
    state.quaternion.identity();
    state.angVel.set(0, 0, 0);
    state.asymmetricTimer = 0;
    state.asymmetricTorque.set(0, 0, 0);
    state.lastCause = "ORBITAL DROP RESET — ALTITUDE 58.0 KM (MESOSPHERE ENTRY)";
    state.lastCauseAge = 0;
  }

  function setRegime(regime) {
    state.regime = regime === "space" ? "space" : "atmosphere";
    if (state.regime === "space") {
      state.altitudeM = 410000; // 410 km Low Earth Orbit
      state.fallSpeedMps = 0;
      state.reentryHeat = 0;
      state.lastCause = "LOW EARTH ORBIT (410 KM) — ZERO-G COLLISION TORQUE PHYSICS";
    } else {
      if (state.altitudeM > 70000 || state.altitudeM < 5000) state.altitudeM = 46000;
      state.fallSpeedMps = 310;
      state.lastCause = "EARTH ATMOSPHERIC RE-ENTRY — REAL FALLING & IMPACT TORQUE";
    }
    state.lastCauseAge = 0;
  }

  function update(dt, elapsed) {
    const step = Math.min(0.05, dt);
    state.lastCauseAge += step;
    state.impactJolt = Math.max(0, state.impactJolt - step * 1.4);

    if (state.regime === "atmosphere") {
      // Exponential atmospheric density ρ(h) = exp(-h / 8500m)
      state.airDensity = Math.exp(-Math.max(0, state.altitudeM) / 9200);
      // Gravity accelerates downward, thick lower-altitude air drag slows terminal velocity realistically
      const dragDecel = state.airDensity * state.fallSpeedMps * state.fallSpeedMps * 0.0011;
      state.fallSpeedMps = THREE.MathUtils.clamp(state.fallSpeedMps + (9.81 - dragDecel) * step * 6, 135, 420);
      state.altitudeM -= state.fallSpeedMps * step * 2.4; // slightly compressed vertical scale so user sees full atmosphere descent!

      // Seamless orbital drop loop when reaching low coastal cloud deck (1,800m -> loops cleanly back to 58 km!)
      if (state.altitudeM < 1800) {
        state.altitudeM = 58000;
        state.fallSpeedMps = 350;
        state.lastCause = "NEW RE-ENTRY PHASE — ALTITUDE 58.0 KM";
        state.lastCauseAge = 0;
      }

      // Mach & thermal plasma glow (hottest during high-altitude supersonic entry 48km -> 14km!)
      state.machNumber = (state.fallSpeedMps / 300) * (1.2 + (state.altitudeM / 48000) * 6.5);
      const heatCurve = Math.sin(THREE.MathUtils.clamp((state.altitudeM - 6000) / 48000, 0, 1) * Math.PI);
      state.reentryHeat = THREE.MathUtils.clamp(heatCurve * 1.15, 0.08, 1.0);
    } else {
      state.airDensity = 0;
      state.machNumber = 0;
      state.reentryHeat = 0;
    }

    // Apply sustained asymmetric thruster blowout torque if active
    if (state.asymmetricTimer > 0) {
      state.asymmetricTimer -= step;
      state.angVel.addScaledVector(state.asymmetricTorque, step);
    }

    // Aerodynamic damping in thick atmosphere OR damaged emergency RCS gyro damper (prevents nauseating infinite 200 rpm spin)
    const dampRate = state.rcsDamper
      ? state.regime === "atmosphere"
        ? 0.42 + state.airDensity * 0.55
        : 0.28
      : state.regime === "atmosphere"
        ? 0.08 + state.airDensity * 0.14
        : 0.015;
    state.angVel.multiplyScalar(Math.exp(-dampRate * step));

    // Integrate true quaternion rotation: q(t+dt) = q(t) * exp(0.5 * ω * dt)
    const omegaMag = state.angVel.length();
    if (omegaMag > 1e-5) {
      _dq.setFromAxisAngle(
        new THREE.Vector3(state.angVel.x / omegaMag, state.angVel.y / omegaMag, state.angVel.z / omegaMag),
        omegaMag * step
      );
      state.quaternion.multiply(_dq).normalize();
    }

    // Keep pitch within realistic readable limits (-38°..+38°) while allowing FULL 360° roll (-180°..+180° — including 40° & 90° wall-runs!)
    state.euler.setFromQuaternion(state.quaternion, "YXZ");
    if (Math.abs(state.euler.x) > 0.66) {
      state.euler.x = Math.sign(state.euler.x) * 0.66;
      state.angVel.x *= -0.35;
      state.quaternion.setFromEuler(state.euler);
    }

    // Compute exact ship-local effective gravity vector (g_local = q^-1 * g_world)!
    // In atmosphere: strong gravity + aerodynamic deceleration feel (~18 m/s² so loose cargo tumbles dramatically onto walls at 40°/90°!)
    // In space: micro-gravity (0.8 m/s²) so objects float & drift freely!
    const gMag = state.regime === "atmosphere" ? 18.5 : 0.8;
    _gWorld.set(0, -gMag, 0);
    _invQ.copy(state.quaternion).invert();
    _gLocal.copy(_gWorld).applyQuaternion(_invQ);

    // Subtle high-frequency aerodynamic structural shudder when plunging through thick re-entry shockwave
    const shudder =
      state.regime === "atmosphere"
        ? (0.002 + state.reentryHeat * 0.004) * Math.sin(elapsed * 24)
        : 0;

    return {
      regime: state.regime,
      quaternion: state.quaternion,
      shudder,
      gLocal: _gLocal.clone(),
      altitudeM: state.altitudeM,
      fallSpeedMps: state.fallSpeedMps,
      machNumber: state.machNumber,
      reentryHeat: state.reentryHeat,
      rollDeg: Math.round(THREE.MathUtils.radToDeg(state.euler.z)),
      pitchDeg: Math.round(THREE.MathUtils.radToDeg(state.euler.x)),
      rollRateDeg: Math.round(THREE.MathUtils.radToDeg(state.angVel.z)),
      lastCause: state.lastCause,
      impactJolt: state.impactJolt,
      rcsDamper: state.rcsDamper,
    };
  }

  return {
    state,
    applyPhysicalImpulse,
    triggerThrusterBlowout,
    resetOrbitalDrop,
    setRegime,
    setRcsDamper: (on) => (state.rcsDamper = Boolean(on)),
    update,
  };
}
