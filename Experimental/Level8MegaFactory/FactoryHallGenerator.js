import * as THREE from "three";
import {
  createConveyorBeltSet,
  createCraneYellowArmorTexture,
  createFactoryFloorSet,
  createMoltenSteelTexture,
  createRobotArmSteelTexture,
} from "./ProceduralFactoryTextures.js";
import {
  createArticulatedWeldingRobot,
  createHydraulicStampingPress,
  createMoltenCrucibleForge,
  createSuspendedTriplePodHoist,
  createT9HeavyGantryCrane,
} from "./IndustrialMachinesBuilder.js";

/*==========================================================================================================================================
  LEVEL 8 — THE AUTOMATED MEGA-FACTORY HALL GENERATOR (1,200m × 104m × 44m)
  - 3 Parallel High-Speed Bidirectional Steel Conveyor Belts with independent scrolling UV textures & Green/Red LED strips
  - Elevated Overhead Gantry-Crane Rails (x = ±13.5m, y = 11.5m) with glowing Launch & Exit Ramps for Conveyor Split overtakes!
  - 4 Overhead Optical Safety-Routing Laser Sensor Gates
  - 6 Giant Hydraulic Stamping Presses, 10 Articulated 30-ft Welding Robots, 4 T9 Heavy Cranes, 4 Triple-Pod Hoists & 6 Molten Crucibles!
  - Pitch-Black Moody Industrial Atmosphere with Volumetric Floodlight Cones & Glowing Molten Slag Drainage Channels!
==========================================================================================================================================*/

export const FACTORY_CONFIG = {
  length: 1200, // z = -600 .. +600
  width: 106,
  height: 44,
  belts: [
    { id: "west", x: -22, width: 13.5, baseDir: 1, baseSpeed: 54 },
    { id: "center", x: 0, width: 17.5, baseDir: 1, baseSpeed: 58 }, // Primary Conveyor Split Reversing Belt!
    { id: "east", x: 22, width: 13.5, baseDir: 1, baseSpeed: 54 },
  ],
  gantryRails: [
    { id: "rail_west", x: -12.5, y: 11.5, width: 4.8 },
    { id: "rail_east", x: 12.5, y: 11.5, width: 4.8 },
  ],
  sensorGateZs: [-320, -80, 160, 360],
  rampZones: [
    { startZ: -390, topZ: -345, endZ: -175, exitZ: -130 },
    { startZ: -145, topZ: -100, endZ: 70, exitZ: 115 },
    { startZ: 95, topZ: 140, endZ: 310, exitZ: 355 },
  ],
};

function createVolumetricBeamMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color("#ffbe6b") },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float fadeY = smoothstep(0.0, 0.85, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
        float edge = pow(abs(dot(vNormal, vView)), 1.6);
        gl_FragColor = vec4(uColor, fadeY * edge * 0.14);
      }
    `,
  });
}

export function generateAutomatedMegaFactory() {
  const root = new THREE.Group();
  root.name = "AutomatedMegaFactoryRoot";

  // ── Shared High-Detail Industrial PBR Materials ──
  const floorTex = createFactoryFloorSet();
  const craneYellowTex = createCraneYellowArmorTexture("02");
  const robotTex = createRobotArmSteelTexture();
  const moltenTex = createMoltenSteelTexture();

  const mats = {
    floor: new THREE.MeshStandardMaterial({
      map: floorTex.map,
      bumpMap: floorTex.bumpMap,
      bumpScale: 0.45,
      roughness: 0.44, // Oil-slick reflective dark factory floor!
      metalness: 0.58,
    }),
    darkWall: new THREE.MeshStandardMaterial({ color: "#0b0e13", roughness: 0.82, metalness: 0.45 }),
    charcoalSteel: new THREE.MeshStandardMaterial({ color: "#1d2229", roughness: 0.54, metalness: 0.74 }),
    gunmetal: new THREE.MeshStandardMaterial({ color: "#343d48", roughness: 0.44, metalness: 0.82 }),
    chrome: new THREE.MeshStandardMaterial({ color: "#cfd8e3", roughness: 0.16, metalness: 0.96 }),
    hoseBlack: new THREE.MeshStandardMaterial({ color: "#111418", roughness: 0.85, metalness: 0.15 }),
    craneYellow: new THREE.MeshStandardMaterial({ map: craneYellowTex, roughness: 0.44, metalness: 0.42 }),
    robotSteel: new THREE.MeshStandardMaterial({ map: robotTex, roughness: 0.48, metalness: 0.68 }),
    moltenSteel: new THREE.MeshStandardMaterial({
      map: moltenTex,
      emissiveMap: moltenTex,
      emissive: new THREE.Color("#ff7a14"),
      emissiveIntensity: 3.4,
      roughness: 0.25,
      metalness: 0.1,
    }),
    amberGlow: new THREE.MeshStandardMaterial({ color: "#ffd88a", emissive: "#ff9e22", emissiveIntensity: 4.5 }),
    redBeaconGlow: new THREE.MeshStandardMaterial({ color: "#ff7a66", emissive: "#ff2a18", emissiveIntensity: 5.5 }),
    whiteGlow: new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#e8f4ff", emissiveIntensity: 4.2 }),
    arcGlow: new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#55dcff", emissiveIntensity: 10.0 }),
    rampGlow: new THREE.MeshStandardMaterial({ color: "#ffaa2b", emissive: "#ff8811", emissiveIntensity: 2.6 }),
  };

  const L = FACTORY_CONFIG.length;
  const W = FACTORY_CONFIG.width;
  const H = FACTORY_CONFIG.height;

  // ── 1. Pitch-Black Moody Gigafactory Shell, Floor & Glowing Molten Slag Drainage Channels! ──
  const floor = new THREE.Mesh(new THREE.BoxGeometry(W, 1.4, L), mats.floor);
  floor.position.set(0, -0.7, 0);
  floor.receiveShadow = true;
  root.add(floor);

  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(W + 6, 2.0, L), mats.darkWall);
  ceiling.position.set(0, H + 1.0, 0);
  root.add(ceiling);

  for (const s of [-1, 1]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(2.4, H, L), mats.darkWall);
    wall.position.set(s * (W * 0.5 + 1.2), H * 0.5, 0);
    root.add(wall);

    // Glowing molten slag floor drainage troughs along both outer foundry aisles!
    const slagTrough = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.16, L - 40), mats.moltenSteel);
    slagTrough.position.set(s * 34.5, 0.05, 0);
    root.add(slagTrough);
  }

  // Heavy Vaulted Industrial Steel Stanchions, Roof Trusses & Overhead Crane I-Beam Monorails!
  const beamMat = createVolumetricBeamMaterial();
  const volBeamGeo = new THREE.ConeGeometry(16, 36, 18, 1, true);

  for (let z = -L * 0.5 + 24; z <= L * 0.5 - 24; z += 44) {
    for (const s of [-1, 1]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(3.2, H, 3.6), mats.charcoalSteel);
      col.position.set(s * (W * 0.5 - 2.0), H * 0.5, z);
      root.add(col);
    }
    const roofTruss = new THREE.Mesh(new THREE.BoxGeometry(W, 2.8, 2.6), mats.charcoalSteel);
    roofTruss.position.set(0, H - 1.8, z);
    root.add(roofTruss);

    // Dramatic Overhead Sodium-Vapor Floodlights + Volumetric Light Cones piercing the dark smoky hall!
    if (Math.abs(z) % 88 < 45) {
      const fixture = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.9, 1.8), mats.amberGlow);
      fixture.position.set(0, H - 3.6, z);
      root.add(fixture);

      const cone = new THREE.Mesh(volBeamGeo, beamMat);
      cone.position.set(0, H - 21.5, z);
      root.add(cone);

      const spot = new THREE.PointLight(0xffb45c, 155, 88, 1.55);
      spot.position.set(0, H - 6.0, z);
      root.add(spot);
    }
  }

  // Longitudinal Heavy Overhead Crane Monorail I-Beams (carrying T9 Heavy Cranes, Triple-Pod Hoists & 30-ft Welding Robots!)
  for (const rx of [-32, -18, 0, 18, 32]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.2, L), mats.gunmetal);
    rail.position.set(rx, rx === 0 ? 37 : Math.abs(rx) === 18 ? 34 : 31, 0);
    root.add(rail);
  }

  // ── 2. 3 Parallel High-Speed Bidirectional Steel Conveyor Belts (Independent Scrolling UVs + LED Status Strips!) ──
  const belts = [];
  for (const bCfg of FACTORY_CONFIG.belts) {
    const texSet = createConveyorBeltSet();
    const beltMat = new THREE.MeshStandardMaterial({
      map: texSet.map,
      bumpMap: texSet.bumpMap,
      bumpScale: 0.4,
      roughness: 0.42,
      metalness: 0.72,
    });

    const beltMesh = new THREE.Mesh(new THREE.BoxGeometry(bCfg.width, 0.42, L - 24), beltMat);
    beltMesh.position.set(bCfg.x, 0.21, 0);
    beltMesh.receiveShadow = true;
    root.add(beltMesh);

    // Dynamic LED Status Guide Strips along BOTH edges of each conveyor belt (GREEN Forward / FLASHING RED Reversed!)
    const ledMat = new THREE.MeshStandardMaterial({
      color: "#22c55e",
      emissive: "#16a34a",
      emissiveIntensity: 3.6,
      roughness: 0.2,
    });
    for (const s of [-1, 1]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.32, L - 24), ledMat);
      strip.position.set(bCfg.x + s * (bCfg.width * 0.5 + 0.35), 0.36, 0);
      root.add(strip);
    }

    belts.push({
      ...bCfg,
      map: texSet.map,
      bumpMap: texSet.bumpMap,
      ledMat,
      currentSpeed: bCfg.baseSpeed * bCfg.baseDir,
      targetSpeed: bCfg.baseSpeed * bCfg.baseDir,
      reversed: false,
      reverseTimer: 0,
    });
  }

  // ── 3. Elevated Overhead Gantry-Crane Rails (x = ±12.5m, y = 11.5m) + Glowing Launch & Landing Ramps! ──
  for (const rCfg of FACTORY_CONFIG.gantryRails) {
    for (const rz of FACTORY_CONFIG.rampZones) {
      const flatLen = rz.endZ - rz.topZ;
      const flatMid = (rz.topZ + rz.endZ) * 0.5;

      // Elevated grated steel gantry rail catwalk track
      const deck = new THREE.Mesh(new THREE.BoxGeometry(rCfg.width, 0.8, flatLen), mats.gunmetal);
      deck.position.set(rCfg.x, rCfg.y, flatMid);
      root.add(deck);

      // Glowing amber side guard rails on the elevated gantry track
      for (const s of [-1, 1]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.45, flatLen), mats.rampGlow);
        rail.position.set(rCfg.x + s * (rCfg.width * 0.46), rCfg.y + 0.55, flatMid);
        root.add(rail);
      }

      // Support steel struts down to factory floor
      for (const sz of [rz.topZ + 8, flatMid, rz.endZ - 8]) {
        const strut = new THREE.Mesh(new THREE.BoxGeometry(0.85, rCfg.y, 0.85), mats.charcoalSteel);
        strut.position.set(rCfg.x, rCfg.y * 0.5, sz);
        root.add(strut);
      }

      // Angled Launch Ramp UP (startZ -> topZ) & Exit Ramp DOWN (endZ -> exitZ)!
      const upRun = rz.topZ - rz.startZ;
      const rampHyp = Math.hypot(upRun, rCfg.y);
      const rampAngle = Math.atan2(rCfg.y, upRun);

      const upRamp = new THREE.Mesh(new THREE.BoxGeometry(rCfg.width, 0.65, rampHyp), mats.gunmetal);
      upRamp.position.set(rCfg.x, rCfg.y * 0.5, (rz.startZ + rz.topZ) * 0.5);
      upRamp.rotation.x = -rampAngle;
      root.add(upRamp);

      const upGlow = new THREE.Mesh(new THREE.BoxGeometry(rCfg.width * 0.5, 0.16, rampHyp * 0.92), mats.rampGlow);
      upGlow.position.set(rCfg.x, rCfg.y * 0.5 + 0.36, (rz.startZ + rz.topZ) * 0.5);
      upGlow.rotation.x = -rampAngle;
      root.add(upGlow);

      const downRamp = new THREE.Mesh(new THREE.BoxGeometry(rCfg.width, 0.65, rampHyp), mats.gunmetal);
      downRamp.position.set(rCfg.x, rCfg.y * 0.5, (rz.endZ + rz.exitZ) * 0.5);
      downRamp.rotation.x = rampAngle;
      root.add(downRamp);
    }
  }

  // ── 4. 4 Overhead Optical Safety-Routing Laser Sensor Gates (Trigger The Conveyor Split!) ──
  const sensorGates = [];
  for (const gz of FACTORY_CONFIG.sensorGateZs) {
    const g = new THREE.Group();
    g.position.set(0, 0, gz);

    for (const s of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(1.4, 10.5, 1.8), mats.craneYellow);
      post.position.set(s * 9.8, 5.25, 0);
      g.add(post);
    }
    const header = new THREE.Mesh(new THREE.BoxGeometry(21.2, 2.0, 2.2), mats.charcoalSteel);
    header.position.set(0, 10.4, 0);
    g.add(header);

    const laserMat = new THREE.MeshBasicMaterial({
      color: "#22c55e",
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const laserPlane = new THREE.Mesh(new THREE.PlaneGeometry(18.2, 9.2), laserMat);
    laserPlane.position.set(0, 4.8, 0);
    g.add(laserPlane);

    const beaconMat = new THREE.MeshStandardMaterial({
      color: "#22c55e",
      emissive: "#22c55e",
      emissiveIntensity: 4.8,
    });
    const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 1.1, 10), beaconMat);
    beacon.position.set(0, 11.9, 0);
    g.add(beacon);

    root.add(g);
    sensorGates.push({ z: gz, laserMat, beaconMat, cooldown: 0 });
  }

  // ── 5. 6 GIANT 4-COLUMN HYDRAULIC STAMPING PRESSES (Hammering White-Hot Forged Steel!) ──
  const presses = [];
  const pressSpecs = [
    { x: 0, z: -430, span: 21, phase: 0.0 },
    { x: -22, z: -210, span: 16.5, phase: 1.4 },
    { x: 22, z: -20, span: 16.5, phase: 2.8 },
    { x: 0, z: 120, span: 21, phase: 0.9 },
    { x: -22, z: 270, span: 16.5, phase: 2.1 },
    { x: 0, z: 455, span: 21, phase: 3.5 },
  ];
  for (const ps of pressSpecs) {
    const p = createHydraulicStampingPress(mats, ps.span);
    p.root.position.set(ps.x, 0, ps.z);
    root.add(p.root);
    presses.push({ ...p, x: ps.x, z: ps.z, phase: ps.phase, wasDown: false, jammed: false });
  }

  // ── 6. 10 PAPERBLUE 30-FOOT ARTICULATED WELDING ROBOTS ON OVERHEAD CEILING RAILS! ──
  const weldingRobots = [];
  for (let i = 0; i < 10; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const baseZ = -470 + i * 104;
    const bot = createArticulatedWeldingRobot(mats, side);
    bot.root.position.set(side * 32, 30.2, baseZ);
    bot.root.rotation.y = side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    root.add(bot.root);
    weldingRobots.push({
      ...bot,
      side,
      baseZ,
      phase: i * 1.15,
      haywireTimer: 0,
    });
  }

  // ── 7. 4 STAR CITIZEN "02 · T9 HEAVY" YELLOW HYDRAULIC GANTRY CRANES! ──
  const t9Cranes = [];
  for (let i = 0; i < 4; i++) {
    const crane = createT9HeavyGantryCrane(mats);
    const baseZ = -420 + i * 270;
    crane.root.position.set(0, 36.2, baseZ);
    root.add(crane.root);
    t9Cranes.push({
      ...crane,
      baseZ,
      phase: i * 1.6,
      payloadDropped: false,
    });
  }

  // ── 8. 4 IOAN DUMITRESCU OVERHEAD RAIL TRIPLE-POD X-BRACED CARGO HOISTS! ──
  const tripleHoists = [];
  for (let i = 0; i < 4; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const hoist = createSuspendedTriplePodHoist(mats);
    const baseZ = -340 + i * 240;
    hoist.root.position.set(side * 18, 33.2, baseZ);
    root.add(hoist.root);
    tripleHoists.push({ ...hoist, side, baseZ, phase: i * 1.9 });
  }

  // ── 9. 6 MOLTEN STEEL POURING CRUCIBLE LADLES & INGOT FOUNDRIES! ──
  const crucibles = [];
  for (let i = 0; i < 6; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const z = -440 + i * 175;
    const forge = createMoltenCrucibleForge(mats, side);
    forge.root.position.set(side * 40, 0, z);
    root.add(forge.root);
    crucibles.push({ ...forge, side, x: side * 40, z, phase: i * 1.3 });
  }

  return {
    root,
    mats,
    moltenTex,
    belts,
    sensorGates,
    presses,
    weldingRobots,
    t9Cranes,
    tripleHoists,
    crucibles,
    stats: {
      lengthM: L,
      belts: belts.length,
      presses: presses.length,
      weldingRobots: weldingRobots.length,
      t9Cranes: t9Cranes.length,
      tripleHoists: tripleHoists.length,
      crucibles: crucibles.length,
    },
  };
}
