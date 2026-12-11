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

// Detailed Mecha Emperor Scorpion biomechanical, tail-smoothness & winch-pull validation
{
  const testRig = createMechanicalScorpion();
  if (!testRig.winchDrum) throw new Error("Expected tail-tip winchDrum on mechanical scorpion");
  if (testRig.pedipalps.length !== 0 || testRig.root.getObjectByName("Chela_Gripper_L") || testRig.root.getObjectByName("Chela_Gripper_R")) {
    throw new Error("Expected pincer claws to be removed from mechanical scorpion");
  }

  const scorpWorld = createScorpionWorld(1);
  const p = { speed: 1.0, winchReach: 1.0, tailReach: 1.0 };
  let maxSlide = 0;
  let maxTipErr = 0;
  let minPlanted = 8;
  let stoppedFrames = 0;
  let attachedFrames = 0;
  let movedWhileAttached = 0;
  let backwardFrames = 0;
  let sidewaysFrames = 0;
  let maxTailJointStep = 0;
  let prevScorpPos = null;
  let prevTailRot = null;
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
    if (out.carSummaries.some(c => c.state === "STOPPED")) stoppedFrames++;
    if (out.debugWinch?.state === "attached") {
      attachedFrames++;
      if (prevScorpPos && out.focus.distanceTo(prevScorpPos) > 0.05) movedWhileAttached++;
      if (out.debugMotion.fwdVel < -3.0) backwardFrames++;
      if (Math.abs(out.debugMotion.rightVel) > 3.0) sidewaysFrames++;
    }
    if (prevTailRot) {
      for (let j = 0; j < 6; j++) {
        maxTailJointStep = Math.max(maxTailJointStep, Math.abs(out.debugMotion.tailRot[j] - prevTailRot[j]));
      }
    }
    prevTailRot = out.debugMotion.tailRot;
    prevScorpPos = out.focus.clone();
  }
  scorpWorld.dispose();
  if (maxSlide > 0.01) throw new Error(`Scorpion stance foot slide too large: ${maxSlide.toFixed(3)}m`);
  if (maxTipErr > 0.5) throw new Error(`Scorpion leg IK tip error too large: ${maxTipErr.toFixed(3)}m`);
  if (minPlanted < 4) throw new Error(`Scorpion gait stability violated: minPlanted=${minPlanted}`);
  if (stoppedFrames < 60) throw new Error(`Scorpion did not stop vehicles enough: stoppedFrames=${stoppedFrames}`);
  if (attachedFrames < 60) throw new Error(`Tail winch did not attach long enough: attachedFrames=${attachedFrames}`);
  if (movedWhileAttached < 20) throw new Error(`Scorpion did not move while attached to winch: movedWhileAttached=${movedWhileAttached}`);
  if (backwardFrames < 30 || sidewaysFrames < 30) {
    throw new Error(`Expected backwards (${backwardFrames}f) & sideways (${sidewaysFrames}f) hauling while attached`);
  }
  if (maxTailJointStep > 0.12) {
    throw new Error(`Tail joint step snapped too fast: maxTailJointStep=${maxTailJointStep.toFixed(3)} rad/frame`);
  }
  console.log(
    `[OK] Scorpion Omni-Gait & Smooth Tail-Winch | stanceSlide=${maxSlide.toFixed(3)}m | maxTipErr=${maxTipErr.toFixed(3)}m | maxTailStep=${maxTailJointStep.toFixed(3)}rad | back=${backwardFrames}f side=${sidewaysFrames}f | stopped=${stoppedFrames}f`
  );
}
console.log("ALL 6 PROCEDURAL CREATURE WORLDS VALIDATED SUCCESSFULLY!");
