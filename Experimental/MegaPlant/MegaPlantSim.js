import * as THREE from "three";
import { createGlowSprite } from "./MegaPlantTextures.js";

/*==========================================================================================================================================
  GIANT MEGA-PLANT — INTERACTIVE ROBOTICS, CRANE, 45° ELEVATOR, FORGE & SPARK SIMULATION ENGINE
  - 16 Interactive Crimson KUKA 6-Axis Robots: click ANY robot in 3D or switch fleet modes (Auto / Overdrive / Inspect / Arc Overload!)
  - 2 Colossal Elysium Yellow "40" Bridge Cranes: supports BOTH smooth automated traversal AND live Manual Bridge Z / Trolley X / Hoist Y control!
  - 4 Interactive 45°-Inclined Yellow Cargo Elevators riding diagonally up/down the 45° mega-walls (click to dispatch!)
  - 4 Heavy Drop-Forge Stamping Presses slamming glowing white-hot titanium slabs with spark fountains & steam clouds (click for instant slam!)
  - 8 Unmanned Automated AGV Cargo Shuttles gliding smoothly along the glossy reflective white-LED floor tracks (ZERO people!)
==========================================================================================================================================*/

export function createMegaPlantSim(plant) {
  const simRoot = new THREE.Group();
  simRoot.name = "MegaPlantParticlesAndFX";
  plant.root.add(simRoot);

  const sparkTex = createGlowSprite("spark");
  const arcTex = createGlowSprite("arc");
  const steamTex = createGlowSprite("steam");

  // ── 1. High-Density Incandescent Golden Welding & Forging Sparks (Cascading onto the Glossy Floor!) ──
  const sparkCount = 900;
  const sparkPos = new Float32Array(sparkCount * 3);
  const sparkVel = Array.from({ length: sparkCount }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
  const sparkMat = new THREE.PointsMaterial({
    map: sparkTex,
    size: 2.2,
    transparent: true,
    opacity: 0.96,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
  sparkPoints.frustumCulled = false;
  simRoot.add(sparkPoints);

  // ── 2. Blinding Cyan-White Plasma Welding Arc Flashes ──
  const arcCount = 180;
  const arcPos = new Float32Array(arcCount * 3);
  const arcVel = Array.from({ length: arcCount }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  const arcGeo = new THREE.BufferGeometry();
  arcGeo.setAttribute("position", new THREE.BufferAttribute(arcPos, 3));
  const arcMat = new THREE.PointsMaterial({
    map: arcTex,
    size: 4.8,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const arcPoints = new THREE.Points(arcGeo, arcMat);
  arcPoints.frustumCulled = false;
  simRoot.add(arcPoints);

  // ── 3. Industrial Press Steam & Cooling Vent Plumes ──
  const steamCount = 260;
  const steamPos = new Float32Array(steamCount * 3);
  const steamVel = Array.from({ length: steamCount }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  const steamGeo = new THREE.BufferGeometry();
  steamGeo.setAttribute("position", new THREE.BufferAttribute(steamPos, 3));
  const steamMat = new THREE.PointsMaterial({
    map: steamTex,
    size: 16.0,
    transparent: true,
    opacity: 0.56,
    depthWrite: false,
  });
  const steamPoints = new THREE.Points(steamGeo, steamMat);
  steamPoints.frustumCulled = false;
  simRoot.add(steamPoints);

  let sparkCursor = 0;
  function spawnSparks(x, y, z, count = 16, speed = 18, upBias = 8) {
    const arr = sparkGeo.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const idx = sparkCursor % sparkCount;
      sparkCursor++;
      const a = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random() * 0.85) * speed;
      arr[idx * 3] = x + (Math.random() - 0.5) * 0.8;
      arr[idx * 3 + 1] = y + (Math.random() - 0.5) * 0.6;
      arr[idx * 3 + 2] = z + (Math.random() - 0.5) * 0.8;
      sparkVel[idx] = {
        vx: Math.cos(a) * spd,
        vy: upBias * (0.1 + Math.random() * 0.9),
        vz: Math.sin(a) * spd,
        life: 0.55 + Math.random() * 0.95,
      };
    }
    sparkGeo.attributes.position.needsUpdate = true;
  }

  let arcCursor = 0;
  function spawnArcBurst(x, y, z, count = 6) {
    const arr = arcGeo.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const idx = arcCursor % arcCount;
      arcCursor++;
      const a = Math.random() * Math.PI * 2;
      arr[idx * 3] = x;
      arr[idx * 3 + 1] = y;
      arr[idx * 3 + 2] = z;
      arcVel[idx] = {
        vx: Math.cos(a) * (4 + Math.random() * 10),
        vy: (Math.random() - 0.3) * 8,
        vz: Math.sin(a) * (4 + Math.random() * 10),
        life: 0.14 + Math.random() * 0.22,
      };
    }
    arcGeo.attributes.position.needsUpdate = true;
  }

  let steamCursor = 0;
  function spawnSteam(x, y, z, count = 18) {
    const arr = steamGeo.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const idx = steamCursor % steamCount;
      steamCursor++;
      const a = Math.random() * Math.PI * 2;
      arr[idx * 3] = x + (Math.random() - 0.5) * 4.5;
      arr[idx * 3 + 1] = y + Math.random() * 2;
      arr[idx * 3 + 2] = z + (Math.random() - 0.5) * 4.5;
      steamVel[idx] = {
        vx: Math.cos(a) * (3 + Math.random() * 6),
        vy: 5 + Math.random() * 9,
        vz: Math.sin(a) * (3 + Math.random() * 6),
        life: 1.4 + Math.random() * 1.6,
      };
    }
    steamGeo.attributes.position.needsUpdate = true;
  }

  // ── Interactive Control State ──
  const state = {
    fleetMode: "auto", // "auto" | "overdrive" | "inspect" | "overload" | "estop"
    manualBridge: false,
    bridgeZ: -65,
    trolleyX: 0,
    hoistDepth: 0.35, // 0..1
    cameraShake: 0,
    lastInteraction: "CLICK ANY ROBOT, BRIDGE CRANE, 45° ELEVATOR OR PRESS IN 3D TO COMMAND IT",
  };

  function setRobotFleetMode(mode) {
    state.fleetMode = mode;
    plant.robots.forEach((bot) => {
      bot.mode = mode;
    });
    const labels = {
      auto: "KUKA ROBOT FLEET: AUTOMATED MEGA-HULL WELDING",
      overdrive: "KUKA ROBOT FLEET: OVERDRIVE PLASMA CUTTING (MAX SPARKS!)",
      inspect: "KUKA ROBOT FLEET: DIAGNOSTIC INSPECTION POSE",
      overload: "⚠ KUKA ROBOT FLEET: HIGH-VOLTAGE ARC OVERLOAD HAZARD!",
      estop: "KUKA ROBOT FLEET: EMERGENCY SAFETY STOP ENGAGED",
    };
    state.lastInteraction = labels[mode] || state.lastInteraction;
  }

  function cycleAllElevators() {
    plant.elevators.forEach((ev) => {
      ev.autoCycle = false;
      ev.targetProgress = ev.progress > 0.5 ? 0.08 : 0.92;
    });
    state.lastInteraction = "45° INCLINED AUTOMATED CARGO ELEVATORS DISPATCHED!";
  }

  function triggerAllPressSlam() {
    plant.presses.forEach((p) => {
      p.forcedSlam = 1.0;
    });
    state.cameraShake = Math.max(state.cameraShake, 0.75);
    state.lastInteraction = "HYDRAULIC DROP-FORGE STAMPING PRESSES — SYNCHRONIZED TITANIUM SLAM!";
  }

  // Direct 3D Raycast Click Interaction Handler!
  function handleObjectClick(meta) {
    if (!meta) return;
    if (meta.type === "robot") {
      const bot = plant.robots.find((b) => b.id === meta.id);
      if (!bot) return;
      const order = ["auto", "overdrive", "inspect", "overload"];
      bot.mode = order[(order.indexOf(bot.mode) + 1) % order.length];
      state.lastInteraction = `ROBOT ${bot.id} SWITCHED TO [${bot.mode.toUpperCase()}] MODE`;
    } else if (meta.type === "elevator") {
      const ev = plant.elevators.find((e) => e.id === meta.id);
      if (!ev) return;
      ev.autoCycle = false;
      ev.targetProgress = ev.progress > 0.5 ? 0.08 : 0.92;
      state.lastInteraction = `45° ELEVATOR ${ev.id} DISPATCHED ${ev.targetProgress > 0.5 ? "UPWARD" : "DOWNWARD"}`;
    } else if (meta.type === "press") {
      const pr = plant.presses.find((p) => p.id === meta.id);
      if (!pr) return;
      pr.forcedSlam = 1.0;
      state.lastInteraction = `FORGE PRESS ${pr.id} — MANUAL HYDRAULIC SLAM FIRED!`;
    } else if (meta.type === "bridge") {
      state.manualBridge = !state.manualBridge;
      state.lastInteraction = state.manualBridge
        ? `BRIDGE CRANE ${meta.id}: MANUAL SLIDER CONTROL ACTIVE`
        : `BRIDGE CRANE ${meta.id}: AUTONOMOUS TRAVERSAL RESUMED`;
    }
  }

  const _tipWorld = new THREE.Vector3();

  function update(dt, elapsed) {
    const step = Math.min(0.05, dt);
    state.cameraShake = Math.max(0, state.cameraShake - step * 1.1);
    plant.moltenTex.offset.y -= step * 0.3;

    // ── 1. Update All 16 Crimson KUKA 6-Axis Articulated Welding Robots! ──
    for (const bot of plant.robots) {
      const m = bot.mode;
      const ringColor =
        m === "overdrive" ? 0x38bdf8 : m === "overload" ? 0xff2a18 : m === "inspect" ? 0xf59e0b : m === "estop" ? 0x64748b : 0x22c55e;
      bot.modeRingMat.color.setHex(ringColor);
      bot.modeRingMat.emissive.setHex(ringColor);

      if (m === "estop") {
        bot.arcSphere.visible = false;
        bot.arcLight.intensity = 0;
        continue;
      }

      const spd = m === "overload" ? 4.4 : m === "overdrive" ? 2.1 : m === "inspect" ? 0.35 : 1.0;
      // Slide cleanly along crimson rail beside the suspended 108m mega-hull!
      const railSlide = m === "inspect" ? 0 : Math.sin(elapsed * 0.42 * spd + bot.phase) * 9.5;
      bot.carriage.position.x = railSlide; // local X runs along world Z because root is rotated ±90°!

      if (m === "inspect") {
        bot.baseYaw.rotation.y += (0 - bot.baseYaw.rotation.y) * Math.min(1, step * 3);
        bot.shoulderPitch.rotation.x += (-0.25 - bot.shoulderPitch.rotation.x) * Math.min(1, step * 3);
        bot.elbowPitch.rotation.x += (0.55 - bot.elbowPitch.rotation.x) * Math.min(1, step * 3);
        bot.arcSphere.visible = false;
        bot.arcLight.intensity = 0;
      } else {
        bot.baseYaw.rotation.y = Math.sin(elapsed * 0.9 * spd + bot.phase) * (m === "overload" ? 1.1 : 0.42);
        bot.shoulderPitch.rotation.x = 0.25 + Math.sin(elapsed * 1.15 * spd + bot.phase) * 0.28;
        bot.elbowPitch.rotation.x = -0.35 + Math.cos(elapsed * 1.35 * spd + bot.phase) * 0.34;
        bot.wrist.rotation.z += step * (m === "overload" ? 8.0 : 2.2);

        const activeWeld = m === "overdrive" || m === "overload" || Math.sin(elapsed * 1.8 + bot.phase * 1.7) > 0.15;
        const flicker = activeWeld && Math.random() > 0.22;
        bot.arcSphere.visible = flicker;
        bot.arcLight.intensity = flicker ? (m === "overload" ? 260 : m === "overdrive" ? 185 : 120) : 0;

        if (flicker && Math.random() < (m === "overdrive" || m === "overload" ? 0.85 : 0.45)) {
          bot.arcSphere.getWorldPosition(_tipWorld);
          spawnArcBurst(_tipWorld.x, _tipWorld.y, _tipWorld.z, m === "overload" ? 8 : 4);
          spawnSparks(
            _tipWorld.x,
            _tipWorld.y,
            _tipWorld.z,
            m === "overdrive" || m === "overload" ? 14 : 7,
            m === "overload" ? 26 : 16,
            4
          );
        }
      }
    }

    // ── 2. Update 2 Colossal Elysium Yellow "40" Spanning Bridge Cranes! ──
    plant.bridgeCranes.forEach((bc, idx) => {
      if (idx === 0 && state.manualBridge) {
        bc.root.position.z += (state.bridgeZ - bc.root.position.z) * Math.min(1, step * 4);
        bc.trolleyGroup.position.x += (state.trolleyX - bc.trolleyGroup.position.x) * Math.min(1, step * 4);
        const targetY = -7.5 - state.hoistDepth * 14.5;
        bc.hoistColumn.position.y += (targetY - bc.hoistColumn.position.y) * Math.min(1, step * 4);
      } else {
        bc.root.position.z = bc.baseZ + Math.sin(elapsed * 0.18 + bc.phase) * 65;
        bc.trolleyGroup.position.x = Math.cos(elapsed * 0.26 + bc.phase) * 44;
        bc.hoistColumn.position.y = -9.5 - (0.5 + 0.5 * Math.sin(elapsed * 0.45 + bc.phase)) * 10.5;
      }
    });

    // ── 3. Update 4 Interactive Elysium 45°-Inclined Yellow Cargo Elevators! ──
    for (const ev of plant.elevators) {
      if (ev.autoCycle) {
        ev.targetProgress = 0.5 + 0.42 * Math.sin(elapsed * 0.24 + (ev.sideSign > 0 ? 1.5 : 0));
      }
      const diff = ev.targetProgress - ev.progress;
      ev.progress += Math.sign(diff) * Math.min(Math.abs(diff), step * 0.24);
      // 45° diagonal position along track (track length 64m -> dx = -sideSign * d * cos(45°), dy = d * sin(45°))
      const d = ev.progress * 54;
      const diag = d * Math.SQRT1_2;
      ev.platformGroup.position.set(-ev.sideSign * diag, diag, 0);
    }

    // ── 4. Update 4 Interactive Drop-Forge Stamping Presses! ──
    for (const p of plant.presses) {
      let ramY = 15.5;
      if (p.forcedSlam > 0) {
        p.forcedSlam = Math.max(0, p.forcedSlam - step * 1.4);
        ramY = p.forcedSlam > 0.5 ? 5.6 + (p.forcedSlam - 0.5) * 20 : 5.6;
        if (p.forcedSlam <= 0.55 && !p.wasDown) {
          p.wasDown = true;
          spawnSparks(p.x, 4.0, p.z, 48, 28, 16);
          spawnSteam(p.x, 4.5, p.z, 22);
          p.forgeLight.intensity = 280;
          state.cameraShake = Math.max(state.cameraShake, 0.55);
        }
      } else {
        const cyc = (elapsed * 0.52 + p.phase) % 1.0;
        if (cyc < 0.74) {
          ramY = 6.2 + (cyc / 0.74) * 10.5;
          p.wasDown = false;
        } else if (cyc < 0.84) {
          const drop = (cyc - 0.74) / 0.1;
          ramY = 16.7 - drop * drop * 11.1;
        } else {
          ramY = 5.6;
          if (!p.wasDown) {
            p.wasDown = true;
            spawnSparks(p.x, 4.0, p.z, 36, 24, 14);
            spawnSteam(p.x, 4.5, p.z, 16);
            p.forgeLight.intensity = 240;
          }
        }
      }
      p.ramGroup.position.y = ramY;
      p.forgeLight.intensity += (85 - p.forgeLight.intensity) * Math.min(1, step * 5);
    }

    // ── 5. Update 8 Unmanned Automated AGV Cargo Shuttles! ──
    for (const agv of plant.agvs) {
      agv.z += agv.dir * agv.speed * step;
      if (agv.z > 315) agv.z = -315;
      else if (agv.z < -315) agv.z = 315;
      agv.mesh.position.z = agv.z;
    }

    // ── 6. Integrate Sparks, Plasma Arcs & Press Steam Plumes! ──
    const sArr = sparkGeo.attributes.position.array;
    for (let i = 0; i < sparkCount; i++) {
      const sp = sparkVel[i];
      if (sp.life > 0) {
        sp.life -= step;
        sp.vy -= 26 * step;
        sArr[i * 3] += sp.vx * step;
        sArr[i * 3 + 1] += sp.vy * step;
        sArr[i * 3 + 2] += sp.vz * step;
        // Bounce incandescent sparks dramatically off the glossy reflective steel assembly floor!
        if (sArr[i * 3 + 1] < 0.25) {
          sArr[i * 3 + 1] = 0.25;
          sp.vy = Math.abs(sp.vy) * 0.48;
          sp.vx *= 0.82;
          sp.vz *= 0.82;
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
      } else {
        stArr[i * 3 + 1] = -999;
      }
    }
    steamGeo.attributes.position.needsUpdate = true;

    return {
      cameraShake: state.cameraShake,
      lastInteraction: state.lastInteraction,
      activeWelders: plant.robots.filter((r) => r.mode !== "estop" && r.mode !== "inspect").length,
      bridgeMode: state.manualBridge ? "MANUAL" : "AUTO",
    };
  }

  return {
    state,
    setRobotFleetMode,
    cycleAllElevators,
    triggerAllPressSlam,
    handleObjectClick,
    setManualBridge: (on) => (state.manualBridge = Boolean(on)),
    setBridgeControls: ({ z, x, depth }) => {
      state.manualBridge = true;
      if (z !== undefined) state.bridgeZ = z;
      if (x !== undefined) state.trolleyX = x;
      if (depth !== undefined) state.hoistDepth = depth;
    },
    update,
  };
}
