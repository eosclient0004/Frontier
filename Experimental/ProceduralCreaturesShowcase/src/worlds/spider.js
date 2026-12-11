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
  scene.fog = new THREE.FogExp2(0x060912, 0.0082);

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

  scene.add(new THREE.HemisphereLight(0x5a76a6, 0x0b0e14, 1.15));
  const moon = new THREE.DirectionalLight(0xaecbff, 2.3);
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

  const eerieLight = new THREE.PointLight(0x8cb8ff, 2.8, 105, 1.35);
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

  // Twisted Dark Deadwood Trees framing the eerie straight corridor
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

  // Drifting eerie mist spores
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
  // REALISTIC LEG-CONSTRUCTED ORB-WEBS (Built Step-by-Step Along Spider's Real
  // Frame -> Spokes -> Auxiliary Spiral -> Capture Spiral Path!)
  // ============================================================================
  const WEB_SPOKES = 12;
  const WEB_RINGS = 7;
  const WEB_RADIUS = 7.4;
  const HUB_Y = 5.0;

  /**
   * Computes the continuous 3D path & exact silk segments a real orb-weaver spider
   * walks in local web space (X across lane, Y vertical up the stakes, Z=0 plane).
   * Each step has { walkFrom, walkTo, segs: [[ax,ay,az, bx,by,bz], ...], stage }.
   */
  function generateSpiderBuildPlan() {
    const steps = [];
    const hub = [0, HUB_Y, 0];
    const rimPt = (s, rad = WEB_RADIUS) => {
      const a = (s / WEB_SPOKES) * Math.PI * 2 + 0.12;
      return [Math.cos(a) * rad, HUB_Y + Math.sin(a) * rad, 0];
    };

    // 1. Climb left deadwood stake -> cross top bridge -> down right stake -> bottom frame -> hub
    const topL = [-8.1, 10.6, 0];
    const topR = [8.1, 10.6, 0];
    const botR = [8.1, 1.0, 0];
    const botL = [-8.1, 1.0, 0];
    steps.push({ from: [-8.1, 0.8, 0], to: topL, segs: [], stage: "FRAME" });
    steps.push({ from: topL, to: topR, segs: [[...topL, ...topR]], stage: "FRAME" });
    steps.push({ from: topR, to: botR, segs: [[...topR, ...botR]], stage: "FRAME" });
    steps.push({ from: botR, to: botL, segs: [[...botR, ...botL]], stage: "FRAME" });
    steps.push({ from: botL, to: topL, segs: [[...botL, ...topL]], stage: "FRAME" });
    steps.push({ from: topL, to: hub, segs: [[...topL, ...hub]], stage: "SPOKES" });

    // 2. Radial Spokes: walk hub -> outer rim -> step to next spoke anchor -> walk back to hub
    for (let s = 0; s < WEB_SPOKES; s += 2) {
      const pA = rimPt(s, WEB_RADIUS * 1.06);
      const pB = rimPt((s + 1) % WEB_SPOKES, WEB_RADIUS * 1.06);
      steps.push({ from: hub, to: pA, segs: [[...hub, ...pA]], stage: "SPOKES" });
      steps.push({ from: pA, to: pB, segs: [[...pA, ...pB]], stage: "SPOKES" });
      steps.push({ from: pB, to: hub, segs: [[...pB, ...hub]], stage: "SPOKES" });
    }
    // Anchor spokes to outer frame corners
    steps.push({ from: hub, to: topR, segs: [[...hub, ...topR]], stage: "SPOKES" });
    steps.push({ from: topR, to: rimPt(0, WEB_RADIUS), segs: [[...topR, ...rimPt(0, WEB_RADIUS)]], stage: "SPIRAL" });

    // 3. Capture Spiral: Spider walks outer ring -> inner ring spoke-by-spoke,
    //    pinning each catenary-sagging silk strand between adjacent radial spokes!
    for (let rg = WEB_RINGS; rg >= 1; rg--) {
      const r0 = (rg / WEB_RINGS) * WEB_RADIUS;
      const r1 = ((rg - 0.12) / WEB_RINGS) * WEB_RADIUS;
      for (let s = 0; s < WEB_SPOKES; s++) {
        const a0 = (s / WEB_SPOKES) * Math.PI * 2 + 0.12;
        const a1 = ((s + 1) / WEB_SPOKES) * Math.PI * 2 + 0.12;
        const am = (a0 + a1) * 0.5;
        const sagR = ((r0 + r1) * 0.5) * 0.90;
        const p0 = [Math.cos(a0) * r0, HUB_Y + Math.sin(a0) * r0, 0];
        const pm = [Math.cos(am) * sagR, HUB_Y + Math.sin(am) * sagR, 0];
        const p1 = [Math.cos(a1) * r1, HUB_Y + Math.sin(a1) * r1, 0];
        steps.push({
          from: p0,
          to: p1,
          segs: [[...p0, ...pm], [...pm, ...p1]],
          stage: "CAPTURE SPIRAL",
          nextAnchor: rimPt((s + 1) % WEB_SPOKES, Math.min(WEB_RADIUS, r1 + 1.0))
        });
      }
    }
    return steps;
  }

  const BUILD_PLAN = generateSpiderBuildPlan();
  const MAX_WEB_FLOATS = BUILD_PLAN.reduce((acc, st) => acc + st.segs.length * 6, 0);

  const silkLineMat = new THREE.LineBasicMaterial({
    color: 0xe2ecff,
    transparent: true,
    opacity: 0.78
  });

  const WEB_COUNT = 10;
  const webs = [];
  for (let i = 0; i < WEB_COUNT; i++) {
    const grp = new THREE.Group();
    const posBuf = new Float32Array(MAX_WEB_FLOATS);
    let cursor = 0;
    for (const st of BUILD_PLAN) {
      for (const seg of st.segs) {
        for (let k = 0; k < 6; k++) posBuf[cursor++] = seg[k];
      }
    }
    const webGeo = new THREE.BufferGeometry();
    webGeo.setAttribute("position", new THREE.BufferAttribute(posBuf, 3));

    const webLine = new THREE.LineSegments(webGeo, silkLineMat.clone());
    grp.add(webLine);

    // Deadwood support stakes anchored firmly into the corridor sides
    for (const ps of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.62, 11.4, 7), deadwoodMat);
      post.position.set(ps * 8.4, 5.5, 0);
      post.rotation.z = ps * -0.05;
      post.castShadow = true;
      grp.add(post);
    }

    const wx = ((i % 3) - 1) * 11.5 + (rng() - 0.5) * 4.0;
    const wz = 48 + i * 36;
    grp.position.set(wx, heightAt(wx, wz), wz);
    grp.rotation.y = (rng() - 0.5) * 0.35;
    scene.add(grp);

    // Count cumulative vertex index after each step in BUILD_PLAN
    const stepVertEnd = [];
    let vAcc = 0;
    for (const st of BUILD_PLAN) {
      vAcc += st.segs.length * 2;
      stepVertEnd.push(vAcc);
    }

    // Start Web #0 mid-spiral so user immediately sees spider climbing & spinning capture spiral with its legs!
    const initStep = i === 0 ? Math.floor(BUILD_PLAN.length * 0.52) : (i % 3 === 1 ? 2 : BUILD_PLAN.length - 1);
    const initVerts = stepVertEnd[initStep];
    webGeo.setDrawRange(0, initVerts);

    webs.push({
      grp,
      webLine,
      stepVertEnd,
      currentStep: initStep,
      stepProgress: 0,
      isComplete: initStep >= BUILD_PLAN.length - 1,
      x: wx,
      z: wz,
      snagCar: null,
      snagTimer: 0
    });
  }

  // Short live silk strand being pulled by the hind leg from the spider's spinneret to the spoke being pinned!
  const activeThreadGeo = new THREE.BufferGeometry();
  activeThreadGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(12), 3));
  const activeThreadLine = new THREE.LineSegments(
    activeThreadGeo,
    new THREE.LineBasicMaterial({ color: 0xf5f9ff, transparent: true, opacity: 0.95 })
  );
  activeThreadLine.frustumCulled = false;
  scene.add(activeThreadLine);

  // ============================================================================
  // EERIE GIANT SPIDER (NO Attack Pincers, NO Web Shooting!
  // 8 Anatomical 4-Segment IK Legs That Physically Climb Webs, Grip Spokes &
  // Comb Silk From Spinnerets Onto Threads!)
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

  // Scaled nicely so it can visibly climb up & across the 16m-wide vertical orb-web frame!
  const cephalo = new THREE.Mesh(new THREE.SphereGeometry(1.45, 16, 12), carapaceMat);
  cephalo.scale.set(1.06, 0.58, 1.32);
  cephalo.position.set(0, 1.6, 0.8);
  cephalo.castShadow = true;
  spiderRoot.add(cephalo);

  const abdPts = [
    new THREE.Vector2(0.01, -2.4),
    new THREE.Vector2(1.0, -2.05),
    new THREE.Vector2(1.95, -1.1),
    new THREE.Vector2(2.15, 0.18),
    new THREE.Vector2(1.65, 1.38),
    new THREE.Vector2(0.72, 2.0),
    new THREE.Vector2(0.01, 2.15)
  ];
  const abdGeo = new THREE.LatheGeometry(abdPts, 20);
  abdGeo.rotateX(Math.PI / 2);
  const abdomen = new THREE.Mesh(abdGeo, abdomenMat);
  abdomen.scale.set(1.04, 0.94, 1.18);
  abdomen.position.set(0, 2.15, -2.35);
  abdomen.castShadow = true;
  spiderRoot.add(abdomen);

  const marking = new THREE.Mesh(
    new THREE.SphereGeometry(0.60, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0x7d1828 })
  );
  marking.scale.set(0.62, 0.22, 1.65);
  marking.position.set(0, 3.92, -2.25);
  spiderRoot.add(marking);

  for (const s of [-1, 0, 1]) {
    const sp = new THREE.Mesh(new THREE.ConeGeometry(s === 0 ? 0.18 : 0.22, 1.05, 8), spinneretGlowMat);
    sp.rotation.x = -Math.PI * 0.45;
    sp.rotation.z = s * 0.26;
    sp.position.set(s * 0.38, 1.85, -4.75);
    spiderRoot.add(sp);
  }

  for (let ei = 0; ei < 4; ei++) {
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(ei === 0 ? 0.13 : 0.08, 8, 8), eyeMat);
      eye.position.set(s * (0.20 + ei * 0.15), 1.82 + (ei % 2) * 0.11, 2.65 - ei * 0.10);
      spiderRoot.add(eye);
    }
  }
  for (const s of [-1, 1]) {
    const feeler = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.10, 0.8, 7), legDarkMat);
    feeler.rotation.x = Math.PI * 0.42;
    feeler.rotation.z = -s * 0.25;
    feeler.position.set(s * 0.50, 1.42, 2.85);
    spiderRoot.add(feeler);
  }

  // 8 Anatomical 4-Segment IK Legs (Coxa -> High-Arched Femur -> Tibia -> Tarsus)
  const LEG_COUNT = 8;
  const L1 = 2.95;
  const L2 = 3.85;
  const coxaGeo = new THREE.CylinderGeometry(0.20, 0.17, 1.0, 8);
  const femurGeo = new THREE.CylinderGeometry(0.17, 0.20, 1.0, 8);
  const tibiaGeo = new THREE.CylinderGeometry(0.17, 0.10, 1.0, 8);
  const tarsusGeo = new THREE.CylinderGeometry(0.10, 0.032, 1.0, 7);
  const jointGeo = new THREE.SphereGeometry(0.19, 8, 8);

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

  const LEG_FAN_ANGLES = [1.05, 0.36, -0.36, -1.05];
  const LEG_REACH = [4.9, 4.6, 4.6, 5.1];
  const legs = [];
  for (let i = 0; i < LEG_COUNT; i++) {
    const row = Math.floor(i / 2);
    const side = i % 2 === 0 ? -1 : 1;
    const fan = LEG_FAN_ANGLES[row];
    const reach = LEG_REACH[row];
    const hipLocalX = side * (0.88 + (row === 1 || row === 2 ? 0.26 : 0.04));
    const hipLocalZ = 1.42 - row * 0.50;
    legs.push({
      row,
      side,
      fan,
      reach,
      hipLocalX,
      hipLocalZ,
      footPos: new THREE.Vector3(),
      startPos: new THREE.Vector3(),
      targetPos: new THREE.Vector3(),
      stepping: false,
      stepT: 0,
      phaseBias: (row + (side > 0 ? 1 : 0)) % 2
    });
  }

  // ============================================================================
  // STRAIGHT-LANE CONVOY + COCOON SILK WRAPS ON WEB-TRAPPED CARS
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
      vel: new THREE.Vector3(0, 0, 30),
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
  let spiderState = "weaving"; // "approach" | "weaving" | "chasing"
  let activeBuildWeb = webs[0];
  let climbBlend = 1.0;
  let totalWebsWoven = 1;
  let totalSilkSegmentsBuilt = 0;
  let totalLegThreadPins = 0;
  let totalWebTraps = 0;
  let totalWebSlowHits = 0;
  let totalChases = 0;

  // Initialize spider right on Web #0's current build node!
  const initStepObj = BUILD_PLAN[webs[0].currentStep];
  const spiderPos = new THREE.Vector3(initStepObj.from[0], initStepObj.from[1], initStepObj.from[2])
    .applyMatrix4(webs[0].grp.matrixWorld);
  const spiderSurfNormal = new THREE.Vector3(0, 0, -1);
  const spiderBodyFwd = new THREE.Vector3(1, 0, 0);

  for (const leg of legs) {
    leg.footPos.set(
      spiderPos.x + Math.cos(leg.fan) * leg.side * leg.reach,
      spiderPos.y + Math.sin(leg.fan) * leg.reach * 0.5,
      spiderPos.z
    );
    leg.startPos.copy(leg.footPos);
    leg.targetPos.copy(leg.footPos);
  }

  const dummy = new THREE.Object3D();
  const _upWorld = new THREE.Vector3(0, 1, 0);
  const _fwd = new THREE.Vector3(0, 0, 1);
  const _right = new THREE.Vector3(1, 0, 0);
  const _surf = new THREE.Vector3(0, 1, 0);
  const _basis = new THREE.Matrix4();
  const _hip = new THREE.Vector3();
  const _coxaEnd = new THREE.Vector3();
  const _ideal = new THREE.Vector3();
  const _pole = new THREE.Vector3();
  const _knee = new THREE.Vector3();
  const _end = new THREE.Vector3();
  const _ankle = new THREE.Vector3();
  const _spinneretWorld = new THREE.Vector3();
  const _combHand = new THREE.Vector3();
  const _stepFromW = new THREE.Vector3();
  const _stepToW = new THREE.Vector3();
  const _nextAnchorW = new THREE.Vector3();
  const _webNormalW = new THREE.Vector3();
  const _webRightW = new THREE.Vector3();
  const _walkTanW = new THREE.Vector3();

  function pickNextUnspunWebAhead(playerZ) {
    let best = null;
    let bestDist = Infinity;
    for (const w of webs) {
      if (w.z > playerZ + 45 && w.z < playerZ + 185 && !w.isComplete) {
        const d = Math.abs(w.z - (playerZ + 105));
        if (d < bestDist) { bestDist = d; best = w; }
      }
    }
    if (!best) {
      for (const w of webs) {
        if (w.z > playerZ + 55 && w.z < playerZ + 185) {
          const d = Math.abs(w.z - (playerZ + 110));
          if (d < bestDist) { bestDist = d; best = w; }
        }
      }
    }
    if (best) {
      if (best.isComplete) {
        best.currentStep = Math.floor(BUILD_PLAN.length * 0.25); // Re-spin damaged spiral from spokes!
        best.stepProgress = 0;
        best.isComplete = false;
      }
      activeBuildWeb = best;
      spiderState = "approach";
      totalWebsWoven++;
    }
  }

  function update(dt, params, targetOverride, driveInput = null) {
    const speedMult = params.speed ?? 1.0;
    const webDensity = params.webDensity ?? 1.0;
    const silkDrag = params.silkDrag ?? 1.0;
    simTime += dt;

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
        vx = -driveInput.steer * 22.0 * Math.max(0.25, slowMult);
      } else {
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
    eerieLight.position.set(spiderPos.x, spiderPos.y + 11, spiderPos.z - 6);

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

    // 2. Update Realistic Orb-Webs & Recycle Unspun Frames Far Ahead in Fog
    let trappedCar = null;
    for (let wi = 0; wi < WEB_COUNT; wi++) {
      const w = webs[wi];
      if (w.z < pZ - 42 && w !== activeBuildWeb) {
        w.z = pZ + 225 + rng() * 90;
        w.x = ((wi % 3) - 1) * 11.5 + (rng() - 0.5) * 6.0;
        w.grp.position.set(w.x, heightAt(w.x, w.z), w.z);
        w.grp.updateMatrixWorld(true);
        if (wi % 2 === 0) {
          w.currentStep = 2;
          w.stepProgress = 0;
          w.isComplete = false;
        } else {
          w.currentStep = BUILD_PLAN.length - 1;
          w.stepProgress = 0;
          w.isComplete = true;
        }
        w.webLine.geometry.setDrawRange(0, w.stepVertEnd[w.currentStep]);
        w.snagCar = null;
        w.snagTimer = 0;
      }

      if (w.snagTimer > 0) {
        w.snagTimer -= dt;
        if (w.snagTimer <= 0) w.snagCar = null;
      }

      // Cars hit completed or mostly-spun orb-webs -> wrapped in sticky silk!
      const spunRatio = w.currentStep / BUILD_PLAN.length;
      if (spunRatio > 0.35) {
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

      if (w.snagCar) {
        const stretchZ = THREE.MathUtils.clamp((w.snagCar.pos.z - w.z) * 0.25, -0.5, 2.5);
        w.webLine.scale.set(1.0 + Math.abs(stretchZ) * 0.05, 1.0, 1.0 + Math.abs(stretchZ) * 0.3);
      } else {
        w.webLine.scale.set(1, 1, 1);
      }
    }

    for (const c of cars) {
      if (c.webTrapTimer > 0.2) {
        trappedCar = c;
        break;
      }
    }

    // 3. Leg-Driven Spider Construction & Hunting State Machine
    if (trappedCar && spiderState !== "chasing" && (!activeBuildWeb || activeBuildWeb.z < pZ + 20 || activeBuildWeb.isComplete)) {
      spiderState = "chasing";
      totalChases++;
    } else if (!activeBuildWeb || activeBuildWeb.z < pZ + 8 || activeBuildWeb.isComplete) {
      if (trappedCar && spiderState !== "chasing") {
        spiderState = "chasing";
        totalChases++;
      } else {
        pickNextUnspunWebAhead(pZ);
      }
    }

    let onVerticalWeb = false;
    let targetBodyFwd = _fwd;
    let targetSurfNorm = _upWorld;

    if (targetOverride) {
      spiderState = "approach";
      const dx = targetOverride.x - spiderPos.x;
      const dz = targetOverride.z - spiderPos.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.4) {
        const s = Math.min(d, 30 * speedMult * dt);
        spiderPos.x += (dx / d) * s;
        spiderPos.z += (dz / d) * s;
        targetBodyFwd.set(dx / d, 0, dz / d);
      }
      spiderPos.y = heightAt(spiderPos.x, spiderPos.z);
    } else if (spiderState === "chasing" && trappedCar) {
      // Sprint along ground to web-trapped prey and walk tight circles winding cocoon silk!
      const distTrapped = spiderPos.distanceTo(trappedCar.pos);
      let gx, gz;
      if (distTrapped > 6.5) {
        gx = trappedCar.pos.x;
        gz = trappedCar.pos.z + 4.0;
      } else {
        const orbA = simTime * 4.5;
        gx = trappedCar.pos.x + Math.cos(orbA) * 4.8;
        gz = trappedCar.pos.z + Math.sin(orbA) * 4.8;
        trappedCar.cocoonLevel = Math.min(2.5, trappedCar.cocoonLevel + dt * 1.8);
        trappedCar.webTrapTimer = Math.max(trappedCar.webTrapTimer, 1.8 * silkDrag);
        trappedCar.trapLabel = "COCOONED";
      }
      const dx = gx - spiderPos.x;
      const dz = gz - spiderPos.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.3) {
        const s = Math.min(d, 36 * speedMult * dt);
        spiderPos.x += (dx / d) * s;
        spiderPos.z += (dz / d) * s;
        targetBodyFwd.set(dx / d, 0, dz / d);
      }
      spiderPos.y = heightAt(spiderPos.x, spiderPos.z);
    } else if (activeBuildWeb) {
      activeBuildWeb.grp.updateMatrixWorld(true);
      const step = BUILD_PLAN[activeBuildWeb.currentStep];
      _stepFromW.set(step.from[0], step.from[1], step.from[2]).applyMatrix4(activeBuildWeb.grp.matrixWorld);
      _stepToW.set(step.to[0], step.to[1], step.to[2]).applyMatrix4(activeBuildWeb.grp.matrixWorld);

      if (spiderState === "approach") {
        // Walk across ground to the base/entry node of the web frame before climbing up onto the silk!
        const dx = _stepFromW.x - spiderPos.x;
        const dz = _stepFromW.z - spiderPos.z;
        const dXZ = Math.hypot(dx, dz);
        if (dXZ > 2.2) {
          const s = Math.min(dXZ, 38 * speedMult * dt);
          spiderPos.x += (dx / dXZ) * s;
          spiderPos.z += (dz / dXZ) * s;
          spiderPos.y = heightAt(spiderPos.x, spiderPos.z);
          targetBodyFwd.set(dx / dXZ, 0, dz / dXZ);
        } else {
          spiderState = "weaving";
          spiderPos.lerp(_stepFromW, 0.35);
        }
      }

      if (spiderState === "weaving") {
        onVerticalWeb = true;
        // Web normal points toward oncoming traffic (-Z in web local space)
        _webNormalW.set(0, 0, -1).applyQuaternion(activeBuildWeb.grp.quaternion).normalize();
        _webRightW.set(1, 0, 0).applyQuaternion(activeBuildWeb.grp.quaternion).normalize();

        // Advance along the exact current frame/spoke/capture-spiral segment!
        const segLen = Math.max(0.8, _stepFromW.distanceTo(_stepToW));
        const crawlSpeed = 38.0 * speedMult * Math.max(0.8, webDensity);
        activeBuildWeb.stepProgress += (crawlSpeed * dt) / segLen;

        if (activeBuildWeb.stepProgress >= 1.0) {
          // Hind leg pins the newly drawn silk segment onto the spoke node!
          activeBuildWeb.stepProgress = 0;
          totalSilkSegmentsBuilt += step.segs.length;
          totalLegThreadPins++;
          activeBuildWeb.webLine.geometry.setDrawRange(0, activeBuildWeb.stepVertEnd[activeBuildWeb.currentStep]);

          if (activeBuildWeb.currentStep < BUILD_PLAN.length - 1) {
            activeBuildWeb.currentStep++;
          } else {
            activeBuildWeb.isComplete = true;
          }
        }

        const curStep = BUILD_PLAN[activeBuildWeb.currentStep];
        _stepFromW.set(curStep.from[0], curStep.from[1], curStep.from[2]).applyMatrix4(activeBuildWeb.grp.matrixWorld);
        _stepToW.set(curStep.to[0], curStep.to[1], curStep.to[2]).applyMatrix4(activeBuildWeb.grp.matrixWorld);
        if (curStep.nextAnchor) {
          _nextAnchorW.set(curStep.nextAnchor[0], curStep.nextAnchor[1], curStep.nextAnchor[2]).applyMatrix4(activeBuildWeb.grp.matrixWorld);
        } else {
          _nextAnchorW.copy(_stepToW);
        }

        // Spider body hovers ~1.1m off the vertical web plane on its 8 gripping legs
        spiderPos.lerpVectors(_stepFromW, _stepToW, activeBuildWeb.stepProgress);
        spiderPos.addScaledVector(_webNormalW, 0.9);

        _walkTanW.subVectors(_stepToW, _stepFromW);
        if (_walkTanW.lengthSq() > 1e-4) _walkTanW.normalize();
        else _walkTanW.copy(_webRightW);
        targetBodyFwd.copy(_walkTanW);
        targetSurfNorm.copy(_webNormalW);
      }
    }

    // Smoothly align spider body to either vertical web plane or flat corridor ground!
    climbBlend += ((onVerticalWeb ? 1 : 0) - climbBlend) * Math.min(1, dt * 8.0);
    spiderSurfNormal.lerp(targetSurfNorm, Math.min(1, dt * 9.0)).normalize();
    spiderBodyFwd.lerp(targetBodyFwd, Math.min(1, dt * 10.0)).normalize();

    _surf.copy(spiderSurfNormal).normalize();
    _fwd.copy(spiderBodyFwd).addScaledVector(_surf, -spiderBodyFwd.dot(_surf));
    if (_fwd.lengthSq() < 1e-4) _fwd.set(1, 0, 0);
    _fwd.normalize();
    _right.crossVectors(_surf, _fwd).normalize();

    _basis.makeBasis(_right, _surf, _fwd);
    spiderRoot.position.copy(spiderPos);
    spiderRoot.quaternion.setFromRotationMatrix(_basis);
    spiderRoot.updateMatrixWorld(true);

    // 4. Anatomical 8-Legged 4-Segment Climbing & Thread-Pinning IK!
    _spinneretWorld.set(0, 1.85, -4.75).applyMatrix4(spiderRoot.matrixWorld);

    for (let li = 0; li < LEG_COUNT; li++) {
      const leg = legs[li];
      const partner = legs[li ^ 1];
      _hip.set(leg.hipLocalX, 1.35, leg.hipLocalZ).applyMatrix4(spiderRoot.matrixWorld);

      const dirX = Math.cos(leg.fan) * leg.side;
      const dirZ = Math.sin(leg.fan);
      _coxaEnd
        .copy(_hip)
        .addScaledVector(_right, dirX * 0.82)
        .addScaledVector(_fwd, dirZ * 0.65)
        .addScaledVector(_surf, 0.25);

      if (spiderState === "weaving" && activeBuildWeb) {
        // FRONT LEGS (0, 1): Reach ahead onto the next radial spoke/anchor node to locate & pull silk!
        if (leg.row === 0) {
          const probe = 0.5 + 0.5 * Math.sin(simTime * 11.0 + li * 1.8);
          _ideal.lerpVectors(_stepToW, _nextAnchorW, 0.25 + probe * 0.35);
          _ideal.addScaledVector(_right, leg.side * 1.15);
          leg.footPos.lerp(_ideal, Math.min(1, dt * 16.0));
        }
        // HIND COMBING LEG (6): Alternates between pulling fresh silk from spinneret -> pinning it onto the spoke!
        else if (li === 6) {
          const combPhase = 0.5 + 0.5 * Math.sin(simTime * 12.0);
          _ideal.lerpVectors(_spinneretWorld, _stepFromW, combPhase);
          _combHand.copy(_ideal);
          leg.footPos.lerp(_ideal, Math.min(1, dt * 18.0));
        }
        // SUPPORT LEGS (2, 3, 4, 5, 7): Plant firmly onto the vertical 3D web plane!
        else {
          _ideal
            .copy(spiderPos)
            .addScaledVector(_right, dirX * leg.reach)
            .addScaledVector(_fwd, dirZ * leg.reach * 0.92)
            .addScaledVector(_surf, -0.9); // Touch right onto the silk web plane!

          if (!leg.stepping) {
            const d = leg.footPos.distanceTo(_ideal);
            const gate = ((Math.floor(simTime * 8.0) + leg.phaseBias) % 2) === 0;
            if (d > 1.7 && (!partner.stepping || d > 2.7) && gate) {
              leg.stepping = true;
              leg.stepT = 0;
              leg.startPos.copy(leg.footPos);
              leg.targetPos.copy(_ideal);
            }
          }
          if (leg.stepping) {
            leg.stepT += dt * 10.5 * speedMult;
            if (leg.stepT >= 1) {
              leg.stepping = false;
              leg.footPos.copy(leg.targetPos);
            } else {
              leg.footPos.lerpVectors(leg.startPos, leg.targetPos, leg.stepT);
              leg.footPos.addScaledVector(_surf, Math.sin(leg.stepT * Math.PI) * 1.15);
            }
          }
        }
      } else {
        // Ground running & circling trapped cars (4+4 alternating tetrapod gait, zero foot sliding!)
        _ideal
          .copy(spiderPos)
          .addScaledVector(_right, dirX * leg.reach)
          .addScaledVector(_fwd, dirZ * leg.reach + 0.3);
        _ideal.y = heightAt(_ideal.x, _ideal.z);

        if (!leg.stepping) {
          const d = Math.hypot(leg.footPos.x - _ideal.x, leg.footPos.z - _ideal.z);
          const gate = ((Math.floor(simTime * 7.5) + leg.phaseBias) % 2) === 0;
          if (d > 1.7 && (!partner.stepping || d > 2.7) && gate) {
            leg.stepping = true;
            leg.stepT = 0;
            leg.startPos.copy(leg.footPos);
            leg.targetPos.copy(_ideal);
          }
        }
        if (leg.stepping) {
          leg.stepT += dt * 9.0 * speedMult;
          if (leg.stepT >= 1) {
            leg.stepping = false;
            leg.footPos.copy(leg.targetPos);
          } else {
            leg.footPos.lerpVectors(leg.startPos, leg.targetPos, leg.stepT);
            leg.footPos.y += Math.sin(leg.stepT * Math.PI) * 1.25;
          }
        }
      }

      // True high-arched arachnid knee oriented relative to spider's climbing surface normal!
      _pole
        .copy(_surf).multiplyScalar(0.92)
        .addScaledVector(_right, dirX * 0.36)
        .addScaledVector(_fwd, dirZ * 0.36)
        .normalize();
      solve2BoneIK(_coxaEnd, leg.footPos, L1, L2, _pole, _knee, _end);

      _ankle.lerpVectors(_knee, _end, 0.62);
      _ankle.addScaledVector(_right, dirX * 0.24).addScaledVector(_fwd, dirZ * 0.24).addScaledVector(_surf, 0.18);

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

    // Render live silk thread stretched ONLY from Spinneret -> Hind Combing Leg -> Current Spoke Pin!
    const tPos = activeThreadGeo.attributes.position.array;
    if (spiderState === "weaving" && activeBuildWeb) {
      activeThreadLine.visible = true;
      tPos[0] = _spinneretWorld.x; tPos[1] = _spinneretWorld.y; tPos[2] = _spinneretWorld.z;
      tPos[3] = _combHand.x;       tPos[4] = _combHand.y;       tPos[5] = _combHand.z;
      tPos[6] = _combHand.x;       tPos[7] = _combHand.y;       tPos[8] = _combHand.z;
      tPos[9] = _stepFromW.x;      tPos[10] = _stepFromW.y;     tPos[11] = _stepFromW.z;
      activeThreadGeo.attributes.position.needsUpdate = true;
    } else if (spiderState === "chasing" && trappedCar && spiderPos.distanceTo(trappedCar.pos) < 10.0) {
      activeThreadLine.visible = true;
      tPos[0] = _spinneretWorld.x; tPos[1] = _spinneretWorld.y; tPos[2] = _spinneretWorld.z;
      tPos[3] = trappedCar.pos.x;  tPos[4] = trappedCar.pos.y + 1.1; tPos[5] = trappedCar.pos.z;
      tPos[6] = _spinneretWorld.x; tPos[7] = _spinneretWorld.y; tPos[8] = _spinneretWorld.z;
      tPos[9] = trappedCar.pos.x;  tPos[10] = trappedCar.pos.y + 0.7; tPos[11] = trappedCar.pos.z - 1.2;
      activeThreadGeo.attributes.position.needsUpdate = true;
    } else {
      activeThreadLine.visible = false;
    }

    sky.material.uniforms.uTime.value = simTime;

    const slowedNow = cars.filter(c => c.webTrapTimer > 0).length;
    const curBuildStage = activeBuildWeb ? BUILD_PLAN[activeBuildWeb.currentStep].stage : "IDLE";
    return {
      status: spiderState === "chasing"
        ? "Web Vibration Felt — Chasing & Wrapping Trapped Prey!"
        : spiderState === "weaving"
        ? `Climbing Web (${curBuildStage}) — Front Legs Grip Spokes, Hind Leg Pins Silk!`
        : "Walking Deadwood Corridor to Next Web Frame",
      metrics: [
        ["Web Build Stage", spiderState === "chasing" ? "CHASING PREY" : spiderState === "weaving" ? curBuildStage : "CLIMBING"],
        ["Web-Slowed Cars", `${slowedNow} (${totalWebSlowHits} hits)`],
        ["Silk Pins / Traps", `${totalLegThreadPins} pins · ${totalWebTraps} traps`],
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
        webBoltsShot: 0,
        webCount: WEB_COUNT,
        totalWebsWoven,
        totalSilkSegmentsBuilt,
        totalLegThreadPins,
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
      subtitle: "Eerie Dark Straight Lane · Leg-Guided 3D Orb-Web Weaving & Silk Traps",
      environmentName: "Eerie Midnight Deadwood Corridor & Silk Webs",
      howItWorks: "Drive down a dark fog-shrouded straight lane while the giant 8-legged spider physically climbs vertical deadwood frames, grips spokes with its front legs, combs silk from its spinnerets with its hind leg to pin each spiral thread, and chases web-trapped prey.",
      actionLabel: "Climb & Spin Next Web (Space)",
      defaultCamMode: "drive",
      controls: [
        { key: "speed", label: "Runner Speed", min: 0.3, max: 2.0, step: 0.05, default: 1.0, unit: "x" },
        { key: "webDensity", label: "Weaving Speed", min: 0.4, max: 2.2, step: 0.1, default: 1.0, unit: "x" },
        { key: "silkDrag", label: "Web Stickiness", min: 0.4, max: 2.2, step: 0.1, default: 1.0, unit: "x" }
      ],
      defaultCamera: { offset: new THREE.Vector3(0, 4.8, -12.5), lookOffset: new THREE.Vector3(0, 2.2, 8.0) }
    },
    scene,
    heightAt,
    update,
    onTriggerAction: () => {
      pickNextUnspunWebAhead(cars[0].pos.z);
    },
    getSamplePoints: () => [spiderPos],
    dispose: () => {
      groundGeo.dispose();
      groundMesh.material.dispose();
    }
  };
}
