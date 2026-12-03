import * as THREE from "three";
import { generateAutomatedMegaFactory } from "./FactoryHallGenerator.js";
import { createFactoryChaosSim } from "./FactoryChaosSim.js";

/*==========================================================================================================================================
  LEVEL 8 — THE AUTOMATED MEGA-FACTORY VIEWER APP
  - Pitch-Black Moody Volumetric Industrial Lighting + Custom Dark-Metallic Molten PMREM Reflection Map
  - Unreal-Style Free-Fly Camera (WASD + E/Q + Shift Boost + Mouse-Drag Look + Scroll Fly Speed)
  - 8 Close-Up & Wide Camera Bookmarks + Instant Conveyor Split & Catastrophic Industrial Accident Triggers!
==========================================================================================================================================*/

const CAMERA_BOOKMARKS = {
  conveyor: { pos: [-16, 13.5, -155], yaw: Math.PI + 0.2, pitch: -0.14, label: "Conveyor Split" },
  t9crane: { pos: [-20, 26.5, -182], yaw: Math.PI + 0.56, pitch: -0.06, label: "T9 Heavy Crane" },
  robots: { pos: [-14, 18.5, -295], yaw: Math.PI + 0.55, pitch: -0.05, label: "Welding Robots" },
  hoist: { pos: [3, 21.0, -142], yaw: Math.PI - 0.55, pitch: -0.06, label: "Triple-Pod Hoist" },
  press: { pos: [-18, 8.8, 74], yaw: Math.PI + 0.36, pitch: -0.02, label: "Stamping Press" },
  forge: { pos: [14, 11.5, -135], yaw: Math.PI - 0.62, pitch: -0.08, label: "Molten Forge" },
  gantry: { pos: [12.5, 14.5, -125], yaw: Math.PI, pitch: -0.05, label: "Gantry Rail View" },
  wide: { pos: [0, 32, -555], yaw: Math.PI, pitch: -0.16, label: "Wide Gigafactory" },
};

function createDarkIndustrialPMREM(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color("#06080d");

  // Warm molten volcanic glow from foundry floor below
  const moltenGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(36, 36),
    new THREE.MeshBasicMaterial({ color: "#ff7218", side: THREE.DoubleSide })
  );
  moltenGlow.position.set(0, -14, 0);
  moltenGlow.rotation.x = Math.PI * 0.5;
  envScene.add(moltenGlow);

  // Crisp overhead industrial sodium & welding-arc reflection strips for chrome hydraulic rams!
  const sodiumStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 3),
    new THREE.MeshBasicMaterial({ color: "#ffcf82", side: THREE.DoubleSide })
  );
  sodiumStrip.position.set(0, 14, 0);
  sodiumStrip.rotation.x = Math.PI * 0.5;
  envScene.add(sodiumStrip);

  const arcStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 12),
    new THREE.MeshBasicMaterial({ color: "#68d8ff", side: THREE.DoubleSide })
  );
  arcStrip.position.set(14, 4, 0);
  arcStrip.rotation.y = Math.PI * 0.5;
  envScene.add(arcStrip);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}

export class FactoryViewerApp {
  constructor(canvas, hudHooks = {}) {
    this.canvas = canvas;
    this.hud = hudHooks;
    this.clock = new THREE.Clock();
    this.elapsed = 0;

    // ── Renderer ──
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.28;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // ── Pitch-Black Smoky Industrial Scene ──
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color("#05070a");
    this.scene.fog = new THREE.FogExp2("#07090e", 0.0036);
    this.scene.environment = createDarkIndustrialPMREM(this.renderer);

    this.camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.3, 1800);
    this.camPos = new THREE.Vector3(-16, 13.5, -155);
    this.camYaw = Math.PI + 0.2;
    this.camPitch = -0.14;
    this.flySpeed = 52;

    // Low dramatic ambient base so molten orange forges, cyan welding arcs & volumetric cones pop!
    const hemi = new THREE.HemisphereLight("#384a66", "#2b160a", 0.55);
    this.scene.add(hemi);

    // ── Build 1.2 km Automated Mega-Factory & Chaos Simulation! ──
    this.factory = generateAutomatedMegaFactory();
    this.scene.add(this.factory.root);

    this.sim = createFactoryChaosSim(this.factory);

    this.jumpToBookmark("conveyor");

    // ── Unreal-Style Free-Fly Controls ──
    this.keys = new Set();
    this.isDragging = false;
    this.lastMouse = { x: 0, y: 0 };
    this._bindControls();
    this._detectWebGPU();

    window.addEventListener("resize", this._onResize);
    this._raf = requestAnimationFrame(this._loop);
  }

  async _detectWebGPU() {
    let badge = "WebGL2 PBR · Dark-Metal PMREM";
    try {
      if (typeof navigator !== "undefined" && navigator.gpu) {
        const adapter = await navigator.gpu.requestAdapter();
        if (adapter) badge = "WebGPU Ready · Industrial PBR";
      }
    } catch {
      // safe fallback
    }
    if (this.hud.onGpuBadge) this.hud.onGpuBadge(badge);
  }

  _bindControls() {
    window.addEventListener("keydown", (e) => {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT")) return;
      this.keys.add(e.code);
      if (e.code === "KeyR") this.camPitch = 0;
    });
    window.addEventListener("keyup", (e) => this.keys.delete(e.code));

    this.canvas.addEventListener("mousedown", (e) => {
      this.isDragging = true;
      this.lastMouse = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener("mouseup", () => (this.isDragging = false));
    window.addEventListener("mousemove", (e) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.lastMouse.x;
      const dy = e.clientY - this.lastMouse.y;
      this.lastMouse = { x: e.clientX, y: e.clientY };
      this.camYaw -= dx * 0.0034;
      this.camPitch = Math.max(-1.42, Math.min(1.42, this.camPitch - dy * 0.0034));
    });
    this.canvas.addEventListener("contextmenu", (e) => e.preventDefault());
    this.canvas.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        this.flySpeed = Math.max(10, Math.min(220, this.flySpeed * (e.deltaY < 0 ? 1.15 : 0.87)));
      },
      { passive: false }
    );
  }

  jumpToBookmark(key) {
    const b = CAMERA_BOOKMARKS[key];
    if (!b) return;
    this.camPos.set(b.pos[0], b.pos[1], b.pos[2]);
    this.camYaw = b.yaw;
    this.camPitch = b.pitch;
  }

  _updateUnrealCamera(dt, shake) {
    const quat = new THREE.Quaternion().setFromEuler(new THREE.Euler(this.camPitch, this.camYaw, 0, "YXZ"));
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(quat);
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(quat);
    const up = new THREE.Vector3(0, 1, 0);

    const boost = this.keys.has("ShiftLeft") || this.keys.has("ShiftRight") ? 2.4 : 1.0;
    const move = this.flySpeed * boost * dt;

    if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) this.camPos.addScaledVector(forward, move);
    if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) this.camPos.addScaledVector(forward, -move);
    if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) this.camPos.addScaledVector(right, move);
    if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) this.camPos.addScaledVector(right, -move);
    if (this.keys.has("KeyE") || this.keys.has("Space")) this.camPos.addScaledVector(up, move);
    if (this.keys.has("KeyQ") || this.keys.has("ControlLeft")) this.camPos.addScaledVector(up, -move);

    const sx = shake > 0.02 ? (Math.random() - 0.5) * shake * 0.8 : 0;
    const sy = shake > 0.02 ? (Math.random() - 0.5) * shake * 0.8 : 0;
    this.camera.position.set(this.camPos.x + sx, this.camPos.y + sy, this.camPos.z);
    this.camera.quaternion.copy(quat);
  }

  _onResize = () => {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  };

  _loop = () => {
    this._raf = requestAnimationFrame(this._loop);
    const dt = Math.min(0.05, this.clock.getDelta());
    this.elapsed += dt;

    const tele = this.sim.update(dt, this.elapsed);
    this._updateUnrealCamera(dt, tele.cameraShake);
    this.renderer.render(this.scene, this.camera);

    if (this.hud.onTelemetry) {
      this.hud.onTelemetry({
        ...tele,
        flySpeed: Math.round(this.flySpeed),
      });
    }
  };
}

// ── Auto-Mount in Browser ──
if (typeof window !== "undefined" && typeof document !== "undefined") {
  window.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("factory-canvas");
    if (!canvas) return;

    const elGpu = document.getElementById("gpu-badge");
    const elAlert = document.getElementById("factory-alert");
    const elBelt = document.getElementById("tele-belt");
    const elRail = document.getElementById("tele-rail");
    const elAccidents = document.getElementById("tele-accidents");
    const elSpeed = document.getElementById("tele-speed");

    const app = new FactoryViewerApp(canvas, {
      onGpuBadge: (txt) => {
        if (elGpu) elGpu.textContent = txt;
      },
      onTelemetry: (t) => {
        if (elAlert) elAlert.textContent = t.activeAlert;
        if (elBelt) {
          elBelt.textContent = t.conveyorReversed
            ? `REVERSED (${t.centerBeltMph} MPH)`
            : `FORWARD (+${t.centerBeltMph} MPH)`;
          elBelt.style.color = t.conveyorReversed ? "#ff4438" : "#34d399";
        }
        if (elRail) elRail.textContent = `${t.carsOnRail} ON RAILS`;
        if (elAccidents) elAccidents.textContent = String(t.accidentsTriggered);
        if (elSpeed) elSpeed.textContent = `${t.flySpeed} m/s`;
      },
    });
    window.__factoryApp = app;

    document.querySelectorAll("[data-cam]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-cam]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        app.jumpToBookmark(btn.dataset.cam);
      });
    });

    document.getElementById("btn-split")?.addEventListener("click", () => app.sim.triggerConveyorSplit(1));
    document.getElementById("btn-drop")?.addEventListener("click", () => app.sim.triggerCraneCargoDrop());
    document.getElementById("btn-press")?.addEventListener("click", () => app.sim.triggerPressExplosion());
    document.getElementById("btn-spill")?.addEventListener("click", () => app.sim.triggerMoltenSpill());
    document.getElementById("btn-robots")?.addEventListener("click", () => app.sim.triggerRunawayRobots());
  });
}
