import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { createArmoryMaterialLibrary } from "./ArmoryMaterials.js";
import { createModularMount } from "./WeaponMountsBuilder.js";
import { createTitanAutocannon, createVanguardHeavyMG, createVulcanMinigun } from "./WeaponsBuilder.js";

/*==========================================================================================================================================
  HEAVY WEAPON ARMORY — HTML / WEBGPU 3D INTERACTIVE WEAPON & MOUNTING LAB
  - Native Three.js r187 WebGPURenderer (automatic seamless WebGL2 backend fallback if browser lacks WebGPU!)
  - 3 CSG-Boolean Machined, Mechanically Simulated Heavy Weapons:
      1. VULCAN-M61X 20mm 6-Barrel Rotary Minigun
      2. M2-VANGUARD 14.5mm/.50 Heavy Belt-Fed Machine Gun
      3. RH-45 TITAN 45mm Automated Heavy Autocannon
  - 4 Live-Swappable Modular Mount Adapters: Vehicle Turret Ring / Armored Wall Bracket / Deck Pedestal / Bare Receiver
  - Live Mechanical Inspection: Fire (Hold/Toggle/Burst/Single), 0.15× Slow-Motion Study, Cutaway Receiver/Top Cover, Azimuth/Elevation Tracking!
==========================================================================================================================================*/

function createStudioEnvironment(renderer) {
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = new THREE.Scene();
    env.background = new THREE.Color(0x1a222c);

    const topSoftbox = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    topSoftbox.position.set(0, 12, 2);
    topSoftbox.rotation.x = Math.PI * 0.5;
    env.add(topSoftbox);

    const keyPanel = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshBasicMaterial({ color: 0xf4f8ff }));
    keyPanel.position.set(-12, 6, 10);
    keyPanel.lookAt(0, 1.5, 0);
    env.add(keyPanel);

    const rimPanel = new THREE.Mesh(new THREE.PlaneGeometry(8, 12), new THREE.MeshBasicMaterial({ color: 0xaad8ff }));
    rimPanel.position.set(12, 6, -10);
    rimPanel.lookAt(0, 1.5, 0);
    env.add(rimPanel);

    const rt = pmrem.fromScene(env, 0.035);
    pmrem.dispose();
    return rt.texture;
  } catch {
    return null;
  }
}

function createRangeFloor(mats) {
  const g = new THREE.Group();

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(24, 64),
    new THREE.MeshStandardMaterial({ color: "#141920", roughness: 0.36, metalness: 0.45 })
  );
  floor.rotation.x = -Math.PI * 0.5;
  floor.position.y = -0.02;
  g.add(floor);

  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(3.4, 3.6, 0.04, 64),
    new THREE.MeshStandardMaterial({ color: "#202731", roughness: 0.34, metalness: 0.62 })
  );
  disc.position.y = -0.02;
  g.add(disc);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(3.42, 0.025, 10, 64), mats.machinedSteel);
  rim.rotation.x = Math.PI * 0.5;
  rim.position.y = 0.005;
  g.add(rim);

  const gridMat = new THREE.MeshBasicMaterial({ color: 0x4b5c72, transparent: true, opacity: 0.38 });
  for (const r of [1.0, 2.0, 3.0]) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(r - 0.01, r + 0.01, 64), gridMat);
    ring.rotation.x = -Math.PI * 0.5;
    ring.position.y = 0.006;
    g.add(ring);
  }
  return g;
}

export async function bootArmoryViewer() {
  const viewport = document.getElementById("viewport");
  const gpuBadge = document.getElementById("gpu-badge");

  // Initialize Native Three.js WebGPURenderer (seamlessly uses WebGPU when supported, or WebGL2 fallback!)
  const renderer = new THREE.WebGPURenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  await renderer.init();
  viewport.appendChild(renderer.domElement);

  const isWebGPU = Boolean(renderer.backend && renderer.backend.isWebGPUBackend);
  if (gpuBadge) {
    gpuBadge.textContent = isWebGPU ? "WEBGPU NATIVE" : "WEBGPU · WEBGL2 BACKEND";
    gpuBadge.style.background = isWebGPU ? "#16a34a" : "#0284c7";
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x131922);
  scene.fog = new THREE.FogExp2(0x131922, 0.028);

  const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.05, 100);
  camera.position.set(2.9, 2.15, 3.1);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 0.85;
  controls.maxDistance = 12.0;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.target.set(0, 1.5, 0.4);

  // Studio + Tactical Armory Lighting Rig
  const hemi = new THREE.HemisphereLight(0xeef6ff, 0x26303d, 1.15);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfffaf0, 2.45);
  keyLight.position.set(5, 9, 7);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x90ceff, 1.65);
  rimLight.position.set(-6, 5, -7);
  scene.add(rimLight);

  const fillLight = new THREE.PointLight(0xffbe7a, 10, 14, 1.4);
  fillLight.position.set(-3.5, 2.0, 3.5);
  scene.add(fillLight);

  const envTex = createStudioEnvironment(renderer);
  if (envTex) scene.environment = envTex;

  const mats = createArmoryMaterialLibrary();
  scene.add(createRangeFloor(mats));

  // World-space FX root for ejected brass shell casings & gunsmoke plumes!
  const worldFxRoot = new THREE.Group();
  scene.add(worldFxRoot);

  // Build all 4 Universal Hardpoint Mounts (only 1 visible at a time)
  const mounts = {
    vehicle: createModularMount("vehicle", mats),
    wall: createModularMount("wall", mats),
    pedestal: createModularMount("pedestal", mats),
    bare: createModularMount("bare", mats),
  };
  Object.values(mounts).forEach((m) => {
    m.root.visible = false;
    scene.add(m.root);
  });

  // Build all 3 CSG-Boolean Mechanically Simulated Weapons!
  const weapons = [
    createVulcanMinigun(mats, worldFxRoot),
    createVanguardHeavyMG(mats, worldFxRoot),
    createTitanAutocannon(mats, worldFxRoot),
  ];

  let activeMount = mounts.vehicle;
  let activeWeapon = weapons[0];

  const simState = {
    firing: false,
    fireToggle: false,
    fireMode: "auto", // "auto" | "burst" | "single"
    slowMo: false,
    cutaway: false,
    autoTrack: false,
    wireframe: false,
    azimuthDeg: 0,
    elevationDeg: 4,
  };

  // UI Elements
  const weaponTitleEl = document.getElementById("weapon-title");
  const weaponSubEl = document.getElementById("weapon-subtitle");
  const weaponSpecsEl = document.getElementById("weapon-specs");
  const statRpmEl = document.getElementById("stat-rpm");
  const statTempEl = document.getElementById("stat-temp");
  const statRoundsEl = document.getElementById("stat-rounds");
  const statStateEl = document.getElementById("stat-state");
  const sliderAz = document.getElementById("slider-az");
  const sliderEl = document.getElementById("slider-el");
  const btnFire = document.getElementById("btn-fire");

  function attachWeaponToMount() {
    weapons.forEach((w) => {
      if (w.root.parent) w.root.parent.remove(w.root);
    });
    Object.values(mounts).forEach((m) => (m.root.visible = m === activeMount));
    activeMount.elevationPivot.add(activeWeapon.root);
    activeWeapon.setCutaway(simState.cutaway);
  }

  function selectWeapon(idx) {
    activeWeapon.resetStats();
    activeWeapon = weapons[idx];
    attachWeaponToMount();

    weaponTitleEl.textContent = activeWeapon.name;
    weaponSubEl.textContent = activeWeapon.subtitle;
    weaponSpecsEl.innerHTML = activeWeapon.specs
      .map(([k, v]) => `<div class="spec-row"><span class="spec-k">${k}</span><span class="spec-v">${v}</span></div>`)
      .join("");

    document.querySelectorAll("[data-weapon]").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.weapon) === idx);
    });

    // Tailor camera target slightly for the longer 45mm Autocannon!
    if (activeWeapon.id === "weapon-titan45") {
      camera.position.set(3.4, 2.25, 3.6);
      controls.target.set(0, 1.55, 0.7);
    } else {
      camera.position.set(2.6, 2.05, 2.8);
      controls.target.set(0, 1.55, 0.35);
    }
    controls.update();
  }

  function selectMount(type) {
    activeMount = mounts[type] || mounts.vehicle;
    attachWeaponToMount();
    document.querySelectorAll("[data-mount]").forEach((b) => {
      b.classList.toggle("active", b.dataset.mount === type);
    });
    // Clamp azimuth safely on Wall Bracket so weapon doesn't swing backward into wall!
    if (type === "wall") {
      simState.azimuthDeg = Math.max(-55, Math.min(55, simState.azimuthDeg));
      sliderAz.value = String(Math.round(simState.azimuthDeg));
    }
  }

  // Bind UI Controls
  document.querySelectorAll("[data-weapon]").forEach((btn) => {
    btn.addEventListener("click", () => selectWeapon(Number(btn.dataset.weapon)));
  });

  document.querySelectorAll("[data-mount]").forEach((btn) => {
    btn.addEventListener("click", () => selectMount(btn.dataset.mount));
  });

  document.querySelectorAll("[data-fmode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      simState.fireMode = btn.dataset.fmode;
      document.querySelectorAll("[data-fmode]").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  // Fire button supports Hold-to-Fire AND Single/Burst clicks!
  btnFire?.addEventListener("pointerdown", () => {
    if (simState.fireMode === "single" && activeWeapon.fireSingle) {
      activeWeapon.fireSingle();
    } else if (simState.fireMode === "burst" && activeWeapon.fireBurst) {
      activeWeapon.fireBurst();
    } else {
      simState.firing = true;
      btnFire.classList.add("firing");
    }
  });
  window.addEventListener("pointerup", () => {
    simState.firing = false;
    btnFire?.classList.remove("firing");
  });

  const btnAutoFire = document.getElementById("btn-autofire");
  btnAutoFire?.addEventListener("click", () => {
    simState.fireToggle = !simState.fireToggle;
    btnAutoFire.classList.toggle("active", simState.fireToggle);
    btnAutoFire.textContent = simState.fireToggle ? "Sustained Fire: ON" : "Sustained Fire: OFF";
  });

  const btnSlow = document.getElementById("btn-slowmo");
  btnSlow?.addEventListener("click", () => {
    simState.slowMo = !simState.slowMo;
    btnSlow.classList.toggle("active", simState.slowMo);
    btnSlow.textContent = simState.slowMo ? "Slow-Mo 0.15×: ON" : "Slow-Mo 0.15×";
  });

  const btnCut = document.getElementById("btn-cutaway");
  btnCut?.addEventListener("click", () => {
    simState.cutaway = !simState.cutaway;
    activeWeapon.setCutaway(simState.cutaway);
    btnCut.classList.toggle("active", simState.cutaway);
    btnCut.textContent = simState.cutaway ? "Cutaway / Cover: OPEN" : "Cutaway / Open Cover";
  });

  const btnTrack = document.getElementById("btn-track");
  btnTrack?.addEventListener("click", () => {
    simState.autoTrack = !simState.autoTrack;
    btnTrack.classList.toggle("active", simState.autoTrack);
    btnTrack.textContent = simState.autoTrack ? "Auto Track: ON" : "Auto Track Sweep";
  });

  const btnWire = document.getElementById("btn-wire");
  btnWire?.addEventListener("click", () => {
    simState.wireframe = !simState.wireframe;
    btnWire.classList.toggle("active", simState.wireframe);
    Object.values(mats).forEach((m) => {
      if (m && "wireframe" in m) m.wireframe = simState.wireframe;
    });
  });

  sliderAz?.addEventListener("input", () => {
    simState.autoTrack = false;
    btnTrack?.classList.remove("active");
    simState.azimuthDeg = Number(sliderAz.value);
  });
  sliderEl?.addEventListener("input", () => {
    simState.autoTrack = false;
    btnTrack?.classList.remove("active");
    simState.elevationDeg = Number(sliderEl.value);
  });

  // Keyboard shortcuts: 1-3 weapons, Space = Fire!
  window.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      if (simState.fireMode === "single" && activeWeapon.fireSingle) activeWeapon.fireSingle();
      else if (simState.fireMode === "burst" && activeWeapon.fireBurst) activeWeapon.fireBurst();
      else simState.firing = true;
    } else if (e.key === "1") selectWeapon(0);
    else if (e.key === "2") selectWeapon(1);
    else if (e.key === "3") selectWeapon(2);
  });
  window.addEventListener("keyup", (e) => {
    if (e.code === "Space") simState.firing = false;
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  selectMount("vehicle");
  selectWeapon(0);

  let last = performance.now();
  let elapsed = 0;

  function animate(now) {
    requestAnimationFrame(animate);
    const rawDt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const simDt = simState.slowMo ? rawDt * 0.15 : rawDt;
    elapsed += simDt;

    if (simState.autoTrack) {
      const maxAz = activeMount.type === "wall" ? 45 : 85;
      simState.azimuthDeg = Math.sin(elapsed * 0.65) * maxAz;
      simState.elevationDeg = 8 + Math.sin(elapsed * 0.95) * 16;
      sliderAz.value = String(Math.round(simState.azimuthDeg));
      sliderEl.value = String(Math.round(simState.elevationDeg));
    }

    const azClamp = activeMount.type === "wall" ? Math.max(-55, Math.min(55, simState.azimuthDeg)) : simState.azimuthDeg;
    activeMount.setAim(THREE.MathUtils.degToRad(azClamp), THREE.MathUtils.degToRad(simState.elevationDeg));

    const isFiringNow = simState.firing || simState.fireToggle;
    activeWeapon.update(simDt, {
      firing: isFiringNow,
      fireMode: simState.fireToggle ? "auto" : simState.fireMode,
    });

    const tel = activeWeapon.getTelemetry();
    if (statRpmEl) statRpmEl.textContent = `${tel.rpm}`;
    if (statTempEl) statTempEl.textContent = `${tel.tempC}°C`;
    if (statRoundsEl) statRoundsEl.textContent = `${tel.rounds}`;
    if (statStateEl) statStateEl.textContent = tel.state;

    controls.update();
    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
}

bootArmoryViewer();
