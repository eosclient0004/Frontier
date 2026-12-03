import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/*==========================================================================================================================================
  100% PROCEDURAL DRY SEABED CANYON & ANCIENT SKELETON GRAVEYARD
  - Completely waterless sun-baked cracked ocean floor standing beneath the giant suspension bridge
  - Cracked salt-flat / dry silt procedural PBR textures (albedo + bump + roughness)
  - 5 Colossal procedural whale / sea-leviathan skeletons (curved spines, sweeping ribcages, sculpted skulls, jaws & teeth)
  - 260+ scattered sun-bleached bones (femurs, ribs, skulls, vertebrae), rocky dry reef outcrops & 2 stranded shipwreck ribcages
  - Wind-driven blowing seabed dust particles synced live to the BridgeWindSway wind velocity!
==========================================================================================================================================*/

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function normalizeGeo(raw) {
  const g = raw.index ? raw.toNonIndexed() : raw.clone();
  if (!g.getAttribute("normal")) g.computeVertexNormals();
  if (!g.getAttribute("uv")) {
    const count = g.getAttribute("position").count;
    g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  for (const attr of Object.keys(g.attributes)) {
    if (attr !== "position" && attr !== "normal" && attr !== "uv") g.deleteAttribute(attr);
  }
  return g;
}

function safeMerge(list) {
  const clean = list.filter(Boolean).map(normalizeGeo);
  if (!clean.length) return new THREE.BufferGeometry();
  const merged = mergeGeometries(clean, false);
  for (const g of clean) g.dispose();
  return merged;
}

// ── Procedural Cracked Dry Seabed & Bleached Salt-Flat Texture Set ──
function createDrySeabedTextures() {
  const size = 512;
  const albedoC = document.createElement("canvas");
  albedoC.width = size;
  albedoC.height = size;
  const ctx = albedoC.getContext("2d");

  const bumpC = document.createElement("canvas");
  bumpC.width = size;
  bumpC.height = size;
  const bCtx = bumpC.getContext("2d");

  // Warm sun-baked dusty ochre/chalk silt base
  ctx.fillStyle = "#b59d7a";
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#c8c8c8";
  bCtx.fillRect(0, 0, size, size);

  const rng = mulberry32(8421);

  // Chalky salt-crust patches & mineral sediment variations
  for (let i = 0; i < 140; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 16 + rng() * 68;
    const light = rng() > 0.45;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, light ? "rgba(222, 208, 182, 0.24)" : "rgba(128, 102, 72, 0.22)");
    g.addColorStop(1, "rgba(181, 157, 122, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine sand ripple striations & pebble grain
  for (let i = 0; i < 2400; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const w = 1 + rng() * 3.5;
    ctx.fillStyle = rng() > 0.5 ? "rgba(235, 224, 198, 0.22)" : "rgba(92, 73, 52, 0.26)";
    ctx.fillRect(x, y, w, w * 0.7);
    bCtx.fillStyle = rng() > 0.5 ? "rgba(245, 245, 245, 0.25)" : "rgba(100, 100, 100, 0.28)";
    bCtx.fillRect(x, y, w, w * 0.7);
  }

  // Desiccation polygonal mud-crack network (wraps seamlessly!)
  const pts = [];
  for (let i = 0; i < 42; i++) {
    pts.push({ x: rng() * size, y: rng() * size });
  }
  ctx.strokeStyle = "rgba(68, 52, 36, 0.62)";
  ctx.lineWidth = 1.6;
  bCtx.strokeStyle = "rgba(25, 25, 25, 0.85)";
  bCtx.lineWidth = 2.4;

  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    for (let j = i + 1; j < pts.length; j++) {
      const b = pts[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.hypot(dx, dy);
      if (d < 118) {
        const mx = (a.x + b.x) * 0.5 + (rng() - 0.5) * 14;
        const my = (a.y + b.y) * 0.5 + (rng() - 0.5) * 14;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(mx, my, b.x, b.y);
        ctx.stroke();

        bCtx.beginPath();
        bCtx.moveTo(a.x, a.y);
        bCtx.quadraticCurveTo(mx, my, b.x, b.y);
        bCtx.stroke();
      }
    }
  }

  const map = new THREE.CanvasTexture(albedoC);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(42, 42);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpC);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(42, 42);

  return { map, bumpMap };
}

// ── Procedural Sun-Bleached Weathered Bone Texture ──
function createBoneTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#e3dac8";
  ctx.fillRect(0, 0, 256, 256);
  const rng = mulberry32(9911);
  for (let i = 0; i < 650; i++) {
    const x = rng() * 256;
    const y = rng() * 256;
    ctx.fillStyle = rng() > 0.5 ? "rgba(255,250,240,0.28)" : "rgba(125,108,84,0.22)";
    ctx.fillRect(x, y, 1 + rng() * 14, 1 + rng() * 2.5);
  }
  // Fine bone fracture hairline streaks
  ctx.strokeStyle = "rgba(86, 72, 54, 0.35)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 24; i++) {
    const x = rng() * 256;
    const y = rng() * 256;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rng() - 0.5) * 44, y + (rng() - 0.5) * 18);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createDustTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, "rgba(218, 194, 158, 0.72)");
  g.addColorStop(0.5, "rgba(196, 168, 130, 0.32)");
  g.addColorStop(1, "rgba(180, 150, 110, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Deterministic dry seabed elevation function so skeletons, piers & boulders rest flush on the terrain!
export function evalDrySeabedY(x, z) {
  // Subtle dry canyon trough under the center of the bridge, gently rising into eroded dunes & coastal banks
  const channelDip = -3.8 * Math.exp(-(x * x) / (240 * 240));
  const dunes =
    Math.sin(x * 0.011 + z * 0.008) * 1.9 +
    Math.cos(x * 0.023 - z * 0.019) * 1.05 +
    Math.sin(x * 0.048 + z * 0.052) * 0.42;
  const ridge = Math.pow(Math.min(1, Math.abs(x) / 920), 1.8) * 28.0;
  // Keep concrete bridge caisson aprons cleanly exposed around y = 0..-2
  return Math.max(-6.5, channelDip + dunes + ridge - 0.8);
}

// ── Build One Colossal Ancient Whale / Sea-Leviathan Skeleton (Spine + Sweeping Ribcage + Sculpted Skull + Jaws + Teeth!) ──
function buildLeviathanSkeleton({
  length = 68,
  scale = 1.0,
  curveBend = 0.28,
  seed = 1,
}) {
  const rng = mulberry32(seed);
  const parts = [];

  // 1. Winding S-curved vertebral column along local +Z (head at +length/2, tail at -length/2)
  const numVerts = Math.round(24 + rng() * 8);
  const spinePts = [];
  for (let i = 0; i <= numVerts; i++) {
    const t = i / numVerts; // 0 = tail, 1 = neck/skull base
    const z = (t - 0.5) * length;
    const x = Math.sin(t * Math.PI * 1.65 + seed) * length * 0.12 * curveBend;
    const y = Math.sin(t * Math.PI) * 2.1 * scale + 0.55 * scale;
    spinePts.push(new THREE.Vector3(x, y, z));
  }
  const spineCurve = new THREE.CatmullRomCurve3(spinePts);

  // Segmented sculpted vertebrae + tall dorsal neural spines
  for (let i = 0; i < numVerts; i++) {
    const t = i / numVerts;
    const p = spineCurve.getPoint(t);
    const tan = spineCurve.getTangent(t).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan);

    // Taper smoothly from massive thoracic vertebrae down to slender tail tip
    const sizeProfile = Math.sin(Math.pow(t, 0.72) * Math.PI * 0.88 + 0.14);
    const rad = (0.42 + sizeProfile * 1.15) * scale;
    const segLen = (length / numVerts) * 0.68;

    // Vertebral centrum drum
    const drum = new THREE.CylinderGeometry(rad * 0.88, rad, segLen, 9);
    drum.rotateX(Math.PI / 2);
    const m = new THREE.Matrix4().compose(p, q, new THREE.Vector3(1, 1, 1));
    drum.applyMatrix4(m);
    parts.push(drum);

    // Tall dorsal neural spine fin projecting upward from each vertebra
    const finH = (0.7 + sizeProfile * 2.35) * scale;
    const fin = new THREE.BoxGeometry(rad * 0.34, finH, segLen * 0.52);
    fin.translate(0, rad * 0.55 + finH * 0.45, 0);
    fin.applyMatrix4(m);
    parts.push(fin);

    // Lateral transverse bone wings
    const wing = new THREE.BoxGeometry(rad * 2.4, rad * 0.28, segLen * 0.4);
    wing.applyMatrix4(m);
    parts.push(wing);
  }

  // 2. Massive Arched Ribcage (16–22 pairs of sweeping ivory ribs curving out & upward around the torso!)
  const ribPairs = Math.round(11 + rng() * 5);
  for (let r = 0; r < ribPairs; r++) {
    const frac = r / Math.max(1, ribPairs - 1);
    const t = 0.36 + frac * 0.48; // thoracic section behind the skull
    const p = spineCurve.getPoint(t);
    const tan = spineCurve.getTangent(t).normalize();
    const right = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), tan).normalize();
    const up = new THREE.Vector3(0, 1, 0);

    const archProfile = Math.sin(frac * Math.PI * 0.88 + 0.16);
    const ribSpan = (3.4 + archProfile * 7.6) * scale;
    const ribHeight = (3.6 + archProfile * 6.8) * scale;
    const ribThick = (0.24 + archProfile * 0.3) * scale;

    for (const side of [-1, 1]) {
      // Randomly snap a couple ribs for dramatic ancient authenticity
      const broken = rng() < 0.16;
      const tipFrac = broken ? 0.55 + rng() * 0.25 : 1.0;

      const rPts = [];
      const steps = 6;
      for (let s = 0; s <= steps; s++) {
        const u = (s / steps) * tipFrac;
        const angle = u * Math.PI * 0.92;
        const outDist = Math.sin(angle) * ribSpan + (u > 0.65 ? (u - 0.65) * 1.4 * scale : 0);
        const h = (1.0 - Math.cos(angle)) * ribHeight * 0.58 - (u > 0.7 ? (u - 0.7) * 2.2 * scale : 0);
        const backSweep = -Math.sin(u * Math.PI * 0.8) * 1.9 * scale;
        const pt = p
          .clone()
          .addScaledVector(right, side * outDist)
          .addScaledVector(up, h - 0.4 * scale)
          .addScaledVector(tan, backSweep);
        rPts.push(pt);
      }
      const ribCurve = new THREE.CatmullRomCurve3(rPts);
      const ribGeo = new THREE.TubeGeometry(ribCurve, 10, ribThick * (broken ? 0.9 : 1.0), 6, false);
      parts.push(ribGeo);
    }
  }

  // 3. Colossal Sculpted Leviathan Skull + Elongated Snout + Open Mandible Jaws + Fangs!
  const headPos = spineCurve.getPoint(1.0);
  const headTan = spineCurve.getTangent(1.0).normalize();
  const headQ = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), headTan);
  const headMat = new THREE.Matrix4().compose(headPos, headQ, new THREE.Vector3(scale, scale, scale));

  // Cranium dome
  const cranium = new THREE.SphereGeometry(3.4, 12, 9);
  cranium.scale(1.15, 0.82, 1.38);
  cranium.translate(0, 1.9, 2.8);
  cranium.applyMatrix4(headMat);
  parts.push(cranium);

  // Heavy orbital brow arches framing hollow eye sockets
  for (const s of [-1, 1]) {
    const brow = new THREE.TorusGeometry(1.18, 0.34, 6, 12, Math.PI * 1.35);
    brow.rotateY(s * Math.PI * 0.48);
    brow.translate(s * 3.1, 2.35, 4.6);
    brow.applyMatrix4(headMat);
    parts.push(brow);

    // Cheekbone / zygomatic arch
    const cheek = new THREE.BoxGeometry(0.65, 0.72, 4.2);
    cheek.translate(s * 3.2, 1.25, 4.2);
    cheek.applyMatrix4(headMat);
    parts.push(cheek);
  }

  // Elongated upper rostrum / snout tapering forward
  const snout = new THREE.ConeGeometry(2.8, 12.8, 8);
  snout.scale(1.1, 1.0, 0.46);
  snout.rotateX(Math.PI / 2);
  snout.translate(0, 1.85, 11.4);
  snout.applyMatrix4(headMat);
  parts.push(snout);

  // Twin curved lower jawbones (mandibles) splayed slightly open on the dry seabed!
  for (const s of [-1, 1]) {
    const jawPts = [
      new THREE.Vector3(s * 3.1, 0.45, 1.8),
      new THREE.Vector3(s * 3.5, 0.15, 7.2),
      new THREE.Vector3(s * 2.1, 0.25, 13.0),
      new THREE.Vector3(s * 0.45, 0.45, 17.2),
    ];
    const jawCurve = new THREE.CatmullRomCurve3(jawPts);
    const jawGeo = new THREE.TubeGeometry(jawCurve, 10, 0.58, 7, false);
    jawGeo.applyMatrix4(headMat);
    parts.push(jawGeo);

    // Conical bone teeth / fangs lining upper & lower jaws
    for (let ti = 0; ti < 7; ti++) {
      const tz = 6.2 + ti * 1.48;
      const tx = s * (2.6 - ti * 0.28);
      const upperTooth = new THREE.ConeGeometry(0.24, 1.35, 5);
      upperTooth.rotateX(Math.PI);
      upperTooth.translate(tx, 1.05, tz);
      upperTooth.applyMatrix4(headMat);
      parts.push(upperTooth);

      const lowerTooth = new THREE.ConeGeometry(0.2, 1.1, 5);
      lowerTooth.translate(tx * 1.04, 0.65, tz + 0.5);
      lowerTooth.applyMatrix4(headMat);
      parts.push(lowerTooth);
    }
  }

  // 4. Scapula Shoulder Blades & Splayed Flipper Finger-Bones
  const shPos = spineCurve.getPoint(0.84);
  const shTan = spineCurve.getTangent(0.84).normalize();
  const shRight = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), shTan).normalize();
  for (const s of [-1, 1]) {
    const base = shPos.clone().addScaledVector(shRight, s * 4.4 * scale);
    const blade = new THREE.BoxGeometry(3.2 * scale, 0.45 * scale, 4.6 * scale);
    blade.rotateZ(s * 0.22);
    blade.translate(base.x, base.y + 0.3 * scale, base.z);
    parts.push(blade);

    for (let f = 0; f < 4; f++) {
      const fLen = (4.8 + (3 - f) * 1.4) * scale;
      const finger = new THREE.CylinderGeometry(0.18 * scale, 0.28 * scale, fLen, 6);
      finger.rotateZ(s * (Math.PI / 2 - 0.12));
      finger.rotateY((f - 1.5) * 0.22);
      finger.translate(
        base.x + s * (2.2 + fLen * 0.45),
        base.y + 0.12 * scale,
        base.z + (f - 1.5) * 1.15 * scale
      );
      parts.push(finger);
    }
  }

  return safeMerge(parts);
}

// ── Build Weathered Dry-Docked Shipwreck Ribcage Half-Buried in the Sand ──
function buildDryShipwreckRibs(length = 42, beam = 11.5) {
  const parts = [];
  // Keel timber spine
  const keel = new THREE.BoxGeometry(0.9, 1.3, length);
  keel.translate(0, 0.5, 0);
  parts.push(keel);

  // Curved hull ribs & broken deck beams
  const numFrames = 14;
  for (let i = 0; i < numFrames; i++) {
    const t = i / (numFrames - 1);
    const z = (t - 0.5) * length;
    const widthFactor = Math.sin(t * Math.PI * 0.9 + 0.15);
    const hw = beam * 0.5 * widthFactor;
    const h = (3.5 + widthFactor * 3.4);

    for (const s of [-1, 1]) {
      const pts = [
        new THREE.Vector3(0, 0.6, z),
        new THREE.Vector3(s * hw * 0.68, 1.3, z),
        new THREE.Vector3(s * hw, h * 0.58, z),
        new THREE.Vector3(s * hw * 0.92, h, z),
      ];
      const c = new THREE.CatmullRomCurve3(pts);
      parts.push(new THREE.TubeGeometry(c, 7, 0.34, 5, false));
    }
  }
  // Broken snapped mast resting diagonally
  const mast = new THREE.CylinderGeometry(0.32, 0.52, 22, 8);
  mast.rotateZ(0.45);
  mast.rotateX(0.18);
  mast.translate(2.5, 7.2, -3);
  parts.push(mast);

  return safeMerge(parts);
}

// ── Build Reusable Bone Primitives for Instanced Scattering Across the Dry Seabed ──
function buildFemurGeo() {
  const parts = [];
  const shaft = new THREE.CylinderGeometry(0.22, 0.26, 3.6, 7);
  shaft.rotateZ(Math.PI / 2);
  parts.push(shaft);
  for (const s of [-1, 1]) {
    const k1 = new THREE.SphereGeometry(0.42, 7, 6);
    k1.translate(s * 1.85, 0.16, 0.18);
    parts.push(k1);
    const k2 = new THREE.SphereGeometry(0.38, 7, 6);
    k2.translate(s * 1.85, -0.14, -0.16);
    parts.push(k2);
  }
  return safeMerge(parts);
}

function buildLooseRibGeo() {
  const c = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.6, 0.1, 0),
    new THREE.Vector3(-0.9, 1.15, 0.3),
    new THREE.Vector3(1.1, 1.05, 0.15),
    new THREE.Vector3(2.8, 0.05, -0.25),
  ]);
  return new THREE.TubeGeometry(c, 9, 0.21, 6, false);
}

function buildSmallSkullGeo() {
  const parts = [];
  const dome = new THREE.SphereGeometry(1.15, 9, 7);
  dome.scale(1.0, 0.88, 1.25);
  dome.translate(0, 0.85, 0);
  parts.push(dome);
  const snout = new THREE.BoxGeometry(1.1, 0.72, 1.75);
  snout.translate(0, 0.52, 1.35);
  parts.push(snout);
  return safeMerge(parts);
}

export function createProceduralDrySeabed({ halfMain = 224 } = {}) {
  const group = new THREE.Group();
  group.name = "ProceduralDrySeabedAndSkeletons";
  group.visible = false; // toggled cleanly via World Mode: Ocean vs Dry Seabed!

  const { map: seabedMap, bumpMap: seabedBump } = createDrySeabedTextures();
  const boneMap = createBoneTexture();
  const dustTex = createDustTexture();

  // ── 1. Sun-Baked Cracked Dry Seabed Canyon Mesh ──
  const seg = 160;
  const terrainGeo = new THREE.PlaneGeometry(4600, 4600, seg, seg);
  terrainGeo.rotateX(-Math.PI / 2);
  const tPos = terrainGeo.attributes.position;
  for (let i = 0; i < tPos.count; i++) {
    const x = tPos.getX(i);
    const z = tPos.getZ(i);
    tPos.setY(i, evalDrySeabedY(x, z));
  }
  terrainGeo.computeVertexNormals();

  const seabedMat = new THREE.MeshStandardMaterial({
    map: seabedMap,
    bumpMap: seabedBump,
    bumpScale: 0.45,
    color: new THREE.Color("#ccb592"),
    roughness: 0.96,
    metalness: 0.02,
  });
  const terrainMesh = new THREE.Mesh(terrainGeo, seabedMat);
  terrainMesh.receiveShadow = true;
  group.add(terrainMesh);

  // ── 2. Weathered Ivory Bone Material & Rusted Shipwreck Wood/Iron Material ──
  const boneMat = new THREE.MeshStandardMaterial({
    map: boneMap,
    color: new THREE.Color("#ebe2cf"),
    roughness: 0.82,
    metalness: 0.03,
  });

  const wreckMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#5d4332"),
    roughness: 0.92,
    metalness: 0.16,
  });

  const boulderMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#8a775e"),
    roughness: 0.95,
    metalness: 0.04,
  });

  // ── 3. Five Colossal Ancient Sea-Leviathan / Whale Skeletons Beneath & Around the Bridge! ──
  const skeletonPlacements = [
    // Hero centerpiece right under the main span!
    { x: 48, z: -28, yaw: 0.62, length: 84, scale: 1.18, bend: 0.35, seed: 101 },
    // Second huge leviathan coiled on the opposite side of the main channel
    { x: -66, z: 68, yaw: -2.35, length: 76, scale: 1.05, bend: -0.32, seed: 202 },
    // Third colossal ribcage & skull near the South Concrete Pier
    { x: 88, z: -halfMain + 52, yaw: 1.48, length: 64, scale: 0.95, bend: 0.25, seed: 303 },
    // Fourth skeleton half-buried near the North Concrete Pier
    { x: -84, z: halfMain - 46, yaw: -0.95, length: 68, scale: 1.0, bend: -0.28, seed: 404 },
    // Fifth giant deep in the side-span canyon floor
    { x: 34, z: halfMain + 92, yaw: 2.15, length: 58, scale: 0.88, bend: 0.3, seed: 505 },
  ];

  for (const sp of skeletonPlacements) {
    const geo = buildLeviathanSkeleton({
      length: sp.length,
      scale: sp.scale,
      curveBend: sp.bend,
      seed: sp.seed,
    });
    const mesh = new THREE.Mesh(geo, boneMat);
    const y = evalDrySeabedY(sp.x, sp.z) - 0.6;
    mesh.position.set(sp.x, y, sp.z);
    mesh.rotation.y = sp.yaw;
    mesh.rotation.z = (sp.seed % 2 === 0 ? 1 : -1) * 0.08;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  // ── 4. Two Stranded Ancient Shipwreck Ribcages Half-Sunk in the Dry Seabed ──
  const wreckPlacements = [
    { x: -118, z: -92, yaw: 0.55, roll: 0.28, len: 46, beam: 12 },
    { x: 132, z: 118, yaw: -1.15, roll: -0.24, len: 38, beam: 10.5 },
  ];
  for (const wp of wreckPlacements) {
    const geo = buildDryShipwreckRibs(wp.len, wp.beam);
    const mesh = new THREE.Mesh(geo, wreckMat);
    mesh.position.set(wp.x, evalDrySeabedY(wp.x, wp.z) - 0.5, wp.z);
    mesh.rotation.set(0.06, wp.yaw, wp.roll);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  // ── 5. 280+ Scattered Sun-Bleached Bones (Femurs, Ribs, Skulls) + Exposed Dry Reef Boulders! ──
  const rng = mulberry32(40499);
  const dummy = new THREE.Object3D();

  const femurCount = 120;
  const ribCount = 110;
  const skullCount = 46;
  const rockCount = 95;

  const femurGeo = buildFemurGeo();
  const looseRibGeo = buildLooseRibGeo();
  const smallSkullGeo = buildSmallSkullGeo();
  const rockGeo = new THREE.DodecahedronGeometry(1.0, 1);

  const femurInst = new THREE.InstancedMesh(femurGeo, boneMat, femurCount);
  const ribInst = new THREE.InstancedMesh(looseRibGeo, boneMat, ribCount);
  const skullInst = new THREE.InstancedMesh(smallSkullGeo, boneMat, skullCount);
  const rockInst = new THREE.InstancedMesh(rockGeo, boulderMat, rockCount);

  function scatterSpot() {
    // Concentrate bone graveyard visually beneath and beside the bridge spans & concrete piers
    const z = (rng() - 0.5) * 860;
    const spread = 24 + Math.pow(rng(), 0.7) * 290;
    const x = (rng() > 0.5 ? 1 : -1) * spread * (rng() < 0.25 ? 0.35 : 1.0);
    // Keep clear of the exact solid concrete pier bases
    if (Math.abs(x) < 34 && (Math.abs(z - halfMain) < 18 || Math.abs(z + halfMain) < 18)) {
      return { x: x + (x >= 0 ? 38 : -38), z };
    }
    return { x, z };
  }

  for (let i = 0; i < femurCount; i++) {
    const { x, z } = scatterSpot();
    const s = 0.75 + rng() * 2.1;
    dummy.position.set(x, evalDrySeabedY(x, z) + 0.2 * s, z);
    dummy.rotation.set((rng() - 0.5) * 0.4, rng() * Math.PI * 2, (rng() - 0.5) * 0.35);
    dummy.scale.setScalar(s);
    dummy.updateMatrix();
    femurInst.setMatrixAt(i, dummy.matrix);
  }
  for (let i = 0; i < ribCount; i++) {
    const { x, z } = scatterSpot();
    const s = 0.8 + rng() * 2.4;
    dummy.position.set(x, evalDrySeabedY(x, z) + 0.1 * s, z);
    dummy.rotation.set((rng() - 0.5) * 0.8, rng() * Math.PI * 2, (rng() - 0.5) * 0.6);
    dummy.scale.setScalar(s);
    dummy.updateMatrix();
    ribInst.setMatrixAt(i, dummy.matrix);
  }
  for (let i = 0; i < skullCount; i++) {
    const { x, z } = scatterSpot();
    const s = 0.75 + rng() * 1.9;
    dummy.position.set(x, evalDrySeabedY(x, z) + 0.15 * s, z);
    dummy.rotation.set((rng() - 0.5) * 0.5, rng() * Math.PI * 2, (rng() - 0.5) * 0.45);
    dummy.scale.setScalar(s);
    dummy.updateMatrix();
    skullInst.setMatrixAt(i, dummy.matrix);
  }
  for (let i = 0; i < rockCount; i++) {
    const { x, z } = scatterSpot();
    const sx = 2.2 + rng() * 8.5;
    const sy = 1.1 + rng() * 4.2;
    const sz = 2.2 + rng() * 7.8;
    dummy.position.set(x, evalDrySeabedY(x, z) + sy * 0.25, z);
    dummy.rotation.set(rng() * 0.6, rng() * Math.PI * 2, rng() * 0.6);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    rockInst.setMatrixAt(i, dummy.matrix);
  }

  [femurInst, ribInst, skullInst, rockInst].forEach((inst) => {
    inst.instanceMatrix.needsUpdate = true;
    inst.castShadow = true;
    inst.receiveShadow = true;
    group.add(inst);
  });

  // ── 6. Wind-Blown Dry Seabed Dust Plumes (velocity ramps dynamically with BridgeWindSway!) ──
  const dustCount = 240;
  const dustPos = new Float32Array(dustCount * 3);
  const dustMeta = [];
  for (let i = 0; i < dustCount; i++) {
    const x = (rng() - 0.5) * 650;
    const z = (rng() - 0.5) * 900;
    const h = 1.5 + rng() * 24;
    dustMeta.push({ x, z, h, speed: 12 + rng() * 22, phase: rng() * Math.PI * 2 });
    dustPos[i * 3] = x;
    dustPos[i * 3 + 1] = evalDrySeabedY(x, z) + h;
    dustPos[i * 3 + 2] = z;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({
    map: dustTex,
    color: new THREE.Color("#d9be94"),
    size: 16,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
  });
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  dustPoints.frustumCulled = false;
  group.add(dustPoints);

  function update(dt, elapsed, windIntensity = 0.4) {
    if (!group.visible) return;
    const w = 0.25 + windIntensity * 1.9;
    dustMat.opacity = Math.min(0.55, 0.14 + windIntensity * 0.38);
    dustMat.size = 13 + windIntensity * 16;
    const arr = dustGeo.attributes.position.array;
    for (let i = 0; i < dustCount; i++) {
      const m = dustMeta[i];
      m.x += m.speed * w * dt;
      if (m.x > 340) m.x = -340;
      const y = evalDrySeabedY(m.x, m.z) + m.h + Math.sin(elapsed * 1.1 + m.phase) * 2.2;
      arr[i * 3] = m.x;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = m.z;
    }
    dustGeo.attributes.position.needsUpdate = true;
  }

  function dispose() {
    group.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
    });
    seabedMap.dispose();
    seabedBump.dispose();
    boneMap.dispose();
    dustTex.dispose();
    seabedMat.dispose();
    boneMat.dispose();
    wreckMat.dispose();
    boulderMat.dispose();
    dustMat.dispose();
  }

  return {
    group,
    update,
    dispose,
  };
}
