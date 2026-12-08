// Procedural fish geometry. Body is a lofted spine with a flattened elliptical
// cross-section; fins are thin tapered planes. Colour is baked to vertex colours
// (dorsal dark, countershaded belly, metallic flank band).

import * as THREE from 'three';

function makeProfile(o) {
  // loft along local +Z from tail (z=-len/2) to nose (z=+len/2)
  const {
    len = 1.0,
    height = 0.26,
    width = 0.12,
    noseSharp = 0.55,
    tailShar = 0.32,
    hump = 0.12,
    segments = 26,
    rings = 12,
  } = o;

  const positions = [];
  const indices = [];
  const uvs = [];

  function halfHeight(t) {
    // t: 0 tail -> 1 nose
    const base = Math.sin(Math.pow(t, 0.72) * Math.PI);
    const hint = 0.55 + 0.45 * Math.sin(t * Math.PI);
    const h = Math.pow(base, 0.85) * hint;
    return h * 0.5 * height;
  }
  function halfWidth(t) {
    const h = Math.sin(Math.pow(t, 0.8) * Math.PI * 0.97);
    return Math.pow(h, 0.9) * 0.5 * width;
  }

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const z = (t - 0.5) * len;
    const hh = halfHeight(t) * (1 + hump * Math.sin(t * Math.PI));
    const hw = halfWidth(t);
    // spine curve: gentle up-tilt at the head, slight drop at tail
    const yOff = Math.sin(t * Math.PI) * 0.02 * len - Math.pow(1 - t, 3) * 0.01 * len;
    for (let j = 0; j < rings; j++) {
      const a = (j / rings) * Math.PI * 2;
      // superellipse-ish cross section: wider belly, narrower back
      const c = Math.cos(a);
      const s = Math.sin(a);
      const flat = Math.sign(c) * Math.pow(Math.abs(c), 0.85);
      const x = flat * hw;
      const y = s * hh * (s < 0 ? 0.94 : 1.0);
      positions.push(x, y + yOff, z);
      uvs.push(j / rings, t);
    }
  }

  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < rings; j++) {
      const a = i * rings + j;
      const b = i * rings + ((j + 1) % rings);
      const c = (i + 1) * rings + j;
      const d = (i + 1) * rings + ((j + 1) % rings);
      indices.push(a, c, b, b, c, d);
    }
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

function finGeom(points, thickness = 0.012) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) shape.lineTo(points[i][0], points[i][1]);
  shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
  g.translate(0, 0, -thickness / 2);
  return g;
}

/**
 * Builds a fish. Returns { group, geometry, materials, update, length }
 * options: preset 'boid' | 'shark' | 'whale' | 'manta' | 'tuna' | 'hammerhead'
 */
export function makeFish(preset = 'boid', opts = {}) {
  const group = new THREE.Group();

  const cfg = PRESETS[preset] || PRESETS.boid;
  const { len, height, width, noseSharp, hump } = { ...cfg.shape, ...opts.shape };
  const body = makeProfile({ len, height, width, noseSharp, hump, segments: cfg.seg || 24, rings: cfg.rings || 10 });

  // ---- colours ------------------------------------------------------------
  const dorsal = new THREE.Color(cfg.colors.dorsal);
  const flank = new THREE.Color(cfg.colors.flank);
  const belly = new THREE.Color(cfg.colors.belly);
  const pos = body.attributes.position;
  const col = new Float32Array(pos.count * 3);
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const t = Math.abs(y) / (height * 0.55 + 0.0001);
    if (y > 0) {
      tmp.copy(flank).lerp(dorsal, Math.min(1, t * 1.25));
    } else {
      tmp.copy(flank).lerp(belly, Math.min(1, t * 1.55));
    }
    // subtle mottling along the body
    const m = Math.sin(z * 23.0 + y * 8.0) * 0.028;
    tmp.offsetHSL(0, 0, m);
    col[i * 3] = tmp.r;
    col[i * 3 + 1] = tmp.g;
    col[i * 3 + 2] = tmp.b;
  }
  body.setAttribute('color', new THREE.BufferAttribute(col, 3));

  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: cfg.roughness ?? 0.42,
    metalness: cfg.metalness ?? 0.18,
    envMapIntensity: 0.65,
  });

  const bodyMesh = new THREE.Mesh(body, material);
  group.add(bodyMesh);

  // ---- fins ---------------------------------------------------------------
  const finMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(cfg.finColor ?? 0x2a4a4a),
    roughness: 0.6,
    metalness: 0.05,
    transparent: cfg.finTransparent ?? false,
    opacity: cfg.finOpacity ?? 1,
    side: THREE.DoubleSide,
    depthWrite: true,
  });

  const L = len;
  const H = height;
  // caudal (tail) fin
  const tailSpan = cfg.tailSpan ?? H * 1.5;
  const tailLen = cfg.tailLen ?? L * 0.24;
  const tail = finGeom(
    [
      [0, 0],
      [-tailLen * 0.25, tailSpan * 0.5],
      [-tailLen, tailSpan * 0.58],
      [-tailLen * 0.7, 0],
      [-tailLen, -tailSpan * 0.58],
      [-tailLen * 0.25, -tailSpan * 0.5],
    ],
    0.014
  );
  // shape lives in XY; we need it in YZ plane at the tail (rotate about Y)
  tail.rotateY(Math.PI / 2);
  tail.translate(0, 0, -L * 0.48);
  const tailMesh = new THREE.Mesh(tail, finMat);
  group.add(tailMesh);

  // dorsal fin
  const dors = finGeom(
    [
      [0, 0],
      [-L * 0.06, H * 0.32],
      [-L * 0.22, H * 0.12],
      [-L * 0.3, 0],
      [0, 0],
    ],
    0.012
  );
  dors.rotateY(Math.PI / 2);
  dors.translate(0, H * 0.42, L * 0.02);
  group.add(new THREE.Mesh(dors, finMat));

  // pectoral fins (left/right)
  for (const side of [-1, 1]) {
    const pec = finGeom(
      [
        [0, 0],
        [-L * 0.14, -H * 0.22],
        [-L * 0.19, -H * 0.05],
        [-L * 0.05, H * 0.02],
      ],
      0.01
    );
    pec.rotateX(Math.PI / 2 - 0.25 * side);
    pec.rotateZ(side * 0.4);
    pec.translate(side * width * 0.42, -H * 0.06, L * 0.15);
    group.add(new THREE.Mesh(pec, finMat));
  }

  // ---- eyes for the larger species ---------------------------------------
  if (cfg.eyes) {
    const eyeGeo = new THREE.SphereGeometry(cfg.eyes.size, 10, 8);
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0x05080a, roughness: 0.15, metalness: 0.3 });
    const eyeHi = new THREE.SphereGeometry(cfg.eyes.size * 0.45, 8, 6);
    const hiMat = new THREE.MeshBasicMaterial({ color: 0x9fe8ff });
    for (const side of [-1, 1]) {
      const e = new THREE.Mesh(eyeGeo, eyeMat);
      e.position.set(side * width * 0.44, H * 0.16, L * (cfg.eyes.z ?? 0.4));
      group.add(e);
      const h = new THREE.Mesh(eyeHi, hiMat);
      h.position.set(side * width * 0.5, H * 0.2, L * (cfg.eyes.z ?? 0.4) + 0.01);
      group.add(h);
    }
  }

  // ---- gill slits --------------------------------------------------------
  if (cfg.gills) {
    const gillMat = new THREE.MeshBasicMaterial({ color: 0x0a1418, transparent: true, opacity: 0.55 });
    for (let i = 0; i < (cfg.gillCount || 4); i++) {
      const g = new THREE.PlaneGeometry(width * 0.6, H * 0.42);
      g.rotateY(Math.PI / 2);
      const m = new THREE.Mesh(g, gillMat);
      m.position.set(0, 0, L * (0.28 - i * 0.045));
      group.add(m);
    }
  }

  group.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = cfg.castShadow ?? true;
      o.receiveShadow = false;
      o.frustumCulled = true;
    }
  });

  return {
    group,
    bodyMesh,
    tailMesh,
    material,
    finMat,
    length: L,
    height: H,
    body,
  };
}

export const PRESETS = {
  boid: {
    shape: { len: 1.0, height: 0.17, width: 0.065, hump: 0.06 },
    colors: { dorsal: 0x4e7a86, flank: 0xbfe2e6, belly: 0xf2fbfa },
    roughness: 0.22,
    metalness: 0.45,
    finColor: 0xa8d8dd,
    finOpacity: 0.65,
    finTransparent: true,
    seg: 18,
    rings: 8,
    tailSpan: 0.1,
    tailLen: 0.16,
    castShadow: false,
  },
  tuna: {
    shape: { len: 2.4, height: 0.42, width: 0.2, hump: 0.1 },
    colors: { dorsal: 0x14354f, flank: 0x5f97b5, belly: 0xdfeef2 },
    roughness: 0.3,
    metalness: 0.35,
    finColor: 0x2c5060,
    seg: 24,
    rings: 10,
  },
  shark: {
    shape: { len: 7.0, height: 1.05, width: 0.92, hump: 0.16 },
    colors: { dorsal: 0x5a6468, flank: 0x77838a, belly: 0xd9e2e2 },
    roughness: 0.55,
    metalness: 0.06,
    finColor: 0x5f6b70,
    eyes: { size: 0.13, z: 0.36 },
    gills: true,
    gillCount: 5,
    tailSpan: 1.5,
    tailLen: 1.7,
    seg: 30,
    rings: 12,
  },
  hammerhead: {
    shape: { len: 7.6, height: 0.95, width: 0.86, hump: 0.1 },
    colors: { dorsal: 0x4d5a5e, flank: 0x6c7c82, belly: 0xcfdadb },
    roughness: 0.55,
    metalness: 0.05,
    finColor: 0x51606a,
    eyes: { size: 0.12, z: 0.18 },
    gills: true,
    gillCount: 5,
    tailSpan: 1.4,
    tailLen: 1.6,
    seg: 30,
    rings: 12,
  },
  whale: {
    shape: { len: 22.0, height: 3.6, width: 2.9, hump: 0.18 },
    colors: { dorsal: 0x2b3138, flank: 0x3e4a50, belly: 0x9aa8a6 },
    roughness: 0.72,
    metalness: 0.02,
    finColor: 0x333d42,
    eyes: { size: 0.22, z: 0.3 },
    tailSpan: 5.2,
    tailLen: 5.0,
    seg: 34,
    rings: 14,
    gills: false,
  },
  manta: {
    shape: { len: 6.0, height: 0.7, width: 3.6, hump: 0.0 },
    colors: { dorsal: 0x1d2529, flank: 0x2c3a3f, belly: 0xdde6e4 },
    roughness: 0.62,
    metalness: 0.02,
    finColor: 0x2a3438,
    seg: 24,
    rings: 10,
  },
};
