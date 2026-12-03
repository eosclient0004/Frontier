import * as THREE from "three";
import { createSciFiCrateTexture } from "./ProceduralSciFiTextures.js";

/*==========================================================================================================================================
  LEVEL 2 — MEGASHIP CHAOS, DECOMPRESSION, ASTEROID IMPACTS, ROLLING GRAVITY & SIMULATED AI RACERS
  - Ship Roll Physics: 0° Level · 40° Steep Bank · 90° Sideways Wall-Run · Auto Chaos Roll
  - Space Mode: Hull Breach air-pressure decompression vortex sucking loose cargo & debris into vacuum + Asteroids smashing hull/cargo!
  - Atmospheric Re-Entry Mode: Collapsing explosions, fireballs, electrical sparks, flickering emergency lights & heavy shifting gravity!
  - Modular Chaos: Bay 6 detaches & re-attaches with docking sparks; Bay 7 swings like a giant steel pendulum!
  - 5 Proximity-Activated Circular Airlocks (open smoothly when simulated AI racers OR your WASD camera approaches, seal when clear!)
  - 6 Simulated AI Sci-Fi Racers continuously racing & weaving end-to-end across all 576m of the collapsing megaship!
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

function createSoftParticleTexture(kind) {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  if (kind === "fire") {
    g.addColorStop(0, "rgba(255,252,215,1)");
    g.addColorStop(0.32, "rgba(255,138,28,0.92)");
    g.addColorStop(0.7, "rgba(195,38,14,0.52)");
    g.addColorStop(1, "rgba(50,18,12,0)");
  } else if (kind === "air") {
    g.addColorStop(0, "rgba(225,244,255,0.88)");
    g.addColorStop(0.45, "rgba(160,218,255,0.42)");
    g.addColorStop(1, "rgba(120,190,255,0)");
  } else {
    g.addColorStop(0, "rgba(255,246,195,1)");
    g.addColorStop(0.4, "rgba(255,175,60,0.88)");
    g.addColorStop(1, "rgba(255,90,15,0)");
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ── Build One Sleek Futuristic Sci-Fi Racing Craft (for Simulated AI Players!) ──
function createSciFiRacerMesh(bodyHex, glowHex, sharedMats) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyHex, roughness: 0.26, metalness: 0.68 });
  const glowMat = new THREE.MeshStandardMaterial({
    color: glowHex,
    emissive: new THREE.Color(glowHex),
    emissiveIntensity: 4.2,
    roughness: 0.15,
  });

  // Low aerodynamic wedge fuselage
  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.72, 4.9), bodyMat);
  hull.position.set(0, 0.78, 0);
  hull.castShadow = true;
  g.add(hull);

  // Tapered nose cone & twin side air-intake nacelles
  const nose = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.45, 1.8), bodyMat);
  nose.position.set(0, 0.62, 2.8);
  g.add(nose);

  for (const s of [-1, 1]) {
    const pod = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.62, 3.6), sharedMats.darkChassis);
    pod.position.set(s * 1.28, 0.68, -0.35);
    g.add(pod);
    // Glowing plasma thruster exhaust nozzles at stern (-Z)
    const thrust = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.55, 10), glowMat);
    thrust.rotation.x = Math.PI / 2;
    thrust.position.set(s * 0.92, 0.78, -2.55);
    g.add(thrust);
    // Bright white forward headlights cutting through corridor haze!
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.16, 0.14), sharedMats.headlight);
    head.position.set(s * 0.65, 0.72, 3.68);
    g.add(head);
  }

  // Sleek tinted canopy dome + neon dorsal fin strip
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.48, 2.1), sharedMats.canopyGlass);
  canopy.position.set(0, 1.22, 0.15);
  g.add(canopy);

  const neonStrip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 3.8), glowMat);
  neonStrip.position.set(0, 1.18, -0.45);
  g.add(neonStrip);

  // Subtle underglow hover ring
  const hoverRing = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.08, 3.8), glowMat);
  hoverRing.position.set(0, 0.32, 0);
  g.add(hoverRing);

  return { mesh: g, bodyMat, glowMat };
}

export function createMegashipChaosSim(megaship) {
  const simRoot = new THREE.Group();
  simRoot.name = "MegashipChaosEntities";
  // Mounted INSIDE megaship.root so all interior cargo, explosions, decompression streams & racers share ship-local space!
  megaship.root.add(simRoot);

  // Exterior space asteroids mounted in WORLD space (passed back so viewer adds to scene)
  const exteriorRoot = new THREE.Group();
  exteriorRoot.name = "SpaceAsteroidsAndExteriorDebris";

  const rng = mulberry32(202602);
  const fireTex = createSoftParticleTexture("fire");
  const airTex = createSoftParticleTexture("air");
  const sparkTex = createSoftParticleTexture("spark");

  const sharedMats = {
    darkChassis: new THREE.MeshStandardMaterial({ color: "#1a1e26", roughness: 0.4, metalness: 0.8 }),
    canopyGlass: new THREE.MeshStandardMaterial({ color: "#0b1420", roughness: 0.1, metalness: 0.9 }),
    headlight: new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#e0f2ff", emissiveIntensity: 4.5 }),
    asteroidRock: new THREE.MeshStandardMaterial({ color: "#68625c", roughness: 0.92, metalness: 0.08 }),
    debrisSteel: new THREE.MeshStandardMaterial({ color: "#404752", roughness: 0.6, metalness: 0.65 }),
  };

  const crateTexA = createSciFiCrateTexture("#e0711f");
  const crateTexB = createSciFiCrateTexture("#2294c8");
  const crateTexC = createSciFiCrateTexture("#d4a01c");
  const crateMats = [
    new THREE.MeshStandardMaterial({ map: crateTexA, roughness: 0.56, metalness: 0.42 }),
    new THREE.MeshStandardMaterial({ map: crateTexB, roughness: 0.56, metalness: 0.42 }),
    new THREE.MeshStandardMaterial({ map: crateTexC, roughness: 0.56, metalness: 0.42 }),
  ];

  // ── 1. 36 Loose Rigid-Body Sci-Fi Cargo Crates & Fuel Drums (Slide, Tumble & Suck Out Breaches!) ──
  const cargoGeoBox = new THREE.BoxGeometry(2.4, 2.2, 3.2);
  const cargoGeoDrum = new THREE.CylinderGeometry(0.95, 0.95, 2.3, 10);
  const cargoItems = [];

  for (let i = 0; i < 36; i++) {
    const isDrum = i % 4 === 0;
    const mesh = new THREE.Mesh(isDrum ? cargoGeoDrum : cargoGeoBox, crateMats[i % crateMats.length]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    const z = -265 + (i / 36) * 530 + (rng() - 0.5) * 14;
    const x = (rng() - 0.5) * 15;
    const y = 1.3 + rng() * 3.5;
    mesh.position.set(x, y, z);
    simRoot.add(mesh);

    cargoItems.push({
      mesh,
      halfR: isDrum ? 1.15 : 1.35,
      homeZ: z,
      x,
      y,
      z,
      vx: (rng() - 0.5) * 2,
      vy: 0,
      vz: (rng() - 0.5) * 2,
      rx: rng() * 3,
      ry: rng() * 3,
      rz: rng() * 3,
      vrx: (rng() - 0.5) * 1.2,
      vry: (rng() - 0.5) * 1.2,
      vrz: (rng() - 0.5) * 1.2,
      suckedOut: false,
    });
  }

  // ── 2. 6 Simulated AI Sci-Fi Racers Navigating End-to-End Across the Collapsing Megaship! ──
  const racerPalettes = [
    ["#e63946", "#ff6b6b"],
    ["#0ea5e9", "#38bdf8"],
    ["#f59e0b", "#fcd34d"],
    ["#10b981", "#34d399"],
    ["#a855f7", "#d8b4fe"],
    ["#f8fafc", "#67e8f9"],
  ];
  const racers = [];
  const racerMats = [];

  for (let i = 0; i < 6; i++) {
    const [bodyHex, glowHex] = racerPalettes[i];
    const built = createSciFiRacerMesh(bodyHex, glowHex, sharedMats);
    racerMats.push(built.bodyMat, built.glowMat);
    const startZ = -260 + i * 86;
    const laneX = ((i % 3) - 1) * 5.2;
    built.mesh.position.set(laneX, 0.35, startZ);
    simRoot.add(built.mesh);

    racers.push({
      id: `racer-${i + 1}`,
      mesh: built.mesh,
      x: laneX,
      y: 0.35,
      z: startZ,
      vx: 0,
      vy: 0,
      speed: 36 + (i % 3) * 6.5,
      baseSpeed: 36 + (i % 3) * 6.5,
      targetLaneX: laneX,
      laneChangeTimer: 1.5 + rng() * 2.5,
      wallAngle: 0, // smoothly banks onto 40° or 90° corridor walls!
    });
  }

  // ── 3. Space Asteroids & Orbital Debris Smashing Into the Megaship Hull & Cargo! ──
  const asteroidGeo = new THREE.DodecahedronGeometry(1.0, 1);
  const asteroids = [];
  for (let i = 0; i < 18; i++) {
    const sc = 2.4 + rng() * 6.8;
    const mesh = new THREE.Mesh(asteroidGeo, sharedMats.asteroidRock);
    mesh.scale.set(sc * (0.8 + rng() * 0.4), sc * (0.7 + rng() * 0.5), sc * (0.8 + rng() * 0.4));
    exteriorRoot.add(mesh);
    asteroids.push({
      mesh,
      scale: sc,
      x: (rng() - 0.5) * 320,
      y: (rng() - 0.5) * 140,
      z: (rng() - 0.5) * 560,
      vx: -(24 + rng() * 38),
      vy: (rng() - 0.5) * 12,
      vz: -(18 + rng() * 32),
      vrx: (rng() - 0.5) * 2.5,
      vry: (rng() - 0.5) * 2.5,
      isStriker: i < 3, // 3 dedicated striker asteroids that periodically slam right into the hull/cargo!
    });
  }

  // ── 4. Dynamic Interior Explosion Fireballs, Sparks & Space Decompression Air-Vortex Particles ──
  const fireCount = 160;
  const firePos = new Float32Array(fireCount * 3);
  const fireVel = Array.from({ length: fireCount }, () => ({ vx: 0, vy: 0, vz: 0, life: 0, maxLife: 1 }));
  const fireGeo = new THREE.BufferGeometry();
  fireGeo.setAttribute("position", new THREE.BufferAttribute(firePos, 3));
  const fireMat = new THREE.PointsMaterial({
    map: fireTex,
    size: 13.5,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const firePoints = new THREE.Points(fireGeo, fireMat);
  firePoints.frustumCulled = false;
  simRoot.add(firePoints);

  const sparkCount = 180;
  const sparkPos = new Float32Array(sparkCount * 3);
  const sparkVel = Array.from({ length: sparkCount }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
  const sparkMat = new THREE.PointsMaterial({
    map: sparkTex,
    size: 2.8,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
  sparkPoints.frustumCulled = false;
  simRoot.add(sparkPoints);

  // Decompression Vacuum Suction Air Stream (rushing out of the blown Bay 4 Panoramic Window at x = +11, y = 7, z = -72!)
  const airCount = 140;
  const airPos = new Float32Array(airCount * 3);
  const airMeta = Array.from({ length: airCount }, (_, i) => ({
    phase: (i / airCount) % 1,
    speed: 0.75 + rng() * 0.85,
    startX: -10 + rng() * 14,
    startY: 1.5 + rng() * 10,
    startZ: -92 + rng() * 44,
  }));
  const airGeo = new THREE.BufferGeometry();
  airGeo.setAttribute("position", new THREE.BufferAttribute(airPos, 3));
  const airMat = new THREE.PointsMaterial({
    map: airTex,
    size: 7.5,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const airPoints = new THREE.Points(airGeo, airMat);
  airPoints.frustumCulled = false;
  simRoot.add(airPoints);

  // Dynamic Explosion Flash PointLight
  const blastLight = new THREE.PointLight(0xff7a22, 0, 95, 1.3);
  simRoot.add(blastLight);

  // ── Runtime Chaos State ──
  const state = {
    regime: "atmosphere", // "atmosphere" (Re-Entry Collapse!) | "space" (Orbital Zero-G + Decompression + Asteroids!)
    rollMode: "auto",     // "0" | "40" | "90" | "auto"
    shipRollRad: 0,
    targetRollRad: THREE.MathUtils.degToRad(40),
    hullBreachActive: false,
    breachPos: new THREE.Vector3(10.5, 7.2, -72), // Bay 4 starboard panoramic windows!
    detachCycle: true,
    swingActive: true,
    bay6DetachedFrac: 0,
    bay7SwingAngle: 0,
    explosionTimer: 2.8,
    cameraShake: 0,
    statusAlert: "ATMOSPHERIC RE-ENTRY — STRUCTURAL COLLAPSE IN PROGRESS",
  };

  function getCorridorHalfWidthAt(z) {
    // Hangar & Escape bays (z < -192 or z > 192) are 42m wide; inner tunnels are 22m wide
    return Math.abs(z) > 192 ? 17.5 : 8.6;
  }

  function getCorridorHeightAt(z) {
    return Math.abs(z) > 192 ? 18.5 : 12.0;
  }

  function triggerExplosion(zPos = null, xPos = null) {
    const z = zPos !== null ? zPos : -220 + Math.random() * 440;
    const hw = getCorridorHalfWidthAt(z);
    const x = xPos !== null ? xPos : (Math.random() - 0.5) * (hw * 1.3);
    const y = 2.0 + Math.random() * 7.5;

    blastLight.position.set(x, y, z);
    blastLight.intensity = 220;
    state.cameraShake = Math.max(state.cameraShake, 0.92);

    // Spawn fiery blast plume
    let fSpawned = 0;
    for (let i = 0; i < fireCount && fSpawned < 46; i++) {
      if (fireVel[i].life > 0.1) continue;
      const a = Math.random() * Math.PI * 2;
      const spd = 4 + Math.random() * 14;
      firePos[i * 3] = x + (Math.random() - 0.5) * 3;
      firePos[i * 3 + 1] = y + (Math.random() - 0.5) * 2.5;
      firePos[i * 3 + 2] = z + (Math.random() - 0.5) * 3;
      fireVel[i] = {
        vx: Math.cos(a) * spd,
        vy: 3 + Math.random() * 10,
        vz: Math.sin(a) * spd,
        life: 0.75 + Math.random() * 0.75,
        maxLife: 1.5,
      };
      fSpawned++;
    }
    fireGeo.attributes.position.needsUpdate = true;
    fireMat.opacity = 0.95;

    // Spawn hot electrical & shrapnel sparks
    let sSpawned = 0;
    for (let i = 0; i < sparkCount && sSpawned < 60; i++) {
      if (sparkVel[i].life > 0.05) continue;
      const a = Math.random() * Math.PI * 2;
      const spd = 9 + Math.random() * 26;
      sparkPos[i * 3] = x;
      sparkPos[i * 3 + 1] = y;
      sparkPos[i * 3 + 2] = z;
      sparkVel[i] = {
        vx: Math.cos(a) * spd,
        vy: 4 + Math.random() * 16,
        vz: Math.sin(a) * spd,
        life: 0.55 + Math.random() * 0.95,
      };
      sSpawned++;
    }
    sparkGeo.attributes.position.needsUpdate = true;
    sparkMat.opacity = 1.0;

    // Shockwave blasts nearby loose cargo crates flying!
    for (const c of cargoItems) {
      const d = Math.hypot(c.x - x, c.y - y, c.z - z);
      if (d < 42 && !c.suckedOut) {
        const push = (1 - d / 42) * 22;
        c.vx += ((c.x - x) / Math.max(1, d)) * push;
        c.vy += 6 + push * 0.55;
        c.vz += ((c.z - z) / Math.max(1, d)) * push;
        c.vrx += (Math.random() - 0.5) * 6;
        c.vry += (Math.random() - 0.5) * 6;
      }
    }
  }

  function setHullBreach(on) {
    state.hullBreachActive = Boolean(on);
    const bay4 = megaship.bays[4];
    if (bay4?.breachableGlasses) {
      bay4.breachableGlasses.forEach((pane) => {
        pane.visible = !state.hullBreachActive;
      });
    }
    if (state.hullBreachActive) {
      triggerExplosion(-72, 9.5);
      state.statusAlert =
        state.regime === "space"
          ? "⚠ HULL BREACH IN BAY 4 — DECOMPRESSION VACUUM SUCTION ACTIVE!"
          : "⚠ VIEWPORT SHATTERED IN BAY 4 — SUPERHEATED RE-ENTRY AIR RUSHING IN!";
    } else {
      // Recall sucked-out cargo crates back inside
      cargoItems.forEach((c) => {
        if (c.suckedOut) {
          c.suckedOut = false;
          c.x = (Math.random() - 0.5) * 12;
          c.y = 3.5;
          c.z = c.homeZ;
          c.vx = c.vy = c.vz = 0;
        }
      });
    }
  }

  function triggerAsteroidStrike() {
    // Send a dramatic giant asteroid smashing directly into the Panoramic Window / Cargo zone!
    const a = asteroids[0];
    a.x = 125;
    a.y = 14;
    a.z = -58;
    a.vx = -62;
    a.vy = -4;
    a.vz = -6;
    state.statusAlert = "⚠ INCOMING ORBITAL ASTEROID IMPACTING CARGO DECK!";
  }

  function setRegime(regime) {
    state.regime = regime === "space" ? "space" : "atmosphere";
    exteriorRoot.visible = state.regime === "space";
    if (state.regime === "space") {
      state.statusAlert = state.hullBreachActive
        ? "ORBITAL SPACE — HULL BREACH DECOMPRESSION & ASTEROID FIELD"
        : "ORBITAL SPACE — ZERO-G CARGO DRIFT & INCOMING ASTEROIDS";
    } else {
      state.statusAlert = "EARTH ATMOSPHERIC RE-ENTRY — SEVERE COLLAPSE, EXPLOSIONS & ROLL";
    }
  }

  function setRollMode(mode) {
    state.rollMode = String(mode);
    if (mode === "0") state.targetRollRad = 0;
    else if (mode === "40") state.targetRollRad = THREE.MathUtils.degToRad(40);
    else if (mode === "90") state.targetRollRad = THREE.MathUtils.degToRad(90);
  }

  function update(dt, elapsed, cameraWorldPos) {
    const step = Math.min(0.05, dt);
    state.cameraShake = Math.max(0, state.cameraShake - step * 0.85);
    blastLight.intensity = Math.max(0, blastLight.intensity - step * 260);

    // ── 1. Whole-Ship Dynamic Roll (0° / 40° / 90° / Auto Chaos Cycle!) ──
    if (state.rollMode === "auto") {
      // Smoothly cycles between 0° Level -> 40° Bank -> 90° Sideways Wall-Run -> -40° Counter-Bank!
      const cyc = (elapsed * 0.085) % 4;
      if (cyc < 1) state.targetRollRad = 0;
      else if (cyc < 2) state.targetRollRad = THREE.MathUtils.degToRad(40);
      else if (cyc < 3) state.targetRollRad = THREE.MathUtils.degToRad(90);
      else state.targetRollRad = THREE.MathUtils.degToRad(-40);
    }
    state.shipRollRad += (state.targetRollRad - state.shipRollRad) * (1 - Math.exp(-step * 1.15));
    // Add heavy structural re-entry shudder when burning in Earth's atmosphere!
    const shudder =
      state.regime === "atmosphere" ? Math.sin(elapsed * 19) * 0.004 + Math.cos(elapsed * 11) * 0.003 : 0;
    megaship.root.rotation.z = state.shipRollRad + shudder;

    // ── 2. Modular Chaos: Bay 6 DETACHES & RE-ATTACHES + Bay 7 SWINGS LIKE A PENDULUM! ──
    const bay6 = megaship.bays[6];
    if (bay6 && state.detachCycle) {
      // Smooth hydraulic detach/re-attach wave every ~14 seconds
      const wave = Math.max(0, Math.sin(elapsed * 0.45 - 0.6));
      const frac = Math.pow(wave, 2.2);
      state.bay6DetachedFrac = frac;
      bay6.group.position.set(frac * 8.5, -frac * 2.8, bay6.zCenter);
      bay6.group.rotation.z = frac * 0.16;
      // Sparks & amber flickering while detached!
      bay6.bayLight.color.setHex(frac > 0.15 ? 0xff6b22 : 0xffb366);
      bay6.bayLight.intensity = bay6.baseLightIntensity * (frac > 0.15 ? 0.55 + 0.55 * Math.sin(elapsed * 22) : 1.0);
    }

    const bay7 = megaship.bays[7];
    if (bay7 && state.swingActive) {
      const swAmp = state.regime === "atmosphere" ? 0.34 : 0.22; // swings up to ±20°!
      const ang = Math.sin(elapsed * 1.15) * swAmp;
      state.bay7SwingAngle = ang;
      bay7.group.rotation.z = ang;
      bay7.group.position.set(Math.sin(elapsed * 1.15) * 3.8, -Math.abs(Math.sin(elapsed * 1.15)) * 1.4, bay7.zCenter);
      bay7.bayLight.intensity = bay7.baseLightIntensity * (0.45 + 0.55 * Math.abs(Math.sin(elapsed * 14)));
    }

    // ── 3. Periodic Interior Explosions (Frequent in Atmospheric Re-Entry, Occasional in Space!) ──
    state.explosionTimer -= step;
    if (state.explosionTimer <= 0) {
      triggerExplosion();
      state.explosionTimer = state.regime === "atmosphere" ? 2.4 + Math.random() * 2.8 : 6.5 + Math.random() * 5.0;
    }

    // ── 4. Proximity-Activated Circular Sci-Fi Airlock Blast Doors! ──
    // Convert Unreal camera world pos into ship-local space so flying close ALSO opens airlocks!
    const camLocal = cameraWorldPos.clone();
    megaship.root.worldToLocal(camLocal);

    for (const door of megaship.airlocks) {
      let triggered = false;
      // Check all 6 simulated AI racers approaching or passing through
      for (const r of racers) {
        if (Math.abs(r.z - door.z) < 42) {
          triggered = true;
          break;
        }
      }
      // Also open smoothly when the user flies up close with the Unreal WASD camera!
      if (!triggered && Math.abs(camLocal.z - door.z) < 26 && Math.abs(camLocal.x) < 16) {
        triggered = true;
      }

      door.targetOpen = triggered ? 1 : 0;
      door.openAmount += (door.targetOpen - door.openAmount) * Math.min(1, step * 5.2);

      const slideDist = door.openAmount * (door.openR + 1.4);
      door.leftLeaf.position.x = -door.leafW * 0.5 - slideDist;
      door.rightLeaf.position.x = door.leafW * 0.5 + slideDist;
      door.collarMesh.rotation.z = door.openAmount * Math.PI * 0.65;

      // Dynamic LED Status Light: Green (Open) / Amber (Cycling) / Red (Sealed)
      if (door.openAmount > 0.72) {
        door.statusMat.color.setHex(0x34d399);
        door.statusMat.emissive.setHex(0x10b981);
      } else if (door.openAmount > 0.12) {
        door.statusMat.color.setHex(0xfbbf24);
        door.statusMat.emissive.setHex(0xf59e0b);
      } else {
        door.statusMat.color.setHex(0xff4438);
        door.statusMat.emissive.setHex(0xff2e22);
      }
    }

    // ── 5. Loose Rigid-Body Cargo Crates & Drums (Shifting 40°/90° Gravity OR Zero-G Vacuum Decompression!) ──
    // True ship-local gravity vector rotated by -shipRollRad!
    const gMag = state.regime === "atmosphere" ? 21.0 : 1.6; // full gravity in Re-Entry, near-zero-G float in Space!
    const gx = Math.sin(state.shipRollRad) * gMag;
    const gy = -Math.cos(state.shipRollRad) * gMag;

    for (const c of cargoItems) {
      if (c.suckedOut) {
        // Tumbling off into deep space vacuum outside the breached window!
        c.x += c.vx * step;
        c.y += c.vy * step;
        c.z += c.vz * step;
        c.rx += c.vrx * step;
        c.ry += c.vry * step;
        if (c.x > 160) {
          // Respawn fresh loose crate inside hangar so action stays alive continuously
          c.suckedOut = false;
          c.x = -6 + (Math.random() - 0.5) * 6;
          c.y = 3 + Math.random() * 4;
          c.z = -110 + Math.random() * 65;
          c.vx = c.vy = c.vz = 0;
        }
        c.mesh.position.set(c.x, c.y, c.z);
        c.mesh.rotation.set(c.rx, c.ry, c.rz);
        continue;
      }

      // Apply rotated gravity vector (pushes crates onto side walls at 90°!)
      c.vx += gx * step;
      c.vy += gy * step;

      // In Space Mode with Hull Breach active: strong air-pressure decompression suction pulls nearby cargo toward the blown window!
      const inBreachOpening =
        state.hullBreachActive && Math.abs(c.z - state.breachPos.z) < 22 && c.y > 1.2 && c.y < 11.8;

      if (state.hullBreachActive) {
        const dx = state.breachPos.x - c.x;
        const dy = state.breachPos.y - c.y;
        const dz = state.breachPos.z - c.z;
        const dist = Math.hypot(dx, dy, dz);
        if (dist < 78) {
          const suction = (state.regime === "space" ? 68 : 24) * Math.pow(1 - dist / 78, 1.15);
          c.vx += (dx / Math.max(1, dist)) * suction * step;
          c.vy += (dy / Math.max(1, dist)) * suction * step;
          c.vz += (dz / Math.max(1, dist)) * suction * step;
          c.vrx += 2.2 * step;
          c.vry += 2.6 * step;
          // Sucked right out the shattered panoramic window into deep space!
          if (state.regime === "space" && inBreachOpening && c.x > 6.8) {
            c.suckedOut = true;
            c.vx = 30 + Math.random() * 16;
            c.vy = (Math.random() - 0.5) * 9;
            c.vz = (Math.random() - 0.5) * 9;
            continue;
          }
        }
      }

      c.vx *= Math.exp(-step * (state.regime === "space" ? 0.32 : 0.9));
      c.vy *= Math.exp(-step * (state.regime === "space" ? 0.32 : 0.5));
      c.vz *= Math.exp(-step * (state.regime === "space" ? 0.32 : 1.1));

      c.x += c.vx * step;
      c.y += c.vy * step;
      c.z += c.vz * step;
      c.rx += c.vrx * step;
      c.ry += c.vry * step;
      c.rz += c.vrz * step;

      // Bounce realistically off Floor, Ceiling, AND Side Walls (so at 90° roll, the side wall acts as the new floor!)
      const hw = getCorridorHalfWidthAt(c.z);
      const ch = getCorridorHeightAt(c.z);
      const bounce = state.regime === "space" ? 0.65 : 0.32;

      if (c.y < c.halfR) {
        c.y = c.halfR;
        c.vy = Math.abs(c.vy) * bounce;
        c.vrx *= 0.88;
        c.vrz *= 0.88;
      } else if (c.y > ch - c.halfR) {
        c.y = ch - c.halfR;
        c.vy = -Math.abs(c.vy) * bounce;
      }
      if (c.x > hw - c.halfR && !(state.regime === "space" && inBreachOpening)) {
        c.x = hw - c.halfR;
        c.vx = -Math.abs(c.vx) * bounce;
        c.vrx *= 0.88;
      } else if (c.x < -(hw - c.halfR)) {
        c.x = -(hw - c.halfR);
        c.vx = Math.abs(c.vx) * bounce;
        c.vrx *= 0.88;
      }
      if (c.z > 274) {
        c.z = 274;
        c.vz = -Math.abs(c.vz) * bounce;
      } else if (c.z < -274) {
        c.z = -274;
        c.vz = Math.abs(c.vz) * bounce;
      }

      c.mesh.position.set(c.x, c.y, c.z);
      c.mesh.rotation.set(c.rx, c.ry, c.rz);
    }

    // ── 6. 6 Simulated AI Sci-Fi Racers Navigating End-to-End Through the Chaotic Megaship! ──
    for (let i = 0; i < racers.length; i++) {
      const r = racers[i];
      r.laneChangeTimer -= step;
      const hw = getCorridorHalfWidthAt(r.z) - 2.2;

      if (r.laneChangeTimer <= 0) {
        r.laneChangeTimer = 1.4 + Math.random() * 2.2;
        r.targetLaneX = (Math.random() - 0.5) * (hw * 1.45);
      }

      // Dynamic Obstacle Avoidance: weave sharply around sliding/tumbling cargo crates ahead!
      for (const c of cargoItems) {
        if (c.suckedOut || c.y > 4.5) continue;
        const dz = c.z - r.z;
        if (dz > 2 && dz < 34 && Math.abs(c.x - r.x) < 3.6) {
          r.targetLaneX = c.x > 0 ? Math.max(-hw, c.x - 5.2) : Math.min(hw, c.x + 5.2);
        }
      }

      // If Bay 6 is currently detaching sideways, racers track its moving deck center & boost across!
      let deckOffsetX = 0;
      let deckOffsetY = 0;
      let localRoll = 0;
      if (r.z > 0 && r.z < 48) {
        deckOffsetX = state.bay6DetachedFrac * 8.5;
        deckOffsetY = -state.bay6DetachedFrac * 2.8;
        localRoll = state.bay6DetachedFrac * 0.16;
      } else if (r.z >= 48 && r.z < 96) {
        deckOffsetX = Math.sin(elapsed * 1.15) * 3.8;
        deckOffsetY = -Math.abs(Math.sin(elapsed * 1.15)) * 1.4;
        localRoll = state.bay7SwingAngle;
      }

      // Decompression sideways suction tug when racing past the blown Bay 4 window!
      let suctionPullX = 0;
      if (state.hullBreachActive && Math.abs(r.z - state.breachPos.z) < 28) {
        suctionPullX = state.regime === "space" ? 8.5 : 3.5;
      }

      // Smooth lateral weaving & wall-adaptation when ship rolls 40° or 90°!
      const desiredX = Math.max(-hw, Math.min(hw, r.targetLaneX)) + deckOffsetX;
      r.vx += ((desiredX - r.x) * 4.5 + suctionPullX - r.vx * 3.2) * step;
      r.x = Math.max(-hw - 1 + deckOffsetX, Math.min(hw + 1 + deckOffsetX, r.x + r.vx * step));

      // When ship rolls past 55° toward 90°, racers dynamically magnetic-ride slightly up the lower "wall-floor"!
      const wallFactor = Math.max(0, (Math.abs(state.shipRollRad) - 0.65) / 0.92);
      const wallSign = Math.sign(state.shipRollRad) || 1;
      const targetWallY = wallFactor > 0.05 ? 1.8 + wallFactor * 3.2 : 0.35;
      r.y += (targetWallY + deckOffsetY - r.y) * Math.min(1, step * 5);
      r.wallAngle += (wallFactor * wallSign * 1.25 + localRoll - r.wallAngle) * Math.min(1, step * 5);

      r.z += r.speed * step;
      if (r.z > 276) {
        r.z = -276;
        r.x = ((i % 3) - 1) * 6.5;
      }

      r.mesh.position.set(r.x, r.y, r.z);
      r.mesh.rotation.order = "YXZ";
      r.mesh.rotation.y = Math.atan2(r.vx, Math.max(12, r.speed)) * 0.75;
      r.mesh.rotation.z = r.wallAngle - r.vx * 0.025;
    }

    // ── 7. Space Asteroids Flying Past Windows & Smashing Hull/Cargo! ──
    if (state.regime === "space") {
      for (const a of asteroids) {
        a.x += a.vx * step;
        a.y += a.vy * step;
        a.z += a.vz * step;
        a.mesh.rotation.x += a.vrx * step;
        a.mesh.rotation.y += a.vry * step;

        // Striker asteroid slams directly into the megaship hull/cargo deck!
        if (a.isStriker && Math.abs(a.x) < 22 && Math.abs(a.y) < 16 && Math.abs(a.z) < 240) {
          triggerExplosion(a.z, Math.sign(a.x) * 8);
          a.x = 140 + Math.random() * 140;
          a.y = (Math.random() - 0.5) * 40;
          a.z = -160 + Math.random() * 320;
        }

        if (a.x < -260 || a.z < -380) {
          a.x = 160 + Math.random() * 160;
          a.y = (Math.random() - 0.5) * 110;
          a.z = -240 + Math.random() * 520;
        }
        a.mesh.position.set(a.x, a.y, a.z);
      }
    }

    // ── 8. Update Fireballs, Sparks & Space Decompression Air-Vortex Particles ──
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
      fireMat.opacity = alive > 0 ? Math.min(0.95, alive / 28) : 0;
    }

    if (sparkMat.opacity > 0.01) {
      let alive = 0;
      const arr = sparkGeo.attributes.position.array;
      for (let i = 0; i < sparkCount; i++) {
        const sp = sparkVel[i];
        if (sp.life > 0) {
          sp.life -= step;
          sp.vy -= (state.regime === "atmosphere" ? 18 : 2) * step;
          arr[i * 3] += sp.vx * step;
          arr[i * 3 + 1] += sp.vy * step;
          arr[i * 3 + 2] += sp.vz * step;
          alive++;
        }
      }
      sparkGeo.attributes.position.needsUpdate = true;
      sparkMat.opacity = alive > 0 ? Math.min(1, alive / 24) : 0;
    }

    // Decompression Air-Vortex Rush out the shattered Bay 4 Panoramic Window!
    if (state.hullBreachActive) {
      airMat.opacity = state.regime === "space" ? 0.72 : 0.42;
      const arr = airGeo.attributes.position.array;
      for (let i = 0; i < airCount; i++) {
        const m = airMeta[i];
        const t = (m.phase + elapsed * m.speed) % 1.0;
        const ease = t * t; // accelerates violently as it nears the vacuum breach!
        const bp = state.breachPos;
        const px = m.startX + (bp.x + 28 - m.startX) * ease;
        const py = m.startY + (bp.y - m.startY) * ease + Math.sin(t * 14 + i) * (1 - t) * 1.4;
        const pz = m.startZ + (bp.z - m.startZ) * ease;
        arr[i * 3] = px;
        arr[i * 3 + 1] = py;
        arr[i * 3 + 2] = pz;
      }
      airGeo.attributes.position.needsUpdate = true;
    } else {
      airMat.opacity = 0;
    }

    return {
      regime: state.regime,
      rollDeg: Math.round(THREE.MathUtils.radToDeg(state.shipRollRad)),
      cameraShake: state.cameraShake,
      hullBreachActive: state.hullBreachActive,
      bay6Detached: state.bay6DetachedFrac > 0.2,
      statusAlert: state.statusAlert,
    };
  }

  function dispose() {
    simRoot.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
    });
    exteriorRoot.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
    });
    Object.values(sharedMats).forEach((m) => m.dispose());
    crateMats.forEach((m) => m.dispose());
    racerMats.forEach((m) => m.dispose());
    crateTexA.dispose();
    crateTexB.dispose();
    crateTexC.dispose();
    fireTex.dispose();
    airTex.dispose();
    sparkTex.dispose();
    fireMat.dispose();
    airMat.dispose();
    sparkMat.dispose();
  }

  return {
    simRoot,
    exteriorRoot,
    racers,
    cargoItems,
    asteroids,
    setRegime,
    setRollMode,
    setHullBreach,
    setDetachCycle: (on) => (state.detachCycle = Boolean(on)),
    setSwingActive: (on) => (state.swingActive = Boolean(on)),
    triggerExplosion,
    triggerAsteroidStrike,
    getState: () => ({ ...state }),
    update,
    dispose,
  };
}
