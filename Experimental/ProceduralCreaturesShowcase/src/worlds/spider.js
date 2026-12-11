import * as THREE from "three";
import {
  mulberry32,
  solve2BoneIK,
  setBoneInstanceMatrix,
  createSkyDome,
  buildTerrainMesh
} from "../shared/envUtils.js";
import { createCarConvoy } from "../shared/carConvoy.js";

export function createSpiderWorld(seed = 1) {
  const rng = mulberry32(seed + 1313);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x161d24, 0.0028);

  const sunDir = new THREE.Vector3(-0.42, 0.55, -0.72).normalize();
  const sky = createSkyDome({
    zenith: 0x0d1522,
    mid: 0x263547,
    horizon: 0x5c6878,
    sunColor: 0xd9e8ff,
    sunDir,
    starIntensity: 0.42,
    cloudIntensity: 0.35
  });
  scene.add(sky);

  scene.add(new THREE.HemisphereLight(0x88a8cc, 0x1a1e18, 1.35));
  const moon = new THREE.DirectionalLight(0xcbe0ff, 2.6);
  moon.position.copy(sunDir).multiplyScalar(220);
  moon.castShadow = true;
  moon.shadow.mapSize.set(1024, 1024);
  moon.shadow.camera.near = 20;
  moon.shadow.camera.far = 420;
  moon.shadow.camera.left = -120;
  moon.shadow.camera.right = 120;
  moon.shadow.camera.top = 120;
  moon.shadow.camera.bottom = -120;
  scene.add(moon);

  function heightAt(x, z) {
    const basin = Math.sin(x * 0.04) * 1.9 + Math.cos(z * 0.042) * 1.8;
    const canyonWalls = Math.max(0, (Math.hypot(x, z) - 82) * 0.45);
    return basin + canyonWalls;
  }

  const terrain = buildTerrainMesh({
    size: 460,
    segments: 100,
    heightFn: heightAt,
    roughness: 0.92,
    metalness: 0.05,
    colorFn: (x, y, z, out) => {
      const m = 0.5 + 0.5 * Math.sin(x * 0.14 + z * 0.11);
      out.setRGB(0.14 + m * 0.06, 0.17 + m * 0.07, 0.16 + m * 0.05);
    }
  });
  scene.add(terrain);

  // ============================================================================
  // CONICAL SILK FUNNEL-WEBS & TRIP-SILK SNARE ANCHORS
  // ============================================================================
  const silkMat = new THREE.MeshStandardMaterial({
    color: 0xdce6f0,
    roughness: 0.55,
    metalness: 0.08,
    transparent: true,
    opacity: 0.62,
    side: THREE.DoubleSide
  });
  const boulderMat = new THREE.MeshStandardMaterial({ color: 0x363a40, roughness: 0.90, flatShading: true });
  const darkTunnelMat = new THREE.MeshBasicMaterial({ color: 0x06070a });

  const funnels = [
    { x: -16, z: 12, yaw: 0.4 },
    { x: 38, z: -26, yaw: -2.2 },
    { x: -36, z: -32, yaw: 1.1 }
  ];

  for (const fn of funnels) {
    const fy = heightAt(fn.x, fn.z);
    const grp = new THREE.Group();
    grp.position.set(fn.x, fy, fn.z);
    grp.rotation.y = fn.yaw;

    // Flanking cavern boulders anchoring the silk funnel mouth
    for (const s of [-1, 1]) {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(4.4, 1), boulderMat);
      rock.position.set(s * 5.2, 2.2, -1.5);
      rock.scale.set(1.1, 0.95, 1.3);
      rock.castShadow = true;
      grp.add(rock);
    }

    // Conical Silk Funnel Tube opening toward the track (+Z local)
    const funnelGeo = new THREE.CylinderGeometry(7.2, 2.6, 12.0, 18, 4, true);
    funnelGeo.rotateX(Math.PI / 2);
    const fPos = funnelGeo.attributes.position;
    for (let vi = 0; vi < fPos.count; vi++) {
      const z = fPos.getZ(vi);
      if (z > 2) {
        // Flare apron lip smoothly out onto the ground
        fPos.setY(vi, fPos.getY(vi) * 0.55);
        fPos.setX(vi, fPos.getX(vi) * 1.25);
      }
    }
    funnelGeo.computeVertexNormals();
    const funnelMesh = new THREE.Mesh(funnelGeo, silkMat);
    funnelMesh.position.set(0, 2.6, 1.5);
    grp.add(funnelMesh);

    // Dark burrow throat inside the funnel
    const throat = new THREE.Mesh(new THREE.CircleGeometry(2.5, 14), darkTunnelMat);
    throat.position.set(0, 2.4, -4.4);
    grp.add(throat);

    scene.add(grp);
  }

  // Dynamic Radial Trip-Silk Strands stretching across the road from each Funnel Web!
  const STRAND_COUNT = 24;
  const strandPos = new Float32Array(STRAND_COUNT * 6);
  const strandAnchors = [];
  for (let i = 0; i < STRAND_COUNT; i++) {
    const fn = funnels[i % funnels.length];
    const ang = fn.yaw + ((i / STRAND_COUNT) - 0.5) * 1.65;
    const len = 26 + rng() * 22;
    const ax = fn.x + Math.sin(ang) * 4.5;
    const az = fn.z + Math.cos(ang) * 4.5;
    const bx = fn.x + Math.sin(ang) * len;
    const bz = fn.z + Math.cos(ang) * len;
    strandAnchors.push({
      ax, ay: heightAt(ax, az) + 1.6, az,
      bx, by: heightAt(bx, bz) + 0.35, bz,
      midX: (ax + bx) * 0.5, midY: (heightAt(ax, az) + heightAt(bx, bz)) * 0.5 + 0.9, midZ: (az + bz) * 0.5,
      snaredCar: null
    });
  }
  const strandGeo = new THREE.BufferGeometry();
  strandGeo.setAttribute("position", new THREE.BufferAttribute(strandPos, 3));
  const strandLines = new THREE.LineSegments(
    strandGeo,
    new THREE.LineBasicMaterial({ color: 0xe8f2fc, transparent: true, opacity: 0.52 })
  );
  scene.add(strandLines);

  // ============================================================================
  // SCULPTED GIANT FUNNEL-WEB SPIDER (Zero Block Models! 8 Curved 3-Seg IK Legs +
  // Glossy Cephalothorax + Velvety Abdomen + Spinnerets + Downward Fangs)
  // ============================================================================
  const carapaceMat = new THREE.MeshStandardMaterial({ color: 0x16171d, roughness: 0.22, metalness: 0.35 });
  const abdomenMat = new THREE.MeshStandardMaterial({ color: 0x1f1b24, roughness: 0.72, metalness: 0.08 });
  const legArmorMat = new THREE.MeshStandardMaterial({ color: 0x242630, roughness: 0.34, metalness: 0.28 });
  const fangMat = new THREE.MeshStandardMaterial({ color: 0x120608, roughness: 0.14, metalness: 0.45 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xff4030 });

  const spiderRoot = new THREE.Group();
  scene.add(spiderRoot);

  // Glossy Sculpted Cephalothorax
  const cephalo = new THREE.Mesh(new THREE.SphereGeometry(2.35, 16, 12), carapaceMat);
  cephalo.scale.set(1.02, 0.64, 1.28);
  cephalo.position.set(0, 2.4, 1.35);
  cephalo.castShadow = true;
  spiderRoot.add(cephalo);

  // Plump Velvety Abdomen + Twin Rear Spinnerets
  const abdPts = [
    new THREE.Vector2(0.01, -3.4),
    new THREE.Vector2(1.4, -2.9),
    new THREE.Vector2(2.8, -1.6),
    new THREE.Vector2(3.1, 0.2),
    new THREE.Vector2(2.4, 1.9),
    new THREE.Vector2(1.0, 2.8),
    new THREE.Vector2(0.01, 3.0)
  ];
  const abdGeo = new THREE.LatheGeometry(abdPts, 18);
  abdGeo.rotateX(Math.PI / 2);
  const abdomen = new THREE.Mesh(abdGeo, abdomenMat);
  abdomen.scale.set(1.05, 0.92, 1.15);
  abdomen.position.set(0, 3.05, -3.35);
  abdomen.castShadow = true;
  spiderRoot.add(abdomen);

  for (const s of [-1, 1]) {
    const spinneret = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.45, 7), carapaceMat);
    spinneret.rotation.x = -Math.PI * 0.42;
    spinneret.rotation.z = s * 0.28;
    spinneret.position.set(s * 0.72, 2.45, -6.55);
    spiderRoot.add(spinneret);
  }

  // 8 Clustered Glistening Spider Eyes + Articulated Pedipalps
  for (let ei = 0; ei < 4; ei++) {
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(ei === 0 ? 0.20 : 0.14, 8, 8), eyeMat);
      eye.position.set(s * (0.28 + ei * 0.22), 2.75 + (ei % 2) * 0.18, 4.18 - ei * 0.12);
      spiderRoot.add(eye);
    }
  }

  const palps = [];
  for (const s of [-1, 1]) {
    const pGrp = new THREE.Group();
    pGrp.position.set(s * 1.15, 2.15, 3.85);
    const seg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 2.2, 8), legArmorMat);
    seg1.rotation.x = Math.PI * 0.36;
    seg1.position.set(s * 0.25, 0.2, 0.95);
    const seg2 = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.8, 7), legArmorMat);
    seg2.rotation.x = Math.PI * 0.68;
    seg2.position.set(s * 0.35, -0.35, 2.1);
    pGrp.add(seg1, seg2);
    spiderRoot.add(pGrp);
    palps.push(pGrp);
  }

  // Massive Downward-Striking Mygalomorph Chelicerae Fangs!
  const fangs = [];
  for (const s of [-1, 1]) {
    const fGrp = new THREE.Group();
    fGrp.position.set(s * 0.62, 2.1, 4.15);
    const basal = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), carapaceMat);
    basal.scale.set(0.8, 0.95, 1.45);
    basal.position.set(0, -0.1, 0.55);
    const fang = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.95, 8), fangMat);
    fang.rotation.x = Math.PI * 0.86;
    fang.position.set(0, -0.95, 0.95);
    fGrp.add(basal, fang);
    spiderRoot.add(fGrp);
    fangs.push(fGrp);
  }

  // 8 Multi-Jointed 3-Segment High-Arched Arachnid IK Legs (4 Left + 4 Right)
  const LEG_COUNT = 8;
  const L1 = 3.8;
  const L2 = 4.6;
  const femurGeo = new THREE.CylinderGeometry(0.32, 0.24, 1.0, 8);
  const tibiaGeo = new THREE.CylinderGeometry(0.24, 0.12, 1.0, 8);
  const jointGeo = new THREE.SphereGeometry(0.34, 8, 8);
  const femurInst = new THREE.InstancedMesh(femurGeo, legArmorMat, LEG_COUNT);
  const tibiaInst = new THREE.InstancedMesh(tibiaGeo, carapaceMat, LEG_COUNT);
  const jointInst = new THREE.InstancedMesh(jointGeo, legArmorMat, LEG_COUNT);
  femurInst.castShadow = tibiaInst.castShadow = true;
  femurInst.frustumCulled = tibiaInst.frustumCulled = jointInst.frustumCulled = false;
  scene.add(femurInst, tibiaInst, jointInst);

  const legs = [];
  for (let i = 0; i < LEG_COUNT; i++) {
    const row = Math.floor(i / 2); // 0 front -> 3 rear
    const side = i % 2 === 0 ? -1 : 1;
    const spreadAng = (1.5 - row) * 0.46; // fan outward front-to-back
    legs.push({
      row,
      side,
      hipZ: 2.35 - row * 0.72,
      hipX: side * 1.85,
      idealAng: spreadAng,
      footPos: new THREE.Vector3(side * 6.5, 0, (1.5 - row) * 2.8),
      startPos: new THREE.Vector3(),
      targetPos: new THREE.Vector3(),
      stepping: false,
      stepT: 0,
      phaseBias: (row + (side > 0 ? 1 : 0)) % 2
    });
  }

  const convoy = createCarConvoy(scene, {
    carCount: 6,
    trackRadiusX: 54,
    trackRadiusZ: 50,
    wobbleAmp: 10,
    wobbleFreq: 3,
    heightFn: heightAt,
    baseSpeed: 29,
    accentColor: 0xd9e8ff
  });

  let simTime = 0;
  let yaw = 0;
  let rearUpAnim = 0;
  let totalBites = 0;
  let totalSilkSnares = 0;
  const spiderPos = new THREE.Vector3(-10, heightAt(-10, 10), 10);

  const dummy = new THREE.Object3D();
  const _fwd = new THREE.Vector3();
  const _right = new THREE.Vector3();
  const _up = new THREE.Vector3(0, 1, 0);
  const _hip = new THREE.Vector3();
  const _ideal = new THREE.Vector3();
  const _pole = new THREE.Vector3();
  const _joint = new THREE.Vector3();
  const _end = new THREE.Vector3();

  function update(dt, params, targetOverride, driveInput = null) {
    const speedMult = params.speed ?? 1.0;
    const silkDrag = params.silkDrag ?? 1.0;
    const strikeRate = params.strikeRate ?? 1.0;
    simTime += dt;
    if (rearUpAnim > 0) rearUpAnim = Math.max(0, rearUpAnim - dt * 1.4 * strikeRate);

    convoy.update(dt, driveInput);

    // 1. Update Elastic Trip-Silk Strands & Silk Snare Slowdowns
    let snaredCar = null;
    for (let i = 0; i < STRAND_COUNT; i++) {
      const st = strandAnchors[i];
      let pullX = st.midX;
      let pullY = st.midY;
      let pullZ = st.midZ;
      for (const c of convoy.cars) {
        if (c.phase !== "racing") continue;
        const dMid = Math.hypot(c.pos.x - st.midX, c.pos.z - st.midZ);
        if (dMid < 9.5) {
          pullX = c.pos.x;
          pullY = c.pos.y + 1.0;
          pullZ = c.pos.z;
          if (c.slowTimer <= 0.05) totalSilkSnares++;
          convoy.applySlow(c, 0.32, 1.4, 4 * dt, null, "SILK SNARE");
          convoy.applyTetherPull(c, new THREE.Vector3(st.ax, c.pos.y, st.az), 14.0 * silkDrag, dt);
          snaredCar = c;
          break;
        }
      }
      // Draw 2-segment elastic line (A -> pull/mid -> B) via 1 stretched strand per anchor pair
      strandPos[i * 6 + 0] = st.ax;
      strandPos[i * 6 + 1] = st.ay;
      strandPos[i * 6 + 2] = st.az;
      strandPos[i * 6 + 3] = pullX + (pullX - st.ax) * 0.5;
      strandPos[i * 6 + 4] = pullY;
      strandPos[i * 6 + 5] = pullZ + (pullZ - st.az) * 0.5;
    }
    strandGeo.attributes.position.needsUpdate = true;

    // 2. Giant Spider Hunts Snared / Closest Rally Cars from Funnel Burrows!
    const quarry = snaredCar || convoy.pickClosestCar(spiderPos);
    let aimX = funnels[0].x;
    let aimZ = funnels[0].z;
    if (targetOverride) {
      aimX = targetOverride.x;
      aimZ = targetOverride.z;
    } else if (quarry) {
      aimX = quarry.pos.x + quarry.vel.x * 0.3;
      aimZ = quarry.pos.z + quarry.vel.z * 0.3;
    }

    const desiredYaw = Math.atan2(aimX - spiderPos.x, aimZ - spiderPos.z);
    let dyaw = desiredYaw - yaw;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;
    yaw += THREE.MathUtils.clamp(dyaw, -3.0 * speedMult * dt, 3.0 * speedMult * dt);

    _fwd.set(Math.sin(yaw), 0, Math.cos(yaw)).normalize();
    _right.set(_fwd.z, 0, -_fwd.x);

    const distQuarry = quarry ? spiderPos.distanceTo(quarry.pos) : 40;
    const moveSpd = (distQuarry < 28 ? 24.5 : 16.5) * speedMult;
    spiderPos.x += _fwd.x * moveSpd * dt;
    spiderPos.z += _fwd.z * moveSpd * dt;
    const rOut = Math.hypot(spiderPos.x, spiderPos.z);
    if (rOut > 68) {
      spiderPos.x *= 68 / rOut;
      spiderPos.z *= 68 / rOut;
    }
    spiderPos.y = heightAt(spiderPos.x, spiderPos.z);

    // Classic Funnel-Web Threat Rear-Up & Fang Strike!
    const rearAngle = rearUpAnim > 0 ? Math.sin(rearUpAnim * Math.PI) * 0.42 : 0;
    spiderRoot.position.copy(spiderPos);
    spiderRoot.rotation.set(-rearAngle, yaw, 0);
    spiderRoot.updateMatrixWorld(true);

    for (let i = 0; i < 2; i++) {
      fangs[i].rotation.x = rearUpAnim > 0.3 ? -0.65 : 0.12;
      palps[i].rotation.x = rearUpAnim > 0 ? -0.55 : Math.sin(simTime * 5 + i) * 0.14;
    }

    // Fang Venom Bite & Web Drag
    for (const c of convoy.cars) {
      if (c.phase !== "racing") continue;
      if (spiderPos.distanceTo(c.pos) < 8.8) {
        if (rearUpAnim <= 0.1) {
          rearUpAnim = 1.0;
          totalBites++;
        }
        convoy.applyStun(c, 1.3, "FANG VENOM");
        convoy.applySlow(c, 0.10, 2.2, 42 * dt, _fwd.clone().multiplyScalar(16), "SPIDER BITE");
      }
    }

    // 3. 8 High-Arched Arachnid 3-Segment IK Legs (4+4 alternating tetrapod gait!)
    for (let li = 0; li < LEG_COUNT; li++) {
      const leg = legs[li];
      const partner = legs[li ^ 1];
      _hip.set(leg.hipX, 2.15, leg.hipZ).applyMatrix4(spiderRoot.matrixWorld);

      const dirX = Math.cos(leg.idealAng) * leg.side;
      const dirZ = Math.sin(leg.idealAng);
      const reach = 6.2;
      _ideal
        .copy(spiderPos)
        .addScaledVector(_right, dirX * reach)
        .addScaledVector(_fwd, dirZ * reach + 1.2);
      _ideal.y = heightAt(_ideal.x, _ideal.z);

      if (!leg.stepping) {
        const d = Math.hypot(leg.footPos.x - _ideal.x, leg.footPos.z - _ideal.z);
        const gate = ((Math.floor(simTime * 6.5) + leg.phaseBias) % 2) === 0;
        if (d > 2.2 && (!partner.stepping || d > 3.4) && gate) {
          leg.stepping = true;
          leg.stepT = 0;
          leg.startPos.copy(leg.footPos);
          leg.targetPos.copy(_ideal);
        }
      }
      if (leg.stepping) {
        leg.stepT += dt * 7.2 * speedMult;
        if (leg.stepT >= 1) {
          leg.stepping = false;
          leg.footPos.copy(leg.targetPos);
        } else {
          leg.footPos.lerpVectors(leg.startPos, leg.targetPos, leg.stepT);
          leg.footPos.y += Math.sin(leg.stepT * Math.PI) * 1.85;
        }
      }

      // High vertical arachnid knee arch
      _pole.copy(_right).multiplyScalar(dirX * 0.45).addScaledVector(_up, 0.92).normalize();
      solve2BoneIK(_hip, leg.footPos, L1, L2, _pole, _joint, _end);
      setBoneInstanceMatrix(femurInst, li, _hip, _joint, 0.95);
      setBoneInstanceMatrix(tibiaInst, li, _joint, _end, 0.9);
      dummy.position.copy(_joint);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1.0);
      dummy.updateMatrix();
      jointInst.setMatrixAt(li, dummy.matrix);
    }
    femurInst.instanceMatrix.needsUpdate = true;
    tibiaInst.instanceMatrix.needsUpdate = true;
    jointInst.instanceMatrix.needsUpdate = true;
    sky.material.uniforms.uTime.value = simTime;

    const stats = convoy.getStats();
    return {
      status: rearUpAnim > 0.2 ? "Funnel-Web Threat Rear-Up & Fang Strike!" : snaredCar ? "Trip-Silk Snared Rover — Spider Charging!" : "Lurking Across Silk Funnel-Webs",
      metrics: [
        ["Funnel Webs", `${funnels.length} Burrows · ${STRAND_COUNT} Strands`],
        ["Slowed Cars", `${stats.slowedNow} (${stats.totalSlowHits} hits)`],
        ["Cars Wrecked", `${stats.totalWrecks}`],
        ["Fang Bites / Snares", `${totalBites} / ${totalSilkSnares}`]
      ],
      carSummaries: convoy.getCarSummaries(),
      focus: spiderPos.clone().add(new THREE.Vector3(0, 2.8, 0)),
      leadCar: convoy.cars[0],
      anchor: spiderPos.clone().add(new THREE.Vector3(24, 14, 24)),
      debugSpider: {
        legCount: LEG_COUNT,
        funnelCount: funnels.length,
        totalBites,
        totalSilkSnares
      }
    };
  }

  return {
    meta: {
      id: "spider",
      name: "13 · Funnel-Web & Giant Spider",
      subtitle: "Conical Silk Funnel Burrows, Elastic Trip-Strands & 8-Legged IK Spider",
      environmentName: "Twilight Silk-Ravine & Cavern Burrows",
      howItWorks: "Conical silk funnel-webs stretch elastic trip-strands across the ravine that snare and tug passing cars, alerting the giant 8-legged IK spider to rear up and deliver venomous fang strikes.",
      actionLabel: "Threat Rear-Up & Fang Strike (Space)",
      controls: [
        { key: "speed", label: "Spider Speed", min: 0.3, max: 2.0, step: 0.05, default: 1.0, unit: "x" },
        { key: "silkDrag", label: "Silk Snare Pull", min: 0.3, max: 2.2, step: 0.1, default: 1.0, unit: "x" },
        { key: "strikeRate", label: "Fang Strike Rate", min: 0.5, max: 2.0, step: 0.1, default: 1.0, unit: "x" }
      ],
      defaultCamera: { offset: new THREE.Vector3(24, 13, 24), lookOffset: new THREE.Vector3(0, 2, 0) }
    },
    scene,
    heightAt,
    update,
    onTriggerAction: () => { rearUpAnim = 1.0; },
    getSamplePoints: () => [spiderPos],
    dispose: () => {
      terrain.geometry.dispose();
      terrain.material.dispose();
    }
  };
}
