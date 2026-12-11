import * as THREE from "three";
import {
  mulberry32,
  solve2BoneIK,
  setBoneInstanceMatrix,
  createSkyDome,
  buildTerrainMesh
} from "../shared/envUtils.js";
import { createCarConvoy } from "../shared/carConvoy.js";

export function createStagBeetleWorld(seed = 1) {
  const rng = mulberry32(seed + 1111);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x2a4532, 0.0022);

  const sunDir = new THREE.Vector3(0.45, 0.72, -0.52).normalize();
  const sky = createSkyDome({
    zenith: 0x224c68,
    mid: 0x5c8a72,
    horizon: 0xb7d4a8,
    sunColor: 0xfff5d0,
    sunDir,
    cloudIntensity: 0.35
  });
  scene.add(sky);

  scene.add(new THREE.HemisphereLight(0xd9f5c4, 0x2b361e, 1.45));
  const sun = new THREE.DirectionalLight(0xfff0c4, 3.0);
  sun.position.copy(sunDir).multiplyScalar(230);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 20;
  sun.shadow.camera.far = 420;
  sun.shadow.camera.left = -120;
  sun.shadow.camera.right = 120;
  sun.shadow.camera.top = 120;
  sun.shadow.camera.bottom = -120;
  scene.add(sun);

  function heightAt(x, z) {
    const rolls = Math.sin(x * 0.036) * 2.1 + Math.cos(z * 0.038) * 1.9;
    const clearing = Math.max(0, (Math.hypot(x, z) - 82) * 0.38);
    return rolls + clearing;
  }

  const terrain = buildTerrainMesh({
    size: 460,
    segments: 100,
    heightFn: heightAt,
    roughness: 0.90,
    metalness: 0.04,
    colorFn: (x, y, z, out) => {
      const moss = 0.5 + 0.5 * Math.sin(x * 0.14 + z * 0.12);
      const path = Math.exp(-Math.pow((Math.hypot(x, z) - 56) / 14, 2));
      out.setRGB(
        THREE.MathUtils.lerp(0.16 + moss * 0.08, 0.34, path),
        THREE.MathUtils.lerp(0.28 + moss * 0.12, 0.25, path),
        THREE.MathUtils.lerp(0.12 + moss * 0.04, 0.15, path)
      );
    }
  });
  scene.add(terrain);

  // Towering Redwood Trunks & Mossy Stumps framing the clearing
  const barkMat = new THREE.MeshStandardMaterial({ color: 0x452b1d, roughness: 0.92, flatShading: true });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x28542a, roughness: 0.85, flatShading: true });
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2 + 0.1;
    const r = 82 + (i % 3) * 18;
    const tx = Math.cos(a) * r;
    const tz = Math.sin(a) * r;
    const ty = heightAt(tx, tz);
    const h = 36 + rng() * 24;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.8, h, 8), barkMat);
    trunk.position.set(tx, ty + h * 0.45, tz);
    trunk.castShadow = true;
    const crown = new THREE.Mesh(new THREE.ConeGeometry(8.5 + rng() * 3, 22, 8), leafMat);
    crown.position.set(tx, ty + h * 0.85, tz);
    scene.add(trunk, crown);
  }

  // ============================================================================
  // SCULPTED GOLIATH STAG BEETLE (Glossy Elytra, Inner Flight Wings,
  // Branched Antler Mandibles & 6 IK Hooked Legs)
  // ============================================================================
  const elytraMat = new THREE.MeshStandardMaterial({
    color: 0x5c1a12,
    roughness: 0.18,
    metalness: 0.35
  });
  const thoraxMat = new THREE.MeshStandardMaterial({
    color: 0x1e1817,
    roughness: 0.22,
    metalness: 0.42
  });
  const antlerMat = new THREE.MeshStandardMaterial({
    color: 0x3b120c,
    roughness: 0.24,
    metalness: 0.32
  });
  const wingMembraneMat = new THREE.MeshBasicMaterial({
    color: 0xffc66b,
    transparent: true,
    opacity: 0.45,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  const beetleRoot = new THREE.Group();
  scene.add(beetleRoot);

  // Under-abdomen hull
  const belly = new THREE.Mesh(new THREE.SphereGeometry(2.7, 16, 12), thoraxMat);
  belly.scale.set(1.05, 0.62, 1.55);
  belly.position.set(0, 2.2, -2.0);
  belly.castShadow = true;
  beetleRoot.add(belly);

  // Sculpted Split Elytra Wing-Cases (left & right arched dome halves that part open for flight!)
  const elytra = [];
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.35, 3.25, 0.7);
    const shellGeo = new THREE.SphereGeometry(2.85, 16, 12, side < 0 ? Math.PI : 0, Math.PI * 0.96, 0, Math.PI * 0.62);
    const shell = new THREE.Mesh(shellGeo, elytraMat);
    shell.scale.set(0.95, 0.72, 1.55);
    shell.position.set(side * 0.35, -0.45, -2.9);
    shell.castShadow = true;
    pivot.add(shell);
    beetleRoot.add(pivot);
    elytra.push({ pivot, side });
  }

  // Translucent Amber Inner Flight Wings tucked beneath the elytra
  const flightWings = [];
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.9, 3.1, 0.3);
    const wingGeo = new THREE.CircleGeometry(3.8, 12);
    wingGeo.rotateX(-Math.PI / 2);
    const wing = new THREE.Mesh(wingGeo, wingMembraneMat);
    wing.scale.set(1.45, 1.0, 0.48);
    wing.position.set(side * 2.8, 0, -1.6);
    pivot.add(wing);
    pivot.visible = false;
    beetleRoot.add(pivot);
    flightWings.push({ pivot, side });
  }

  // Smooth Rounded Pronotum Shield + Sculpted Head Capsule
  const pronotum = new THREE.Mesh(new THREE.SphereGeometry(2.35, 16, 12), thoraxMat);
  pronotum.scale.set(1.22, 0.74, 0.95);
  pronotum.position.set(0, 2.75, 2.25);
  pronotum.castShadow = true;
  beetleRoot.add(pronotum);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 2.55, 4.15);
  const headMesh = new THREE.Mesh(new THREE.SphereGeometry(1.75, 14, 12), thoraxMat);
  headMesh.scale.set(1.32, 0.68, 0.95);
  headMesh.position.set(0, 0, 0.75);
  headMesh.castShadow = true;
  headPivot.add(headMesh);

  // Lamellate elbowed clubbed antennae
  for (const side of [-1, 1]) {
    const scape = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 1.5, 6), thoraxMat);
    scape.rotation.z = side * 1.1;
    scape.rotation.y = side * 0.4;
    scape.position.set(side * 1.9, 0.1, 1.3);
    const club = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.85, 5), antlerMat);
    club.rotation.x = Math.PI * 0.35;
    club.rotation.z = -side * 0.4;
    club.position.set(side * 2.65, 0.25, 2.05);
    headPivot.add(scape, club);
  }

  // Massive Branched Curved Stag-Beetle Antler Mandibles!
  const antlers = [];
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 1.12, -0.05, 1.65);

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(side * 1.1, 0.25, 2.1),
      new THREE.Vector3(side * 1.45, 0.65, 4.4),
      new THREE.Vector3(side * 0.65, 1.15, 6.4),
      new THREE.Vector3(-side * 0.35, 1.35, 7.6)
    ]);
    const mainGeo = new THREE.TubeGeometry(curve, 20, 0.34, 8, false);
    const mPos = mainGeo.attributes.position;
    for (let vi = 0; vi < mPos.count; vi++) {
      const z = mPos.getZ(vi);
      const frac = THREE.MathUtils.clamp(z / 7.6, 0, 1);
      const ctr = curve.getPoint(frac);
      const sc = Math.max(0.28, 1.0 - frac * 0.72);
      mPos.setXYZ(vi, ctr.x + (mPos.getX(vi) - ctr.x) * sc, ctr.y + (mPos.getY(vi) - ctr.y) * sc, ctr.z + (mPos.getZ(vi) - ctr.z) * sc);
    }
    mainGeo.computeVertexNormals();
    const hornMesh = new THREE.Mesh(mainGeo, antlerMat);
    hornMesh.castShadow = true;
    pivot.add(hornMesh);

    // Classic Stag-Beetle Major Inner Tine + Forked Tip Prong
    const midPt = curve.getPoint(0.55);
    const majorTine = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.45, 6), antlerMat);
    majorTine.position.set(midPt.x - side * 0.65, midPt.y + 0.1, midPt.z + 0.1);
    majorTine.rotation.z = side * Math.PI * 0.46;
    pivot.add(majorTine);

    const tipPt = curve.getPoint(0.92);
    const forkProng = new THREE.Mesh(new THREE.ConeGeometry(0.16, 1.15, 6), antlerMat);
    forkProng.position.set(tipPt.x + side * 0.25, tipPt.y + 0.35, tipPt.z + 0.35);
    forkProng.rotation.x = Math.PI * 0.32;
    forkProng.rotation.z = -side * 0.35;
    pivot.add(forkProng);

    headPivot.add(pivot);
    antlers.push({ pivot, side });
  }
  beetleRoot.add(headPivot);

  // 6 Multi-Jointed 2-Bone IK Beetle Legs
  const LEG_COUNT = 6;
  const L1 = 2.75;
  const L2 = 3.25;
  const femurGeo = new THREE.CylinderGeometry(0.32, 0.24, 1.0, 8);
  const tibiaGeo = new THREE.CylinderGeometry(0.22, 0.12, 1.0, 7);
  const jointGeo = new THREE.SphereGeometry(0.34, 8, 8);
  const upperInst = new THREE.InstancedMesh(femurGeo, thoraxMat, LEG_COUNT);
  const lowerInst = new THREE.InstancedMesh(tibiaGeo, antlerMat, LEG_COUNT);
  const jointInst = new THREE.InstancedMesh(jointGeo, thoraxMat, LEG_COUNT);
  upperInst.castShadow = lowerInst.castShadow = true;
  upperInst.frustumCulled = lowerInst.frustumCulled = jointInst.frustumCulled = false;
  scene.add(upperInst, lowerInst, jointInst);

  const legs = [];
  for (let i = 0; i < LEG_COUNT; i++) {
    const row = Math.floor(i / 2);
    const side = i % 2 === 0 ? -1 : 1;
    legs.push({
      row,
      side,
      zOff: (1 - row) * 2.1 + 0.4,
      footPos: new THREE.Vector3(side * 4.5, 0, (1 - row) * 2.1),
      startPos: new THREE.Vector3(),
      targetPos: new THREE.Vector3(),
      stepping: false,
      stepT: 0,
      phaseBias: (row + (side > 0 ? 1 : 0)) % 2
    });
  }

  const convoy = createCarConvoy(scene, {
    carCount: 6,
    trackRadiusX: 56,
    trackRadiusZ: 52,
    wobbleAmp: 9,
    wobbleFreq: 3,
    heightFn: heightAt,
    baseSpeed: 30,
    accentColor: 0xffb347
  });

  let simTime = 0;
  let yaw = 0;
  let flightTimer = 0;
  let grabbedCar = null;
  let grabTimer = 0;
  let totalTosses = 0;
  const beetlePos = new THREE.Vector3(16, heightAt(16, -16), -16);

  const dummy = new THREE.Object3D();
  const _fwd = new THREE.Vector3();
  const _right = new THREE.Vector3();
  const _up = new THREE.Vector3(0, 1, 0);
  const _hip = new THREE.Vector3();
  const _ideal = new THREE.Vector3();
  const _pole = new THREE.Vector3();
  const _joint = new THREE.Vector3();
  const _end = new THREE.Vector3();
  const _antlerTip = new THREE.Vector3();

  function update(dt, params, targetOverride, driveInput = null) {
    const speedMult = params.speed ?? 1.0;
    const antlerPower = params.antlerPower ?? 1.0;
    const wingBuzz = params.wingBuzz ?? 1.0;
    simTime += dt;
    if (flightTimer > 0) flightTimer = Math.max(0, flightTimer - dt);

    convoy.update(dt, driveInput);

    // Steering toward closest racing car or user target
    const quarry = grabbedCar || convoy.pickClosestCar(beetlePos);
    let aimX = Math.cos(simTime * 0.45) * 44;
    let aimZ = Math.sin(simTime * 0.45) * 44;
    if (targetOverride) {
      aimX = targetOverride.x;
      aimZ = targetOverride.z;
    } else if (quarry && !grabbedCar) {
      aimX = quarry.pos.x + quarry.vel.x * 0.55;
      aimZ = quarry.pos.z + quarry.vel.z * 0.55;
    }

    if (!grabbedCar) {
      const desiredYaw = Math.atan2(aimX - beetlePos.x, aimZ - beetlePos.z);
      let dyaw = desiredYaw - yaw;
      while (dyaw > Math.PI) dyaw -= Math.PI * 2;
      while (dyaw < -Math.PI) dyaw += Math.PI * 2;
      yaw += THREE.MathUtils.clamp(dyaw, -3.4 * speedMult * dt, 3.4 * speedMult * dt);
    } else {
      yaw += dt * 1.4 * speedMult; // Pivot dramatically while hoisting car to fling it!
    }

    _fwd.set(Math.sin(yaw), 0, Math.cos(yaw)).normalize();
    _right.set(_fwd.z, 0, -_fwd.x);

    const flying = flightTimer > 0 && !grabbedCar;
    const moveSpd = (grabbedCar ? 4.0 : flying ? 40.0 : 28.5) * speedMult;
    beetlePos.x += _fwd.x * moveSpd * dt;
    beetlePos.z += _fwd.z * moveSpd * dt;
    const rOut = Math.hypot(beetlePos.x, beetlePos.z);
    if (rOut > 74) {
      beetlePos.x *= 74 / rOut;
      beetlePos.z *= 74 / rOut;
      yaw += Math.PI * 0.5;
    }
    const groundY = heightAt(beetlePos.x, beetlePos.z);
    const targetY = flying ? groundY + 4.8 + Math.sin(simTime * 6) * 0.6 : groundY;
    beetlePos.y += (targetY - beetlePos.y) * Math.min(1, dt * 6.0);

    beetleRoot.position.copy(beetlePos);
    beetleRoot.rotation.set(flying ? 0.14 : 0, yaw, 0);
    beetleRoot.updateMatrixWorld(true);

    // Elytra split & inner wings buzz during flight charge!
    const wingOpen = flying ? 1.0 : 0.0;
    for (const e of elytra) {
      e.pivot.rotation.y = e.side * (0.04 + wingOpen * 0.78);
      e.pivot.rotation.x = wingOpen * 0.38;
    }
    for (const fw of flightWings) {
      fw.pivot.visible = flying;
      if (flying) {
        fw.pivot.rotation.z = fw.side * Math.sin(simTime * 54 * wingBuzz) * 0.45;
        fw.pivot.rotation.y = fw.side * 0.35;
      }
    }

    // Antler Clamp & Toss State Machine!
    if (grabbedCar) {
      grabTimer -= dt;
      const liftFrac = Math.sin(Math.min(1, (1.35 - grabTimer) / 1.35) * Math.PI);
      headPivot.rotation.x = -0.75 * liftFrac;
      antlers[0].pivot.rotation.y = -0.18;
      antlers[1].pivot.rotation.y = 0.18;

      _antlerTip.set(0, 0.8, 6.2).applyMatrix4(headPivot.matrixWorld);
      grabbedCar.pos.copy(_antlerTip);
      grabbedCar.group.position.copy(grabbedCar.pos);
      grabbedCar.group.rotation.set(liftFrac * 0.5, yaw, liftFrac * 0.3);

      if (grabTimer <= 0) {
        const tossImpulse = _fwd.clone().multiplyScalar(28 * antlerPower).add(new THREE.Vector3(0, 14, 0));
        grabbedCar.phase = "racing";
        convoy.wreckCar(grabbedCar, tossImpulse);
        totalTosses++;
        grabbedCar = null;
      }
    } else {
      headPivot.rotation.x = Math.sin(simTime * 3.0) * 0.08;
      const openA = 0.32 + Math.sin(simTime * 3.5) * 0.14;
      antlers[0].pivot.rotation.y = -openA;
      antlers[1].pivot.rotation.y = openA;

      _antlerTip.set(0, 0.6, 5.8).applyMatrix4(headPivot.matrixWorld);
      for (const c of convoy.cars) {
        if (c.phase !== "racing") continue;
        const dAntler = _antlerTip.distanceTo(c.pos);
        if (dAntler < 6.4 && !flying) {
          c.phase = "grabbed";
          grabbedCar = c;
          grabTimer = 1.35;
          convoy.applySlow(c, 0.0, 1.5, 16, null, "ANTLER CLAMP");
          break;
        } else if (dAntler < 14.0) {
          convoy.applySlow(c, 0.25, 1.8, 18 * dt, null, "ANTLER SWIPE");
        }
      }
    }

    // 6 IK beetle legs
    for (let li = 0; li < LEG_COUNT; li++) {
      const leg = legs[li];
      const partner = legs[li ^ 1];
      _hip.copy(beetlePos).addScaledVector(_fwd, leg.zOff).addScaledVector(_right, leg.side * 1.9);
      _hip.y += 2.1;

      if (flying) {
        leg.footPos.copy(_hip).addScaledVector(_right, leg.side * 1.4).add(new THREE.Vector3(0, -1.8, 0));
      } else {
        _ideal.copy(beetlePos).addScaledVector(_fwd, leg.zOff + 1.0).addScaledVector(_right, leg.side * 4.6);
        _ideal.y = heightAt(_ideal.x, _ideal.z);
        if (!leg.stepping) {
          const d = Math.hypot(leg.footPos.x - _ideal.x, leg.footPos.z - _ideal.z);
          const gate = ((Math.floor(simTime * 4.5) + leg.phaseBias) % 2) === 0;
          if (d > 2.1 && (!partner.stepping || d > 3.4) && gate) {
            leg.stepping = true;
            leg.stepT = 0;
            leg.startPos.copy(leg.footPos);
            leg.targetPos.copy(_ideal);
          }
        }
        if (leg.stepping) {
          leg.stepT += dt * 5.8 * speedMult;
          if (leg.stepT >= 1) {
            leg.stepping = false;
            leg.footPos.copy(leg.targetPos);
          } else {
            leg.footPos.lerpVectors(leg.startPos, leg.targetPos, leg.stepT);
            leg.footPos.y += Math.sin(leg.stepT * Math.PI) * 1.35;
          }
        }
      }

      _pole.copy(_right).multiplyScalar(leg.side * 0.72).addScaledVector(_up, 0.85).normalize();
      solve2BoneIK(_hip, leg.footPos, L1, L2, _pole, _joint, _end);
      setBoneInstanceMatrix(upperInst, li, _hip, _joint, 1.0);
      setBoneInstanceMatrix(lowerInst, li, _joint, _end, 1.0);
      dummy.position.copy(_joint);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1.0);
      dummy.updateMatrix();
      jointInst.setMatrixAt(li, dummy.matrix);
    }
    upperInst.instanceMatrix.needsUpdate = true;
    lowerInst.instanceMatrix.needsUpdate = true;
    jointInst.instanceMatrix.needsUpdate = true;
    sky.material.uniforms.uTime.value = simTime;

    const stats = convoy.getStats();
    return {
      status: grabbedCar ? "Hoisting & Flinging Car with Branched Antlers!" : flying ? "Elytra Parted — Flight-Wing Charge!" : "Stalking Redwood Forest Clearing",
      metrics: [
        ["Antler Tosses", `${totalTosses}`],
        ["Slowed Cars", `${stats.slowedNow} (${stats.totalSlowHits} hits)`],
        ["Cars Wrecked", `${stats.totalWrecks}`],
        ["Elytra State", flying ? "AIRBORNE" : "GROUNDED"]
      ],
      carSummaries: convoy.getCarSummaries(),
      focus: beetlePos.clone().add(new THREE.Vector3(0, 2.5, 0)),
      leadCar: convoy.cars[0],
      anchor: beetlePos.clone().add(new THREE.Vector3(24, 15, 24)),
      debugStag: {
        totalTosses,
        flying,
        legCount: LEG_COUNT,
        wingOpen
      }
    };
  }

  return {
    meta: {
      id: "stagbeetle",
      name: "11 · Goliath Stag Beetle",
      subtitle: "Branched Antler Mandibles, Parting Elytra & 6 IK Beetle Legs",
      environmentName: "Sunlit Mossy Redwood Forest Clearing",
      howItWorks: "Patrols on 6 IK legs, clamps and flings cars with curved branched antler mandibles, and splits its glossy elytra to buzz translucent amber flight wings during high-speed charges.",
      actionLabel: "Spread Wings & Charge (Space)",
      controls: [
        { key: "speed", label: "Simulation Speed", min: 0.3, max: 2.0, step: 0.05, default: 1.0, unit: "x" },
        { key: "antlerPower", label: "Antler Toss Force", min: 0.5, max: 2.0, step: 0.1, default: 1.0, unit: "x" },
        { key: "wingBuzz", label: "Wing Buzz Speed", min: 0.5, max: 2.0, step: 0.1, default: 1.0, unit: "x" }
      ],
      defaultCamera: { offset: new THREE.Vector3(26, 15, 26), lookOffset: new THREE.Vector3(0, 2, 0) }
    },
    scene,
    heightAt,
    update,
    onTriggerAction: () => { flightTimer = 2.6; },
    getSamplePoints: () => [beetlePos],
    dispose: () => {
      terrain.geometry.dispose();
      terrain.material.dispose();
    }
  };
}
