import * as THREE from "three";
import {
  mulberry32,
  setChainSegmentMatrix,
  createSkyDome,
  buildTerrainMesh
} from "../shared/envUtils.js";
import { createCarConvoy } from "../shared/carConvoy.js";

export function createStingrayWorld(seed = 1) {
  const rng = mulberry32(seed + 707);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x165e6b, 0.0032);

  const sunDir = new THREE.Vector3(0.40, 0.88, -0.25).normalize();
  const sky = createSkyDome({
    zenith: 0x20a4b8,
    mid: 0x16788a,
    horizon: 0x0b4352,
    sunColor: 0xc2ffff,
    sunDir,
    cloudIntensity: 0.0,
    underwater: 1.0
  });
  scene.add(sky);

  scene.add(new THREE.HemisphereLight(0x9ff7ff, 0x705c3e, 1.65));
  const sun = new THREE.DirectionalLight(0xfff5d4, 2.8);
  sun.position.copy(sunDir).multiplyScalar(220);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 20;
  sun.shadow.camera.far = 380;
  sun.shadow.camera.left = -110;
  sun.shadow.camera.right = 110;
  sun.shadow.camera.top = 110;
  sun.shadow.camera.bottom = -110;
  scene.add(sun);

  function heightAt(x, z) {
    const sandRipples = Math.sin(x * 0.22 + z * 0.14) * 0.45 + Math.cos(z * 0.18) * 0.35;
    const dunes = Math.sin(x * 0.038) * 2.6 + Math.cos(z * 0.042) * 2.4;
    const reefRim = Math.max(0, (Math.hypot(x, z) - 92) * 0.34);
    return -18 + sandRipples + dunes + reefRim;
  }

  const sandFloor = buildTerrainMesh({
    size: 460,
    segments: 110,
    heightFn: heightAt,
    roughness: 0.92,
    metalness: 0.04,
    colorFn: (x, y, z, out) => {
      const ripple = 0.5 + 0.5 * Math.sin(x * 0.22 + z * 0.14);
      const reef = Math.min(1, Math.max(0, (Math.hypot(x, z) - 88) / 28));
      out.setRGB(
        THREE.MathUtils.lerp(0.58 + ripple * 0.12, 0.32, reef),
        THREE.MathUtils.lerp(0.54 + ripple * 0.10, 0.44, reef),
        THREE.MathUtils.lerp(0.38 + ripple * 0.08, 0.40, reef)
      );
    }
  });
  scene.add(sandFloor);

  // Shallow reef coral mounds & swaying seagrass beds
  const coralColors = [0xd96b52, 0xc8883e, 0x9b5ea8, 0x4ca68a];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2 + rng() * 0.2;
    const r = 34 + (i % 4) * 20;
    const cx = Math.cos(a) * r;
    const cz = Math.sin(a) * r;
    const cy = heightAt(cx, cz);
    const rad = 2.0 + rng() * 2.8;
    const coral = new THREE.Mesh(
      new THREE.DodecahedronGeometry(rad, 1),
      new THREE.MeshStandardMaterial({
        color: coralColors[i % coralColors.length],
        roughness: 0.78,
        flatShading: true
      })
    );
    coral.position.set(cx, cy + rad * 0.45, cz);
    coral.scale.set(1.2, 0.72, 1.1);
    coral.castShadow = true;
    scene.add(coral);
  }

  const grassMat = new THREE.MeshStandardMaterial({ color: 0x267554, roughness: 0.65 });
  for (let i = 0; i < 60; i++) {
    const a = rng() * Math.PI * 2;
    const r = 18 + rng() * 110;
    const gx = Math.cos(a) * r;
    const gz = Math.sin(a) * r;
    const h = 3.0 + rng() * 4.5;
    const blade = new THREE.Mesh(new THREE.ConeGeometry(0.42, h, 4), grassMat);
    blade.position.set(gx, heightAt(gx, gz) + h * 0.45, gz);
    blade.rotation.z = (rng() - 0.5) * 0.28;
    scene.add(blade);
  }

  const shaftMat = new THREE.MeshBasicMaterial({ color: 0xb0ffff, transparent: true, opacity: 0.055, side: THREE.DoubleSide, depthWrite: false });
  for (let i = 0; i < 7; i++) {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(5, 22, 120, 10, 1, true), shaftMat);
    shaft.position.set((i - 3) * 32, 34, (i % 2 === 0 ? -24 : 20));
    shaft.rotation.z = -0.15;
    scene.add(shaft);
  }

  // ============================================================================
  // PROPER STINGRAY STRIKE-JET SQUADRON
  // Spotted rounded-diamond disc + disc-edge ripples + dorsal eyes + barbed whip tail
  // Flies fast bombing passes like jets & drops Venom-Gel Payloads to slow/stop rovers!
  // ============================================================================
  const RAY_COUNT = 4;
  const NX = 30;
  const NZ = 26;
  const TAIL_SEGS = 14;

  function buildStingrayRig(scale, isLeader) {
    const group = new THREE.Group();

    const geo = new THREE.PlaneGeometry(14 * scale, 14 * scale, NX, NZ);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const baseXZ = new Float32Array(pos.count * 2);
    const baseY = new Float32Array(pos.count);
    const radialFrac = new Float32Array(pos.count);
    const colors = new Float32Array(pos.count * 3);

    const spots = [];
    for (let s = 0; s < 28; s++) {
      spots.push({
        x: (rng() - 0.5) * 9.0 * scale,
        z: (rng() - 0.5) * 9.0 * scale,
        r: (0.45 + rng() * 0.55) * scale
      });
    }

    for (let i = 0; i < pos.count; i++) {
      const u = pos.getX(i) / (7 * scale);
      const v = pos.getZ(i) / (7 * scale);
      const rGrid = Math.min(1, Math.hypot(u, v));
      const angle = Math.atan2(u, v);
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const discShape = 0.94 + 0.14 * Math.sin(Math.abs(angle)) - 0.10 * Math.max(0, -cosA);
      const x = sinA * rGrid * 6.8 * scale * discShape;
      const z = cosA * rGrid * 7.2 * scale * (cosA > 0 ? 1.02 : 0.88);

      const centerDome = Math.exp(-rGrid * rGrid * 4.2) * (0.95 + 0.35 * Math.max(0, cosA));
      const yThick = centerDome * 0.92 * scale;

      pos.setXYZ(i, x, yThick, z);
      baseXZ[i * 2] = x;
      baseXZ[i * 2 + 1] = z;
      baseY[i] = yThick;
      radialFrac[i] = rGrid;

      let spotHit = 0;
      for (let s = 0; s < spots.length; s++) {
        const sp = spots[s];
        const d2 = (x - sp.x) ** 2 + (z - sp.z) ** 2;
        if (d2 < sp.r * sp.r) spotHit = Math.max(spotHit, 1.0 - Math.sqrt(d2) / sp.r);
      }
      const rimFade = Math.pow(rGrid, 2.2) * 0.14;
      const baseR = (isLeader ? 0.42 : 0.47) - rimFade;
      const baseG = (isLeader ? 0.36 : 0.39) - rimFade * 0.6;
      const baseB = (isLeader ? 0.24 : 0.27);
      colors[i * 3] = THREE.MathUtils.lerp(baseR, 0.20, spotHit * 0.88);
      colors[i * 3 + 1] = THREE.MathUtils.lerp(baseG, 0.72, spotHit * 0.88);
      colors[i * 3 + 2] = THREE.MathUtils.lerp(baseB, 0.96, spotHit * 0.88);
    }
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const dorsalMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.40,
      metalness: 0.10,
      side: THREE.FrontSide
    });
    const ventralGeo = geo.clone();
    const vCols = ventralGeo.attributes.color;
    for (let i = 0; i < vCols.count; i++) {
      vCols.setXYZ(i, 0.88, 0.86, 0.78);
    }
    const ventralMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.48,
      metalness: 0.04,
      side: THREE.BackSide
    });
    const dorsalMesh = new THREE.Mesh(geo, dorsalMat);
    const ventralMesh = new THREE.Mesh(ventralGeo, ventralMat);
    ventralMesh.position.y = -0.06 * scale;
    dorsalMesh.castShadow = true;
    group.add(dorsalMesh, ventralMesh);

    const ridgeMat = new THREE.MeshStandardMaterial({ color: 0x5c4c34, roughness: 0.48 });
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0x161412, roughness: 0.16, metalness: 0.35 });
    const barbMat = new THREE.MeshStandardMaterial({ color: 0xe6dec8, roughness: 0.32, metalness: 0.18 });
    const sacMat = new THREE.MeshStandardMaterial({ color: 0x45ff9e, emissive: 0x19b86c, emissiveIntensity: 1.4, roughness: 0.25 });

    for (const s of [-1, 1]) {
      const eyeSocket = new THREE.Mesh(new THREE.SphereGeometry(0.42 * scale, 8, 8), ridgeMat);
      eyeSocket.scale.set(1.0, 0.75, 1.25);
      eyeSocket.position.set(s * 0.95 * scale, 0.92 * scale, 2.35 * scale);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.22 * scale, 8, 8), eyeMat);
      eye.position.set(s * 1.08 * scale, 1.04 * scale, 2.52 * scale);
      const spiracle = new THREE.Mesh(new THREE.CylinderGeometry(0.24 * scale, 0.32 * scale, 0.25 * scale, 8), ridgeMat);
      spiracle.position.set(s * 0.92 * scale, 0.86 * scale, 1.55 * scale);
      group.add(eyeSocket, eye, spiracle);
    }

    // Ventral glowing bio-venom payload sac ready to drop during jet bombing runs
    const bellySac = new THREE.Mesh(new THREE.SphereGeometry(0.75 * scale, 10, 8), sacMat);
    bellySac.scale.set(1.1, 0.65, 1.45);
    bellySac.position.set(0, -0.35 * scale, -0.6 * scale);
    group.add(bellySac);

    // Muscular Stingray Whip Tail + Prominent Serrated Venom Barb
    const tailPts = Array.from({ length: TAIL_SEGS }, (_, k) => new THREE.Vector3(0, 0, -k * 1.15 * scale));
    const tailGeo = new THREE.CylinderGeometry(0.20 * scale, 0.40 * scale, 1.0, 8);
    const tailSegs = new THREE.InstancedMesh(tailGeo, ridgeMat, TAIL_SEGS - 1);
    tailSegs.castShadow = true;
    tailSegs.frustumCulled = false;

    const barbGroup = new THREE.Group();
    const mainBarb = new THREE.Mesh(new THREE.ConeGeometry(0.24 * scale, 2.2 * scale, 5), barbMat);
    mainBarb.rotation.x = Math.PI * 0.35;
    barbGroup.add(mainBarb);

    scene.add(tailSegs, barbGroup, group);

    return {
      group,
      geo,
      ventralGeo,
      baseXZ,
      baseY,
      radialFrac,
      bellySac,
      scale,
      isLeader,
      pos: new THREE.Vector3(0, 8, 0),
      vel: new THREE.Vector3(0, 0, 32),
      phase: rng() * Math.PI * 2,
      bank: 0,
      dropCooldown: 0.4 + rng() * 0.8,
      passIndex: rng() * Math.PI * 2,
      tailPts,
      tailSegs,
      barbGroup
    };
  }

  const stingrays = [];
  for (let i = 0; i < RAY_COUNT; i++) {
    const r = buildStingrayRig(i === 0 ? 1.15 : 0.90, i === 0);
    const a = (i / RAY_COUNT) * Math.PI * 2;
    r.pos.set(Math.cos(a) * 44, 4 + i * 2.5, Math.sin(a) * 44);
    r.vel.set(-Math.sin(a) * 32, 0, Math.cos(a) * 32);
    stingrays.push(r);
  }

  const convoy = createCarConvoy(scene, {
    carCount: 6,
    trackRadiusX: 66,
    trackRadiusZ: 56,
    wobbleAmp: 9,
    wobbleFreq: 3,
    heightFn: heightAt,
    baseSpeed: 28,
    accentColor: 0x45f0df
  });

  // Dropped Bio-Venom Bomb Payloads + Expanding Seafloor Venom Slick Hazard Pools
  const MAX_BOMBS = 28;
  const bombGeo = new THREE.SphereGeometry(0.95, 10, 8);
  const bombMat = new THREE.MeshStandardMaterial({
    color: 0x55ffaa,
    emissive: 0x20e07a,
    emissiveIntensity: 2.0,
    roughness: 0.2
  });
  const bombInst = new THREE.InstancedMesh(bombGeo, bombMat, MAX_BOMBS);
  bombInst.frustumCulled = false;
  scene.add(bombInst);

  const bombs = [];
  for (let i = 0; i < MAX_BOMBS; i++) {
    bombs.push({ active: false, pos: new THREE.Vector3(0, -200, 0), vel: new THREE.Vector3(), isStopPayload: false });
  }
  let bombCursor = 0;

  const MAX_SLICKS = 18;
  const slicks = [];
  const slickGeo = new THREE.CircleGeometry(1.0, 22);
  slickGeo.rotateX(-Math.PI / 2);
  for (let i = 0; i < MAX_SLICKS; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0x32ff95,
      transparent: true,
      opacity: 0.0,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const mesh = new THREE.Mesh(slickGeo, mat);
    mesh.visible = false;
    scene.add(mesh);
    slicks.push({ active: false, mesh, mat, pos: new THREE.Vector3(), radius: 10.5, life: 0, maxLife: 5.5, isParalyze: false });
  }
  let slickCursor = 0;

  // Jet wingtip hydro-contrail bubbles
  const TRAIL_COUNT = 140;
  const trails = [];
  const trailGeo = new THREE.SphereGeometry(0.32, 6, 6);
  const trailMat = new THREE.MeshBasicMaterial({ color: 0xb6ffff, transparent: true, opacity: 0.45 });
  const trailInst = new THREE.InstancedMesh(trailGeo, trailMat, TRAIL_COUNT);
  trailInst.frustumCulled = false;
  scene.add(trailInst);
  for (let i = 0; i < TRAIL_COUNT; i++) {
    trails.push({ pos: new THREE.Vector3(0, -200, 0), life: 0 });
  }
  let trailCursor = 0;

  function spawnTrail(p) {
    const t = trails[trailCursor];
    trailCursor = (trailCursor + 1) % TRAIL_COUNT;
    t.pos.copy(p);
    t.life = 0.75 + rng() * 0.35;
  }

  let totalBombsDropped = 0;
  let totalDirectStops = 0;
  let totalSlickSlows = 0;

  function dropPayload(ray, targetCar, forceStopType = false) {
    const b = bombs[bombCursor];
    bombCursor = (bombCursor + 1) % MAX_BOMBS;
    b.active = true;
    b.pos.copy(ray.pos).add(new THREE.Vector3(0, -0.7 * ray.scale, 0));
    b.isStopPayload = forceStopType || (rng() < 0.45);
    // Lead drop velocity inheriting part of the jet stingray's forward momentum aimed toward targetCar
    if (targetCar) {
      const tFlight = Math.max(0.35, Math.sqrt(Math.max(2, b.pos.y - targetCar.pos.y) / 14));
      const aimX = targetCar.pos.x + targetCar.vel.x * tFlight * 0.75;
      const aimZ = targetCar.pos.z + targetCar.vel.z * tFlight * 0.75;
      b.vel.set(
        THREE.MathUtils.clamp((aimX - b.pos.x) / tFlight, -24, 24),
        -3.5,
        THREE.MathUtils.clamp((aimZ - b.pos.z) / tFlight, -24, 24)
      );
    } else {
      b.vel.copy(ray.vel).multiplyScalar(0.55);
      b.vel.y = -4.0;
    }
    totalBombsDropped++;
  }

  function spawnSlick(x, y, z, isParalyze) {
    const s = slicks[slickCursor];
    slickCursor = (slickCursor + 1) % MAX_SLICKS;
    s.active = true;
    s.isParalyze = isParalyze;
    s.pos.set(x, y + 0.35, z);
    s.radius = isParalyze ? 9.5 : 12.0;
    s.maxLife = 5.5;
    s.life = s.maxLife;
    s.mesh.position.copy(s.pos);
    s.mesh.scale.setScalar(2.0);
    s.mat.color.setHex(isParalyze ? 0xffa833 : 0x2eff8e);
    s.mesh.visible = true;
  }

  let simTime = 0;
  let salvoTimer = 0;

  const dummy = new THREE.Object3D();
  const _goal = new THREE.Vector3();
  const _desired = new THREE.Vector3();
  const _look = new THREE.Vector3();
  const _tailAnchor = new THREE.Vector3();
  const _delta = new THREE.Vector3();
  const _wingTipL = new THREE.Vector3();
  const _wingTipR = new THREE.Vector3();

  function update(dt, params, targetOverride, driveInput = null) {
    const speedMult = params.speed ?? 1.0;
    const rippleFreq = params.rippleFreq ?? 4.2;
    const dropRate = params.dropRate ?? 1.0;
    if (salvoTimer > 0) salvoTimer = Math.max(0, salvoTimer - dt);
    simTime += dt;

    convoy.update(dt, driveInput);

    // 1. Update Jet-Stingray Squadron Flyovers & Bombing Runs
    for (let ri = 0; ri < stingrays.length; ri++) {
      const ray = stingrays[ri];
      const prey = convoy.pickClosestCar(ray.pos);

      if (ri === 0 && targetOverride) {
        _goal.set(targetOverride.x, Math.max(heightAt(targetOverride.x, targetOverride.z) + 12, targetOverride.y + 12), targetOverride.z);
      } else if (prey) {
        // Swoop overhead on jet bombing passes along lead vector above the rover track!
        const leadT = 0.65 + (ri % 2) * 0.25;
        const flyAlt = salvoTimer > 0 ? 10.5 : (12.0 + Math.sin(simTime * 1.4 + ri) * 3.0);
        const sideOffset = (ri - 1.5) * 6.5;
        const pRightX = -prey.forward.z;
        const pRightZ = prey.forward.x;
        const gx = prey.pos.x + prey.vel.x * leadT + pRightX * sideOffset;
        const gz = prey.pos.z + prey.vel.z * leadT + pRightZ * sideOffset;
        _goal.set(gx, heightAt(gx, gz) + flyAlt, gz);
      } else {
        const a = simTime * 0.6 + ri * 1.5;
        _goal.set(Math.cos(a) * 58, 4, Math.sin(a) * 58);
      }

      _desired.subVectors(_goal, ray.pos);
      const dGoal = _desired.length();
      if (dGoal > 0.1) _desired.divideScalar(dGoal);
      const jetSpeed = (salvoTimer > 0 ? 44 : 35) * speedMult * (ri === 0 ? 1.05 : 0.98);
      _desired.multiplyScalar(jetSpeed);

      const prevFwd = ray.vel.clone().normalize();
      ray.vel.lerp(_desired, Math.min(1, dt * 2.5));
      const curFwd = ray.vel.clone().normalize();
      const turnCross = prevFwd.x * curFwd.z - prevFwd.z * curFwd.x;
      const targetBank = THREE.MathUtils.clamp(turnCross * 22.0, -0.88, 0.88); // Hard jet banking!
      ray.bank += (targetBank - ray.bank) * Math.min(1, dt * 5.2);

      ray.pos.addScaledVector(ray.vel, dt);
      const minSkyY = heightAt(ray.pos.x, ray.pos.z) + 8.5;
      if (ray.pos.y < minSkyY) ray.pos.y = minSkyY;

      ray.group.position.copy(ray.pos);
      _look.copy(ray.pos).add(curFwd);
      ray.group.lookAt(_look);
      ray.group.rotateZ(ray.bank);

      // Fast edge-ripple swimming + jet-contrail wingtip trails
      ray.phase += dt * rippleFreq;
      const posAttr = ray.geo.attributes.position;
      const vAttr = ray.ventralGeo.attributes.position;
      for (let vi = 0; vi < posAttr.count; vi++) {
        const bz = ray.baseXZ[vi * 2 + 1];
        const radial = ray.radialFrac[vi];
        const edgeRipple = Math.sin(ray.phase - bz * 0.52) * 0.72 * ray.scale * Math.pow(radial, 2.0);
        const dy = ray.baseY[vi] + edgeRipple;
        posAttr.setY(vi, dy);
        vAttr.setY(vi, dy);
      }
      posAttr.needsUpdate = true;
      vAttr.needsUpdate = true;
      ray.geo.computeVertexNormals();
      ray.ventralGeo.computeVertexNormals();

      // Trailing whip tail streaming behind like jet exhaust vector
      _tailAnchor.set(0, 0.25 * ray.scale, -5.8 * ray.scale).applyMatrix4(ray.group.matrixWorld);
      ray.tailPts[0].copy(_tailAnchor);
      const segLen = 1.12 * ray.scale;
      for (let ti = 1; ti < TAIL_SEGS; ti++) {
        const p = ray.tailPts[ti];
        const prev = ray.tailPts[ti - 1];
        p.y += Math.sin(simTime * 5.2 + ti * 0.5 + ri) * 0.04;
        _delta.subVectors(p, prev);
        if (_delta.lengthSq() < 1e-4) _delta.set(0, 0, -1);
        _delta.normalize().multiplyScalar(segLen);
        p.copy(prev).add(_delta);
        setChainSegmentMatrix(ray.tailSegs, ti - 1, prev, p, 1.0 - (ti / TAIL_SEGS) * 0.72);
      }
      ray.tailSegs.instanceMatrix.needsUpdate = true;
      ray.barbGroup.position.copy(ray.tailPts[5]);
      ray.barbGroup.lookAt(ray.tailPts[6]);

      // Drop Venom-Gel / Paralyzing Payloads when flying over rovers!
      ray.dropCooldown -= dt * dropRate * (salvoTimer > 0 ? 2.4 : 1.0);
      const horizDist = prey ? Math.hypot(ray.pos.x - prey.pos.x, ray.pos.z - prey.pos.z) : 999;
      if (ray.dropCooldown <= 0 && (horizDist < 26 || salvoTimer > 0)) {
        dropPayload(ray, prey, salvoTimer > 0);
        ray.dropCooldown = 1.1 + rng() * 0.7;
      }
      ray.bellySac.scale.setScalar(ray.dropCooldown < 0.35 ? 1.18 : 0.78);

      // Wingtip jet contrails
      if (rng() < 0.75) {
        _wingTipL.set(-5.8 * ray.scale, 0, -2.5 * ray.scale).applyMatrix4(ray.group.matrixWorld);
        _wingTipR.set(5.8 * ray.scale, 0, -2.5 * ray.scale).applyMatrix4(ray.group.matrixWorld);
        spawnTrail(_wingTipL);
        spawnTrail(_wingTipR);
      }
    }

    // 2. Update Falling Dropped Venom Payloads
    for (let i = 0; i < MAX_BOMBS; i++) {
      const b = bombs[i];
      if (!b.active) {
        dummy.position.set(0, -300, 0);
        dummy.scale.setScalar(0.001);
        dummy.updateMatrix();
        bombInst.setMatrixAt(i, dummy.matrix);
        continue;
      }

      b.vel.y -= 24.0 * dt;
      b.pos.addScaledVector(b.vel, dt);
      const gy = heightAt(b.pos.x, b.pos.z);

      // Direct aerial-drop hit on a rover -> IMMEDIATE STOP (Paralyzing Venom)!
      let hitCar = false;
      for (const c of convoy.cars) {
        if (c.phase !== "racing") continue;
        if (b.pos.distanceTo(c.pos) < 4.6) {
          convoy.applyStun(c, 2.4, "VENOM STOP");
          convoy.applySlow(c, 0.0, 2.4, 18, null, "VENOM STOP");
          totalDirectStops++;
          spawnSlick(c.pos.x, gy, c.pos.z, true);
          b.active = false;
          hitCar = true;
          break;
        }
      }

      if (!hitCar && b.pos.y <= gy + 0.5) {
        spawnSlick(b.pos.x, gy, b.pos.z, b.isStopPayload);
        b.active = false;
      }

      if (b.active) {
        dummy.position.copy(b.pos);
        dummy.rotation.set(simTime * 4 + i, simTime * 3, 0);
        dummy.scale.set(1.0, 1.35, 1.0);
      } else {
        dummy.position.set(0, -300, 0);
        dummy.scale.setScalar(0.001);
      }
      dummy.updateMatrix();
      bombInst.setMatrixAt(i, dummy.matrix);
    }
    bombInst.instanceMatrix.needsUpdate = true;

    // 3. Update Seafloor Venom-Gel Slicks (Slow OR Stop Rovers Driving Through!)
    for (let i = 0; i < MAX_SLICKS; i++) {
      const s = slicks[i];
      if (!s.active) continue;
      s.life -= dt;
      if (s.life <= 0) {
        s.active = false;
        s.mesh.visible = false;
        continue;
      }
      const expand = THREE.MathUtils.clamp((s.maxLife - s.life) * 4.0, 0.25, 1.0);
      const curR = s.radius * expand;
      s.mesh.scale.setScalar(curR);
      s.mat.opacity = Math.min(0.68, (s.life / s.maxLife) * 0.85);

      for (const c of convoy.cars) {
        if (c.phase !== "racing") continue;
        const dFlat = Math.hypot(c.pos.x - s.pos.x, c.pos.z - s.pos.z);
        if (dFlat < curR) {
          if (s.isParalyze) {
            // Orange paralyzing venom pool STOPS rovers temporarily!
            if (c.stunTimer <= 0.05) totalDirectStops++;
            convoy.applyStun(c, 1.6, "VENOM STOP");
            convoy.applySlow(c, 0.0, 1.6, 10 * dt, null, "VENOM STOP");
          } else {
            // Green sticky bio-gel slick HEAVILY SLOWS rovers!
            if (c.slowTimer <= 0.05) totalSlickSlows++;
            convoy.applySlow(c, 0.22, 1.8, 12 * dt, null, "VENOM SLICK");
          }
        }
      }
    }

    // 4. Update Jet Contrail Bubbles
    for (let i = 0; i < TRAIL_COUNT; i++) {
      const t = trails[i];
      if (t.life > 0) {
        t.life -= dt;
        t.pos.y += dt * 0.6;
        dummy.position.copy(t.pos);
        dummy.scale.setScalar(Math.max(0.08, t.life));
      } else {
        dummy.position.set(0, -200, 0);
        dummy.scale.setScalar(0.01);
      }
      dummy.updateMatrix();
      trailInst.setMatrixAt(i, dummy.matrix);
    }
    trailInst.instanceMatrix.needsUpdate = true;
    sky.material.uniforms.uTime.value = simTime;

    const leader = stingrays[0];
    const stats = convoy.getStats();
    const stoppedNow = convoy.getStoppedCount();
    return {
      status: salvoTimer > 0 ? "Stingray Jet Squadron Carpet-Bombing Venom!" : "Jet-Stingrays Dropping Venom Payloads",
      metrics: [
        ["Squadron", `${RAY_COUNT} Strike-Jet Stingrays`],
        ["Slowed / Stopped", `${stats.slowedNow} / ${stoppedNow} (${stats.totalSlowHits} hits)`],
        ["Payloads Dropped", `${totalBombsDropped}`],
        ["Rovers Wrecked", `${stats.totalWrecks}`]
      ],
      carSummaries: convoy.getCarSummaries(),
      focus: leader.pos.clone(),
      leadCar: convoy.cars[0],
      anchor: leader.pos.clone().add(new THREE.Vector3(26, 15, 26)),
      debugStingray: {
        rayCount: RAY_COUNT,
        totalBombsDropped,
        totalDirectStops,
        totalSlickSlows,
        avgSpeed: stingrays.reduce((acc, r) => acc + r.vel.length(), 0) / RAY_COUNT
      }
    };
  }

  return {
    meta: {
      id: "stingray",
      name: "7 · Coastal Venom-Stingray",
      subtitle: "Strike-Jet Stingray Squadron · Drops Venom Sacs to Slow or Stop Rovers",
      environmentName: "Sunlit Tropical Sandbank & Coral Lagoon",
      howItWorks: "Proper spotted stingrays bank overhead like fast strike jets, dropping glowing bio-venom sacs that stop rovers on direct/paralyzing hits or leave sticky venom slicks that heavily slow passing vehicles.",
      actionLabel: "Venom Bombing Salvo (Space)",
      controls: [
        { key: "speed", label: "Jet Flight Speed", min: 0.3, max: 2.0, step: 0.05, default: 1.0, unit: "x" },
        { key: "dropRate", label: "Payload Drop Rate", min: 0.4, max: 2.5, step: 0.1, default: 1.0, unit: "x" },
        { key: "rippleFreq", label: "Disc Ripple Frequency", min: 1.5, max: 7.0, step: 0.1, default: 4.2, unit: "Hz" }
      ],
      defaultCamera: { offset: new THREE.Vector3(32, 16, 32), lookOffset: new THREE.Vector3(0, 0, 0) }
    },
    scene,
    heightAt,
    update,
    onTriggerAction: () => { salvoTimer = 3.2; },
    getSamplePoints: () => stingrays.map(r => r.pos),
    dispose: () => {
      sandFloor.geometry.dispose();
      sandFloor.material.dispose();
    }
  };
}
