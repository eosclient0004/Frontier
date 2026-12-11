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
const { createStingrayWorld } = await import("./src/worlds/stingray.js");
const { createBuffaloWorld } = await import("./src/worlds/buffalo.js");
const { createAntlionWorld } = await import("./src/worlds/antlion.js");
const { createShrimpWorld } = await import("./src/worlds/shrimp.js");
const { createStagBeetleWorld } = await import("./src/worlds/stagbeetle.js");
const { createHeronWorld } = await import("./src/worlds/heron.js");
const { createSpiderWorld } = await import("./src/worlds/spider.js");
const { createMechanicalScorpion } = await import("./src/scorpion/mechaScorpion.js");
const { posePalpFrame } = await import("./src/scorpion/kinematics.js");
const { createCarConvoy } = await import("./src/shared/carConvoy.js");

const FACTORIES = [
  createCentipedeWorld,
  createMantaWorld,
  createArmadilloWorld,
  createKrakenWorld,
  createSwarmWorld,
  createScorpionWorld,
  createStingrayWorld,
  createBuffaloWorld,
  createAntlionWorld,
  createShrimpWorld,
  createStagBeetleWorld,
  createHeronWorld,
  createSpiderWorld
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
  if (world.meta.id === "manta") {
    const hostilityMetric = lastOut.metrics.find(([k]) => k.toLowerCase().includes("hostility"));
    if (!hostilityMetric || !hostilityMetric[1].startsWith("0")) {
      throw new Error(`Expected peaceful non-attacking manta squadron, got ${JSON.stringify(lastOut.metrics)}`);
    }
    if (lastOut.carSummaries.some(c => c.state !== "RACING" || c.pct < 99)) {
      throw new Error(`Manta must NOT attack or slow rovers, got ${JSON.stringify(lastOut.carSummaries)}`);
    }
    world.dispose();
    if (maxMove > 1.5) {
      throw new Error(`Motion snap detected in ${world.meta.id}: maxFocusStep=${maxMove.toFixed(2)}m`);
    }
    console.log(
      `[OK] ${world.meta.name.padEnd(32)} | env="${world.meta.environmentName}" | maxStep=${maxMove.toFixed(2)}m | ${hostilityMetric[0]}=${hostilityMetric[1]} | All Rovers 100%`
    );
    continue;
  }
  if (world.meta.id === "swarm") {
    const visMetric = lastOut.metrics.find(([k]) => k.toLowerCase().includes("visibility"));
    if (!visMetric) {
      throw new Error(`Expected visibility metric in swarm, got ${JSON.stringify(lastOut.metrics)}`);
    }
    if (lastOut.carSummaries.some(c => c.state !== "RACING" || c.pct < 99)) {
      throw new Error(`Swarm must NOT attack or slow vehicles, got ${JSON.stringify(lastOut.carSummaries)}`);
    }
    world.dispose();
    if (maxMove > 1.5) {
      throw new Error(`Motion snap detected in ${world.meta.id}: maxFocusStep=${maxMove.toFixed(2)}m`);
    }
    console.log(
      `[OK] ${world.meta.name.padEnd(32)} | env="${world.meta.environmentName}" | maxStep=${maxMove.toFixed(2)}m | ${visMetric[0]}=${visMetric[1]} | All Cars 100% Racing`
    );
    continue;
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
  const extraMetric = wreckMetric || lastOut.metrics[2];
  console.log(
    `[OK] ${world.meta.name.padEnd(32)} | env="${world.meta.environmentName}" | maxStep=${maxMove.toFixed(2)}m | ${slowMetric[0]}=${slowMetric[1]} | ${extraMetric?.[0]}=${extraMetric?.[1]}`
  );
}

if (envNames.size !== 13) {
  throw new Error(`Expected 13 unique environment names, got ${envNames.size}`);
}

// Detailed Mecha Emperor Scorpion Pack, Pincers, Smooth Tail-Winch & Evasive Convoy validation
{
  const testRig = createMechanicalScorpion();
  if (!testRig.winchDrum) throw new Error("Expected tail-tip winchDrum on mechanical scorpion");
  if (testRig.pedipalps.length !== 2 || !testRig.root.getObjectByName("Chela_Gripper_L") || !testRig.root.getObjectByName("Chela_Gripper_R")) {
    throw new Error("Expected restored crusher pincer claws on mechanical scorpion");
  }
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
    posePalpFrame(p, testRig, { contact, yaw: 1.15 - p.side * 0.25, pitch: 0.04, roll: 0, jawAngle: -0.25 }, new THREE.Vector3(0, 0, 1.48));
  }
  testRig.root.updateMatrixWorld(true);
  const mL = testRig.body.worldToLocal(testRig.pedipalps[0].muzzle.getWorldPosition(new THREE.Vector3()));
  const mR = testRig.body.worldToLocal(testRig.pedipalps[1].muzzle.getWorldPosition(new THREE.Vector3()));
  if (Math.abs(mL.x + mR.x) > 0.02 || Math.abs(mL.y - mR.y) > 0.02 || Math.abs(mL.z - mR.z) > 0.02) {
    throw new Error(`Pedipalp mirror asymmetry detected: L=${mL.toArray()} R=${mR.toArray()}`);
  }

  // Verify AI cars actively avoid stationary scorpion obstacles instead of blindly running into them
  {
    const testScene = new THREE.Scene();
    const evConvoy = createCarConvoy(testScene, {
      carCount: 4,
      trackRadiusX: 70,
      trackRadiusZ: 58,
      wobbleAmp: 10,
      wobbleFreq: 2,
      heightFn: () => 0,
      baseSpeed: 30
    });
    const fakeObs = [
      { pos: evConvoy.cars[0].pos.clone().addScaledVector(evConvoy.cars[0].forward, 26), radius: 8.5 }
    ];
    let minObsDist = Infinity;
    for (let f = 0; f < 180; f++) {
      evConvoy.update(1 / 60, null, null, fakeObs);
      minObsDist = Math.min(minObsDist, evConvoy.cars[0].pos.distanceTo(fakeObs[0].pos));
    }
    if (minObsDist < 7.5) {
      throw new Error(`AI car blindly ran too close into stationary scorpion obstacle: minDist=${minObsDist.toFixed(2)}m`);
    }
  }

  const scorpWorld = createScorpionWorld(1);
  const p = { speed: 1.0, winchReach: 1.0, tailReach: 1.0 };
  let maxSlide = 0;
  let maxTipErr = 0;
  let minPlanted = 8;
  let stoppedFrames = 0;
  let grabbedFrames = 0;
  let attachedFrames = 0;
  let movedWhileAttached = 0;
  let backwardFrames = 0;
  let sidewaysFrames = 0;
  let undergroundFrames = 0;
  let emergingFrames = 0;
  let maxTailJointStep = 0;
  let scorpionCount = 0;
  let prevScorpPos = null;
  let prevTailRots = null;
  let prevFeet = null;
  let prevBurrowStates = null;
  const tipPos = new THREE.Vector3();
  for (let f = 0; f < 1200; f++) {
    if (f === 180 || f === 520) scorpWorld.onTriggerAction();
    const playerDrive = (f >= 240 && f < 600) ? { throttle: 1, steer: 0 } : null;
    const out = scorpWorld.update(1 / 60, p, null, playerDrive);
    scorpionCount = out.debugScorpions.length;

    // Verify scorpions NEVER bump into each other or rocks/posts/arena walls
    for (let i = 0; i < scorpionCount; i++) {
      const a = out.debugScorpions[i];
      for (let j = i + 1; j < scorpionCount; j++) {
        const b = out.debugScorpions[j];
        const bothAbove = a.burrowState !== "underground" && b.burrowState !== "underground";
        const bothBelow = a.burrowState === "underground" && b.burrowState === "underground";
        if (bothAbove || bothBelow) {
          const dPair = Math.hypot(a.pos.x - b.pos.x, a.pos.z - b.pos.z);
          if (dPair < a.bodyRadius + b.bodyRadius + 1.5) {
            throw new Error(`Scorpions ${i} & ${j} bumped at frame ${f}: d=${dPair.toFixed(2)}m`);
          }
        }
      }
      for (const wObj of out.debugWalls) {
        const dw = Math.hypot(a.pos.x - wObj.x, a.pos.z - wObj.z);
        if (dw < a.bodyRadius + wObj.radius + 0.5) {
          throw new Error(`Scorpion ${i} bumped wall/rock at frame ${f}: d=${dw.toFixed(2)}m`);
        }
      }
      const rArena = Math.hypot(a.pos.x, a.pos.z);
      if (rArena > out.debugArenaWallR - a.bodyRadius + 0.25) {
        throw new Error(`Scorpion ${i} hit arena perimeter wall at frame ${f}: r=${rArena.toFixed(2)}m`);
      }
    }

    const curFeet = [];
    const curTailRots = [];
    const curBurrow = [];
    for (let si = 0; si < out.debugScorpions.length; si++) {
      const sc = out.debugScorpions[si];
      curBurrow.push(sc.burrowState);
      if (sc.burrowState === "underground") undergroundFrames++;
      if (sc.burrowState === "emerging") emergingFrames++;

      const g = sc.gait;
      let planted = 0;
      const scFeet = [];
      const wasSurface = prevBurrowStates && prevBurrowStates[si] === "surface";
      for (let i = 0; i < g.legStates.length; i++) {
        const st = g.legStates[i];
        st.leg.tip.getWorldPosition(tipPos);
        if (f > 5 && sc.burrowState === "surface" && wasSurface) {
          maxTipErr = Math.max(maxTipErr, tipPos.distanceTo(st.current));
        }
        if (!st.stepping) {
          planted++;
          if (sc.burrowState === "surface" && wasSurface && prevFeet && !prevFeet[si][i].stepping) {
            maxSlide = Math.max(maxSlide, Math.hypot(st.current.x - prevFeet[si][i].x, st.current.z - prevFeet[si][i].z));
          }
        }
        scFeet.push({ x: st.current.x, z: st.current.z, stepping: st.stepping });
      }
      curFeet.push(scFeet);
      if (sc.burrowState === "surface") minPlanted = Math.min(minPlanted, planted);
      if (prevTailRots && sc.burrowState !== "underground" && prevBurrowStates[si] !== "underground") {
        for (let j = 0; j < 6; j++) {
          maxTailJointStep = Math.max(maxTailJointStep, Math.abs(sc.motion.tailRot[j] - prevTailRots[si][j]));
        }
      }
      const arcSegs = sc.motion.tailRot.slice(1, 5);
      const arcSpread = Math.max(...arcSegs) - Math.min(...arcSegs);
      if (Math.min(...arcSegs) < 0.12 || arcSpread > 0.65) {
        throw new Error(`Tail arc kinked into '<' angle at frame ${f}: segs=${arcSegs.map(v => v.toFixed(2))}`);
      }
      curTailRots.push(sc.motion.tailRot);
      if (sc.clamped && (sc.winch?.state === "attached" || sc.winch?.state === "firing")) {
        throw new Error(`Scorpion ${si} pincer grabbed while tail winch was ${sc.winch.state}`);
      }
      if (sc.winch?.state === "attached") {
        attachedFrames++;
        if (sc.motion.fwdVel < -3.0) backwardFrames++;
        if (Math.abs(sc.motion.rightVel) > 3.0) sidewaysFrames++;
      }
    }
    prevFeet = curFeet;
    prevTailRots = curTailRots;
    prevBurrowStates = curBurrow;
    if (out.carSummaries.some(c => c.state === "STOPPED" || c.state === "CLAMPED")) stoppedFrames++;
    if (out.carSummaries.some(c => c.state === "CLAMPED")) grabbedFrames++;
    if (out.debugWinch?.state === "attached" && prevScorpPos && out.focus.distanceTo(prevScorpPos) > 0.05) {
      movedWhileAttached++;
    }
    prevScorpPos = out.focus.clone();
  }
  scorpWorld.dispose();
  if (scorpionCount < 4) throw new Error(`Expected many scorpions (>=4) in scene, got ${scorpionCount}`);
  if (undergroundFrames < 30 || emergingFrames < 10) {
    throw new Error(`Expected scorpions to burrow underground (${undergroundFrames}f) and emerge (${emergingFrames}f)`);
  }
  if (maxSlide > 0.01) throw new Error(`Scorpion stance foot slide too large: ${maxSlide.toFixed(3)}m`);
  if (maxTipErr > 0.5) throw new Error(`Scorpion leg IK tip error too large: ${maxTipErr.toFixed(3)}m`);
  if (minPlanted < 4) throw new Error(`Scorpion gait stability violated: minPlanted=${minPlanted}`);
  if (stoppedFrames < 60) throw new Error(`Scorpion did not stop vehicles enough: stoppedFrames=${stoppedFrames}`);
  if (grabbedFrames < 10) throw new Error(`Pincers did not physically grab/hoist vehicles enough: grabbedFrames=${grabbedFrames}`);
  if (attachedFrames < 60) throw new Error(`Tail winch did not attach long enough: attachedFrames=${attachedFrames}`);
  if (movedWhileAttached < 20) throw new Error(`Scorpion did not move while attached to winch: movedWhileAttached=${movedWhileAttached}`);
  if (backwardFrames < 30 || sidewaysFrames < 30) {
    throw new Error(`Expected backwards (${backwardFrames}f) & sideways (${sidewaysFrames}f) hauling while attached`);
  }
  if (maxTailJointStep > 0.12) {
    throw new Error(`Tail joint step snapped too fast: maxTailJointStep=${maxTailJointStep.toFixed(3)} rad/frame`);
  }
  console.log(
    `[OK] Scorpion Pack (${scorpionCount}) + Burrowing + Collision-Free | stanceSlide=${maxSlide.toFixed(3)}m | maxTipErr=${maxTipErr.toFixed(3)}m | underground=${undergroundFrames}f emerge=${emergingFrames}f | grabbed=${grabbedFrames}f back=${backwardFrames}f side=${sidewaysFrames}f | stopped=${stoppedFrames}f`
  );
}

// Detailed Straight-Track Runner & Non-Touching Splitting Swarm validation
{
  const swarmWorld = createSwarmWorld(1);
  const sp = { speed: 1.0, swarmSize: 320, cohesion: 1.0 };
  let sumFront = 0;
  let sumIncoming = 0;
  let sumCrossing = 0;
  let sumMiddle = 0;
  let sumAvgVelZ = 0;
  let totalLeftSplits = 0;
  let totalRightSplits = 0;
  let minClear = Infinity;
  let maxAbsX = 0;
  let finalZ = 0;
  let sawDistinctTypes = false;
  for (let f = 0; f < 900; f++) {
    if (f === 180) swarmWorld.onTriggerAction();
    const out = swarmWorld.update(1 / 60, sp, null, null);
    if (out.carSummaries.some(c => c.state !== "RACING" || c.pct < 99)) {
      throw new Error(`Swarm attacked or slowed a car at frame ${f}: ${JSON.stringify(out.carSummaries)}`);
    }
    const ds = out.debugSwarm;
    sumFront += ds.frontBlockingCount;
    sumIncoming += ds.incomingCount;
    sumCrossing += ds.crossingCount;
    sumMiddle += ds.middleCount;
    sumAvgVelZ += ds.avgVelZ;
    if (ds.swarmCenters.length === 6 &&
        ds.swarmCenters.some(c => c.type === 0) &&
        ds.swarmCenters.some(c => c.type === 1) &&
        ds.swarmCenters.some(c => c.type === 2)) {
      sawDistinctTypes = true;
    }
    minClear = Math.min(minClear, ds.minVehicleClearance);
    maxAbsX = Math.max(maxAbsX, Math.abs(ds.playerPos.x));
    finalZ = ds.playerPos.z;
    for (let i = 0; i < ds.leftSplits.length; i++) totalLeftSplits += ds.leftSplits[i];
    for (let i = 0; i < ds.rightSplits.length; i++) totalRightSplits += ds.rightSplits[i];
  }
  const avgFront = sumFront / 900;
  const avgIncoming = sumIncoming / 900;
  const avgCrossing = sumCrossing / 900;
  const avgMiddle = sumMiddle / 900;
  const avgVelZ = sumAvgVelZ / 900;
  const pts = swarmWorld.getSamplePoints();
  const meanX = pts.reduce((s, p) => s + p.x, 0) / pts.length;
  const stdX = Math.sqrt(pts.reduce((s, p) => s + (p.x - meanX) ** 2, 0) / pts.length);
  swarmWorld.dispose();
  if (finalZ < 350 || maxAbsX > 16.0) {
    throw new Error(`Expected straight runner track along +Z: finalZ=${finalZ.toFixed(1)}m maxAbsX=${maxAbsX.toFixed(1)}m`);
  }
  if (!sawDistinctTypes || avgIncoming < 80 || avgCrossing < 80 || avgMiddle < 80 || avgVelZ > 2.0) {
    throw new Error(`Expected separate oncoming/crossing/middle swarms without car-following: inc=${avgIncoming.toFixed(0)} cross=${avgCrossing.toFixed(0)} mid=${avgMiddle.toFixed(0)} avgVz=${avgVelZ.toFixed(2)}`);
  }
  if (avgFront < 40) {
    throw new Error(`Swarms did not appear in front of player: avgFront=${avgFront.toFixed(1)}`);
  }
  if (minClear < 2.2) {
    throw new Error(`Swarm touched vehicle! minVehicleClearance=${minClear.toFixed(2)}m`);
  }
  if (totalLeftSplits < 50 || totalRightSplits < 50) {
    throw new Error(`Swarm did not split around driving vehicles: L=${totalLeftSplits} R=${totalRightSplits}`);
  }
  if (stdX < 3.5) {
    throw new Error(`Swarm distribution not randomized enough: stdX=${stdX.toFixed(2)}m`);
  }
  console.log(
    `[OK] Discrete Swarms (6) | dist=${finalZ.toFixed(0)}m | inc=${avgIncoming.toFixed(0)} cross=${avgCrossing.toFixed(0)} mid=${avgMiddle.toFixed(0)} avgVz=${avgVelZ.toFixed(1)}m/s | minCarClear=${minClear.toFixed(2)}m | splits L=${totalLeftSplits} R=${totalRightSplits}`
  );
}

// Detailed Armadilladon Rock-Scaled Rig & Proper Ball-Roll / Upright Uncurl validation
{
  const armaWorld = createArmadilloWorld(1);
  const ap = { speed: 1.0, curlRate: 1.0, chargeMult: 1.0 };
  let maxCurl = 0;
  let maxRollAngle = 0;
  let uncurledNearZero = false;
  let sawLegs = 0;
  let sawBands = 0;
  for (let f = 0; f < 780; f++) {
    const out = armaWorld.update(1 / 60, ap, null, null);
    const da = out.debugArmadillo;
    sawLegs = da.legCount;
    sawBands = da.bandCount;
    maxCurl = Math.max(maxCurl, da.curlFactor);
    if (da.curlFactor > 0.7) maxRollAngle = Math.max(maxRollAngle, da.rollAngle);
    if (f > 560 && da.state === "stalk" && Math.abs(da.rollAngle) < 0.25 && da.curlFactor < 0.2) {
      uncurledNearZero = true;
    }
  }
  armaWorld.dispose();
  if (sawLegs !== 4 || sawBands !== 7) {
    throw new Error(`Expected 4 clawed quadruped legs & 7 carapace bands, got legs=${sawLegs} bands=${sawBands}`);
  }
  if (maxCurl < 0.85 || maxRollAngle < 4.0) {
    throw new Error(`Armadilladon did not properly curl & roll: maxCurl=${maxCurl.toFixed(2)} maxRoll=${maxRollAngle.toFixed(2)}`);
  }
  if (!uncurledNearZero) {
    throw new Error(`Armadilladon did not cleanly uncurl upright onto its 4 legs`);
  }
  console.log(
    `[OK] Armadilladon Reference Rig | legs=${sawLegs} bands=${sawBands} | maxCurl=${(maxCurl * 100).toFixed(0)}% | roll=${maxRollAngle.toFixed(1)}rad | clean upright uncurl=true`
  );
}

// Detailed Coastal Venom-Stingray (Jet flyovers dropping payloads to slow & stop rovers)
{
  const stingWorld = createStingrayWorld(1);
  const sp = { speed: 1.0, dropRate: 1.2, rippleFreq: 4.2 };
  let totalDropped = 0;
  let maxStoppedSeen = 0;
  let maxSlowedSeen = 0;
  let sumJetSpeed = 0;
  for (let f = 0; f < 900; f++) {
    if (f === 240) stingWorld.onTriggerAction();
    const out = stingWorld.update(1 / 60, sp, null, null);
    const ds = out.debugStingray;
    totalDropped = ds.totalBombsDropped;
    sumJetSpeed += ds.avgSpeed;
    const stopped = out.carSummaries.filter(c => c.state === "STOPPED" || c.pct === 0).length;
    const slowed = out.carSummaries.filter(c => c.pct < 90).length;
    maxStoppedSeen = Math.max(maxStoppedSeen, stopped);
    maxSlowedSeen = Math.max(maxSlowedSeen, slowed);
  }
  const avgJetSpeed = sumJetSpeed / 900;
  stingWorld.dispose();
  if (totalDropped < 10 || avgJetSpeed < 22 || maxSlowedSeen < 1 || maxStoppedSeen < 1) {
    throw new Error(`Stingray jet-drop check failed: dropped=${totalDropped} avgJetSpd=${avgJetSpeed.toFixed(1)} maxSlowed=${maxSlowedSeen} maxStopped=${maxStoppedSeen}`);
  }
  console.log(
    `[OK] Jet-Squadron Stingrays (4) | avgSpeed=${avgJetSpeed.toFixed(1)}m/s | payloadsDropped=${totalDropped} | maxStopped=${maxStoppedSeen} maxSlowed=${maxSlowedSeen}`
  );
}

// Detailed Savanna Buffalo Stampede (Player-charging bulls, shelter rocks, bulls go around rocks)
{
  const bufWorld = createBuffaloWorld(1);
  const bp = { speed: 1.0, herdSize: 38, stampedeSpeed: 1.0 };
  let sumAhead = 0;
  let sumVelZ = 0;
  let finalZ = 0;
  let maxSteerLeftX = 0;
  let chargerSteerTotal = 0;
  let minBullRockClear = Infinity;
  let rockCount = 0;
  let chargerCount = 0;
  for (let f = 0; f < 900; f++) {
    if (f === 240) bufWorld.onTriggerAction();
    // Test manual left-steering (steer = -1 must move screen-left = +X)
    const testDrive = (f >= 60 && f < 110) ? { throttle: 1, steer: -1 } : null;
    const out = bufWorld.update(1 / 60, bp, null, testDrive);
    const db = out.debugBuffalo;
    sumAhead += db.aheadCount;
    sumVelZ += db.avgVelZ;
    finalZ = db.playerZ;
    chargerSteerTotal += db.chargerSteerEvents;
    minBullRockClear = Math.min(minBullRockClear, db.minBullRockClearance);
    rockCount = db.rockCount;
    chargerCount = db.chargerCount;
    if (f === 109) maxSteerLeftX = out.leadCar.pos.x;
  }
  const avgAhead = sumAhead / 900;
  const avgVelZ = sumVelZ / 900;
  const pts = bufWorld.getSamplePoints();
  const meanX = pts.reduce((s, p) => s + p.x, 0) / pts.length;
  const stdX = Math.sqrt(pts.reduce((s, p) => s + (p.x - meanX) ** 2, 0) / pts.length);
  bufWorld.dispose();
  if (finalZ < 300 || avgVelZ > -14.0 || avgAhead < 14 || stdX < 10.0 || maxSteerLeftX < 8.0 ||
      rockCount < 12 || minBullRockClear < 1.2 || chargerCount < 8 || chargerSteerTotal < 100) {
    throw new Error(`Buffalo stampede check failed: finalZ=${finalZ.toFixed(1)} avgVelZ=${avgVelZ.toFixed(1)} avgAhead=${avgAhead.toFixed(1)} stdX=${stdX.toFixed(1)} steerLeftX=${maxSteerLeftX.toFixed(1)} rocks=${rockCount} bullRockClear=${minBullRockClear.toFixed(2)} chargers=${chargerCount} steerEvents=${chargerSteerTotal}`);
  }
  console.log(
    `[OK] Savanna Buffalo Stampede | dist=${finalZ.toFixed(0)}m | avgAhead=${avgAhead.toFixed(0)}/38 | chargers=${chargerCount} steerEv=${chargerSteerTotal} | rocks=${rockCount} bullClear=${minBullRockClear.toFixed(2)}m | leftSteerX=+${maxSteerLeftX.toFixed(1)}m`
  );
}

// Detailed validation for Worlds 9–13 (Antlion, Pistol Shrimp, Stag Beetle, Mechanical Heron-Pelican, Funnel-Web & Spider)
{
  // 9 · Sand-Funnel Antlion (Spiralling Cliff + Rock-Throwing)
  const ant = createAntlionWorld(1);
  const ap = { speed: 1.0, vortexPull: 1.2, snapRate: 1.0 };
  let antOut = null;
  for (let f = 0; f < 600; f++) {
    if (f === 180) ant.onTriggerAction();
    antOut = ant.update(1 / 60, ap, null, null);
  }
  const da = antOut.debugAntlion;
  ant.dispose();
  if (da.spiralTurns < 2 || da.cliffHeightDrop < 30 || da.cliffRockCount < 50 || da.legCount !== 6 || da.totalRocksThrown < 6 || da.totalSnaps < 1) {
    throw new Error(`Antlion check failed: ${JSON.stringify(da)}`);
  }
  console.log(`[OK] Sand-Funnel Antlion | spiral=${da.spiralTurns}turns drop=${da.cliffHeightDrop}m rocks=${da.cliffRockCount} | thrown=${da.totalRocksThrown} snaps=${da.totalSnaps}`);

  // 10 · Abyssal Pistol Shrimp
  const shr = createShrimpWorld(1);
  const sp = { speed: 1.0, fireRate: 1.2, snapPower: 1.0 };
  let shrOut = null;
  for (let f = 0; f < 600; f++) {
    if (f === 180) shr.onTriggerAction();
    shrOut = shr.update(1 / 60, sp, null, null);
  }
  const ds = shrOut.debugShrimp;
  shr.dispose();
  if (ds.abdSegs !== 6 || ds.totalCavitationShots < 2) {
    throw new Error(`Shrimp check failed: ${JSON.stringify(ds)}`);
  }
  console.log(`[OK] Abyssal Pistol Shrimp | plates=${ds.abdSegs} | cavitationShots=${ds.totalCavitationShots}`);

  // 11 · Goliath Stag Beetle
  const stg = createStagBeetleWorld(1);
  const sgp = { speed: 1.0, antlerPower: 1.2, wingBuzz: 1.0 };
  let stgOut = null;
  let maxWingOpen = 0;
  for (let f = 0; f < 900; f++) {
    if (f === 180) stg.onTriggerAction();
    stgOut = stg.update(1 / 60, sgp, null, null);
    maxWingOpen = Math.max(maxWingOpen, stgOut.debugStag.wingOpen);
  }
  const dst = stgOut.debugStag;
  stg.dispose();
  if (dst.legCount !== 6 || maxWingOpen < 0.7 || dst.totalTosses < 1) {
    throw new Error(`Stag Beetle check failed: legCount=${dst.legCount} maxWingOpen=${maxWingOpen.toFixed(2)} tosses=${dst.totalTosses}`);
  }
  console.log(`[OK] Goliath Stag Beetle | legs=${dst.legCount} | maxWingOpen=${maxWingOpen.toFixed(2)} | tosses=${dst.totalTosses}`);

  // 12 · Mechanical Heron-Pelican (Strict non-blocky sculpted rig check!)
  const her = createHeronWorld(1);
  const hp = { speed: 1.0, wingSpread: 1.1, strikeReach: 1.1 };
  let herOut = null;
  let maxPouch = 0;
  for (let f = 0; f < 900; f++) {
    if (f === 180) her.onTriggerAction();
    herOut = her.update(1 / 60, hp, null, null);
    maxPouch = Math.max(maxPouch, herOut.debugHeron.pouchFill);
  }
  const dh = herOut.debugHeron;
  her.dispose();
  if (dh.boxMeshCount !== 0 || dh.featherCount < 24 || dh.neckSegs < 8 || maxPouch < 0.6 || dh.totalScoops < 1) {
    throw new Error(`Mechanical Heron-Pelican check failed: ${JSON.stringify({ ...dh, maxPouch })}`);
  }
  console.log(`[OK] Mechanical Heron-Pelican | blockMeshes=${dh.boxMeshCount} feathers=${dh.featherCount} neckJoints=${dh.neckSegs} | maxPouch=${(maxPouch * 100).toFixed(0)}% scoops=${dh.totalScoops}`);

  // 13 · Eerie Dark Straight-Lane Web-Weaving Giant Spider (No pincers!)
  const spi = createSpiderWorld(1);
  const spp = { speed: 1.0, webDensity: 1.1, silkDrag: 1.2 };
  let spiOut = null;
  let maxLeftSteerX = -Infinity;
  for (let f = 0; f < 900; f++) {
    if (f === 180) spi.onTriggerAction();
    const testDrive = (f >= 40 && f < 90) ? { throttle: 1, steer: -1 } : null;
    spiOut = spi.update(1 / 60, spp, null, testDrive);
    if (f === 89) maxLeftSteerX = spiOut.leadCar.pos.x;
  }
  const dsp = spiOut.debugSpider;
  spi.dispose();
  if (dsp.legCount !== 8 || dsp.legSegmentsPerLeg !== 4 || dsp.pincerAttacks !== 0 || dsp.webBoltsShot !== 0 ||
      dsp.webCount < 10 || dsp.totalWebsWoven < 2 || dsp.totalSilkSegmentsBuilt < 30 ||
      dsp.totalLegThreadPins < 15 || dsp.totalWebTraps < 2 ||
      dsp.totalChases < 1 || dsp.playerZ < 200 || maxLeftSteerX < 4.0) {
    throw new Error(`Spider check failed: ${JSON.stringify({ ...dsp, maxLeftSteerX })}`);
  }
  console.log(`[OK] Eerie Leg-Weaving Spider | dist=${dsp.playerZ.toFixed(0)}m | legs=${dsp.legCount}x${dsp.legSegmentsPerLeg}seg | pins=${dsp.totalLegThreadPins} segs=${dsp.totalSilkSegmentsBuilt} | pincers=${dsp.pincerAttacks} bolts=${dsp.webBoltsShot} | traps=${dsp.totalWebTraps} chases=${dsp.totalChases}`);
}
console.log("ALL 13 PROCEDURAL CREATURE WORLDS VALIDATED SUCCESSFULLY!");
