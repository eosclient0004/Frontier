import * as THREE from "three";
import {
  mulberry32,
  setChainSegmentMatrix,
  createSkyDome,
  buildTerrainMesh
} from "../shared/envUtils.js";
import { createCarConvoy } from "../shared/carConvoy.js";

export function createMantaWorld(seed = 1) {
  const rng = mulberry32(seed + 202);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x052432, 0.0036);

  const sunDir = new THREE.Vector3(0.25, 0.90, -0.35).normalize();
  const sky = createSkyDome({
    zenith: 0x06485e,
    mid: 0x062938,
    horizon: 0x03141d,
    sunColor: 0x52f2ff,
    sunDir,
    cloudIntensity: 0.0,
    underwater: 1.0
  });
  scene.add(sky);

  scene.add(new THREE.HemisphereLight(0x63ecff, 0x051824, 1.55));
  const sun = new THREE.DirectionalLight(0x9ff8ff, 2.5);
  sun.position.copy(sunDir).multiplyScalar(220);
  scene.add(sun);

  function heightAt(x, z) {
    const ridge = Math.sin(x * 0.04) * 3.8 + Math.cos(z * 0.036) * 3.2;
    const trench = -14.0 * Math.exp(-(x * x) / 2800.0);
    const rim = Math.max(0, (Math.hypot(x, z) - 95) * 0.28);
    return -34 + ridge + trench + rim;
  }

  const seabed = buildTerrainMesh({
    size: 460,
    segments: 100,
    heightFn: heightAt,
    roughness: 0.88,
    metalness: 0.08,
    colorFn: (x, y, z, out) => {
      const n = 0.5 + 0.5 * Math.sin(x * 0.09 + z * 0.07);
      out.setRGB(0.03 + n * 0.03, 0.10 + n * 0.06, 0.14 + n * 0.07);
    }
  });
  scene.add(seabed);

  const chimneyMat = new THREE.MeshStandardMaterial({ color: 0x16242b, roughness: 0.9, metalness: 0.15, flatShading: true });
  const ventGlowMat = new THREE.MeshBasicMaterial({ color: 0x26ffd8 });
  const kelpMat = new THREE.MeshStandardMaterial({ color: 0x0d5c63, emissive: 0x0a3845, emissiveIntensity: 0.8, roughness: 0.5 });

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.3;
    const r = 36 + (i % 2) * 38;
    const vx = Math.cos(a) * r, vz = Math.sin(a) * r;
    const vy = heightAt(vx, vz);
    const h = 11 + rng() * 14;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(4.2, h, 7), chimneyMat);
    cone.position.set(vx, vy + h * 0.45, vz);
    scene.add(cone);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.38, 6, 12), ventGlowMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(vx, vy + h * 0.9, vz);
    scene.add(rim);
  }
  for (let i = 0; i < 32; i++) {
    const a = rng() * Math.PI * 2, r = 22 + rng() * 120;
    const kx = Math.cos(a) * r, kz = Math.sin(a) * r, kh = 10 + rng() * 20;
    const kelp = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.75, kh, 6), kelpMat);
    kelp.position.set(kx, heightAt(kx, kz) + kh * 0.5, kz);
    kelp.rotation.z = (rng() - 0.5) * 0.25;
    scene.add(kelp);
  }

  const rayMat = new THREE.MeshBasicMaterial({ color: 0x52e6ff, transparent: true, opacity: 0.055, side: THREE.DoubleSide, depthWrite: false });
  for (let i = 0; i < 6; i++) {
    const ray = new THREE.Mesh(new THREE.CylinderGeometry(4, 24, 160, 12, 1, true), rayMat);
    ray.position.set((i - 2.5) * 38, 35, (i % 2 === 0 ? -25 : 22));
    ray.rotation.z = -0.18;
    scene.add(ray);
  }

  const SNOW_COUNT = 360;
  const snowPos = new Float32Array(SNOW_COUNT * 3);
  for (let i = 0; i < SNOW_COUNT; i++) {
    snowPos[i * 3] = (rng() - 0.5) * 240;
    snowPos[i * 3 + 1] = -32 + rng() * 95;
    snowPos[i * 3 + 2] = (rng() - 0.5) * 240;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPos, 3));
  scene.add(new THREE.Points(snowGeo, new THREE.PointsMaterial({ color: 0xaef8ff, size: 0.65, transparent: true, opacity: 0.68 })));

  // ============================================================================
  // PEACEFUL OCEANIC MANTA SQUADRON (Organic Crescent Wings, Cephalic Lobes & Barrel Rolls)
  // ============================================================================
  const MANTA_COUNT = 4;
  const NX = 34;
  const NZ = 18;
  const TAIL_SEGS = 12;

  function buildMantaRig(scale, isAlpha) {
    const group = new THREE.Group();

    // Sculpt organic crescent-winged manta body (smooth leading edge, scalloped trailing edge, pointed tips)
    const geo = new THREE.PlaneGeometry(24 * scale, 13 * scale, NX, NZ);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const baseXZ = new Float32Array(pos.count * 2);
    const baseY = new Float32Array(pos.count);
    const colors = new Float32Array(pos.count * 3);
    const col = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const u = pos.getX(i) / (12 * scale); // -1 .. +1 span
      const v = pos.getZ(i) / (6.5 * scale); // -1 (tail) .. +1 (snout)
      const ax = Math.abs(u);

      // Swept crescent wing outline: broad muscular central disc, sharply swept trailing tips
      const wingSpanX = u * 12.2 * scale;
      const leadZ = (5.4 * (1 - Math.pow(ax, 1.35)) - Math.pow(ax, 1.6) * 5.2) * scale;
      const trailZ = (-5.6 * (1 - Math.pow(ax, 1.05)) - Math.pow(ax, 1.45) * 6.4 - Math.sin(ax * Math.PI * 1.4) * 0.7) * scale;
      const t = (v + 1) * 0.5; // 0 trailing -> 1 leading
      const z = THREE.MathUtils.lerp(trailZ, leadZ, t);

      // Smooth streamlined manta thickness arch across central body (thin graceful wingtips)
      const centerBody = Math.exp(-ax * ax * 8.5) * Math.sin(t * Math.PI);
      const yThick = centerBody * 0.95 * scale;

      pos.setXYZ(i, wingSpanX, yThick, z);
      baseXZ[i * 2] = wingSpanX;
      baseXZ[i * 2 + 1] = z;
      baseY[i] = yThick;

      // Signature Giant Oceanic Manta dorsal markings: deep navy/slate + pale shoulder chevrons!
      const shoulderPatch = Math.exp(-Math.pow((ax - 0.16) * 7.5, 2) - Math.pow((t - 0.68) * 5.2, 2));
      const tipRim = Math.pow(ax, 2.2) * 0.35;
      const baseR = isAlpha ? 0.07 : 0.08;
      const baseG = isAlpha ? 0.16 : 0.19;
      const baseB = isAlpha ? 0.27 : 0.30;
      col.setRGB(
        THREE.MathUtils.clamp(baseR + shoulderPatch * 0.56 + tipRim * 0.18, 0, 1),
        THREE.MathUtils.clamp(baseG + shoulderPatch * 0.62 + tipRim * 0.32, 0, 1),
        THREE.MathUtils.clamp(baseB + shoulderPatch * 0.64 + tipRim * 0.42, 0, 1)
      );
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const dorsalMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.34,
      metalness: 0.14,
      side: THREE.FrontSide
    });
    const ventralGeo = geo.clone();
    const vCol = ventralGeo.attributes.color;
    for (let i = 0; i < vCol.count; i++) {
      // Pale ivory-white underbelly with subtle slate wing margins
      const ax = Math.min(1, Math.abs(baseXZ[i * 2]) / (12.2 * scale));
      const edge = Math.pow(ax, 2.4);
      vCol.setXYZ(i, 0.82 - edge * 0.48, 0.88 - edge * 0.38, 0.92 - edge * 0.28);
    }
    const ventralMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.40,
      metalness: 0.08,
      side: THREE.BackSide
    });
    const dorsalMesh = new THREE.Mesh(geo, dorsalMat);
    const ventralMesh = new THREE.Mesh(ventralGeo, ventralMat);
    ventralMesh.position.y = -0.05 * scale;
    group.add(dorsalMesh, ventralMesh);

    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x132b40, roughness: 0.36, metalness: 0.14 });
    const paleMat = new THREE.MeshStandardMaterial({ color: 0xcbe4f0, roughness: 0.42, metalness: 0.06 });
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0x0b1218, roughness: 0.18, metalness: 0.3 });

    // Smooth streamlined head & rounded snout + curved cephalic feeding lobes
    const headBulge = new THREE.Mesh(new THREE.SphereGeometry(1.55 * scale, 12, 10), bodyMat);
    headBulge.scale.set(1.45, 0.44, 1.85);
    headBulge.position.set(0, 0.25 * scale, 2.2 * scale);
    group.add(headBulge);

    const belly = new THREE.Mesh(new THREE.SphereGeometry(1.65 * scale, 12, 10), paleMat);
    belly.scale.set(1.38, 0.36, 1.95);
    belly.position.set(0, -0.22 * scale, 0.6 * scale);
    group.add(belly);

    for (const s of [-1, 1]) {
      // Rolled cephalic horn-lobes curving gracefully forward & slightly inward
      const lobe = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * scale, 0.42 * scale, 2.6 * scale, 8), bodyMat);
      lobe.rotation.x = Math.PI * 0.48;
      lobe.rotation.z = s * 0.18;
      lobe.position.set(s * 1.48 * scale, -0.05 * scale, 5.4 * scale);

      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.18 * scale, 8, 8), eyeMat);
      eye.position.set(s * 1.65 * scale, 0.18 * scale, 4.35 * scale);
      group.add(lobe, eye);
    }

    // Slender whip-like manta tail (peaceful, NO stinger/barb!)
    const tailPts = Array.from({ length: TAIL_SEGS }, (_, k) => new THREE.Vector3(0, 0, -k * 0.95 * scale));
    const tailGeo = new THREE.CylinderGeometry(0.12 * scale, 0.22 * scale, 1.0, 7);
    const tailSegs = new THREE.InstancedMesh(tailGeo, bodyMat, TAIL_SEGS - 1);
    tailSegs.frustumCulled = false;
    scene.add(tailSegs);

    scene.add(group);
    return {
      group,
      geo,
      ventralGeo,
      baseXZ,
      baseY,
      scale,
      isAlpha,
      pos: new THREE.Vector3(0, 10, 0),
      vel: new THREE.Vector3(0, 0, 16),
      phase: rng() * Math.PI * 2,
      bank: 0,
      barrelRoll: 0,
      tailPts,
      tailSegs
    };
  }

  const mantas = [];
  for (let i = 0; i < MANTA_COUNT; i++) {
    const m = buildMantaRig(i === 0 ? 1.25 : 0.88, i === 0);
    m.pos.set(Math.cos(i * 1.6) * 28, 2 + i * 3.5, Math.sin(i * 1.6) * 28);
    mantas.push(m);
  }

  // Peaceful seabed Sub-Rovers cruising at 100% (Mantas NEVER attack players or rovers!)
  const convoy = createCarConvoy(scene, {
    carCount: 6,
    trackRadiusX: 72,
    trackRadiusZ: 58,
    wobbleAmp: 10,
    wobbleFreq: 2,
    heightFn: heightAt,
    baseSpeed: 29,
    accentColor: 0x3ef7ff
  });

  // Gentle bioluminescent plankton bubble trail behind wingtips
  const BUBBLE_COUNT = 120;
  const bubbles = [];
  const bubbleGeo = new THREE.SphereGeometry(0.28, 6, 6);
  const bubbleMat = new THREE.MeshBasicMaterial({ color: 0x9ef8ff, transparent: true, opacity: 0.52 });
  const bubbleInst = new THREE.InstancedMesh(bubbleGeo, bubbleMat, BUBBLE_COUNT);
  bubbleInst.frustumCulled = false;
  scene.add(bubbleInst);
  for (let i = 0; i < BUBBLE_COUNT; i++) {
    bubbles.push({ pos: new THREE.Vector3(0, -100, 0), life: 0 });
  }
  let bubbleCursor = 0;
  function spawnBubble(p) {
    const b = bubbles[bubbleCursor];
    bubbleCursor = (bubbleCursor + 1) % BUBBLE_COUNT;
    b.pos.copy(p).add(new THREE.Vector3((rng() - 0.5) * 0.8, (rng() - 0.5) * 0.8, (rng() - 0.5) * 0.8));
    b.life = 1.2 + rng() * 0.8;
  }

  let simTime = 0;
  let rollTimer = 0;
  const dummy = new THREE.Object3D();
  const _goal = new THREE.Vector3();
  const _desired = new THREE.Vector3();
  const _look = new THREE.Vector3();
  const _tailAnchor = new THREE.Vector3();
  const _delta = new THREE.Vector3();
  const _wingTipL = new THREE.Vector3();
  const _wingTipR = new THREE.Vector3();

  function update(dt, params, targetOverride, driveInput = null) {
    const flapFreq = params.flapFreq ?? 1.8;
    const waveAmp = params.waveAmp ?? 2.4;
    const speedMult = params.speed ?? 1.0;
    if (rollTimer > 0) rollTimer = Math.max(0, rollTimer - dt);
    simTime += dt;

    convoy.update(dt, driveInput);

    // Periodic graceful feeding barrel-roll every ~8s or on Space trigger
    const autoRollPhase = simTime % 9.0;
    const rollingNow = rollTimer > 0 || (autoRollPhase > 6.4 && autoRollPhase < 8.4);

    for (let mi = 0; mi < mantas.length; mi++) {
      const m = mantas[mi];
      if (mi === 0) {
        if (targetOverride) {
          _goal.set(targetOverride.x, Math.max(-10, targetOverride.y + 12), targetOverride.z);
        } else {
          // Graceful wide pelagic figure-8 gliding well above the seabed rovers
          const t = simTime * 0.30;
          _goal.set(
            Math.sin(t) * 68,
            2.0 + Math.sin(simTime * 0.55) * 7.5,
            Math.sin(t * 2.0) * 44
          );
        }
      } else {
        const alpha = mantas[0];
        const aFwd = alpha.vel.clone().normalize();
        const aRight = new THREE.Vector3(-aFwd.z, 0, aFwd.x).normalize();
        const wingSide = mi === 1 ? -1 : mi === 2 ? 1 : 0;
        const backDist = mi === 3 ? -28 : -15;
        _goal.copy(alpha.pos).addScaledVector(aFwd, backDist).addScaledVector(aRight, wingSide * 19);
        _goal.y += (mi - 1.5) * 2.2;
      }

      _desired.subVectors(_goal, m.pos);
      const dist = _desired.length();
      if (dist > 0.1) _desired.divideScalar(dist);
      const cruiseSpeed = (mi === 0 ? 22 : 23) * speedMult;
      _desired.multiplyScalar(cruiseSpeed);

      const prevFwd = m.vel.clone().normalize();
      m.vel.lerp(_desired, Math.min(1, dt * 2.4));
      const curFwd = m.vel.clone().normalize();
      const turnCross = prevFwd.x * curFwd.z - prevFwd.z * curFwd.x;
      const targetBank = THREE.MathUtils.clamp(turnCross * 16.0, -0.68, 0.68);
      m.bank += (targetBank - m.bank) * Math.min(1, dt * 4.2);

      if (rollingNow) {
        m.barrelRoll += dt * 3.1;
      } else {
        // Settle cleanly back upright mod 2*PI
        const mod = ((m.barrelRoll % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        const signed = mod > Math.PI ? mod - Math.PI * 2 : mod;
        m.barrelRoll = signed * Math.max(0, 1 - dt * 3.5);
      }

      m.pos.addScaledVector(m.vel, dt);
      const floorSafe = heightAt(m.pos.x, m.pos.z) + 12.0;
      if (m.pos.y < floorSafe) m.pos.y = floorSafe;

      m.group.position.copy(m.pos);
      _look.copy(m.pos).add(curFwd);
      m.group.lookAt(_look);
      m.group.rotateZ(m.bank + m.barrelRoll);

      // Traveling graceful wing-beat wave
      m.phase += dt * flapFreq;
      const posAttr = m.geo.attributes.position;
      const vAttr = m.ventralGeo.attributes.position;
      const maxSpan = 12.2 * m.scale;
      for (let vi = 0; vi < posAttr.count; vi++) {
        const bx = m.baseXZ[vi * 2];
        const bz = m.baseXZ[vi * 2 + 1];
        const radial = Math.min(1, Math.abs(bx) / maxSpan);
        const spineUndulate = Math.sin(m.phase - bz * 0.12) * 0.22 * (1 - radial);
        const wingWave = Math.sin(m.phase - radial * 2.1 - bz * 0.08) * waveAmp * m.scale * Math.pow(radial, 1.25);
        const dy = spineUndulate + wingWave;
        posAttr.setY(vi, m.baseY[vi] + dy);
        vAttr.setY(vi, m.baseY[vi] + dy);
      }
      posAttr.needsUpdate = true;
      vAttr.needsUpdate = true;
      m.geo.computeVertexNormals();
      m.ventralGeo.computeVertexNormals();

      // Slender trailing manta tail
      _tailAnchor.set(0, 0.1 * m.scale, -5.2 * m.scale).applyMatrix4(m.group.matrixWorld);
      m.tailPts[0].copy(_tailAnchor);
      const segLen = 0.95 * m.scale;
      for (let ti = 1; ti < TAIL_SEGS; ti++) {
        const p = m.tailPts[ti], prev = m.tailPts[ti - 1];
        p.y += Math.sin(simTime * 3.0 + ti * 0.45 + mi) * 0.025;
        _delta.subVectors(p, prev);
        if (_delta.lengthSq() < 1e-4) _delta.set(0, 0, -1);
        _delta.normalize().multiplyScalar(segLen);
        p.copy(prev).add(_delta);
        const taper = 1.0 - (ti / TAIL_SEGS) * 0.72;
        setChainSegmentMatrix(m.tailSegs, ti - 1, prev, p, taper);
      }
      m.tailSegs.instanceMatrix.needsUpdate = true;

      if (rng() < 0.65) {
        _wingTipL.set(-11.4 * m.scale, 0, -5.8 * m.scale).applyMatrix4(m.group.matrixWorld);
        _wingTipR.set(11.4 * m.scale, 0, -5.8 * m.scale).applyMatrix4(m.group.matrixWorld);
        spawnBubble(_wingTipL);
        spawnBubble(_wingTipR);
      }
    }

    for (let i = 0; i < BUBBLE_COUNT; i++) {
      const b = bubbles[i];
      if (b.life > 0) {
        b.life -= dt;
        b.pos.y += dt * 1.4;
        dummy.position.copy(b.pos);
        dummy.scale.setScalar(Math.max(0.1, b.life * 0.8));
      } else {
        dummy.position.set(0, -120, 0);
        dummy.scale.setScalar(0.01);
      }
      dummy.updateMatrix();
      bubbleInst.setMatrixAt(i, dummy.matrix);
    }
    bubbleInst.instanceMatrix.needsUpdate = true;

    const sAttr = snowGeo.attributes.position;
    for (let i = 0; i < SNOW_COUNT; i++) {
      let y = sAttr.getY(i) + dt * (i % 4 === 0 ? 3.0 : -0.5);
      if (y > 60) y = -30;
      if (y < -32) y = 58;
      sAttr.setY(i, y);
    }
    sAttr.needsUpdate = true;
    sky.material.uniforms.uTime.value = simTime;

    const alpha = mantas[0];
    return {
      status: rollingNow ? "Pelagic Filter-Feeding Barrel Roll!" : "Peaceful Manta Squadron Gliding Overhead",
      metrics: [
        ["Squadron", `${MANTA_COUNT} Oceanic Mantas`],
        ["Behavior", rollingNow ? "Barrel-Rolling" : "Open-Water Glide"],
        ["Rover Hostility", "0 (Peaceful Filter Feeders)"],
        ["All Rovers", "100% Cruising"]
      ],
      carSummaries: convoy.getCarSummaries(),
      focus: alpha.pos.clone(),
      leadCar: convoy.cars[0],
      anchor: alpha.pos.clone().add(new THREE.Vector3(-alpha.vel.z * 1.4, 14, alpha.vel.x * 1.4)),
      debugManta: {
        isPeaceful: true,
        rollingNow,
        barrelRoll: alpha.barrelRoll,
        altitudeAboveFloor: alpha.pos.y - heightAt(alpha.pos.x, alpha.pos.z)
      }
    };
  }

  return {
    meta: {
      id: "manta",
      name: "2 · Abyssal Void-Manta Squadron",
      subtitle: "Peaceful Pelagic Gliders · Crescent Wings, Cephalic Lobes & Barrel Rolls",
      environmentName: "Bioluminescent Deep-Sea Hydrothermal Trench",
      howItWorks: "Peaceful open-water manta rays glide in V-formation high above the seabed rovers, flexing crescent pectoral wings and performing filter-feeding barrel rolls without attacking anyone.",
      actionLabel: "Trigger Feeding Barrel Roll",
      controls: [
        { key: "speed", label: "Swim Speed", min: 0.3, max: 2.0, step: 0.05, default: 1.0, unit: "x" },
        { key: "flapFreq", label: "Wingbeat Frequency", min: 0.8, max: 3.5, step: 0.1, default: 1.8, unit: "Hz" },
        { key: "waveAmp", label: "Wing Flex Amplitude", min: 0.8, max: 4.5, step: 0.1, default: 2.4, unit: "m" }
      ],
      defaultCamera: { offset: new THREE.Vector3(38, 14, 38), lookOffset: new THREE.Vector3(0, 0, 0) }
    },
    scene,
    heightAt,
    update,
    onTriggerAction: () => { rollTimer = 2.6; },
    getSamplePoints: () => mantas.map(m => m.pos),
    dispose: () => {
      seabed.geometry.dispose();
      seabed.material.dispose();
    }
  };
}
