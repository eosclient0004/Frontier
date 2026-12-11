import * as THREE from "three";
import {
  mulberry32,
  solve2BoneIK,
  setBoneInstanceMatrix,
  createSkyDome
} from "../shared/envUtils.js";

export function createSpiderWorld(seed = 1) {
  const rng = mulberry32(seed + 1313);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x04060b);
  scene.fog = new THREE.FogExp2(0x060912, 0.0085);

  const sunDir = new THREE.Vector3(-0.32, 0.42, 0.85).normalize();
  const sky = createSkyDome({
    zenith: 0x020408,
    mid: 0x0a1120,
    horizon: 0x182336,
    sunColor: 0x9ebcff,
    sunDir,
    starIntensity: 0.75,
    cloudIntensity: 0.25
  });
  scene.add(sky);

  scene.add(new THREE.HemisphereLight(0x526b96, 0x0b0e14, 1.05));
  const moon = new THREE.DirectionalLight(0xa6c4ff, 2.2);
  moon.position.copy(sunDir).multiplyScalar(180);
  moon.castShadow = true;
  moon.shadow.mapSize.set(1024, 1024);
  moon.shadow.camera.near = 10;
  moon.shadow.camera.far = 380;
  moon.shadow.camera.left = -90;
  moon.shadow.camera.right = 90;
  moon.shadow.camera.top = 90;
  moon.shadow.camera.bottom = -90;
  scene.add(moon);

  // Subtle eerie moonlight rim & web-gleam fill light following the player
  const eerieLight = new THREE.PointLight(0x88b4ff, 2.4, 95, 1.4);
  scene.add(eerieLight);

  const ROAD_HALF_W = 24.0;
  function heightAt(x, z) {
    const ax = Math.abs(x);
    if (ax <= ROAD_HALF_W) {
      return Math.sin(x * 0.14) * 0.12 + Math.cos(z * 0.05) * 0.18;
    }
    const wall = Math.min(26, Math.pow(ax - ROAD_HALF_W, 1.25) * 0.48);
    return wall + Math.sin(x * 0.2 + z * 0.12) * 0.9;
  }

  // Endless Moving Eerie Dark Corridor Ground & Twisted Canyon Walls
  const GROUND_W = 200;
  const GROUND_LEN = 460;
  const groundGeo = new THREE.PlaneGeometry(GROUND_W, GROUND_LEN, 88, 96);
  groundGeo.rotateX(-Math.PI / 2);
  const gPos = groundGeo.attributes.position;
  const gCol = new Float32Array(gPos.count * 3);
  for (let i = 0; i < gPos.count; i++) {
    const x = gPos.getX(i);
    const z = gPos.getZ(i);
    const y = heightAt(x, z);
    gPos.setY(i, y);
    const ax = Math.abs(x);
    const onRoad = ax <= ROAD_HALF_W;
    const laneCenter = Math.exp(-Math.pow(x / 8.0, 2));
    const rut = 0.5 + 0.5 * Math.sin(x * 0.85);
    if (onRoad) {
      gCol[i * 3 + 0] = 0.055 + laneCenter * 0.02 + rut * 0.01;
      gCol[i * 3 + 1] = 0.065 + laneCenter * 0.025 + rut * 0.012;
      gCol[i * 3 + 2] = 0.095 + laneCenter * 0.035 + rut * 0.018;
    } else {
      gCol[i * 3 + 0] = 0.04;
      gCol[i * 3 + 1] = 0.045;
      gCol[i * 3 + 2] = 0.065;
    }
  }
  groundGeo.setAttribute("color", new THREE.BufferAttribute(gCol, 3));
  groundGeo.computeVertexNormals();
  const groundMesh = new THREE.Mesh(
    groundGeo,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.94, metalness: 0.08 })
  );
  groundMesh.receiveShadow = true;
  scene.add(groundMesh);

  // Subtle dark lane-edge markers & eerie twisted deadwood trees / monoliths framing the straight corridor
  const deadwoodMat = new THREE.MeshStandardMaterial({ color: 0x161922, roughness: 0.92, flatShading: true });
  const obsidianMat = new THREE.MeshStandardMaterial({ color: 0x0f131c, roughness: 0.72, metalness: 0.25, flatShading: true });

  const PROP_COUNT = 48;
  const roadsideProps = [];
  for (let i = 0; i < PROP_COUNT; i++) {
    const grp = new THREE.Group();
    const h = 14 + rng() * 16;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 1.35, h, 7), deadwoodMat);
    trunk.position.y = h * 0.5;
    trunk.rotation.z = (rng() - 0.5) * 0.24;
    trunk.castShadow = true;
    grp.add(trunk);

    // Twisted dead branches reaching eerily toward the road
    for (let b = 0; b < 3; b++) {
      const br = new THREE.Mesh(new THREE.ConeGeometry(0.32, 6.5 + rng() * 4, 6), obsidianMat);
      br.position.set((b % 2 === 0 ? 1 : -1) * 1.4, h * (0.45 + b * 0.16), (rng() - 0.5) * 1.2);
      br.rotation.z = (b % 2 === 0 ? -1 : 1) * (0.85 + rng() * 0.4);
      grp.add(br);
    }

    const side = i % 2 === 0 ? -1 : 1;
    const px = side * (ROAD_HALF_W + 2.5 + rng() * 14);
    const pz = -40 + i * 8.5;
    grp.position.set(px, heightAt(px, pz) - 0.4, pz);
    scene.add(grp);
    roadsideProps.push({ grp, x: px, z: pz, side });
  }

  // Faint drifting eerie fog spores in the dark corridor
  const SPORE_COUNT = 90;
  const sporeGeo = new THREE.SphereGeometry(0.18, 5, 5);
  const sporeMat = new THREE.MeshBasicMaterial({ color: 0x9bb8e8, transparent: true, opacity: 0.32 });
  const sporeInst = new THREE.InstancedMesh(sporeGeo, sporeMat, SPORE_COUNT);
  sporeInst.frustumCulled = false;
  scene.add(sporeInst);
  const spores = Array.from({ length: SPORE_COUNT }, () => ({
    x: (rng() - 0.5) * 60,
    y: 1.0 + rng() * 12,
    z: rng() * 260,
    phase: rng() * Math.PI * 2
  }));

  // ============================================================================
  // REALISTIC SPIDER WEBS (Orb-Webs with Radial Spokes, Catenary Rings &
  // Anchor Guy-Lines — Built Progressively by the Spider!)
  // ============================================================================
  function buildOrbWebGeometry(spokes = 14, rings = 10, radius = 8.2) {
    const pts = [];
    // Anchor guy-lines extending outward to pillars/road
    for (let s = 0; s < spokes; s++) {
      const a = (s / spokes) * Math.PI * 2 + 0.08;
      const rOut = radius * (s % 3 === 0 ? 1.38 : 1.05);
      pts.push(0, 0, 0, Math.cos(a) * rOut, Math.sin(a) * rOut, 0);
    }
    // Concentric catenary-sagging spiral capture rings (ordered inner -> outer so progressive build draws cleanly!)
    for (let rg = 1; rg <= rings; rg++) {
      const baseR = (rg / rings) * radius;
      for (let s = 0; s < spokes; s++) {
        const a0 = (s / spokes) * Math.PI * 2 + 0.08;
        const a1 = ((s + 1) / spokes) * Math.PI * 2 + 0.08;
        const am = (a0 + a1) * 0.5;
        const sag = baseR * 0.90; // realistic inward web tension sag between radial spokes
        const x0 = Math.cos(a0) * baseR;
        const y0 = Math.sin(a0) * baseR;
        const xm = Math.cos(am) * sag;
        const ym = Math.sin(am) * sag;
        const x1 = Math.cos(a1) * baseR;
        const y1 = Math.sin(a1) * baseR;
        pts.push(x0, y0, 0, xm, ym, 0);
        pts.push(xm, ym, 0, x1, y1, 0);
      }
    }
    // Fine inner hub spiral tangle
    for (let k = 0; k < 14; k++) {
      const a0 = k * 0.45;
      const a1 = (k + 1) * 0.45;
      const r0 = 0.25 + k * 0.06;
      const r1 = 0.25 + (k + 1) * 0.06;
      pts.push(Math.cos(a0) * r0, Math.sin(a0) * r0, 0, Math.cos(a1) * r1, Math.sin(a1) * r1, 0);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return geo;
  }

  const orbWebGeo = buildOrbWebGeometry(14, 10, 7.8);
  const totalWebVerts = orbWebGeo.attributes.position.count;
  const silkLineMat = new THREE.LineBasicMaterial({
    color: 0xdce8fa,
    transparent: true,
    opacity: 0.72
  });
  const silkFloorMat = new THREE.LineBasicMaterial({
    color: 0xcbdcf5,
    transparent: true,
    opacity: 0.55
  });

  // 10 Realistic Orb-Web Traps placed & spun across the dark straight road!
  const WEB_COUNT = 10;
  const webs = [];
  for (let i = 0; i < WEB_COUNT; i++) {
    const grp = new THREE.Group();
    // Vertical orb-web curtain + flanking web anchor posts
    const webLine = new THREE.LineSegments(orbWebGeo.clone(), silkLineMat.clone());
    webLine.position.y = 4.2;
    grp.add(webLine);

    // Subtle secondary ground-snare orb web flat on the road beneath the curtain
    const floorWeb = new THREE.LineSegments(orbWebGeo.clone(), silkFloorMat.clone());
    floorWeb.rotation.x = -Math.PI / 2;
    floorWeb.position.y = 0.28;
    floorWeb.scale.setScalar(0.95);
    grp.add(floorWeb);

    // Twisted dark anchor stakes supporting the web on either edge
    const posts = [];
    for (const ps of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.55, 8.8, 6), deadwoodMat);
      post.position.set(ps * 8.4, 4.2, 0);
      post.rotation.z = ps * -0.08;
      grp.add(post);
      posts.push(post);
    }

    const wx = ((i % 3) - 1) * 12.0 + (rng() - 0.5) * 4.0;
    const wz = 55 + i * 36;
    grp.position.set(wx, heightAt(wx, wz), wz);
    grp.rotation.y = (rng() - 0.5) * 0.45;
    scene.add(grp);

    webs.push({
      grp,
      webLine,
      floorWeb,
      x: wx,
      z: wz,
      radius: 8.2,
      buildProgress: 1.0, // 0..1 while spider is weaving it!
      snagCar: null,
      snagTimer: 0
    });
  }

  // Active Silk Weaver Beam from Spider Spinnerets -> Web Being Built!
  const weaverGeo = new THREE.BufferGeometry();
  weaverGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(12), 3));
  const weaverLine = new THREE.LineSegments(
    weaverGeo,
    new THREE.LineBasicMaterial({ color: 0xf2f7ff, transparent: true, opacity: 0.9 })
  );
  weaverLine.frustumCulled = false;
  scene.add(weaverLine);

  // Cast Sticky Silk Web-Nets launched by the spider onto the road ahead of prey!
  const WEB_BOLT_COUNT = 8;
  const webBolts = Array.from({ length: WEB_BOLT_COUNT }, () => {
    const mesh = new THREE.LineSegments(orbWebGeo.clone(), silkLineMat.clone());
    mesh.scale.setScalar(0.35);
    mesh.visible = false;
    scene.add(mesh);
    return {
      mesh,
      active: false,
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      life: 0
    };
  });
  let boltCursor = 0;

  // ============================================================================
  // EERIE GIANT SPIDER (NO Attack Pincers! Natural Radial 3-Segment 8-Legged IK
  // Rig + Spinneret Web-Weaving + Chasing Web-Trapped Prey)
  // ============================================================================
  const carapaceMat = new THREE.MeshStandardMaterial({ color: 0x12141c, roughness: 0.24, metalness: 0.38 });
  const abdomenMat = new THREE.MeshStandardMaterial({ color: 0x191522, roughness: 0.68, metalness: 0.10 });
  const legDarkMat = new THREE.MeshStandardMaterial({ color: 0x1e212d, roughness: 0.32, metalness: 0.30 });
  const legStripeMat = new THREE.MeshStandardMaterial({ color: 0x3b2a3e, roughness: 0.44, metalness: 0.22 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xdbeeff });
  const spinneretGlowMat = new THREE.MeshStandardMaterial({
    color: 0x8ea4c8,
    emissive: 0x4b6a9e,
    emissiveIntensity: 0.85,
    roughness: 0.4
  });

  const spiderRoot = new THREE.Group();
  scene.add(spiderRoot);

  // Sculpted Cephalothorax (smooth carapace)
  const cephalo = new THREE.Mesh(new THREE.SphereGeometry(2.15, 16, 12), carapaceMat);
  cephalo.scale.set(1.06, 0.58, 1.32);
  cephalo.position.set(0, 2.35, 1.15);
  cephalo.castShadow = true;
  spiderRoot.add(cephalo);

  // Plump Velvety Widow-Style Abdomen with subtle crimson-indigo dorsal hourglass marking
  const abdPts = [
    new THREE.Vector2(0.01, -3.5),
    new THREE.Vector2(1.45, -3.0),
    new THREE.Vector2(2.85, -1.6),
    new THREE.Vector2(3.15, 0.25),
    new THREE.Vector2(2.45, 2.0),
    new THREE.Vector2(1.05, 2.9),
    new THREE.Vector2(0.01, 3.1)
  ];
  const abdGeo = new THREE.LatheGeometry(abdPts, 20);
  abdGeo.rotateX(Math.PI / 2);
  const abdomen = new THREE.Mesh(abdGeo, abdomenMat);
  abdomen.scale.set(1.04, 0.94, 1.18);
  abdomen.position.set(0, 3.15, -3.45);
  abdomen.castShadow = true;
  spiderRoot.add(abdomen);

  const marking = new THREE.Mesh(
    new THREE.SphereGeometry(0.85, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0x7d1828 })
  );
  marking.scale.set(0.62, 0.22, 1.65);
  marking.position.set(0, 5.75, -3.35);
  spiderRoot.add(marking);

  // Prominent Rear Silk Spinnerets (glowing gently when weaving webs!)
  const spinnerets = [];
  for (const s of [-1, 0, 1]) {
    const sp = new THREE.Mesh(new THREE.ConeGeometry(s === 0 ? 0.24 : 0.30, 1.45, 8), spinneretGlowMat);
    sp.rotation.x = -Math.PI * 0.45;
    sp.rotation.z = s * 0.26;
    sp.position.set(s * 0.56, 2.65, -6.95);
    spiderRoot.add(sp);
    spinnerets.push(sp);
  }

  // 8 Clustered Pale Moonlit Spider Eyes + Tiny Sensory Palps (non-attacking!)
  for (let ei = 0; ei < 4; ei++) {
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(ei === 0 ? 0.19 : 0.12, 8, 8), eyeMat);
      eye.position.set(s * (0.28 + ei * 0.21), 2.65 + (ei % 2) * 0.16, 3.88 - ei * 0.14);
      spiderRoot.add(eye);
    }
  }
  for (const s of [-1, 1]) {
    const feeler = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.14, 1.15, 7), legDarkMat);
    feeler.rotation.x = Math.PI * 0.42;
    feeler.rotation.z = -s * 0.25;
    feeler.position.set(s * 0.72, 2.05, 4.15);
    spiderRoot.add(feeler);
  }

  // ============================================================================
  // ANATOMICAL 8-LEGGED 3-SEGMENT SPIDER IK RIG
  // (Coxa Socket -> High-Arching Femur -> Tibia -> Tapered Tarsus Claw)
  // ============================================================================
  const LEG_COUNT = 8;
  const L1 = 4.25; // Coxa -> High Knee Peak
  const L2 = 5.45; // High Knee Peak -> Ground Foot Tip
  const coxaGeo = new THREE.CylinderGeometry(0.28, 0.24, 1.0, 8);
  const femurGeo = new THREE.CylinderGeometry(0.24, 0.28, 1.0, 8);
  const tibiaGeo = new THREE.CylinderGeometry(0.24, 0.15, 1.0, 8);
  const tarsusGeo = new THREE.CylinderGeometry(0.14, 0.045, 1.0, 7);
  const jointGeo = new THREE.SphereGeometry(0.27, 8, 8);

  const coxaInst = new THREE.InstancedMesh(coxaGeo, carapaceMat, LEG_COUNT);
  const femurInst = new THREE.InstancedMesh(femurGeo, legDarkMat, LEG_COUNT);
  const tibiaInst = new THREE.InstancedMesh(tibiaGeo, legStripeMat, LEG_COUNT);
  const tarsusInst = new THREE.InstancedMesh(tarsusGeo, carapaceMat, LEG_COUNT);
  const kneeInst = new THREE.InstancedMesh(jointGeo, legStripeMat, LEG_COUNT);
  const ankleInst = new THREE.InstancedMesh(jointGeo, carapaceMat, LEG_COUNT);
  for (const im of [coxaInst, femurInst, tibiaInst, tarsusInst, kneeInst, ankleInst]) {
    im.castShadow = true;
    im.frustumCulled = false;
    scene.add(im);
  }

  // Symmetrical natural spider fan angles (from front pair 0 to rear pair 3)
  const LEG_FAN_ANGLES = [1.05, 0.36, -0.36, -1.05];
  const LEG_REACH = [6.9, 6.5, 6.5, 7.2];
  const legs = [];
  for (let i = 0; i < LEG_COUNT; i++) {
    const row = Math.floor(i / 2);
    const side = i % 2 === 0 ? -1 : 1;
    const fan = LEG_FAN_ANGLES[row];
    const reach = LEG_REACH[row];
    // Hip tucked smoothly along cephalothorax rim
    const hipLocalX = side * (1.25 + (row === 1 || row === 2 ? 0.38 : 0.05));
    const hipLocalZ = 2.05 - row * 0.72;
    const fx = Math.cos(fan) * side * reach;
    const fz = Math.sin(fan) * reach + 0.6;
    legs.push({
      row,
      side,
      fan,
      reach,
      hipLocalX,
      hipLocalZ,
      footPos: new THREE.Vector3(fx, 0, fz),
      startPos: new THREE.Vector3(fx, 0, fz),
      targetPos: new THREE.Vector3(fx, 0, fz),
      stepping: false,
      stepT: 0,
      phaseBias: (row + (side > 0 ? 1 : 0)) % 2
    });
  }

  // ============================================================================
  // STRAIGHT-LANE CONVOY + COCOON SILK WRAPS ON WEB-TRAPPED CARS!
  // ============================================================================
  const CAR_COUNT = 6;
  const cars = [];
  const bodyColors = [0xff4b2b, 0x2ec4ff, 0xf2b705, 0x4de88c, 0xc768ff, 0xff8a3d];
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1a1f26, roughness: 0.42, metalness: 0.88 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x6ea6cc, roughness: 0.16, metalness: 0.7, emissive: 0x0a1e2e });
  const tireGeo = new THREE.CylinderGeometry(0.76, 0.76, 0.62, 12);
  tireGeo.rotateZ(Math.PI / 2);

  for (let i = 0; i < CAR_COUNT; i++) {
    const g = new THREE.Group();
    const paintMat = new THREE.MeshStandardMaterial({ color: bodyColors[i % bodyColors.length], roughness: 0.32, metalness: 0.72 });
    const hull = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.5, 5.2, 6), paintMat);
    hull.rotation.x = Math.PI / 2;
    hull.scale.set(1.18, 0.56, 1.0);
    hull.position.y = 1.02;
    hull.castShadow = true;
    g.add(hull);

    const cab = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 1.15, 2.4, 6), glassMat);
    cab.rotation.x = Math.PI / 2;
    cab.scale.set(1.1, 0.68, 1.0);
    cab.position.set(0, 1.48, -0.2);
    g.add(cab);

    // Headlight beams cutting into the eerie dark mist!
    for (const sx of [-0.9, 0.9]) {
      const hl = new THREE.Mesh(new THREE.SphereGeometry(0.24, 6, 6), new THREE.MeshBasicMaterial({ color: 0xeaf4ff }));
      hl.position.set(sx, 0.96, 2.65);
      g.add(hl);
    }

    const wheels = [];
    for (const wx of [-1.42, 1.42]) {
      for (const wz of [1.65, -1.65]) {
        const w = new THREE.Mesh(tireGeo, darkMetal);
        w.position.set(wx, 0.76, wz);
        w.castShadow = true;
        g.add(w);
        wheels.push(w);
      }
    }

    // Visible 3D Silk Web Cocoon Net that wraps around the car when trapped in a spider web!
    const cocoonWrap = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.85, 1)),
      new THREE.LineBasicMaterial({ color: 0xe6f0ff, transparent: true, opacity: 0.85 })
    );
    cocoonWrap.scale.set(1.05, 0.72, 1.55);
    cocoonWrap.position.y = 1.15;
    cocoonWrap.visible = false;
    g.add(cocoonWrap);

    scene.add(g);
    const laneX = ((i % 3) - 1) * 11.5;
    const z0 = i === 0 ? 0 : -14 + i * 16;
    cars.push({
      id: i,
      group: g,
      wheels,
      cocoonWrap,
      pos: new THREE.Vector3(laneX, heightAt(laneX, z0) + 0.12, z0),
      vel: new THREE.Vector3(0, 0, 27),
      forward: new THREE.Vector3(0, 0, 1),
      baseSpeed: 30 + (i % 2) * 2.5,
      currentSpeed: 30,
      laneGoalX: laneX,
      webTrapTimer: 0,
      cocoonLevel: 0,
      trapLabel: ""
    });
  }

  let simTime = 0;
  let yaw = 0;
  let spiderState = "weaving"; // "weavestep" | "weaving" | "chasing"
  let stateTimer = 1.8;
  let activeBuildWeb = webs[0];
  let castCooldown = 1.0;
  let weaveCooldown = 2.6;
  let totalWebsWoven = 1;
  let totalWebTraps = 0;
  let totalWebSlowHits = 0;
  let totalChases = 0;

  const spiderPos = new THREE.Vector3(0, heightAt(0, 48), 48);
  // Seed initial leg world positions cleanly around spiderPos
  for (const leg of legs) {
    leg.footPos.set(
      spiderPos.x + Math.cos(leg.fan) * leg.side * leg.reach,
      heightAt(spiderPos.x, spiderPos.z),
      spiderPos.z + Math.sin(leg.fan) * leg.reach + 0.6
    );
    leg.startPos.copy(leg.footPos);
    leg.targetPos.copy(leg.footPos);
  }

  const dummy = new THREE.Object3D();
  const _fwd = new THREE.Vector3();
  const _right = new THREE.Vector3();
  const _up = new THREE.Vector3(0, 1, 0);
  const _hip = new THREE.Vector3();
  const _coxaEnd = new THREE.Vector3();
  const _ideal = new THREE.Vector3();
  const _pole = new THREE.Vector3();
  const _knee = new THREE.Vector3();
  const _end = new THREE.Vector3();
  const _ankle = new THREE.Vector3();
  const _spinneretWorld = new THREE.Vector3();

  function castWebBolt(fromPos, targetPos, speedMult) {
    const b = webBolts[boltCursor];
    boltCursor = (boltCursor + 1) % WEB_BOLT_COUNT;
    b.active = true;
    b.pos.copy(fromPos);
    const dist = fromPos.distanceTo(targetPos);
    const tFlight = THREE.MathUtils.clamp(dist / (38 * speedMult), 0.35, 1.3);
    const grav = 20;
    b.vel.set(
      (targetPos.x - fromPos.x) / tFlight,
      (targetPos.y + 0.8 - fromPos.y + 0.5 * grav * tFlight * tFlight) / tFlight,
      (targetPos.z - fromPos.z) / tFlight
    );
    b.life = tFlight + 0.5;
    b.mesh.visible = true;
    b.mesh.position.copy(b.pos);
    b.mesh.scale.setScalar(0.32);
  }

  function startBuildingWebAhead(playerZ) {
    // Pick the web closest behind or furthest ahead to weave a brand new trap right in front of the convoy!
    let chosen = webs[0];
    for (const w of webs) {
      if (w.z < playerZ - 20) { chosen = w; break; }
      if (w.z > chosen.z) chosen = w;
    }
    const newZ = playerZ + 52 + rng() * 34;
    const newX = (rng() - 0.5) * 32;
    chosen.x = newX;
    chosen.z = newZ;
    chosen.buildProgress = 0.05;
    chosen.snagCar = null;
    chosen.snagTimer = 0;
    chosen.grp.position.set(newX, heightAt(newX, newZ), newZ);
    chosen.grp.rotation.y = (rng() - 0.5) * 0.4;
    activeBuildWeb = chosen;
    spiderState = "weaving";
    stateTimer = 1.65;
    totalWebsWoven++;
  }

  function update(dt, params, targetOverride, driveInput = null) {
    const speedMult = params.speed ?? 1.0;
    const webDensity = params.webDensity ?? 1.0;
    const silkDrag = params.silkDrag ?? 1.0;
    simTime += dt;
    if (castCooldown > 0) castCooldown -= dt;
    if (weaveCooldown > 0) weaveCooldown -= dt;
    stateTimer -= dt;

    const playerCar = cars[0];
    const pZ = playerCar.pos.z;

    // 1. Update Straight-Lane Dark Convoy (Car #1 Player + 5 AI Cars)
    for (let i = 0; i < cars.length; i++) {
      const c = cars[i];
      if (c.webTrapTimer > 0) {
        c.webTrapTimer -= dt;
        if (c.webTrapTimer <= 0) {
          c.cocoonLevel = 0;
          c.trapLabel = "";
        }
      }

      const slowMult = c.webTrapTimer > 0 ? Math.max(0.24, 0.45 - c.cocoonLevel * 0.10) : 1.0;
      let targetSpd = c.baseSpeed * speedMult * slowMult;
      let vx = 0;

      if (i === 0 && driveInput && (driveInput.throttle !== 0 || driveInput.steer !== 0)) {
        if (driveInput.throttle > 0) targetSpd *= 1.18;
        if (driveInput.throttle < 0) targetSpd *= 0.45;
        // Screen-left is +X, Screen-right is -X when camera is behind looking +Z
        vx = -driveInput.steer * 22.0 * Math.max(0.25, slowMult);
      } else {
        // AI gently drifts between lanes trying to dodge visible woven orb-webs ahead
        let avoidX = 0;
        for (const w of webs) {
          const dz = w.z - c.pos.z;
          const dx = w.x - c.pos.x;
          if (dz > 0 && dz < 32 && Math.abs(dx) < 8.5) {
            avoidX += (dx >= 0 ? -1 : 1) * 16.0;
          }
        }
        const goalX = THREE.MathUtils.clamp(c.laneGoalX + avoidX * 0.45, -19.5, 19.5);
        vx = THREE.MathUtils.clamp((goalX - c.pos.x) * 2.4, -14, 14) * Math.max(0.2, slowMult);
        if (i > 0) {
          // Keep AI convoy clustered around the player's dark road window
          if (c.pos.z < pZ - 26) c.pos.z = pZ + 96;
          if (c.pos.z > pZ + 120) c.pos.z = pZ + 12;
        }
      }

      c.currentSpeed += (targetSpd - c.currentSpeed) * Math.min(1, dt * 6.5);
      c.pos.x = THREE.MathUtils.clamp(c.pos.x + vx * dt, -20.5, 20.5);
      c.pos.z += c.currentSpeed * dt;
      c.pos.y = heightAt(c.pos.x, c.pos.z) + 0.12;
      c.vel.set(vx, 0, c.currentSpeed);
      c.forward.set(vx * 0.04, 0, 1).normalize();

      c.group.position.copy(c.pos);
      c.group.lookAt(c.pos.x + c.forward.x * 6, c.pos.y, c.pos.z + c.forward.z * 6);
      if (c.webTrapTimer <= 0) {
        for (const w of c.wheels) w.rotation.x += c.currentSpeed * dt * 1.35;
      }
      c.cocoonWrap.visible = c.webTrapTimer > 0;
      if (c.cocoonWrap.visible) {
        c.cocoonWrap.rotation.y = simTime * 1.4;
        c.cocoonWrap.scale.set(
          1.05 + c.cocoonLevel * 0.18,
          0.72 + c.cocoonLevel * 0.14,
          1.55 + c.cocoonLevel * 0.16
        );
      }
    }

    // Recycle ground, deadwood trees & moonlight continuously along +Z
    groundMesh.position.z = Math.floor(pZ / 20) * 20 + 60;
    eerieLight.position.set(spiderPos.x, spiderPos.y + 11, spiderPos.z);

    for (const rp of roadsideProps) {
      if (rp.z < pZ - 48) {
        rp.z += PROP_COUNT * 8.5;
        rp.grp.position.set(rp.x, heightAt(rp.x, rp.z) - 0.4, rp.z);
      }
    }

    for (let i = 0; i < SPORE_COUNT; i++) {
      const sp = spores[i];
      if (sp.z < pZ - 30) sp.z += 260;
      dummy.position.set(
        sp.x + Math.sin(simTime * 0.9 + sp.phase) * 1.6,
        sp.y + Math.cos(simTime * 1.1 + sp.phase) * 0.7,
        sp.z
      );
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(0.8 + 0.4 * Math.sin(simTime * 2 + sp.phase));
      dummy.updateMatrix();
      sporeInst.setMatrixAt(i, dummy.matrix);
    }
    sporeInst.instanceMatrix.needsUpdate = true;

    // 2. Update Realistic Orb-Web Traps & Recycle Behind Player
    let trappedCar = null;
    for (let wi = 0; wi < WEB_COUNT; wi++) {
      const w = webs[wi];
      if (w.z < pZ - 36 && w !== activeBuildWeb) {
        w.z = pZ + 220 + rng() * 90;
        w.x = ((wi % 3) - 1) * 11.5 + (rng() - 0.5) * 6.0;
        w.buildProgress = 1.0;
        w.snagCar = null;
        w.snagTimer = 0;
        w.grp.position.set(w.x, heightAt(w.x, w.z), w.z);
      }

      if (w.buildProgress < 1.0) {
        w.buildProgress = Math.min(1.0, w.buildProgress + dt * 1.1 * speedMult);
      }
      const drawCount = Math.max(2, Math.floor(totalWebVerts * w.buildProgress));
      w.webLine.geometry.setDrawRange(0, drawCount);
      w.floorWeb.geometry.setDrawRange(0, drawCount);

      if (w.snagTimer > 0) {
        w.snagTimer -= dt;
        if (w.snagTimer <= 0) w.snagCar = null;
      }

      // Any car driving into a woven orb-web gets snared & wrapped in sticky silk!
      if (w.buildProgress > 0.45) {
        for (const c of cars) {
          if (Math.hypot(c.pos.x - w.x, c.pos.z - w.z) < 7.2) {
            if (c.webTrapTimer <= 0.05) {
              totalWebTraps++;
              totalWebSlowHits++;
            }
            c.webTrapTimer = Math.max(c.webTrapTimer, 2.4 * silkDrag);
            c.cocoonLevel = Math.min(2, c.cocoonLevel + 0.65 * dt);
            c.trapLabel = "WEB TRAPPED";
            w.snagCar = c;
            w.snagTimer = 1.4;
          }
        }
      }

      // Elastic web stretching when a car is tangled in it
      if (w.snagCar) {
        const stretchZ = THREE.MathUtils.clamp((w.snagCar.pos.z - w.z) * 0.25, -0.5, 2.5);
        w.webLine.scale.set(1.0 + Math.abs(stretchZ) * 0.05, 1.0, 1.0 + Math.abs(stretchZ) * 0.3);
      } else {
        w.webLine.scale.set(1, 1, 1);
      }
    }

    // Find any currently web-trapped car so the spider can chase & cocoon it!
    for (const c of cars) {
      if (c.webTrapTimer > 0.2) {
        trappedCar = c;
        break;
      }
    }

    // 3. Spider Behavior State Machine: Weave Orb-Webs -> Cast Web-Nets -> Chase Web-Trapped Prey!
    if (weaveCooldown <= 0 && spiderState !== "weaving") {
      weaveCooldown = 3.2 / Math.max(0.5, webDensity);
      startBuildingWebAhead(pZ);
    } else if (trappedCar && spiderState !== "chasing" && spiderState !== "weaving") {
      spiderState = "chasing";
      stateTimer = 2.0;
      totalChases++;
    } else if (stateTimer <= 0) {
      if (spiderState === "weavestep") {
        weaveCooldown = 3.2 / Math.max(0.5, webDensity);
        startBuildingWebAhead(pZ);
      } else {
        spiderState = trappedCar ? "chasing" : "weavestep";
        if (spiderState === "chasing") totalChases++;
        stateTimer = 1.6 / Math.max(0.5, webDensity);
      }
    }

    let goalX = Math.sin(simTime * 0.9) * 15.0;
    let goalZ = pZ + 52.0;
    let chaseSpd = 24.0 * speedMult;
    let aimFaceX = goalX;
    let aimFaceZ = goalZ;

    if (targetOverride) {
      goalX = targetOverride.x;
      goalZ = targetOverride.z;
      aimFaceX = goalX;
      aimFaceZ = goalZ;
    } else if (spiderState === "chasing" && trappedCar) {
      // Sprint directly after the web-trapped car and spin extra cocoon silk around it (NO pincers!)
      goalX = trappedCar.pos.x;
      goalZ = trappedCar.pos.z + 5.5;
      aimFaceX = trappedCar.pos.x;
      aimFaceZ = trappedCar.pos.z;
      chaseSpd = 34.0 * speedMult;
      if (spiderPos.distanceTo(trappedCar.pos) < 12.0) {
        trappedCar.cocoonLevel = Math.min(2.5, trappedCar.cocoonLevel + dt * 1.8);
        trappedCar.webTrapTimer = Math.max(trappedCar.webTrapTimer, 1.8 * silkDrag);
        trappedCar.trapLabel = "COCOONED";
      }
    } else if (spiderState === "weaving" && activeBuildWeb) {
      // Skitter across the web frame while turning spinnerets toward the web being spun!
      goalX = activeBuildWeb.x + Math.sin(simTime * 5.2) * 8.5;
      goalZ = activeBuildWeb.z + 4.5;
      // Face away from the web so rear spinnerets visibly shoot silk into the web!
      aimFaceX = spiderPos.x + (spiderPos.x - activeBuildWeb.x);
      aimFaceZ = spiderPos.z + 10.0;
      chaseSpd = 26.0 * speedMult;
    } else {
      // Prowl ahead of the convoy along the straight dark lane and cast sticky web-nets!
      const aheadZ = pZ + 54.0 + Math.sin(simTime * 0.7) * 14.0;
      goalX = Math.sin(simTime * 1.1) * 14.0;
      goalZ = aheadZ;
      aimFaceX = goalX;
      aimFaceZ = pZ; // Glance back toward incoming convoy while weaving!
      if (castCooldown <= 0) {
        castCooldown = 1.35 / Math.max(0.5, webDensity);
        const targetCar = cars[Math.floor(rng() * cars.length)];
        const aimPt = new THREE.Vector3(
          targetCar.pos.x,
          heightAt(targetCar.pos.x, targetCar.pos.z + 24),
          targetCar.pos.z + 24
        );
        _spinneretWorld.set(0, 2.7, -6.9).applyMatrix4(spiderRoot.matrixWorld);
        castWebBolt(_spinneretWorld, aimPt, speedMult);
      }
    }

    // Keep spider smoothly ahead of playerZ if player drives past fast
    if (spiderPos.z < pZ + 10 && spiderState !== "chasing") {
      spiderPos.z += 38 * speedMult * dt;
    }

    const dxGoal = goalX - spiderPos.x;
    const dzGoal = goalZ - spiderPos.z;
    const dGoal = Math.hypot(dxGoal, dzGoal);
    if (dGoal > 0.5) {
      const step = Math.min(dGoal, chaseSpd * dt);
      spiderPos.x += (dxGoal / dGoal) * step;
      spiderPos.z += (dzGoal / dGoal) * step;
    }
    spiderPos.x = THREE.MathUtils.clamp(spiderPos.x, -21, 21);
    spiderPos.y = heightAt(spiderPos.x, spiderPos.z);

    const desiredYaw = Math.atan2(aimFaceX - spiderPos.x, aimFaceZ - spiderPos.z);
    let dyaw = desiredYaw - yaw;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;
    yaw += THREE.MathUtils.clamp(dyaw, -4.2 * speedMult * dt, 4.2 * speedMult * dt);

    spiderRoot.position.copy(spiderPos);
    spiderRoot.rotation.set(0, yaw, 0);
    spiderRoot.updateMatrixWorld(true);

    _fwd.set(Math.sin(yaw), 0, Math.cos(yaw)).normalize();
    _right.set(_fwd.z, 0, -_fwd.x);

    // Draw gleaming silk strand from spider's rear spinnerets to active web / cocooned car!
    _spinneretWorld.set(0, 2.7, -6.95).applyMatrix4(spiderRoot.matrixWorld);
    const wPos = weaverGeo.attributes.position.array;
    if (spiderState === "weaving" && activeBuildWeb) {
      weaverLine.visible = true;
      wPos[0] = _spinneretWorld.x; wPos[1] = _spinneretWorld.y; wPos[2] = _spinneretWorld.z;
      wPos[3] = activeBuildWeb.x;  wPos[4] = activeBuildWeb.grp.position.y + 4.2; wPos[5] = activeBuildWeb.z;
      wPos[6] = _spinneretWorld.x; wPos[7] = _spinneretWorld.y; wPos[8] = _spinneretWorld.z;
      wPos[9] = activeBuildWeb.x - 5.5; wPos[10] = activeBuildWeb.grp.position.y + 2.0; wPos[11] = activeBuildWeb.z;
    } else if (spiderState === "chasing" && trappedCar) {
      weaverLine.visible = true;
      wPos[0] = _spinneretWorld.x; wPos[1] = _spinneretWorld.y; wPos[2] = _spinneretWorld.z;
      wPos[3] = trappedCar.pos.x;  wPos[4] = trappedCar.pos.y + 1.2; wPos[5] = trappedCar.pos.z;
      wPos[6] = _spinneretWorld.x; wPos[7] = _spinneretWorld.y; wPos[8] = _spinneretWorld.z;
      wPos[9] = trappedCar.pos.x + 1.4; wPos[10] = trappedCar.pos.y + 0.9; wPos[11] = trappedCar.pos.z - 1.5;
    } else {
      weaverLine.visible = false;
    }
    weaverGeo.attributes.position.needsUpdate = true;

    // Update Cast Sticky Silk Web-Nets (Bolts) flying onto the road!
    for (const b of webBolts) {
      if (!b.active) continue;
      b.life -= dt;
      b.vel.y -= 20 * dt;
      b.pos.addScaledVector(b.vel, dt);
      b.mesh.position.copy(b.pos);
      b.mesh.rotation.y += dt * 4.5;
      b.mesh.rotation.x += dt * 2.5;
      const expand = Math.min(0.85, 0.32 + (1.4 - b.life) * 0.45);
      b.mesh.scale.setScalar(expand);

      for (const c of cars) {
        if (b.pos.distanceTo(c.pos) < 6.4) {
          if (c.webTrapTimer <= 0.05) {
            totalWebTraps++;
            totalWebSlowHits++;
          }
          c.webTrapTimer = Math.max(c.webTrapTimer, 2.2 * silkDrag);
          c.cocoonLevel = Math.min(2, c.cocoonLevel + 0.7);
          c.trapLabel = "WEB SNARED";
          b.active = false;
          b.mesh.visible = false;
          break;
        }
      }
      if (b.active && (b.pos.y < heightAt(b.pos.x, b.pos.z) + 0.25 || b.life <= 0)) {
        b.active = false;
        b.mesh.visible = false;
      }
    }

    // 4. Anatomical 8-Legged 3-Segment Spider IK Rig (Zero Odd Bowing!)
    for (let li = 0; li < LEG_COUNT; li++) {
      const leg = legs[li];
      const partner = legs[li ^ 1];
      _hip.set(leg.hipLocalX, 1.95, leg.hipLocalZ).applyMatrix4(spiderRoot.matrixWorld);

      // Short coxa/trochanter joint extending outward and slightly up from carapace
      const dirX = Math.cos(leg.fan) * leg.side;
      const dirZ = Math.sin(leg.fan);
      _coxaEnd
        .copy(_hip)
        .addScaledVector(_right, dirX * 1.15)
        .addScaledVector(_fwd, dirZ * 0.95)
        .addScaledVector(_up, 0.38);

      _ideal
        .copy(spiderPos)
        .addScaledVector(_right, dirX * leg.reach)
        .addScaledVector(_fwd, dirZ * leg.reach + 0.45);
      _ideal.y = heightAt(_ideal.x, _ideal.z);

      if (!leg.stepping) {
        const d = Math.hypot(leg.footPos.x - _ideal.x, leg.footPos.z - _ideal.z);
        const gate = ((Math.floor(simTime * 7.2) + leg.phaseBias) % 2) === 0;
        if (d > 2.0 && (!partner.stepping || d > 3.2) && gate) {
          leg.stepping = true;
          leg.stepT = 0;
          leg.startPos.copy(leg.footPos);
          leg.targetPos.copy(_ideal);
        }
      }
      if (leg.stepping) {
        leg.stepT += dt * 8.5 * speedMult;
        if (leg.stepT >= 1) {
          leg.stepping = false;
          leg.footPos.copy(leg.targetPos);
        } else {
          leg.footPos.lerpVectors(leg.startPos, leg.targetPos, leg.stepT);
          leg.footPos.y += Math.sin(leg.stepT * Math.PI) * 1.65;
        }
      }

      // True arachnid high-arched knee peak pointing UP & outward radially!
      _pole
        .copy(_up).multiplyScalar(0.92)
        .addScaledVector(_right, dirX * 0.36)
        .addScaledVector(_fwd, dirZ * 0.36)
        .normalize();
      solve2BoneIK(_coxaEnd, leg.footPos, L1, L2, _pole, _knee, _end);

      // Split lower limb into Tibia (62%) + outward-angled Tarsus claw tip (38%)
      _ankle.lerpVectors(_knee, _end, 0.62);
      _ankle.addScaledVector(_right, dirX * 0.32).addScaledVector(_fwd, dirZ * 0.32).addScaledVector(_up, 0.25);

      setBoneInstanceMatrix(coxaInst, li, _hip, _coxaEnd, 1.0);
      setBoneInstanceMatrix(femurInst, li, _coxaEnd, _knee, 1.0);
      setBoneInstanceMatrix(tibiaInst, li, _knee, _ankle, 1.0);
      setBoneInstanceMatrix(tarsusInst, li, _ankle, _end, 1.0);

      dummy.position.copy(_knee);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1.0);
      dummy.updateMatrix();
      kneeInst.setMatrixAt(li, dummy.matrix);

      dummy.position.copy(_ankle);
      dummy.scale.setScalar(0.76);
      dummy.updateMatrix();
      ankleInst.setMatrixAt(li, dummy.matrix);
    }
    coxaInst.instanceMatrix.needsUpdate = true;
    femurInst.instanceMatrix.needsUpdate = true;
    tibiaInst.instanceMatrix.needsUpdate = true;
    tarsusInst.instanceMatrix.needsUpdate = true;
    kneeInst.instanceMatrix.needsUpdate = true;
    ankleInst.instanceMatrix.needsUpdate = true;

    sky.material.uniforms.uTime.value = simTime;

    const slowedNow = cars.filter(c => c.webTrapTimer > 0).length;
    return {
      status: spiderState === "chasing"
        ? "Chasing Web-Trapped Prey — Wrapping Silk Cocoon!"
        : spiderState === "weaving"
        ? "Spider Weaving Realistic Orb-Web Across Dark Lane!"
        : "Casting Sticky Silk Nets in Dark Deadwood Corridor",
      metrics: [
        ["Spider Mode", spiderState === "chasing" ? "CHASING PREY" : spiderState === "weaving" ? "WEAVING WEB" : "CASTING SILK"],
        ["Web-Slowed Cars", `${slowedNow} (${totalWebSlowHits} hits)`],
        ["Webs Built / Traps", `${totalWebsWoven} / ${totalWebTraps}`],
        ["Runner Dist", `${Math.round(pZ)} m`]
      ],
      carSummaries: cars.map(c => ({
        id: c.id + 1,
        pct: Math.round((c.currentSpeed / c.baseSpeed) * 100),
        state: c.webTrapTimer > 0 ? (c.trapLabel || "WEB TRAPPED") : "RACING"
      })),
      focus: playerCar.pos.clone().add(new THREE.Vector3(0, 2.2, 8.0)),
      leadCar: playerCar,
      anchor: playerCar.pos.clone().add(new THREE.Vector3(0, 5.2, -13.0)),
      debugSpider: {
        legCount: LEG_COUNT,
        legSegmentsPerLeg: 4,
        pincerAttacks: 0,
        webCount: WEB_COUNT,
        totalWebsWoven,
        totalWebTraps,
        totalChases,
        playerZ: pZ
      }
    };
  }

  return {
    meta: {
      id: "spider",
      name: "13 · Funnel-Web & Giant Spider",
      subtitle: "Eerie Dark Straight Lane · Web-Weaving Spider Trapping & Chasing Prey",
      environmentName: "Eerie Midnight Deadwood Corridor & Silk Webs",
      howItWorks: "Drive down a dark fog-shrouded straight lane while a giant 8-legged spider weaves realistic orb-webs across the road, casts sticky silk nets, and chases web-trapped prey to wrap them in silk—no pincers!",
      actionLabel: "Weave & Cast Web-Trap (Space)",
      defaultCamMode: "drive",
      controls: [
        { key: "speed", label: "Runner Speed", min: 0.3, max: 2.0, step: 0.05, default: 1.0, unit: "x" },
        { key: "webDensity", label: "Web-Weaving Rate", min: 0.4, max: 2.2, step: 0.1, default: 1.0, unit: "x" },
        { key: "silkDrag", label: "Web Stickiness", min: 0.4, max: 2.2, step: 0.1, default: 1.0, unit: "x" }
      ],
      defaultCamera: { offset: new THREE.Vector3(0, 4.8, -12.5), lookOffset: new THREE.Vector3(0, 2.2, 8.0) }
    },
    scene,
    heightAt,
    update,
    onTriggerAction: () => {
      startBuildingWebAhead(cars[0].pos.z);
    },
    getSamplePoints: () => [spiderPos],
    dispose: () => {
      groundGeo.dispose();
      groundMesh.material.dispose();
    }
  };
}
