import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { registerHooks } from "node:module";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const THREE_URL = pathToFileURL(path.resolve(__dirname, "../CityBlockStudio/Vendor/three.module.min.js")).href;

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "three") {
      return { url: THREE_URL, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  }
});

const THREE = await import("three");
const { createCentipedeWorld } = await import("./src/worlds/centipede.js");
const { createMantaWorld } = await import("./src/worlds/manta.js");
const { createArmadilloWorld } = await import("./src/worlds/armadillo.js");
const { createKrakenWorld } = await import("./src/worlds/kraken.js");
const { createSwarmWorld } = await import("./src/worlds/swarm.js");
const { createScorpionWorld } = await import("./src/worlds/scorpion.js");
const { createMechanicalScorpion } = await import("./src/scorpion/mechaScorpion.js");
const { posePalpFrame } = await import("./src/scorpion/kinematics.js");

const FACTORIES = [
  createCentipedeWorld,
  createMantaWorld,
  createArmadilloWorld,
  createKrakenWorld,
  createSwarmWorld,
  createScorpionWorld
];

const envNames = new Set();
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
for (const id of ["viewport", "worldPills", "toggleHudBtn", "hud", "creatureTitle", "creatureSub", "envBadge", "dynamicControls", "actionBtn", "focusBtn", "flySpeedVal", "pauseBtn", "resetBtn", "camButtons", "telStatus", "telGrid", "telFps"]) {
  if (!html.includes(`id="${id}"`)) {
    throw new Error(`Missing DOM id="${id}" in index.html`);
  }
}

for (const createFn of FACTORIES) {
  const world = createFn(1);
  if (!world.meta?.id || !world.meta?.environmentName) {
    throw new Error(`Invalid world metadata for ${createFn.name}`);
  }
  envNames.add(world.meta.environmentName);

  const params = {};
  for (const c of world.meta.controls) params[c.key] = c.default;

  let maxMove = 0;
  let prevFocus = null;
  let statuses = new Set();
  let lastOut = null;
  for (let f = 0; f < 900; f++) {
    if (f === 180) world.onTriggerAction();
    const override = (f >= 400 && f < 460) ? { x: 25, y: world.heightAt(25, -20), z: -20 } : null;
    const out = world.update(1 / 60, params, override, null);
    lastOut = out;
    if (!out || !out.focus || !out.anchor || !out.status || !out.metrics?.length) {
      throw new Error(`Invalid update output in ${world.meta.id} at frame ${f}`);
    }
    statuses.add(out.status);
    for (const v of [out.focus.x, out.focus.y, out.focus.z, out.anchor.x, out.anchor.y, out.anchor.z]) {
      if (!Number.isFinite(v)) {
        throw new Error(`Non-finite vector value in ${world.meta.id} at frame ${f}`);
      }
    }
    for (const pt of world.getSamplePoints()) {
      if (!Number.isFinite(pt.x) || !Number.isFinite(pt.y) || !Number.isFinite(pt.z)) {
        throw new Error(`Non-finite sample point in ${world.meta.id} at frame ${f}`);
      }
    }
    if (prevFocus) {
      maxMove = Math.max(maxMove, out.focus.distanceTo(prevFocus));
    }
    prevFocus = out.focus.clone();
  }
  const slowMetric = lastOut.metrics.find(([k]) => k.toLowerCase().includes("slow"));
  const wreckMetric = lastOut.metrics.find(([k]) => k.toLowerCase().includes("wreck"));
  if (!slowMetric || slowMetric[1].includes("(0 hits)")) {
    throw new Error(`Expected creature in ${world.meta.id} to attack & slow cars, got ${JSON.stringify(lastOut.metrics)}`);
  }
  world.dispose();
  if (maxMove > 1.5) {
    throw new Error(`Motion snap detected in ${world.meta.id}: maxFocusStep=${maxMove.toFixed(2)}m`);
  }
  console.log(
    `[OK] ${world.meta.name.padEnd(32)} | env="${world.meta.environmentName}" | maxStep=${maxMove.toFixed(2)}m | ${slowMetric[0]}=${slowMetric[1]} | ${wreckMetric?.[0]}=${wreckMetric?.[1]}`
  );
}

if (envNames.size !== 6) {
  throw new Error(`Expected 6 unique environment names, got ${envNames.size}`);
}

// Detailed Mecha Emperor Scorpion biomechanical & anti-vehicle validation
{
  const testRig = createMechanicalScorpion();
  testRig.root.scale.setScalar(3.8);
  testRig.root.rotation.set(0, 1.15, 0);
  testRig.root.updateMatrixWorld(true);
  const fwd = new THREE.Vector3(Math.sin(1.15), 0, Math.cos(1.15));
  const right = new THREE.Vector3(fwd.z, 0, -fwd.x);
  for (const p of testRig.pedipalps) {
    const contact = new THREE.Vector3()
      .addScaledVector(fwd, 2.6 * 3.8)
      .addScaledVector(right, p.side * 1.3 * 3.8)
      .add(new THREE.Vector3(0, 0.85 * 3.8, 0));
    posePalpFrame(p, testRig, { contact, yaw: 1.15 - p.side * 0.25, pitch: 0.04, roll: 0, jawAngle: -0.25 });
  }
  testRig.root.updateMatrixWorld(true);
  const mL = testRig.body.worldToLocal(testRig.pedipalps[0].muzzle.getWorldPosition(new THREE.Vector3()));
  const mR = testRig.body.worldToLocal(testRig.pedipalps[1].muzzle.getWorldPosition(new THREE.Vector3()));
  if (Math.abs(mL.x + mR.x) > 0.02 || Math.abs(mL.y - mR.y) > 0.02 || Math.abs(mL.z - mR.z) > 0.02) {
    throw new Error(`Pedipalp mirror asymmetry detected at rotated yaw: L=${mL.toArray()} R=${mR.toArray()}`);
  }

  const scorpWorld = createScorpionWorld(1);
  if (!testRig.winchDrum) throw new Error("Expected tail-tip winchDrum on mechanical scorpion");
  if (testRig.root.getObjectByName("Harpoon_rail_barrel")) {
    throw new Error("Pedipalp grippers should not contain harpoon gun barrel");
  }
  const p = { speed: 1.0, winchReach: 1.0, tailReach: 1.0 };
  let maxSlide = 0;
  let maxTipErr = 0;
  let minPlanted = 8;
  let stoppedFrames = 0;
  let attachedFrames = 0;
  let movedWhileAttached = 0;
  let grabbedFrames = 0;
  let prevScorpPos = null;
  let prev = null;
  const tipPos = new THREE.Vector3();
  for (let f = 0; f < 1200; f++) {
    if (f === 180 || f === 520) scorpWorld.onTriggerAction();
    const playerDrive = (f >= 240 && f < 600) ? { throttle: 1, steer: 0 } : null;
    const out = scorpWorld.update(1 / 60, p, null, playerDrive);
    const g = out.debugGait;
    let planted = 0;
    const cur = [];
    for (let i = 0; i < g.legStates.length; i++) {
      const st = g.legStates[i];
      st.leg.tip.getWorldPosition(tipPos);
      if (f > 5) maxTipErr = Math.max(maxTipErr, tipPos.distanceTo(st.current));
      if (!st.stepping) {
        planted++;
        if (prev && !prev[i].stepping) {
          maxSlide = Math.max(maxSlide, Math.hypot(st.current.x - prev[i].x, st.current.z - prev[i].z));
        }
      }
      cur.push({ x: st.current.x, z: st.current.z, stepping: st.stepping });
    }
    prev = cur;
    minPlanted = Math.min(minPlanted, planted);
    if (out.carSummaries.some(c => c.state === "STOPPED" || c.state === "CLAMPED")) stoppedFrames++;
    if (out.carSummaries.some(c => c.state === "CLAMPED")) grabbedFrames++;
    if (out.debugWinch?.state === "attached") {
      attachedFrames++;
      if (prevScorpPos && out.focus.distanceTo(prevScorpPos) > 0.05) {
        movedWhileAttached++;
      }
    }
    prevScorpPos = out.focus.clone();
  }
  scorpWorld.dispose();
  if (maxSlide > 0.01) throw new Error(`Scorpion stance foot slide too large: ${maxSlide.toFixed(3)}m`);
  if (maxTipErr > 0.5) throw new Error(`Scorpion leg IK tip error too large: ${maxTipErr.toFixed(3)}m`);
  if (minPlanted < 4) throw new Error(`Scorpion gait stability violated: minPlanted=${minPlanted}`);
  if (stoppedFrames < 60) throw new Error(`Scorpion did not stop vehicles enough: stoppedFrames=${stoppedFrames}`);
  if (grabbedFrames < 20) throw new Error(`Pincers did not physically grab/hoist vehicles enough: grabbedFrames=${grabbedFrames}`);
  if (attachedFrames < 60) throw new Error(`Tail winch did not attach long enough: attachedFrames=${attachedFrames}`);
  if (movedWhileAttached < 20) throw new Error(`Scorpion did not move while attached to winch: movedWhileAttached=${movedWhileAttached}`);
  console.log(
    `[OK] Scorpion Tail-Winch & Grippers | stanceSlide=${maxSlide.toFixed(3)}m | maxTipErr=${maxTipErr.toFixed(3)}m | minPlanted=${minPlanted}/8 | attached=${attachedFrames}f (moved=${movedWhileAttached}f) | grabbed=${grabbedFrames}f | stopped=${stoppedFrames}f`
  );
}
console.log("ALL 6 PROCEDURAL CREATURE WORLDS VALIDATED SUCCESSFULLY!");
