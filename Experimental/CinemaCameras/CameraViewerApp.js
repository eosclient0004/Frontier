import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { createCameraMaterialLibrary } from "./CameraMaterials.js";
import {
  createGyroGimbalCineCamera,
  createHighSpeedSliderCineCamera,
  createImax65FilmCamera,
  createStudioDigitalCineCamera,
  createTechnocraneCamera,
} from "./CinemaCamerasBuilder.js";

/*==========================================================================================================================================
  CINEMA CAMERA HARDWARE STUDIO — HTML / WEBGPU 3D INTERACTIVE OPTICAL & RIG LAB
  - Native Three.js r187 WebGPURenderer (automatic seamless WebGL2 fallback!)
  - Showcases 5 Distinct Cinema Camera Designs:
      01. CINE-PRO 65 LF  — Flagship Studio Large-Format Digital Cine
      02. CHRONO-65 IMAX  — 65mm Large-Format Film Camera on Elevating Dolly
      03. MITCHELL-NC 35  — Golden-Age 35mm Twin-Drum Studio Camera + 3-Lens Turret
      04. APEX-RONIN CINE — 3-Axis Brushless Gyro-Stabilized Cinema Gimbal
      05. TITAN-CRANE 30  — Telescoping Studio Technocrane & Robotic Remote Head
==========================================================================================================================================*/

function createSoundstageEnv(renderer) {
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = new THREE.Scene();
    env.background = new THREE.Color(0x161a21);

    const overhead = new THREE.Mesh(new THREE.PlaneGeometry(18, 14), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    overhead.position.set(0, 14, 2);
    overhead.rotation.x = Math.PI * 0.5;
    env.add(overhead);

    const warmKey = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshBasicMaterial({ color: 0xfff0d8 }));
    warmKey.position.set(12, 7, 10);
    warmKey.lookAt(0, 1.4, 0);
    env.add(warmKey);

    const coolRim = new THREE.Mesh(new THREE.PlaneGeometry(10, 12), new THREE.MeshBasicMaterial({ color: 0x8cc8ff }));
    coolRim.position.set(-12, 6, -10);
    coolRim.lookAt(0, 1.4, 0);
    env.add(coolRim);

    const rt = pmrem.fromScene(env, 0.03);
    pmrem.dispose();
    return rt.texture;
  } catch {
    return null;
  }
}

export async function bootCinemaCameraStudio() {
  const viewport = document.getElementById("viewport");
  const gpuBadge = document.getElementById("gpu-badge");

  const renderer = new THREE.WebGPURenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  await renderer.init();
  viewport.appendChild(renderer.domElement);

  const isWebGPU = Boolean(renderer.backend && renderer.backend.isWebGPUBackend);
  if (gpuBadge) {
    gpuBadge.textContent = isWebGPU ? "WEBGPU NATIVE" : "WEBGPU · WEBGL2 BACKEND";
    gpuBadge.style.background = isWebGPU ? "#16a34a" : "#0284c7";
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x13171e);
  scene.fog = new THREE.FogExp2(0x13171e, 0.032);

  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.05, 80);
  camera.position.set(2.2, 2.0, 2.7);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 0.85;
  controls.maxDistance = 12.0;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.target.set(0, 1.35, 0.15);

  // Soundstage Key + Rim + Soft Fill Lighting (makes chrome, multi-coated lenses, & carbon pop!)
  const hemi = new THREE.HemisphereLight(0xf2f7ff, 0x262c36, 1.15);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff4e4, 2.45);
  keyLight.position.set(5, 9, 7);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x8ec8ff, 1.6);
  rimLight.position.set(-7, 6, -6);
  scene.add(rimLight);

  const envTex = createSoundstageEnv(renderer);
  if (envTex) scene.environment = envTex;

  const mats = createCameraMaterialLibrary();

  // Matte Soundstage Cyclorama Floor + Subtle Dolly Track Marks (Y = 0.0)
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(18, 64),
    new THREE.MeshStandardMaterial({ color: "#1a1f28", roughness: 0.42, metalness: 0.35 })
  );
  floor.rotation.x = -Math.PI * 0.5;
  floor.position.y = -0.002;
  scene.add(floor);

  const grid = new THREE.GridHelper(12, 24, 0x3b485c, 0x232b38);
  grid.position.y = 0.001;
  scene.add(grid);

  // Build All 5 Modern Cinema Camera Types!
  const cameras = [
    createStudioDigitalCineCamera(mats),
    createImax65FilmCamera(mats),
    createHighSpeedSliderCineCamera(mats),
    createGyroGimbalCineCamera(mats),
    createTechnocraneCamera(mats),
  ];
  cameras.forEach((c) => {
    c.root.visible = false;
    scene.add(c.root);
  });

  let active = cameras[0];

  const sim = {
    recording: true,
    iris01: 0.18, // 0 = T1.4 wide open, 1 = T16 closed
    focus01: 0.45,
    autoMove: true,
    wireframe: false,
    panDeg: 0,
    tiltDeg: 0,
  };

  // UI Refs
  const titleEl = document.getElementById("cam-title");
  const subEl = document.getElementById("cam-sub");
  const specsEl = document.getElementById("cam-specs");
  const statusEl = document.getElementById("cam-status");
  const btnRec = document.getElementById("btn-rec");
  const btnSpecial = document.getElementById("btn-special");
  const btnAuto = document.getElementById("btn-auto");
  const btnWire = document.getElementById("btn-wire");
  const sliderIris = document.getElementById("slider-iris");
  const irisVal = document.getElementById("iris-val");
  const sliderFocus = document.getElementById("slider-focus");
  const focusVal = document.getElementById("focus-val");
  const sliderPan = document.getElementById("slider-pan");
  const sliderTilt = document.getElementById("slider-tilt");

  function selectCamera(idx) {
    cameras.forEach((c) => (c.root.visible = false));
    active = cameras[idx];
    active.root.visible = true;

    titleEl.textContent = active.name;
    subEl.textContent = active.subtitle;
    specsEl.innerHTML = active.specs
      .map(([k, v]) => `<div class="spec-row"><span class="spec-k">${k}</span><span class="spec-v">${v}</span></div>`)
      .join("");
    btnSpecial.textContent = active.specialLabel;
    statusEl.textContent = sim.recording ? "● ROLLING CAMERA (24 FPS)" : "■ STANDBY";

    // Frame the giant Technocrane slightly wider than studio tripod builds!
    if (active.id === "cam-technocrane") {
      camera.position.set(4.5, 2.8, 4.9);
      controls.target.set(0, 1.35, 0.8);
    } else if (active.id === "cam-imax65" || active.id === "cam-phantom") {
      camera.position.set(2.8, 2.0, 3.1);
      controls.target.set(0, 1.32, 0.15);
    } else {
      camera.position.set(2.1, 1.95, 2.55);
      controls.target.set(0, 1.42, 0.15);
    }
    controls.update();

    document.querySelectorAll("[data-cam]").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.cam) === idx);
    });
  }

  document.querySelectorAll("[data-cam]").forEach((b) => {
    b.addEventListener("click", () => selectCamera(Number(b.dataset.cam)));
  });

  btnRec?.addEventListener("click", () => {
    sim.recording = !sim.recording;
    btnRec.classList.toggle("rec-on", sim.recording);
    btnRec.textContent = sim.recording ? "● ROLLING / REC ON (SPACE)" : "■ ROLL CAMERA / REC (SPACE)";
    statusEl.textContent = sim.recording ? "● ROLLING CAMERA (24 FPS)" : "■ STANDBY";
  });

  btnSpecial?.addEventListener("click", () => {
    const st = active.toggleSpecial();
    statusEl.textContent = st;
  });

  sliderIris?.addEventListener("input", () => {
    sim.iris01 = Number(sliderIris.value) / 100;
    if (irisVal) irisVal.textContent = `T${(1.4 + sim.iris01 * 14.6).toFixed(1)}`;
  });

  sliderFocus?.addEventListener("input", () => {
    sim.autoMove = false;
    btnAuto?.classList.remove("active");
    sim.focus01 = Number(sliderFocus.value) / 100;
    const m = 0.6 + Math.pow(sim.focus01, 2.2) * 24;
    if (focusVal) focusVal.textContent = m >= 20 ? "INF" : `${m.toFixed(1)}m`;
  });

  btnAuto?.addEventListener("click", () => {
    sim.autoMove = !sim.autoMove;
    btnAuto.classList.toggle("active", sim.autoMove);
  });

  btnWire?.addEventListener("click", () => {
    sim.wireframe = !sim.wireframe;
    btnWire.classList.toggle("active", sim.wireframe);
    Object.values(mats).forEach((m) => {
      if (m && "wireframe" in m) m.wireframe = sim.wireframe;
    });
  });

  sliderPan?.addEventListener("input", () => {
    sim.autoMove = false;
    btnAuto?.classList.remove("active");
    sim.panDeg = Number(sliderPan.value);
  });
  sliderTilt?.addEventListener("input", () => {
    sim.autoMove = false;
    btnAuto?.classList.remove("active");
    sim.tiltDeg = Number(sliderTilt.value);
  });

  window.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      btnRec?.click();
    } else if (e.key >= "1" && e.key <= "5") {
      selectCamera(Number(e.key) - 1);
    }
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  selectCamera(0);

  let last = performance.now();
  let elapsed = 0;

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    elapsed += dt;

    if (sim.autoMove) {
      sim.panDeg = Math.sin(elapsed * 0.55) * 32;
      sim.tiltDeg = Math.sin(elapsed * 0.8) * 12;
      sim.focus01 = 0.5 + Math.sin(elapsed * 0.95) * 0.42;
      sliderPan.value = String(Math.round(sim.panDeg));
      sliderTilt.value = String(Math.round(sim.tiltDeg));
      sliderFocus.value = String(Math.round(sim.focus01 * 100));
      const m = 0.6 + Math.pow(sim.focus01, 2.2) * 24;
      if (focusVal) focusVal.textContent = m >= 20 ? "INF" : `${m.toFixed(1)}m`;
    }

    active.update(dt, {
      recording: sim.recording,
      iris01: sim.iris01,
      focus01: sim.focus01,
      panRad: THREE.MathUtils.degToRad(sim.panDeg),
      tiltRad: THREE.MathUtils.degToRad(sim.tiltDeg),
    });

    controls.update();
    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
}

bootCinemaCameraStudio();
