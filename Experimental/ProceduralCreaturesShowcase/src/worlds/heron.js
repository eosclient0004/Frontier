import * as THREE from "three";
import {
  mulberry32,
  solve2BoneIK,
  setBoneInstanceMatrix,
  buildForgedArmorTextures,
  createSkyDome,
  buildTerrainMesh
} from "../shared/envUtils.js";
import { createCarConvoy } from "../shared/carConvoy.js";

// Sculpt a curved tapered avian feather blade (zero blockiness!)
function createFeatherGeo(length, width, archY = 0.25) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(width * 0.55, length * 0.18, width * 0.52, length * 0.72, 0.02, length);
  shape.bezierCurveTo(-width * 0.04, length * 1.02, -width * 0.42, length * 0.72, -width * 0.48, length * 0.18);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 2,
    curveSegments: 10
  });
  geo.rotateX(Math.PI / 2); // Blade extends along +Z from root (0,0,0) to tip (0,0,+length)
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const z = pos.getZ(i);
    const u = THREE.MathUtils.clamp(z / length, 0, 1);
    pos.setY(i, pos.getY(i) + Math.sin(u * Math.PI) * archY - u * u * archY * 0.65);
  }
  geo.computeVertexNormals();
  return geo;
}

export function createHeronWorld(seed = 1) {
  const rng = mulberry32(seed + 1212);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x6d848d, 0.0024);

  const sunDir = new THREE.Vector3(0.55, 0.48, -0.68).normalize();
  const sky = createSkyDome({
    zenith: 0x264154,
    mid: 0x6b8792,
    horizon: 0xd6cfc2,
    sunColor: 0xfff0cc,
    sunDir,
    cloudIntensity: 0.42
  });
  scene.add(sky);

  scene.add(new THREE.HemisphereLight(0xd9ebf0, 0x3b4739, 1.4));
  const sun = new THREE.DirectionalLight(0xfff0cf, 3.0);
  sun.position.copy(sunDir).multiplyScalar(230);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 20;
  sun.shadow.camera.far = 420;
  sun.shadow.camera.left = -125;
  sun.shadow.camera.right = 125;
  sun.shadow.camera.top = 125;
  sun.shadow.camera.bottom = -125;
  scene.add(sun);

  function heightAt(x, z) {
    const r = Math.hypot(x, z);
    // Raised circular causeway ridge at r ≈ 56..68 above shallow marsh water (y = -1.2)
    const causeway = Math.exp(-Math.pow((r - 60) / 11.5, 2)) * 2.4;
    const basin = -2.2 + Math.sin(x * 0.05) * 0.45 + Math.cos(z * 0.05) * 0.45;
    const shore = Math.max(0, (r - 86) * 0.32);
    return basin + causeway + shore;
  }

  const terrain = buildTerrainMesh({
    size: 460,
    segments: 110,
    heightFn: heightAt,
    roughness: 0.90,
    metalness: 0.05,
    colorFn: (x, y, z, out) => {
      const r = Math.hypot(x, z);
      const onCauseway = Math.exp(-Math.pow((r - 60) / 10, 2));
      out.setRGB(
        THREE.MathUtils.lerp(0.24, 0.42, onCauseway),
        THREE.MathUtils.lerp(0.32, 0.39, onCauseway),
        THREE.MathUtils.lerp(0.26, 0.34, onCauseway)
      );
    }
  });
  scene.add(terrain);

  // Shallow Mirror Marsh Water Sheet at y = -1.1
  const water = new THREE.Mesh(
    new THREE.CircleGeometry(155, 64),
    new THREE.MeshStandardMaterial({
      color: 0x2c4e57,
      roughness: 0.14,
      metalness: 0.72,
      transparent: true,
      opacity: 0.76
    })
  );
  water.rotation.x = -Math.PI / 2;
  water.position.y = -1.1;
  water.receiveShadow = true;
  scene.add(water);

  // Reeds & Marsh Cattails
  const reedMat = new THREE.MeshStandardMaterial({ color: 0x3b5c34, roughness: 0.75 });
  const cattailMat = new THREE.MeshStandardMaterial({ color: 0x4a2f1d, roughness: 0.9 });
  for (let i = 0; i < 48; i++) {
    const a = rng() * Math.PI * 2;
    const r = 14 + rng() * 32;
    const rx = Math.cos(a) * r;
    const rz = Math.sin(a) * r;
    const ry = heightAt(rx, rz);
    const h = 4.2 + rng() * 3.8;
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.11, h, 5), reedMat);
    stalk.position.set(rx, ry + h * 0.5, rz);
    stalk.rotation.z = (rng() - 0.5) * 0.16;
    const head = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.65, 4, 6), cattailMat);
    head.position.set(rx, ry + h * 0.88, rz);
    scene.add(stalk, head);
  }

  // ============================================================================
  // HIGH-DETAIL MECHANICAL HERON / PELICAN RIG (ZERO BLOCK MODELS!)
  // Sculpted Lathe Fuselage, 10-Joint S-Curve Neck, Hinged Beak + Expanding Pelican Pouch,
  // Folding 14-Feather Airfoil Wings, & Reverse-Ankle 3-Segment Wading Legs
  // ============================================================================
  const armorTex = buildForgedArmorTextures("#b5c2cc", "#293542");
  const silverSteelMat = new THREE.MeshStandardMaterial({
    color: 0xc2cdd6,
    map: armorTex.colorTex,
    bumpMap: armorTex.bumpTex,
    bumpScale: 0.10,
    roughness: 0.24,
    metalness: 0.86
  });
  const slatePlumageMat = new THREE.MeshStandardMaterial({
    color: 0x4d6273,
    map: armorTex.colorTex,
    bumpMap: armorTex.bumpTex,
    bumpScale: 0.12,
    roughness: 0.34,
    metalness: 0.74
  });
  const brassGearMat = new THREE.MeshStandardMaterial({
    color: 0xd99b43,
    roughness: 0.24,
    metalness: 0.90
  });
  const darkHydraulicMat = new THREE.MeshStandardMaterial({
    color: 0x222930,
    roughness: 0.42,
    metalness: 0.78
  });
  const pouchMembraneMat = new THREE.MeshStandardMaterial({
    color: 0xe68a2e,
    emissive: 0x522100,
    emissiveIntensity: 0.45,
    roughness: 0.38,
    metalness: 0.22,
    transparent: true,
    opacity: 0.88,
    side: THREE.DoubleSide
  });
  const opticGlowMat = new THREE.MeshBasicMaterial({ color: 0xffd24c });

  const heronRoot = new THREE.Group();
  scene.add(heronRoot);

  // 1. Sculpted Streamlined Avian Fuselage (LatheGeometry chest & keel hull)
  const torsoGroup = new THREE.Group();
  heronRoot.add(torsoGroup);

  const hullPts = [
    new THREE.Vector2(0.01, -4.6),
    new THREE.Vector2(0.72, -3.7),
    new THREE.Vector2(1.55, -2.0),
    new THREE.Vector2(2.25, -0.2),
    new THREE.Vector2(2.42, 1.4),
    new THREE.Vector2(1.95, 2.8),
    new THREE.Vector2(1.05, 3.8),
    new THREE.Vector2(0.01, 4.2)
  ];
  const hullGeo = new THREE.LatheGeometry(hullPts, 24);
  hullGeo.rotateX(Math.PI / 2);
  const hullMesh = new THREE.Mesh(hullGeo, silverSteelMat);
  hullMesh.scale.set(0.86, 1.05, 1.0);
  hullMesh.castShadow = true;
  torsoGroup.add(hullMesh);

  // Dorsal overlapping scapular mantle cowls + brass circumferential bearing ribs
  for (let k = 0; k < 5; k++) {
    const zPos = 2.4 - k * 1.35;
    const ribRad = 2.38 - Math.abs(k - 1.5) * 0.28;
    const rib = new THREE.Mesh(new THREE.TorusGeometry(ribRad, 0.11, 8, 24), brassGearMat);
    rib.scale.set(0.86, 1.04, 1.0);
    rib.position.set(0, 0, zPos);
    torsoGroup.add(rib);

    const mantle = new THREE.Mesh(
      new THREE.CylinderGeometry(ribRad * 0.72, ribRad * 0.88, 1.45, 12, 1, false, -Math.PI * 0.45, Math.PI * 0.9),
      slatePlumageMat
    );
    mantle.rotation.x = Math.PI / 2;
    mantle.position.set(0, 0.65, zPos - 0.35);
    mantle.castShadow = true;
    torsoGroup.add(mantle);
  }

  // Twin Chest Turbine Intake Cowlings
  for (const side of [-1, 1]) {
    const intakeRing = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.13, 8, 18), brassGearMat);
    intakeRing.rotation.y = side * 0.32;
    intakeRing.position.set(side * 1.45, 0.25, 2.1);
    const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.9, 8), darkHydraulicMat);
    spinner.rotation.x = Math.PI / 2;
    spinner.rotation.z = -side * 0.32;
    spinner.position.set(side * 1.48, 0.25, 2.25);
    torsoGroup.add(intakeRing, spinner);
  }

  // Fanned Layered Tail Feathers (9 tapered curved feather blades)
  const tailFanGroup = new THREE.Group();
  tailFanGroup.position.set(0, 0.35, -4.1);
  const tailFeatherGeo = createFeatherGeo(4.4, 0.88, 0.38);
  for (let ti = -4; ti <= 4; ti++) {
    const feather = new THREE.Mesh(tailFeatherGeo, ti % 2 === 0 ? slatePlumageMat : silverSteelMat);
    feather.rotation.y = Math.PI + ti * 0.14;
    feather.rotation.x = -0.18 + Math.abs(ti) * 0.03;
    feather.position.set(ti * 0.12, Math.abs(ti) * 0.04, 0);
    feather.castShadow = true;
    tailFanGroup.add(feather);
  }
  torsoGroup.add(tailFanGroup);

  // 2. Multi-Jointed Folding Feathered Wings (Shoulder -> Elbow -> Wrist + 14 Feather Blades!)
  const primaryFeatherGeo = createFeatherGeo(5.8, 0.82, 0.42);
  const secondaryFeatherGeo = createFeatherGeo(4.2, 0.92, 0.32);
  const wings = [];
  for (const side of [-1, 1]) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 1.65, 1.15, 1.35);

    const shoulderRing = new THREE.Mesh(new THREE.SphereGeometry(0.62, 12, 10), brassGearMat);
    shoulder.add(shoulderRing);

    const humerus = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.26, 3.8, 10), silverSteelMat);
    humerus.rotation.z = -side * Math.PI / 2;
    humerus.position.set(side * 1.9, 0, 0);
    humerus.castShadow = true;
    shoulder.add(humerus);

    // 5 Inner Secondary Feathers attached along humerus
    for (let fi = 0; fi < 5; fi++) {
      const f = new THREE.Mesh(secondaryFeatherGeo, fi % 2 === 0 ? slatePlumageMat : silverSteelMat);
      f.position.set(side * (0.9 + fi * 0.65), -0.08, -0.2);
      f.rotation.y = Math.PI + side * 0.12;
      f.castShadow = true;
      shoulder.add(f);
    }

    const elbow = new THREE.Group();
    elbow.position.set(side * 3.8, 0, 0);
    const elbowJoint = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 10), brassGearMat);
    elbow.add(elbowJoint);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 4.4, 10), silverSteelMat);
    forearm.rotation.z = -side * Math.PI / 2;
    forearm.position.set(side * 2.2, 0, 0);
    forearm.castShadow = true;
    elbow.add(forearm);

    // 5 Mid Secondary Flight Feathers along forearm
    for (let fi = 0; fi < 5; fi++) {
      const f = new THREE.Mesh(secondaryFeatherGeo, slatePlumageMat);
      f.position.set(side * (0.6 + fi * 0.85), -0.05, -0.15);
      f.rotation.y = Math.PI + side * 0.08;
      f.castShadow = true;
      elbow.add(f);
    }

    const wrist = new THREE.Group();
    wrist.position.set(side * 4.4, 0, 0);
    const wristJoint = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), brassGearMat);
    wrist.add(wristJoint);

    // 5 Long Tapered Primary Pinion Feathers fanned from the wingtip!
    for (let fi = 0; fi < 5; fi++) {
      const f = new THREE.Mesh(primaryFeatherGeo, fi < 2 ? silverSteelMat : slatePlumageMat);
      const fanAngle = (fi / 4) * 0.85;
      f.position.set(side * 0.35, 0, 0);
      f.rotation.y = Math.PI - side * (0.45 + fanAngle);
      f.scale.setScalar(1.05 - fi * 0.06);
      f.castShadow = true;
      wrist.add(f);
    }

    elbow.add(wrist);
    shoulder.add(elbow);
    torsoGroup.add(shoulder);
    wings.push({ side, shoulder, elbow, wrist });
  }

  // 3. Articulated 10-Joint S-Curve Mechanical Neck (Vertebrae Rings + Twin Hydraulic Conduits)
  const NECK_SEGS = 10;
  const neckPts = Array.from({ length: NECK_SEGS }, () => new THREE.Vector3());
  const neckLinkGeo = new THREE.CylinderGeometry(0.42, 0.52, 1.0, 12);
  const neckCollarGeo = new THREE.TorusGeometry(0.54, 0.09, 6, 16);
  const neckTubeGeo = new THREE.CylinderGeometry(0.11, 0.11, 1.0, 8);
  const neckLinks = new THREE.InstancedMesh(neckLinkGeo, silverSteelMat, NECK_SEGS - 1);
  const neckCollars = new THREE.InstancedMesh(neckCollarGeo, brassGearMat, NECK_SEGS - 1);
  const neckConduits = new THREE.InstancedMesh(neckTubeGeo, darkHydraulicMat, (NECK_SEGS - 1) * 2);
  neckLinks.castShadow = true;
  neckLinks.frustumCulled = neckCollars.frustumCulled = neckConduits.frustumCulled = false;
  scene.add(neckLinks, neckCollars, neckConduits);

  // 4. High-Detail Sculpted Cranium, Crest Plumes & Articulated Pelican-Heron Beak + Pouch
  const headGroup = new THREE.Group();
  scene.add(headGroup);

  const craniumPts = [
    new THREE.Vector2(0.01, -1.2),
    new THREE.Vector2(0.75, -0.7),
    new THREE.Vector2(0.95, 0.0),
    new THREE.Vector2(0.78, 0.85),
    new THREE.Vector2(0.48, 1.45),
    new THREE.Vector2(0.01, 1.65)
  ];
  const craniumGeo = new THREE.LatheGeometry(craniumPts, 18);
  craniumGeo.rotateX(Math.PI / 2);
  const cranium = new THREE.Mesh(craniumGeo, silverSteelMat);
  cranium.scale.set(0.88, 0.86, 1.0);
  cranium.castShadow = true;
  headGroup.add(cranium);

  // Swept-back Heron Occipital Crest Plumes (3 layered curved feather blades)
  const crestGeo = createFeatherGeo(2.8, 0.34, 0.22);
  for (let ci = -1; ci <= 1; ci++) {
    const plume = new THREE.Mesh(crestGeo, ci === 0 ? slatePlumageMat : darkHydraulicMat);
    plume.position.set(ci * 0.16, 0.65 - Math.abs(ci) * 0.12, -0.55);
    plume.rotation.y = Math.PI + ci * 0.12;
    plume.rotation.x = 0.28;
    plume.castShadow = true;
    headGroup.add(plume);
  }

  for (const side of [-1, 1]) {
    const opticRim = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.06, 8, 16), brassGearMat);
    opticRim.rotation.y = side * Math.PI * 0.42;
    opticRim.position.set(side * 0.72, 0.28, 0.55);
    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.20, 10, 10), opticGlowMat);
    lens.position.set(side * 0.75, 0.28, 0.58);
    headGroup.add(opticRim, lens);
  }

  // Long Sculpted Upper Culmen Beak (Lathe tapered bill with hooked tip)
  const upperBillPts = [
    new THREE.Vector2(0.48, 0.0),
    new THREE.Vector2(0.42, 1.8),
    new THREE.Vector2(0.28, 4.2),
    new THREE.Vector2(0.14, 6.2),
    new THREE.Vector2(0.01, 6.9)
  ];
  const upperBillGeo = new THREE.LatheGeometry(upperBillPts, 14);
  upperBillGeo.rotateX(Math.PI / 2);
  const upperBill = new THREE.Mesh(upperBillGeo, brassGearMat);
  upperBill.scale.set(0.85, 0.65, 1.0);
  upperBill.position.set(0, 0.14, 1.05);
  upperBill.castShadow = true;
  headGroup.add(upperBill);

  // Hinged Lower Mandible + Expandable Ribbed Pelican Gular Pouch!
  const lowerJawPivot = new THREE.Group();
  lowerJawPivot.position.set(0, -0.18, 0.95);
  const jawCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, -0.12, 2.8),
    new THREE.Vector3(0, -0.05, 5.8),
    new THREE.Vector3(0, 0.08, 6.6)
  ]);
  const lowerRimL = new THREE.Mesh(new THREE.TubeGeometry(jawCurve, 14, 0.12, 8, false), brassGearMat);
  lowerRimL.position.x = -0.26;
  const lowerRimR = lowerRimL.clone();
  lowerRimR.position.x = 0.26;
  lowerJawPivot.add(lowerRimL, lowerRimR);

  // Expandable Pelican Throat Pouch (smooth ellipsoid membrane + 4 mechanical ribs)
  const pelicanPouch = new THREE.Mesh(new THREE.SphereGeometry(1.0, 16, 12), pouchMembraneMat);
  pelicanPouch.scale.set(0.65, 0.45, 2.75);
  pelicanPouch.position.set(0, -0.35, 3.1);
  lowerJawPivot.add(pelicanPouch);

  headGroup.add(lowerJawPivot);

  // 5. True Reverse-Jointed 3-Segment Avian Wading Legs (Femur -> Tibiotarsus -> Reverse Ankle -> Tarsometatarsus -> Toes)
  const LEG_COUNT = 2;
  const femurGeo = new THREE.CylinderGeometry(0.42, 0.32, 1.0, 10);
  const tibiaGeo = new THREE.CylinderGeometry(0.28, 0.20, 1.0, 10);
  const tarsusGeo = new THREE.CylinderGeometry(0.18, 0.15, 1.0, 10);
  const jointGeo = new THREE.SphereGeometry(0.32, 10, 10);

  const femurInst = new THREE.InstancedMesh(femurGeo, slatePlumageMat, LEG_COUNT);
  const tibiaInst = new THREE.InstancedMesh(tibiaGeo, silverSteelMat, LEG_COUNT);
  const tarsusInst = new THREE.InstancedMesh(tarsusGeo, brassGearMat, LEG_COUNT);
  const kneeJointInst = new THREE.InstancedMesh(jointGeo, brassGearMat, LEG_COUNT);
  const ankleJointInst = new THREE.InstancedMesh(jointGeo, brassGearMat, LEG_COUNT);
  for (const im of [femurInst, tibiaInst, tarsusInst, kneeJointInst, ankleJointInst]) {
    im.castShadow = true;
    im.frustumCulled = false;
    scene.add(im);
  }

  // Sculpted 4-Toed Avian Wading Feet (3 spread front toes + 1 rear hallux!)
  const avianFeet = [];
  for (let i = 0; i < LEG_COUNT; i++) {
    const fGrp = new THREE.Group();
    const ankleHub = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), brassGearMat);
    ankleHub.position.y = 0.2;
    fGrp.add(ankleHub);
    for (const ang of [-0.52, 0, 0.52]) {
      const toe = new THREE.Mesh(new THREE.ConeGeometry(0.14, 1.85, 7), darkHydraulicMat);
      toe.rotation.x = Math.PI * 0.48;
      toe.rotation.z = -ang;
      toe.position.set(Math.sin(ang) * 0.9, 0.14, Math.cos(ang) * 0.9);
      fGrp.add(toe);
    }
    const hallux = new THREE.Mesh(new THREE.ConeGeometry(0.12, 1.15, 7), darkHydraulicMat);
    hallux.rotation.x = -Math.PI * 0.48;
    hallux.position.set(0, 0.14, -0.55);
    fGrp.add(hallux);
    scene.add(fGrp);
    avianFeet.push(fGrp);
  }

  const L_TIBIA = 4.6;
  const L_TARSUS = 5.2;
  const legs = [-1, 1].map((side, idx) => ({
    side,
    idx,
    footPos: new THREE.Vector3(side * 2.2, heightAt(side * 2.2, 0), 0),
    startPos: new THREE.Vector3(),
    targetPos: new THREE.Vector3(),
    stepping: false,
    stepT: 0
  }));

  const convoy = createCarConvoy(scene, {
    carCount: 6,
    trackRadiusX: 60,
    trackRadiusZ: 58,
    wobbleAmp: 7,
    wobbleFreq: 2,
    heightFn: heightAt,
    baseSpeed: 30,
    accentColor: 0xffc65c
  });

  let simTime = 0;
  let yaw = 0;
  const heronPos = new THREE.Vector3(0, heightAt(0, 0), 0);
  let smoothBodyHeight = 8.4;
  let smoothBodyPitch = 0.08;
  let strikeState = "wade"; // "wade" | "coil" | "lunge" | "hoist"
  let stateTimer = 2.4;
  let scoopedCar = null;
  let totalScoops = 0;

  const dummy = new THREE.Object3D();
  const _fwd = new THREE.Vector3();
  const _right = new THREE.Vector3();
  const _up = new THREE.Vector3(0, 1, 0);
  const _hip = new THREE.Vector3();
  const _knee = new THREE.Vector3();
  const _ankle = new THREE.Vector3();
  const _foot = new THREE.Vector3();
  const _ideal = new THREE.Vector3();
  const _pole = new THREE.Vector3();
  const _beakTip = new THREE.Vector3();
  const _neckBase = new THREE.Vector3();
  const _neckHead = new THREE.Vector3();
  const _c0 = new THREE.Vector3();
  const _c1 = new THREE.Vector3();
  const _neckCurve = new THREE.CubicBezierCurve3();
  const _segMid = new THREE.Vector3();
  const _segDir = new THREE.Vector3();

  function update(dt, params, targetOverride, driveInput = null) {
    const speedMult = params.speed ?? 1.0;
    const wingSpread = params.wingSpread ?? 1.0;
    const strikeReach = params.strikeReach ?? 1.0;
    simTime += dt;

    convoy.update(dt, driveInput);

    // State machine: Wade & Stalk -> Coil S-Neck -> Lightning Lunge -> Scoop & Hoist Car in Pelican Pouch!
    stateTimer -= dt;
    const quarry = scoopedCar || convoy.pickClosestCar(heronPos);
    const distQuarry = quarry ? heronPos.distanceTo(quarry.pos) : 999;

    if (strikeState === "wade") {
      if (quarry && distQuarry < 22.0 && stateTimer <= 0) {
        strikeState = "coil";
        stateTimer = 0.65;
      }
    } else if (strikeState === "coil") {
      if (stateTimer <= 0) {
        strikeState = "lunge";
        stateTimer = 0.55;
      }
    } else if (strikeState === "lunge") {
      if (stateTimer <= 0) {
        strikeState = scoopedCar ? "hoist" : "wade";
        stateTimer = scoopedCar ? 1.5 : 1.8;
      }
    } else if (strikeState === "hoist") {
      if (stateTimer <= 0) {
        if (scoopedCar) {
          scoopedCar.phase = "racing";
          convoy.wreckCar(scoopedCar, _fwd.clone().multiplyScalar(26).add(new THREE.Vector3(0, 14, 0)));
          scoopedCar = null;
        }
        strikeState = "wade";
        stateTimer = 2.0;
      }
    }

    // Steering & Wading Stride
    let aimX = Math.cos(simTime * 0.35) * 44;
    let aimZ = Math.sin(simTime * 0.35) * 44;
    if (targetOverride) {
      aimX = targetOverride.x;
      aimZ = targetOverride.z;
    } else if (quarry && !scoopedCar) {
      aimX = quarry.pos.x + quarry.vel.x * 0.45;
      aimZ = quarry.pos.z + quarry.vel.z * 0.45;
    }

    const desiredYaw = Math.atan2(aimX - heronPos.x, aimZ - heronPos.z);
    let dyaw = desiredYaw - yaw;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;
    yaw += THREE.MathUtils.clamp(dyaw, -2.2 * speedMult * dt, 2.2 * speedMult * dt);

    _fwd.set(Math.sin(yaw), 0, Math.cos(yaw)).normalize();
    _right.set(_fwd.z, 0, -_fwd.x);

    const walkSpd = (strikeState === "wade" ? 19.5 : strikeState === "coil" ? 6.0 : 12.0) * speedMult;
    heronPos.x += _fwd.x * walkSpd * dt;
    heronPos.z += _fwd.z * walkSpd * dt;
    const rOut = Math.hypot(heronPos.x, heronPos.z);
    if (rOut > 62) {
      heronPos.x *= 62 / rOut;
      heronPos.z *= 62 / rOut;
    }
    heronPos.y = Math.max(-1.6, heightAt(heronPos.x, heronPos.z));

    const bodyBob = Math.sin(simTime * 5.2) * 0.28;
    const targetPitch = strikeState === "lunge" ? 0.38 : strikeState === "coil" ? -0.18 : 0.08;
    const targetHeight = 8.4 + bodyBob - (strikeState === "lunge" ? 1.4 : 0);
    smoothBodyPitch += (targetPitch - smoothBodyPitch) * Math.min(1, dt * 8.5);
    smoothBodyHeight += (targetHeight - smoothBodyHeight) * Math.min(1, dt * 8.5);
    const bodyPitch = smoothBodyPitch;
    const bodyHeight = smoothBodyHeight;

    heronRoot.position.set(heronPos.x, heronPos.y + bodyHeight, heronPos.z);
    heronRoot.rotation.set(bodyPitch, yaw, 0);
    heronRoot.updateMatrixWorld(true);

    // Folding Feathered Wings (Spread wide on Coil/Lunge/Hoist, sleek folded posture while wading!)
    const wingOpen = strikeState === "wade" ? 0.15 : 1.0;
    const flapWave = Math.sin(simTime * (strikeState === "wade" ? 2.2 : 7.5)) * (strikeState === "wade" ? 0.08 : 0.38);
    for (const w of wings) {
      const s = w.side;
      w.shoulder.rotation.y = s * THREE.MathUtils.lerp(1.08, 0.12 * wingSpread, wingOpen);
      w.shoulder.rotation.z = s * (flapWave + THREE.MathUtils.lerp(-0.22, 0.18, wingOpen));
      w.elbow.rotation.y = -s * THREE.MathUtils.lerp(1.45, 0.25, wingOpen);
      w.wrist.rotation.y = s * THREE.MathUtils.lerp(0.65, 0.08, wingOpen);
    }

    // Articulated 10-Joint S-Curve Mechanical Neck (Cubic Bezier Spine!)
    _neckBase.set(0, 0.9, 3.2).applyMatrix4(heronRoot.matrixWorld);
    const lungeFrac = strikeState === "lunge" ? 1.0 : strikeState === "coil" ? -0.25 : 0.0;
    const neckReachFwd = (2.8 + lungeFrac * 8.2) * strikeReach;
    const neckReachUp = strikeState === "lunge" ? -4.2 : strikeState === "hoist" ? 6.5 : 5.2;

    _neckHead.copy(_neckBase)
      .addScaledVector(_fwd, neckReachFwd)
      .addScaledVector(_up, neckReachUp);
    // Keep head safely above ground/water
    const minHeadY = heightAt(_neckHead.x, _neckHead.z) + 1.4;
    if (_neckHead.y < minHeadY) _neckHead.y = minHeadY;

    // Classic Heron S-coil control points
    const sCoilAmp = strikeState === "lunge" ? 0.8 : 4.2;
    _c0.copy(_neckBase).addScaledVector(_fwd, -sCoilAmp * 0.6).addScaledVector(_up, 3.2);
    _c1.copy(_neckHead).addScaledVector(_fwd, -sCoilAmp * 0.9).addScaledVector(_up, 1.4);
    _neckCurve.v0.copy(_neckBase);
    _neckCurve.v1.copy(_c0);
    _neckCurve.v2.copy(_c1);
    _neckCurve.v3.copy(_neckHead);

    for (let k = 0; k < NECK_SEGS; k++) {
      neckPts[k].copy(_neckCurve.getPoint(k / (NECK_SEGS - 1)));
    }
    for (let k = 0; k < NECK_SEGS - 1; k++) {
      const a = neckPts[k], b = neckPts[k + 1];
      setBoneInstanceMatrix(neckLinks, k, a, b, 0.85 - k * 0.04);

      _segMid.addVectors(a, b).multiplyScalar(0.5);
      _segDir.subVectors(b, a).normalize();
      dummy.position.copy(_segMid);
      dummy.quaternion.setFromUnitVectors(_up, _segDir);
      dummy.rotateX(Math.PI / 2);
      dummy.scale.setScalar(0.9 - k * 0.04);
      dummy.updateMatrix();
      neckCollars.setMatrixAt(k, dummy.matrix);

      // Twin side hydraulic conduits running down the S-neck
      for (let sideIdx = 0; sideIdx < 2; sideIdx++) {
        const sSign = sideIdx === 0 ? -1 : 1;
        setBoneInstanceMatrix(
          neckConduits,
          k * 2 + sideIdx,
          a.clone().addScaledVector(_right, sSign * 0.42),
          b.clone().addScaledVector(_right, sSign * 0.42),
          0.9
        );
      }
    }
    neckLinks.instanceMatrix.needsUpdate = true;
    neckCollars.instanceMatrix.needsUpdate = true;
    neckConduits.instanceMatrix.needsUpdate = true;

    // Head & Hinged Pelican Beak + Expanding Gular Throat Pouch!
    headGroup.position.copy(_neckHead);
    const lookTarget = (quarry && strikeState === "lunge")
      ? quarry.pos
      : _neckHead.clone().addScaledVector(_fwd, 6.0).addScaledVector(_up, strikeState === "hoist" ? 2.5 : -1.4);
    headGroup.lookAt(lookTarget);
    headGroup.updateMatrixWorld(true);

    const jawOpen = strikeState === "lunge" ? 0.58 : (scoopedCar ? 0.42 : 0.08 + Math.sin(simTime * 2.4) * 0.04);
    lowerJawPivot.rotation.x = jawOpen;
    const pouchBillow = scoopedCar ? 1.85 : (strikeState === "lunge" ? 1.35 : 0.72);
    pelicanPouch.scale.set(0.65 * pouchBillow, 0.55 * pouchBillow, 2.75);
    pelicanPouch.position.y = -0.35 * pouchBillow;

    // Scoop & Hoist Passing Rally Cars in the Beak/Pouch!
    _beakTip.set(0, -0.3, 4.4).applyMatrix4(headGroup.matrixWorld);
    if (scoopedCar) {
      scoopedCar.pos.copy(_beakTip);
      scoopedCar.group.position.copy(scoopedCar.pos);
      scoopedCar.group.rotation.set(0.3, yaw + simTime * 1.5, 0.2);
    } else if (strikeState === "lunge" || distQuarry < 16.0) {
      for (const c of convoy.cars) {
        if (c.phase !== "racing") continue;
        if (_beakTip.distanceTo(c.pos) < 6.8) {
          c.phase = "grabbed";
          scoopedCar = c;
          totalScoops++;
          convoy.applySlow(c, 0.0, 2.0, 22, null, "PELICAN SCOOP");
          strikeState = "hoist";
          stateTimer = 1.45;
          break;
        } else if (c.pos.distanceTo(heronPos) < 16.0) {
          convoy.applySlow(c, 0.25, 1.8, 16 * dt, null, "BEAK STRIKE");
        }
      }
    }

    // 3-Segment Reverse-Ankle Avian Wading Legs (Hip -> High Knee -> Reverse Ankle -> Grounded 4-Toed Foot!)
    for (let li = 0; li < LEG_COUNT; li++) {
      const leg = legs[li];
      const partner = legs[li ^ 1];
      _hip.set(leg.side * 1.15, -0.85, -0.35).applyMatrix4(heronRoot.matrixWorld);
      _knee.copy(_hip).addScaledVector(_fwd, 1.3).addScaledVector(_up, -2.2);

      _ideal.copy(heronPos).addScaledVector(_fwd, 1.2).addScaledVector(_right, leg.side * 2.1);
      _ideal.y = Math.max(-1.5, heightAt(_ideal.x, _ideal.z));

      if (!leg.stepping) {
        const d = Math.hypot(leg.footPos.x - _ideal.x, leg.footPos.z - _ideal.z);
        if (d > 2.8 && (!partner.stepping || d > 4.2)) {
          leg.stepping = true;
          leg.stepT = 0;
          leg.startPos.copy(leg.footPos);
          leg.targetPos.copy(_ideal);
        }
      }
      if (leg.stepping) {
        leg.stepT += dt * 4.2 * speedMult;
        if (leg.stepT >= 1) {
          leg.stepping = false;
          leg.footPos.copy(leg.targetPos);
        } else {
          leg.footPos.lerpVectors(leg.startPos, leg.targetPos, leg.stepT);
          leg.footPos.y += Math.sin(leg.stepT * Math.PI) * 1.9;
        }
      }

      // True avian reverse-bending ankle pole points BACKWARD (-_fwd) + slightly outward!
      _pole.copy(_fwd).multiplyScalar(-0.92).addScaledVector(_right, leg.side * 0.25).addScaledVector(_up, 0.22).normalize();
      solve2BoneIK(_knee, leg.footPos, L_TIBIA, L_TARSUS, _pole, _ankle, _foot);

      setBoneInstanceMatrix(femurInst, li, _hip, _knee, 0.9);
      setBoneInstanceMatrix(tibiaInst, li, _knee, _ankle, 0.95);
      setBoneInstanceMatrix(tarsusInst, li, _ankle, _foot, 0.95);

      dummy.position.copy(_knee);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1.0);
      dummy.updateMatrix();
      kneeJointInst.setMatrixAt(li, dummy.matrix);

      dummy.position.copy(_ankle);
      dummy.scale.setScalar(0.85);
      dummy.updateMatrix();
      ankleJointInst.setMatrixAt(li, dummy.matrix);

      avianFeet[li].position.copy(_foot);
      avianFeet[li].rotation.set(0, yaw, 0);
    }
    femurInst.instanceMatrix.needsUpdate = true;
    tibiaInst.instanceMatrix.needsUpdate = true;
    tarsusInst.instanceMatrix.needsUpdate = true;
    kneeJointInst.instanceMatrix.needsUpdate = true;
    ankleJointInst.instanceMatrix.needsUpdate = true;

    sky.material.uniforms.uTime.value = simTime;

    let boxMeshCount = 0;
    heronRoot.traverse((obj) => {
      if (obj.isMesh && obj.geometry?.type === "BoxGeometry") boxMeshCount++;
    });

    const stats = convoy.getStats();
    return {
      status: scoopedCar ? "Pelican Pouch Scooped & Hoisting Rally Car!" : strikeState === "lunge" ? "Heron S-Neck Lightning Spear Lunge!" : "Wading Through Mirror Marsh",
      metrics: [
        ["Neck / Wing", `${NECK_SEGS}-Joint S-Coil · 30 Feathers`],
        ["Slowed Cars", `${stats.slowedNow} (${stats.totalSlowHits} hits)`],
        ["Cars Wrecked", `${stats.totalWrecks}`],
        ["Pouch Scoops", `${totalScoops}`]
      ],
      carSummaries: convoy.getCarSummaries(),
      focus: heronRoot.position.clone(),
      leadCar: convoy.cars[0],
      anchor: heronRoot.position.clone().add(new THREE.Vector3(24, 12, 24)),
      debugHeron: {
        neckSegs: NECK_SEGS,
        featherCount: 30,
        boxMeshCount,
        pouchFill: scoopedCar ? 1.0 : strikeState === "lunge" ? 0.75 : 0.2,
        totalScoops,
        strikeState
      }
    };
  }

  return {
    meta: {
      id: "heron",
      name: "12 · Clockwork Heron-Pelican",
      subtitle: "Sculpted Mechanical Avian · 10-Joint S-Neck, 30-Feather Wings, Pouch & Reverse-Ankle Legs",
      environmentName: "Misty Mirror-Marsh & Submerged Causeway",
      howItWorks: "High-detail mechanical heron-pelican wades on reverse-ankle stilt legs, unfolds 30 sculpted wing/tail feathers, coils a 10-joint S-curve hydraulic neck, and lunges to scoop & fling cars with its expanding gular pouch.",
      actionLabel: "S-Neck Spear Lunge (Space)",
      controls: [
        { key: "speed", label: "Wading Speed", min: 0.3, max: 2.0, step: 0.05, default: 1.0, unit: "x" },
        { key: "wingSpread", label: "Wing Flare Span", min: 0.4, max: 1.5, step: 0.05, default: 1.0, unit: "x" },
        { key: "strikeReach", label: "Neck Strike Reach", min: 0.6, max: 1.5, step: 0.05, default: 1.0, unit: "x" }
      ],
      defaultCamera: { offset: new THREE.Vector3(26, 12, 26), lookOffset: new THREE.Vector3(0, 1, 0) }
    },
    scene,
    heightAt,
    update,
    onTriggerAction: () => {
      if (strikeState === "wade") {
        strikeState = "lunge";
        stateTimer = 0.65;
      }
    },
    getSamplePoints: () => [heronPos],
    dispose: () => {
      terrain.geometry.dispose();
      terrain.material.dispose();
    }
  };
}
