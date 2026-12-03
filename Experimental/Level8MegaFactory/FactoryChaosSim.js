import * as THREE from "three";
import { createSpriteTexture } from "./ProceduralFactoryTextures.js";
import { FACTORY_CONFIG } from "./FactoryHallGenerator.js";

/*==========================================================================================================================================
  LEVEL 8 — AUTOMATED MEGA-FACTORY DYNAMIC SIMULATION, CONVEYOR SPLIT RESHUFFLE & INDUSTRIAL ACCIDENTS
  - Live Conveyor Split: 1st place trips overhead laser gates -> Center Belt REVERSES (-60 mph treadmill!), LEDs flash RED, trailing AI racers
    veer onto parallel forward belts OR launch up ramps onto the Overhead Gantry-Crane Rails (y = 11.5m) to overtake the leader!
  - Continuous Machine Kinematics: 6 Stamping Presses slamming glowing steel, 10 Articulated 30-ft Welding Robots firing cyan plasma arcs,
    4 T9 Heavy Cranes cycling hydraulic pistons, 4 Triple-Pod Hoists swinging, and 6 Molten Crucibles pouring liquid steel!
  - 4 Catastrophic Industrial Accidents: T9 Crane Cargo Drop, Hydraulic Press Explosion + Steam Burst, Molten Steel Spill & Runaway Welding Arms!
==========================================================================================================================================*/

function createRaceCarMesh(bodyHex, accentHex, sharedMats) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyHex, roughness: 0.22, metalness: 0.72 });
  const glowMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: new THREE.Color(accentHex),
    emissiveIntensity: 4.5,
  });

  // Low aggressive wide-body street/track supercar silhouette
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.72, 4.95), bodyMat);
  chassis.position.set(0, 0.72, 0);
  g.add(chassis);

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.56, 2.25), sharedMats.darkGlass);
  cabin.position.set(0, 1.24, -0.2);
  g.add(cabin);

  // Rear carbon GT wing + glowing LED taillight bar
  const wing = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.14, 0.52), sharedMats.carbon);
  wing.position.set(0, 1.48, -2.3);
  g.add(wing);

  const tailBar = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.16, 0.14), sharedMats.taillight);
  tailBar.position.set(0, 0.86, -2.48);
  g.add(tailBar);

  // Bright forward twin headlights + glowing underbody neon trim
  for (const s of [-1, 1]) {
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.18, 0.14), sharedMats.headlight);
    head.position.set(s * 0.76, 0.78, 2.48);
    g.add(head);

    // 4 wide slick racing wheels
    for (const wz of [-1.45, 1.45]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.36, 12), sharedMats.tire);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(s * 1.18, 0.42, wz);
      g.add(wheel);
    }
  }

  const underglow = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.08, 3.8), glowMat);
  underglow.position.set(0, 0.22, 0);
  g.add(underglow);

  return g;
}

export function createFactoryChaosSim(factory) {
  const simRoot = new THREE.Group();
  simRoot.name = "MegaFactoryDynamicEntities";
  factory.root.add(simRoot);

  const sparkTex = createSpriteTexture("spark");
  const fireTex = createSpriteTexture("fire");
  const steamTex = createSpriteTexture("steam");
  const arcTex = createSpriteTexture("arc");

  const sharedMats = {
    darkGlass: new THREE.MeshStandardMaterial({ color: "#0b121c", roughness: 0.1, metalness: 0.9 }),
    carbon: new THREE.MeshStandardMaterial({ color: "#14181e", roughness: 0.42, metalness: 0.65 }),
    tire: new THREE.MeshStandardMaterial({ color: "#111317", roughness: 0.88, metalness: 0.08 }),
    headlight: new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#e8f6ff", emissiveIntensity: 5.5 }),
    taillight: new THREE.MeshStandardMaterial({ color: "#ff2a18", emissive: "#ff2211", emissiveIntensity: 5.5 }),
  };

  // ── 1. High-Density Particle Systems: Cascading Welding/Forge Sparks, Fireballs, Press Steam & Molten Splashes! ──
  const sparkCount = 600;
  const sparkPos = new Float32Array(sparkCount * 3);
  const sparkVel = Array.from({ length: sparkCount }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
  const sparkMat = new THREE.PointsMaterial({
    map: sparkTex,
    size: 2.3,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
  sparkPoints.frustumCulled = false;
  simRoot.add(sparkPoints);

  const fireCount = 260;
  const firePos = new Float32Array(fireCount * 3);
  const fireVel = Array.from({ length: fireCount }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  const fireGeo = new THREE.BufferGeometry();
  fireGeo.setAttribute("position", new THREE.BufferAttribute(firePos, 3));
  const fireMat = new THREE.PointsMaterial({
    map: fireTex,
    size: 14.5,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const firePoints = new THREE.Points(fireGeo, fireMat);
  firePoints.frustumCulled = false;
  simRoot.add(firePoints);

  const steamCount = 240;
  const steamPos = new Float32Array(steamCount * 3);
  const steamVel = Array.from({ length: steamCount }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  const steamGeo = new THREE.BufferGeometry();
  steamGeo.setAttribute("position", new THREE.BufferAttribute(steamPos, 3));
  const steamMat = new THREE.PointsMaterial({
    map: steamTex,
    size: 16.5,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const steamPoints = new THREE.Points(steamGeo, steamMat);
  steamPoints.frustumCulled = false;
  simRoot.add(steamPoints);

  const arcCount = 120;
  const arcPos = new Float32Array(arcCount * 3);
  const arcVel = Array.from({ length: arcCount }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  const arcGeo = new THREE.BufferGeometry();
  arcGeo.setAttribute("position", new THREE.BufferAttribute(arcPos, 3));
  const arcMat = new THREE.PointsMaterial({
    map: arcTex,
    size: 4.5,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const arcPoints = new THREE.Points(arcGeo, arcMat);
  arcPoints.frustumCulled = false;
  simRoot.add(arcPoints);

  // Dynamic Accident Explosion Flash Light
  const accidentLight = new THREE.PointLight(0xff6b1a, 0, 140, 1.35);
  simRoot.add(accidentLight);

  // ── 2. Dynamic Hazard Obstacles Created by Industrial Accidents (Dropped T9 Crane Pods & Molten Steel Spills!) ──
  const droppedObstacles = []; // { mesh, x, y, z, vy, landed, life, radius, isSpill }
  const spillMat = factory.mats.moltenSteel;

  // ── 3. 10 High-Speed Simulated AI Race Cars Tearing Through the Automated Gigafactory! ──
  const carPalettes = [
    ["#f43f5e", "#ff6b81"],
    ["#0ea5e9", "#38bdf8"],
    ["#f59e0b", "#fbbf24"],
    ["#10b981", "#34d399"],
    ["#a855f7", "#c084fc"],
    ["#f8fafc", "#38bdf8"],
    ["#ef4444", "#fb923c"],
    ["#06b6d4", "#67e8f9"],
    ["#eab308", "#fde047"],
    ["#ec4899", "#f472b6"],
  ];

  const racers = [];
  for (let i = 0; i < 10; i++) {
    const [bHex, gHex] = carPalettes[i];
    const mesh = createRaceCarMesh(bHex, gHex, sharedMats);
    simRoot.add(mesh);

    const startLane = i % 3 === 0 ? 0 : i % 3 === 1 ? -22 : 22;
    const startZ = -520 + i * 95;
    racers.push({
      id: `racer-${i + 1}`,
      mesh,
      x: startLane + (Math.random() - 0.5) * 4,
      y: 0.42,
      z: startZ,
      targetX: startLane,
      baseSpeed: 62 + (i % 4) * 5.5, // ~135–170 mph visual rush!
      currentSpeed: 65,
      onRail: false,
      railSide: i % 2 === 0 ? -1 : 1,
      rank: i + 1,
      laneTimer: 1.5 + Math.random() * 2.0,
    });
  }

  // ── Particle Spawners ──
  let sparkCursor = 0;
  function spawnSparks(x, y, z, count = 24, speed = 22, upward = 12) {
    const arr = sparkGeo.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const idx = sparkCursor % sparkCount;
      sparkCursor++;
      const a = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random() * 0.85) * speed;
      arr[idx * 3] = x + (Math.random() - 0.5) * 1.4;
      arr[idx * 3 + 1] = y + (Math.random() - 0.5) * 1.0;
      arr[idx * 3 + 2] = z + (Math.random() - 0.5) * 1.4;
      sparkVel[idx] = {
        vx: Math.cos(a) * spd,
        vy: upward * (0.3 + Math.random() * 0.9),
        vz: Math.sin(a) * spd,
        life: 0.45 + Math.random() * 0.85,
      };
    }
    sparkGeo.attributes.position.needsUpdate = true;
  }

  let arcCursor = 0;
  function spawnWeldingArc(x, y, z, count = 12) {
    const arr = arcGeo.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const idx = arcCursor % arcCount;
      arcCursor++;
      const a = Math.random() * Math.PI * 2;
      arr[idx * 3] = x;
      arr[idx * 3 + 1] = y;
      arr[idx * 3 + 2] = z;
      arcVel[idx] = {
        vx: Math.cos(a) * (6 + Math.random() * 14),
        vy: (Math.random() - 0.3) * 10,
        vz: Math.sin(a) * (6 + Math.random() * 14),
        life: 0.16 + Math.random() * 0.25,
      };
    }
    arcGeo.attributes.position.needsUpdate = true;
  }

  function spawnFireball(x, y, z, power = 1.0) {
    accidentLight.position.set(x, y + 3, z);
    accidentLight.intensity = 380 * power;
    state.cameraShake = Math.max(state.cameraShake, 0.9 * power);

    const arr = fireGeo.attributes.position.array;
    let spawned = 0;
    for (let i = 0; i < fireCount && spawned < 60; i++) {
      if (fireVel[i].life > 0.1) continue;
      const a = Math.random() * Math.PI * 2;
      const spd = (5 + Math.random() * 16) * power;
      arr[i * 3] = x + (Math.random() - 0.5) * 3.5;
      arr[i * 3 + 1] = y + (Math.random() - 0.5) * 2.5;
      arr[i * 3 + 2] = z + (Math.random() - 0.5) * 3.5;
      fireVel[i] = {
        vx: Math.cos(a) * spd,
        vy: 4 + Math.random() * 14 * power,
        vz: Math.sin(a) * spd,
        life: 0.85 + Math.random() * 0.95,
      };
      spawned++;
    }
    fireGeo.attributes.position.needsUpdate = true;
    fireMat.opacity = 0.95;
    spawnSparks(x, y + 1, z, 75, 34 * power, 22 * power);
  }

  function spawnSteamBurst(x, y, z, count = 38) {
    const arr = steamGeo.attributes.position.array;
    let spawned = 0;
    for (let i = 0; i < steamCount && spawned < count; i++) {
      if (steamVel[i].life > 0.1) continue;
      const a = Math.random() * Math.PI * 2;
      arr[i * 3] = x + (Math.random() - 0.5) * 5;
      arr[i * 3 + 1] = y + Math.random() * 3;
      arr[i * 3 + 2] = z + (Math.random() - 0.5) * 5;
      steamVel[i] = {
        vx: Math.cos(a) * (4 + Math.random() * 10),
        vy: 6 + Math.random() * 12,
        vz: Math.sin(a) * (4 + Math.random() * 10),
        life: 1.2 + Math.random() * 1.4,
      };
      spawned++;
    }
    steamGeo.attributes.position.needsUpdate = true;
    steamMat.opacity = 0.72;
  }

  // ── Runtime State & Accident Triggers ──
  const state = {
    conveyorSplitActive: false,
    conveyorSplitCount: 0,
    accidentTimer: 4.5,
    cameraShake: 0,
    activeAlert: "AUTOMATED GIGAFACTORY ONLINE — 10 RACERS AT 140+ MPH",
    overtakesOnRail: 0,
    accidentsTriggered: 0,
  };

  function triggerConveyorSplit(gateIndex = 1) {
    const centerBelt = factory.belts[1];
    centerBelt.reversed = true;
    centerBelt.reverseTimer = 6.0;
    centerBelt.targetSpeed = -34; // Reverses under 1st place's tires (-60 mph treadmill)!
    state.conveyorSplitActive = true;
    state.conveyorSplitCount++;

    const gate = factory.sensorGates[gateIndex % factory.sensorGates.length];
    if (gate) {
      gate.cooldown = 6.5;
      gate.laserMat.color.setHex(0xff2218);
      gate.laserMat.opacity = 0.52;
      gate.beaconMat.color.setHex(0xff2218);
      gate.beaconMat.emissive.setHex(0xff2218);
    }
    state.activeAlert = "⚠ CONVEYOR SPLIT TRIGGERED! CENTER BELT REVERSED (-60 MPH) — TRAILERS JUMPING TO GANTRY RAILS!";
  }

  // ACCIDENT 1: T9 Heavy Yellow Gantry Crane Clamp Malfunction -> DROPS 20-ton Steel Container onto Conveyor Belt!
  function triggerCraneCargoDrop() {
    const crane = factory.t9Cranes[Math.floor(Math.random() * factory.t9Cranes.length)];
    const worldPos = new THREE.Vector3();
    crane.payload.getWorldPosition(worldPos);

    // Clone a falling steel container that smashes right onto the belt!
    const box = new THREE.Mesh(new THREE.BoxGeometry(11.5, 4.0, 4.6), factory.mats.gunmetal);
    const band = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.85, 4.8), factory.mats.craneYellow);
    box.add(band);
    box.position.copy(worldPos);
    simRoot.add(box);

    // Temporarily hide crane's payload until crane picks up a fresh load
    crane.payload.visible = false;
    crane.payloadDropped = true;
    setTimeout(() => {
      crane.payload.visible = true;
      crane.payloadDropped = false;
    }, 9000);

    droppedObstacles.push({
      mesh: box,
      x: worldPos.x,
      y: worldPos.y,
      z: worldPos.z,
      vy: -6,
      landed: false,
      life: 14.0,
      radius: 6.5,
      isSpill: false,
    });

    state.accidentsTriggered++;
    state.activeAlert = "⚠ ACCIDENT: T9 HEAVY CRANE CLAMP FAILURE — 20-TON CONTAINER DROPPING ONTO CONVEYOR!";
  }

  // ACCIDENT 2: Giant Hydraulic Stamping Press Accumulator Blowout + Steam Cloud!
  function triggerPressExplosion() {
    const press = factory.presses[Math.floor(Math.random() * factory.presses.length)];
    spawnFireball(press.x, 8.5, press.z, 1.45);
    spawnSteamBurst(press.x, 4.0, press.z, 55);
    state.accidentsTriggered++;
    state.activeAlert = `⚠ ACCIDENT: HYDRAULIC STAMPING PRESS BLOWOUT AT Z=${press.z}m — HIGH-PRESSURE STEAM & SHRAPNEL!`;
  }

  // ACCIDENT 3: Molten Crucible Ladle Over-Tilt -> Glowing Liquid Steel Spill across Outer Conveyor Belt!
  function triggerMoltenSpill() {
    const cruc = factory.crucibles[Math.floor(Math.random() * factory.crucibles.length)];
    const spillX = cruc.side * 22; // splashes right onto the West or East Conveyor Belt!
    const spill = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 8.2, 0.35, 16), spillMat);
    spill.position.set(spillX, 0.45, cruc.z);
    simRoot.add(spill);

    spawnFireball(spillX, 2.5, cruc.z, 1.25);
    spawnSparks(cruc.x, 8.0, cruc.z, 90, 32, 24);

    droppedObstacles.push({
      mesh: spill,
      x: spillX,
      y: 0.45,
      z: cruc.z,
      vy: 0,
      landed: true,
      life: 13.0,
      radius: 7.5,
      isSpill: true,
    });

    state.accidentsTriggered++;
    state.activeAlert = `⚠ ACCIDENT: MOLTEN STEEL CRUCIBLE SPILL ON ${cruc.side < 0 ? "WEST" : "EAST"} CONVEYOR BELT!`;
  }

  // ACCIDENT 4: Runaway 30-Foot Overhead Welding Robots Haywire Arc Overload!
  function triggerRunawayRobots() {
    for (let i = 0; i < 3; i++) {
      const bot = factory.weldingRobots[(state.accidentsTriggered + i * 3) % factory.weldingRobots.length];
      bot.haywireTimer = 7.5;
    }
    state.accidentsTriggered++;
    state.activeAlert = "⚠ ACCIDENT: 30-FT WELDING ROBOTICS OVERLOAD — RUNAWAY PLASMA ARCS SWEEPING TRACK!";
  }

  function update(dt, elapsed) {
    const step = Math.min(0.05, dt);
    state.cameraShake = Math.max(0, state.cameraShake - step * 0.9);
    accidentLight.intensity = Math.max(0, accidentLight.intensity - step * 340);

    // Animate molten steel glowing flow texture!
    factory.moltenTex.offset.y -= step * 0.42;

    // ── 1. Update All 3 Bidirectional Conveyor Belts (UV Scrolling + LED Reversal Status!) ──
    for (const b of factory.belts) {
      if (b.reversed) {
        b.reverseTimer -= step;
        if (b.reverseTimer <= 0) {
          b.reversed = false;
          b.targetSpeed = b.baseSpeed * b.baseDir;
          if (b.id === "center") state.conveyorSplitActive = false;
        }
      }
      b.currentSpeed += (b.targetSpeed - b.currentSpeed) * Math.min(1, step * 5.0);
      // Scroll heavy steel slat belt texture physically forward OR backward!
      b.map.offset.y -= b.currentSpeed * step * 0.018;
      b.bumpMap.offset.y = b.map.offset.y;

      if (b.reversed) {
        const flash = 0.55 + 0.45 * Math.sin(elapsed * 22);
        b.ledMat.color.setHex(0xff2a1a);
        b.ledMat.emissive.setHex(0xff1e10);
        b.ledMat.emissiveIntensity = 3.0 + flash * 3.5;
      } else {
        b.ledMat.color.setHex(0x22c55e);
        b.ledMat.emissive.setHex(0x16a34a);
        b.ledMat.emissiveIntensity = 3.2;
      }
    }

    // Update Sensor Gate Cooldowns & Laser Colors
    for (const g of factory.sensorGates) {
      if (g.cooldown > 0) {
        g.cooldown -= step;
        if (g.cooldown <= 0) {
          g.laserMat.color.setHex(0x22c55e);
          g.laserMat.opacity = 0.24;
          g.beaconMat.color.setHex(0x22c55e);
          g.beaconMat.emissive.setHex(0x22c55e);
        }
      }
    }

    // ── 2. Animate 6 Giant Hydraulic Stamping Presses Slamming White-Hot Forged Steel! ──
    for (const p of factory.presses) {
      const cyc = (elapsed * 0.72 + p.phase) % 1.0;
      // Fast hydraulic drop (0.72..0.82), violent impact dwell (0.82..0.90), smooth lift back up (0..0.72)!
      let ramY = 16.5;
      if (cyc < 0.72) {
        ramY = 6.0 + (cyc / 0.72) * 12.5;
        p.wasDown = false;
      } else if (cyc < 0.82) {
        const drop = (cyc - 0.72) / 0.1;
        ramY = 18.5 - drop * drop * 15.8; // accelerates rapidly down!
      } else {
        ramY = 2.7; // IMPACT ON WHITE-HOT STEEL SLAB!
        if (!p.wasDown) {
          p.wasDown = true;
          spawnSparks(p.x, 1.4, p.z, 34, 28, 16);
          spawnSteamBurst(p.x, 2.2, p.z, 12);
          p.forgeLight.intensity = 290;
        }
      }
      p.ramGroup.position.y = ramY;
      p.forgeLight.intensity += (115 - p.forgeLight.intensity) * Math.min(1, step * 5);
    }

    // ── 3. Animate 10 Paperblue 30-Foot Articulated Welding Robots on Ceiling Rails! ──
    const tipWorld = new THREE.Vector3();
    for (const bot of factory.weldingRobots) {
      const haywire = bot.haywireTimer > 0;
      if (haywire) bot.haywireTimer -= step;
      const spd = haywire ? 3.8 : 0.85;

      // Slide along overhead ceiling rail + articulate shoulder, boom, elbow & wrist!
      bot.carriageGroup.position.x = Math.sin(elapsed * spd * 0.5 + bot.phase) * 18;
      bot.shoulderPivot.rotation.y = Math.sin(elapsed * spd + bot.phase) * (haywire ? 0.9 : 0.42);
      bot.upperBoomGroup.rotation.x = 0.25 + Math.sin(elapsed * spd * 1.1 + bot.phase) * (haywire ? 0.48 : 0.24);
      bot.elbowTurret.rotation.y = Math.cos(elapsed * spd * 1.4 + bot.phase) * (haywire ? 1.1 : 0.55);
      bot.forearmPivot.rotation.x = -0.2 + Math.sin(elapsed * spd * 1.7 + bot.phase) * (haywire ? 0.5 : 0.26);
      bot.wristHead.rotation.y += step * (haywire ? 5.5 : 1.5);

      // Blinding flickering cyan-white welding arc bursts + cascading orange sparks!
      const weldingNow = haywire || Math.sin(elapsed * 2.2 + bot.phase * 2.1) > 0.35;
      const flicker = weldingNow && Math.random() > 0.28;
      bot.arcCore.visible = flicker;
      bot.arcLight.intensity = flicker ? (haywire ? 260 : 145) : 0;

      if (flicker && Math.random() < (haywire ? 0.75 : 0.32)) {
        bot.arcCore.getWorldPosition(tipWorld);
        spawnWeldingArc(tipWorld.x, tipWorld.y, tipWorld.z, haywire ? 8 : 4);
        spawnSparks(tipWorld.x, tipWorld.y, tipWorld.z, haywire ? 10 : 5, 16, 4);
      }
    }

    // ── 4. Animate 4 Star Citizen "T9 Heavy" Yellow Cranes + 4 Triple-Pod Hoists + 6 Molten Crucibles! ──
    for (const crane of factory.t9Cranes) {
      crane.root.position.z = crane.baseZ + Math.sin(elapsed * 0.28 + crane.phase) * 52;
      // Extend & retract twin telescopic chrome hydraulic pistons!
      crane.spreaderGroup.position.y = -5.5 - (0.5 + 0.5 * Math.sin(elapsed * 0.7 + crane.phase)) * 6.5;
      // Articulate grapple claws gently
      const openAngle = crane.payloadDropped ? 0.45 : 0.04;
      for (const c of crane.claws) {
        c.claw.rotation.z = c.side * openAngle;
      }
    }

    for (const hoist of factory.tripleHoists) {
      hoist.root.position.z = hoist.baseZ + Math.cos(elapsed * 0.32 + hoist.phase) * 65;
      // Subtle realistic pendulum sway on multi-ton suspended cargo pods
      hoist.hoistGroup.rotation.x = Math.sin(elapsed * 0.95 + hoist.phase) * 0.08;
      hoist.hoistGroup.rotation.z = Math.cos(elapsed * 0.7 + hoist.phase) * 0.04;
    }

    for (const cruc of factory.crucibles) {
      const pourWave = 0.5 + 0.5 * Math.sin(elapsed * 0.55 + cruc.phase);
      cruc.ladlePivot.rotation.z = cruc.side * (0.25 + pourWave * 0.42);
      cruc.pourStream.scale.set(0.75 + pourWave * 0.45, 1, 0.75 + pourWave * 0.45);
      cruc.moltenLight.intensity = 180 + pourWave * 110;
      if (Math.random() < 0.22) {
        spawnSparks(cruc.x + cruc.side * 0.2, 2.8, cruc.z, 3, 10, 12);
      }
    }

    // ── 5. Automatic Periodic Catastrophic Industrial Accidents! ──
    state.accidentTimer -= step;
    if (state.accidentTimer <= 0) {
      const pick = state.accidentsTriggered % 4;
      if (pick === 0) triggerCraneCargoDrop();
      else if (pick === 1) triggerPressExplosion();
      else if (pick === 2) triggerMoltenSpill();
      else triggerRunawayRobots();
      state.accidentTimer = 8.5 + Math.random() * 4.5;
    }

    // ── 6. Update Dropped Crane Containers & Molten Spill Obstacles ──
    for (let i = droppedObstacles.length - 1; i >= 0; i--) {
      const o = droppedObstacles[i];
      o.life -= step;
      if (!o.landed) {
        o.vy -= 36 * step;
        o.y += o.vy * step;
        if (o.y <= 2.3) {
          o.y = 2.3;
          o.landed = true;
          spawnFireball(o.x, 2.5, o.z, 1.35);
          spawnSteamBurst(o.x, 2.0, o.z, 32);
        }
        o.mesh.position.set(o.x, o.y, o.z);
      }
      if (o.life <= 0) {
        simRoot.remove(o.mesh);
        droppedObstacles.splice(i, 1);
      }
    }

    // ── 7. Update 10 High-Speed Simulated AI Racers + REAL CONVEYOR SPLIT RESHUFFLE LOGIC! ──
    // Rank cars by Z progress
    const sorted = [...racers].sort((a, b) => b.z - a.z);
    sorted.forEach((r, idx) => (r.rank = idx + 1));
    const leader = sorted[0];

    // Check if 1st Place trips an overhead optical safety-routing laser gate on the Center Belt!
    const centerBelt = factory.belts[1];
    if (!centerBelt.reversed && Math.abs(leader.x) < 10.5 && !leader.onRail) {
      for (let gi = 0; gi < factory.sensorGates.length; gi++) {
        const g = factory.sensorGates[gi];
        if (g.cooldown <= 0 && Math.abs(leader.z - g.z) < 9.5) {
          triggerConveyorSplit(gi);
          break;
        }
      }
    }

    for (const r of racers) {
      r.laneTimer -= step;

      // Determine if racer is inside an Overhead Gantry-Crane Rail Ramp Zone!
      let activeRampZone = null;
      for (const rz of FACTORY_CONFIG.rampZones) {
        if (r.z >= rz.startZ && r.z <= rz.exitZ) {
          activeRampZone = rz;
          break;
        }
      }

      // CONVEYOR SPLIT TACTICAL AI:
      // Trailing racers see the Center Belt reversed -> immediately jump UP onto the Overhead Gantry Rails OR shift onto parallel forward belts!
      if (centerBelt.reversed && r.rank > 1) {
        if (activeRampZone && r.z < activeRampZone.topZ + 12 && r.rank <= 6) {
          // Aim straight onto the elevated Overhead Gantry-Crane Rail (x = ±12.5m, y = 11.5m)!
          r.onRail = true;
          r.targetX = r.railSide * 12.5;
        } else if (!r.onRail && Math.abs(r.x) < 10) {
          // Swerve off the reversed Center Belt onto the parallel forward West or East Belt!
          r.targetX = r.railSide * 22;
        }
      } else if (r.laneTimer <= 0 && !r.onRail) {
        r.laneTimer = 1.8 + Math.random() * 2.4;
        const laneChoices = [-22, 0, 22];
        r.targetX = laneChoices[Math.floor(Math.random() * laneChoices.length)] + (Math.random() - 0.5) * 5;
      }

      // Dynamic Hazard Avoidance: swerve sharply around dropped T9 Crane containers & Molten Steel Spills!
      if (!r.onRail) {
        for (const o of droppedObstacles) {
          const dz = o.z - r.z;
          if (dz > 2 && dz < 46 && Math.abs(o.x - r.x) < o.radius + 3.2) {
            r.targetX = o.x > 0 ? Math.max(-24, o.x - 16) : Math.min(24, o.x + 16);
          }
        }
      }

      // Compute Vertical Elevation Y when riding the Overhead Gantry-Crane Launch Ramp -> Rail -> Exit Ramp!
      let targetY = 0.42;
      let pitchAngle = 0;
      if (r.onRail && activeRampZone) {
        r.targetX = r.railSide * 12.5;
        if (r.z < activeRampZone.topZ) {
          const frac = THREE.MathUtils.clamp((r.z - activeRampZone.startZ) / (activeRampZone.topZ - activeRampZone.startZ), 0, 1);
          targetY = 0.42 + frac * 11.5;
          pitchAngle = -0.24;
        } else if (r.z <= activeRampZone.endZ) {
          targetY = 11.95;
          pitchAngle = 0;
          if (r.z > leader.z - 5 && r.z < leader.z + 10) state.overtakesOnRail++;
        } else {
          const frac = THREE.MathUtils.clamp((r.z - activeRampZone.endZ) / (activeRampZone.exitZ - activeRampZone.endZ), 0, 1);
          targetY = 11.95 - frac * 11.5;
          pitchAngle = 0.24;
        }
      } else {
        r.onRail = false;
      }

      // Belt Physics Contribution: Forward belt boosts to 135+ mph; Reversed Center Belt drags 1st place down to 60 mph treadmill!
      let beltBoost = 0;
      if (!r.onRail) {
        if (Math.abs(r.x) < 9.5) beltBoost = centerBelt.reversed ? -32 : 12;
        else if (Math.abs(r.x - -22) < 7.5 || Math.abs(r.x - 22) < 7.5) beltBoost = 10;
      } else {
        beltBoost = 16; // High-speed gantry rail boost to overtake the leader!
      }

      const desiredSpeed = Math.max(24, r.baseSpeed + beltBoost);
      r.currentSpeed += (desiredSpeed - r.currentSpeed) * Math.min(1, step * 4.2);

      const prevX = r.x;
      r.x += (r.targetX - r.x) * Math.min(1, step * 4.5);
      r.y += (targetY - r.y) * Math.min(1, step * 12.0);
      r.z += r.currentSpeed * step;

      if (r.z > 575) {
        r.z = -575;
        r.onRail = false;
      }

      r.mesh.position.set(r.x, r.y, r.z);
      r.mesh.rotation.order = "YXZ";
      r.mesh.rotation.y = Math.atan2(r.x - prevX, Math.max(0.5, r.currentSpeed * step)) * 0.75;
      r.mesh.rotation.x = pitchAngle;
    }

    // ── 8. Integrate Sparks, Fireballs, Steam & Arcs ──
    const sArr = sparkGeo.attributes.position.array;
    for (let i = 0; i < sparkCount; i++) {
      const sp = sparkVel[i];
      if (sp.life > 0) {
        sp.life -= step;
        sp.vy -= 28 * step;
        sArr[i * 3] += sp.vx * step;
        sArr[i * 3 + 1] += sp.vy * step;
        sArr[i * 3 + 2] += sp.vz * step;
        if (sArr[i * 3 + 1] < 0.3) {
          sArr[i * 3 + 1] = 0.3;
          sp.vy = Math.abs(sp.vy) * 0.45;
        }
      } else {
        sArr[i * 3 + 1] = -999;
      }
    }
    sparkGeo.attributes.position.needsUpdate = true;

    const aArr = arcGeo.attributes.position.array;
    for (let i = 0; i < arcCount; i++) {
      const av = arcVel[i];
      if (av.life > 0) {
        av.life -= step;
        aArr[i * 3] += av.vx * step;
        aArr[i * 3 + 1] += av.vy * step;
        aArr[i * 3 + 2] += av.vz * step;
      } else {
        aArr[i * 3 + 1] = -999;
      }
    }
    arcGeo.attributes.position.needsUpdate = true;

    if (fireMat.opacity > 0.01) {
      let alive = 0;
      const fArr = fireGeo.attributes.position.array;
      for (let i = 0; i < fireCount; i++) {
        const f = fireVel[i];
        if (f.life > 0) {
          f.life -= step;
          fArr[i * 3] += f.vx * step;
          fArr[i * 3 + 1] += f.vy * step;
          fArr[i * 3 + 2] += f.vz * step;
          f.vx *= 0.96;
          f.vz *= 0.96;
          alive++;
        } else {
          fArr[i * 3 + 1] = -999;
        }
      }
      fireGeo.attributes.position.needsUpdate = true;
      fireMat.opacity = alive > 0 ? Math.min(0.95, alive / 26) : 0;
    }

    if (steamMat.opacity > 0.01) {
      let alive = 0;
      const stArr = steamGeo.attributes.position.array;
      for (let i = 0; i < steamCount; i++) {
        const st = steamVel[i];
        if (st.life > 0) {
          st.life -= step;
          stArr[i * 3] += st.vx * step;
          stArr[i * 3 + 1] += st.vy * step;
          stArr[i * 3 + 2] += st.vz * step;
          st.vx *= 0.97;
          st.vz *= 0.97;
          alive++;
        } else {
          stArr[i * 3 + 1] = -999;
        }
      }
      steamGeo.attributes.position.needsUpdate = true;
      steamMat.opacity = alive > 0 ? Math.min(0.72, alive / 32) : 0;
    }

    return {
      conveyorReversed: centerBelt.reversed,
      centerBeltMph: Math.round(centerBelt.currentSpeed * 2.1),
      carsOnRail: racers.filter((r) => r.onRail).length,
      cameraShake: state.cameraShake,
      activeAlert: state.activeAlert,
      conveyorSplitCount: state.conveyorSplitCount,
      accidentsTriggered: state.accidentsTriggered,
    };
  }

  return {
    simRoot,
    racers,
    droppedObstacles,
    triggerConveyorSplit,
    triggerCraneCargoDrop,
    triggerPressExplosion,
    triggerMoltenSpill,
    triggerRunawayRobots,
    update,
  };
}
