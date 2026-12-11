import * as THREE from "three";
import {
  mulberry32,
  solve2BoneIK,
  setBoneInstanceMatrix,
  createSkyDome,
  buildTerrainMesh
} from "../shared/envUtils.js";
import { createCarConvoy } from "../shared/carConvoy.js";

function buildRockScaleTextures(baseHex, crackHex, highlightHex) {
  if (typeof document === "undefined") {
    return { colorTex: null, bumpTex: null, roughTex: null };
  }
  const size = 256;
  const colorCanvas = document.createElement("canvas");
  const bumpCanvas = document.createElement("canvas");
  const roughCanvas = document.createElement("canvas");
  colorCanvas.width = bumpCanvas.width = roughCanvas.width = size;
  colorCanvas.height = bumpCanvas.height = roughCanvas.height = size;

  const cCtx = colorCanvas.getContext("2d");
  const bCtx = bumpCanvas.getContext("2d");
  const rCtx = roughCanvas.getContext("2d");

  cCtx.fillStyle = baseHex;
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#888888";
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#c8c8c8";
  rCtx.fillRect(0, 0, size, size);

  const rng = mulberry32(9187);
  // Subtle mineral speckles & stratified stone grain
  for (let i = 0; i < 650; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const rad = 2 + rng() * 9;
    cCtx.fillStyle = rng() < 0.45 ? crackHex : highlightHex;
    cCtx.globalAlpha = 0.08 + rng() * 0.14;
    cCtx.beginPath();
    cCtx.arc(x, y, rad, 0, Math.PI * 2);
    cCtx.fill();

    bCtx.fillStyle = rng() < 0.5 ? "#555555" : "#bbbbbb";
    bCtx.globalAlpha = 0.16;
    bCtx.beginPath();
    bCtx.arc(x, y, rad * 0.85, 0, Math.PI * 2);
    bCtx.fill();
  }
  cCtx.globalAlpha = 1.0;
  bCtx.globalAlpha = 1.0;

  // Stone fracture lines & concentric growth rings like the Armadilladon reference plates
  cCtx.strokeStyle = crackHex;
  bCtx.strokeStyle = "#2b2b2b";
  for (let i = 0; i < 42; i++) {
    const x = rng() * size;
    const y = rng() * size;
    cCtx.lineWidth = 1.2 + rng() * 1.6;
    bCtx.lineWidth = 1.5 + rng() * 1.8;
    cCtx.globalAlpha = 0.25;
    bCtx.globalAlpha = 0.4;
    cCtx.beginPath();
    bCtx.beginPath();
    cCtx.moveTo(x, y);
    bCtx.moveTo(x, y);
    let cx = x, cy = y;
    for (let s = 0; s < 3; s++) {
      cx += (rng() - 0.5) * 34;
      cy += (rng() - 0.5) * 34;
      cCtx.lineTo(cx, cy);
      bCtx.lineTo(cx, cy);
    }
    cCtx.stroke();
    bCtx.stroke();
  }

  const makeTex = (canvas, srgb) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 2);
    if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };
  return {
    colorTex: makeTex(colorCanvas, true),
    bumpTex: makeTex(bumpCanvas, false),
    roughTex: makeTex(roughCanvas, false)
  };
}

// Faceted rock-scale geometry (flat hexagonal/polygonal stone plate or jagged dorsal crest)
function createRockScaleGeo(radius, height, taperTop, sides, seedOffset, spikeSkewZ = 0) {
  const geo = new THREE.CylinderGeometry(radius * taperTop, radius, height, sides, 2);
  const pos = geo.attributes.position;
  const rng = mulberry32(4409 + seedOffset);
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const topBias = THREE.MathUtils.clamp((y + height * 0.5) / Math.max(0.01, height), 0, 1);
    // Rake dorsal spikes slightly backward and chip edges unevenly like natural rock
    z += topBias * spikeSkewZ;
    const chip = 0.86 + rng() * 0.28;
    x *= chip;
    z *= 0.88 + rng() * 0.24;
    y += (rng() - 0.5) * height * 0.14 * topBias;
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

export function createArmadilloWorld(seed = 1) {
  const rng = mulberry32(seed + 303);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x8e5638, 0.0018);

  const sunDir = new THREE.Vector3(0.64, 0.45, -0.62).normalize();
  const sky = createSkyDome({
    zenith: 0x2a4569,
    mid: 0x9b6647,
    horizon: 0xf4c48b,
    sunColor: 0xfff0c2,
    sunDir,
    cloudIntensity: 0.48
  });
  scene.add(sky);

  scene.add(new THREE.HemisphereLight(0xf6cca0, 0x5c301c, 1.15));
  const sun = new THREE.DirectionalLight(0xffe1b0, 3.2);
  sun.position.copy(sunDir).multiplyScalar(240);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 20;
  sun.shadow.camera.far = 420;
  sun.shadow.camera.left = -125;
  sun.shadow.camera.right = 125;
  sun.shadow.camera.top = 125;
  sun.shadow.camera.bottom = -125;
  scene.add(sun);

  // 4 curved sandstone stunt ramps on the salt flat
  const ramps = [
    { x: 0, z: -42, yaw: 0, len: 24, width: 16, h: 7.2 },
    { x: 46, z: 4, yaw: -Math.PI / 2, len: 22, width: 15, h: 6.5 },
    { x: -46, z: -4, yaw: Math.PI / 2, len: 22, width: 15, h: 6.5 },
    { x: 0, z: 46, yaw: Math.PI, len: 24, width: 16, h: 7.2 }
  ];

  function baseFlatY(x, z) {
    const r = Math.hypot(x, z);
    const mesa = Math.max(0, (r - 86) * 0.55);
    const mesaStepped = mesa > 0 ? Math.min(28, Math.floor(mesa / 4.5) * 4.5 + (mesa % 4.5) * 0.35) : 0;
    const ripple = Math.sin(x * 0.05) * 0.25 + Math.cos(z * 0.05) * 0.25;
    return ripple + mesaStepped;
  }

  function heightAt(x, z) {
    let h = baseFlatY(x, z);
    for (const rp of ramps) {
      const dx = x - rp.x;
      const dz = z - rp.z;
      const c = Math.cos(-rp.yaw);
      const s = Math.sin(-rp.yaw);
      const lx = dx * c - dz * s;
      const lz = dx * s + dz * c;
      if (Math.abs(lx) <= rp.width * 0.5 && Math.abs(lz) <= rp.len * 0.5) {
        const u = (lz + rp.len * 0.5) / rp.len;
        h = Math.max(h, baseFlatY(x, z) + Math.pow(u, 1.35) * rp.h);
      }
    }
    return h;
  }

  const terrain = buildTerrainMesh({
    size: 480,
    segments: 120,
    heightFn: baseFlatY,
    roughness: 0.94,
    metalness: 0.04,
    colorFn: (x, y, z, out) => {
      const r = Math.hypot(x, z);
      if (r < 84) {
        out.setRGB(0.76, 0.67, 0.58);
      } else {
        const band = 0.5 + 0.5 * Math.sin(y * 0.85);
        out.setRGB(0.62 + band * 0.16, 0.28 + band * 0.10, 0.17 + band * 0.06);
      }
    }
  });
  scene.add(terrain);

  const rampMat = new THREE.MeshStandardMaterial({ color: 0xb95f36, roughness: 0.86, metalness: 0.08 });
  for (const rp of ramps) {
    const geo = new THREE.BoxGeometry(rp.width, 1, rp.len, 6, 1, 16);
    const posAttr = geo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const y = posAttr.getY(i);
      const z = posAttr.getZ(i);
      const u = (z + rp.len * 0.5) / rp.len;
      const topH = Math.pow(u, 1.35) * rp.h;
      posAttr.setY(i, y > 0 ? topH : -0.6);
    }
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, rampMat);
    mesh.position.set(rp.x, baseFlatY(rp.x, rp.z), rp.z);
    mesh.rotation.y = rp.yaw;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
  }

  // Destructible sandstone pillars around the salt-flat arena!
  const pillarGeo = new THREE.CylinderGeometry(1.7, 2.0, 9.0, 7);
  const pillarMat = new THREE.MeshStandardMaterial({ color: 0xc26e44, roughness: 0.85, flatShading: true });
  const pillars = [];
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + 0.2;
    const rad = 32 + (i % 3) * 18;
    const px = Math.cos(a) * rad;
    const pz = Math.sin(a) * rad;
    const py = baseFlatY(px, pz);
    const mesh = new THREE.Mesh(pillarGeo, pillarMat);
    mesh.position.set(px, py + 4.5, pz);
    mesh.castShadow = true;
    scene.add(mesh);
    pillars.push({
      mesh,
      home: new THREE.Vector3(px, py + 4.5, pz),
      vel: new THREE.Vector3(),
      angVel: new THREE.Vector3(),
      smashed: false,
      respawn: 0
    });
  }

  // ============================================================================
  // ARMADILLADON RIG (Reference-Accurate Rock-Scaled Beast + 4 Clawed Legs + True Rolling Ball)
  // ============================================================================
  const terraTex = buildRockScaleTextures("#b84b36", "#5e2217", "#d46c4e");
  const rockScaleMat = new THREE.MeshStandardMaterial({
    color: 0xc4533c,
    map: terraTex.colorTex,
    bumpMap: terraTex.bumpTex,
    bumpScale: 0.22,
    roughnessMap: terraTex.roughTex,
    roughness: 0.82,
    metalness: 0.06,
    flatShading: true
  });
  const deepRockScaleMat = new THREE.MeshStandardMaterial({
    color: 0xa23f2c,
    map: terraTex.colorTex,
    bumpMap: terraTex.bumpTex,
    bumpScale: 0.24,
    roughness: 0.86,
    metalness: 0.05,
    flatShading: true
  });
  const flankSkirtMat = new THREE.MeshStandardMaterial({
    color: 0x8f7e68,
    bumpMap: terraTex.bumpTex,
    bumpScale: 0.14,
    roughness: 0.90,
    metalness: 0.04,
    flatShading: true
  });

  const hideTex = buildRockScaleTextures("#635e58", "#322f2b", "#7c766f");
  const hideMat = new THREE.MeshStandardMaterial({
    color: 0x69645e,
    map: hideTex.colorTex,
    bumpMap: hideTex.bumpTex,
    bumpScale: 0.18,
    roughness: 0.88,
    metalness: 0.04,
    flatShading: true
  });
  const clawMat = new THREE.MeshStandardMaterial({
    color: 0x7d6e58,
    roughness: 0.46,
    metalness: 0.10,
    flatShading: true
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: 0x201814,
    roughness: 0.25,
    metalness: 0.2
  });

  // Reusable faceted rock-scale geometries
  const flatHexPlateGeo = createRockScaleGeo(0.95, 0.46, 0.72, 6, 1, -0.05);
  const mediumRockPlateGeo = createRockScaleGeo(1.02, 0.72, 0.58, 6, 2, -0.18);
  const tallSpikeScaleGeo = createRockScaleGeo(0.96, 1.55, 0.22, 5, 3, -0.58);
  const browSpikeGeo = createRockScaleGeo(0.62, 1.05, 0.24, 5, 4, -0.35);

  const BALL_R = 4.35; // Rolling radius of the tucked Armadilladon rock-boulder
  const bodyRoot = new THREE.Group();
  const rollPivot = new THREE.Group();
  bodyRoot.add(rollPivot);
  scene.add(bodyRoot);

  // Inner dark stone-hide torso core (visible under belly when walking, sealed inside shell when tucked)
  const bellyCore = new THREE.Mesh(
    new THREE.SphereGeometry(2.65, 12, 10),
    flankSkirtMat
  );
  bellyCore.scale.set(1.08, 0.78, 1.35);
  bellyCore.castShadow = true;
  rollPivot.add(bellyCore);

  // 7 Articulated Carapace Spine Bands (from Front Shoulders idx=0 to Rear Haunches idx=6)
  // Each band carries layered overlapping terracotta rock scales + jagged dorsal rock crests + tan under-skirt!
  const BAND_COUNT = 7;
  const bands = [];
  for (let b = 0; b < BAND_COUNT; b++) {
    const bandGrp = new THREE.Group();
    const u = b / (BAND_COUNT - 1); // 0 front -> 1 rear
    const archFactor = Math.sin(u * Math.PI); // tallest in middle back
    const widthFactor = 0.72 + 0.45 * archFactor;
    const bandRadius = 2.55 * widthFactor + 0.55;

    // Under-carapace tan-ochre flank skirt plate
    const skirtGeo = new THREE.CylinderGeometry(bandRadius * 0.92, bandRadius * 1.02, 1.45, 9, 1, false, -Math.PI * 0.62, Math.PI * 1.24);
    skirtGeo.rotateZ(Math.PI / 2);
    const skirtMesh = new THREE.Mesh(skirtGeo, flankSkirtMat);
    skirtMesh.scale.set(1.12, 0.84, 1.0);
    skirtMesh.castShadow = true;
    bandGrp.add(skirtMesh);

    // Build curved rows of overlapping hexagonal rock scales over the dorsal arc (-78° to +78° laterally)
    const arcCount = b === 0 || b === BAND_COUNT - 1 ? 7 : 9;
    for (let ai = 0; ai < arcCount; ai++) {
      const frac = ai / (arcCount - 1) - 0.5; // -0.5 .. +0.5
      const phi = frac * Math.PI * 0.96; // lateral angle around spine
      const absFrac = Math.abs(frac);

      // Jagged tall pointed rock-scale spikes along the dorsal crest & upper shoulders!
      const isCrest = absFrac < 0.26 && b >= 1 && b <= 5;
      const isShoulder = absFrac >= 0.20 && absFrac < 0.38 && b >= 1 && b <= 4;
      const geo = isCrest ? tallSpikeScaleGeo : (isShoulder ? mediumRockPlateGeo : flatHexPlateGeo);
      const mat = (ai + b) % 2 === 0 ? rockScaleMat : deepRockScaleMat;

      const scaleMesh = new THREE.Mesh(geo, mat);
      const rSurf = bandRadius * 0.92;
      const sx = Math.sin(phi) * rSurf * 1.15;
      const sy = Math.cos(phi) * rSurf * 0.88 + 0.15;
      const sz = ((ai % 2) - 0.5) * 0.35;

      scaleMesh.position.set(sx, sy, sz);
      scaleMesh.rotation.set(
        isCrest ? -0.18 : 0.08,
        (rng() - 0.5) * 0.22,
        -phi * 0.95
      );
      const sMag = (0.85 + 0.38 * archFactor) * (isCrest ? 1.18 : 0.95);
      scaleMesh.scale.set(sMag, sMag * (isCrest ? 1.15 : 0.92), sMag * 1.05);
      scaleMesh.castShadow = true;
      scaleMesh.receiveShadow = true;
      bandGrp.add(scaleMesh);
    }

    rollPivot.add(bandGrp);
    bands.push({
      group: bandGrp,
      u,
      archFactor
    });
  }

  // Heavy Armored Head with Curved Horny Beak, Slate-Grey Scaly Face & Jagged Crown Plates (per reference!)
  const headGroup = new THREE.Group();
  const skull = new THREE.Mesh(new THREE.DodecahedronGeometry(1.42, 1), hideMat);
  skull.scale.set(1.08, 0.82, 1.35);
  skull.castShadow = true;
  headGroup.add(skull);

  // Curved armored beak tip
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.15, 5), clawMat);
  beak.rotation.x = Math.PI * 0.62;
  beak.position.set(0, -0.28, 1.78);
  headGroup.add(beak);

  // Terracotta rock-scale helmet shield over skull & forehead
  const headShield = new THREE.Mesh(createRockScaleGeo(1.42, 0.72, 0.62, 6, 9, -0.25), rockScaleMat);
  headShield.position.set(0, 0.62, 0.15);
  headShield.rotation.x = 0.32;
  headShield.scale.set(1.12, 0.95, 1.32);
  headShield.castShadow = true;
  headGroup.add(headShield);

  for (const sx of [-0.45, 0.45]) {
    const crownSpike = new THREE.Mesh(browSpikeGeo, deepRockScaleMat);
    crownSpike.position.set(sx, 1.15, -0.05);
    crownSpike.rotation.set(-0.22, 0, -sx * 0.35);
    crownSpike.castShadow = true;
    headGroup.add(crownSpike);

    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.16, 6, 6), eyeMat);
    eye.position.set(sx * 2.15, 0.08, 0.88);
    headGroup.add(eye);
  }
  rollPivot.add(headGroup);

  // Segmented Armored Tail with Terracotta Dorsal Rock Plates & Clubbed Rock Tip
  const TAIL_SEGS = 4;
  const tailSegs = [];
  for (let ti = 0; ti < TAIL_SEGS; ti++) {
    const tGrp = new THREE.Group();
    const frac = 1.0 - ti * 0.18;
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.62 * frac, 0.82 * frac, 1.55, 7), hideMat);
    core.rotation.x = Math.PI / 2;
    core.castShadow = true;
    tGrp.add(core);

    const dorsalPlate = new THREE.Mesh(
      ti === TAIL_SEGS - 1 ? mediumRockPlateGeo : flatHexPlateGeo,
      ti % 2 === 0 ? rockScaleMat : deepRockScaleMat
    );
    dorsalPlate.position.set(0, 0.56 * frac, 0);
    dorsalPlate.scale.setScalar(0.82 * frac);
    dorsalPlate.castShadow = true;
    tGrp.add(dorsalPlate);

    rollPivot.add(tGrp);
    tailSegs.push(tGrp);
  }

  // 4 Heavy Quadruped Digging Legs (Upper Thigh + Elbow/Knee + Columnar Forearm + 4 Long Digging Claws!)
  const LEG_COUNT = 4;
  const L1 = 2.05;
  const L2 = 2.15;
  const upperGeo = new THREE.CylinderGeometry(0.76, 0.62, 1.0, 7);
  const lowerGeo = new THREE.CylinderGeometry(0.64, 0.52, 1.0, 7);
  const kneeGeo = new THREE.DodecahedronGeometry(0.68, 0);
  const upperLegs = new THREE.InstancedMesh(upperGeo, hideMat, LEG_COUNT);
  const kneeJoints = new THREE.InstancedMesh(kneeGeo, rockScaleMat, LEG_COUNT);
  const lowerLegs = new THREE.InstancedMesh(lowerGeo, hideMat, LEG_COUNT);
  upperLegs.castShadow = lowerLegs.castShadow = kneeJoints.castShadow = true;
  upperLegs.frustumCulled = lowerLegs.frustumCulled = kneeJoints.frustumCulled = false;
  scene.add(upperLegs, kneeJoints, lowerLegs);

  // 4 Broad Foot Pads + 4 Long Sharp Digging Claws each (from reference callout!)
  const footPads = [];
  const clawGeo = new THREE.ConeGeometry(0.18, 1.15, 5);
  clawGeo.rotateX(Math.PI * 0.44);
  for (let i = 0; i < LEG_COUNT; i++) {
    const fGrp = new THREE.Group();
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.74, 0.42, 7), hideMat);
    pad.position.y = 0.21;
    pad.castShadow = true;
    fGrp.add(pad);

    // 4 long digging claws fanned across the front of the foot
    for (let c = 0; c < 4; c++) {
      const angle = (c - 1.5) * 0.26;
      const claw = new THREE.Mesh(clawGeo, clawMat);
      claw.position.set(Math.sin(angle) * 0.46, 0.24, Math.cos(angle) * 0.72);
      claw.rotation.y = angle;
      claw.scale.setScalar(c === 1 || c === 2 ? 1.12 : 0.92);
      claw.castShadow = true;
      fGrp.add(claw);
    }
    scene.add(fGrp);
    footPads.push(fGrp);
  }

  const legs = [
    { row: 0, side: -1, zOff: 2.35, xOff: -2.05, phaseBias: 0 }, // Front Left
    { row: 0, side: 1, zOff: 2.35, xOff: 2.05, phaseBias: 1 },   // Front Right
    { row: 1, side: -1, zOff: -2.45, xOff: -2.15, phaseBias: 1 },// Rear Left
    { row: 1, side: 1, zOff: -2.45, xOff: 2.15, phaseBias: 0 }   // Rear Right
  ].map(cfg => ({
    ...cfg,
    footPos: new THREE.Vector3(-24 + cfg.xOff * 1.25, 0, 24 + cfg.zOff),
    startPos: new THREE.Vector3(),
    targetPos: new THREE.Vector3(),
    stepping: false,
    stepT: 0
  }));

  // Dust plume particles kicked up during rolling & landing
  const DUST_COUNT = 80;
  const dustParts = [];
  const dustGeo = new THREE.DodecahedronGeometry(1.1, 0);
  const dustMat = new THREE.MeshBasicMaterial({ color: 0xe8c7a3, transparent: true, opacity: 0.48 });
  const dustInst = new THREE.InstancedMesh(dustGeo, dustMat, DUST_COUNT);
  scene.add(dustInst);
  for (let i = 0; i < DUST_COUNT; i++) {
    dustParts.push({ pos: new THREE.Vector3(0, -50, 0), vel: new THREE.Vector3(), life: 0 });
  }
  let dustCursor = 0;

  function spawnDust(x, y, z, vx, vy, vz) {
    const d = dustParts[dustCursor];
    dustCursor = (dustCursor + 1) % DUST_COUNT;
    d.pos.set(x, y, z);
    d.vel.set(vx, vy, vz);
    d.life = 0.8 + rng() * 0.5;
  }

  // 6 Salt-Flat Rally Trucks racing the basin perimeter + Seismic Slam Shockwave Ring
  const convoy = createCarConvoy(scene, {
    carCount: 6,
    trackRadiusX: 62,
    trackRadiusZ: 58,
    wobbleAmp: 8,
    wobbleFreq: 3,
    heightFn: baseFlatY,
    baseSpeed: 31,
    accentColor: 0xf4a042
  });

  const slamRingMat = new THREE.MeshBasicMaterial({ color: 0xffaa44, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
  const slamRing = new THREE.Mesh(new THREE.RingGeometry(2.5, 4.2, 32), slamRingMat);
  slamRing.rotation.x = -Math.PI / 2;
  slamRing.visible = false;
  scene.add(slamRing);
  let slamLife = 0;

  function triggerSeismicSlam(x, y, z) {
    slamRing.position.set(x, y + 0.4, z);
    slamRing.scale.setScalar(1.0);
    slamRing.visible = true;
    slamLife = 0.85;
    for (const c of convoy.cars) {
      if (c.phase === "racing" && c.pos.distanceTo(slamRing.position) < 34) {
        convoy.applySlow(c, 0.22, 2.4, 24, null, "SEISMIC SLAM");
      }
    }
  }

  let simTime = 0;
  const pos = new THREE.Vector3(-24, 3.0, 24);
  let velY = 0;
  let yaw = 0.5;
  let curlFactor = 0.0;
  let rollAngle = 0.0;
  let state = "stalk"; // "stalk" | "curl_charge" | "uncurl"
  let stateTimer = 3.0;
  let smashes = 0;
  let forceBall = false;

  const dummy = new THREE.Object3D();
  const _fwd = new THREE.Vector3();
  const _right = new THREE.Vector3();
  const _up = new THREE.Vector3(0, 1, 0);
  const _hip = new THREE.Vector3();
  const _ideal = new THREE.Vector3();
  const _pole = new THREE.Vector3();
  const _joint = new THREE.Vector3();
  const _end = new THREE.Vector3();
  const _tuckFoot = new THREE.Vector3();

  function update(dt, params, targetOverride, driveInput = null) {
    const speedMult = params.speed ?? 1.0;
    const curlRate = params.curlRate ?? 1.0;
    const chargeMult = params.chargeMult ?? 1.0;
    simTime += dt;

    convoy.update(dt, driveInput);

    stateTimer -= dt;
    if (!forceBall && stateTimer <= 0) {
      if (state === "stalk") {
        state = "curl_charge";
        stateTimer = 6.2;
      } else if (state === "curl_charge") {
        state = "uncurl";
        // Wrap rollAngle to [-PI, +PI] so uncurling finishes rotating cleanly upright!
        rollAngle = ((rollAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        if (rollAngle > Math.PI) rollAngle -= Math.PI * 2;
        stateTimer = 1.6;
      } else {
        state = "stalk";
        stateTimer = 3.2;
      }
    }
    if (forceBall) {
      state = "curl_charge";
    }

    const targetCurl = state === "curl_charge" ? 1.0 : 0.0;
    curlFactor += (targetCurl - curlFactor) * Math.min(1, dt * 3.8 * curlRate);

    // Steering target: intercept closest rally car with siege boulder or seismic slam
    const quarry = convoy.pickClosestCar(pos);
    let aimX = Math.cos(simTime * 0.45) * 48;
    let aimZ = Math.sin(simTime * 0.45) * 48;
    if (targetOverride) {
      aimX = targetOverride.x;
      aimZ = targetOverride.z;
    } else if (quarry) {
      const lead = state === "curl_charge" ? Math.min(0.85, pos.distanceTo(quarry.pos) / 42) : 0.35;
      aimX = quarry.pos.x + quarry.vel.x * lead;
      aimZ = quarry.pos.z + quarry.vel.z * lead;
    }

    const desiredYaw = Math.atan2(aimX - pos.x, aimZ - pos.z);
    let dyaw = desiredYaw - yaw;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;
    const turnRate = THREE.MathUtils.lerp(1.4, 2.2, curlFactor);
    yaw += THREE.MathUtils.clamp(dyaw, -turnRate * dt, turnRate * dt);

    _fwd.set(Math.sin(yaw), 0, Math.cos(yaw)).normalize();
    _right.set(_fwd.z, 0, -_fwd.x);

    const moveSpeed = THREE.MathUtils.lerp(13.5, 44.0 * chargeMult, curlFactor) * speedMult;
    const prevPosX = pos.x, prevPosZ = pos.z;
    const prevGround = heightAt(pos.x, pos.z);
    pos.x += _fwd.x * moveSpeed * dt;
    pos.z += _fwd.z * moveSpeed * dt;

    const rArena = Math.hypot(pos.x, pos.z);
    if (rArena > 76) {
      const nx = pos.x / rArena, nz = pos.z / rArena;
      pos.x = nx * 76;
      pos.z = nz * 76;
      yaw = Math.atan2(-nx, -nz) + (rng() - 0.5) * 0.6;
      _fwd.set(Math.sin(yaw), 0, Math.cos(yaw)).normalize();
      _right.set(_fwd.z, 0, -_fwd.x);
    }

    let gY = heightAt(pos.x, pos.z);
    const rideHeight = THREE.MathUtils.lerp(2.75, BALL_R, curlFactor);
    if (gY - (pos.y - rideHeight) > 0.95) {
      pos.x = prevPosX;
      pos.z = prevPosZ;
      gY = prevGround;
      yaw += Math.PI * 0.45;
      _fwd.set(Math.sin(yaw), 0, Math.cos(yaw)).normalize();
      _right.set(_fwd.z, 0, -_fwd.x);
    }
    const slopeVelY = (gY - prevGround) / Math.max(1e-4, dt);

    velY -= 26.0 * dt;
    pos.y += velY * dt;
    if (pos.y <= gY + rideHeight) {
      if (velY < -7.5) {
        triggerSeismicSlam(pos.x, gY, pos.z);
        for (let k = 0; k < 10; k++) {
          spawnDust(pos.x + (rng() - 0.5) * 4, gY + 0.5, pos.z + (rng() - 0.5) * 4, (rng() - 0.5) * 14, 3 + rng() * 6, (rng() - 0.5) * 14);
        }
      }
      pos.y = gY + rideHeight;
      velY = Math.max(0, slopeVelY * 0.85);
    }

    // Direct Rock-Boulder Ram & Shockwave Slow against Rally Cars
    for (const c of convoy.cars) {
      if (c.phase !== "racing") continue;
      const d = pos.distanceTo(c.pos);
      if (curlFactor > 0.55 && d < 7.2) {
        convoy.wreckCar(c, _fwd.clone().multiplyScalar(28));
        triggerSeismicSlam(pos.x, gY, pos.z);
      } else if (d < 13.5) {
        convoy.applySlow(c, curlFactor > 0.5 ? 0.20 : 0.35, 2.0, (curlFactor > 0.5 ? 45 : 22) * dt, null, curlFactor > 0.5 ? "SIEGE RAM" : "SHOCKWAVE");
      }
    }
    if (slamLife > 0) {
      slamLife -= dt;
      const p = 1 - slamLife / 0.85;
      slamRing.scale.setScalar(1.0 + p * 9.5);
      slamRingMat.opacity = Math.max(0, (1 - p) * 0.85);
      if (slamLife <= 0) slamRing.visible = false;
    }

    // True physical rolling: +X local rotation advances top toward +Z forward (dTheta = ds / BALL_R)
    const distMoved = Math.hypot(pos.x - prevPosX, pos.z - prevPosZ);
    if (curlFactor > 0.45) {
      const groundSpin = pos.y <= gY + rideHeight + 0.55 ? (distMoved / BALL_R) : (moveSpeed * dt * 0.55) / BALL_R;
      rollAngle += groundSpin * THREE.MathUtils.smoothstep(curlFactor, 0.45, 0.85);
      if (pos.y <= gY + rideHeight + 0.4 && rng() < 0.78) {
        spawnDust(pos.x - _fwd.x * 2.5, gY + 0.4, pos.z - _fwd.z * 2.5, -_fwd.x * 6 + (rng() - 0.5) * 4, 2 + rng() * 3, -_fwd.z * 6 + (rng() - 0.5) * 4);
      }
    } else {
      // Smooth shortest-angle settle back to 0 (upright!) without unwinding 10+ turns backward
      rollAngle = ((rollAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      if (rollAngle > Math.PI) rollAngle -= Math.PI * 2;
      rollAngle *= Math.max(0, 1 - dt * 7.5);
    }

    // Smash sandstone pillars when rolling as a rock boulder!
    for (const pl of pillars) {
      if (!pl.smashed) {
        if (curlFactor > 0.55 && pos.distanceTo(pl.mesh.position) < 6.4) {
          pl.smashed = true;
          pl.respawn = 7.5;
          pl.vel.copy(_fwd).multiplyScalar(22).add(new THREE.Vector3((rng() - 0.5) * 8, 12, (rng() - 0.5) * 8));
          pl.angVel.set((rng() - 0.5) * 5, (rng() - 0.5) * 5, (rng() - 0.5) * 5);
          smashes++;
          for (let k = 0; k < 8; k++) {
            spawnDust(pl.home.x, pl.home.y, pl.home.z, (rng() - 0.5) * 16, 4 + rng() * 9, (rng() - 0.5) * 16);
          }
        }
      } else {
        pl.vel.y -= 24 * dt;
        pl.mesh.position.addScaledVector(pl.vel, dt);
        pl.mesh.rotation.x += pl.angVel.x * dt;
        pl.mesh.rotation.z += pl.angVel.z * dt;
        if (pl.mesh.position.y < baseFlatY(pl.mesh.position.x, pl.mesh.position.z) + 1.2) {
          pl.mesh.position.y = baseFlatY(pl.mesh.position.x, pl.mesh.position.z) + 1.2;
          pl.vel.multiplyScalar(0.5);
        }
        pl.respawn -= dt;
        if (pl.respawn <= 0) {
          pl.smashed = false;
          pl.mesh.position.copy(pl.home);
          pl.mesh.rotation.set(0, 0, 0);
        }
      }
    }

    // Pose Root & Articulated Spine/Shell Rig (morphs seamlessly from hunched Armadilladon to closed Rock-Boulder!)
    bodyRoot.position.copy(pos);
    bodyRoot.rotation.set(0, yaw, 0);
    rollPivot.rotation.set(rollAngle * curlFactor, 0, 0);

    const gaitBob = (1 - curlFactor) * Math.sin(simTime * 8.4) * 0.14;
    bellyCore.position.set(0, THREE.MathUtils.lerp(0.1 + gaitBob, 0.0, curlFactor), 0);
    bellyCore.scale.set(
      THREE.MathUtils.lerp(1.08, 0.92, curlFactor),
      THREE.MathUtils.lerp(0.76, 0.92, curlFactor),
      THREE.MathUtils.lerp(1.42, 0.92, curlFactor)
    );

    // Articulated Carapace Bands: straight/arched back (curl=0) -> full wrapped sphere rim (curl=1)
    const BALL_SHELL_R = 1.95;
    for (let bi = 0; bi < bands.length; bi++) {
      const b = bands[bi];
      const u = b.u; // 0 front -> 1 rear

      // Walk pose: hunched dome arching forward & down toward the shoulders and rump
      const walkZ = (0.5 - u) * 7.2;
      const walkY = 0.35 + Math.sin(u * Math.PI) * 1.15 + gaitBob;
      const walkPitch = (u - 0.5) * 0.72;

      // Curled ball pose: bands wrap evenly around ~250 degrees over top/front/back of the sphere
      const ballTheta = (u - 0.5) * Math.PI * 1.38; // -124° front-under to +124° rear-under
      const ballZ = -Math.sin(ballTheta) * BALL_SHELL_R;
      const ballY = Math.cos(ballTheta) * BALL_SHELL_R;

      b.group.position.set(
        0,
        THREE.MathUtils.lerp(walkY, ballY, curlFactor),
        THREE.MathUtils.lerp(walkZ, ballZ, curlFactor)
      );
      b.group.rotation.set(THREE.MathUtils.lerp(walkPitch, ballTheta, curlFactor), 0, 0);
      const bScale = THREE.MathUtils.lerp(1.0, 0.96, curlFactor);
      b.group.scale.set(bScale, bScale, THREE.MathUtils.lerp(1.0, 1.08, curlFactor));
    }

    // Head tucks tightly underneath the front shell edge to seal the boulder
    const headWalkY = 0.05 + gaitBob * 0.6;
    const headWalkZ = 4.55;
    const headBallTheta = -Math.PI * 0.76;
    const headBallY = Math.cos(headBallTheta) * 2.15;
    const headBallZ = -Math.sin(headBallTheta) * 2.15;
    headGroup.position.set(
      0,
      THREE.MathUtils.lerp(headWalkY, headBallY, curlFactor),
      THREE.MathUtils.lerp(headWalkZ, headBallZ, curlFactor)
    );
    headGroup.rotation.set(
      THREE.MathUtils.lerp(0.18 + Math.sin(simTime * 4.2) * 0.05, headBallTheta, curlFactor),
      THREE.MathUtils.lerp(Math.sin(simTime * 2.1) * 0.06, 0, curlFactor),
      0
    );
    headGroup.scale.setScalar(THREE.MathUtils.lerp(1.0, 0.88, curlFactor));

    // Segmented Tail extends behind when walking, wraps underneath around belly to meet head when curled
    for (let ti = 0; ti < TAIL_SEGS; ti++) {
      const tGrp = tailSegs[ti];
      const sway = (1 - curlFactor) * Math.sin(simTime * 4.5 - ti * 0.6) * (0.18 + ti * 0.10);
      const tWalkX = sway;
      const tWalkY = -0.15 - ti * 0.24 + gaitBob * 0.5;
      const tWalkZ = -4.3 - ti * 1.25;
      const tWalkPitch = -0.22 - ti * 0.06;

      const tBallTheta = Math.PI * (0.72 + ti * 0.14);
      const tBallY = Math.cos(tBallTheta) * 2.25;
      const tBallZ = -Math.sin(tBallTheta) * 2.25;

      tGrp.position.set(
        THREE.MathUtils.lerp(tWalkX, 0, curlFactor),
        THREE.MathUtils.lerp(tWalkY, tBallY, curlFactor),
        THREE.MathUtils.lerp(tWalkZ, tBallZ, curlFactor)
      );
      tGrp.rotation.set(THREE.MathUtils.lerp(tWalkPitch, tBallTheta, curlFactor), 0, 0);
      tGrp.scale.setScalar(THREE.MathUtils.lerp(1.0, 0.86, curlFactor));
    }

    // 4 Heavy Quadruped Clawed Legs (ground-planted trot gait when walking -> cleanly tucked inside shell when curled)
    for (let li = 0; li < legs.length; li++) {
      const leg = legs[li];
      const partner = legs[li ^ 1];
      _hip
        .copy(pos)
        .addScaledVector(_fwd, leg.zOff * (1 - curlFactor * 0.7))
        .addScaledVector(_right, leg.xOff * (1 - curlFactor * 0.52));
      _hip.y -= 0.45;

      if (curlFactor > 0.35) {
        // Tuck legs securely inside the lower belly cavity of the rolling boulder
        _tuckFoot
          .copy(pos)
          .addScaledVector(_right, leg.side * 1.15 * (1 - curlFactor * 0.6))
          .addScaledVector(_fwd, leg.zOff * 0.22 * (1 - curlFactor))
          .add(new THREE.Vector3(0, -1.15, 0));
        leg.footPos.lerp(_tuckFoot, Math.min(1, dt * 10));
        leg.stepping = false;
      } else {
        _ideal
          .copy(pos)
          .addScaledVector(_fwd, leg.zOff + 1.2)
          .addScaledVector(_right, leg.xOff * 1.28);
        _ideal.y = heightAt(_ideal.x, _ideal.z);

        if (!leg.stepping) {
          const d = Math.hypot(leg.footPos.x - _ideal.x, leg.footPos.z - _ideal.z);
          const gate = ((Math.floor(simTime * 4.4) + leg.phaseBias) % 2) === 0;
          if (d > 2.2 && (!partner.stepping || d > 3.5) && gate) {
            leg.stepping = true;
            leg.stepT = 0;
            leg.startPos.copy(leg.footPos);
            leg.targetPos.copy(_ideal);
          }
        }
        if (leg.stepping) {
          leg.stepT += dt * 5.6 * speedMult;
          if (leg.stepT >= 1) {
            leg.stepping = false;
            leg.footPos.copy(leg.targetPos);
          } else {
            leg.footPos.lerpVectors(leg.startPos, leg.targetPos, leg.stepT);
            leg.footPos.y += Math.sin(leg.stepT * Math.PI) * 1.35;
          }
        }
      }

      // Elbows point slightly outward/backward; knees point slightly outward/forward (true quadruped anatomy!)
      _pole
        .copy(_right)
        .multiplyScalar(leg.side * 0.72)
        .addScaledVector(_fwd, leg.row === 0 ? -0.45 : 0.45)
        .addScaledVector(_up, 0.65)
        .normalize();

      const legScale = 1.0 - curlFactor * 0.62;
      solve2BoneIK(_hip, leg.footPos, L1 * legScale, L2 * legScale, _pole, _joint, _end);
      setBoneInstanceMatrix(upperLegs, li, _hip, _joint, 0.72 * legScale);
      setBoneInstanceMatrix(lowerLegs, li, _joint, _end, 0.56 * legScale);

      dummy.position.copy(_joint);
      dummy.rotation.set(0, yaw, 0);
      dummy.scale.setScalar(legScale);
      dummy.updateMatrix();
      kneeJoints.setMatrixAt(li, dummy.matrix);

      // Keep heavy 4-clawed feet planted flat on ground when walking, tucked & hidden inside shell when rolled
      footPads[li].position.copy(_end);
      footPads[li].rotation.set(0, yaw, 0);
      footPads[li].scale.setScalar(Math.max(0.05, 1.0 - curlFactor * 0.92));
      footPads[li].visible = curlFactor < 0.78;
    }
    upperLegs.instanceMatrix.needsUpdate = true;
    kneeJoints.instanceMatrix.needsUpdate = true;
    lowerLegs.instanceMatrix.needsUpdate = true;

    // Update dust plumes
    for (let i = 0; i < DUST_COUNT; i++) {
      const d = dustParts[i];
      if (d.life > 0) {
        d.life -= dt;
        d.pos.addScaledVector(d.vel, dt);
        d.vel.multiplyScalar(0.95);
        dummy.position.copy(d.pos);
        dummy.scale.setScalar((1.1 - d.life * 0.5) * 1.6);
      } else {
        dummy.position.set(0, -100, 0);
        dummy.scale.setScalar(0.01);
      }
      dummy.updateMatrix();
      dustInst.setMatrixAt(i, dummy.matrix);
    }
    dustInst.instanceMatrix.needsUpdate = true;
    sky.material.uniforms.uTime.value = simTime;

    const airborne = pos.y - gY - rideHeight > 1.2;
    const stats = convoy.getStats();
    return {
      status: airborne ? "Ramp Seismic Slam Incoming!" : curlFactor > 0.6 ? "Armadilladon Boulder Roll!" : "Stalking Salt-Flat Convoy",
      metrics: [
        ["Ball Curl", `${Math.round(curlFactor * 100)}%`],
        ["Slowed Cars", `${stats.slowedNow} (${stats.totalSlowHits} hits)`],
        ["Cars Wrecked", `${stats.totalWrecks}`],
        ["Pillars Smashed", `${smashes}`]
      ],
      carSummaries: convoy.getCarSummaries(),
      focus: pos.clone(),
      leadCar: convoy.cars[0],
      anchor: pos.clone().add(new THREE.Vector3(-_fwd.z * 32, 16, _fwd.x * 32)),
      debugArmadillo: {
        legCount: LEG_COUNT,
        bandCount: BAND_COUNT,
        curlFactor,
        rollAngle,
        state,
        posY: pos.y,
        groundY: gY
      }
    };
  }

  return {
    meta: {
      id: "armadillo",
      name: "3 · Siege Roll-Armadillo",
      subtitle: "Armadilladon · Terracotta Rock-Scaled Carapace, 4 Clawed Legs & True Rolling Boulder",
      environmentName: "Red-Rock Mesa & Salt-Flat Ramp Arena",
      howItWorks: "Walks on 4 heavy clawed digging legs with layered terracotta rock scales and jagged dorsal crests, tucks head/tail/limbs inside to curl into a true rolling boulder, and triggers seismic slams on landing.",
      actionLabel: "Toggle Ball Siege Mode",
      controls: [
        { key: "speed", label: "Simulation Speed", min: 0.3, max: 2.0, step: 0.05, default: 1.0, unit: "x" },
        { key: "curlRate", label: "Curl Morph Speed", min: 0.4, max: 2.5, step: 0.1, default: 1.0, unit: "x" },
        { key: "chargeMult", label: "Ball Charge Speed", min: 0.6, max: 1.8, step: 0.05, default: 1.0, unit: "x" }
      ],
      defaultCamera: { offset: new THREE.Vector3(34, 17, 34), lookOffset: new THREE.Vector3(0, 2, 0) }
    },
    scene,
    heightAt,
    update,
    onTriggerAction: () => {
      forceBall = !forceBall;
      if (forceBall) { state = "curl_charge"; stateTimer = 6.0; }
      else {
        state = "uncurl";
        rollAngle = ((rollAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        if (rollAngle > Math.PI) rollAngle -= Math.PI * 2;
        stateTimer = 1.6;
      }
    },
    getSamplePoints: () => [pos],
    dispose: () => {
      terrain.geometry.dispose();
      terrain.material.dispose();
    }
  };
}
