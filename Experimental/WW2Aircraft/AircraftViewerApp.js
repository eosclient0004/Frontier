import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { createAircraftMaterialLibrary } from "./AircraftMaterials.js";
import {
  createCorsairFighter,
  createMitchellBomber,
  createSpitfireFighter,
} from "./AircraftModelsBuilder.js";

/*==========================================================================================================================================
  WW2 AIRCRAFT STUDIO — HTML / WEBGPU 3D INTERACTIVE HANGAR & FLIGHT LAB
  - Native Three.js r187 WebGPURenderer (automatic seamless WebGL2 fallback!)
  - Showcases 3 iconic WW2 aircraft archetypes:
      01. SPITFIRE Mk.IX — Elliptical-Wing Inline-V12 Fighter
      02. CORSAIR F4U    — Inverted Gull-Wing Carrier Fighter (Hydraulic Folding Wings + Tailhook!)
      03. MITCHELL B-25  — Twin-Engine H-Tail Medium Bomber (Clamshell Bomb Bay + Dropping Bombs + Rotating Dorsal Turret!)
  - Live Tarmac Run-Up vs Airborne Flight Mode (with rushing airflow streaks & dynamic banking!)
==========================================================================================================================================*/

function createSkyStudioEnv(renderer) {
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = new THREE.Scene();
    env.background = new THREE.Color(0x5b7fa6);

    const sunDisk = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), new THREE.MeshBasicMaterial({ color: 0xfff8e6 }));
    sunDisk.position.set(16, 18, 14);
    sunDisk.lookAt(0, 0, 0);
    env.add(sunDisk);

    const skyDome = new THREE.Mesh(new THREE.PlaneGeometry(34, 34), new THREE.MeshBasicMaterial({ color: 0xcfe4ff }));
    skyDome.position.set(0, 20, 0);
    skyDome.rotation.x = Math.PI * 0.5;
    env.add(skyDome);

    const groundBounce = new THREE.Mesh(new THREE.PlaneGeometry(34, 34), new THREE.MeshBasicMaterial({ color: 0x3b424c }));
    groundBounce.position.set(0, -12, 0);
    groundBounce.rotation.x = -Math.PI * 0.5;
    env.add(groundBounce);

    const rt = pmrem.fromScene(env, 0.04);
    pmrem.dispose();
    return rt.texture;
  } catch {
    return null;
  }
}

function makeTarmacTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#343a42";
  ctx.fillRect(0, 0, 512, 512);

  // Subtle concrete apron slabs & oil weathering
  ctx.strokeStyle = "rgba(18,22,26,0.45)";
  ctx.lineWidth = 2;
  for (let i = 0; i <= 4; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 128, 0);
    ctx.lineTo(i * 128, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i * 128);
    ctx.lineTo(512, i * 128);
    ctx.stroke();
  }

  // Yellow airfield taxiway stripe
  ctx.fillStyle = "rgba(226, 178, 36, 0.72)";
  ctx.fillRect(248, 0, 16, 512);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export async function bootAircraftStudio() {
  const viewport = document.getElementById("viewport");
  const gpuBadge = document.getElementById("gpu-badge");

  const renderer = new THREE.WebGPURenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  await renderer.init();
  viewport.appendChild(renderer.domElement);

  const isWebGPU = Boolean(renderer.backend && renderer.backend.isWebGPUBackend);
  if (gpuBadge) {
    gpuBadge.textContent = isWebGPU ? "WEBGPU NATIVE" : "WEBGPU · WEBGL2 BACKEND";
    gpuBadge.style.background = isWebGPU ? "#16a34a" : "#0284c7";
  }

  const scene = new THREE.Scene();
  const tarmacBg = new THREE.Color(0x283546);
  const skyBg = new THREE.Color(0x4b74a8);
  scene.background = tarmacBg.clone();
  scene.fog = new THREE.FogExp2(0x283546, 0.011);

  const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 240);
  camera.position.set(10.5, 4.6, 11.2);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 4.2;
  controls.maxDistance = 34.0;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.target.set(0, 1.8, 0);

  // Crisp Daylight Airfield Lighting
  const hemi = new THREE.HemisphereLight(0xdcebff, 0x3a404a, 1.18);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff6e5, 2.55);
  sun.position.set(14, 22, 16);
  scene.add(sun);

  const fill = new THREE.DirectionalLight(0x88bcff, 1.2);
  fill.position.set(-14, 9, -12);
  scene.add(fill);

  const envTex = createSkyStudioEnv(renderer);
  if (envTex) scene.environment = envTex;

  const mats = createAircraftMaterialLibrary();

  // Airfield Concrete Apron Floor (visible in Tarmac mode, drops away in Flight Mode!)
  const tarmac = new THREE.Mesh(
    new THREE.CircleGeometry(65, 64),
    new THREE.MeshStandardMaterial({ map: makeTarmacTexture(), roughness: 0.78, metalness: 0.12 })
  );
  tarmac.rotation.x = -Math.PI * 0.5;
  tarmac.position.y = -0.01;
  scene.add(tarmac);

  // Dynamic Airborne Wind-Streamline & Cloud Streaks (visible in Flight Mode!)
  const skyStreaks = new THREE.Group();
  skyStreaks.visible = false;
  scene.add(skyStreaks);
  const streakMat = new THREE.MeshBasicMaterial({ color: 0xe6f2ff, transparent: true, opacity: 0.28 });
  const streakMeshes = [];
  for (let i = 0; i < 36; i++) {
    const len = 3.5 + (i % 5) * 1.8;
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.055, len), streakMat);
    const angle = (i / 36) * Math.PI * 2;
    const rad = 7 + (i % 4) * 4.5;
    m.position.set(Math.cos(angle) * rad, 1.0 + ((i * 7) % 10) - 3.5, ((i * 11) % 60) - 30);
    skyStreaks.add(m);
    streakMeshes.push(m);
  }

  // Build All 3 Iconic WW2 Aircraft!
  const aircrafts = [
    createSpitfireFighter(mats),
    createCorsairFighter(mats),
    createMitchellBomber(mats),
  ];
  aircrafts.forEach((a) => {
    a.root.visible = false;
    scene.add(a.root);
  });

  let active = aircrafts[0];

  const sim = {
    throttle: 0.45,
    gearDown: true,
    flapsDown: false,
    flightMode: false,
    autoControls: true,
    wireframe: false,
    pitch: 0,
    roll: 0,
    yaw: 0,
  };

  // UI Refs
  const titleEl = document.getElementById("ac-title");
  const subEl = document.getElementById("ac-sub");
  const specsEl = document.getElementById("ac-specs");
  const statusEl = document.getElementById("ac-status");
  const btnFire = document.getElementById("btn-fire");
  const btnSpecial = document.getElementById("btn-special");
  const btnGear = document.getElementById("btn-gear");
  const btnFlaps = document.getElementById("btn-flaps");
  const btnFlight = document.getElementById("btn-flight");
  const btnAuto = document.getElementById("btn-auto");
  const btnWire = document.getElementById("btn-wire");
  const sliderThrottle = document.getElementById("slider-throttle");
  const rpmLabel = document.getElementById("rpm-label");
  const sliderPitch = document.getElementById("slider-pitch");
  const sliderRoll = document.getElementById("slider-roll");
  const sliderYaw = document.getElementById("slider-yaw");

  function selectAircraft(idx) {
    aircrafts.forEach((a) => (a.root.visible = false));
    active = aircrafts[idx];
    active.root.visible = true;

    titleEl.textContent = active.name;
    subEl.textContent = active.subtitle;
    specsEl.innerHTML = active.specs
      .map(([k, v]) => `<div class="spec-row"><span class="spec-k">${k}</span><span class="spec-v">${v}</span></div>`)
      .join("");
    btnSpecial.textContent = active.specialLabel;
    btnFire.textContent = active.fireLabel;
    statusEl.textContent = sim.flightMode ? "AIRBORNE CRUISE" : "TARMAC RUN-UP";

    // Frame bomber slightly wider than fighters
    if (active.id === "ww2-mitchell") {
      camera.position.set(14.5, 6.2, 15.2);
      controls.target.set(0, 2.2, 0);
    } else {
      camera.position.set(10.2, 4.4, 10.8);
      controls.target.set(0, 1.8, 0);
    }
    controls.update();

    document.querySelectorAll("[data-ac]").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.ac) === idx);
    });
  }

  document.querySelectorAll("[data-ac]").forEach((b) => {
    b.addEventListener("click", () => selectAircraft(Number(b.dataset.ac)));
  });

  sliderThrottle?.addEventListener("input", () => {
    sim.throttle = Number(sliderThrottle.value) / 100;
    if (rpmLabel) rpmLabel.textContent = `${Math.round(sim.throttle * 100)}%`;
  });

  btnFlight?.addEventListener("click", () => {
    sim.flightMode = !sim.flightMode;
    btnFlight.classList.toggle("active", sim.flightMode);
    btnFlight.textContent = sim.flightMode ? "Mode: AIRBORNE FLIGHT" : "Mode: TARMAC RUN-UP";
    if (sim.flightMode) {
      sim.throttle = Math.max(sim.throttle, 0.85);
      sliderThrottle.value = String(Math.round(sim.throttle * 100));
      if (rpmLabel) rpmLabel.textContent = `${Math.round(sim.throttle * 100)}%`;
      statusEl.textContent = "AIRBORNE CRUISE";
    } else {
      statusEl.textContent = "TARMAC RUN-UP";
    }
  });

  btnGear?.addEventListener("click", () => {
    sim.gearDown = !sim.gearDown;
    btnGear.classList.toggle("active", !sim.gearDown);
    btnGear.textContent = sim.gearDown ? "Gear: EXTENDED" : "Gear: RETRACTED";
  });

  btnFlaps?.addEventListener("click", () => {
    sim.flapsDown = !sim.flapsDown;
    btnFlaps.classList.toggle("active", sim.flapsDown);
    btnFlaps.textContent = sim.flapsDown ? "Flaps: LANDING" : "Flaps: UP";
  });

  btnSpecial?.addEventListener("click", () => {
    const st = active.toggleSpecial();
    statusEl.textContent = st;
  });

  btnFire?.addEventListener("click", () => active.triggerFire());

  btnAuto?.addEventListener("click", () => {
    sim.autoControls = !sim.autoControls;
    btnAuto.classList.toggle("active", sim.autoControls);
  });

  btnWire?.addEventListener("click", () => {
    sim.wireframe = !sim.wireframe;
    btnWire.classList.toggle("active", sim.wireframe);
    Object.values(mats).forEach((m) => {
      if (m && "wireframe" in m) m.wireframe = sim.wireframe;
    });
  });

  for (const [el, key] of [
    [sliderPitch, "pitch"],
    [sliderRoll, "roll"],
    [sliderYaw, "yaw"],
  ]) {
    el?.addEventListener("input", () => {
      sim.autoControls = false;
      btnAuto?.classList.remove("active");
      sim[key] = Number(el.value) / 100;
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      active.triggerFire();
    } else if (e.key === "1") selectAircraft(0);
    else if (e.key === "2") selectAircraft(1);
    else if (e.key === "3") selectAircraft(2);
    else if (e.key === "g" || e.key === "G") btnGear?.click();
    else if (e.key === "f" || e.key === "F") btnFlight?.click();
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  selectAircraft(0);

  let last = performance.now();
  let elapsed = 0;
  let skyBlend = 0;

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    elapsed += dt;

    // Smoothly transition atmosphere & apron floor between Tarmac & Airborne Sky Flight!
    skyBlend += ((sim.flightMode ? 1 : 0) - skyBlend) * Math.min(1, dt * 2.4);
    scene.background.lerpColors(tarmacBg, skyBg, skyBlend);
    scene.fog.color.copy(scene.background);
    tarmac.position.y = -0.01 - skyBlend * 18;
    tarmac.visible = skyBlend < 0.96;

    skyStreaks.visible = skyBlend > 0.25;
    if (skyStreaks.visible) {
      const flowSpeed = 28 + sim.throttle * 44;
      for (const s of streakMeshes) {
        s.position.z -= flowSpeed * dt;
        if (s.position.z < -30) s.position.z += 60;
      }
    }

    if (sim.autoControls) {
      sim.pitch = Math.sin(elapsed * 1.1) * 0.65;
      sim.roll = Math.sin(elapsed * 0.85) * 0.72;
      sim.yaw = Math.cos(elapsed * 0.7) * 0.58;
      sliderPitch.value = String(Math.round(sim.pitch * 100));
      sliderRoll.value = String(Math.round(sim.roll * 100));
      sliderYaw.value = String(Math.round(sim.yaw * 100));
    }

    active.update(dt, {
      throttle: sim.throttle,
      gearDown: sim.gearDown,
      flapsDown: sim.flapsDown,
      flightMode: sim.flightMode,
      pitchCmd: sim.pitch,
      rollCmd: sim.roll,
      yawCmd: sim.yaw,
    });

    controls.update();
    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
}

bootAircraftStudio();
