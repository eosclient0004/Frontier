import * as THREE from "three";
import { createGlowSprite } from "./MegaPlantTextures.js";

/*==========================================================================================================================================
  GIANT MEGA-PLANT — EXACT IK ROBOTICS, WORKING PLAZA CRANE TRANSFER, 45° ELEVATOR & FORGE SIMULATION
  - 16 Interactive Crimson KUKA Robots with Exact 2-Link Analytical IK:
      • 12 Hull-Welding Robots slide along chrome linear rails and weld REAL seams on the sculpted starship hulls!
      • 4 Press-Cell Finishing Robots trace & deburr freshly stamped titanium armor plates on the press out-feed conveyors!
      • Visible glowing molten weld hotspots + surface-normal spark showers + green diagnostic laser cone in Inspect mode!
  - Working Elysium Yellow "40A" Bridge Crane Pick-and-Place State Machine:
      • Automatically lifts the 13.2m Armored Starship Core Module from the West Staging Cradle, traverses the Central Plaza,
        and sets it down on the East Assembly Cradle (plus full Manual Bridge Z / Trolley X / Hoist Y slider override!)
  - 4 Flush 45°-Inclined Yellow Cargo Elevators climbing cleanly between Floor Docks (Y=0) & Upper Mezzanine (Y=22m)
  - 4 Automated Drop-Forge Press Cells with spinning roller conveyors, slamming rams, sparks & rising steam plumes
  - 6 Unmanned 8-Wheel AGVs gliding along unobstructed glossy white-LED highways (ZERO people, ZERO overlaps!)
==========================================================================================================================================*/

function solveAndApplyRobotIK(bot, worldX, worldY, worldZ, slideCarriage = true) {
  const s = bot.dims.scale;
  const ry = bot.root.rotation.y;
  const cosR = Math.cos(ry);
  const sinR = Math.sin(ry);

  const wx = worldX - bot.root.position.x;
  const wy = worldY - bot.root.position.y;
  const wz = worldZ - bot.root.position.z;

  // Transform world delta into bot.root local space via R(-ry)
  const rootLocalX = (wx * cosR - wz * sinR) / s;
  const rootLocalZ = (wx * sinR + wz * cosR) / s;
  const rootLocalY = wy / s;

  if (slideCarriage) {
    bot.carriage.position.x = Math.max(-9.5, Math.min(9.5, rootLocalX));
  }

  const lx = rootLocalX - bot.carriage.position.x;
  const lz = rootLocalZ;
  const ly = rootLocalY;

  const yaw = Math.atan2(lx, lz);
  const horiz = Math.hypot(lx, lz);

  const tz = horiz - bot.dims.shoulderForward;
  const ty = ly - bot.dims.shoulderY;

  const L1 = bot.dims.L1;
  const L2 = bot.dims.L2;
  const minR = Math.abs(L1 - L2) + 0.35;
  const maxR = L1 + L2 - 0.08;
  const r = Math.max(minR, Math.min(maxR, Math.hypot(tz, ty)));

  const cosBeta = Math.max(-1, Math.min(1, (r * r - L1 * L1 - L2 * L2) / (2 * L1 * L2)));
  const beta = Math.acos(cosBeta); // Elbow-up arch over the rail toward the hull/plate
  const gamma = Math.atan2(tz, ty);
  const delta = Math.atan2(L2 * Math.sin(beta), L1 + L2 * Math.cos(beta));
  const alpha = gamma - delta;

  bot.baseYaw.rotation.y = yaw;
  bot.shoulderPitch.rotation.x = alpha;
  bot.elbowPitch.rotation.x = beta;
  bot.wrist.rotation.set(0, 0, 0);
}

export function createMegaPlantSim(plant) {
  const simRoot = new THREE.Group();
  simRoot.name = "MegaPlantParticlesAndFX";
  plant.root.add(simRoot);

  const sparkTex = createGlowSprite("spark");
  const arcTex = createGlowSprite("arc");
  const steamTex = createGlowSprite("steam");

  // ── 1. Incandescent Golden Welding & Forging Sparks (Directed Outward from Steel Surfaces!) ──
  const sparkCount = 960;
  const sparkPos = new Float32Array(sparkCount * 3);
  const sparkVel = Array.from({ length: sparkCount }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
  const sparkMat = new THREE.PointsMaterial({
    map: sparkTex,
    size: 1.9,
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
    size: 4.2,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const arcPoints = new THREE.Points(arcGeo, arcMat);
  arcPoints.frustumCulled = false;
  simRoot.add(arcPoints);

  // ── 3. Industrial Press Cooling Steam Plumes ──
  const steamCount = 240;
  const steamPos = new Float32Array(steamCount * 3);
  const steamVel = Array.from({ length: steamCount }, () => ({ vx: 0, vy: 0, vz: 0, life: 0 }));
  const steamGeo = new THREE.BufferGeometry();
  steamGeo.setAttribute("position", new THREE.BufferAttribute(steamPos, 3));
  const steamMat = new THREE.PointsMaterial({
    map: steamTex,
    size: 14.0,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
  });
  const steamPoints = new THREE.Points(steamGeo, steamMat);
  steamPoints.frustumCulled = false;
  simRoot.add(steamPoints);

  let sparkCursor = 0;
  function spawnDirectionalSparks(x, y, z, normalX, count = 12, speed = 15, upBias = 5) {
    const arr = sparkGeo.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const idx = sparkCursor % sparkCount;
      sparkCursor++;
      const spreadA = (Math.random() - 0.5) * Math.PI * 0.9;
      const spd = (0.35 + Math.random() * 0.85) * speed;
      arr[idx * 3] = x + normalX * 0.18 + (Math.random() - 0.5) * 0.25;
      arr[idx * 3 + 1] = y + (Math.random() - 0.5) * 0.25;
      arr[idx * 3 + 2] = z + (Math.random() - 0.5) * 0.25;
      sparkVel[idx] = {
        vx: normalX * Math.cos(spreadA) * spd + (Math.random() - 0.5) * 3,
        vy: upBias * (Math.random() - 0.35) + (Math.random() - 0.5) * 5,
        vz: Math.sin(spreadA) * spd,
        life: 0.5 + Math.random() * 0.95,
      };
    }
    sparkGeo.attributes.position.needsUpdate = true;
  }

  let arcCursor = 0;
  function spawnArcBurst(x, y, z, count = 5) {
    const arr = arcGeo.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const idx = arcCursor % arcCount;
      arcCursor++;
      const a = Math.random() * Math.PI * 2;
      arr[idx * 3] = x;
      arr[idx * 3 + 1] = y;
      arr[idx * 3 + 2] = z;
      arcVel[idx] = {
        vx: Math.cos(a) * (3 + Math.random() * 7),
        vy: (Math.random() - 0.3) * 6,
        vz: Math.sin(a) * (3 + Math.random() * 7),
        life: 0.12 + Math.random() * 0.18,
      };
    }
    arcGeo.attributes.position.needsUpdate = true;
  }

  let steamCursor = 0;
  function spawnSteam(x, y, z, count = 16) {
    const arr = steamGeo.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const idx = steamCursor % steamCount;
      steamCursor++;
      const a = Math.random() * Math.PI * 2;
      arr[idx * 3] = x + (Math.random() - 0.5) * 3.8;
      arr[idx * 3 + 1] = y + Math.random() * 1.6;
      arr[idx * 3 + 2] = z + (Math.random() - 0.5) * 3.8;
      steamVel[idx] = {
        vx: Math.cos(a) * (2.5 + Math.random() * 5),
        vy: 4.5 + Math.random() * 7.5,
        vz: Math.sin(a) * (2.5 + Math.random() * 5),
        life: 1.3 + Math.random() * 1.4,
      };
    }
    steamGeo.attributes.position.needsUpdate = true;
  }

  // ── Interactive Control State ──
  const state = {
    fleetMode: "auto", // "auto" | "overdrive" | "inspect" | "overload" | "estop"
    manualBridge: false,
    bridgeZ: 0,
    trolleyX: -16,
    hoistDepth: 0.2, // 0..1 (clamped safely when above Starship Hull Bays!)
    cameraShake: 0,
    cargoHolding: false,
    cargoSide: "west", // "west" | "east"
    lastInteraction: "CLICK ANY ROBOT, BRIDGE CRANE, 45° ELEVATOR OR FORGE PRESS IN 3D TO COMMAND IT",
  };

  function setRobotFleetMode(mode) {
    state.fleetMode = mode;
    plant.robots.forEach((bot) => {
      bot.mode = mode;
    });
    const labels = {
      auto: "KUKA FLEET: PRECISION IK SEAM WELDING & STAMPED PLATE FINISHING",
      overdrive: "KUKA FLEET: OVERDRIVE HIGH-SPEED PLASMA SEAM WELDING",
      inspect: "KUKA FLEET: LASER-SCAN DIAGNOSTIC HULL INSPECTION",
      overload: "⚠ KUKA FLEET: HIGH-VOLTAGE PLASMA ARC OVERLOAD!",
      estop: "KUKA FLEET: EMERGENCY SAFETY STOP ENGAGED",
    };
    state.lastInteraction = labels[mode] || state.lastInteraction;
  }

  function cycleAllElevators() {
    plant.elevators.forEach((ev) => {
      ev.autoCycle = false;
      ev.targetProgress = ev.progress > 0.5 ? 0.05 : 0.94;
    });
    state.lastInteraction = "45° INCLINED AUTOMATED CARGO ELEVATORS DISPATCHED!";
  }

  function triggerAllPressSlam() {
    plant.presses.forEach((p) => {
      p.forcedSlam = 1.0;
    });
    state.cameraShake = Math.max(state.cameraShake, 0.72);
    state.lastInteraction = "HYDRAULIC DROP-FORGE PRESS CELLS — SYNCHRONIZED TITANIUM SLAM!";
  }

  function handleObjectClick(meta) {
    if (!meta) return;
    if (meta.type === "robot") {
      const bot = plant.robots.find((b) => b.id === meta.id);
      if (!bot) return;
      const order = ["auto", "overdrive", "inspect", "overload"];
      bot.mode = order[(order.indexOf(bot.mode) + 1) % order.length];
      state.lastInteraction = `ROBOT ${bot.id} (${bot.role.toUpperCase()}) -> [${bot.mode.toUpperCase()}]`;
    } else if (meta.type === "elevator") {
      const ev = plant.elevators.find((e) => e.id === meta.id);
      if (!ev) return;
      ev.autoCycle = false;
      ev.targetProgress = ev.progress > 0.5 ? 0.05 : 0.94;
      state.lastInteraction = `45° CARGO LIFT ${ev.id} DISPATCHED ${ev.targetProgress > 0.5 ? "TO MEZZANINE (Y=22m)" : "TO FLOOR DOCK"}`;
    } else if (meta.type === "press") {
      const pr = plant.presses.find((p) => p.id === meta.id);
      if (!pr) return;
      pr.forcedSlam = 1.0;
      state.lastInteraction = `FORGE PRESS ${pr.id} — MANUAL HYDRAULIC SLAM FIRED!`;
    } else if (meta.type === "bridge") {
      state.manualBridge = !state.manualBridge;
      state.lastInteraction = state.manualBridge
        ? `BRIDGE CRANE ${meta.id}: MANUAL SLIDER CONTROL ACTIVE`
        : `BRIDGE CRANE ${meta.id}: AUTONOMOUS PLAZA MODULE TRANSFER RESUMED`;
    }
  }

  const _tipWorld = new THREE.Vector3();
  const _cargoWorld = new THREE.Vector3();

  // Compute safe hoist column local Y inside trolleyGroup (trolley world Y = 55.4, spreader offset -11.6 -> world Y = 43.8 + colY)
  // Above Starship Hull Bays (|Z| > 58): max depth must keep spreader >= Y = 42.5 (so colY >= -1.3m — clears Y=41.2m clamp arches!)
  // Inside Central Transfer Plaza (|Z| <= 58): can extend cleanly down to pick up Core Module at restY = 4.1 (cargoAttach world Y = 40.6 + colY = 4.1 -> colY = -36.5)
  function updatePlazaTransferCrane(bc, dt, elapsed) {
    const westX = plant.plazaCradles.west.x;
    const eastX = plant.plazaCradles.east.x;
    const restY = plant.plazaCradles.west.restY; // 4.1m

    if (state.manualBridge) {
      bc.root.position.z += (state.bridgeZ - bc.root.position.z) * Math.min(1, dt * 4);
      bc.trolleyGroup.position.x += (state.trolleyX - bc.trolleyGroup.position.x) * Math.min(1, dt * 4);
      const inPlaza = Math.abs(bc.root.position.z) < 54;
      const maxExtend = inPlaza ? 40.7 : 2.0; // Stowed at +4.2m -> clears Y=40.9m clamp arches by 2.4m+ even at full bay extension!
      const targetColY = 4.2 - state.hoistDepth * maxExtend;
      bc.hoistColumn.position.y += (targetColY - bc.hoistColumn.position.y) * Math.min(1, dt * 4);
      bc.magLockMat.color.setHex(0xf59e0b);
      bc.magLockMat.emissive.setHex(0xf59e0b);
      return;
    }

    // Autonomous 28-second pick-and-place transfer cycle across the Central Transfer Plaza (Z = 0)!
    // 0..4s: lower onto source cradle & mag-lock
    // 4..8s: hoist module to Y=24m
    // 8..14s: carry module across plaza from West (-16) to East (+16) (or reverse on odd cycles!)
    // 14..18s: lower module squarely onto target cradle & release
    // 18..22s: retract hoist to clear transit height
    // 22..28s: return to target cradle to begin reverse transfer
    const cycleLen = 28.0;
    const cycleIdx = Math.floor(elapsed / cycleLen);
    const t = elapsed % cycleLen;
    const forward = cycleIdx % 2 === 0;
    const srcX = forward ? westX : eastX;
    const dstX = forward ? eastX : westX;

    // Exact colY so cargoAttach world Y = 51.6 + 3.8 + colY - 14.8 = 40.6 + colY matches restY (4.1) -> colY = -36.5
    const dockColY = restY - 40.6; // -36.5
    const travelColY = -14.0; // module hangs cleanly at Y = 26.6m!
    const idleColY = -6.0;

    let targetX = srcX;
    let targetColY = idleColY;
    let holding = false;

    if (t < 4.0) {
      const u = t / 4.0;
      targetX = srcX;
      targetColY = idleColY + (dockColY - idleColY) * (u * u * (3 - 2 * u));
      holding = u > 0.92;
    } else if (t < 8.0) {
      const u = (t - 4.0) / 4.0;
      targetX = srcX;
      targetColY = dockColY + (travelColY - dockColY) * (u * u * (3 - 2 * u));
      holding = true;
    } else if (t < 15.0) {
      const u = (t - 8.0) / 7.0;
      const smooth = u * u * (3 - 2 * u);
      targetX = srcX + (dstX - srcX) * smooth;
      targetColY = travelColY;
      holding = true;
    } else if (t < 19.0) {
      const u = (t - 15.0) / 4.0;
      targetX = dstX;
      targetColY = travelColY + (dockColY - travelColY) * (u * u * (3 - 2 * u));
      holding = u < 0.92;
    } else if (t < 23.0) {
      const u = (t - 19.0) / 4.0;
      targetX = dstX;
      targetColY = dockColY + (idleColY - dockColY) * (u * u * (3 - 2 * u));
      holding = false;
    } else {
      targetX = dstX;
      targetColY = idleColY;
      holding = false;
    }

    bc.root.position.z += (0 - bc.root.position.z) * Math.min(1, dt * 4);
    bc.trolleyGroup.position.x = targetX;
    bc.hoistColumn.position.y = targetColY;
    state.cargoHolding = holding;

    // Update mag-lock beacon color (Cyan = Locked on Core Module, Amber = Open)
    const lockHex = holding ? 0x38bdf8 : 0xf59e0b;
    bc.magLockMat.color.setHex(lockHex);
    bc.magLockMat.emissive.setHex(lockHex);

    // Position the actual physical Armored Starship Core Module!
    if (holding) {
      bc.root.updateMatrixWorld(true);
      bc.cargoAttach.getWorldPosition(_cargoWorld);
      plant.coreModule.position.copy(_cargoWorld);
    } else {
      const landedX = t >= 18.0 ? dstX : srcX;
      plant.coreModule.position.set(landedX, restY, 0);
    }
  }

  function update(dt, elapsed) {
    const step = Math.min(0.05, dt);
    state.cameraShake = Math.max(0, state.cameraShake - step * 1.15);
    plant.moltenTex.offset.y -= step * 0.28;

    // ── 1. Update All 16 Crimson KUKA 6-Axis Robots via Exact 2-Link Analytical IK! ──
    for (const bot of plant.robots) {
      const m = bot.mode;
      const ringColor =
        m === "overdrive"
          ? 0x38bdf8
          : m === "overload"
            ? 0xff2a18
            : m === "inspect"
              ? 0x22ff88
              : m === "estop"
                ? 0x64748b
                : 0x22c55e;
      bot.modeRingMat.color.setHex(ringColor);
      bot.modeRingMat.emissive.setHex(ringColor);

      if (m === "estop") {
        bot.arcSphere.visible = false;
        bot.arcLight.intensity = 0;
        bot.laserCone.visible = false;
        bot.weldHotspot.visible = false;
        continue;
      }

      const seam = bot.seamTarget;
      const isHull = bot.role === "hull-weld";

      if (m === "inspect") {
        // Retract cleanly away from hull flank and sweep a visible green diagnostic laser scan beam!
        const scanZ = seam.zCenter + Math.sin(elapsed * 0.55 + bot.phase) * (seam.zSpan * 0.6);
        const scanY = (seam.yMin + seam.yMax) * 0.5 + Math.cos(elapsed * 0.9 + bot.phase) * 1.2;
        const standOffX = seam.surfaceX + seam.normalX * (isHull ? 3.2 : 1.6);
        solveAndApplyRobotIK(bot, standOffX, scanY, scanZ, isHull);

        bot.arcSphere.visible = false;
        bot.arcLight.intensity = 0;
        bot.weldHotspot.visible = false;
        bot.laserCone.visible = true;
        continue;
      }

      bot.laserCone.visible = false;
      const spd = m === "overload" ? 2.6 : m === "overdrive" ? 1.8 : 0.85;

      // Real industrial continuous weld seam path along the physical steel rib / armor seam / stamped plate!
      let targetX = seam.surfaceX;
      let targetY = seam.yMin;
      let targetZ = seam.zCenter;

      if (seam.kind === "hull-rib") {
        // Trace vertical rib weld up and down, stepping smoothly between adjacent structural bulkhead ribs!
        const ribCycle = elapsed * 0.35 * spd + bot.phase;
        const ribIdx = Math.floor(ribCycle) % 3; // 3 ribs in this robot's zone (-5, 0, +5m)
        const u = ribCycle % 1.0;
        const seamProgress = u < 0.82 ? u / 0.82 : 1.0; // smooth weld pass, brief dwell at top
        targetZ = seam.zCenter + (ribIdx - 1) * 5.0;
        targetY = seam.yMin + (seam.yMax - seam.yMin) * seamProgress;
      } else if (seam.kind === "hull-panel") {
        // Trace horizontal beveled hull armor plate seam back and forth cleanly along the flank!
        const u = 0.5 + 0.5 * Math.sin(elapsed * 0.42 * spd + bot.phase);
        targetZ = seam.zCenter + (u - 0.5) * 2.0 * seam.zSpan;
        targetY = seam.yMin + (seam.yMax - seam.yMin) * (0.5 + 0.35 * Math.cos(elapsed * 0.85 * spd + bot.phase));
      } else {
        // Press-cell finishing robot tracing the edge of the freshly stamped titanium armor plate on the conveyor!
        const u = Math.sin(elapsed * 0.95 * spd + bot.phase);
        targetZ = seam.zCenter + u * seam.zSpan;
        targetX = seam.surfaceX + Math.cos(elapsed * 1.4 * spd + bot.phase) * 0.65;
        targetY = seam.yMin;
      }

      // Slight electrical jitter ONLY during fault overload mode
      if (m === "overload") {
        targetY += (Math.random() - 0.5) * 0.65;
        targetZ += (Math.random() - 0.5) * 0.65;
      }

      // Apply exact 2-link analytical IK so nozzle tip physically touches (targetX, targetY, targetZ)!
      solveAndApplyRobotIK(bot, targetX, targetY, targetZ, isHull);

      // Update glowing molten weld bead hotspot directly ON the steel surface!
      const activeWeld = m === "overdrive" || m === "overload" || Math.sin(elapsed * 2.2 + bot.phase * 1.3) > -0.35;
      const flicker = activeWeld && Math.random() > 0.16;

      bot.arcSphere.visible = flicker;
      bot.arcLight.intensity = flicker ? (m === "overload" ? 240 : m === "overdrive" ? 170 : 115) : 0;
      bot.weldHotspot.visible = activeWeld;
      bot.weldHotspot.position.set(targetX + seam.normalX * 0.08, targetY, targetZ);

      if (flicker && Math.random() < (m === "overdrive" || m === "overload" ? 0.9 : 0.55)) {
        bot.tipMarker.getWorldPosition(_tipWorld);
        spawnArcBurst(_tipWorld.x, _tipWorld.y, _tipWorld.z, m === "overload" ? 7 : 3);
        spawnDirectionalSparks(
          targetX,
          targetY,
          targetZ,
          seam.normalX,
          m === "overdrive" || m === "overload" ? 13 : 7,
          m === "overload" ? 22 : 14,
          4
        );
      }
    }

    // ── 2. Update 2 Spanning Elysium Yellow "40" Bridge Cranes! ──
    plant.bridgeCranes.forEach((bc) => {
      if (bc.jobMode === "plaza-transfer") {
        updatePlazaTransferCrane(bc, step, elapsed);
      } else {
        // BRIDGE-40B patrols cleanly over BAY-02 (Z = +90 .. +180) with telescoping mast stowed cleanly ABOVE Y=40.9m clamp arches!
        bc.root.position.z = 135 + Math.sin(elapsed * 0.16 + bc.phase) * 42;
        bc.trolleyGroup.position.x = Math.cos(elapsed * 0.24 + bc.phase) * 32;
        bc.hoistColumn.position.y = 3.8 + (0.5 + 0.5 * Math.sin(elapsed * 0.38 + bc.phase)) * 1.4;
      }
    });

    // ── 3. Update 4 Flush Elysium 45°-Inclined Yellow Cargo Elevators (Climbing Floor Y=0 -> Mezzanine Y=22m!) ──
    for (const ev of plant.elevators) {
      if (ev.autoCycle) {
        ev.targetProgress = 0.5 + 0.44 * Math.sin(elapsed * 0.22 + (ev.sideSign > 0 ? 1.6 : 0));
      }
      const diff = ev.targetProgress - ev.progress;
      ev.progress += Math.sign(diff) * Math.min(Math.abs(diff), step * 0.22);
      // Exact 45° line along the sloped mega-wall face: x = sideSign * d, y = d (d ∈ [0.8 .. 20.8m])
      const d = 0.8 + ev.progress * (ev.rise - 1.6);
      ev.platformGroup.position.set(ev.sideSign * d, d, 0);
    }

    // ── 4. Update 4 Automated Drop-Forge Press Cells + Spinning Conveyor Rollers! ──
    for (const p of plant.presses) {
      // Continuously spin steel conveyor rollers
      for (const roller of p.rollers) {
        roller.rotation.x += step * 2.4;
      }

      let ramY = 13.8;
      if (p.forcedSlam > 0) {
        p.forcedSlam = Math.max(0, p.forcedSlam - step * 1.45);
        ramY = p.forcedSlam > 0.5 ? 5.6 + (p.forcedSlam - 0.5) * 16.4 : 5.6;
        if (p.forcedSlam <= 0.55 && !p.wasDown) {
          p.wasDown = true;
          spawnDirectionalSparks(p.x, 4.0, p.z, -p.sideSign, 42, 24, 12);
          spawnSteam(p.x, 4.5, p.z, 20);
          p.forgeLight.intensity = 260;
          state.cameraShake = Math.max(state.cameraShake, 0.55);
        }
      } else {
        const cyc = (elapsed * 0.48 + p.phase) % 1.0;
        if (cyc < 0.74) {
          ramY = 6.0 + (cyc / 0.74) * 9.2;
          p.wasDown = false;
        } else if (cyc < 0.84) {
          const drop = (cyc - 0.74) / 0.1;
          ramY = 15.2 - drop * drop * 9.6;
        } else {
          ramY = 5.6;
          if (!p.wasDown) {
            p.wasDown = true;
            spawnDirectionalSparks(p.x, 4.0, p.z, -p.sideSign, 32, 20, 10);
            spawnSteam(p.x, 4.5, p.z, 14);
            p.forgeLight.intensity = 220;
          }
        }
      }
      p.ramGroup.position.y = ramY;
      p.forgeLight.intensity += (85 - p.forgeLight.intensity) * Math.min(1, step * 5);
    }

    // ── 5. Update 6 Unmanned 8-Wheel AGV Cargo Transporters on Clear Glossy Highways! ──
    for (const agv of plant.agvs) {
      agv.z += agv.dir * agv.speed * step;
      if (agv.z > 245) agv.z = -245;
      else if (agv.z < -245) agv.z = 245;
      agv.mesh.position.z = agv.z;
    }

    // ── 6. Integrate Sparks, Plasma Arcs & Cooling Steam Plumes ──
    const sArr = sparkGeo.attributes.position.array;
    for (let i = 0; i < sparkCount; i++) {
      const sp = sparkVel[i];
      if (sp.life > 0) {
        sp.life -= step;
        sp.vy -= 26 * step;
        sArr[i * 3] += sp.vx * step;
        sArr[i * 3 + 1] += sp.vy * step;
        sArr[i * 3 + 2] += sp.vz * step;
        if (sArr[i * 3 + 1] < 0.2) {
          sArr[i * 3 + 1] = 0.2;
          sp.vy = Math.abs(sp.vy) * 0.45;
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
      bridgeMode: state.manualBridge ? "MANUAL" : state.cargoHolding ? "CARRYING" : "AUTO",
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
