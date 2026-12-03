import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Sky } from "three/examples/jsm/objects/Sky.js";
import { generateSuspensionBridge, DEFAULT_BRIDGE_PARAMS } from "./ProceduralBridgeGenerator.js";
import { generateConstructionZones } from "./ProceduralConstruction.js";
import { createTrafficSimulation } from "./ProceduralTraffic.js";
import { createProceduralOcean, OCEAN_PRESETS } from "./ProceduralOcean.js";
import { createProceduralClouds, CLOUD_PRESETS } from "./ProceduralClouds.js";
import { createBridgeWindSway, WIND_PRESETS } from "./BridgeWindSway.js";
import { createProceduralDrySeabed } from "./ProceduralDrySeabed.js";
import { createProceduralCargoShips } from "./ProceduralCargoShips.js";
import { createProceduralWeatherFX, WEATHER_FX_PRESETS } from "./ProceduralWeatherFX.js";
import { createBridgeFailureSystem } from "./BridgeFailureSystem.js";

/*==========================================================================================================================================
  LEVEL 1 — PROCEDURAL DOUBLE-DECK SUSPENSION BRIDGE + 3D GERSTNER OCEAN + VOLUMETRIC CLOUDS + TRAFFIC + ROADWORK
==========================================================================================================================================*/

const ENV_PRESETS = {
  golden: {
    label: "Golden Hour Bay",
    elevation: 9.5,
    azimuth: 132,
    turbidity: 6.5,
    rayleigh: 2.6,
    mieCoefficient: 0.008,
    mieDirectionalG: 0.86,
    sunColor: 0xffd2a1,
    sunIntensity: 3.1,
    hemiSky: 0x9ec5e8,
    hemiGround: 0x2b3640,
    hemiIntensity: 0.9,
    skyTop: 0x2d5e94,
    skyHorizon: 0xd3a782,
    cloudLit: 0xffe4c4,
    cloudShadow: 0x4b5368,
    fogColor: 0xb99d84,
    fogDensity: 0.00036,
    exposure: 0.96,
    lampGlow: 2.2,
    tunnelGlow: 3.0,
  },
  midday: {
    label: "Midday Clear",
    elevation: 44,
    azimuth: 145,
    turbidity: 2.2,
    rayleigh: 1.35,
    mieCoefficient: 0.003,
    mieDirectionalG: 0.78,
    sunColor: 0xfff8eb,
    sunIntensity: 3.3,
    hemiSky: 0xc2dff8,
    hemiGround: 0x3b4852,
    hemiIntensity: 1.1,
    skyTop: 0x2c6eb8,
    skyHorizon: 0xbad6ee,
    cloudLit: 0xffffff,
    cloudShadow: 0x677c96,
    fogColor: 0xbfd4e6,
    fogDensity: 0.00022,
    exposure: 1.0,
    lampGlow: 0.25,
    tunnelGlow: 2.4,
  },
  storm: {
    label: "Pacific Storm",
    elevation: 18,
    azimuth: 165,
    turbidity: 14.0,
    rayleigh: 0.9,
    mieCoefficient: 0.025,
    mieDirectionalG: 0.65,
    sunColor: 0xb8c8d8,
    sunIntensity: 1.45,
    hemiSky: 0x7b8d9e,
    hemiGround: 0x1f2830,
    hemiIntensity: 1.05,
    skyTop: 0x253240,
    skyHorizon: 0x6f7f8c,
    cloudLit: 0x9aa8b6,
    cloudShadow: 0x232b34,
    fogColor: 0x6f7e8a,
    fogDensity: 0.00078,
    exposure: 0.88,
    lampGlow: 3.2,
    tunnelGlow: 3.8,
  },
  twilight: {
    label: "Twilight Dusk",
    elevation: 1.4,
    azimuth: 118,
    turbidity: 9.0,
    rayleigh: 3.4,
    mieCoefficient: 0.012,
    mieDirectionalG: 0.9,
    sunColor: 0xff8c52,
    sunIntensity: 1.5,
    hemiSky: 0x3b537a,
    hemiGround: 0x131924,
    hemiIntensity: 0.68,
    skyTop: 0x13203b,
    skyHorizon: 0x73454a,
    cloudLit: 0xff9b71,
    cloudShadow: 0x222638,
    fogColor: 0x2c374b,
    fogDensity: 0.00055,
    exposure: 0.88,
    lampGlow: 5.5,
    tunnelGlow: 4.8,
  },
};

function createCoastalHeadland(zCenter, zSign, bridgeHalfLen, deckY, effectiveTrussD) {
  const segX = 56;
  const segZ = 40;
  const width = 950;
  const depth = 520;
  const geo = new THREE.PlaneGeometry(width, depth, segX, segZ);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const cRock = new THREE.Color("#52514e");
  const cCliff = new THREE.Color("#6e665c");
  const cGrass = new THREE.Color("#3a4d34");
  const cShore = new THREE.Color("#3b3a36");
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const lx = pos.getX(i);
    const lz = pos.getZ(i);
    const worldZ = zCenter + lz;

    const inland = worldZ * zSign - (bridgeHalfLen - 160);
    const shoreMask = Math.max(0, Math.min(1, inland / 150));
    const smoothShore = shoreMask * shoreMask * (3 - 2 * shoreMask);

    const ridge =
      Math.sin(lx * 0.009 + zSign * 1.1) * 34 +
      Math.cos(lz * 0.013 - lx * 0.005) * 26 +
      Math.sin(lx * 0.028 + lz * 0.022) * 11 +
      Math.cos(lx * 0.065 - lz * 0.05) * 4.5;

    let h = -18 + smoothShore * (78 + ridge + Math.min(95, Math.abs(lx) * 0.22));

    // Carve clean roadbed corridor below bottom deck so neither deck intersects terrain!
    const roadDist = Math.abs(lx);
    if (roadDist < 56 && inland > -24) {
      const roadBlend = Math.max(0, Math.min(1, (roadDist - 24) / 32));
      const smoothRoad = roadBlend * roadBlend * (3 - 2 * roadBlend);
      const targetRoadY = deckY - effectiveTrussD - 2.4;
      h = targetRoadY * (1 - smoothRoad) + h * smoothRoad;
    }

    pos.setY(i, h);

    if (h < 5) tmp.copy(cShore);
    else if (h < 34) tmp.copy(cRock).lerp(cCliff, Math.abs(Math.sin(h * 0.24)));
    else {
      const grassMix = Math.max(0, Math.min(1, (h - 30) / 38));
      tmp.copy(cCliff).lerp(cGrass, grassMix * 0.82);
    }
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }

  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.94, metalness: 0.02 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(0, 0, zCenter);
  mesh.receiveShadow = true;
  return mesh;
}

export function bootBridgeViewer() {
  const container = document.getElementById("viewport");
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.96;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xb99d84, 0.00042);

  const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.6, 6500);
  camera.position.set(275, 132, 345);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.minDistance = 6;
  controls.maxDistance = 1600;
  controls.target.set(0, 68, 0);

  // Lights
  const sunLight = new THREE.DirectionalLight(0xffd2a1, 3.1);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 20;
  sunLight.shadow.camera.far = 1600;
  const sBound = 460;
  sunLight.shadow.camera.left = -sBound;
  sunLight.shadow.camera.right = sBound;
  sunLight.shadow.camera.top = sBound;
  sunLight.shadow.camera.bottom = -sBound;
  sunLight.shadow.bias = -0.00045;
  scene.add(sunLight);

  const hemiLight = new THREE.HemisphereLight(0x9ec5e8, 0x2b3640, 0.9);
  scene.add(hemiLight);

  // Local warm point light that rides cleanly inside the Bottom Deck when viewing/driving underneath!
  const deckAccentLight = new THREE.PointLight(0xffd699, 0, 75, 1.5);
  scene.add(deckAccentLight);

  // Physical Sky + PMREM Environment Reflections
  const sky = new Sky();
  sky.scale.setScalar(10000);
  scene.add(sky);
  const pmrem = new THREE.PMREMGenerator(renderer);
  let envRT = null;

  // 3D Gerstner Wave Ocean + Dry Seabed Skeleton Canyon + Volumetric Sky Clouds + Aeroelastic Wind Sway Engine!
  const ocean = createProceduralOcean({ towerHalfSpan: 224, shoreHalfLen: 544 });
  scene.add(ocean.group);

  const drySeabed = createProceduralDrySeabed({ halfMain: 224 });
  scene.add(drySeabed.group);

  const clouds = createProceduralClouds();
  scene.add(clouds.group);

  const cargoShips = createProceduralCargoShips({ halfMain: 224, deckWidth: 38 });
  scene.add(cargoShips.root);

  const weatherFX = createProceduralWeatherFX();
  scene.add(weatherFX.root);

  const failureSystem = createBridgeFailureSystem();
  scene.add(failureSystem.root);

  const windSway = createBridgeWindSway();

  // Connect Cargo Ship Smash -> Optional Automatic Cable Snap or Bridge Split Failure!
  let pendingShipFailureTimer = -1;
  let pendingShipFailureSpec = null;
  cargoShips.setOnSmashImpact(({ z, sideSign }) => {
    if (failureSystem.getShipTriggersFailure() && failureSystem.getState().mode === "intact") {
      // Trigger realistic progressive cable snap (70%) or full bridge split (30%) 1.0s after ship & containers slam the deck!
      pendingShipFailureTimer = 1.0;
      pendingShipFailureSpec = { z, sideSign };
    }
  });

  // Simulation & World State
  const params = { ...DEFAULT_BRIDGE_PARAMS };
  const simSettings = {
    trafficCount: 72,
    constructionCount: 4,
    constructionSeed: 2026,
    activeDeck: "top",
    driveMode: false,
    worldMode: "ocean", // "ocean" (Rising Under-Deck Surge Waves) | "dry" (Dry Seabed w/ Giant Skeletons & Bones)
    surgeLevel: 0.88,   // 0..1 rising water level up to very bottom of lower bridge deck (never passes it!)
    oceanPreset: "choppy",
    oceanIntensity: OCEAN_PRESETS.choppy.intensity,
    cloudPreset: "cumulus",
    cloudCoverage: CLOUD_PRESETS.cumulus.coverage,
    windPreset: "breeze",
    windIntensity: WIND_PRESETS.breeze.intensity,
    weatherFxPreset: "clear",
    mistLevel: WEATHER_FX_PRESETS.clear.mist,
  };

  let activeEnv = "golden";
  let bridge = null;
  let construction = null;
  let traffic = null;
  let headlands = [];
  let flyTarget = null;
  const keys = new Set();

  function applyWindPreset(presetKey) {
    simSettings.windPreset = presetKey;
    const wp = WIND_PRESETS[presetKey] || WIND_PRESETS.breeze;
    simSettings.windIntensity = wp.intensity;
    windSway.setPreset(presetKey);
    const sl = document.getElementById("param-wind");
    const val = document.getElementById("param-wind-val");
    if (sl) sl.value = String(wp.intensity);
    if (val) val.textContent = `${wp.speedKmh} km/h`;
    updateHudBadges();
  }

  function applyWeatherFxPreset(presetKey) {
    simSettings.weatherFxPreset = presetKey;
    const wp = WEATHER_FX_PRESETS[presetKey] || WEATHER_FX_PRESETS.clear;
    simSettings.mistLevel = wp.mist;
    weatherFX.setPreset(presetKey);
    const sl = document.getElementById("param-mist");
    const val = document.getElementById("param-mist-val");
    if (sl) sl.value = String(wp.mist);
    if (val) val.textContent = `${Math.round(wp.mist * 100)}%`;
    // Automatically pair heavy blizzard / storm downpour with matching clouds & strong wind sway!
    if (presetKey === "blizzard") {
      applyCloudPreset("tempest");
      applyWindPreset("gale");
    } else if (presetKey === "storm") {
      applyCloudPreset("overcast");
      applyWindPreset("gale");
    } else if (presetKey === "snow") {
      applyCloudPreset("overcast");
    }
    updateHudBadges();
  }

  function applyWorldMode(mode) {
    simSettings.worldMode = mode === "dry" ? "dry" : "ocean";
    const isDry = simSettings.worldMode === "dry";
    ocean.group.visible = !isDry;
    cargoShips.root.visible = !isDry;
    drySeabed.group.visible = isDry;
    if (isDry) cargoShips.clearWreck();
    const surgeWrap = document.getElementById("surge-field");
    if (surgeWrap) surgeWrap.style.opacity = isDry ? "0.42" : "1";
    updateHudBadges();
  }

  function applyOceanPreset(presetKey, { syncWind = true } = {}) {
    simSettings.oceanPreset = presetKey;
    const op = OCEAN_PRESETS[presetKey] || OCEAN_PRESETS.choppy;
    simSettings.oceanIntensity = op.intensity;
    ocean.setPreset(presetKey);
    const sl = document.getElementById("param-waves");
    const val = document.getElementById("param-waves-val");
    if (sl) sl.value = String(op.intensity);
    if (val) val.textContent = `${Math.round(op.intensity * 100)}%`;
    // Automatically couple bridge wind sway to weather / sea state!
    if (syncWind) {
      const windMap = { calm: "calm", choppy: "breeze", violent: "gale", hurricane: "hurricane" };
      applyWindPreset(windMap[presetKey] || "breeze");
    }
    updateHudBadges();
  }

  function applyCloudPreset(presetKey) {
    simSettings.cloudPreset = presetKey;
    const cp = CLOUD_PRESETS[presetKey] || CLOUD_PRESETS.cumulus;
    simSettings.cloudCoverage = cp.coverage;
    clouds.setPreset(presetKey);
    const sl = document.getElementById("param-clouds");
    const val = document.getElementById("param-clouds-val");
    if (sl) sl.value = String(cp.coverage);
    if (val) val.textContent = `${Math.round(cp.coverage * 100)}%`;
    updateHudBadges();
  }

  function applyEnvironment(envKey, { autoAtmosphere = false } = {}) {
    activeEnv = envKey;
    const cfg = ENV_PRESETS[envKey] || ENV_PRESETS.golden;

    const skyU = sky.material.uniforms;
    skyU["turbidity"].value = cfg.turbidity;
    skyU["rayleigh"].value = cfg.rayleigh;
    skyU["mieCoefficient"].value = cfg.mieCoefficient;
    skyU["mieDirectionalG"].value = cfg.mieDirectionalG;

    const phi = THREE.MathUtils.degToRad(90 - cfg.elevation);
    const theta = THREE.MathUtils.degToRad(cfg.azimuth);
    const sunDir = new THREE.Vector3().setFromSphericalCoords(1, phi, theta);
    skyU["sunPosition"].value.copy(sunDir);

    sunLight.position.copy(sunDir).multiplyScalar(680);
    sunLight.color.setHex(cfg.sunColor);
    sunLight.intensity = cfg.sunIntensity;

    hemiLight.color.setHex(cfg.hemiSky);
    hemiLight.groundColor.setHex(cfg.hemiGround);
    hemiLight.intensity = cfg.hemiIntensity;

    scene.fog.color.setHex(cfg.fogColor);
    scene.fog.density = cfg.fogDensity;
    renderer.toneMappingExposure = cfg.exposure;

    ocean.syncEnvironment({
      sunDir,
      sunColor: cfg.sunColor,
      skyTop: cfg.skyTop,
      skyHorizon: cfg.skyHorizon,
      fogColor: cfg.fogColor,
      fogDensity: cfg.fogDensity,
    });
    clouds.syncEnvironment({
      sunDir,
      sunColor: cfg.sunColor,
      cloudLit: cfg.cloudLit,
      cloudShadow: cfg.cloudShadow,
      fogColor: cfg.fogColor,
    });

    if (autoAtmosphere) {
      if (envKey === "storm") {
        applyOceanPreset("violent", { syncWind: false });
        applyCloudPreset("overcast");
        applyWindPreset("gale");
        applyWeatherFxPreset("storm");
      } else if (envKey === "midday") {
        applyOceanPreset("calm", { syncWind: false });
        applyCloudPreset("clear");
        applyWindPreset("calm");
        applyWeatherFxPreset("clear");
      } else if (envKey === "golden") {
        applyOceanPreset("choppy", { syncWind: false });
        applyCloudPreset("cumulus");
        applyWindPreset("breeze");
        applyWeatherFxPreset("clear");
      } else if (envKey === "twilight") {
        applyOceanPreset("choppy", { syncWind: false });
        applyCloudPreset("cumulus");
        applyWindPreset("breeze");
        applyWeatherFxPreset("rain");
      }
    }

    if (bridge?.mats?.lampGlow) bridge.mats.lampGlow.emissiveIntensity = cfg.lampGlow;
    if (bridge?.mats?.tunnelLight) bridge.mats.tunnelLight.emissiveIntensity = cfg.tunnelGlow;

    if (envRT) envRT.dispose();
    const skyScene = new THREE.Scene();
    const skyClone = new Sky();
    skyClone.scale.setScalar(1000);
    Object.keys(skyU).forEach((k) => {
      skyClone.material.uniforms[k].value = skyU[k].value.clone ? skyU[k].value.clone() : skyU[k].value;
    });
    if (skyClone.material.uniforms["showSunDisc"]) {
      skyClone.material.uniforms["showSunDisc"].value = false;
    }
    skyScene.add(skyClone);
    envRT = pmrem.fromScene(skyScene, 0.04);
    scene.environment = envRT.texture;
    skyClone.geometry.dispose();
    skyClone.material.dispose();

    updateHudBadges();
  }

  function rebuildDynamicTrafficAndRoadwork() {
    if (!bridge) return;
    if (construction) {
      scene.remove(construction.root);
      construction.dispose();
    }
    if (traffic) {
      scene.remove(traffic.root);
      traffic.dispose();
    }

    construction = generateConstructionZones(bridge, {
      count: simSettings.constructionCount,
      seed: simSettings.constructionSeed,
    });
    construction.attachWindSway(windSway);
    scene.add(construction.root);

    traffic = createTrafficSimulation(bridge, construction.zones, {
      vehicleCount: simSettings.trafficCount,
      seed: simSettings.constructionSeed + 77,
    });
    traffic.player.active = simSettings.driveMode;
    traffic.setPlayerDeck(simSettings.activeDeck);
    scene.add(traffic.root);

    updateStatsHud();
  }

  function rebuildBridge() {
    if (bridge) {
      scene.remove(bridge.root);
      bridge.dispose();
    }
    headlands.forEach((h) => {
      scene.remove(h);
      h.geometry.dispose();
      h.material.dispose();
    });
    headlands = [];

    bridge = generateSuspensionBridge(params);
    bridge.attachWindSway(windSway);
    scene.add(bridge.root);

    const halfLen = bridge.totalLength / 2;
    const halfMain = bridge.params.mainSpan / 2;
    windSway.setBridgeBounds({
      halfMain,
      suspHalfLen: bridge.suspHalfLen,
      totalHalfLen: halfLen,
      deckClearance: bridge.params.deckClearance,
      deckCamber: bridge.params.deckCamber,
    });
    ocean.setBridgeBounds(
      halfMain,
      halfLen,
      bridge.deckUndersideTowerY,
      bridge.deckUndersideMidY,
      bridge.params.deckWidth
    );
    ocean.setSurgeLevel(simSettings.surgeLevel);
    cargoShips.setBridge(bridge);
    failureSystem.setBridge(bridge);
    const endDeckY = bridge.getDeckY(halfLen, "top");
    const northCliff = createCoastalHeadland(halfLen + 115, 1, halfLen, endDeckY, bridge.effectiveTrussD);
    const southCliff = createCoastalHeadland(-(halfLen + 115), -1, halfLen, endDeckY, bridge.effectiveTrussD);
    headlands = [northCliff, southCliff];
    headlands.forEach((h) => scene.add(h));

    if (!params.doubleDeck && simSettings.activeDeck === "bottom") {
      simSettings.activeDeck = "top";
    }

    const cfg = ENV_PRESETS[activeEnv];
    if (bridge.mats.lampGlow) bridge.mats.lampGlow.emissiveIntensity = cfg.lampGlow;
    if (bridge.mats.tunnelLight) bridge.mats.tunnelLight.emissiveIntensity = cfg.tunnelGlow;

    rebuildDynamicTrafficAndRoadwork();
    updateHudBadges();
  }

  function getCameraPresets() {
    const halfMain = (bridge?.params.mainSpan || 448) / 2;
    const topY = bridge?.getDeckY(0, "top") || 58;
    const botY = bridge?.getDeckY(0, "bottom") || 49;
    const towerH = bridge?.params.towerHeight || 174;
    const startZ = -halfMain - 75;
    const centerRamp = bridge?.deckRamps?.find((r) => r.kind === "center");
    const cZ = centerRamp ? centerRamp.zEntryStart - 16 : -170;
    const cY = bridge?.getDeckY(cZ, "top") || topY;
    const sideRamp = bridge?.deckRamps?.find((r) => r.kind === "side" && r.sideSign === 1);
    const sZ = sideRamp ? (sideRamp.zEntryStart + sideRamp.zSlopeEnd) * 0.5 : -330;
    const sY = sideRamp ? sideRamp.getY(sZ) : topY - 4;
    return {
      hero: { pos: [265, 132, 330], target: [0, 68, 0] },
      topDeck: {
        pos: [8.0, (bridge?.getDeckY(startZ, "top") || 54) + 2.7, startZ],
        target: [6.0, topY + 3.0, halfMain * 0.45],
      },
      bottomDeck: {
        pos: [8.0, (bridge?.getDeckY(startZ, "bottom") || 45) + 2.6, startZ],
        target: [6.0, botY + 2.8, halfMain * 0.45],
      },
      centerSplit: {
        pos: [0.5, cY + 13.5, cZ - 32],
        target: [0, cY - 2.5, cZ + 52],
      },
      ramp: {
        pos: [(bridge?.params.deckWidth || 38) * 0.5 + 34, sY + 14, sZ - 54],
        target: [(bridge?.params.deckWidth || 38) * 0.5 + 3, sY + 2, sZ + 12],
      },
      truss: { pos: [44, topY - 19, halfMain * 0.35], target: [0, topY - 5, -halfMain * 0.15] },
      waterline:
        simSettings.worldMode === "dry"
          ? { pos: [115, 22, 42], target: [32, 4, -22] }
          : { pos: [92, Math.max(24, (bridge?.deckUndersideTowerY || 42) - 4), halfMain * 0.38], target: [0, (bridge?.deckUndersideMidY || 48) - 5, -18] },
      saddle: { pos: [44, towerH + 10, -halfMain + 38], target: [16, towerH - 22, 20] },
    };
  }

  function setDriveMode(on) {
    simSettings.driveMode = on;
    if (traffic) {
      traffic.player.active = on;
      if (on) {
        traffic.setPlayerDeck(simSettings.activeDeck);
        flyTarget = null;
      }
    }
    controls.enabled = !on;
    document.getElementById("drive-banner")?.classList.toggle("visible", on);
    updateHudBadges();
  }

  function switchActiveDeck(targetDeck) {
    if (!params.doubleDeck) targetDeck = "top";
    simSettings.activeDeck = targetDeck;
    if (traffic) traffic.setPlayerDeck(targetDeck);
    if (!simSettings.driveMode) {
      flyTo(targetDeck === "bottom" ? "bottomDeck" : "topDeck");
    }
    updateHudBadges();
  }

  function flyTo(presetKey) {
    if (presetKey === "bottomDeck" && !params.doubleDeck) presetKey = "topDeck";
    if (simSettings.driveMode) setDriveMode(false);
    const p = getCameraPresets()[presetKey];
    if (!p) return;
    if (presetKey === "topDeck") simSettings.activeDeck = "top";
    if (presetKey === "bottomDeck") simSettings.activeDeck = "bottom";
    flyTarget = {
      pos: new THREE.Vector3(...p.pos),
      target: new THREE.Vector3(...p.target),
    };
    document.querySelectorAll("[data-cam]").forEach((b) => b.classList.toggle("active", b.dataset.cam === presetKey));
    updateHudBadges();
  }

  function updateStatsHud() {
    const s = bridge?.stats;
    if (!s) return;
    const el = document.getElementById("bridge-stats");
    if (el) {
      el.innerHTML = `
        <span><b>${s.decks === 2 ? "Double Deck" : "Single Deck"}</b> (${s.decks * 6} Lanes)</span>
        <span><b>${s.centerRampCount || 0}</b> Center + <b>${s.sideRampCount || 0}</b> Side Ramps</span>
        <span><b>${s.crossoverCount || 0}</b> Split Crossovers</span>
        <span><b>${traffic?.vehicles.length || 0}</b> Vehicles</span>
        <span><b>${construction?.zones.length || 0}</b> Roadwork</span>
      `;
    }
  }

  function updateHudBadges() {
    document.querySelectorAll("[data-env]").forEach((b) => b.classList.toggle("active", b.dataset.env === activeEnv));
    document.querySelectorAll("[data-paint]").forEach((b) => b.classList.toggle("active", b.dataset.paint === params.paintColor));
    document.querySelectorAll("[data-ocean]").forEach((b) => b.classList.toggle("active", b.dataset.ocean === simSettings.oceanPreset));
    document.querySelectorAll("[data-cloud]").forEach((b) => b.classList.toggle("active", b.dataset.cloud === simSettings.cloudPreset));
    document.querySelectorAll("[data-wind]").forEach((b) => b.classList.toggle("active", b.dataset.wind === simSettings.windPreset));
    document.querySelectorAll("[data-world]").forEach((b) => b.classList.toggle("active", b.dataset.world === simSettings.worldMode));
    document.querySelectorAll("[data-wx]").forEach((b) => b.classList.toggle("active", b.dataset.wx === simSettings.weatherFxPreset));
    const wlBtn = document.querySelector('[data-cam="waterline"]');
    if (wlBtn) wlBtn.textContent = simSettings.worldMode === "dry" ? "Dry Seabed Bones" : "Under-Deck Waves";

    const ddBtn = document.getElementById("btn-double-deck");
    if (ddBtn) {
      ddBtn.textContent = params.doubleDeck ? "Double Deck: ON" : "Double Deck: OFF";
      ddBtn.classList.toggle("active", params.doubleDeck);
    }

    const botCam = document.querySelector('[data-cam="bottomDeck"]');
    if (botCam) botCam.disabled = !params.doubleDeck;
    const centerCam = document.querySelector('[data-cam="centerSplit"]');
    if (centerCam) centerCam.disabled = !params.doubleDeck;
    const rampCam = document.querySelector('[data-cam="ramp"]');
    if (rampCam) rampCam.disabled = !params.doubleDeck;

    const deckSwitchBtn = document.getElementById("btn-switch-deck");
    if (deckSwitchBtn) {
      deckSwitchBtn.disabled = !params.doubleDeck;
      deckSwitchBtn.textContent = simSettings.activeDeck === "top" ? "Deck: TOP (Switch ↓)" : "Deck: BOTTOM (Switch ↑)";
      deckSwitchBtn.classList.toggle("active", simSettings.activeDeck === "bottom");
    }

    const driveBtn = document.getElementById("btn-drive-mode");
    if (driveBtn) {
      driveBtn.textContent = simSettings.driveMode ? "Exit Drive Mode" : "Drive & Weave";
      driveBtn.classList.toggle("active", simSettings.driveMode);
    }
  }

  function wireControls() {
    document.querySelectorAll("[data-env]").forEach((btn) => {
      btn.addEventListener("click", () => applyEnvironment(btn.dataset.env, { autoAtmosphere: true }));
    });
    document.querySelectorAll("[data-world]").forEach((btn) => {
      btn.addEventListener("click", () => applyWorldMode(btn.dataset.world));
    });
    document.querySelectorAll("[data-wind]").forEach((btn) => {
      btn.addEventListener("click", () => applyWindPreset(btn.dataset.wind));
    });
    document.getElementById("param-wind")?.addEventListener("input", (e) => {
      const v = Number(e.target.value);
      simSettings.windPreset = "custom";
      simSettings.windIntensity = v;
      windSway.setIntensity(v);
      const out = document.getElementById("param-wind-val");
      if (out) out.textContent = `${Math.round(10 + v * 158)} km/h`;
      updateHudBadges();
    });
    document.getElementById("param-surge")?.addEventListener("input", (e) => {
      const v = Number(e.target.value);
      simSettings.surgeLevel = v;
      ocean.setSurgeLevel(v);
      const out = document.getElementById("param-surge-val");
      if (out) out.textContent = v >= 0.85 ? `${Math.round(v * 100)}% (Under-Deck!)` : `${Math.round(v * 100)}%`;
    });
    document.querySelectorAll("[data-wx]").forEach((btn) => {
      btn.addEventListener("click", () => applyWeatherFxPreset(btn.dataset.wx));
    });
    document.getElementById("param-mist")?.addEventListener("input", (e) => {
      const v = Number(e.target.value);
      simSettings.mistLevel = v;
      weatherFX.setMistLevel(v);
      const out = document.getElementById("param-mist-val");
      if (out) out.textContent = `${Math.round(v * 100)}%`;
    });
    document.getElementById("btn-ship-smash")?.addEventListener("click", () => {
      if (simSettings.worldMode !== "ocean") applyWorldMode("ocean");
      // Raise surge high enough for the ship's superstructure & containers to slam straight into the deck!
      if (simSettings.surgeLevel < 0.78) {
        simSettings.surgeLevel = 0.88;
        ocean.setSurgeLevel(0.88);
        const sl = document.getElementById("param-surge");
        const val = document.getElementById("param-surge-val");
        if (sl) sl.value = "0.88";
        if (val) val.textContent = "88% (Under-Deck!)";
      }
      const res = cargoShips.triggerShipSmash();
      // Gently frame the incoming rogue ship if not currently driving
      if (res && !simSettings.driveMode) {
        flyTarget = {
          pos: new THREE.Vector3(res.approachSide * 135, 92, res.targetZ + 118),
          target: new THREE.Vector3(res.approachSide * 25, 52, res.targetZ),
        };
      }
    });
    document.getElementById("btn-clear-ship")?.addEventListener("click", () => {
      cargoShips.clearWreck();
      pendingShipFailureTimer = -1;
    });
    document.getElementById("btn-snap-cables")?.addEventListener("click", () => {
      const res = failureSystem.triggerCableSnap();
      if (res && !simSettings.driveMode) {
        flyTarget = {
          pos: new THREE.Vector3(res.side * 96, 108, res.z + 115),
          target: new THREE.Vector3(0, 56, res.z),
        };
      }
    });
    document.getElementById("btn-split-bridge")?.addEventListener("click", () => {
      const res = failureSystem.triggerBridgeSplit();
      if (res && !simSettings.driveMode) {
        flyTarget = {
          pos: new THREE.Vector3(165, 118, res.z + 135),
          target: new THREE.Vector3(0, 40, res.z),
        };
      }
    });
    document.getElementById("btn-repair-bridge")?.addEventListener("click", () => {
      failureSystem.repairBridge();
      pendingShipFailureTimer = -1;
    });
    document.getElementById("btn-auto-fail")?.addEventListener("click", (e) => {
      const next = !failureSystem.getState().autoRandomFail;
      failureSystem.setAutoRandomFail(next);
      e.currentTarget.textContent = next ? "Auto Random Fail: ON" : "Auto Random Fail: OFF";
      e.currentTarget.classList.toggle("active", next);
    });
    document.getElementById("btn-ship-causes-fail")?.addEventListener("click", (e) => {
      const next = !failureSystem.getShipTriggersFailure();
      failureSystem.setShipTriggersFailure(next);
      e.currentTarget.textContent = next ? "Ship Causes Snap: ON" : "Ship Causes Snap: OFF";
      e.currentTarget.classList.toggle("active", next);
    });
    document.querySelectorAll("[data-ocean]").forEach((btn) => {
      btn.addEventListener("click", () => applyOceanPreset(btn.dataset.ocean, { syncWind: true }));
    });
    document.querySelectorAll("[data-cloud]").forEach((btn) => {
      btn.addEventListener("click", () => applyCloudPreset(btn.dataset.cloud));
    });
    document.getElementById("param-waves")?.addEventListener("input", (e) => {
      const v = Number(e.target.value);
      simSettings.oceanPreset = "custom";
      simSettings.oceanIntensity = v;
      ocean.setIntensity(v);
      const out = document.getElementById("param-waves-val");
      if (out) out.textContent = `${Math.round(v * 100)}%`;
      updateHudBadges();
    });
    document.getElementById("param-clouds")?.addEventListener("input", (e) => {
      const v = Number(e.target.value);
      simSettings.cloudPreset = "custom";
      simSettings.cloudCoverage = v;
      clouds.setCoverage(v);
      const out = document.getElementById("param-clouds-val");
      if (out) out.textContent = `${Math.round(v * 100)}%`;
      updateHudBadges();
    });
    document.querySelectorAll("[data-cam]").forEach((btn) => {
      btn.addEventListener("click", () => flyTo(btn.dataset.cam));
    });
    document.querySelectorAll("[data-paint]").forEach((btn) => {
      btn.addEventListener("click", () => {
        params.paintColor = btn.dataset.paint;
        updateHudBadges();
        rebuildBridge();
      });
    });

    document.getElementById("btn-double-deck")?.addEventListener("click", () => {
      params.doubleDeck = !params.doubleDeck;
      rebuildBridge();
    });

    document.getElementById("btn-switch-deck")?.addEventListener("click", () => {
      switchActiveDeck(simSettings.activeDeck === "top" ? "bottom" : "top");
    });

    document.getElementById("btn-drive-mode")?.addEventListener("click", () => {
      setDriveMode(!simSettings.driveMode);
    });

    document.getElementById("btn-randomize-roadwork")?.addEventListener("click", () => {
      simSettings.constructionSeed = Math.floor(Math.random() * 999999);
      rebuildDynamicTrafficAndRoadwork();
    });

    const bindBridgeSlider = (id, key, fmt) => {
      const inp = document.getElementById(id);
      const out = document.getElementById(id + "-val");
      if (!inp) return;
      inp.addEventListener("input", () => {
        params[key] = Number(inp.value);
        if (out) out.textContent = fmt(params[key]);
      });
      inp.addEventListener("change", () => rebuildBridge());
    };
    bindBridgeSlider("param-span", "mainSpan", (v) => `${v}m`);
    bindBridgeSlider("param-tower", "towerHeight", (v) => `${v}m`);
    bindBridgeSlider("param-width", "deckWidth", (v) => `${v}m`);
    bindBridgeSlider("param-weather", "weathering", (v) => `${Math.round(v * 100)}%`);

    const bindSimSlider = (id, key, fmt) => {
      const inp = document.getElementById(id);
      const out = document.getElementById(id + "-val");
      if (!inp) return;
      inp.addEventListener("input", () => {
        simSettings[key] = Number(inp.value);
        if (out) out.textContent = fmt(simSettings[key]);
      });
      inp.addEventListener("change", () => rebuildDynamicTrafficAndRoadwork());
    };
    bindSimSlider("param-traffic", "trafficCount", (v) => `${v} cars`);
    bindSimSlider("param-roadwork", "constructionCount", (v) => `${v} zones`);

    document.getElementById("btn-toggle-panel")?.addEventListener("click", () => {
      document.getElementById("param-panel")?.classList.toggle("collapsed");
    });

    // Keyboard Controls for Drive & Weave Mode (WASD / Arrows + Q to switch Top/Bottom Deck!)
    window.addEventListener("keydown", (e) => {
      const k = e.key.toLowerCase();
      keys.add(k);
      if (k === "q" && params.doubleDeck) {
        switchActiveDeck(simSettings.activeDeck === "top" ? "bottom" : "top");
      } else if (k === "f") {
        setDriveMode(!simSettings.driveMode);
      }
    });
    window.addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));
  }

  controls.addEventListener("start", () => {
    flyTarget = null;
  });

  window.addEventListener("resize", () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  // Boot
  rebuildBridge();
  applyEnvironment("golden");
  wireControls();

  const clock = new THREE.Clock();
  const chaseTargetPos = new THREE.Vector3();
  const chaseLookAt = new THREE.Vector3();

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, clock.getDelta());
    const elapsed = clock.elapsedTime;

    // Aeroelastic wind sway + Bridge Failure Modes + volumetric clouds + wave-riding Cargo Ships + Rain/Snow/Mist!
    windSway.update(dt);
    const windState = windSway.getState();

    // Delayed chain-reaction failure when a Cargo Ship smashes & dumps containers onto the deck!
    if (pendingShipFailureTimer > 0) {
      pendingShipFailureTimer -= dt;
      if (pendingShipFailureTimer <= 0 && pendingShipFailureSpec) {
        const { z, sideSign } = pendingShipFailureSpec;
        pendingShipFailureSpec = null;
        if (Math.random() < 0.68) failureSystem.triggerCableSnap({ z, side: sideSign });
        else failureSystem.triggerBridgeSplit({ z });
      }
    }

    const isDry = simSettings.worldMode === "dry";
    const surfaceFloorY = isDry ? 0.5 : ocean.uniforms.uWaterLevel.value;
    const failRes = failureSystem.update(dt, elapsed, windState.intensity, surfaceFloorY, isDry);
    const flash = clouds.update(dt, camera.position);
    let shipRes = { cameraShake: 0, impactAlert: null };
    if (simSettings.worldMode === "ocean") {
      ocean.update(dt, elapsed, flash);
      shipRes = cargoShips.update(dt, elapsed, ocean, windSway, failureSystem);
    } else {
      drySeabed.update(dt, elapsed, windState.intensity);
    }

    const envCfg = ENV_PRESETS[activeEnv] || ENV_PRESETS.golden;
    const wxOut = weatherFX.update(
      dt,
      elapsed,
      camera.position,
      bridge,
      windState.intensity,
      envCfg.fogColor,
      envCfg.fogDensity
    );
    scene.fog.density = wxOut.effectiveFogDensity;
    scene.fog.color.copy(wxOut.effectiveFogColor);
    ocean.uniforms.uFogDensity.value = wxOut.effectiveFogDensity;
    ocean.uniforms.uFogColor.value.copy(wxOut.effectiveFogColor);
    sunLight.intensity = envCfg.sunIntensity + flash * 2.2;

    const windHud = document.getElementById("wind-telemetry");
    if (windHud) {
      if (failRes.mode !== "intact" && failRes.statusText) {
        windHud.innerHTML = `<span style="color:#fda4af;font-weight:700;">⚠ ${failRes.statusText}</span>`;
      } else if (shipRes.impactAlert?.type === "wedged") {
        windHud.innerHTML = `<span style="color:#fda4af;font-weight:700;">⚠ SHIP IMPACT @ ${shipRes.impactAlert.z}m · CARGO SPILLED ON TOP DECK!</span>`;
      } else if (shipRes.impactAlert?.type === "incoming") {
        windHud.innerHTML = `<span style="color:#fcd34d;font-weight:700;">⚠ ROGUE CARGO SHIP INCOMING (${Math.max(0, shipRes.impactAlert.distM)}m)</span>`;
      } else {
        windHud.innerHTML = `Wind <b>${windState.windKmh} km/h</b> · Sway <b>${windState.midSpanLatM >= 0 ? "+" : ""}${windState.midSpanLatM}m</b> · Bank <b>${windState.midSpanRollDeg >= 0 ? "+" : ""}${windState.midSpanRollDeg}°</b>`;
      }
    }

    if (bridge?.mats?.beaconRed) {
      bridge.mats.beaconRed.emissiveIntensity = 2.4 + 2.8 * (0.5 + 0.5 * Math.sin(elapsed * 2.8));
    }

    if (construction) construction.update(elapsed);

    if (traffic) {
      if (simSettings.driveMode) {
        const left = keys.has("a") || keys.has("arrowleft") ? -1 : 0;
        const right = keys.has("d") || keys.has("arrowright") ? 1 : 0;
        const up = keys.has("w") || keys.has("arrowup") ? 1 : 0;
        const down = keys.has("s") || keys.has("arrowdown") ? -1 : 0;
        traffic.player.steerInput = left + right;
        traffic.player.throttleInput = up + down;
      }
      const blockers = simSettings.worldMode === "ocean" ? cargoShips.getActiveRoadBlockers() : [];
      traffic.update(dt, windSway, blockers, failureSystem);

      // Dynamic Chase Camera when Drive & Weave Mode is active (follows exact Swaying Deck & Ramp elevation!)
      if (simSettings.driveMode && bridge) {
        const pl = traffic.player;
        const wp = pl.worldPos;
        const lookSway = windSway.transformPoint(pl.x, (Number.isFinite(pl.y) ? pl.y : bridge.getDeckY(pl.z, pl.deck)) + 1.55, pl.z + 24);
        chaseTargetPos.set(wp.x - pl.vx * 0.08, wp.y + 3.45, wp.z - 10.4);
        chaseLookAt.set(lookSway.x, lookSway.y, lookSway.z);
        const lerp = 1 - Math.exp(-dt * 9.5);
        camera.position.lerp(chaseTargetPos, lerp);
        camera.lookAt(chaseLookAt);

        // Keep HUD deck indicator synced when player physically drives up/down a transfer ramp!
        if (simSettings.activeDeck !== pl.deck) {
          simSettings.activeDeck = pl.deck;
          updateHudBadges();
        }

        const speedEl = document.getElementById("drive-speed");
        if (speedEl) {
          const deckLbl = pl.activeRamp
            ? (pl.activeRamp.toDeck === "top" ? "▲ CLIMBING TO TOP DECK" : "▼ UNDERGROUND TO BOTTOM DECK")
            : `${pl.deck === "bottom" ? "BOTTOM DECK" : "TOP DECK"}${pl.oncoming ? " · ONCOMING!" : ""}`;
          speedEl.textContent = `${Math.round(pl.speed * 3.6)} km/h · ${deckLbl}`;
        }

        const rampPrompt = document.getElementById("ramp-prompt");
        if (rampPrompt) {
          if (pl.activeRamp) {
            rampPrompt.style.display = "inline-flex";
            rampPrompt.textContent =
              pl.activeRamp.toDeck === "top"
                ? `▲ ${pl.activeRamp.kind === "center" ? "CENTER" : "SIDE"} RAMP → UPPER DECK`
                : `▼ ${pl.activeRamp.kind === "center" ? "CENTER" : "SIDE"} RAMP → LOWER DECK`;
          } else if (pl.inCrossover) {
            rampPrompt.style.display = "inline-flex";
            rampPrompt.textContent = "⇄ SPLIT MEDIAN OPEN — Cross into Oncoming Lane!";
          } else if (pl.nearbyRamp) {
            rampPrompt.style.display = "inline-flex";
            const nr = pl.nearbyRamp.ramp;
            const dest = nr.toDeck === "top" ? "UPPER ▲" : "LOWER ▼";
            const where = nr.kind === "center" ? "INNER LANE (Center Slot)" : "OUTER EDGE (Side Ramp)";
            rampPrompt.textContent = `RAMP IN ${pl.nearbyRamp.dist}m · ${where} → ${dest}`;
          } else {
            rampPrompt.style.display = "none";
          }
        }
      }
    }

    // Warm interior lighting assist whenever camera is inside the Bottom Deck tunnel
    if (bridge && params.doubleDeck) {
      const topYAtCam = bridge.getDeckY(camera.position.z, "top");
      const botYAtCam = bridge.getDeckY(camera.position.z, "bottom");
      const inLowerTunnel =
        Math.abs(camera.position.x) < params.deckWidth * 0.65 &&
        camera.position.y < topYAtCam - 1.2 &&
        camera.position.y > botYAtCam - 2.0;
      deckAccentLight.intensity = inLowerTunnel ? 42 : 0;
      deckAccentLight.position.set(camera.position.x, botYAtCam + 5.6, camera.position.z + 10);
    } else {
      deckAccentLight.intensity = 0;
    }

    if (!simSettings.driveMode) {
      if (flyTarget) {
        const lerp = 1 - Math.exp(-dt * 4.5);
        camera.position.lerp(flyTarget.pos, lerp);
        controls.target.lerp(flyTarget.target, lerp);
        if (camera.position.distanceTo(flyTarget.pos) < 0.5 && controls.target.distanceTo(flyTarget.target) < 0.5) {
          flyTarget = null;
        }
      }
      controls.update();
    }

    const totalShake = Math.max(shipRes.cameraShake || 0, failRes.cameraShake || 0);
    if (totalShake > 0.01) {
      const sh = totalShake * 1.95;
      camera.position.x += (Math.random() - 0.5) * sh;
      camera.position.y += (Math.random() - 0.5) * sh;
    }

    renderer.render(scene, camera);
  }
  animate();
}

bootBridgeViewer();
