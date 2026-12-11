import * as THREE from "three";
import {
  mulberry32,
  setChainSegmentMatrix,
  createSkyDome,
  buildTerrainMesh
} from "../shared/envUtils.js";
import { createCarConvoy } from "../shared/carConvoy.js";

export function createShrimpWorld(seed = 1) {
  const rng = mulberry32(seed + 1010);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0c2c38, 0.0036);

  const sunDir = new THREE.Vector3(0.32, 0.86, -0.40).normalize();
  const sky = createSkyDome({
    zenith: 0x0b5266,
    mid: 0x08313f,
    horizon: 0x041720,
    sunColor: 0x62f5e8,
    sunDir,
    cloudIntensity: 0.0,
    underwater: 1.0
  });
  scene.add(sky);

  scene.add(new THREE.HemisphereLight(0x70f5ff, 0x261510, 1.5));
  const sun = new THREE.DirectionalLight(0xa6fff8, 2.5);
  sun.position.copy(sunDir).multiplyScalar(220);
  sun.castShadow = true;
  scene.add(sun);

  function heightAt(x, z) {
    const reef = Math.sin(x * 0.05) * 2.5 + Math.cos(z * 0.045) * 2.2;
    const basin = -20 + reef + Math.max(0, (Math.hypot(x, z) - 86) * 0.35);
    return basin;
  }

  const seabed = buildTerrainMesh({
    size: 460,
    segments: 100,
    heightFn: heightAt,
    roughness: 0.88,
    metalness: 0.08,
    colorFn: (x, y, z, out) => {
      const n = 0.5 + 0.5 * Math.sin(x * 0.11 + z * 0.08);
      out.setRGB(0.14 + n * 0.08, 0.16 + n * 0.06, 0.20 + n * 0.05);
    }
  });
  scene.add(seabed);

  // Volcanic basalt arches & glowing coral clusters
  const coralMats = [
    new THREE.MeshStandardMaterial({ color: 0xe85a4f, roughness: 0.65, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0xf4a259, roughness: 0.65, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x52c4b8, roughness: 0.65, flatShading: true })
  ];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2 + 0.15;
    const r = 34 + (i % 3) * 22;
    const cx = Math.cos(a) * r;
    const cz = Math.sin(a) * r;
    const cy = heightAt(cx, cz);
    const rad = 1.8 + rng() * 2.5;
    const mesh = new THREE.Mesh(new THREE.DodecahedronGeometry(rad, 1), coralMats[i % coralMats.length]);
    mesh.position.set(cx, cy + rad * 0.45, cz);
    mesh.scale.set(1.2, 0.8, 1.1);
    scene.add(mesh);
  }

  // ============================================================================
  // SCULPTED ABYSSAL PISTOL SHRIMP (Curved Carapace, 6 Articulated Tail Plates,
  // Tail Fan, 12-Seg Sweeping Antennae, 10 Legs & Asymmetric Snapper Claw)
  // ============================================================================
  const shellCrimson = new THREE.MeshStandardMaterial({ color: 0xc93b2b, roughness: 0.30, metalness: 0.22 });
  const shellCream = new THREE.MeshStandardMaterial({ color: 0xeed4b4, roughness: 0.36, metalness: 0.12 });
  const shellDark = new THREE.MeshStandardMaterial({ color: 0x6e1f18, roughness: 0.38, metalness: 0.25 });
  const plasmaMat = new THREE.MeshBasicMaterial({ color: 0x45fff0 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x0b0e12, roughness: 0.12, metalness: 0.4 });

  const shrimpRoot = new THREE.Group();
  scene.add(shrimpRoot);

  // Smooth tapered Cephalothorax Carapace + Sharp Forward Rostrum
  const caraPts = [
    new THREE.Vector2(0.01, 4.4),
    new THREE.Vector2(0.55, 3.6),
    new THREE.Vector2(1.55, 2.2),
    new THREE.Vector2(1.92, 0.5),
    new THREE.Vector2(1.85, -1.6),
    new THREE.Vector2(1.55, -2.5),
    new THREE.Vector2(0.01, -2.6)
  ];
  const caraGeo = new THREE.LatheGeometry(caraPts, 18);
  caraGeo.rotateX(Math.PI / 2);
  const carapace = new THREE.Mesh(caraGeo, shellCrimson);
  carapace.scale.set(0.92, 0.98, 1.0);
  carapace.position.set(0, 2.8, 1.2);
  carapace.castShadow = true;
  shrimpRoot.add(carapace);

  // Cream dorsal racing stripes & rostrum horn
  const rostrum = new THREE.Mesh(new THREE.ConeGeometry(0.32, 2.4, 8), shellCream);
  rostrum.rotation.x = Math.PI * 0.46;
  rostrum.position.set(0, 3.35, 5.4);
  shrimpRoot.add(rostrum);

  for (const sx of [-1, 1]) {
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.75, 8), shellCream);
    stalk.rotation.z = -sx * 0.55;
    stalk.rotation.x = 0.4;
    stalk.position.set(sx * 0.85, 3.35, 4.15);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 10), eyeMat);
    eye.position.set(sx * 1.12, 3.62, 4.42);
    shrimpRoot.add(stalk, eye);
  }

  // 6 Articulated Curved Abdominal Shell Plates + 5-Blade Tail Fan
  const ABD_SEGS = 6;
  const abdJoints = [];
  let parentNode = shrimpRoot;
  for (let i = 0; i < ABD_SEGS; i++) {
    const pivot = new THREE.Group();
    pivot.position.set(0, i === 0 ? 2.65 : -0.18, i === 0 ? -1.1 : -1.45);
    const frac = 1.0 - i * 0.11;
    const segGeo = new THREE.CylinderGeometry(1.45 * frac, 1.62 * frac, 1.85, 14, 1, false, -Math.PI * 0.72, Math.PI * 1.44);
    segGeo.rotateX(Math.PI / 2);
    const segMesh = new THREE.Mesh(segGeo, i % 2 === 0 ? shellCream : shellCrimson);
    segMesh.position.set(0, 0, -0.75);
    segMesh.scale.set(0.95, 0.92, 1.0);
    segMesh.castShadow = true;
    pivot.add(segMesh);
    parentNode.add(pivot);
    abdJoints.push(pivot);
    parentNode = pivot;
  }

  // 5-Blade Fanned Uropods & Telson at tail end
  const fanPivot = new THREE.Group();
  fanPivot.position.set(0, -0.1, -1.35);
  for (let fi = -2; fi <= 2; fi++) {
    const blade = new THREE.Mesh(new THREE.ConeGeometry(0.55, 2.2, 6), fi === 0 ? shellDark : shellCrimson);
    blade.scale.set(0.9, 1.0, 0.24);
    blade.rotation.x = -Math.PI / 2;
    blade.rotation.z = fi * 0.36;
    blade.position.set(Math.sin(fi * 0.36) * 1.1, 0, -Math.cos(fi * 0.36) * 1.1);
    fanPivot.add(blade);
  }
  parentNode.add(fanPivot);

  // Twin Long Sweeping 12-Segment Curved Antennae
  const ANT_SEGS = 12;
  const antMeshL = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.06, 0.11, 1.0, 6), shellCream, ANT_SEGS - 1);
  const antMeshR = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.06, 0.11, 1.0, 6), shellCream, ANT_SEGS - 1);
  antMeshL.frustumCulled = antMeshR.frustumCulled = false;
  scene.add(antMeshL, antMeshR);
  const antPtsL = Array.from({ length: ANT_SEGS }, () => new THREE.Vector3());
  const antPtsR = Array.from({ length: ANT_SEGS }, () => new THREE.Vector3());

  // 5 Pairs of Slender Walking Legs & Pleopods (10 articulated legs)
  const PAIR_COUNT = 5;
  const walkLegs = [];
  const legSegGeo = new THREE.CylinderGeometry(0.11, 0.15, 1.0, 6);
  const legInst = new THREE.InstancedMesh(legSegGeo, shellDark, PAIR_COUNT * 4);
  legInst.frustumCulled = false;
  scene.add(legInst);
  for (let p = 0; p < PAIR_COUNT; p++) {
    for (const side of [-1, 1]) {
      walkLegs.push({ p, side, zOff: 2.2 - p * 0.85, phase: p * 0.8 + (side > 0 ? Math.PI : 0) });
    }
  }

  // Oversized Asymmetric Pistol Snapper Claw (Right side giant hammer claw, Left side nimble pincer)
  const pistolArm = new THREE.Group();
  pistolArm.position.set(1.35, 1.8, 3.2);
  const armJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 2.2, 8), shellCrimson);
  armJoint.rotation.x = Math.PI * 0.38;
  armJoint.position.set(0.35, -0.35, 1.0);
  pistolArm.add(armJoint);

  // Bulging Pistol Palm Chamber
  const palmPts = [
    new THREE.Vector2(0.01, -1.6),
    new THREE.Vector2(0.95, -0.9),
    new THREE.Vector2(1.32, 0.1),
    new THREE.Vector2(1.02, 1.4),
    new THREE.Vector2(0.45, 2.5),
    new THREE.Vector2(0.01, 2.9)
  ];
  const palmGeo = new THREE.LatheGeometry(palmPts, 14);
  palmGeo.rotateX(Math.PI / 2);
  const pistolPalm = new THREE.Mesh(palmGeo, shellCrimson);
  pistolPalm.position.set(0.75, -0.55, 2.8);
  pistolPalm.castShadow = true;
  pistolArm.add(pistolPalm);

  // Hinged Snapper Dactyl Hammer
  const hammerPivot = new THREE.Group();
  hammerPivot.position.set(0.75, 0.05, 3.6);
  const dactyl = new THREE.Mesh(new THREE.ConeGeometry(0.48, 2.1, 8), shellCream);
  dactyl.rotation.x = Math.PI * 0.45;
  dactyl.position.set(0, 0.25, 0.95);
  hammerPivot.add(dactyl);
  pistolArm.add(hammerPivot);

  const muzzleGlow = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 10), plasmaMat);
  muzzleGlow.position.set(0.75, -0.35, 5.4);
  muzzleGlow.scale.setScalar(0.01);
  pistolArm.add(muzzleGlow);
  shrimpRoot.add(pistolArm);

  // Smaller Nimble Left Claw
  const leftArm = new THREE.Group();
  leftArm.position.set(-1.35, 1.8, 3.0);
  const leftSeg = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.30, 2.8, 8), shellCream);
  leftSeg.rotation.x = Math.PI * 0.42;
  leftSeg.position.set(-0.2, -0.3, 1.2);
  leftArm.add(leftSeg);
  shrimpRoot.add(leftArm);

  // Supersonic Cavitation Plasma Bubbles & Expanding Shock Rings
  const MAX_SHOTS = 10;
  const shots = [];
  const shotGeo = new THREE.SphereGeometry(1.1, 12, 10);
  const shotInst = new THREE.InstancedMesh(shotGeo, plasmaMat, MAX_SHOTS);
  shotInst.frustumCulled = false;
  scene.add(shotInst);
  for (let i = 0; i < MAX_SHOTS; i++) {
    shots.push({ active: false, pos: new THREE.Vector3(), vel: new THREE.Vector3(), life: 0 });
  }
  let shotCursor = 0;

  const rings = [];
  const ringGeo = new THREE.RingGeometry(1.2, 2.1, 24);
  for (let i = 0; i < 8; i++) {
    const mat = new THREE.MeshBasicMaterial({ color: 0x52fff0, transparent: true, opacity: 0, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(ringGeo, mat);
    mesh.visible = false;
    scene.add(mesh);
    rings.push({ mesh, mat, life: 0 });
  }
  let ringCursor = 0;

  function spawnShockRing(pos, dir) {
    const r = rings[ringCursor];
    ringCursor = (ringCursor + 1) % rings.length;
    r.mesh.position.copy(pos);
    r.mesh.lookAt(pos.clone().add(dir));
    r.mesh.scale.setScalar(1.0);
    r.mesh.visible = true;
    r.life = 0.65;
  }

  const convoy = createCarConvoy(scene, {
    carCount: 6,
    trackRadiusX: 64,
    trackRadiusZ: 54,
    wobbleAmp: 9,
    wobbleFreq: 3,
    heightFn: heightAt,
    baseSpeed: 28,
    accentColor: 0x45fff0
  });

  let simTime = 0;
  let yaw = 0;
  let cockTimer = 1.6;
  let snapFlash = 0;
  let totalCavitationShots = 0;
  const shrimpPos = new THREE.Vector3(-12, heightAt(-12, 12), 12);

  const dummy = new THREE.Object3D();
  const _fwd = new THREE.Vector3();
  const _right = new THREE.Vector3();
  const _hip = new THREE.Vector3();
  const _knee = new THREE.Vector3();
  const _foot = new THREE.Vector3();
  const _antAnchor = new THREE.Vector3();

  function fireCavitationBubble(targetPos) {
    const muzzleWorld = new THREE.Vector3(0.75, -0.35, 5.4).applyMatrix4(pistolArm.matrixWorld);
    const dir = new THREE.Vector3().subVectors(targetPos, muzzleWorld).normalize();
    const s = shots[shotCursor];
    shotCursor = (shotCursor + 1) % MAX_SHOTS;
    s.active = true;
    s.pos.copy(muzzleWorld);
    s.vel.copy(dir).multiplyScalar(78.0);
    s.life = 1.1;
    snapFlash = 1.0;
    totalCavitationShots++;
    spawnShockRing(muzzleWorld, dir);
  }

  function update(dt, params, targetOverride, driveInput = null) {
    const speedMult = params.speed ?? 1.0;
    const fireRate = params.fireRate ?? 1.0;
    const tailFlexAmp = params.tailFlex ?? 1.0;
    simTime += dt;
    if (snapFlash > 0) snapFlash = Math.max(0, snapFlash - dt * 4.0);

    convoy.update(dt, driveInput);

    const prey = convoy.pickClosestCar(shrimpPos);
    let aimX = Math.cos(simTime * 0.4) * 32;
    let aimZ = Math.sin(simTime * 0.4) * 32;
    if (targetOverride) {
      aimX = targetOverride.x;
      aimZ = targetOverride.z;
    } else if (prey) {
      aimX = prey.pos.x + prey.vel.x * 0.35;
      aimZ = prey.pos.z + prey.vel.z * 0.35;
    }

    const desiredYaw = Math.atan2(aimX - shrimpPos.x, aimZ - shrimpPos.z);
    let dyaw = desiredYaw - yaw;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;
    yaw += THREE.MathUtils.clamp(dyaw, -2.2 * speedMult * dt, 2.2 * speedMult * dt);

    _fwd.set(Math.sin(yaw), 0, Math.cos(yaw)).normalize();
    _right.set(_fwd.z, 0, -_fwd.x);

    const distPrey = prey ? shrimpPos.distanceTo(prey.pos) : 40;
    const moveSpd = (distPrey > 24 ? 17.5 : 9.0) * speedMult;
    shrimpPos.x += _fwd.x * moveSpd * dt;
    shrimpPos.z += _fwd.z * moveSpd * dt;
    const rOut = Math.hypot(shrimpPos.x, shrimpPos.z);
    if (rOut > 56) {
      shrimpPos.x *= 56 / rOut;
      shrimpPos.z *= 56 / rOut;
    }
    shrimpPos.y = heightAt(shrimpPos.x, shrimpPos.z);

    shrimpRoot.position.copy(shrimpPos);
    shrimpRoot.rotation.set(0, yaw, 0);
    shrimpRoot.updateMatrixWorld(true);

    // Fluid swimming/crawling abdominal tail curve
    for (let i = 0; i < ABD_SEGS; i++) {
      abdJoints[i].rotation.x = -0.14 - 0.04 * i + Math.sin(simTime * 3.8 - i * 0.55) * 0.08 * tailFlexAmp;
    }
    fanPivot.rotation.x = Math.sin(simTime * 3.8 - 3.2) * 0.22 * tailFlexAmp;

    // Cock & snap giant Pistol Claw!
    cockTimer -= dt * fireRate;
    const cockAngle = cockTimer < 0.45 ? THREE.MathUtils.lerp(0.65, 0.05, snapFlash) : 0.65 * (1 - cockTimer * 0.35);
    hammerPivot.rotation.x = snapFlash > 0.2 ? -0.12 : -THREE.MathUtils.clamp(cockAngle, 0.05, 0.72);
    muzzleGlow.scale.setScalar(0.05 + snapFlash * 1.45);
    if (cockTimer <= 0 && (prey || targetOverride)) {
      const targetPt = targetOverride || prey.pos.clone().addScaledVector(prey.vel, 0.28);
      fireCavitationBubble(targetPt);
      cockTimer = 1.65;
    }

    // Sweeping 12-segment curved antennae
    for (const side of [-1, 1]) {
      const pts = side < 0 ? antPtsL : antPtsR;
      const inst = side < 0 ? antMeshL : antMeshR;
      _antAnchor.set(side * 0.55, 3.05, 4.75).applyMatrix4(shrimpRoot.matrixWorld);
      pts[0].copy(_antAnchor);
      for (let k = 1; k < ANT_SEGS; k++) {
        const frac = k / ANT_SEGS;
        const sweep = Math.sin(simTime * 2.6 - frac * 2.8 + side) * (1.2 + frac * 1.8);
        const localPt = new THREE.Vector3(
          side * (0.6 + frac * 5.2) + sweep * 0.4,
          3.1 + Math.sin(simTime * 2.1 - frac * 2.0) * 1.1 + frac * 1.8,
          4.75 + frac * 4.5 - frac * frac * 9.5
        ).applyMatrix4(shrimpRoot.matrixWorld);
        pts[k].copy(localPt);
        setChainSegmentMatrix(inst, k - 1, pts[k - 1], pts[k], 1.0 - frac * 0.65);
      }
      inst.instanceMatrix.needsUpdate = true;
    }

    // 10 slender walking/swimmeret legs
    let li = 0;
    for (const l of walkLegs) {
      const swing = Math.sin(simTime * 7.5 * speedMult + l.phase);
      _hip.set(l.side * 1.1, 2.0, l.zOff).applyMatrix4(shrimpRoot.matrixWorld);
      _knee.set(l.side * 2.3, 1.4 + Math.max(0, swing) * 0.45, l.zOff + swing * 0.45).applyMatrix4(shrimpRoot.matrixWorld);
      _foot.set(l.side * 2.7, 0.15 + Math.max(0, swing) * 0.65, l.zOff + swing * 0.85).applyMatrix4(shrimpRoot.matrixWorld);
      setChainSegmentMatrix(legInst, li * 2, _hip, _knee, 1.0);
      setChainSegmentMatrix(legInst, li * 2 + 1, _knee, _foot, 0.8);
      li++;
    }
    legInst.instanceMatrix.needsUpdate = true;

    // Update supersonic cavitation bubbles & shock rings
    for (let i = 0; i < MAX_SHOTS; i++) {
      const s = shots[i];
      if (!s.active) {
        dummy.position.set(0, -300, 0);
        dummy.scale.setScalar(0.001);
        dummy.updateMatrix();
        shotInst.setMatrixAt(i, dummy.matrix);
        continue;
      }
      s.life -= dt;
      s.pos.addScaledVector(s.vel, dt);
      for (const c of convoy.cars) {
        if (c.phase !== "racing") continue;
        if (s.pos.distanceTo(c.pos) < 5.6) {
          convoy.applyStun(c, 1.4, "CAVITATION STUN");
          convoy.applySlow(c, 0.14, 2.2, 34, s.vel.clone().normalize().multiplyScalar(24), "SONIC CAVITATION");
          spawnShockRing(c.pos, s.vel);
          s.active = false;
          break;
        }
      }
      if (s.life <= 0) s.active = false;
      dummy.position.copy(s.pos);
      dummy.scale.setScalar(s.active ? 1.15 : 0.001);
      dummy.updateMatrix();
      shotInst.setMatrixAt(i, dummy.matrix);
    }
    shotInst.instanceMatrix.needsUpdate = true;

    for (const r of rings) {
      if (r.life > 0) {
        r.life -= dt;
        const p = 1 - r.life / 0.65;
        r.mesh.scale.setScalar(1 + p * 7.5);
        r.mat.opacity = Math.max(0, (1 - p) * 0.85);
        if (r.life <= 0) r.mesh.visible = false;
      }
    }
    sky.material.uniforms.uTime.value = simTime;

    const stats = convoy.getStats();
    return {
      status: snapFlash > 0.2 ? "Supersonic Pistol-Claw Cavitation Blast!" : "Cocking Asymmetric Snapper Claw",
      metrics: [
        ["Cavitation Shots", `${totalCavitationShots}`],
        ["Slowed Rovers", `${stats.slowedNow} (${stats.totalSlowHits} hits)`],
        ["Rovers Wrecked", `${stats.totalWrecks}`],
        ["Tail Plates", `${ABD_SEGS} Articulated`]
      ],
      carSummaries: convoy.getCarSummaries(),
      focus: shrimpPos.clone().add(new THREE.Vector3(0, 2.4, 0)),
      leadCar: convoy.cars[0],
      anchor: shrimpPos.clone().add(new THREE.Vector3(22, 13, 22)),
      debugShrimp: {
        totalCavitationShots,
        abdSegs: ABD_SEGS
      }
    };
  }

  return {
    meta: {
      id: "shrimp",
      name: "10 · Abyssal Pistol Shrimp",
      subtitle: "Articulated Tail Fan, Sweeping Antennae & Supersonic Cavitation Claw",
      environmentName: "Volcanic Coral Tide-Cave & Bubbling Reef",
      howItWorks: "Articulated crustacean with 6 curved tail plates, 10 legs, and a giant snapping pistol claw that fires supersonic cavitation plasma bubbles to stun & knock back reef rovers.",
      actionLabel: "Fire Cavitation Blast (Space)",
      controls: [
        { key: "speed", label: "Simulation Speed", min: 0.3, max: 2.0, step: 0.05, default: 1.0, unit: "x" },
        { key: "fireRate", label: "Claw Snap Rate", min: 0.4, max: 2.5, step: 0.1, default: 1.0, unit: "x" },
        { key: "tailFlex", label: "Tail & Fan Flex", min: 0.3, max: 2.0, step: 0.1, default: 1.0, unit: "x" }
      ],
      defaultCamera: { offset: new THREE.Vector3(24, 13, 24), lookOffset: new THREE.Vector3(0, 2, 0) }
    },
    scene,
    heightAt,
    update,
    onTriggerAction: () => {
      const target = convoy.cars[0]?.pos || shrimpPos.clone().addScaledVector(_fwd, 24);
      fireCavitationBubble(target);
      cockTimer = 1.6;
    },
    getSamplePoints: () => [shrimpPos],
    dispose: () => {
      seabed.geometry.dispose();
      seabed.material.dispose();
    }
  };
}
