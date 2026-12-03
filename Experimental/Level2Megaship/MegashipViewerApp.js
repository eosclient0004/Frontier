import * as THREE from "three";
import { createEarthTexture } from "./ProceduralSciFiTextures.js";
import { generateCollapsingMegaship } from "./ProceduralMegashipGenerator.js";
import { createMegashipChaosSim } from "./MegashipChaosSim.js";

/*==========================================================================================================================================
  LEVEL 2 — COLLAPSING SCI-FI MEGASHIP VIEWER APP
  - Unreal-Style Free-Fly Camera: WASD move, E/Q up/down, Shift boost, Mouse-Drag look, Wheel fly speed
  - Dual Exterior Worlds:
      1. Earth Atmospheric Re-Entry: fiery orange/amber plasma streaks rushing past every window + glowing Earth horizon + intense explosions
      2. Deep Space: 2,800 stars + giant backlit procedural Earth with atmospheric halo + orbital asteroids + vacuum hull-breach decompression!
  - WebGPU Adapter Detection + High-FPS ACES Filmic PBR Renderer
==========================================================================================================================================*/

const CAMERA_BOOKMARKS = {
  panoramic: { pos: [-3.5, 6.2, -104], yaw: 0.08, pitch: -0.06, label: "Panoramic Deck" },
  industrial: { pos: [0.0, 5.8, -182], yaw: 0.0, pitch: -0.04, label: "Orange Tunnel" },
  hangar: { pos: [-14.0, 12.5, -274], yaw: 0.25, pitch: -0.18, label: "Hangar Hub" },
  airlock: { pos: [0.0, 5.2, -128], yaw: 0.0, pitch: -0.03, label: "Airlock Portal" },
  detach: { pos: [-5.5, 7.5, -18], yaw: 0.14, pitch: -0.1, label: "Detach & Swing" },
  lab: { pos: [0.0, 5.5, 108], yaw: 0.0, pitch: -0.04, label: "White Lab" },
  exterior: { pos: [148, 62, -165], yaw: -0.82, pitch: -0.22, label: "Exterior Hull" },
};

function createStarfield() {
  const count = 2800;
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 1400 + Math.random() * 1400;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pos[i * 3 + 1] = r * Math.cos(phi);
    pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const tint = Math.random();
    col[i * 3] = tint < 0.2 ? 0.72 : 1.0;
    col[i * 3 + 1] = tint < 0.2 ? 0.86 : tint < 0.4 ? 0.92 : 1.0;
    col[i * 3 + 2] = tint < 0.4 ? 1.0 : 0.84;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const mat = new THREE.PointsMaterial({
    size: 5.5,
    vertexColors: true,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.95,
  });
  return new THREE.Points(geo, mat);
}

function createReentryPlasmaStreaks() {
  // 280 fiery high-velocity re-entry plasma ribbons hurtling past the megaship windows!
  const group = new THREE.Group();
  const geo = new THREE.BoxGeometry(0.65, 0.65, 36);
  const matHot = new THREE.MeshBasicMaterial({
    color: "#ff8528",
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const matCore = new THREE.MeshBasicMaterial({
    color: "#ffe19c",
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const streaks = [];
  for (let i = 0; i < 240; i++) {
    const m = new THREE.Mesh(geo, i % 3 === 0 ? matCore : matHot);
    const side = i % 2 === 0 ? 1 : -1;
    const dist = 26 + Math.random() * 115;
    const ang = (Math.random() - 0.5) * Math.PI * 1.1;
    m.position.set(
      side * (24 + Math.abs(Math.cos(ang)) * dist),
      Math.sin(ang) * dist * 0.7,
      (Math.random() - 0.5) * 760
    );
    m.scale.set(0.5 + Math.random() * 1.4, 0.5 + Math.random() * 1.4, 0.7 + Math.random() * 2.2);
    group.add(m);
    streaks.push({ mesh: m, speed: 240 + Math.random() * 220 });
  }
  return { group, streaks };
}

function createAtmosphereBackdrop() {
  const geo = new THREE.SphereGeometry(2600, 32, 20);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTopColor: { value: new THREE.Color("#1f0c16") },
      uMidColor: { value: new THREE.Color("#9e2b14") },
      uBottomColor: { value: new THREE.Color("#ff8b2b") },
    },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uBottomColor;
      varying vec3 vWorldPos;
      void main() {
        float h = normalize(vWorldPos).y;
        vec3 col = mix(uMidColor, uTopColor, smoothstep(0.0, 0.65, h));
        col = mix(col, uBottomColor, smoothstep(0.15, -0.55, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  return new THREE.Mesh(geo, mat);
}

export class MegashipViewerApp {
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
    this.renderer.toneMappingExposure = 1.24;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // ── Scene & Camera ──
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color("#04070e");
    this.scene.fog = new THREE.FogExp2("#281410", 0.0022);

    this.camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.3, 6000);
    this.camPos = new THREE.Vector3(-3.5, 6.2, -104);
    this.camYaw = 0.08;
    this.camPitch = -0.06;
    this.flySpeed = 48; // meters/sec (mouse wheel adjusts!)

    // ── Exterior Worlds (Space vs Atmospheric Re-Entry!) ──
    this.stars = createStarfield();
    this.scene.add(this.stars);

    this.atmoBackdrop = createAtmosphereBackdrop();
    this.scene.add(this.atmoBackdrop);

    // Giant Earth visible outside the panoramic windows!
    const earthTex = createEarthTexture();
    this.earthGroup = new THREE.Group();
    const earthMesh = new THREE.Mesh(
      new THREE.SphereGeometry(520, 48, 36),
      new THREE.MeshStandardMaterial({ map: earthTex, roughness: 0.72, metalness: 0.08 })
    );
    this.earthGroup.add(earthMesh);
    // Atmospheric blue rim halo around Earth
    const haloMesh = new THREE.Mesh(
      new THREE.SphereGeometry(536, 40, 28),
      new THREE.MeshBasicMaterial({
        color: "#4da8ff",
        transparent: true,
        opacity: 0.18,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
      })
    );
    this.earthGroup.add(haloMesh);
    this.earthGroup.position.set(780, -320, 120);
    this.scene.add(this.earthGroup);

    // Re-Entry Fiery Plasma Streaks rushing past windows in Atmosphere mode!
    this.reentry = createReentryPlasmaStreaks();
    this.scene.add(this.reentry.group);

    // ── Lighting ──
    this.hemiLight = new THREE.HemisphereLight("#c4dcff", "#382418", 0.75);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight("#fff1d6", 2.6);
    this.sunLight.position.set(220, 140, -180);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.scene.add(this.sunLight);

    // Glowing fiery exterior fill light for Atmospheric Re-Entry
    this.reentryFill = new THREE.DirectionalLight("#ff6e24", 2.4);
    this.reentryFill.position.set(-180, -60, 160);
    this.scene.add(this.reentryFill);

    // ── Build Procedural 576m Sci-Fi Megaship + Chaos Simulation! ──
    this.megaship = generateCollapsingMegaship();
    this.scene.add(this.megaship.root);

    this.chaos = createMegashipChaosSim(this.megaship);
    this.scene.add(this.chaos.exteriorRoot);

    // Start in Atmospheric Re-Entry mode (user can toggle Space Mode with 1 click!)
    this.setRegime("atmosphere");
    this.jumpToBookmark("panoramic");

    // ── Unreal-Style Free-Fly Controls (WASD + E/Q + Shift + Mouse Drag Look + Wheel Speed) ──
    this.keys = new Set();
    this.isDragging = false;
    this.lastMouse = { x: 0, y: 0 };
    this._bindControls();

    // Detect WebGPU support for badge
    this._detectWebGPU();

    window.addEventListener("resize", this._onResize);
    this._raf = requestAnimationFrame(this._loop);
  }

  async _detectWebGPU() {
    let badge = "WebGL2 Engine (WebGPU Ready)";
    try {
      if (typeof navigator !== "undefined" && navigator.gpu) {
        const adapter = await navigator.gpu.requestAdapter();
        if (adapter) badge = "WebGPU Hardware Detected · High-FPS PBR";
      }
    } catch {
      // Fallback safely
    }
    if (this.hud.onGpuBadge) this.hud.onGpuBadge(badge);
  }

  _bindControls() {
    window.addEventListener("keydown", (e) => {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT")) return;
      this.keys.add(e.code);
      if (e.code === "KeyR") {
        this.camPitch = 0;
      }
    });
    window.addEventListener("keyup", (e) => {
      this.keys.delete(e.code);
    });

    this.canvas.addEventListener("mousedown", (e) => {
      this.isDragging = true;
      this.lastMouse = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener("mouseup", () => {
      this.isDragging = false;
    });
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
        this.flySpeed = Math.max(10, Math.min(190, this.flySpeed * (e.deltaY < 0 ? 1.15 : 0.87)));
      },
      { passive: false }
    );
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

    // Subtle tactile camera shake when interior explosions or asteroid strikes hit nearby
    const sx = shake > 0.01 ? (Math.random() - 0.5) * shake * 0.85 : 0;
    const sy = shake > 0.01 ? (Math.random() - 0.5) * shake * 0.85 : 0;
    this.camera.position.set(this.camPos.x + sx, this.camPos.y + sy, this.camPos.z);
    this.camera.quaternion.copy(quat);
  }

  jumpToBookmark(key) {
    const b = CAMERA_BOOKMARKS[key];
    if (!b) return;
    this.camPos.set(b.pos[0], b.pos[1], b.pos[2]);
    // Note: in Three.js -Z is forward, so yaw = Math.PI looks down +Z corridor!
    this.camYaw = key === "exterior" ? b.yaw : Math.PI + b.yaw;
    this.camPitch = b.pitch;
  }

  setRegime(regime) {
    const isSpace = regime === "space";
    this.chaos.setRegime(regime);

    this.stars.visible = isSpace;
    this.atmoBackdrop.visible = !isSpace;
    this.reentry.group.visible = !isSpace;
    this.reentryFill.intensity = isSpace ? 0.15 : 2.6;
    this.sunLight.color.setHex(isSpace ? 0xffffff : 0xffcfa0);
    this.sunLight.intensity = isSpace ? 3.0 : 2.2;
    this.hemiLight.color.setHex(isSpace ? 0x9ec5ff : 0xffb380);
    this.hemiLight.groundColor.setHex(isSpace ? 0x182230 : 0x552212);
    this.scene.fog.color.setHex(isSpace ? 0x050912 : 0x33160f);
    this.scene.fog.density = isSpace ? 0.00055 : 0.0021;

    // Position Earth dramatically right outside the panoramic glass windows!
    if (isSpace) {
      this.earthGroup.position.set(740, -140, 80);
    } else {
      this.earthGroup.position.set(620, -640, 120);
    }
  }

  setRollMode(mode) {
    this.chaos.setRollMode(mode);
  }

  setHullBreach(on) {
    this.chaos.setHullBreach(on);
  }

  triggerExplosion() {
    this.chaos.triggerExplosion();
  }

  triggerAsteroidStrike() {
    if (this.chaos.getState().regime !== "space") {
      this.setRegime("space");
    }
    this.chaos.triggerAsteroidStrike();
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

    // Slowly rotate giant Earth outside the panoramic glass windows
    this.earthGroup.rotation.y += dt * 0.018;

    // Animate fiery plasma re-entry streaks roaring past the windows in Atmosphere mode!
    if (this.reentry.group.visible) {
      for (const s of this.reentry.streaks) {
        s.mesh.position.z -= s.speed * dt;
        if (s.mesh.position.z < -380) s.mesh.position.z = 380;
      }
    }

    const telemetry = this.chaos.update(dt, this.elapsed, this.camPos);
    this._updateUnrealCamera(dt, telemetry.cameraShake);

    this.renderer.render(this.scene, this.camera);

    if (this.hud.onTelemetry) {
      this.hud.onTelemetry({
        ...telemetry,
        flySpeed: Math.round(this.flySpeed),
        openAirlocks: this.megaship.airlocks.filter((a) => a.openAmount > 0.35).length,
      });
    }
  };
}

// ── Auto-Mount when Loaded in Browser ──
if (typeof window !== "undefined" && typeof document !== "undefined") {
  window.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("megaship-canvas");
    if (!canvas) return;

    const elGpu = document.getElementById("gpu-badge");
    const elAlert = document.getElementById("status-alert");
    const elRoll = document.getElementById("tele-roll");
    const elAirlocks = document.getElementById("tele-airlocks");
    const elSpeed = document.getElementById("tele-speed");
    const elBay6 = document.getElementById("tele-bay6");

    const app = new MegashipViewerApp(canvas, {
      onGpuBadge: (txt) => {
        if (elGpu) elGpu.textContent = txt;
      },
      onTelemetry: (t) => {
        if (elAlert) elAlert.textContent = t.statusAlert;
        if (elRoll) elRoll.textContent = `${t.rollDeg}°`;
        if (elAirlocks) elAirlocks.textContent = `${t.openAirlocks} / 5`;
        if (elSpeed) elSpeed.textContent = `${t.flySpeed} m/s`;
        if (elBay6) {
          elBay6.textContent = t.bay6Detached ? "DETACHED!" : "LOCKED";
          elBay6.style.color = t.bay6Detached ? "#ff7733" : "#34d399";
        }
      },
    });
    window.__megashipApp = app;

    // Bind UI Buttons
    document.querySelectorAll("[data-regime]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-regime]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        app.setRegime(btn.dataset.regime);
      });
    });

    document.querySelectorAll("[data-roll]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-roll]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        app.setRollMode(btn.dataset.roll);
      });
    });

    document.querySelectorAll("[data-cam]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-cam]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        app.jumpToBookmark(btn.dataset.cam);
      });
    });

    const btnBreach = document.getElementById("btn-breach");
    let breachOn = false;
    btnBreach?.addEventListener("click", () => {
      breachOn = !breachOn;
      app.setHullBreach(breachOn);
      btnBreach.classList.toggle("danger-active", breachOn);
      btnBreach.textContent = breachOn ? "Seal Bay 4 Hull Breach" : "Shatter Bay 4 Glass (Decompress!)";
    });

    document.getElementById("btn-explode")?.addEventListener("click", () => app.triggerExplosion());
    document.getElementById("btn-asteroid")?.addEventListener("click", () => {
      document.querySelectorAll("[data-regime]").forEach((b) => {
        b.classList.toggle("active", b.dataset.regime === "space");
      });
      app.triggerAsteroidStrike();
    });
  });
}
