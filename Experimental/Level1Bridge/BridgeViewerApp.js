import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Sky } from "three/examples/jsm/objects/Sky.js";
import { Water } from "three/examples/jsm/objects/Water.js";
import { createWaterNormalTexture } from "./ProceduralTextures.js";
import { generateSuspensionBridge, DEFAULT_BRIDGE_PARAMS } from "./ProceduralBridgeGenerator.js";

/*==========================================================================================================================================
  LEVEL 1 — PROCEDURAL SUSPENSION BRIDGE REALISM SHOWCASE
  Physical Sky + PMREM IBL · Animated Reflective Ocean Strait · Stratified Coastal Cliffs · Multi-Environment Lighting · Camera Flight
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
    fogColor: 0xb99d84,
    fogDensity: 0.00042,
    waterColor: 0x0b2a3b,
    exposure: 0.96,
    lampGlow: 2.2,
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
    fogColor: 0xbfd4e6,
    fogDensity: 0.00024,
    waterColor: 0x0a3850,
    exposure: 1.0,
    lampGlow: 0.25,
  },
  storm: {
    label: "Pacific Fog & Storm",
    elevation: 18,
    azimuth: 165,
    turbidity: 14.0,
    rayleigh: 0.9,
    mieCoefficient: 0.025,
    mieDirectionalG: 0.65,
    sunColor: 0xc5d2de,
    sunIntensity: 1.45,
    hemiSky: 0x8a9aa8,
    hemiGround: 0x273038,
    hemiIntensity: 1.15,
    fogColor: 0x7e8d99,
    fogDensity: 0.00105,
    waterColor: 0x16262f,
    exposure: 0.88,
    lampGlow: 2.8,
  },
  twilight: {
    label: "Twilight Dusk",
    elevation: 1.2,
    azimuth: 118,
    turbidity: 9.0,
    rayleigh: 3.4,
    mieCoefficient: 0.012,
    mieDirectionalG: 0.9,
    sunColor: 0xff8c52,
    sunIntensity: 1.45,
    hemiSky: 0x3b537a,
    hemiGround: 0x131924,
    hemiIntensity: 0.68,
    fogColor: 0x2c374b,
    fogDensity: 0.00062,
    waterColor: 0x061522,
    exposure: 0.85,
    lampGlow: 5.5,
  },
};

const PAINT_FINISHES = [
  { id: "orange", label: "International Orange", color: "#b83c24" },
  { id: "slate", label: "Pacific Steel Slate", color: "#4e5b68" },
  { id: "silver", label: "Suspension Silver", color: "#aeb6be" },
  { id: "oxide", label: "Weathered Oxide", color: "#7a4432" },
];

// ── Procedurally Sculpted Coastal Headlands Framing Both Approaches ──
function createCoastalHeadland(zCenter, zSign, bridgeHalfLen, deckY) {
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

    // Distance inland past the anchorage shoreline
    const inland = (worldZ * zSign) - (bridgeHalfLen - 160);
    const shoreMask = Math.max(0, Math.min(1, inland / 150));
    const smoothShore = shoreMask * shoreMask * (3 - 2 * shoreMask);

    // Multi-frequency stratified headland topography
    const ridge =
      Math.sin(lx * 0.009 + zSign * 1.1) * 34 +
      Math.cos(lz * 0.013 - lx * 0.005) * 26 +
      Math.sin(lx * 0.028 + lz * 0.022) * 11 +
      Math.cos(lx * 0.065 - lz * 0.05) * 4.5;

    let h = -18 + smoothShore * (78 + ridge + Math.min(95, Math.abs(lx) * 0.22));

    // Carve a clean graded highway roadbed corridor right along |x| < 28 so the bridge approach connects seamlessly!
    const roadDist = Math.abs(lx);
    if (roadDist < 54 && inland > -20) {
      const roadBlend = Math.max(0, Math.min(1, (roadDist - 22) / 32));
      const smoothRoad = roadBlend * roadBlend * (3 - 2 * roadBlend);
      const targetRoadY = deckY - 8.0;
      h = targetRoadY * (1 - smoothRoad) + h * smoothRoad;
    }

    pos.setY(i, h);

    // Procedural elevation + stratification coloring
    if (h < 5) {
      tmp.copy(cShore);
    } else if (h < 34) {
      tmp.copy(cRock).lerp(cCliff, Math.abs(Math.sin(h * 0.24)));
    } else {
      const grassMix = Math.max(0, Math.min(1, (h - 30) / 38));
      tmp.copy(cCliff).lerp(cGrass, grassMix * 0.82);
    }
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }

  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.94,
    metalness: 0.02,
  });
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

  const camera = new THREE.PerspectiveCamera(48, container.clientWidth / container.clientHeight, 0.8, 6500);
  camera.position.set(275, 132, 345);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.minDistance = 8;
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

  // Physical Sky + PMREM Environment Reflections
  const sky = new Sky();
  sky.scale.setScalar(10000);
  scene.add(sky);
  const pmrem = new THREE.PMREMGenerator(renderer);
  let envRT = null;

  // Animated Reflective Ocean Strait
  const waterNormals = createWaterNormalTexture(512);
  const waterGeo = new THREE.PlaneGeometry(6000, 6000);
  const water = new Water(waterGeo, {
    textureWidth: 512,
    textureHeight: 512,
    waterNormals,
    sunDirection: new THREE.Vector3(),
    sunColor: 0xffd2a1,
    waterColor: 0x0b2a3b,
    distortionScale: 3.4,
    fog: true,
  });
  water.rotation.x = -Math.PI / 2;
  water.position.y = 0;
  scene.add(water);

  // Bridge & Headlands State
  const params = { ...DEFAULT_BRIDGE_PARAMS };
  let activeEnv = "golden";
  let bridge = null;
  let headlands = [];

  // Smooth Camera Flight Target
  let flyTarget = null;

  function applyEnvironment(envKey) {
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

    water.material.uniforms["sunDirection"].value.copy(sunDir).normalize();
    water.material.uniforms["sunColor"].value.setHex(cfg.sunColor);
    water.material.uniforms["waterColor"].value.setHex(cfg.waterColor);

    if (bridge?.mats?.lampGlow) {
      bridge.mats.lampGlow.emissiveIntensity = cfg.lampGlow;
    }

    // Regenerate live Sky IBL for physically accurate painted steel & cable reflections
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
    scene.add(bridge.root);

    // Sculpt North & South Coastal Headlands anchored seamlessly to the bridge approaches
    const halfLen = bridge.totalLength / 2;
    const endDeckY = bridge.getDeckY(halfLen);
    const northCliff = createCoastalHeadland(halfLen + 115, 1, halfLen, endDeckY);
    const southCliff = createCoastalHeadland(-(halfLen + 115), -1, halfLen, endDeckY);
    headlands = [northCliff, southCliff];
    headlands.forEach((h) => scene.add(h));

    if (bridge.mats.lampGlow) {
      bridge.mats.lampGlow.emissiveIntensity = ENV_PRESETS[activeEnv].lampGlow;
    }

    updateStatsHud();
  }

  function getCameraPresets() {
    const halfMain = (bridge?.params.mainSpan || 448) / 2;
    const deckY = bridge?.getDeckY(0) || 54;
    const towerH = bridge?.params.towerHeight || 168;
    return {
      hero: { pos: [265, 128, 330], target: [0, 68, 0] },
      driver: { pos: [6.8, (bridge?.getDeckY(-halfMain - 75) || 50) + 2.4, -halfMain - 75], target: [4.2, deckY + 3.5, halfMain * 0.45] },
      truss: { pos: [38, deckY - 17, halfMain * 0.35], target: [0, deckY - 4, -halfMain * 0.15] },
      saddle: { pos: [44, towerH + 10, -halfMain + 38], target: [16, towerH - 22, 20] },
      caisson: { pos: [66, 13, halfMain + 52], target: [0, 74, halfMain] },
      profile: { pos: [520, 96, 0], target: [0, 66, 0] },
    };
  }

  function flyTo(presetKey) {
    const p = getCameraPresets()[presetKey];
    if (!p) return;
    flyTarget = {
      pos: new THREE.Vector3(...p.pos),
      target: new THREE.Vector3(...p.target),
      alpha: 0,
    };
    document.querySelectorAll("[data-cam]").forEach((b) => b.classList.toggle("active", b.dataset.cam === presetKey));
  }

  // ── HUD Wiring ──
  function updateStatsHud() {
    const s = bridge?.stats;
    if (!s) return;
    const el = document.getElementById("bridge-stats");
    if (el) {
      el.innerHTML = `
        <span><b>${s.totalLengthMeters}m</b> Total Length</span>
        <span><b>${s.mainSpanMeters}m</b> Main Span</span>
        <span><b>${s.towerHeightMeters}m</b> Towers</span>
        <span><b>${s.bayCount}</b> Modular Bays</span>
        <span><b>${s.suspenderCount}</b> Suspender Ropes</span>
        <span><b>${(s.triangles / 1000).toFixed(1)}k</b> Procedural Tris</span>
      `;
    }
  }

  function updateHudBadges() {
    document.querySelectorAll("[data-env]").forEach((b) => b.classList.toggle("active", b.dataset.env === activeEnv));
    document.querySelectorAll("[data-paint]").forEach((b) => b.classList.toggle("active", b.dataset.paint === params.paintColor));
  }

  function wireControls() {
    // Environment buttons
    document.querySelectorAll("[data-env]").forEach((btn) => {
      btn.addEventListener("click", () => applyEnvironment(btn.dataset.env));
    });
    // Camera presets
    document.querySelectorAll("[data-cam]").forEach((btn) => {
      btn.addEventListener("click", () => flyTo(btn.dataset.cam));
    });
    // Paint finish swatches
    document.querySelectorAll("[data-paint]").forEach((btn) => {
      btn.addEventListener("click", () => {
        params.paintColor = btn.dataset.paint;
        updateHudBadges();
        rebuildBridge();
      });
    });

    // Parametric engineering sliders
    const bindSlider = (id, key, fmt) => {
      const inp = document.getElementById(id);
      const out = document.getElementById(id + "-val");
      if (!inp) return;
      inp.addEventListener("input", () => {
        params[key] = Number(inp.value);
        if (out) out.textContent = fmt(params[key]);
      });
      inp.addEventListener("change", () => rebuildBridge());
    };

    bindSlider("param-span", "mainSpan", (v) => `${v}m`);
    bindSlider("param-tower", "towerHeight", (v) => `${v}m`);
    bindSlider("param-width", "deckWidth", (v) => `${v}m`);
    bindSlider("param-truss", "trussDepth", (v) => `${v.toFixed(1)}m`);
    bindSlider("param-weather", "weathering", (v) => `${Math.round(v * 100)}%`);

    document.getElementById("btn-toggle-panel")?.addEventListener("click", () => {
      const panel = document.getElementById("param-panel");
      panel?.classList.toggle("collapsed");
    });
  }

  // Stop camera flight if user drags manually
  controls.addEventListener("start", () => {
    flyTarget = null;
  });

  // Resize handler
  window.addEventListener("resize", () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  // Init
  rebuildBridge();
  applyEnvironment("golden");
  wireControls();

  // Render Loop (ocean waves + pulsing aviation tower beacons + smooth camera flight)
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, clock.getDelta());
    const elapsed = clock.elapsedTime;

    // Ocean wave motion
    water.material.uniforms["time"].value += dt * 0.42;

    // Subtle aviation obstruction beacon pulse at tower crowns
    if (bridge?.mats?.beaconRed) {
      bridge.mats.beaconRed.emissiveIntensity = 2.4 + 2.8 * (0.5 + 0.5 * Math.sin(elapsed * 2.8));
    }

    // Smooth camera preset flight
    if (flyTarget) {
      const lerp = 1 - Math.exp(-dt * 4.5);
      camera.position.lerp(flyTarget.pos, lerp);
      controls.target.lerp(flyTarget.target, lerp);
      if (camera.position.distanceTo(flyTarget.pos) < 0.5 && controls.target.distanceTo(flyTarget.target) < 0.5) {
        flyTarget = null;
      }
    }

    controls.update();
    renderer.render(scene, camera);
  }
  animate();
}

bootBridgeViewer();
