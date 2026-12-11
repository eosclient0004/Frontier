import * as THREE from "three";
import { consolidate, ellipsoid, mesh, profile, scatterDetails, shellSurface, surfaceGeometry, sweep } from "./geometry.js";
import { createMaterials } from "./materials.js";
import { buildProsoma } from "./prosoma.js";
import { buildMesosoma } from "./mesosoma.js";

const makeGroup = (parent, name, pos = [0, 0, 0]) => {
  const g = new THREE.Group();
  g.name = name;
  g.position.set(pos[0], pos[1], pos[2]);
  parent.add(g);
  return g;
};

function buildTorso(body, m, landmarks) {
  buildProsoma(body, m, landmarks);

  for (const side of [-1, 1]) {
    const mouth = makeGroup(body, `Chelicera_${side > 0 ? "R" : "L"}`, [side * 0.17, 0.715, 1.32]);
    mouth.scale.setScalar(0.79);
    const hand = shellSurface({
      length: 0.34,
      widths: [0.080, 0.135, 0.123, 0.077],
      heights: [0.070, 0.109, 0.101, 0.062],
      centerY: [0, 0.01, 0.006, 0],
      square: 0.82,
      detail: 0.004
    });
    mesh(mouth, "Cheliceral_armor_housing", surfaceGeometry(hand, 24, 24), m.legs, [0, 0.015, -0.014]);
    scatterDetails(mouth, (u, v) => hand(u, v).add(new THREE.Vector3(0, 0.015, -0.014)), m.ridge, m.setae, {
      seed: 519 + side, grains: 20, hairs: 0, size: 0.005, dorsalOnly: true
    });
    mesh(mouth, "Fixed_mandible_cutter", sweep([[side * 0.05, 0.02, 0.27], [side * 0.08, 0.06, 0.40], [side * 0.025, 0.04, 0.48]], [0.07, 0.04, 0.003], 0.65), m.sting);
    mesh(mouth, "Movable_mandible_cutter", sweep([[-side * 0.07, -0.03, 0.24], [-side * 0.09, -0.015, 0.39], [side * 0.01, 0.015, 0.46]], [0.06, 0.038, 0.003], 0.7), m.ridge);
  }

  const abdomen = buildMesosoma(body, m, landmarks);
  ellipsoid(body, "Sternum", [0, 0.487, 0.49], [0.28, 0.063, 0.45], m.ventral);
  ellipsoid(body, "Genital_operculum", [0, 0.43, -0.16], [0.21, 0.034, 0.13], m.ventral);

  for (const side of [-1, 1]) {
    const comb = makeGroup(body, `Pecten_${side > 0 ? "R" : "L"}`, [side * 0.10, 0.405, -0.35]);
    mesh(comb, "Pectinal_rachis", sweep([[0, 0, 0], [side * 0.30, -0.025, -0.03], [side * 0.62, 0.005, -0.11]], [0.052, 0.043, 0.025], 0.5), m.ventral);
    for (let i = 0; i < 14; i++) {
      const x = side * (0.075 + i * 0.036), cz = -0.011 - i * 0.006;
      mesh(comb, "Pectinal_sensor_fin", sweep([[x, -0.014, cz], [x + side * 0.01, -0.052, cz - 0.11], [x + side * 0.018, -0.066, cz - 0.16]], [0.015, 0.012, 0.004], 0.62, 5, 5), m.ridge);
    }
  }
  return abdomen;
}

/**
 * Exact 8 x 7-Segment Anatomical Scorpion Legs (Coxa -> Trochanter -> Femur -> Patella -> Tibia -> Basitarsus -> Telotarsus + Steel Claws).
 */
function buildLegs(body, m) {
  const legs = [];
  const hips = [[0.56, 0.73, 1.01], [0.70, 0.70, 0.66], [0.74, 0.68, 0.27], [0.66, 0.66, -0.13]];
  const feet = [[1.74, 0.055, 2.03], [2.27, 0.055, 0.90], [2.43, 0.055, -0.50], [2.20, 0.055, -1.65]];

  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const label = `${side > 0 ? "R" : "L"}${i + 1}`;
      const lengths = [0.15, 0.18, 0.67 + i * 0.065, 0.61 + i * 0.07, 0.34 + i * 0.027, 0.23, 0.16];
      const radii = [0.10, 0.095, 0.091 + i * 0.003, 0.068, 0.045, 0.029, 0.023];
      const names = ["Coxa", "Trochanter", "Femur", "Patella", "Tibia", "Basitarsus", "Telotarsus"];
      const hip = new THREE.Vector3(side * hips[i][0], hips[i][1], hips[i][2]);
      const foot = new THREE.Vector3(side * feet[i][0], feet[i][1], feet[i][2]);
      const links = [];
      let parent = body;

      for (let j = 0; j < lengths.length; j++) {
        const L = lengths[j], r = radii[j];
        const link = makeGroup(parent, `Leg_${label}_${names[j]}`, j === 0 ? [hip.x, hip.y, hip.z] : [0, 0, lengths[j - 1]]);
        const shape = shellSurface({
          length: L,
          widths: [r * 0.57, r * 0.96, r * 0.86, r * 0.75, r * 0.51],
          heights: [r * 0.53, r * 0.79, r * 0.79, r * 0.69, r * 0.49],
          centerY: [0, 0.010, 0.020, 0.008, 0],
          square: 0.88,
          detail: 0.0045
        });
        mesh(link, names[j], surfaceGeometry(shape, j < 2 ? 10 : 22, j < 2 ? 16 : 22), m.legs);
        ellipsoid(link, "Joint_rotary_collar", [0, 0, 0.009], [r * 0.58, r * 0.56, r * 0.38], m.membrane, 12);
        if (j > 1) {
          scatterDetails(link, shape, m.ridge, m.setae, {
            seed: 370 + (side + 1) * 90 + i * 8 + j,
            grains: j < 4 ? 12 : 0,
            hairs: 0,
            size: 0.008
          });
          mesh(link, "Lateral_armor_keel", sweep(
            [[r * 0.55, r * 0.42, L * 0.12], [r * 0.78, r * 0.42, L * 0.45], [r * 0.5, r * 0.30, L * 0.86]],
            [0.005, 0.009, 0.004],
            1,
            5,
            12
          ), m.ridge);
        }
        parent = link;
        links.push(link);
      }

      const tip = new THREE.Object3D();
      tip.name = `Foot_${label}`;
      tip.position.z = lengths[6];
      parent.add(tip);

      for (const offset of [-0.018, 0.018]) {
        mesh(parent, "Paired_steel_talon", sweep(
          [[offset, 0, 0.125], [offset * 1.2, -0.003, 0.177], [offset, -0.044, 0.197]],
          [0.012, 0.010, 0.001],
          1,
          6,
          12
        ), m.sting);
      }

      legs.push({ side, index: i, hip, foot, lengths, links, tip });
    }
  }
  return legs;
}

/**
 * Pedipalps keep the exact sculpted Femur & Patella arms from Pandinus imperator,
 * fitted with sculpted heavy Crusher Pincer Grippers (Chelae):
 * convex armored manus with dorsal bronze carinae, bowed opposing crusher fingers
 * with molar + incisor teeth, hooked tips, and hydraulic jaw actuator linkage.
 */
function buildPedipalps(body, m, landmarks) {
  return [-1, 1].map(side => {
    const label = side > 0 ? "R" : "L";
    const base = makeGroup(body, `Pedipalp_${label}`, [side * 0.47, 0.77, 1.15]);
    base.scale.x = side;

    const femur = makeGroup(base, `Pedipalp_${label}_Femur`);
    const fSurf = shellSurface({
      length: 0.86,
      widths: [0.10, 0.17, 0.18, 0.145, 0.10],
      heights: [0.10, 0.16, 0.16, 0.14, 0.09],
      square: 0.74,
      detail: 0.015
    });
    mesh(femur, "Pedipalp_femur_armor", surfaceGeometry(fSurf, 36, 32), m.chela);
    scatterDetails(femur, fSurf, m.ridge, m.setae, { seed: 811, grains: 85, hairs: 0, size: 0.013 });
    ellipsoid(femur, "Coxal_joint_drum", [0, 0, 0.045], [0.14, 0.125, 0.13], m.membrane);

    const patella = makeGroup(femur, `Pedipalp_${label}_Patella`, [0, 0, 0.86]);
    const pSurf = shellSurface({
      length: 0.84,
      widths: [0.105, 0.205, 0.22, 0.18, 0.10],
      heights: [0.10, 0.18, 0.175, 0.14, 0.09],
      square: 0.84,
      detail: 0.018,
      groove: 0.010
    });
    mesh(patella, "Pedipalp_patella_armor", surfaceGeometry(pSurf, 36, 36), m.chela);
    scatterDetails(patella, pSurf, m.ridge, m.setae, { seed: 856, grains: 105, hairs: 0, size: 0.014 });
    ellipsoid(patella, "Patellar_joint_drum", [0, 0, 0.009], [0.103, 0.094, 0.064], m.membrane);

    // REALISTIC CRAB / SCORPION CRUSHER PINCER (CHELA)
    const hand = makeGroup(patella, `Chela_Gripper_${label}`, [0, 0, 0.84]);
    const palm = shellSurface({
      length: 1.02,
      widths: [0.11, 0.28, 0.44, 0.46, 0.34, 0.16],
      heights: [0.09, 0.22, 0.29, 0.27, 0.19, 0.11],
      centerX: [0, 0, 0.01, 0.04, 0.08, 0.12],
      centerY: [0, 0.018, 0.016, 0.004, -0.008, -0.010],
      square: 0.86,
      detail: 0.013,
      seed: 101
    });
    mesh(hand, "Chela_manus_armor", surfaceGeometry(palm, 64, 64), m.chela);
    scatterDetails(hand, palm, m.ridge, m.setae, { seed: 924, grains: 280, hairs: 0, size: 0.011 });
    ellipsoid(hand, "Wrist_rotary_collar", [0, 0, 0.006], [0.115, 0.092, 0.060], m.membrane);

    // Dorsal & outer bronze carinae sculpting the broad armored palm
    mesh(hand, "Manus_dorsal_carina", sweep(
      [[0.02, 0.15, 0.14], [0.06, 0.27, 0.44], [0.12, 0.23, 0.76], [0.22, 0.11, 0.96]],
      [0.016, 0.026, 0.024, 0.016],
      0.65,
      8,
      24
    ), m.ridge);
    mesh(hand, "Manus_outer_flange", sweep(
      [[0.20, 0.02, 0.18], [0.42, 0.01, 0.48], [0.38, -0.01, 0.78], [0.24, -0.01, 0.96]],
      [0.018, 0.028, 0.024, 0.015],
      0.7,
      8,
      24
    ), m.ridge);

    // Hydraulic actuator barrel mounted on the inner palm driving the movable jaw
    mesh(hand, "Jaw_hydraulic_cylinder", sweep(
      [[-0.14, 0.04, 0.34], [-0.20, 0.03, 0.56], [-0.23, 0.02, 0.74]],
      [0.052, 0.054, 0.046],
      0.95,
      10,
      14
    ), m.membrane);

    // Bowed outer Fixed Crusher Finger with curved hooking tip + molar & serrated teeth
    mesh(hand, "Lower_crusher_finger", sweep(
      [
        [0.21, -0.010, 0.74],
        [0.31, -0.020, 1.04],
        [0.30, -0.026, 1.38],
        [0.16, -0.020, 1.66],
        [0.02, -0.012, 1.81]
      ],
      [0.155, 0.124, 0.088, 0.048, 0.011],
      0.78,
      18,
      44
    ), m.chela);
    mesh(hand, "Lower_finger_bronze_keel", sweep(
      [[0.33, 0.045, 0.72], [0.39, 0.030, 1.06], [0.34, 0.008, 1.42], [0.10, -0.008, 1.76]],
      [0.022, 0.020, 0.015, 0.005],
      0.7,
      8,
      24
    ), m.ridge);

    // Base crushing molars + sharp distal teeth along inner edge of fixed finger
    const fixedTeeth = [
      { z: 0.94, x: 0.21, r: 0.034, l: 0.048 },
      { z: 1.08, x: 0.24, r: 0.030, l: 0.054 },
      { z: 1.22, x: 0.24, r: 0.024, l: 0.058 },
      { z: 1.36, x: 0.22, r: 0.022, l: 0.062 },
      { z: 1.50, x: 0.18, r: 0.018, l: 0.056 },
      { z: 1.63, x: 0.12, r: 0.014, l: 0.044 }
    ];
    for (const t of fixedTeeth) {
      mesh(hand, "Fixed_jaw_grip_tooth", sweep(
        [[t.x, -0.012, t.z], [t.x - t.l, -0.010, t.z + 0.024]],
        [t.r, 0.004],
        0.8,
        7,
        5
      ), m.sting);
    }

    // Articulated Bowed Movable Crusher Finger (Tarsus/Dactylus) with interlocking teeth & hooked tip
    const finger = makeGroup(hand, `Movable_Gripper_Jaw_${label}`, [-0.21, -0.015, 0.80]);
    ellipsoid(finger, "Jaw_servo_condyle", [0, 0, 0.025], [0.118, 0.105, 0.118], m.membrane);
    mesh(finger, "Jaw_piston_rod", sweep(
      [[-0.02, 0.03, -0.08], [-0.07, 0.02, 0.14]],
      [0.024, 0.022],
      1.0,
      8,
      6
    ), m.sting);
    mesh(finger, "Upper_crusher_finger", sweep(
      [
        [0, 0, 0],
        [-0.08, 0.004, 0.30],
        [-0.05, 0.006, 0.62],
        [0.09, 0.004, 0.86],
        [0.19, 0.002, 1.00]
      ],
      [0.132, 0.098, 0.064, 0.034, 0.010],
      0.76,
      18,
      44
    ), m.sting);
    mesh(finger, "Upper_finger_bronze_ridge", sweep(
      [[-0.08, 0.032, 0.14], [-0.11, 0.036, 0.45], [0.04, 0.026, 0.82]],
      [0.018, 0.016, 0.006],
      0.75,
      6,
      18
    ), m.ridge);

    const movTeeth = [
      { z: 0.18, x: 0.02, r: 0.030, l: 0.045 },
      { z: 0.32, x: 0.01, r: 0.026, l: 0.052 },
      { z: 0.46, x: 0.02, r: 0.022, l: 0.056 },
      { z: 0.60, x: 0.04, r: 0.019, l: 0.054 },
      { z: 0.74, x: 0.09, r: 0.015, l: 0.044 }
    ];
    for (const t of movTeeth) {
      mesh(finger, "Movable_jaw_grip_tooth", sweep(
        [[t.x, 0, t.z], [t.x + t.l, 0, t.z + 0.020]],
        [t.r, 0.004],
        0.8,
        7,
        5
      ), m.ridge);
    }

    const muzzle = makeGroup(hand, `Gripper_Tip_${label}`, [0.02, 0, 1.48]);
    if (side === 1) landmarks.pincers = makeGroup(hand, "Gripper_label", [0.20, 0.35, 0.55]);
    return { side, base, femur, patella, hand, finger, muzzle };
  });
}

/**
 * 5 Exact Sculpted Metasoma Tail Segments with 6 Bronze Carinae + 360 Carinal Armor Spines,
 * replacing the stinger/aculeus with a proper Mechanical Cable Winch Assembly
 * (armored winch yoke, rotating wound-steel spool drum, hydraulic motor caps & fairlead nozzle).
 */
function buildTail(attachment, m, landmarks) {
  const lengths = [0.60, 0.70, 0.79, 0.87, 0.97];
  const widths = [0.245, 0.26, 0.252, 0.235, 0.204];
  const tail = [];
  let parent = attachment;

  for (let i = 0; i < 5; i++) {
    const L = lengths[i], w = widths[i];
    const g = makeGroup(parent, `Metasoma_${i + 1}`, i === 0 ? [0, 0, 0] : [0, 0, lengths[i - 1]]);
    const shell = shellSurface({
      length: L,
      widths: [w * 0.72, w, w * 0.97, w * 0.90, w * 0.66],
      heights: [w * 0.65, w * 0.92, w * 0.93, w * 0.80, w * 0.57],
      centerY: [0, 0.01, 0.019, 0.006, 0],
      square: 0.68,
      detail: 0.012,
      groove: 0.013
    });
    mesh(g, "Metasomal_armor_segment", surfaceGeometry(shell, 36, 42), m.tail);
    ellipsoid(g, "Intersegmental_servo_collar", [0, 0, 0.009], [w * 0.74, w * 0.71, 0.055], m.membrane, 18);

    for (const v of [0.085, 0.17, 0.33, 0.415, 0.65, 0.85]) {
      const points = [];
      for (let j = 0; j <= 14; j++) {
        const pt = shell(0.09 + (j / 14) * 0.83, v);
        points.push([pt.x, pt.y, pt.z]);
      }
      mesh(g, "Metasomal_bronze_carina", sweep(points, [0.010, 0.020, 0.018, 0.011], 0.9, 7, 20), m.ridge);
      for (let j = 0; j < 10; j++) {
        const pPos = shell(0.12 + (j / 10) * 0.79, v);
        const n = new THREE.Vector3(Math.cos(v * Math.PI * 2), Math.sin(v * Math.PI * 2), -0.18).normalize();
        const tip = pPos.clone().addScaledVector(n, 0.032 + (i === 4 ? 0.012 : 0));
        mesh(g, "Carinal_armor_spike", sweep([[pPos.x, pPos.y, pPos.z], [tip.x, tip.y, tip.z]], [0.018, 0.001], 1, 6, 3), m.ridge);
      }
    }
    scatterDetails(g, shell, m.ridge, m.setae, { seed: 1200 + i, grains: 28, hairs: 0, size: 0.011 });
    tail.push(g);
    parent = g;
  }

  // TAIL TIP REPLACEMENT: Sculpted Heavy Cable Winch Assembly (replaces biological stinger!)
  const telson = makeGroup(parent, "Tail_Winch_Head", [0, 0, lengths[4]]);

  // Armored winch housing & twin side-yoke cheek arms cradling the cable drum
  const housing = shellSurface({
    length: 0.36,
    widths: [0.12, 0.22, 0.26, 0.24, 0.18],
    heights: [0.10, 0.18, 0.20, 0.16, 0.11],
    centerY: [0, -0.01, -0.02, -0.02, -0.02],
    square: 0.85,
    detail: 0.007
  });
  mesh(telson, "Winch_gearbox_housing", surfaceGeometry(housing, 32, 32), m.tail);
  ellipsoid(telson, "Winch_wrist_collar", [0, 0, 0.01], [0.14, 0.13, 0.07], m.membrane, 16);

  for (const sx of [-1, 1]) {
    mesh(telson, "Winch_yoke_cheek", sweep(
      [[sx * 0.18, -0.01, 0.18], [sx * 0.24, -0.04, 0.34], [sx * 0.23, -0.11, 0.50], [sx * 0.14, -0.24, 0.64]],
      [0.055, 0.068, 0.056, 0.040],
      0.72,
      10,
      20
    ), m.telson);
    ellipsoid(telson, "Winch_motor_cap", [sx * 0.27, -0.06, 0.38], [0.055, 0.105, 0.105], m.ridge, 14);
    ellipsoid(telson, "Winch_tension_lamp", [sx * 0.30, -0.06, 0.38], [0.028, 0.045, 0.045], m.furnaceGlow, 10);
  }

  // Rotating horizontal Steel Winch Drum + Coiled Wire Cable Wraps
  const winchDrum = makeGroup(telson, "Winch_Spool_Drum", [0, -0.06, 0.38]);
  mesh(winchDrum, "Winch_spool_core", sweep(
    [[-0.21, 0, 0], [0, 0, 0], [0.21, 0, 0]],
    [0.10, 0.10, 0.10],
    1.0,
    18,
    8
  ), m.ventral);
  // Twin bronze spool flanges
  for (const fx of [-0.18, 0.18]) {
    mesh(winchDrum, "Winch_spool_flange", sweep(
      [[fx - 0.018, 0, 0], [fx + 0.018, 0, 0]],
      [0.17, 0.17],
      1.0,
      20,
      4
    ), m.ridge);
  }
  // Wound braided-steel cable coils around the drum (rotates visibly when reeling!)
  const coilPts = [];
  const COIL_TURNS = 7;
  const COIL_STEPS = 84;
  for (let k = 0; k <= COIL_STEPS; k++) {
    const t = k / COIL_STEPS;
    const ang = t * COIL_TURNS * Math.PI * 2;
    const cx = -0.15 + t * 0.30;
    coilPts.push([cx, Math.cos(ang) * 0.132, Math.sin(ang) * 0.132]);
  }
  mesh(winchDrum, "Winch_wound_cable", sweep(coilPts, [0.017, 0.017], 1.0, 6, COIL_STEPS), m.sting);

  // Sculpted Fairlead Roller Guide + Hawse Nozzle extending down/forward at the exact IK tip
  mesh(telson, "Winch_fairlead_neck", sweep(
    [[0, -0.09, 0.44], [0, -0.20, 0.60], [0, -0.34, 0.72], [0, -0.427, 0.758]],
    [0.095, 0.082, 0.074, 0.068],
    0.88,
    14,
    24
  ), m.telson);
  const fairleadPts = [];
  for (let k = 0; k <= 24; k++) {
    const a = (k / 24) * Math.PI * 2;
    fairleadPts.push([Math.cos(a) * 0.092, -0.41 + Math.sin(a) * 0.055, 0.745 + Math.sin(a) * 0.065]);
  }
  mesh(telson, "Fairlead_roller_collar", sweep(fairleadPts, [0.022, 0.022], 1.0, 8, 24), m.ridge);

  const stingTip = makeGroup(telson, "Winch_fairlead_tip", [0, -0.427, 0.758]);
  ellipsoid(stingTip, "Winch_emitter_core", [0, 0, 0], [0.056, 0.056, 0.056], m.furnaceGlow, 14);
  landmarks.telson = makeGroup(telson, "Winch_label", [0.22, 0.02, 0.36]);
  landmarks.metasoma = makeGroup(tail[2], "Metasoma_label", [0.26, 0.13, 0.38]);

  return { tail, telson, stingTip, winchDrum };
}

export function createMechanicalScorpion() {
  const root = new THREE.Group();
  root.name = "Mecha_Pandinus_imperator";
  const body = makeGroup(root, "Body");
  const materials = createMaterials();
  const landmarks = {};
  const mesosoma = buildTorso(body, materials, landmarks);
  const legs = buildLegs(body, materials);
  const pedipalps = buildPedipalps(body, materials, landmarks);
  const { tail, telson, stingTip, winchDrum } = buildTail(mesosoma.socket, materials, landmarks);

  consolidate(root);

  const nodes = [
    root,
    body,
    mesosoma.root,
    ...mesosoma.segments.map(s => s.node),
    ...legs.flatMap(l => l.links),
    ...pedipalps.flatMap(p => [p.base, p.femur, p.patella, p.hand, p.finger]),
    ...tail,
    telson
  ];

  let parts = 0;
  const tangent = new THREE.Vector3();
  const normal = new THREE.Vector3();
  root.traverse(obj => {
    if (obj instanceof THREE.Mesh) {
      const material = obj.material;
      if (material && material.normalMap && obj.geometry.getAttribute("uv")) {
        obj.geometry.computeTangents();
        const tangents = obj.geometry.getAttribute("tangent");
        const normals = obj.geometry.getAttribute("normal");
        if (tangents && normals) {
          for (let i = 0; i < tangents.count; i++) {
            tangent.fromBufferAttribute(tangents, i);
            if (tangent.lengthSq() < 0.01 || !Number.isFinite(tangent.lengthSq())) {
              normal.fromBufferAttribute(normals, i).normalize();
              tangent.set(Math.abs(normal.x) < 0.8 ? 1 : 0, Math.abs(normal.x) < 0.8 ? 0 : 1, 0);
              tangent.addScaledVector(normal, -tangent.dot(normal)).normalize();
            } else {
              tangent.normalize();
            }
            tangents.setXYZW(i, tangent.x, tangent.y, tangent.z, tangents.getW(i) < 0 ? -1 : 1);
          }
        }
      }
      parts++;
    }
  });

  return {
    root,
    body,
    legs,
    mesosoma,
    pedipalps,
    tail,
    telson,
    stingTip,
    winchDrum,
    nodes,
    materials,
    landmarks,
    stats: { parts, joints: nodes.length }
  };
}
