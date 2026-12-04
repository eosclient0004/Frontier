import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { createStudioMaterialLibrary } from "./PropMaterials.js";
import { createAegisV4BlastDoor, createIris8Airlock, createTitan9VaultAirlock } from "./AirlocksBuilder.js";
import { createAtlasMK4Quadruped, createKR9000WeldingCell, createMantisX7AssemblyDroid } from "./RobotsBuilder.js";

/*==========================================================================================================================================
  SCI-FI PROP STUDIO — CAD-GRADE 1-AT-A-TIME HERO PROP INSPECTION & ANIMATION BAY
  Showcases 3 Realistic Animated Sci-Fi Airlocks + 3 Realistic Animated Industrial/Sci-Fi Robots on a calibrated studio turntable:
    - Custom 3-Softbox + Rim-Light PMREM Environment (Studio Bright / Hangar Cool / Dramatic Rim)
    - Smooth OrbitControls + Auto-Turntable + Wireframe Topology Inspection + Per-Prop Animation Triggers & Manual Open/Close Scrub Slider
==========================================================================================================================================*/

function createSoftboxStudioPMREM(renderer, preset) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = new THREE.Scene();

  const isDark = preset === "dark";
  const isHangar = preset === "hangar";
  env.background = new THREE.Color(isDark ? 0x090d14 : isHangar ? 0x243140 : 0x1e2530);

  // Overhead primary softbox bank
  const topBox = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 12),
    new THREE.MeshBasicMaterial({ color: isDark ? 0x99b8d8 : 0xffffff })
  );
  topBox.position.set(0, 14, 2);
  topBox.rotation.x = Math.PI * 0.5;
  env.add(topBox);

  // Key softbox (front-left warm-white)
  const keyBox = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 10),
    new THREE.MeshBasicMaterial({ color: isDark ? 0xffdfc0 : 0xf4f8ff })
  );
  keyBox.position.set(-14, 7, 10);
  keyBox.lookAt(0, 2, 0);
  env.add(keyBox);

  // Cool cyan-blue rim strip (back-right) for crisp chamfer edge speculars!
  const rimBox = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 14),
    new THREE.MeshBasicMaterial({ color: isDark ? 0x58b8ff : 0xcce8ff })
  );
  rimBox.position.set(14, 6, -12);
  rimBox.lookAt(0, 2, 0);
  env.add(rimBox);

  // Warm floor bounce reflection
  const bounce = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.MeshBasicMaterial({ color: isDark ? 0x1e1814 : 0x3b4450 })
  );
  bounce.position.set(0, -10, 0);
  bounce.rotation.x = -Math.PI * 0.5;
  env.add(bounce);

  const rt = pmrem.fromScene(env, 0.03);
  pmrem.dispose();
  return rt.texture;
}

function createStudioTurntableStage(mats) {
  const stage = new THREE.Group();

  // Calibrated dark glossy studio cyclorama floor
  const outerFloor = new THREE.Mesh(
    new THREE.CircleGeometry(28, 64),
    new THREE.MeshStandardMaterial({ color: "#151a22", roughness: 0.34, metalness: 0.45 })
  );
  outerFloor.rotation.x = -Math.PI * 0.5;
  outerFloor.position.y = -0.18;
  stage.add(outerFloor);

  // Elevated machined inspection turntable plinth (top surface strictly at Y = 0.0!)
  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(4.5, 4.75, 0.18, 64),
    new THREE.MeshStandardMaterial({ color: "#232b36", roughness: 0.32, metalness: 0.65 })
  );
  disc.position.y = -0.09;
  stage.add(disc);

  // Subtle metallic bevel ring & calibrated metric radial grid rings
  const rim = new THREE.Mesh(new THREE.TorusGeometry(4.52, 0.04, 12, 64), mats.chrome);
  rim.rotation.x = Math.PI * 0.5;
  rim.position.y = -0.01;
  stage.add(rim);

  const ringMat = new THREE.MeshBasicMaterial({ color: 0x4b5c72, transparent: true, opacity: 0.42 });
  for (const r of [1.0, 2.0, 3.0, 4.0]) {
    const gRing = new THREE.Mesh(new THREE.RingGeometry(r - 0.012, r + 0.012, 64), ringMat);
    gRing.rotation.x = -Math.PI * 0.5;
    gRing.position.y = 0.004;
    stage.add(gRing);
  }
  // Crosshair axis lines on turntable
  for (const rot of [0, Math.PI * 0.5]) {
    const axis = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 0.022), ringMat);
    axis.rotation.x = -Math.PI * 0.5;
    axis.rotation.z = rot;
    axis.position.y = 0.004;
    stage.add(axis);
  }

  return stage;
}

export function bootPropStudio() {
  const viewport = document.getElementById("viewport");
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  viewport.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x161c26);
  scene.fog = new THREE.FogExp2(0x161c26, 0.024);

  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.08, 120);
  camera.position.set(4.8, 3.1, 6.2);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 1.6;
  controls.maxDistance = 18.0;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.target.set(0, 1.85, 0);

  // Multi-point studio PBR lighting rig
  const hemi = new THREE.HemisphereLight(0xeef6ff, 0x26303d, 1.05);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfffaf2, 2.25);
  keyLight.position.set(6, 11, 8);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x9ed6ff, 1.35);
  rimLight.position.set(-7, 6, -8);
  scene.add(rimLight);

  const fillLight = new THREE.PointLight(0xffb870, 14, 18, 1.4);
  fillLight.position.set(-4.5, 2.2, 4.5);
  scene.add(fillLight);

  const envMaps = {
    studio: createSoftboxStudioPMREM(renderer, "studio"),
    hangar: createSoftboxStudioPMREM(renderer, "hangar"),
    dark: createSoftboxStudioPMREM(renderer, "dark"),
  };
  scene.environment = envMaps.studio;

  const mats = createStudioMaterialLibrary();
  const stage = createStudioTurntableStage(mats);
  scene.add(stage);

  // Build all 6 Hero Props (3 Airlocks + 3 Robots) and show ONLY 1 at a time on the inspection pedestal!
  const props = [
    createIris8Airlock(mats),
    createAegisV4BlastDoor(mats),
    createTitan9VaultAirlock(mats),
    createKR9000WeldingCell(mats),
    createAtlasMK4Quadruped(mats),
    createMantisX7AssemblyDroid(mats),
  ];

  // Camera framing presets tailored per prop for ideal hero composition
  const cameraPresets = {
    "airlock-iris8": { pos: [4.2, 2.9, 5.8], target: [0, 2.2, 0] },
    "airlock-aegisv4": { pos: [4.8, 2.8, 6.4], target: [0, 2.2, 0] },
    "airlock-titan9": { pos: [4.8, 3.0, 5.4], target: [0.2, 2.0, -0.3] },
    "robot-kr9000": { pos: [3.6, 2.2, 3.4], target: [0, 1.45, 0.25] },
    "robot-atlas": { pos: [2.7, 1.55, 2.9], target: [0, 0.85, 0.2] },
    "robot-mantis": { pos: [2.9, 2.0, 3.1], target: [0, 1.35, 0.1] },
  };

  const turntablePivot = new THREE.Group();
  scene.add(turntablePivot);
  props.forEach((p) => {
    p.root.visible = false;
    turntablePivot.add(p.root);
  });

  let activeProp = props[0];
  let autoRotate = false;
  let wireframeOn = false;

  // UI Element References
  const propListEl = document.getElementById("prop-list");
  const propTitleEl = document.getElementById("prop-title");
  const propSubEl = document.getElementById("prop-subtitle");
  const propSpecsEl = document.getElementById("prop-specs");
  const actionsWrapEl = document.getElementById("prop-actions");
  const scrubWrapEl = document.getElementById("scrub-wrap");
  const scrubSliderEl = document.getElementById("scrub-slider");
  const scrubValEl = document.getElementById("scrub-val");

  function setWireframe(on) {
    wireframeOn = on;
    Object.values(mats).forEach((m) => {
      if (m && "wireframe" in m) m.wireframe = on;
    });
  }

  function frameActiveProp() {
    const cam = cameraPresets[activeProp.id] || { pos: [4.5, 2.8, 5.5], target: [0, 1.8, 0] };
    camera.position.set(cam.pos[0], cam.pos[1], cam.pos[2]);
    controls.target.set(cam.target[0], cam.target[1], cam.target[2]);
    controls.update();
    turntablePivot.rotation.y = 0;
  }

  function selectProp(prop) {
    props.forEach((p) => (p.root.visible = p === prop));
    activeProp = prop;

    propTitleEl.textContent = prop.name;
    propSubEl.textContent = prop.subtitle;

    // Render technical spec readout
    propSpecsEl.innerHTML = prop.specs
      .map(([k, v]) => `<div class="spec-row"><span class="spec-k">${k}</span><span class="spec-v">${v}</span></div>`)
      .join("");

    // Render prop-specific animation buttons
    actionsWrapEl.innerHTML = "";
    prop.actions.forEach((act, idx) => {
      const btn = document.createElement("button");
      btn.textContent = act.label;
      if (idx === 0) btn.classList.add("active");
      btn.addEventListener("click", () => {
        prop.setAction(act.id);
        actionsWrapEl.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
      });
      actionsWrapEl.appendChild(btn);
    });

    // Show manual open/close precision scrub slider for Airlocks
    scrubWrapEl.style.display = prop.hasScrub ? "block" : "none";
    if (prop.hasScrub && prop.getProgress) {
      const pct = Math.round(prop.getProgress() * 100);
      scrubSliderEl.value = String(pct);
      scrubValEl.textContent = `${pct}%`;
    }

    // Highlight active tab
    propListEl.querySelectorAll("button").forEach((b) => {
      b.classList.toggle("active", b.dataset.propId === prop.id);
    });

    frameActiveProp();
  }

  // Build Sidebar Prop Selector Buttons (3 Airlocks + 3 Robots)
  const airlockGroup = document.createElement("div");
  airlockGroup.innerHTML = `<div class="cat-label">3× Sci-Fi Airlocks / Blast Doors</div>`;
  const robotGroup = document.createElement("div");
  robotGroup.innerHTML = `<div class="cat-label" style="margin-top:8px;">3× Industrial &amp; Sci-Fi Robots</div>`;

  props.forEach((p, idx) => {
    const btn = document.createElement("button");
    btn.className = "prop-tab";
    btn.dataset.propId = p.id;
    btn.innerHTML = `<span class="tab-num">0${idx + 1}</span><span>${p.name}</span>`;
    btn.addEventListener("click", () => selectProp(p));
    (p.category === "Airlock" ? airlockGroup : robotGroup).appendChild(btn);
  });
  propListEl.appendChild(airlockGroup);
  propListEl.appendChild(robotGroup);

  // Manual Open/Close Scrub Slider
  scrubSliderEl.addEventListener("input", () => {
    const v = Number(scrubSliderEl.value) / 100;
    scrubValEl.textContent = `${scrubSliderEl.value}%`;
    if (activeProp.setManualProgress) {
      activeProp.setManualProgress(v);
      actionsWrapEl.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
    }
  });

  // Studio Lighting Switcher
  document.querySelectorAll("[data-light]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.light;
      scene.environment = envMaps[mode];
      const bg = mode === "dark" ? 0x090d14 : mode === "hangar" ? 0x1b2634 : 0x161c26;
      scene.background.setHex(bg);
      scene.fog.color.setHex(bg);
      keyLight.intensity = mode === "dark" ? 1.45 : mode === "hangar" ? 2.1 : 2.3;
      rimLight.intensity = mode === "dark" ? 2.1 : 1.35;
      hemi.intensity = mode === "dark" ? 0.45 : 1.05;
      document.querySelectorAll("[data-light]").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  const btnRotate = document.getElementById("btn-turntable");
  btnRotate?.addEventListener("click", () => {
    autoRotate = !autoRotate;
    btnRotate.classList.toggle("active", autoRotate);
    btnRotate.textContent = autoRotate ? "Turntable: ON" : "Turntable: OFF";
  });

  const btnWire = document.getElementById("btn-wireframe");
  btnWire?.addEventListener("click", () => {
    setWireframe(!wireframeOn);
    btnWire.classList.toggle("active", wireframeOn);
  });

  document.getElementById("btn-reset-cam")?.addEventListener("click", frameActiveProp);

  // Keyboard shortcuts 1–6 to jump between all 6 individual props
  window.addEventListener("keydown", (e) => {
    const idx = Number(e.key) - 1;
    if (idx >= 0 && idx < props.length) selectProp(props[idx]);
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  selectProp(props[0]);

  let last = performance.now();
  let elapsed = 0;

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    elapsed += dt;

    if (autoRotate) turntablePivot.rotation.y += dt * 0.32;

    activeProp.update(dt, elapsed);

    // Keep scrub bar synced during live Auto / Open / Close animations
    if (activeProp.hasScrub && activeProp.getProgress && document.activeElement !== scrubSliderEl) {
      const pct = Math.round(activeProp.getProgress() * 100);
      scrubSliderEl.value = String(pct);
      scrubValEl.textContent = `${pct}%`;
    }

    controls.update();
    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
}

bootPropStudio();
