import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { createTankMaterialLibrary } from "./TankMaterials.js";
import {
  createAegisS9Tank,
  createMonolithM1Tank,
  createStandaloneTreadShowcase,
  createTetraX4Tank,
} from "./TankVariantsBuilder.js";

/*==========================================================================================================================================
  MODULAR SCI-FI TANK STUDIO — HTML / WEBGPU 3D INTERACTIVE TREAD & TANK VARIATION LAB
  - Native Three.js r187 WebGPURenderer (automatic seamless WebGL2 fallback!)
  - Showcases the EXACT Reusable Modular Tread Pod standalone (00) + powering all 3 minimalist sci-fi tanks:
      01. MONOLITH-M1 (Stealth-Wedge Split-Rail Railgun MBT)
      02. TETRA-X4    (4-Pod Quad-Track Hydraulic Assault Crawler)
      03. AEGIS-S9    (Split-Spine 155mm Siege Mortar Artillery)
  - Live Animated Steel Dyno Terrain Bump Bars synced 1:1 with Torsion-Bar Road Wheels & Bottom Track Shoes!
  - Live Explode Modular Pods + Hide Side Skirts + Forward/Reverse/Neutral Pivot Turn + Weapon Fire & Special Deploy Modes!
==========================================================================================================================================*/

function createMinimalStudioEnv(renderer) {
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = new THREE.Scene();
    env.background = new THREE.Color(0x1f252e);

    const topBox = new THREE.Mesh(new THREE.PlaneGeometry(24, 18), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    topBox.position.set(0, 15, 2);
    topBox.rotation.x = Math.PI * 0.5;
    env.add(topBox);

    const keyBox = new THREE.Mesh(new THREE.PlaneGeometry(14, 12), new THREE.MeshBasicMaterial({ color: 0xf7fbff }));
    keyBox.position.set(-16, 8, 12);
    keyBox.lookAt(0, 1.5, 0);
    env.add(keyBox);

    const rimBox = new THREE.Mesh(new THREE.PlaneGeometry(10, 14), new THREE.MeshBasicMaterial({ color: 0xbce0ff }));
    rimBox.position.set(16, 7, -14);
    rimBox.lookAt(0, 1.5, 0);
    env.add(rimBox);

    const rt = pmrem.fromScene(env, 0.035);
    pmrem.dispose();
    return rt.texture;
  } catch {
    return null;
  }
}

export async function bootTankStudio() {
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
  scene.background = new THREE.Color(0x181d25);
  scene.fog = new THREE.FogExp2(0x181d25, 0.02);

  const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.08, 140);
  camera.position.set(5.8, 3.2, 6.4);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 2.0;
  controls.maxDistance = 20.0;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.target.set(0, 1.2, 0.2);

  // Clean architectural studio lighting
  const hemi = new THREE.HemisphereLight(0xf2f7ff, 0x2b3340, 1.18);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfffcf5, 2.35);
  keyLight.position.set(8, 13, 9);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xa2d6ff, 1.45);
  rimLight.position.set(-9, 7, -10);
  scene.add(rimLight);

  const envTex = createMinimalStudioEnv(renderer);
  if (envTex) scene.environment = envTex;

  const mats = createTankMaterialLibrary();

  // Calibrated Matte Architectural Dyno Test Floor (Y = 0.0)
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(32, 64),
    new THREE.MeshStandardMaterial({ color: "#1c222c", roughness: 0.46, metalness: 0.35 })
  );
  floor.rotation.x = -Math.PI * 0.5;
  floor.position.y = -0.005;
  scene.add(floor);

  const gridHelper = new THREE.GridHelper(20, 20, 0x4b5c72, 0x2b3544);
  gridHelper.position.y = 0.002;
  scene.add(gridHelper);

  // Live Animated Steel Dyno Terrain Bump Bars synced 1:1 with the Tread Torsion-Bar Suspension!
  const bumpBars = [];
  const bumpGeo = new THREE.CylinderGeometry(0.14, 0.14, 5.2, 16);
  bumpGeo.rotateZ(Math.PI * 0.5);
  for (let i = 0; i < 2; i++) {
    const bar = new THREE.Mesh(bumpGeo, mats.machinedSteel);
    bar.position.set(0, 0.02, -3.5 + i * 4.5);
    bar.visible = false;
    scene.add(bar);
    bumpBars.push(bar);
  }

  // Build Standalone Tread Pod + All 3 Sci-Fi Minimalist Tank Variations!
  const variants = [
    createStandaloneTreadShowcase(mats),
    createMonolithM1Tank(mats),
    createTetraX4Tank(mats),
    createAegisS9Tank(mats),
  ];
  variants.forEach((v) => {
    v.root.visible = false;
    scene.add(v.root);
  });

  let active = variants[1]; // Start showcasing MONOLITH-M1 (and 1-click access to Standalone Tread Pod!)

  const sim = {
    driveMode: "forward", // "forward" | "reverse" | "pivot" | "stop"
    speed: 2.2, // m/s
    bumpsOn: true,
    skirtsOn: true,
    exploded: false,
    autoTrack: false,
    wireframe: false,
    azDeg: 0,
    elDeg: 6,
  };

  // UI Refs
  const titleEl = document.getElementById("tank-title");
  const subEl = document.getElementById("tank-sub");
  const specsEl = document.getElementById("tank-specs");
  const btnFire = document.getElementById("btn-fire");
  const btnSpecial = document.getElementById("btn-special");
  const specialStatusEl = document.getElementById("special-status");
  const sliderAz = document.getElementById("slider-az");
  const sliderEl = document.getElementById("slider-el");
  const sliderSpeed = document.getElementById("slider-speed");
  const btnSkirts = document.getElementById("btn-skirts");
  const btnExplode = document.getElementById("btn-explode");

  function selectVariant(idx) {
    variants.forEach((v) => (v.root.visible = false));
    active = variants[idx];
    active.root.visible = true;

    titleEl.textContent = active.name;
    subEl.textContent = active.subtitle;
    specsEl.innerHTML = active.specs
      .map(([k, v]) => `<div class="spec-row"><span class="spec-k">${k}</span><span class="spec-v">${v}</span></div>`)
      .join("");

    if (btnSpecial) btnSpecial.textContent = active.specialLabel;
    if (btnFire) btnFire.disabled = !active.canFire;
    if (specialStatusEl) specialStatusEl.textContent = "READY";

    if (active.id === "tread-standalone") {
      sim.skirtsOn = false;
      active.setSkirtsVisible(false);
      camera.position.set(3.8, 1.8, 4.2);
      controls.target.set(0, 0.55, 0);
    } else {
      sim.skirtsOn = true;
      active.setSkirtsVisible(true);
      active.setExploded(sim.exploded);
      camera.position.set(5.8, 3.1, 6.2);
      controls.target.set(0, 1.25, 0.2);
    }
    btnSkirts?.classList.toggle("active", !sim.skirtsOn);
    if (btnSkirts) btnSkirts.textContent = sim.skirtsOn ? "Hide Armor Skirts" : "Show Armor Skirts";

    document.querySelectorAll("[data-variant]").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.variant) === idx);
    });
    controls.update();
  }

  // Bind UI
  document.querySelectorAll("[data-variant]").forEach((b) => {
    b.addEventListener("click", () => selectVariant(Number(b.dataset.variant)));
  });

  document.querySelectorAll("[data-drive]").forEach((b) => {
    b.addEventListener("click", () => {
      sim.driveMode = b.dataset.drive;
      document.querySelectorAll("[data-drive]").forEach((x) => x.classList.toggle("active", x === b));
    });
  });

  sliderSpeed?.addEventListener("input", () => {
    sim.speed = Number(sliderSpeed.value) / 10;
  });

  const btnBumps = document.getElementById("btn-bumps");
  btnBumps?.addEventListener("click", () => {
    sim.bumpsOn = !sim.bumpsOn;
    btnBumps.classList.toggle("active", sim.bumpsOn);
    btnBumps.textContent = sim.bumpsOn ? "Terrain Bumps: ON" : "Terrain Bumps: OFF";
  });

  btnSkirts?.addEventListener("click", () => {
    sim.skirtsOn = !sim.skirtsOn;
    active.setSkirtsVisible(sim.skirtsOn);
    btnSkirts.classList.toggle("active", !sim.skirtsOn);
    btnSkirts.textContent = sim.skirtsOn ? "Hide Armor Skirts" : "Show Armor Skirts";
  });

  btnExplode?.addEventListener("click", () => {
    sim.exploded = !sim.exploded;
    active.setExploded(sim.exploded);
    btnExplode.classList.toggle("active", sim.exploded);
    btnExplode.textContent = sim.exploded ? "Assemble Pods" : "Explode Modular Pods";
  });

  btnFire?.addEventListener("click", () => active.triggerFire());

  btnSpecial?.addEventListener("click", () => {
    const st = active.toggleSpecial();
    if (specialStatusEl) specialStatusEl.textContent = st;
  });

  const btnTrack = document.getElementById("btn-track");
  btnTrack?.addEventListener("click", () => {
    sim.autoTrack = !sim.autoTrack;
    btnTrack.classList.toggle("active", sim.autoTrack);
  });

  const btnWire = document.getElementById("btn-wire");
  btnWire?.addEventListener("click", () => {
    sim.wireframe = !sim.wireframe;
    btnWire.classList.toggle("active", sim.wireframe);
    Object.values(mats).forEach((m) => {
      if (m && "wireframe" in m) m.wireframe = sim.wireframe;
    });
  });

  sliderAz?.addEventListener("input", () => {
    sim.autoTrack = false;
    btnTrack?.classList.remove("active");
    sim.azDeg = Number(sliderAz.value);
  });
  sliderEl?.addEventListener("input", () => {
    sim.autoTrack = false;
    btnTrack?.classList.remove("active");
    sim.elDeg = Number(sliderEl.value);
  });

  window.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      active.triggerFire();
    } else if (e.key === "0") selectVariant(0);
    else if (e.key === "1") selectVariant(1);
    else if (e.key === "2") selectVariant(2);
    else if (e.key === "3") selectVariant(3);
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  selectVariant(1); // Launch directly on MONOLITH-M1 (with 1-click access to 00 Standalone Tread Pod + 02 TETRA-X4 + 03 AEGIS-S9!)

  let last = performance.now();
  let elapsed = 0;

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    elapsed += dt;

    let leftVel = 0;
    let rightVel = 0;
    if (sim.driveMode === "forward") {
      leftVel = sim.speed;
      rightVel = sim.speed;
    } else if (sim.driveMode === "reverse") {
      leftVel = -sim.speed;
      rightVel = -sim.speed;
    } else if (sim.driveMode === "pivot") {
      leftVel = sim.speed;
      rightVel = -sim.speed;
    }

    // Animate steel dyno bump bars smoothly under the treads when Terrain Bumps are enabled!
    const bumpVel = sim.driveMode === "reverse" ? sim.speed : sim.driveMode === "stop" ? 0 : -sim.speed;
    for (const bar of bumpBars) {
      bar.visible = sim.bumpsOn;
      if (sim.bumpsOn) {
        bar.position.z += bumpVel * dt;
        if (bar.position.z < -4.5) bar.position.z += 9.0;
        if (bar.position.z > 4.5) bar.position.z -= 9.0;
      }
    }

    const terrainFn = sim.bumpsOn
      ? (worldZ) => {
          let maxH = 0;
          for (const bar of bumpBars) {
            const dz = worldZ - bar.position.z;
            if (Math.abs(dz) < 0.52) {
              const h = 0.145 * Math.cos((dz / 0.52) * Math.PI * 0.5);
              if (h > maxH) maxH = h;
            }
          }
          return maxH;
        }
      : null;

    if (sim.autoTrack) {
      sim.azDeg = Math.sin(elapsed * 0.65) * 75;
      sim.elDeg = 8 + Math.sin(elapsed * 0.9) * 14;
      sliderAz.value = String(Math.round(sim.azDeg));
      sliderEl.value = String(Math.round(sim.elDeg));
    }

    active.update(dt, {
      leftVel,
      rightVel,
      terrainFn,
      azRad: THREE.MathUtils.degToRad(sim.azDeg),
      elRad: THREE.MathUtils.degToRad(sim.elDeg),
    });

    controls.update();
    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
}

bootTankStudio();
