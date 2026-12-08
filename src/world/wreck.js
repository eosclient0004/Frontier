// The Ship Grave: a broken freighter hull half-buried in the sand, ribcage
// frames exposed, an engine block with cylinders and a crankshaft, prop shaft,
// vents, portholes, and coral colonies reclaiming it.

import * as THREE from 'three';
import { terrainHeight } from './terrain.js';
import { patchCaustics, patchSway } from '../lib/materials.js';
import { NOISE, clamp, mulberry32 } from '../lib/math.js';

function rustMaterial(extra = {}) {
  const mat = new THREE.MeshStandardMaterial({
    color: 0x5a3a26,
    roughness: 0.92,
    metalness: 0.55,
    ...extra,
  });
  patchCaustics(mat, { strength: 0.8, scale: 0.16, tint: new THREE.Color(0.3, 0.95, 0.85) });
  return mat;
}

export function buildWreck() {
  const group = new THREE.Group();
  const rnd = mulberry32(555);

  const hullMat = rustMaterial({ color: 0x4d3627, metalness: 0.62 });
  const darkMetal = rustMaterial({ color: 0x2e2620, metalness: 0.8, roughness: 0.68 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0x7a6132, roughness: 0.45, metalness: 0.9 });
  const coralMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: THREE.DoubleSide });
  patchCaustics(coralMat, { strength: 0.6, scale: 0.2 });

  const wreckRoot = new THREE.Group();

  // ---- hull shell: a half-cylinder lying on its side, broken edges --------
  const HULL_LEN = 34;
  const HULL_R = 6.2;
  const hullGeo = new THREE.CylinderGeometry(HULL_R, HULL_R * 0.82, HULL_LEN, 40, 26, true, Math.PI * 0.02, Math.PI * 1.18);
  hullGeo.rotateZ(Math.PI / 2);
  // dent and corrode it
  const hp = hullGeo.attributes.position;
  for (let i = 0; i < hp.count; i++) {
    const x = hp.getX(i), y = hp.getY(i), z = hp.getZ(i);
    const n = NOISE.fbm3(x * 0.24, y * 0.24, z * 0.24, 4);
    const d = 1 + n * 0.075;
    // ragged bite at one end
    const ragged = clamp((x - HULL_LEN * 0.32) / 4.0, 0, 1);
    hp.setXYZ(
      i,
      x + (rnd() - 0.5) * ragged * 2.5,
      y * d + Math.sin(x * 0.3) * 0.25,
      z * d + (rnd() - 0.5) * ragged * 1.6
    );
  }
  hullGeo.computeVertexNormals();
  // vertex colours: rust patches over old paint
  const hc = new Float32Array(hp.count * 3);
  const paint = new THREE.Color(0x2c3a3a);
  const rust = new THREE.Color(0x6a3d22);
  const dark = new THREE.Color(0x1a1512);
  const tmp = new THREE.Color();
  for (let i = 0; i < hp.count; i++) {
    const x = hp.getX(i), y = hp.getY(i), z = hp.getZ(i);
    const patch = NOISE.fbm2(x * 0.35 + 5, y * 0.35 + z * 0.1, 4) * 0.5 + 0.5;
    tmp.copy(paint).lerp(rust, clamp(patch * 1.5, 0, 1));
    const low = clamp((-y + HULL_R * 0.4) / (HULL_R * 1.4), 0, 1);
    tmp.lerp(dark, low * 0.6);
    hc[i * 3] = tmp.r; hc[i * 3 + 1] = tmp.g; hc[i * 3 + 2] = tmp.b;
  }
  hullGeo.setAttribute('color', new THREE.BufferAttribute(hc, 3));
  hullMat.vertexColors = true;
  const hull = new THREE.Mesh(hullGeo, hullMat);
  hull.castShadow = true;
  hull.receiveShadow = true;
  wreckRoot.add(hull);

  // ---- deck plating: flat plates across the top of the hull --------------
  const deckGeo = new THREE.BoxGeometry(HULL_LEN * 0.92, 0.25, HULL_R * 1.7, 24, 1, 6);
  const dp = deckGeo.attributes.position;
  for (let i = 0; i < dp.count; i++) {
    const x = dp.getX(i), z = dp.getZ(i);
    // sagging deck
    dp.setY(i, dp.getY(i) - Math.pow((x / HULL_LEN) * 2, 2) * 0.6 + NOISE.noise2(x * 0.6, z * 0.6) * 0.06);
  }
  deckGeo.computeVertexNormals();
  const deck = new THREE.Mesh(deckGeo, darkMetal);
  deck.position.y = HULL_R * 0.34;
  deck.castShadow = true;
  deck.receiveShadow = true;
  wreckRoot.add(deck);

  // ---- ribs / frames exposed where hull plating has torn away ------------
  for (let i = 0; i < 14; i++) {
    const x = -HULL_LEN * 0.42 + (i / 14) * HULL_LEN * 0.9;
    const ribGeo = new THREE.TorusGeometry(HULL_R * 0.94, 0.14, 6, 22, Math.PI * 1.25);
    ribGeo.rotateY(Math.PI / 2);
    const rib = new THREE.Mesh(ribGeo, darkMetal);
    rib.position.set(x + (rnd() - 0.5) * 0.5, 0, 0);
    rib.rotation.x = (rnd() - 0.5) * 0.08;
    rib.castShadow = true;
    wreckRoot.add(rib);
  }

  // ---- breakwater / bow plate -------------------------------------------
  const bow = new THREE.Mesh(new THREE.ConeGeometry(HULL_R * 0.95, 8, 18, 4), hullMat);
  bow.rotation.z = -Math.PI / 2;
  bow.position.set(-HULL_LEN * 0.54, -0.4, 0);
  bow.scale.set(1, 1, 0.55);
  bow.castShadow = true;
  wreckRoot.add(bow);

  // ---- ENGINE BLOCK ------------------------------------------------------
  const engine = new THREE.Group();
  const blockMat = rustMaterial({ color: 0x353b34, metalness: 0.85, roughness: 0.6 });
  const block = new THREE.Mesh(new THREE.BoxGeometry(7.5, 3.6, 4.4), blockMat);
  block.castShadow = true;
  engine.add(block);

  // cylinders in two banks
  const cylGeo = new THREE.CylinderGeometry(0.52, 0.52, 3.2, 14);
  const pistonGeo = new THREE.CylinderGeometry(0.3, 0.3, 2.4, 10);
  const cylMat = rustMaterial({ color: 0x4a4235, metalness: 0.8, roughness: 0.5 });
  const pistonMat = new THREE.MeshStandardMaterial({ color: 0xb9a882, roughness: 0.28, metalness: 1.0 });
  const pistons = [];
  for (let bank = 0; bank < 2; bank++) {
    for (let i = 0; i < 4; i++) {
      const cyl = new THREE.Mesh(cylGeo, cylMat);
      cyl.rotation.z = (bank === 0 ? 0.6 : -0.6);
      cyl.position.set(-2.5 + i * 1.65, 2.4 + bank * 0.1, bank === 0 ? 0.85 : -0.85);
      cyl.castShadow = true;
      engine.add(cyl);
      // exposed piston
      const pis = new THREE.Mesh(pistonGeo, pistonMat);
      pis.rotation.z = 0.6 * (bank === 0 ? 1 : -1);
      pis.position.copy(cyl.position).add(new THREE.Vector3(0, 0.4, 0));
      engine.add(pis);
      pistons.push({ mesh: pis, phase: i * 1.6 + bank * 0.8, base: pis.position.y });
      // valve cover bolt ring
      const nut = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.07, 4, 12), darkMetal);
      nut.rotation.x = Math.PI / 2;
      nut.rotation.z = cyl.rotation.z;
      nut.position.copy(cyl.position).add(new THREE.Vector3(0, 1.5, 0));
      engine.add(nut);
    }
  }

  // crankshaft and flywheel
  const crank = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 9, 10), brassMat);
  crank.rotation.z = Math.PI / 2;
  crank.position.set(0, -0.9, 0);
  engine.add(crank);
  const flywheel = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.22, 8, 26), blockMat);
  flywheel.rotation.y = Math.PI / 2;
  flywheel.position.set(4.3, -0.6, 0);
  flywheel.castShadow = true;
  engine.add(flywheel);
  // spokes
  for (let i = 0; i < 6; i++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.2, 0.18), darkMetal);
    spoke.rotation.x = (i / 6) * Math.PI;
    spoke.position.set(4.3, -0.6, 0);
    engine.add(spoke);
  }
  engine.position.set(-3, HULL_R * 0.42 + 0.7, 0);
  engine.rotation.y = 0.12;
  wreckRoot.add(engine);

  // ---- prop shaft + propeller -------------------------------------------
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 14, 10), darkMetal);
  shaft.rotation.z = Math.PI / 2;
  shaft.position.set(HULL_LEN * 0.52, -1.2, 0);
  wreckRoot.add(shaft);
  const prop = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.0, 0.9, 1, 4, 1), blockMat);
    const bp2 = blade.geometry.attributes.position;
    for (let v = 0; v < bp2.count; v++) {
      const y = bp2.getY(v);
      bp2.setZ(v, bp2.getZ(v) + Math.sin((y / 2 + 0.5) * Math.PI) * 0.5);
    }
    blade.geometry.computeVertexNormals();
    blade.position.y = 1.1;
    blade.rotation.x = 0.3;
    const holder = new THREE.Group();
    holder.add(blade);
    holder.rotation.x = (i / 4) * Math.PI * 2;
    prop.add(holder);
  }
  prop.position.set(HULL_LEN * 0.62, -1.2, 0);
  wreckRoot.add(prop);
  const propHub = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.4, 14), brassMat);
  propHub.rotation.z = -Math.PI / 2;
  propHub.position.set(HULL_LEN * 0.62 + 0.5, -1.2, 0);
  wreckRoot.add(propHub);

  // ---- portholes ---------------------------------------------------------
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x0a1a1c,
    roughness: 0.08,
    metalness: 0.1,
    emissive: new THREE.Color(0x0a3d44),
    emissiveIntensity: 0.35,
  });
  for (let i = 0; i < 7; i++) {
    const x = -HULL_LEN * 0.3 + i * 1.9;
    for (const side of [-1, 1]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.1, 8, 18), brassMat);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(x, -0.2, side * (HULL_R * 0.96));
      wreckRoot.add(ring);
      const glass = new THREE.Mesh(new THREE.CircleGeometry(0.4, 18), glassMat);
      glass.rotation.y = side > 0 ? 0 : Math.PI;
      glass.position.set(x, -0.2, side * (HULL_R * 0.94));
      wreckRoot.add(glass);
    }
  }

  // ---- railing stubs on deck ---------------------------------------------
  for (let i = 0; i < 22; i++) {
    if (rnd() > 0.6) continue;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 1.1 + rnd() * 0.4, 5), darkMetal);
    post.position.set(-HULL_LEN * 0.4 + rnd() * HULL_LEN * 0.8, HULL_R * 0.55 + 0.5, (rnd() - 0.5) * HULL_R * 1.5);
    post.rotation.z = (rnd() - 0.5) * 0.25;
    wreckRoot.add(post);
  }

  // ---- coral encrustation ------------------------------------------------
  const coralColors = [0xd2455f, 0xe08a3a, 0x9a4fd0, 0x3fbf9a, 0xd9d26a];
  const encrust = new THREE.Group();
  const blobGeo = new THREE.IcosahedronGeometry(1, 2);
  for (let i = 0; i < 90; i++) {
    const t = rnd();
    const ang = Math.PI * (0.1 + rnd() * 0.55);
    const x = (t - 0.5) * HULL_LEN * 0.95;
    const y = Math.cos(ang) * HULL_R + 0.2;
    const z = Math.sin(ang) * HULL_R * (rnd() > 0.5 ? 1 : -1) * 0.95;
    const g = blobGeo.clone();
    const p = g.attributes.position;
    const s = 0.18 + rnd() * 0.55;
    for (let v = 0; v < p.count; v++) {
      const d = 1 + NOISE.fbm3(p.getX(v) * 2 + i, p.getY(v) * 2, p.getZ(v) * 2, 3) * 0.45;
      p.setXYZ(v, p.getX(v) * d * s, p.getY(v) * d * s * 0.7, p.getZ(v) * d * s);
    }
    g.computeVertexNormals();
    const c = new THREE.Color(coralColors[Math.floor(rnd() * coralColors.length)]);
    const arr = new Float32Array(p.count * 3);
    for (let v = 0; v < p.count; v++) {
      const shade = 0.4 + clamp(p.getY(v) / s * 0.5 + 0.5, 0, 1) * 0.8;
      arr[v * 3] = c.r * shade; arr[v * 3 + 1] = c.g * shade; arr[v * 3 + 2] = c.b * shade;
    }
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    const m = new THREE.Mesh(g, coralMat);
    m.position.set(x, y, z);
    encrust.add(m);
  }
  wreckRoot.add(encrust);

  // hanging sea moss / tube worms from the deck plates
  const moss = new THREE.Group();
  const strandGeo = new THREE.CylinderGeometry(0.02, 0.035, 2.4, 4, 6);
  for (let i = 0; i < 120; i++) {
    const x = (rnd() - 0.5) * HULL_LEN * 0.85;
    const z = (rnd() - 0.5) * HULL_R * 1.5;
    const m = new THREE.Mesh(strandGeo, new THREE.MeshStandardMaterial({ color: 0x2d4a33, roughness: 0.9 }));
    m.position.set(x, HULL_R * 0.3 - 1.1 - rnd() * 0.8, z);
    m.rotation.z = (rnd() - 0.5) * 0.5;
    moss.add(m);
  }
  const mossMat = moss.children[0].material;
  patchSway(mossMat, { strength: 0.02, heightAxis: 'y', heightScale: 0.4, speed: 0.8, axis: new THREE.Vector3(0.3, 0, 1) });
  wreckRoot.add(moss);

  // ---- place the wreck ---------------------------------------------------
  const wx = 18, wz = -8;
  const wy = terrainHeight(wx, wz);
  wreckRoot.position.set(wx, wy + 1.4, wz);
  wreckRoot.rotation.set(0.02, -0.62, 0.16);
  wreckRoot.scale.setScalar(1.0);
  group.add(wreckRoot);

  // spoil heap under her: sand piled against the hull
  const heapGeo = new THREE.CircleGeometry(30, 40);
  heapGeo.rotateX(-Math.PI / 2);
  const hpos = heapGeo.attributes.position;
  for (let i = 0; i < hpos.count; i++) {
    const x = hpos.getX(i), z = hpos.getZ(i);
    hpos.setY(i, NOISE.fbm2(x * 0.2, z * 0.2, 3) * 0.9 + Math.max(0, 1 - Math.hypot(x, z) / 30) * 2.4);
  }
  heapGeo.computeVertexNormals();
  const heap = new THREE.Mesh(
    heapGeo,
    new THREE.MeshStandardMaterial({ color: 0x4a4433, roughness: 0.98 })
  );
  patchCaustics(heap.material, { strength: 1.0, scale: 0.2 });
  heap.position.set(wx, wy + 0.1, wz);
  heap.receiveShadow = true;
  group.add(heap);

  // engine-block light: a single warm sodium lamp still flickering inside the hull
  const lamp = new THREE.PointLight(new THREE.Color(1.0, 0.62, 0.28), 24, 26, 2);
  lamp.position.set(wx + 1, wy + 5.0, wz - 2);
  group.add(lamp);
  const lampMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 8, 6),
    new THREE.MeshBasicMaterial({ color: 0xffd9a0 })
  );
  lampMesh.position.copy(lamp.position);
  group.add(lampMesh);

  function update(dt, t) {
    // pistons breathe as the wreck settles
    for (const p of pistons) {
      p.mesh.position.y = p.base + Math.sin(t * 0.4 + p.phase) * 0.16;
    }
    prop.rotation.x += dt * 0.03;
    // lamp flicker
    lamp.intensity = 18 + Math.sin(t * 7.3) * 3 + Math.sin(t * 21.0) * 2;
  }

  return {
    group,
    update,
    enginePosition: new THREE.Vector3(wx - 3, wy + 4.8, wz),
    propPosition: new THREE.Vector3(wx + HULL_LEN * 0.6, wy - 0.4, wz),
  };
}
