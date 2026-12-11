import * as THREE from "three";
import {
  mulberry32,
  solve2BoneIK,
  setBoneInstanceMatrix,
  createSkyDome,
  buildTerrainMesh
} from "../shared/envUtils.js";
import { createCarConvoy } from "../shared/carConvoy.js";

export function createAntlionWorld(seed = 1) {
  const rng = mulberry32(seed + 909);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xd69d5c, 0.0024);

  const sunDir = new THREE.Vector3(0.58, 0.56, -0.58).normalize();
  const sky = createSkyDome({
    zenith: 0x2d5b8c,
    mid: 0xb78b5e,
    horizon: 0xf7cf92,
    sunColor: 0xfff2c6,
    sunDir,
    cloudIntensity: 0.28
  });
  scene.add(sky);

  scene.add(new THREE.HemisphereLight(0xffe7bd, 0x70461e, 1.45));
  const sun = new THREE.DirectionalLight(0xffe7b8, 3.0);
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

  // 3 Funnel-Trap Pits along the desert rally circuit (main pit at center + 2 rim traps)
  const pits = [
    { x: 0, z: 0, r: 28, depth: 11.5 },
    { x: 52, z: -26, r: 20, depth: 7.5 },
    { x: -50, z: 28, r: 20, depth: 7.5 }
  ];

  function heightAt(x, z) {
    const dunes = Math.sin(x * 0.042) * 2.2 + Math.cos(z * 0.038) * 2.0 + Math.sin((x + z) * 0.09) * 0.4;
    const rim = Math.max(0, (Math.hypot(x, z) - 94) * 0.36);
    let pitCarve = 0;
    for (const p of pits) {
      const d = Math.hypot(x - p.x, z - p.z);
      if (d < p.r) {
        const u = 1.0 - d / p.r;
        pitCarve = Math.max(pitCarve, Math.pow(u, 1.35) * p.depth);
      }
    }
    return dunes + rim - pitCarve;
  }

  const terrain = buildTerrainMesh({
    size: 460,
    segments: 130,
    heightFn: heightAt,
    roughness: 0.94,
    metalness: 0.03,
    colorFn: (x, y, z, out) => {
      let inPit = 0;
      for (const p of pits) {
        const d = Math.hypot(x - p.x, z - p.z);
        if (d < p.r) inPit = Math.max(inPit, 1 - d / p.r);
      }
      const ripple = 0.5 + 0.5 * Math.sin(x * 0.28 + z * 0.22);
      out.setRGB(
        THREE.MathUtils.lerp(0.76 + ripple * 0.08, 0.48, inPit),
        THREE.MathUtils.lerp(0.58 + ripple * 0.06, 0.34, inPit),
        THREE.MathUtils.lerp(0.32 + ripple * 0.04, 0.19, inPit)
      );
    }
  });
  scene.add(terrain);

  // Subtle swirling sand-ripple rings inside the main funnel pit
  const funnelRings = [];
  for (let i = 0; i < 6; i++) {
    const r = 6 + i * 3.8;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(r, r + 0.45, 32),
      new THREE.MeshBasicMaterial({ color: 0xe6b97a, transparent: true, opacity: 0.25, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, heightAt(r, 0) + 0.22, 0);
    scene.add(ring);
    funnelRings.push({ mesh: ring, r });
  }

  // ============================================================================
  // SCULPTED SAND-FUNNEL ANTLION (Ribbed Oval Abdomen + Serrated Sickle Mandibles + 6 IK Legs)
  // ============================================================================
  const chitinDark = new THREE.MeshStandardMaterial({ color: 0x3b2c20, roughness: 0.58, metalness: 0.14 });
  const chitinTan = new THREE.MeshStandardMaterial({ color: 0x705336, roughness: 0.66, metalness: 0.08 });
  const bristleMat = new THREE.MeshStandardMaterial({ color: 0x997950, roughness: 0.78 });
  const mandibleMat = new THREE.MeshStandardMaterial({ color: 0x22160f, roughness: 0.34, metalness: 0.26 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.12, metalness: 0.5 });

  const antlionRoot = new THREE.Group();
  scene.add(antlionRoot);

  // Plump ribbed 6-ring oval abdomen (Lathe profile + dorsal bristle tufts)
  const abdPts = [
    new THREE.Vector2(0.01, -4.6),
    new THREE.Vector2(1.4, -4.1),
    new THREE.Vector2(2.6, -2.6),
    new THREE.Vector2(3.15, -0.5),
    new THREE.Vector2(2.75, 1.8),
    new THREE.Vector2(1.45, 3.2),
    new THREE.Vector2(0.01, 3.5)
  ];
  const abdGeo = new THREE.LatheGeometry(abdPts, 18);
  abdGeo.rotateX(Math.PI / 2);
  const abdomen = new THREE.Mesh(abdGeo, chitinTan);
  abdomen.scale.set(1.12, 0.78, 1.0);
  abdomen.position.set(0, 1.4, -3.2);
  abdomen.castShadow = true;
  antlionRoot.add(abdomen);

  for (let r = 0; r < 5; r++) {
    const zOff = -1.2 - r * 1.1;
    const rad = 2.95 - Math.abs(r - 2) * 0.42;
    const rib = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.18, 6, 18), chitinDark);
    rib.scale.set(1.06, 0.72, 1.0);
    rib.position.set(0, 1.4, zOff);
    antlionRoot.add(rib);

    for (const sx of [-1, 1]) {
      const spine = new THREE.Mesh(new THREE.ConeGeometry(0.16, 1.05, 5), bristleMat);
      spine.position.set(sx * rad * 1.05, 1.35, zOff);
      spine.rotation.z = -sx * 1.15;
      spine.rotation.x = -0.35;
      antlionRoot.add(spine);
    }
  }

  // Sculpted Prothorax & Head Capsule
  const thorax = new THREE.Mesh(new THREE.SphereGeometry(1.65, 14, 12), chitinDark);
  thorax.scale.set(1.05, 0.72, 1.35);
  thorax.position.set(0, 1.5, 1.6);
  thorax.castShadow = true;
  antlionRoot.add(thorax);

  const head = new THREE.Mesh(new THREE.SphereGeometry(1.42, 14, 12), chitinDark);
  head.scale.set(1.28, 0.68, 1.05);
  head.position.set(0, 1.65, 3.55);
  head.castShadow = true;
  antlionRoot.add(head);

  for (const sx of [-1, 1]) {
    const eyeTubercle = new THREE.Mesh(new THREE.SphereGeometry(0.36, 8, 8), chitinTan);
    eyeTubercle.position.set(sx * 1.38, 1.92, 4.15);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), eyeMat);
    eye.position.set(sx * 1.56, 2.04, 4.32);
    antlionRoot.add(eyeTubercle, eye);
  }

  // Giant Curved Serrated Sickle-Shaped Mandibles (built from smooth multi-segment TubeGeometry + inner teeth!)
  const mandibles = [];
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 1.05, 1.55, 4.45);
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(side * 1.25, 0.15, 1.85),
      new THREE.Vector3(side * 1.45, 0.32, 3.85),
      new THREE.Vector3(side * 0.45, 0.45, 5.45),
      new THREE.Vector3(-side * 0.55, 0.48, 6.25)
    ]);
    const fangGeo = new THREE.TubeGeometry(curve, 18, 0.34, 8, false);
    // Taper fang tip smoothly along curve
    const fPos = fangGeo.attributes.position;
    for (let vi = 0; vi < fPos.count; vi++) {
      const z = fPos.getZ(vi);
      const frac = THREE.MathUtils.clamp(z / 6.25, 0, 1);
      const center = curve.getPoint(frac);
      const scaleR = Math.max(0.14, 1.0 - frac * 0.85);
      fPos.setXYZ(
        vi,
        center.x + (fPos.getX(vi) - center.x) * scaleR,
        center.y + (fPos.getY(vi) - center.y) * scaleR,
        center.z + (fPos.getZ(vi) - center.z) * scaleR
      );
    }
    fangGeo.computeVertexNormals();
    const fangMesh = new THREE.Mesh(fangGeo, mandibleMat);
    fangMesh.castShadow = true;
    pivot.add(fangMesh);

    // 3 inward-pointing serrated teeth along the mandible arc
    for (const u of [0.35, 0.54, 0.72]) {
      const pt = curve.getPoint(u);
      const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.82, 5), mandibleMat);
      tooth.position.set(pt.x - side * 0.35, pt.y, pt.z);
      tooth.rotation.z = side * Math.PI * 0.45;
      tooth.rotation.x = 0.2;
      pivot.add(tooth);
    }

    antlionRoot.add(pivot);
    mandibles.push({ pivot, side });
  }

  // 6 Multi-Jointed 2-Bone IK Digging Legs
  const LEG_COUNT = 6;
  const L1 = 2.6;
  const L2 = 3.0;
  const femurGeo = new THREE.CylinderGeometry(0.28, 0.22, 1.0, 8);
  const tibiaGeo = new THREE.CylinderGeometry(0.20, 0.10, 1.0, 7);
  const jointGeo = new THREE.SphereGeometry(0.30, 8, 8);
  const upperInst = new THREE.InstancedMesh(femurGeo, chitinDark, LEG_COUNT);
  const lowerInst = new THREE.InstancedMesh(tibiaGeo, bristleMat, LEG_COUNT);
  const jointInst = new THREE.InstancedMesh(jointGeo, chitinTan, LEG_COUNT);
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
      zOff: (1 - row) * 1.45 + 0.8,
      footPos: new THREE.Vector3(side * 4.2, heightAt(side * 4.2, 0), (1 - row) * 1.5),
      startPos: new THREE.Vector3(),
      targetPos: new THREE.Vector3(),
      stepping: false,
      stepT: 0,
      phaseBias: (row + (side > 0 ? 1 : 0)) % 2
    });
  }

  // Kicking Sand Volley Particles blasted from the funnel bottom
  const SAND_COUNT = 110;
  const sandParts = [];
  const sandGeo = new THREE.DodecahedronGeometry(0.95, 0);
  const sandMat = new THREE.MeshBasicMaterial({ color: 0xe3ba7c, transparent: true, opacity: 0.56 });
  const sandInst = new THREE.InstancedMesh(sandGeo, sandMat, SAND_COUNT);
  sandInst.frustumCulled = false;
  scene.add(sandInst);
  for (let i = 0; i < SAND_COUNT; i++) {
    sandParts.push({ pos: new THREE.Vector3(0, -150, 0), vel: new THREE.Vector3(), life: 0 });
  }
  let sandCursor = 0;
  function spawnSandBurst(x, y, z, vx, vy, vz, count = 8) {
    for (let k = 0; k < count; k++) {
      const p = sandParts[sandCursor];
      sandCursor = (sandCursor + 1) % SAND_COUNT;
      p.pos.set(x + (rng() - 0.5) * 3.0, y + 0.8, z + (rng() - 0.5) * 3.0);
      p.vel.set(vx + (rng() - 0.5) * 12, vy + rng() * 10, vz + (rng() - 0.5) * 12);
      p.life = 0.85 + rng() * 0.45;
    }
  }

  const convoy = createCarConvoy(scene, {
    carCount: 6,
    trackRadiusX: 46,
    trackRadiusZ: 42,
    wobbleAmp: 12,
    wobbleFreq: 3,
    heightFn: heightAt,
    baseSpeed: 29,
    accentColor: 0xffaa44
  });

  let simTime = 0;
  let yaw = 0;
  let snapAnim = 0;
  let volleyCooldown = 0;
  let totalSnaps = 0;
  const antPos = new THREE.Vector3(0, heightAt(0, 0), 0);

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
    const vortexPull = params.vortexPull ?? 1.0;
    const snapRate = params.snapRate ?? 1.0;
    simTime += dt;
    if (volleyCooldown > 0) volleyCooldown -= dt;
    if (snapAnim > 0) snapAnim = Math.max(0, snapAnim - dt * 2.2 * snapRate);

    convoy.update(dt, driveInput);

    // Orient Antlion from pit floor toward nearest slipping car
    const quarry = convoy.pickClosestCar(antPos);
    let aimX = Math.cos(simTime * 0.5) * 20;
    let aimZ = Math.sin(simTime * 0.5) * 20;
    if (targetOverride) {
      aimX = targetOverride.x;
      aimZ = targetOverride.z;
    } else if (quarry) {
      aimX = quarry.pos.x;
      aimZ = quarry.pos.z;
    }

    const desiredYaw = Math.atan2(aimX - antPos.x, aimZ - antPos.z);
    let dyaw = desiredYaw - yaw;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;
    yaw += THREE.MathUtils.clamp(dyaw, -2.4 * speedMult * dt, 2.4 * speedMult * dt);

    _fwd.set(Math.sin(yaw), 0, Math.cos(yaw)).normalize();
    _right.set(_fwd.z, 0, -_fwd.x);

    // Subtle lunging inside the pit center toward prey
    const homeGoalX = THREE.MathUtils.clamp(aimX * 0.24, -7.5, 7.5);
    const homeGoalZ = THREE.MathUtils.clamp(aimZ * 0.24, -7.5, 7.5);
    antPos.x += (homeGoalX - antPos.x) * Math.min(1, dt * 1.8 * speedMult);
    antPos.z += (homeGoalZ - antPos.z) * Math.min(1, dt * 1.8 * speedMult);
    antPos.y = heightAt(antPos.x, antPos.z);

    antlionRoot.position.copy(antPos);
    antlionRoot.rotation.set(0.18 + Math.sin(simTime * 3.0) * 0.04, yaw, 0);

    // Open & snap serrated sickle mandibles
    const jawOpen = snapAnim > 0.45 ? 0.58 : 0.34 * (1 - snapAnim * 2.0);
    const jawAngle = THREE.MathUtils.clamp(jawOpen, -0.14, 0.62);
    mandibles[0].pivot.rotation.y = -jawAngle;
    mandibles[1].pivot.rotation.y = jawAngle;

    // 6 IK legs anchored to sand slope
    for (let li = 0; li < LEG_COUNT; li++) {
      const leg = legs[li];
      const partner = legs[li ^ 1];
      _hip.copy(antPos).addScaledVector(_fwd, leg.zOff).addScaledVector(_right, leg.side * 1.65);
      _hip.y += 1.45;
      _ideal.copy(antPos).addScaledVector(_fwd, leg.zOff + 0.6).addScaledVector(_right, leg.side * 4.2);
      _ideal.y = heightAt(_ideal.x, _ideal.z);

      if (!leg.stepping) {
        const d = Math.hypot(leg.footPos.x - _ideal.x, leg.footPos.z - _ideal.z);
        const gate = ((Math.floor(simTime * 4.5) + leg.phaseBias) % 2) === 0;
        if (d > 1.8 && (!partner.stepping || d > 2.8) && gate) {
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
          leg.footPos.y += Math.sin(leg.stepT * Math.PI) * 1.15;
        }
      }

      _pole.copy(_right).multiplyScalar(leg.side * 0.7).addScaledVector(_up, 0.85).normalize();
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

    // Sand-Funnel Vortex Pull + Kicking Sand Volleys + Mandible Snap Hits!
    for (const c of convoy.cars) {
      if (c.phase !== "racing") continue;
      for (const p of pits) {
        const dPit = Math.hypot(c.pos.x - p.x, c.pos.z - p.z);
        if (dPit < p.r * 1.05) {
          const pull = (1 - dPit / (p.r * 1.05)) * 22.0 * vortexPull;
          convoy.applyTetherPull(c, new THREE.Vector3(p.x, c.pos.y, p.z), pull, dt);
          convoy.applySlow(c, 0.42, 0.8, 4 * dt, null, "SAND FUNNEL");
        }
      }

      const dAnt = c.pos.distanceTo(antPos);
      if (dAnt < 12.5) {
        if (snapAnim <= 0.05) {
          snapAnim = 1.0;
          totalSnaps++;
          spawnSandBurst(antPos.x, antPos.y + 1.0, antPos.z, _fwd.x * 16, 12, _fwd.z * 16, 12);
        }
        convoy.applySlow(c, 0.12, 2.1, 48 * dt, _fwd.clone().multiplyScalar(14), "MANDIBLE SNAP");
      } else if (dAnt < 34.0 && volleyCooldown <= 0) {
        volleyCooldown = 1.25 / snapRate;
        const dir = new THREE.Vector3().subVectors(c.pos, antPos).normalize();
        spawnSandBurst(antPos.x, antPos.y + 1.5, antPos.z, dir.x * 24, 15, dir.z * 24, 14);
        convoy.applySlow(c, 0.32, 1.8, 12, null, "SAND VOLLEY");
      }
    }

    for (let i = 0; i < funnelRings.length; i++) {
      funnelRings[i].mesh.rotation.z = simTime * (0.25 + i * 0.05);
    }

    for (let i = 0; i < SAND_COUNT; i++) {
      const p = sandParts[i];
      if (p.life > 0) {
        p.life -= dt;
        p.vel.y -= 24 * dt;
        p.pos.addScaledVector(p.vel, dt);
        dummy.position.copy(p.pos);
        dummy.scale.setScalar(Math.max(0.1, (1.2 - p.life * 0.4) * 1.4));
      } else {
        dummy.position.set(0, -150, 0);
        dummy.scale.setScalar(0.01);
      }
      dummy.updateMatrix();
      sandInst.setMatrixAt(i, dummy.matrix);
    }
    sandInst.instanceMatrix.needsUpdate = true;
    sky.material.uniforms.uTime.value = simTime;

    const stats = convoy.getStats();
    return {
      status: snapAnim > 0.1 ? "Serrated Sickle Mandibles Snapping!" : "Funnel Vortex Pulling Rally Cars Downward",
      metrics: [
        ["Funnel Pits", `${pits.length} Active Vortices`],
        ["Slowed Cars", `${stats.slowedNow} (${stats.totalSlowHits} hits)`],
        ["Cars Wrecked", `${stats.totalWrecks}`],
        ["Mandible Snaps", `${totalSnaps}`]
      ],
      carSummaries: convoy.getCarSummaries(),
      focus: antPos.clone().add(new THREE.Vector3(0, 2.2, 0)),
      leadCar: convoy.cars[0],
      anchor: antPos.clone().add(new THREE.Vector3(24, 16, 24)),
      debugAntlion: {
        pitCount: pits.length,
        legCount: LEG_COUNT,
        totalSnaps
      }
    };
  }

  return {
    meta: {
      id: "antlion",
      name: "9 · Sand-Funnel Antlion",
      subtitle: "Serrated Sickle Mandibles, 6 IK Digging Legs & Funnel Vortex Pit",
      environmentName: "Shifting Sahara Sand-Funnel Basin",
      howItWorks: "Lurks at the bottom of conical sand-funnel traps that pull cars inward down sloped dunes, blasts sand volleys upward, and snaps giant serrated sickle-mandibles on trapped vehicles.",
      actionLabel: "Trigger Sand Eruption & Snap",
      controls: [
        { key: "speed", label: "Simulation Speed", min: 0.3, max: 2.0, step: 0.05, default: 1.0, unit: "x" },
        { key: "vortexPull", label: "Funnel Vortex Pull", min: 0.3, max: 2.2, step: 0.1, default: 1.0, unit: "x" },
        { key: "snapRate", label: "Mandible Snap Rate", min: 0.4, max: 2.2, step: 0.1, default: 1.0, unit: "x" }
      ],
      defaultCamera: { offset: new THREE.Vector3(30, 18, 30), lookOffset: new THREE.Vector3(0, 2, 0) }
    },
    scene,
    heightAt,
    update,
    onTriggerAction: () => {
      snapAnim = 1.0;
      totalSnaps++;
      spawnSandBurst(antPos.x, antPos.y + 1.5, antPos.z, 0, 20, 0, 20);
    },
    getSamplePoints: () => [antPos],
    dispose: () => {
      terrain.geometry.dispose();
      terrain.material.dispose();
    }
  };
}
