import * as THREE from "three";
import { createSciFiCrateTexture } from "./ProceduralSciFiTextures.js";
import {
  buildNavigationAdjacency,
  HULL_IMPACT_ZONES,
  STATION_NODES,
  STATION_SEGMENTS,
} from "./StationGraphLayout.js";

/*==========================================================================================================================================
  LEVEL 2 — REAL IMPACT-DRIVEN CHAOS, BRANCHING AI RACERS, COLLISION DEBRIS & DECOMPRESSION SIM
  - NO FAKE RANDOM TURNING: Every roll & pitch of the 1.44 km megaship is driven by real physical collisions, off-center explosions & thruster blowouts!
  - 12 Simulated AI Sci-Fi Racers navigating the full branching Space Station graph (T-Junctions, Cargo Wing, Fusion Engine Bay, Panoramic Decks, Labs!)
  - 28 Colliding Asteroids & Blazing Falling Station Debris Fragments physically slamming into specific wings & generating real τ = r × J torque!
  - 64 Loose Cargo Crates & Drums obeying real ship-frame gravity g_local + Space Decompression vacuum suction out the shattered Starboard Deck!
  - 10 Proximity-Activated Circular Airlocks cycling dynamically for AI racers AND your Unreal WASD free-fly camera!
==========================================================================================================================================*/

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createParticleTexture(kind) {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  if (kind === "fire") {
    g.addColorStop(0, "rgba(255,254,225,1)");
    g.addColorStop(0.32, "rgba(255,148,38,0.92)");
    g.addColorStop(0.68, "rgba(205,42,16,0.52)");
    g.addColorStop(1, "rgba(40,14,10,0)");
  } else if (kind === "air") {
    g.addColorStop(0, "rgba(225,246,255,0.88)");
    g.addColorStop(0.5, "rgba(150,215,255,0.4)");
    g.addColorStop(1, "rgba(110,185,255,0)");
  } else {
    g.addColorStop(0, "rgba(255,248,200,1)");
    g.addColorStop(0.4, "rgba(255,180,60,0.86)");
    g.addColorStop(1, "rgba(255,95,20,0)");
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSciFiRacerMesh(bodyHex, glowHex, sharedMats) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyHex, roughness: 0.24, metalness: 0.72 });
  const glowMat = new THREE.MeshStandardMaterial({
    color: glowHex,
    emissive: new THREE.Color(glowHex),
    emissiveIntensity: 4.5,
    roughness: 0.15,
  });

  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.75, 5.2), bodyMat);
  hull.position.set(0, 0.8, 0);
  g.add(hull);

  const nose = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.45, 2.0), bodyMat);
  nose.position.set(0, 0.65, 3.0);
  g.add(nose);

  for (const s of [-1, 1]) {
    const pod = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.65, 3.8), sharedMats.darkChassis);
    pod.position.set(s * 1.35, 0.7, -0.35);
    g.add(pod);
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 0.6, 10), glowMat);
    nozzle.rotation.x = Math.PI / 2;
    nozzle.position.set(s * 0.96, 0.8, -2.75);
    g.add(nozzle);
    const headlight = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.18, 0.15), sharedMats.headlight);
    headlight.position.set(s * 0.7, 0.75, 3.9);
    g.add(headlight);
  }

  const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.5, 2.2), sharedMats.canopy);
  canopy.position.set(0, 1.25, 0.15);
  g.add(canopy);

  const dorsal = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 4.1), glowMat);
  dorsal.position.set(0, 1.22, -0.45);
  g.add(dorsal);

  return g;
}

export function createMegashipChaosSim(megaship, physics) {
  const simRoot = new THREE.Group();
  simRoot.name = "StationInteriorChaosSim";
  megaship.root.add(simRoot);

  // Exterior colliding debris / blazing falling station chunks / space asteroids!
  const exteriorDebrisRoot = new THREE.Group();
  exteriorDebrisRoot.name = "CollidingDebrisAndAsteroids";

  const rng = mulberry32(202611);
  const fireTex = createParticleTexture("fire");
  const airTex = createParticleTexture("air");
  const sparkTex = createParticleTexture("spark");

  const sharedMats = {
    darkChassis: new THREE.MeshStandardMaterial({ color: "#191e26", roughness: 0.42, metalness: 0.82 }),
    canopy: new THREE.MeshStandardMaterial({ color: "#0b1522", roughness: 0.1, metalness: 0.92 }),
    headlight: new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#e6f6ff", emissiveIntensity: 4.5 }),
    asteroidRock: new THREE.MeshStandardMaterial({ color: "#6a635c", roughness: 0.92, metalness: 0.08 }),
    burningHullChunk: new THREE.MeshStandardMaterial({
      color: "#3d332e",
      emissive: "#ff5a14",
      emissiveIntensity: 1.8,
      roughness: 0.65,
      metalness: 0.55,
    }),
  };

  const crateMats = [
    new THREE.MeshStandardMaterial({ map: createSciFiCrateTexture("#e0711f"), roughness: 0.55, metalness: 0.44 }),
    new THREE.MeshStandardMaterial({ map: createSciFiCrateTexture("#0ea5e9"), roughness: 0.55, metalness: 0.44 }),
    new THREE.MeshStandardMaterial({ map: createSciFiCrateTexture("#eab308"), roughness: 0.55, metalness: 0.44 }),
  ];

  // ── 1. 64 Loose Rigid-Body Cargo Crates & Fuel Drums Distributed Across ALL Sectors & Wings! ──
  const cargoGeoBox = new THREE.BoxGeometry(2.6, 2.3, 3.4);
  const cargoGeoDrum = new THREE.CylinderGeometry(1.0, 1.0, 2.4, 10);
  const cargoItems = [];

  for (let i = 0; i < 68; i++) {
    const seg =
      i >= 64
        ? STATION_SEGMENTS.find((s) => s.id === "seg_obs_r1")
        : STATION_SEGMENTS[i % STATION_SEGMENTS.length];
    const nA = STATION_NODES[seg.from];
    const nB = STATION_NODES[seg.to];
    const t = 0.15 + rng() * 0.7;
    const cx = THREE.MathUtils.lerp(nA.x, nB.x, t);
    const cz = THREE.MathUtils.lerp(nA.z, nB.z, t);
    const dx = nB.x - nA.x;
    const dz = nB.z - nA.z;
    const segLen = Math.hypot(dx, dz);
    const dirX = dx / Math.max(1, segLen);
    const dirZ = dz / Math.max(1, segLen);
    const rightX = dirZ;
    const rightZ = -dirX;

    const latOffset = (rng() - 0.5) * (seg.width * 0.58);
    const x = cx + rightX * latOffset;
    const z = cz + rightZ * latOffset;
    const y = 1.4 + rng() * 3.0;

    const isDrum = i % 4 === 0;
    const mesh = new THREE.Mesh(isDrum ? cargoGeoDrum : cargoGeoBox, crateMats[i % crateMats.length]);
    mesh.position.set(x, y, z);
    simRoot.add(mesh);

    cargoItems.push({
      mesh,
      seg,
      nA,
      nB,
      segLen,
      dirX,
      dirZ,
      rightX,
      rightZ,
      halfW: seg.width * 0.46,
      maxH: seg.height - 1.5,
      halfR: isDrum ? 1.2 : 1.45,
      x,
      y,
      z,
      vx: 0,
      vy: 0,
      vz: 0,
      rx: rng() * 3,
      ry: rng() * 3,
      rz: rng() * 3,
      vrx: (rng() - 0.5) * 0.8,
      vry: (rng() - 0.5) * 0.8,
      vrz: (rng() - 0.5) * 0.8,
      suckedOut: false,
    });
  }

  // ── 2. 12 Simulated AI Sci-Fi Racers Navigating the Full Branching Space Station Graph! ──
  const adj = buildNavigationAdjacency();
  const racerColors = [
    ["#ef4444", "#ff6b6b"],
    ["#0ea5e9", "#38bdf8"],
    ["#f59e0b", "#fcd34d"],
    ["#10b981", "#34d399"],
    ["#a855f7", "#d8b4fe"],
    ["#f8fafc", "#67e8f9"],
  ];

  const startNodes = [
    "hangar_south",
    "j_aft_split",
    "cargo_south",
    "engine_south",
    "spine_mid",
    "engine_mid",
    "j_nexus",
    "obs_port_south",
    "obs_stbd_south",
    "j_obs_merge",
    "j_lab_split",
    "lab_stbd_south",
  ];

  const racers = [];
  for (let i = 0; i < 12; i++) {
    const [bHex, gHex] = racerColors[i % racerColors.length];
    const mesh = createSciFiRacerMesh(bHex, gHex, sharedMats);
    simRoot.add(mesh);

    const fromId = startNodes[i % startNodes.length];
    const outs = adj[fromId];
    const pick = outs[Math.floor(rng() * outs.length)];
    const nA = STATION_NODES[fromId];
    const nB = STATION_NODES[pick.to];
    const startT = rng() * 0.65;

    racers.push({
      id: `ai-racer-${i + 1}`,
      mesh,
      fromId,
      toId: pick.to,
      seg: pick.seg,
      t: startT,
      laneOffset: (rng() - 0.5) * 8,
      targetLaneOffset: (rng() - 0.5) * 8,
      speed: 44 + (i % 4) * 7.5,
      x: THREE.MathUtils.lerp(nA.x, nB.x, startT),
      y: 0.45,
      z: THREE.MathUtils.lerp(nA.z, nB.z, startT),
      yaw: 0,
      bankAngle: 0,
    });
  }

  // ── 3. 28 Colliding Asteroids & Burning Station Debris Chunks (Physically Hit Wings & Torque Ship!) ──
  const rockGeo = new THREE.DodecahedronGeometry(1.0, 1);
  const girderGeo = new THREE.BoxGeometry(3.2, 1.4, 9.5);
  const projectiles = [];

  for (let i = 0; i < 28; i++) {
    const isGirder = i % 3 === 0;
    const sc = isGirder ? 2.2 + rng() * 2.8 : 4.5 + rng() * 9.5;
    const mesh = new THREE.Mesh(
      isGirder ? girderGeo : rockGeo,
      isGirder ? sharedMats.burningHullChunk : sharedMats.asteroidRock
    );
    mesh.scale.set(sc, sc * (0.75 + rng() * 0.45), sc * (0.8 + rng() * 0.4));
    exteriorDebrisRoot.add(mesh);

    projectiles.push({
      mesh,
      isGirder,
      scale: sc,
      x: (rng() - 0.5) * 900,
      y: (rng() - 0.5) * 500,
      z: -700 + rng() * 1500,
      vx: (rng() - 0.5) * 65,
      vy: 45 + rng() * 70, // in Atmosphere, loose falling debris rises relative to the heavier plunging station OR strikes it!
      vz: (rng() - 0.5) * 55,
      vrx: (rng() - 0.5) * 2.4,
      vry: (rng() - 0.5) * 2.4,
      targetingZone: null,
    });
  }

  // ── 4. Fireball, Spark & Vacuum Decompression Air-Vortex Particle Systems ──
  const fireCount = 220;
  const firePos = new Float32Array(fireCount * 3);
  const fireVel = Array.from({ length: fireCount }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  const fireGeo = new THREE.BufferGeometry();
  fireGeo.setAttribute("position", new THREE.BufferAttribute(firePos, 3));
  const fireMat = new THREE.PointsMaterial({
    map: fireTex,
    size: 18,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const firePoints = new THREE.Points(fireGeo, fireMat);
  firePoints.frustumCulled = false;
  simRoot.add(firePoints);

  const sparkCount = 240;
  const sparkPos = new Float32Array(sparkCount * 3);
  const sparkVel = Array.from({ length: sparkCount }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
  const sparkMat = new THREE.PointsMaterial({
    map: sparkTex,
    size: 3.4,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
  sparkPoints.frustumCulled = false;
  simRoot.add(sparkPoints);

  // Starboard Panoramic Deck Breach point (seg_obs_r1 around x = +98, y = 7.5, z = +10)
  const breachPos = new THREE.Vector3(98, 7.5, 10);
  const airCount = 160;
  const airPos = new Float32Array(airCount * 3);
  const airMeta = Array.from({ length: airCount }, (_, i) => ({
    phase: (i / airCount) % 1,
    speed: 0.75 + rng() * 0.9,
    startX: 74 + rng() * 14,
    startY: 1.5 + rng() * 11,
    startZ: -38 + rng() * 96,
  }));
  const airGeo = new THREE.BufferGeometry();
  airGeo.setAttribute("position", new THREE.BufferAttribute(airPos, 3));
  const airMat = new THREE.PointsMaterial({
    map: airTex,
    size: 8.5,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const airPoints = new THREE.Points(airGeo, airMat);
  airPoints.frustumCulled = false;
  simRoot.add(airPoints);

  const blastLight = new THREE.PointLight(0xff7722, 0, 180, 1.3);
  simRoot.add(blastLight);

  // ── Runtime Chaos State ──
  const state = {
    hullBreachActive: false,
    nextCollisionTimer: 3.5, // Periodic real incoming debris/asteroid strikes!
    nextExplosionTimer: 5.5,
    bridgeDetachFrac: 0,
    bridgeSwingRad: 0,
    impactCount: 0,
  };

  function spawnBlastVisuals(x, y, z, power = 1.0) {
    blastLight.position.set(x, y, z);
    blastLight.intensity = 340 * power;

    let fCount = 0;
    for (let i = 0; i < fireCount && fCount < 55; i++) {
      if (fireVel[i].life > 0.08) continue;
      const a = Math.random() * Math.PI * 2;
      const spd = (5 + Math.random() * 18) * power;
      firePos[i * 3] = x + (Math.random() - 0.5) * 4;
      firePos[i * 3 + 1] = y + (Math.random() - 0.5) * 3;
      firePos[i * 3 + 2] = z + (Math.random() - 0.5) * 4;
      fireVel[i] = {
        vx: Math.cos(a) * spd,
        vy: 3 + Math.random() * 14,
        vz: Math.sin(a) * spd,
        life: 0.9 + Math.random() * 0.85,
      };
      fCount++;
    }
    fireGeo.attributes.position.needsUpdate = true;
    fireMat.opacity = 0.96;

    let sCount = 0;
    for (let i = 0; i < sparkCount && sCount < 70; i++) {
      if (sparkVel[i].life > 0.05) continue;
      const a = Math.random() * Math.PI * 2;
      const spd = (12 + Math.random() * 34) * power;
      sparkPos[i * 3] = x;
      sparkPos[i * 3 + 1] = y;
      sparkPos[i * 3 + 2] = z;
      sparkVel[i] = {
        vx: Math.cos(a) * spd,
        vy: 5 + Math.random() * 20,
        vz: Math.sin(a) * spd,
        life: 0.65 + Math.random() * 1.1,
      };
      sCount++;
    }
    sparkGeo.attributes.position.needsUpdate = true;
    sparkMat.opacity = 1.0;

    // Blast shockwave throws nearby cargo crates violently!
    for (const c of cargoItems) {
      if (c.suckedOut) continue;
      const d = Math.hypot(c.x - x, c.y - y, c.z - z);
      if (d < 85) {
        const push = (1 - d / 85) * 28 * power;
        c.vx += ((c.x - x) / Math.max(1, d)) * push;
        c.vy += 8 + push * 0.6;
        c.vz += ((c.z - z) / Math.max(1, d)) * push;
        c.vrx += (Math.random() - 0.5) * 6;
        c.vry += (Math.random() - 0.5) * 6;
      }
    }
  }

  /**
   * Launch a REAL visible giant colliding object (burning hull fragment or space asteroid) aimed at a specific wing!
   * When it physically reaches the hull hitbox, it explodes and applies REAL torque τ = r × J to the megaship!
   */
  function launchImpactOnZone(zoneId = null) {
    const zone =
      HULL_IMPACT_ZONES.find((z) => z.id === zoneId) ||
      HULL_IMPACT_ZONES[Math.floor(Math.random() * HULL_IMPACT_ZONES.length)];

    // Pick a striker projectile and launch it directly on a visible intercept trajectory toward that wing!
    const p = projectiles[state.impactCount % 6];
    const sideSign = zone.x >= 0 ? 1 : -1;
    p.x = zone.x + sideSign * 210;
    p.y = zone.y + (physics.state.regime === "atmosphere" ? -145 : 70);
    p.z = zone.z + (Math.random() - 0.5) * 90;

    const toTarget = new THREE.Vector3(zone.x - p.x, zone.y - p.y, zone.z - p.z).normalize();
    const speed = 215;
    p.vx = toTarget.x * speed;
    p.vy = toTarget.y * speed;
    p.vz = toTarget.z * speed;
    p.targetingZone = zone;
    p.mesh.scale.setScalar(11.5);
    state.impactCount++;
  }

  /**
   * Trigger an immediate off-center explosion inside a wing that physically torques & rolls the whole megaship!
   */
  function triggerWingExplosion(zoneId = null) {
    const zone =
      HULL_IMPACT_ZONES.find((z) => z.id === zoneId) ||
      HULL_IMPACT_ZONES[Math.floor(Math.random() * HULL_IMPACT_ZONES.length)];

    spawnBlastVisuals(zone.x, zone.y + 4, zone.z, 1.35);

    // Physical blast force pushes UP/DOWN & INWARD on that wing -> REAL torque τ = r × F rolls & pitches the megaship!
    const sideSign = zone.x >= 0 ? 1 : -1;
    const impulse = new THREE.Vector3(
      -sideSign * 380,
      sideSign * -1450, // heavy vertical kick on Port or Starboard wing creates massive realistic 40°-90° roll torque!
      (Math.random() - 0.5) * 400
    );
    physics.applyPhysicalImpulse(
      new THREE.Vector3(zone.x, zone.y, zone.z),
      impulse,
      `EXPLOSION AT ${zone.name.toUpperCase()}`
    );
  }

  function setHullBreach(on) {
    state.hullBreachActive = Boolean(on);
    megaship.breachableGlasses.forEach((pane) => {
      pane.visible = !state.hullBreachActive;
    });
    if (state.hullBreachActive) {
      spawnBlastVisuals(breachPos.x - 4, breachPos.y, breachPos.z, 1.15);
      // Explosive decompression jet pushes sideways on the starboard deck -> real physical torque!
      physics.applyPhysicalImpulse(
        breachPos.clone(),
        new THREE.Vector3(-420, -680, 0),
        "STARBOARD PANORAMIC HULL BREACH DECOMPRESSION"
      );
    } else {
      // Recall sucked-out cargo back into Starboard Observation Gallery
      cargoItems.forEach((c) => {
        if (c.suckedOut) {
          c.suckedOut = false;
          c.x = 85 + (Math.random() - 0.5) * 10;
          c.y = 3;
          c.z = 10 + (Math.random() - 0.5) * 40;
          c.vx = c.vy = c.vz = 0;
        }
      });
    }
  }

  function update(dt, elapsed, physOut, cameraWorldPos) {
    const step = Math.min(0.05, dt);
    blastLight.intensity = Math.max(0, blastLight.intensity - step * 320);

    // ── 1. Animate Colossal Fusion Reactor Core Rings inside Starboard Engine Bay! ──
    megaship.reactorRings.forEach((ring, idx) => {
      ring.rotation.z += step * (idx % 2 === 0 ? 1.45 : -1.85);
      ring.rotation.x += step * (idx % 3 === 0 ? 0.45 : -0.32);
    });

    // Flicker sector lights during heavy re-entry impacts!
    megaship.sectorLights.forEach((sl, idx) => {
      const flicker =
        physOut.impactJolt > 0.25 || sl.zone === "connector"
          ? 0.55 + 0.45 * Math.abs(Math.sin(elapsed * (16 + idx)))
          : 1.0;
      sl.light.intensity = sl.baseIntensity * flicker;
    });

    // ── 2. Detaching & Swinging Exposed Transfer Bridge (Responds to REAL Impact Jolts & Roll!) ──
    if (megaship.detachBridge) {
      const targetDetach = Math.max(0, Math.sin(elapsed * 0.35)) * (0.45 + physOut.impactJolt * 0.75);
      state.bridgeDetachFrac += (Math.min(1, targetDetach) - state.bridgeDetachFrac) * Math.min(1, step * 2.4);
      const bp = megaship.detachBridge.basePos;
      megaship.detachBridge.group.position.set(
        bp.x + state.bridgeDetachFrac * 11.5,
        bp.y - state.bridgeDetachFrac * 3.8,
        bp.z
      );
      megaship.detachBridge.group.rotation.z = state.bridgeDetachFrac * 0.22;
    }

    if (megaship.swingBridge) {
      const swingTarget =
        Math.sin(elapsed * 1.1) * (0.18 + physOut.impactJolt * 0.25) - physOut.rollRateDeg * 0.004;
      state.bridgeSwingRad += (swingTarget - state.bridgeSwingRad) * Math.min(1, step * 3.0);
      const sp = megaship.swingBridge.basePos;
      megaship.swingBridge.group.rotation.z = state.bridgeSwingRad;
      megaship.swingBridge.group.position.set(
        sp.x + Math.sin(state.bridgeSwingRad) * 14,
        sp.y - (1 - Math.cos(state.bridgeSwingRad)) * 8,
        sp.z
      );
    }

    // ── 3. Periodic Real Incoming Colliding Debris / Asteroid Strikes & Wing Explosions! ──
    state.nextCollisionTimer -= step;
    if (state.nextCollisionTimer <= 0) {
      launchImpactOnZone();
      state.nextCollisionTimer = physOut.regime === "atmosphere" ? 5.2 + Math.random() * 3.5 : 4.5 + Math.random() * 3.0;
    }

    state.nextExplosionTimer -= step;
    if (state.nextExplosionTimer <= 0) {
      if (physOut.regime === "atmosphere") {
        triggerWingExplosion();
      }
      state.nextExplosionTimer = 7.5 + Math.random() * 4.5;
    }

    // ── 4. Update 28 Colliding Asteroids & Burning Falling Station Debris! ──
    for (const p of projectiles) {
      p.x += p.vx * step;
      p.y += p.vy * step;
      p.z += p.vz * step;
      p.mesh.rotation.x += p.vrx * step;
      p.mesh.rotation.y += p.vry * step;

      if (p.targetingZone) {
        const tz = p.targetingZone;
        const dist = Math.hypot(p.x - tz.x, p.y - tz.y, p.z - tz.z);
        if (dist < 28) {
          // PHYSICAL COLLISION!! Explosion + Real Off-Center Rigid-Body Torque τ = r × J!
          spawnBlastVisuals(tz.x, tz.y + 4, tz.z, 1.5);
          const impactImpulse = new THREE.Vector3(p.vx * 5.2, p.vy * 9.5, p.vz * 3.5);
          const objType = physics.state.regime === "space" ? "ASTEROID STRIKE" : "FALLING DEBRIS COLLISION";
          physics.applyPhysicalImpulse(
            new THREE.Vector3(tz.x, tz.y, tz.z),
            impactImpulse,
            `${objType} ON ${tz.name.toUpperCase()}`
          );
          p.targetingZone = null;
          p.x = (Math.random() - 0.5) * 900;
          p.y = -320;
          p.z = -500 + Math.random() * 1100;
          p.vx = (Math.random() - 0.5) * 60;
          p.vy = 60 + Math.random() * 80;
          p.vz = (Math.random() - 0.5) * 50;
          p.mesh.scale.setScalar(p.scale);
        }
      } else {
        // Ambient asteroids / upward-streaming falling wreckage around the hull
        if (p.y > 460 || p.y < -480 || Math.abs(p.x) > 760 || Math.abs(p.z) > 1050) {
          const side = Math.random() > 0.5 ? 1 : -1;
          p.x = side * (160 + Math.random() * 440);
          p.y = physics.state.regime === "atmosphere" ? -380 : (Math.random() - 0.5) * 320;
          p.z = -620 + Math.random() * 1380;
          p.vx = physics.state.regime === "space" ? -side * (30 + Math.random() * 40) : (Math.random() - 0.5) * 40;
          p.vy = physics.state.regime === "atmosphere" ? 95 + Math.random() * 115 : (Math.random() - 0.5) * 20;
        }
      }
      p.mesh.position.set(p.x, p.y, p.z);
    }

    // ── 5. 12 Simulated AI Sci-Fi Racers Navigating Branching Splits & T-Junctions! ──
    const rollRad = Math.atan2(physOut.gLocal.x, Math.max(0.1, -physOut.gLocal.y));
    for (const r of racers) {
      const nA = STATION_NODES[r.fromId];
      const nB = STATION_NODES[r.toId];
      const segLen = Math.max(10, Math.hypot(nB.x - nA.x, nB.z - nA.z));
      r.t += (r.speed * step) / segLen;

      if (r.t >= 1.0) {
        r.t = 0;
        r.fromId = r.toId;
        let outs = adj[r.fromId];
        if (!outs || outs.length === 0) {
          // Reached Forward Escape Launch Bay -> loop cleanly back into Aft Docking Hangar!
          r.fromId = "hangar_south";
          outs = adj[r.fromId];
        }
        // Choose forward-progressing or cross-junction branch dynamically!
        const nextPick = outs[Math.floor(Math.random() * outs.length)];
        r.toId = nextPick.to;
        r.seg = nextPick.seg;
        r.targetLaneOffset = (Math.random() - 0.5) * Math.min(12, r.seg.width * 0.45);
      }

      const curA = STATION_NODES[r.fromId];
      const curB = STATION_NODES[r.toId];
      const dx = curB.x - curA.x;
      const dz = curB.z - curA.z;
      const len = Math.max(1, Math.hypot(dx, dz));
      const rightX = dz / len;
      const rightZ = -dx / len;

      r.laneOffset += (r.targetLaneOffset - r.laneOffset) * Math.min(1, step * 2.5);
      r.x = THREE.MathUtils.lerp(curA.x, curB.x, r.t) + rightX * r.laneOffset;
      r.z = THREE.MathUtils.lerp(curA.z, curB.z, r.t) + rightZ * r.laneOffset;

      // Ride up slightly onto lower corridor wall when real impact torque rolls the station past 45°!
      const tiltAbs = Math.abs(rollRad);
      const targetY = tiltAbs > 0.7 ? 1.5 + Math.min(3.5, (tiltAbs - 0.7) * 4.2) : 0.48;
      r.y += (targetY - r.y) * Math.min(1, step * 4);

      const targetYaw = Math.atan2(dx, dz);
      r.yaw = targetYaw;
      r.bankAngle += (THREE.MathUtils.clamp(rollRad * 0.85, -1.35, 1.35) - r.bankAngle) * Math.min(1, step * 4);

      r.mesh.position.set(r.x, r.y, r.z);
      r.mesh.rotation.order = "YXZ";
      r.mesh.rotation.y = r.yaw;
      r.mesh.rotation.z = r.bankAngle;
    }

    // ── 6. 10 Proximity-Activated Circular Airlock Blast Doors Across ALL Wings & Junctions! ──
    const camLocal = cameraWorldPos.clone();
    megaship.root.worldToLocal(camLocal);

    for (const door of megaship.airlocks) {
      let triggered = false;
      for (const r of racers) {
        if (Math.hypot(r.x - door.localPos.x, r.z - door.localPos.z) < 48) {
          triggered = true;
          break;
        }
      }
      if (!triggered && Math.hypot(camLocal.x - door.localPos.x, camLocal.z - door.localPos.z) < 34) {
        triggered = true;
      }

      door.targetOpen = triggered ? 1 : 0;
      door.openAmount += (door.targetOpen - door.openAmount) * Math.min(1, step * 5.2);

      const slide = door.openAmount * (door.openR + 1.4);
      door.leftLeaf.position.x = -door.leafW * 0.5 - slide;
      door.rightLeaf.position.x = door.leafW * 0.5 + slide;
      door.collarMesh.rotation.z = door.openAmount * Math.PI * 0.65;

      if (door.openAmount > 0.72) {
        door.statusMat.color.setHex(0x34d399);
        door.statusMat.emissive.setHex(0x10b981);
      } else if (door.openAmount > 0.12) {
        door.statusMat.color.setHex(0xfbbf24);
        door.statusMat.emissive.setHex(0xf59e0b);
      } else {
        door.statusMat.color.setHex(0xff3b30);
        door.statusMat.emissive.setHex(0xff2a20);
      }
    }

    // ── 7. 64 Loose Cargo Crates & Drums Obeying REAL Ship-Local Gravity + Space Decompression Suction! ──
    const gx = physOut.gLocal.x;
    const gy = physOut.gLocal.y;
    const gz = physOut.gLocal.z;
    const isSpace = physOut.regime === "space";

    for (const c of cargoItems) {
      if (c.suckedOut) {
        c.x += c.vx * step;
        c.y += c.vy * step;
        c.z += c.vz * step;
        c.rx += c.vrx * step;
        c.ry += c.vry * step;
        if (c.x > 290) {
          // Respawn fresh crate inside Starboard Observation Deck so suction remains active
          c.suckedOut = false;
          c.x = 84 + (Math.random() - 0.5) * 10;
          c.y = 3.5;
          c.z = 10 + (Math.random() - 0.5) * 55;
          c.vx = c.vy = c.vz = 0;
        }
        c.mesh.position.set(c.x, c.y, c.z);
        c.mesh.rotation.set(c.rx, c.ry, c.rz);
        continue;
      }

      c.vx += gx * step;
      c.vy += gy * step;
      c.vz += gz * step;

      // Space Hull Breach Decompression Vortex Suction out the Shattered Starboard Observation Windows!
      const inBreachZone = state.hullBreachActive && Math.abs(c.z - breachPos.z) < 55 && c.x > 66;
      if (state.hullBreachActive) {
        const dx = breachPos.x - c.x;
        const dy = breachPos.y - c.y;
        const dz = breachPos.z - c.z;
        const dist = Math.hypot(dx, dy, dz);
        if (dist < 95) {
          const pull = (isSpace ? 76 : 28) * Math.pow(1 - dist / 95, 1.1);
          c.vx += (dx / Math.max(1, dist)) * pull * step;
          c.vy += (dy / Math.max(1, dist)) * pull * step;
          c.vz += (dz / Math.max(1, dist)) * pull * step;
          c.vrx += 2.0 * step;
          c.vry += 2.2 * step;
          if (isSpace && inBreachZone && c.x > 93) {
            c.suckedOut = true;
            c.vx = 36 + Math.random() * 18;
            c.vy = (Math.random() - 0.5) * 10;
            c.vz = (Math.random() - 0.5) * 10;
            continue;
          }
        }
      }

      const drag = Math.exp(-step * (isSpace ? 0.25 : 0.72));
      c.vx *= drag;
      c.vy *= Math.exp(-step * (isSpace ? 0.25 : 0.4));
      c.vz *= drag;

      c.x += c.vx * step;
      c.y += c.vy * step;
      c.z += c.vz * step;
      c.rx += c.vrx * step;
      c.ry += c.vry * step;
      c.rz += c.vrz * step;

      // Keep cargo bounded inside its corridor cross-section (bouncing off floor, ceiling & side walls!)
      const relX = c.x - c.nA.x;
      const relZ = c.z - c.nA.z;
      const along = relX * c.dirX + relZ * c.dirZ;
      const lateral = relX * c.rightX + relZ * c.rightZ;
      const bounce = isSpace ? 0.62 : 0.32;

      if (c.y < c.halfR) {
        c.y = c.halfR;
        c.vy = Math.abs(c.vy) * bounce;
      } else if (c.y > c.maxH) {
        c.y = c.maxH;
        c.vy = -Math.abs(c.vy) * bounce;
      }

      const maxLat = c.halfW - c.halfR;
      if (Math.abs(lateral) > maxLat && !(isSpace && inBreachZone && lateral > 0)) {
        const clampedLat = Math.sign(lateral) * maxLat;
        const clampedAlong = THREE.MathUtils.clamp(along, 6, c.segLen - 6);
        c.x = c.nA.x + c.dirX * clampedAlong + c.rightX * clampedLat;
        c.z = c.nA.z + c.dirZ * clampedAlong + c.rightZ * clampedLat;
        c.vx *= -bounce;
        c.vz *= -bounce;
      } else if (along < 4 || along > c.segLen - 4) {
        const clampedAlong = THREE.MathUtils.clamp(along, 4, c.segLen - 4);
        c.x = c.nA.x + c.dirX * clampedAlong + c.rightX * lateral;
        c.z = c.nA.z + c.dirZ * clampedAlong + c.rightZ * lateral;
        c.vx *= -bounce;
        c.vz *= -bounce;
      }

      c.mesh.position.set(c.x, c.y, c.z);
      c.mesh.rotation.set(c.rx, c.ry, c.rz);
    }

    // ── 8. Update Explosion Fireballs, Sparks & Vacuum Air Stream ──
    if (fireMat.opacity > 0.01) {
      let alive = 0;
      const arr = fireGeo.attributes.position.array;
      for (let i = 0; i < fireCount; i++) {
        const f = fireVel[i];
        if (f.life > 0) {
          f.life -= step;
          arr[i * 3] += f.vx * step;
          arr[i * 3 + 1] += f.vy * step;
          arr[i * 3 + 2] += f.vz * step;
          f.vx *= 0.96;
          f.vy *= 0.96;
          f.vz *= 0.96;
          alive++;
        }
      }
      fireGeo.attributes.position.needsUpdate = true;
      fireMat.opacity = alive > 0 ? Math.min(0.96, alive / 28) : 0;
    }

    if (sparkMat.opacity > 0.01) {
      let alive = 0;
      const arr = sparkGeo.attributes.position.array;
      for (let i = 0; i < sparkCount; i++) {
        const sp = sparkVel[i];
        if (sp.life > 0) {
          sp.life -= step;
          sp.vx += gx * step * 0.4;
          sp.vy += gy * step * 0.4;
          arr[i * 3] += sp.vx * step;
          arr[i * 3 + 1] += sp.vy * step;
          arr[i * 3 + 2] += sp.vz * step;
          alive++;
        }
      }
      sparkGeo.attributes.position.needsUpdate = true;
      sparkMat.opacity = alive > 0 ? Math.min(1.0, alive / 26) : 0;
    }

    if (state.hullBreachActive) {
      airMat.opacity = isSpace ? 0.78 : 0.45;
      const arr = airGeo.attributes.position.array;
      for (let i = 0; i < airCount; i++) {
        const m = airMeta[i];
        const t = (m.phase + elapsed * m.speed) % 1.0;
        const ease = t * t;
        arr[i * 3] = m.startX + (breachPos.x + 36 - m.startX) * ease;
        arr[i * 3 + 1] = m.startY + (breachPos.y - m.startY) * ease;
        arr[i * 3 + 2] = m.startZ + (breachPos.z - m.startZ) * ease;
      }
      airGeo.attributes.position.needsUpdate = true;
    } else {
      airMat.opacity = 0;
    }
  }

  return {
    simRoot,
    exteriorDebrisRoot,
    racers,
    cargoItems,
    projectiles,
    launchImpactOnZone,
    triggerWingExplosion,
    setHullBreach,
    getState: () => ({ ...state }),
    update,
  };
}
