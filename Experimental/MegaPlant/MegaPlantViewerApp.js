import * as THREE from "three";
import { generateGiantMegaPlant } from "./MegaPlantWorld.js";
import { createMegaPlantSim } from "./MegaPlantSim.js";

/*==========================================================================================================================================
  GIANT MEGA-PLANT — INTERACTIVE 3D VIEWER & PHOTOREALISTIC LIGHTING ENGINE
  - Realistic bright industrial daylight skylight PMREM + toggleable Night Forge Shift mode
  - Direct 3D Raycast Hover Highlight + Click-to-Command on Robots, Yellow "40" Bridge Cranes, 45° Elevators & Drop-Forge Presses
  - Unreal Engine Free-Fly Controls (WASD / E / Q / Shift / Drag-Look / Mouse-Wheel Speed)
  - 8 Cinematic Camera Bookmarks matching both reference shots (Hero Frank Hong Bay, Elysium 45° Canyon, KUKA Welding Line, 45° Elevator, etc.)
==========================================================================================================================================*/

function createIndustrialSkylightPMREM(renderer, isNight) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(isNight ? 0x0b1018 : 0xc8d8e6);

  // Overhead continuous bright skylight diffuser strips (creates glossy specular bands on the titanium mega-hull & floor!)
  const stripMat = new THREE.MeshBasicMaterial({ color: isNight ? 0x3b6898 : 0xffffff });
  for (let i = -3; i <= 3; i++) {
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(10, 48), stripMat);
    strip.position.set(i * 14, 24, 0);
    strip.rotation.x = Math.PI * 0.5;
    envScene.add(strip);
  }

  // Far-wall glowing industrial daylight bay window reflection
  const farWindow = new THREE.Mesh(
    new THREE.PlaneGeometry(56, 26),
    new THREE.MeshBasicMaterial({ color: isNight ? 0x264466 : 0xeaf4ff })
  );
  farWindow.position.set(0, 8, -32);
  envScene.add(farWindow);

  // Warm orange-amber welding & forge bounce from lower deck
  const forgeBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(52, 48),
    new THREE.MeshBasicMaterial({ color: isNight ? 0x5c2b12 : 0x526070 })
  );
  forgeBounce.position.set(0, -18, 0);
  forgeBounce.rotation.x = -Math.PI * 0.5;
  envScene.add(forgeBounce);

  // Subtle side steel reflections
  const wallMat = new THREE.MeshBasicMaterial({ color: isNight ? 0x162230 : 0x7b8c9e });
  const leftW = new THREE.Mesh(new THREE.PlaneGeometry(54, 28), wallMat);
  leftW.position.set(-28, 4, 0);
  leftW.rotation.y = Math.PI * 0.5;
  envScene.add(leftW);

  const rightW = new THREE.Mesh(new THREE.PlaneGeometry(54, 28), wallMat);
  rightW.position.set(28, 4, 0);
  rightW.rotation.y = -Math.PI * 0.5;
  envScene.add(rightW);

  const rt = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  return rt.texture;
}

const BOOKMARKS = {
  hero: {
    label: "Hero Assembly Bay (Frank Hong)",
    pos: [-28, 13.0, -54],
    look: [-2, 15.5, -140],
  },
  elysium: {
    label: "Elysium 45° Bridge Canyon",
    pos: [44, 46, 86],
    look: [-6, 26, -15],
  },
  robots: {
    label: "KUKA IK Seam Welding Close-Up",
    pos: [-27, 11.5, -108],
    look: [-11.5, 15.0, -135],
  },
  elevator45: {
    label: "45° Inclined Yellow Cargo Lift",
    pos: [-24, 16, 10],
    look: [-62, 12, -28],
  },
  clamps: {
    label: "Bridge Crane '40A' Cargo Transfer",
    pos: [-42, 34, 46],
    look: [0, 22, 0],
  },
  forge: {
    label: "Automated Forge Press & Robot Cell",
    pos: [-22, 10.5, -122],
    look: [-43, 6.5, -152],
  },
  floor: {
    label: "Reflective Deck & AGV Highway",
    pos: [29.5, 4.2, 85],
    look: [29.5, 11.0, -130],
  },
  overview: {
    label: "Full 560m Mega-Plant Vista",
    pos: [0, 58, 240],
    look: [0, 18, -120],
  },
};

export function bootMegaPlantViewer() {
  const viewport = document.getElementById("viewport");
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.shadowMap.enabled = false;
  viewport.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xc5d5e4);
  scene.fog = new THREE.FogExp2(0xc5d5e4, 0.00175);

  const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.4, 1250);

  // ── Photorealistic Industrial Skylight & Bounce Lighting Rig ──
  const hemiLight = new THREE.HemisphereLight(0xebf4ff, 0x3b4858, 1.35);
  scene.add(hemiLight);

  const keySun = new THREE.DirectionalLight(0xf6fbff, 2.15);
  keySun.position.set(80, 145, 95);
  scene.add(keySun);

  const backRim = new THREE.DirectionalLight(0xd9ecff, 1.45);
  backRim.position.set(-70, 88, -260);
  scene.add(backRim);

  const warmDeckFill = new THREE.PointLight(0xffa652, 95, 220, 1.35);
  warmDeckFill.position.set(0, 14, -40);
  scene.add(warmDeckFill);

  const envDay = createIndustrialSkylightPMREM(renderer, false);
  const envNight = createIndustrialSkylightPMREM(renderer, true);
  scene.environment = envDay;

  // ── Build Giant Mega-Plant World & Interactive Simulation ──
  const plant = generateGiantMegaPlant();
  scene.add(plant.root);
  const sim = createMegaPlantSim(plant);

  // Collect all interactive meshes for fast 3D raycasting
  const interactiveMeshes = [];
  plant.root.traverse((obj) => {
    if (obj.isMesh && obj.userData.interactive) {
      interactiveMeshes.push(obj);
    }
  });

  // ── Lighting Mood Toggle: Bright Frank Hong Industrial Daylight vs Dramatic Night Forge Shift ──
  let lightingMode = "daylight";
  function setLightingMode(mode) {
    lightingMode = mode;
    const isNight = mode === "night";
    scene.environment = isNight ? envNight : envDay;
    const bgHex = isNight ? 0x0d1520 : 0xc5d5e4;
    scene.background.setHex(bgHex);
    scene.fog.color.setHex(bgHex);
    scene.fog.density = isNight ? 0.00215 : 0.00175;
    hemiLight.intensity = isNight ? 0.48 : 1.35;
    keySun.intensity = isNight ? 0.55 : 2.15;
    backRim.intensity = isNight ? 0.45 : 1.45;
    warmDeckFill.intensity = isNight ? 185 : 95;
    renderer.toneMappingExposure = isNight ? 1.12 : 1.18;

    plant.skylightPanels.forEach((p) => {
      if (p.material && p.material.emissive) {
        p.material.emissiveIntensity = isNight ? 0.55 : 2.2;
      }
    });
  }

  // ── Unreal Engine Free-Fly Camera Rig ──
  const camState = {
    yaw: 0,
    pitch: 0,
    speed: 44,
    dragging: false,
    dragMoved: false,
    downX: 0,
    downY: 0,
    lastX: 0,
    lastY: 0,
    keys: new Set(),
  };

  function jumpToBookmark(key) {
    const bm = BOOKMARKS[key] || BOOKMARKS.hero;
    camera.position.set(bm.pos[0], bm.pos[1], bm.pos[2]);
    const dir = new THREE.Vector3(bm.look[0] - bm.pos[0], bm.look[1] - bm.pos[1], bm.look[2] - bm.pos[2]).normalize();
    camState.yaw = Math.atan2(-dir.x, -dir.z);
    camState.pitch = Math.asin(Math.max(-0.98, Math.min(0.98, dir.y)));
    document.querySelectorAll("[data-bm]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.bm === key);
    });
  }
  jumpToBookmark("hero");

  // ── 3D Raycast Hover & Click-to-Command ──
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const hoverPill = document.getElementById("hover-pill");

  function pickInteractive(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(interactiveMeshes, false);
    if (hits.length > 0 && hits[0].object.userData.interactive) {
      return hits[0].object.userData.interactive;
    }
    return null;
  }

  const dom = renderer.domElement;
  dom.addEventListener("pointerdown", (e) => {
    camState.dragging = true;
    camState.dragMoved = false;
    camState.downX = e.clientX;
    camState.downY = e.clientY;
    camState.lastX = e.clientX;
    camState.lastY = e.clientY;
  });

  window.addEventListener("pointermove", (e) => {
    if (camState.dragging) {
      const dx = e.clientX - camState.lastX;
      const dy = e.clientY - camState.lastY;
      camState.lastX = e.clientX;
      camState.lastY = e.clientY;
      if (Math.hypot(e.clientX - camState.downX, e.clientY - camState.downY) > 5) {
        camState.dragMoved = true;
      }
      camState.yaw -= dx * 0.0036;
      camState.pitch = Math.max(-1.42, Math.min(1.42, camState.pitch - dy * 0.0036));
      return;
    }

    if (e.target === dom) {
      const meta = pickInteractive(e.clientX, e.clientY);
      if (meta) {
        dom.style.cursor = "pointer";
        hoverPill.style.display = "block";
        hoverPill.style.left = `${e.clientX + 16}px`;
        hoverPill.style.top = `${e.clientY + 14}px`;
        hoverPill.textContent = `CLICK: ${meta.label || meta.id}`;
      } else {
        dom.style.cursor = "grab";
        hoverPill.style.display = "none";
      }
    } else {
      hoverPill.style.display = "none";
    }
  });

  window.addEventListener("pointerup", (e) => {
    if (camState.dragging && !camState.dragMoved && e.target === dom) {
      const meta = pickInteractive(e.clientX, e.clientY);
      if (meta) {
        sim.handleObjectClick(meta);
        syncBridgeControlsUI();
      }
    }
    camState.dragging = false;
  });

  dom.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      camState.speed = Math.max(8, Math.min(140, camState.speed * (e.deltaY < 0 ? 1.16 : 0.86)));
    },
    { passive: false }
  );

  window.addEventListener("keydown", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    const k = e.key.toLowerCase();
    camState.keys.add(k);
    if (k === "1") jumpToBookmark("hero");
    else if (k === "2") jumpToBookmark("elysium");
    else if (k === "3") jumpToBookmark("robots");
    else if (k === "4") jumpToBookmark("elevator45");
    else if (k === "5") jumpToBookmark("clamps");
    else if (k === "6") jumpToBookmark("forge");
    else if (k === "7") jumpToBookmark("floor");
    else if (k === "8") jumpToBookmark("overview");
  });
  window.addEventListener("keyup", (e) => camState.keys.delete(e.key.toLowerCase()));

  // ── Bind Interactive HUD Buttons & Crane Sliders ──
  const bridgeToggleBtn = document.getElementById("btn-bridge-mode");
  const sliderZ = document.getElementById("slider-bridge-z");
  const sliderX = document.getElementById("slider-trolley-x");
  const sliderH = document.getElementById("slider-hoist-y");

  function syncBridgeControlsUI() {
    if (bridgeToggleBtn) {
      bridgeToggleBtn.textContent = sim.state.manualBridge ? "Crane: MANUAL" : "Crane: AUTO";
      bridgeToggleBtn.classList.toggle("active", sim.state.manualBridge);
    }
  }

  document.querySelectorAll("[data-bm]").forEach((btn) => {
    btn.addEventListener("click", () => jumpToBookmark(btn.dataset.bm));
  });

  document.querySelectorAll("[data-fleet]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sim.setRobotFleetMode(btn.dataset.fleet);
      document.querySelectorAll("[data-fleet]").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  document.getElementById("btn-elevators")?.addEventListener("click", () => sim.cycleAllElevators());
  document.getElementById("btn-slam")?.addEventListener("click", () => sim.triggerAllPressSlam());

  const lightBtn = document.getElementById("btn-lighting");
  lightBtn?.addEventListener("click", () => {
    setLightingMode(lightingMode === "daylight" ? "night" : "daylight");
    lightBtn.textContent = lightingMode === "daylight" ? "Light: Skylight Day" : "Light: Night Forge";
  });

  bridgeToggleBtn?.addEventListener("click", () => {
    sim.setManualBridge(!sim.state.manualBridge);
    syncBridgeControlsUI();
  });

  sliderZ?.addEventListener("input", () => {
    sim.setBridgeControls({ z: Number(sliderZ.value) });
    syncBridgeControlsUI();
  });
  sliderX?.addEventListener("input", () => {
    sim.setBridgeControls({ x: Number(sliderX.value) });
    syncBridgeControlsUI();
  });
  sliderH?.addEventListener("input", () => {
    sim.setBridgeControls({ depth: Number(sliderH.value) / 100 });
    syncBridgeControlsUI();
  });

  // ── HUD Collapse Toggle ──
  const hudPanel = document.getElementById("hud-panel");
  const hudToggle = document.getElementById("btn-hud-toggle");
  hudToggle?.addEventListener("click", () => {
    const collapsed = hudPanel.classList.toggle("collapsed");
    hudToggle.textContent = collapsed ? "Show Controls" : "Hide";
  });

  // ── Live Telemetry References ──
  const statusLine = document.getElementById("status-banner");
  const statRobots = document.getElementById("stat-robots");
  const statCranes = document.getElementById("stat-cranes");
  const statSpeed = document.getElementById("stat-speed");

  const forward = new THREE.Vector3();
  const right = new THREE.Vector3();
  const euler = new THREE.Euler(0, 0, 0, "YXZ");

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  let lastTime = performance.now();
  let elapsed = 0;

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    elapsed += dt;

    // Free-fly camera movement
    const mult = camState.keys.has("shift") ? 2.4 : 1.0;
    const stepDist = camState.speed * mult * dt;
    euler.set(camState.pitch, camState.yaw, 0, "YXZ");
    camera.quaternion.setFromEuler(euler);

    forward.set(0, 0, -1).applyQuaternion(camera.quaternion);
    right.set(1, 0, 0).applyQuaternion(camera.quaternion);

    if (camState.keys.has("w")) camera.position.addScaledVector(forward, stepDist);
    if (camState.keys.has("s")) camera.position.addScaledVector(forward, -stepDist);
    if (camState.keys.has("d")) camera.position.addScaledVector(right, stepDist);
    if (camState.keys.has("a")) camera.position.addScaledVector(right, -stepDist);
    if (camState.keys.has("e")) camera.position.y += stepDist;
    if (camState.keys.has("q")) camera.position.y -= stepDist;

    // Keep camera inside the Mega-Plant bounds smoothly
    camera.position.x = Math.max(-74, Math.min(74, camera.position.x));
    camera.position.y = Math.max(1.8, Math.min(68, camera.position.y));
    camera.position.z = Math.max(-272, Math.min(272, camera.position.z));

    const out = sim.update(dt, elapsed);

    // Subtle hydraulic press camera shake on heavy titanium slam
    const savedPos = camera.position.clone();
    if (out.cameraShake > 0.01) {
      camera.position.x += (Math.random() - 0.5) * out.cameraShake * 0.65;
      camera.position.y += (Math.random() - 0.5) * out.cameraShake * 0.65;
    }

    renderer.render(scene, camera);
    camera.position.copy(savedPos);

    if (statusLine) statusLine.textContent = out.lastInteraction;
    if (statRobots) statRobots.textContent = `${out.activeWelders}/${plant.stats.kukaRobots}`;
    if (statCranes) statCranes.textContent = out.bridgeMode;
    if (statSpeed) statSpeed.textContent = `${Math.round(camState.speed)} m/s`;
  }

  requestAnimationFrame(animate);
}

bootMegaPlantViewer();
