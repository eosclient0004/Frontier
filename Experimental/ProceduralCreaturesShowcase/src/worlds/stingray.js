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
  scene.fog = new THREE.FogExp2(0x165e6b, 0.0034);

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

  // Sunlit shallow-lagoon caustic light shafts
  const shaftMat = new THREE.MeshBasicMaterial({ color: 0xb0ffff, transparent: true, opacity: 0.055, side: THREE.DoubleSide, depthWrite: false });
  for (let i = 0; i < 7; i++) {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(5, 22, 120, 10, 1, true), shaftMat);
    shaft.position.set((i - 3) * 32, 34, (i % 2 === 0 ? -24 : 20));
    shaft.rotation.z = -0.15;
    scene.add(shaft);
  }

  // ============================================================================
  // PROPER VENOM STINGRAYS (Rounded Diamond Disc + Edge Undulation + Sand Burrow + Whip Barb)
  // ============================================================================
  const RAY_COUNT = 3;
  const NX = 30;
  const NZ = 26;
  const TAIL_SEGS = 14;

  function buildStingrayRig(scale, isAlpha) {
    const group = new THREE.Group();

    // Sculpt true Stingray rounded-diamond / teardrop disc (NO manta cephalic horns!)
    const geo = new THREE.PlaneGeometry(14 * scale, 14 * scale, NX, NZ);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const baseXZ = new Float32Array(pos.count * 2);
    const baseY = new Float32Array(pos.count);
    const radialFrac = new Float32Array(pos.count);
    const colors = new Float32Array(pos.count * 3);

    // Pre-generate organic spot centers for mottled blue-spotted / golden stingray skin
    const spots = [];
    for (let s = 0; s < 28; s++) {
      spots.push({
        x: (rng() - 0.5) * 9.0 * scale,
        z: (rng() - 0.5) * 9.0 * scale,
        r: (0.45 + rng() * 0.55) * scale
      });
    }

    for (let i = 0; i < pos.count; i++) {
      const u = pos.getX(i) / (7 * scale); // -1 .. +1
      const v = pos.getZ(i) / (7 * scale); // -1 (tail) .. +1 (snout)
      // Polar-like mapping onto a rounded teardrop-diamond stingray disc
      const rGrid = Math.min(1, Math.hypot(u, v));
      const angle = Math.atan2(u, v); // 0 = snout (+Z), ±PI = tail (-Z)
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      // Rounded snout + wider mid-disc + slightly tapered pelvic lobe rear
      const discShape = 0.94 + 0.14 * Math.sin(Math.abs(angle)) - 0.10 * Math.max(0, -cosA);
      const x = sinA * rGrid * 6.8 * scale * discShape;
      const z = cosA * rGrid * 7.2 * scale * (cosA > 0 ? 1.02 : 0.88);

      // Raised central cranial/vertebral dome tapering smoothly to thin undulating disc edges
      const centerDome = Math.exp(-rGrid * rGrid * 4.2) * (0.95 + 0.35 * Math.max(0, cosA));
      const yThick = centerDome * 0.92 * scale;

      pos.setXYZ(i, x, yThick, z);
      baseXZ[i * 2] = x;
      baseXZ[i * 2 + 1] = z;
      baseY[i] = yThick;
      radialFrac[i] = rGrid;

      // Sandy olive-amber mottled camouflage with vivid cobalt/gold spots (classic ribbontail stingray)
      let spotHit = 0;
      for (let s = 0; s < spots.length; s++) {
        const sp = spots[s];
        const d2 = (x - sp.x) ** 2 + (z - sp.z) ** 2;
        if (d2 < sp.r * sp.r) {
          spotHit = Math.max(spotHit, 1.0 - Math.sqrt(d2) / sp.r);
        }
      }
      const rimFade = Math.pow(rGrid, 2.2) * 0.14;
      const baseR = (isAlpha ? 0.44 : 0.48) - rimFade;
      const baseG = (isAlpha ? 0.37 : 0.40) - rimFade * 0.6;
      const baseB = (isAlpha ? 0.24 : 0.27);
      const rCol = THREE.MathUtils.lerp(baseR, 0.22, spotHit * 0.85);
      const gCol = THREE.MathUtils.lerp(baseG, 0.68, spotHit * 0.85);
      const bCol = THREE.MathUtils.lerp(baseB, 0.92, spotHit * 0.85);
      colors[i * 3] = rCol;
      colors[i * 3 + 1] = gCol;
      colors[i * 3 + 2] = bCol;
    }
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const dorsalMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.42,
      metalness: 0.08,
      side: THREE.FrontSide
    });
    const ventralGeo = geo.clone();
    const vCols = ventralGeo.attributes.color;
    for (let i = 0; i < vCols.count; i++) {
      vCols.setXYZ(i, 0.88, 0.86, 0.78); // pale cream stingray belly
    }
    const ventralMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.50,
      metalness: 0.04,
      side: THREE.BackSide
    });
    const dorsalMesh = new THREE.Mesh(geo, dorsalMat);
    const ventralMesh = new THREE.Mesh(ventralGeo, ventralMat);
    ventralMesh.position.y = -0.06 * scale;
    dorsalMesh.castShadow = true;
    group.add(dorsalMesh, ventralMesh);

    // Raised Dorsal Eyes & Spiracles perched on top of the head dome (visible even when buried in sand!)
    const ridgeMat = new THREE.MeshStandardMaterial({ color: 0x5c4c34, roughness: 0.48 });
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0x161412, roughness: 0.16, metalness: 0.35 });
    const barbMat = new THREE.MeshStandardMaterial({ color: 0xe6dec8, roughness: 0.32, metalness: 0.18 });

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

    // Sand mound mesh that covers the buried disc margins when ambushing under sand
    const sandMound = new THREE.Mesh(
      new THREE.CylinderGeometry(3.8 * scale, 6.2 * scale, 0.95 * scale, 14),
      new THREE.MeshStandardMaterial({ color: 0xa49266, roughness: 0.95, transparent: true, opacity: 0.0 })
    );
    sandMound.position.set(0, 0.25 * scale, 0);
    group.add(sandMound);

    // Muscular Stingray Whip Tail + Prominent Serrated Venom Barb (~40% down the tail!)
    const tailPts = Array.from({ length: TAIL_SEGS }, (_, k) => new THREE.Vector3(0, 0, -k * 1.15 * scale));
    const tailGeo = new THREE.CylinderGeometry(0.22 * scale, 0.42 * scale, 1.0, 8);
    const tailSegs = new THREE.InstancedMesh(tailGeo, ridgeMat, TAIL_SEGS - 1);
    tailSegs.castShadow = true;
    tailSegs.frustumCulled = false;

    const barbGroup = new THREE.Group();
    const mainBarb = new THREE.Mesh(new THREE.ConeGeometry(0.26 * scale, 2.3 * scale, 5), barbMat);
    mainBarb.rotation.x = Math.PI * 0.35;
    mainBarb.castShadow = true;
    barbGroup.add(mainBarb);
    const secBarb = new THREE.Mesh(new THREE.ConeGeometry(0.18 * scale, 1.5 * scale, 5), barbMat);
    secBarb.rotation.x = Math.PI * 0.38;
    secBarb.position.set(0, 0.1 * scale, -0.35 * scale);
    barbGroup.add(secBarb);

    scene.add(tailSegs, barbGroup, group);

    return {
      group,
      geo,
      ventralGeo,
      baseXZ,
      baseY,
      radialFrac,
      sandMound,
      scale,
      isAlpha,
      pos: new THREE.Vector3(0, heightAt(0, 0) + 1.6, 0),
      vel: new THREE.Vector3(0, 0, 14),
      phase: rng() * Math.PI * 2,
      state: isAlpha ? "cruise" : (rng() < 0.5 ? "bury" : "cruise"), // "cruise" | "bury" | "strike"
      stateTimer: 2.5 + rng() * 3.0,
      buryAlpha: 0,
      strikeT: 0,
      bank: 0,
      tailPts,
      tailSegs,
      barbGroup
    };
  }

  const stingrays = [];
  for (let i = 0; i < RAY_COUNT; i++) {
    const r = buildStingrayRig(i === 0 ? 1.25 : 0.92, i === 0);
    const a = (i / RAY_COUNT) * Math.PI * 2;
    const rx = Math.cos(a) * 34;
    const rz = Math.sin(a) * 34;
    r.pos.set(rx, heightAt(rx, rz) + 1.6, rz);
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

  // Sand burst particles when burying or erupting into a tail-whip strike
  const SAND_COUNT = 90;
  const sandParts = [];
  const sandGeo = new THREE.DodecahedronGeometry(0.85, 0);
  const sandPartMat = new THREE.MeshBasicMaterial({ color: 0xc2b084, transparent: true, opacity: 0.55 });
  const sandInst = new THREE.InstancedMesh(sandGeo, sandPartMat, SAND_COUNT);
  sandInst.frustumCulled = false;
  scene.add(sandInst);
  for (let i = 0; i < SAND_COUNT; i++) {
    sandParts.push({ pos: new THREE.Vector3(0, -100, 0), vel: new THREE.Vector3(), life: 0 });
  }
  let sandCursor = 0;
  function spawnSand(x, y, z, count = 6) {
    for (let k = 0; k < count; k++) {
      const p = sandParts[sandCursor];
      sandCursor = (sandCursor + 1) % SAND_COUNT;
      p.pos.set(x + (rng() - 0.5) * 4, y + 0.4, z + (rng() - 0.5) * 4);
      p.vel.set((rng() - 0.5) * 10, 3 + rng() * 6, (rng() - 0.5) * 10);
      p.life = 0.75 + rng() * 0.45;
    }
  }

  let simTime = 0;
  let forceStrike = false;
  let totalBurrows = 0;
  let totalStrikes = 0;

  const dummy = new THREE.Object3D();
  const _goal = new THREE.Vector3();
  const _desired = new THREE.Vector3();
  const _look = new THREE.Vector3();
  const _tailAnchor = new THREE.Vector3();
  const _fwd = new THREE.Vector3();
  const _up = new THREE.Vector3(0, 1, 0);
  const _tailTarget = new THREE.Vector3();

  function update(dt, params, targetOverride, driveInput = null) {
    const speedMult = params.speed ?? 1.0;
    const rippleFreq = params.rippleFreq ?? 3.4;
    const rippleAmp = params.rippleAmp ?? 0.95;
    simTime += dt;

    convoy.update(dt, driveInput);

    for (let ri = 0; ri < stingrays.length; ri++) {
      const ray = stingrays[ri];
      const prey = convoy.pickClosestCar(ray.pos);
      const distPrey = prey ? ray.pos.distanceTo(prey.pos) : 999;

      ray.stateTimer -= dt;
      if (forceStrike && ri === 0) {
        ray.state = "strike";
        ray.strikeT = 1.25;
        ray.stateTimer = 1.25;
        forceStrike = false;
        totalStrikes++;
        spawnSand(ray.pos.x, heightAt(ray.pos.x, ray.pos.z), ray.pos.z, 10);
      }

      if (ray.state === "cruise") {
        if (prey && distPrey < 18.0) {
          ray.state = "strike";
          ray.strikeT = 1.15;
          ray.stateTimer = 1.15;
          totalStrikes++;
        } else if (ray.stateTimer <= 0) {
          ray.state = "bury";
          ray.stateTimer = 3.2 + rng() * 1.5;
          totalBurrows++;
          spawnSand(ray.pos.x, heightAt(ray.pos.x, ray.pos.z), ray.pos.z, 8);
        }
      } else if (ray.state === "bury") {
        // Ambush! Erupt from sand when a rover drives close!
        if (prey && distPrey < 22.0) {
          ray.state = "strike";
          ray.strikeT = 1.25;
          ray.stateTimer = 1.25;
          totalStrikes++;
          spawnSand(ray.pos.x, heightAt(ray.pos.x, ray.pos.z), ray.pos.z, 12);
        } else if (ray.stateTimer <= 0) {
          ray.state = "cruise";
          ray.stateTimer = 4.2 + rng() * 2.0;
          spawnSand(ray.pos.x, heightAt(ray.pos.x, ray.pos.z), ray.pos.z, 6);
        }
      } else {
        // "strike"
        ray.strikeT = Math.max(0, ray.strikeT - dt);
        if (ray.stateTimer <= 0) {
          ray.state = "cruise";
          ray.stateTimer = 3.8 + rng() * 2.0;
        }
      }

      const targetBury = ray.state === "bury" ? 1.0 : 0.0;
      ray.buryAlpha += (targetBury - ray.buryAlpha) * Math.min(1, dt * 4.5);
      ray.sandMound.material.opacity = ray.buryAlpha * 0.85;

      // Steering over sandy seabed
      if (ray.state === "bury") {
        ray.vel.multiplyScalar(Math.max(0, 1 - dt * 5.0));
      } else {
        if (ri === 0 && targetOverride) {
          _goal.copy(targetOverride);
        } else if (prey) {
          _goal.set(
            prey.pos.x + prey.vel.x * 0.45,
            prey.pos.y + 1.4,
            prey.pos.z + prey.vel.z * 0.45
          );
        } else {
          const a = simTime * 0.4 + ri * 2.1;
          _goal.set(Math.cos(a) * 52, heightAt(Math.cos(a) * 52, Math.sin(a) * 52) + 1.6, Math.sin(a) * 52);
        }
        _desired.subVectors(_goal, ray.pos);
        const d = _desired.length();
        if (d > 0.1) _desired.divideScalar(d);
        const spd = (ray.state === "strike" ? 32 : 23) * speedMult;
        _desired.multiplyScalar(spd);
        const prevFwd = ray.vel.lengthSq() > 0.2 ? ray.vel.clone().normalize() : new THREE.Vector3(0, 0, 1);
        ray.vel.lerp(_desired, Math.min(1, dt * 3.4));
        const curFwd = ray.vel.lengthSq() > 0.2 ? ray.vel.clone().normalize() : prevFwd;
        const turnCross = prevFwd.x * curFwd.z - prevFwd.z * curFwd.x;
        ray.bank += (THREE.MathUtils.clamp(turnCross * 12, -0.45, 0.45) - ray.bank) * Math.min(1, dt * 5.0);
        ray.pos.addScaledVector(ray.vel, dt);
      }

      const floorY = heightAt(ray.pos.x, ray.pos.z);
      const hoverH = THREE.MathUtils.lerp(1.55, 0.22, ray.buryAlpha) + (ray.state === "strike" ? 1.1 : 0);
      ray.pos.y += ((floorY + hoverH) - ray.pos.y) * Math.min(1, dt * 7.5);

      ray.group.position.copy(ray.pos);
      if (ray.vel.lengthSq() > 0.25) {
        _fwd.copy(ray.vel).normalize();
        _look.copy(ray.pos).add(_fwd);
        ray.group.lookAt(_look);
        ray.group.rotateZ(ray.bank * (1 - ray.buryAlpha));
      }

      // True Stingray Locomotion: sinusoidal ripples running along the outer disc rim!
      const speedRatio = THREE.MathUtils.clamp(ray.vel.length() / 22, 0.15, 1.6);
      ray.phase += dt * rippleFreq * (ray.state === "bury" ? 0.25 : speedRatio);
      const posAttr = ray.geo.attributes.position;
      const vAttr = ray.ventralGeo.attributes.position;
      for (let vi = 0; vi < posAttr.count; vi++) {
        const bz = ray.baseXZ[vi * 2 + 1];
        const radial = ray.radialFrac[vi];
        const edgeMask = Math.pow(radial, 2.0) * (1 - ray.buryAlpha * 0.85);
        const edgeRipple = Math.sin(ray.phase - bz * 0.55) * rippleAmp * ray.scale * edgeMask;
        const dy = ray.baseY[vi] * (1 - ray.buryAlpha * 0.25) + edgeRipple;
        posAttr.setY(vi, dy);
        vAttr.setY(vi, dy);
      }
      posAttr.needsUpdate = true;
      vAttr.needsUpdate = true;
      ray.geo.computeVertexNormals();
      ray.ventralGeo.computeVertexNormals();

      // Muscular Stingray Tail + Overhead Scorpion-like Whip-Strike Arc!
      _tailAnchor.set(0, 0.25 * ray.scale, -5.8 * ray.scale).applyMatrix4(ray.group.matrixWorld);
      ray.tailPts[0].copy(_tailAnchor);
      const segLen = 1.12 * ray.scale;
      const strikeArch = ray.state === "strike" ? Math.sin(Math.min(1, (1.25 - ray.strikeT) / 1.25) * Math.PI) : 0;

      // Local forward & up vectors in world space for the arching tail whip
      _fwd.set(0, 0, 1).transformDirection(ray.group.matrixWorld).normalize();
      for (let ti = 1; ti < TAIL_SEGS; ti++) {
        const prev = ray.tailPts[ti - 1];
        const frac = ti / (TAIL_SEGS - 1);
        if (strikeArch > 0.05) {
          // Curl tail sharply upward and forward over the ray's disc to lash with the venom barb!
          const whipTheta = frac * Math.PI * 1.12 * strikeArch;
          _tailTarget
            .copy(prev)
            .addScaledVector(_fwd, -Math.cos(whipTheta) * segLen)
            .addScaledVector(_up, Math.sin(whipTheta) * segLen);
          ray.tailPts[ti].lerp(_tailTarget, Math.min(1, dt * 16));
          // Re-enforce exact segment length
          _tailTarget.subVectors(ray.tailPts[ti], prev).normalize().multiplyScalar(segLen);
          ray.tailPts[ti].copy(prev).add(_tailTarget);
        } else {
          // Relaxed trailing swim wave
          const sway = Math.sin(simTime * 4.0 - ti * 0.4 + ri) * 0.12;
          _tailTarget.copy(prev).addScaledVector(_fwd, -segLen);
          _tailTarget.y += (floorY + 0.45 - _tailTarget.y) * 0.15;
          _tailTarget.x += sway;
          ray.tailPts[ti].lerp(_tailTarget, Math.min(1, dt * 10));
          _tailTarget.subVectors(ray.tailPts[ti], prev).normalize().multiplyScalar(segLen);
          ray.tailPts[ti].copy(prev).add(_tailTarget);
        }
        const taper = 1.0 - frac * 0.72;
        setChainSegmentMatrix(ray.tailSegs, ti - 1, prev, ray.tailPts[ti], taper);
      }
      ray.tailSegs.instanceMatrix.needsUpdate = true;

      // Mount serrated venomous barb ~40% down the tail
      const barbIdx = 5;
      ray.barbGroup.position.copy(ray.tailPts[barbIdx]);
      ray.barbGroup.lookAt(ray.tailPts[barbIdx + 1]);

      // Apply Venom Tail-Whip Stings & Wrecks against passing rovers
      const barbPos = ray.tailPts[barbIdx];
      const tipPos = ray.tailPts[TAIL_SEGS - 1];
      for (const c of convoy.cars) {
        if (c.phase !== "racing") continue;
        const dHit = Math.min(barbPos.distanceTo(c.pos), tipPos.distanceTo(c.pos));
        if (dHit < 8.5) {
          convoy.applySlow(c, 0.12, 2.4, 45 * dt, _fwd.clone().multiplyScalar(14), "VENOM STING");
          c.stunTimer = Math.max(c.stunTimer, 0.85);
        }
      }
    }

    // Update sand particles
    for (let i = 0; i < SAND_COUNT; i++) {
      const p = sandParts[i];
      if (p.life > 0) {
        p.life -= dt;
        p.vel.y -= 14 * dt;
        p.pos.addScaledVector(p.vel, dt);
        dummy.position.copy(p.pos);
        dummy.scale.setScalar(Math.max(0.1, (1.1 - p.life * 0.4) * 1.4));
      } else {
        dummy.position.set(0, -120, 0);
        dummy.scale.setScalar(0.01);
      }
      dummy.updateMatrix();
      sandInst.setMatrixAt(i, dummy.matrix);
    }
    sandInst.instanceMatrix.needsUpdate = true;
    sky.material.uniforms.uTime.value = simTime;

    const alpha = stingrays[0];
    const stats = convoy.getStats();
    return {
      status: alpha.state === "bury" ? "Buried Under Sand — Waiting in Ambush!" : alpha.state === "strike" ? "Overhead Barbed Tail-Whip Strike!" : "Rippling Along Reef Sandbank",
      metrics: [
        ["Stingrays", `${RAY_COUNT} Benthic Rays`],
        ["Slowed Rovers", `${stats.slowedNow} (${stats.totalSlowHits} hits)`],
        ["Rovers Wrecked", `${stats.totalWrecks}`],
        ["Burrows / Strikes", `${totalBurrows} / ${totalStrikes}`]
      ],
      carSummaries: convoy.getCarSummaries(),
      focus: alpha.pos.clone(),
      leadCar: convoy.cars[0],
      anchor: alpha.pos.clone().add(new THREE.Vector3(24, 14, 24)),
      debugStingray: {
        rayCount: RAY_COUNT,
        alphaState: alpha.state,
        totalBurrows,
        totalStrikes,
        altitudeAboveFloor: alpha.pos.y - heightAt(alpha.pos.x, alpha.pos.z)
      }
    };
  }

  return {
    meta: {
      id: "stingray",
      name: "7 · Coastal Venom-Stingray",
      subtitle: "Spotted Benthic Discs · Edge-Ripple Swimming, Sand Ambush & Barbed Tail Strike",
      environmentName: "Sunlit Tropical Sandbank & Coral Lagoon",
      howItWorks: "True stingrays ripple their rounded disc margins along the sandy seafloor, bury under sand mounds in ambush, and lash overhead with serrated venomous tail barbs to stun passing rovers.",
      actionLabel: "Trigger Tail-Whip Strike",
      controls: [
        { key: "speed", label: "Swim Speed", min: 0.3, max: 2.0, step: 0.05, default: 1.0, unit: "x" },
        { key: "rippleFreq", label: "Disc Ripple Frequency", min: 1.5, max: 6.0, step: 0.1, default: 3.4, unit: "Hz" },
        { key: "rippleAmp", label: "Disc Ripple Amplitude", min: 0.3, max: 1.8, step: 0.05, default: 0.95, unit: "m" }
      ],
      defaultCamera: { offset: new THREE.Vector3(28, 13, 28), lookOffset: new THREE.Vector3(0, 1, 0) }
    },
    scene,
    heightAt,
    update,
    onTriggerAction: () => { forceStrike = true; },
    getSamplePoints: () => stingrays.map(r => r.pos),
    dispose: () => {
      sandFloor.geometry.dispose();
      sandFloor.material.dispose();
    }
  };
}
