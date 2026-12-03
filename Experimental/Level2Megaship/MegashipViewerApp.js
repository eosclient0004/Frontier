import * as THREE from "three";
import { generateCollapsingMegaship } from "./ProceduralMegashipGenerator.js";
import { createMegashipPhysics } from "./MegashipPhysics.js";
import { createAtmosphereEnvironment } from "./AtmosphereEnvironment.js";
import { createMegashipChaosSim } from "./MegashipChaosSim.js";

/*==========================================================================================================================================
  LEVEL 2 — MASSIVE COLLAPSING SPACE STATION VIEWER APP
  - Unreal-Style Free-Fly Camera: WASD fly, E/Q up/down, Shift boost, Mouse-Drag look, Scroll fly speed
  - Dual Camera Reference Frame:
      • "ship" (Interior Exploration): flies freely anywhere inside the 1.44 km branching station while riding real ship roll/pitch so you
        NEVER clip through walls and watch the real Earth & rushing clouds violently tilt outside the panoramic windows!
      • "world" (Exterior Fall View): hovers freely in world space watching the entire 1.44 km multi-wing capital station fall, burn & turn!
  - Procedural PMREM Metallic Environment Map for realistic titanium bulkhead reflections
==========================================================================================================================================*/

const SECTOR_BOOKMARKS = {
  exterior: { pos: [340, 145, -390], yaw: 0.72, pitch: -0.24, frame: "world", label: "Exterior Fall" },
  hangar: { pos: [-16, 14, -595], yaw: Math.PI + 0.14, pitch: -0.1, frame: "ship", label: "Hangar Bay" },
  engine: { pos: [115, 11, -370], yaw: Math.PI, pitch: -0.02, frame: "ship", label: "Engine Core" },
  cargo: { pos: [-115, 6.5, -380], yaw: Math.PI, pitch: -0.04, frame: "ship", label: "Cargo Wing" },
  nexus: { pos: [0, 11, -120], yaw: Math.PI, pitch: -0.1, frame: "ship", label: "4-Way Nexus" },
  panoramic: { pos: [82, 7.2, -35], yaw: Math.PI - 0.18, pitch: -0.05, frame: "ship", label: "Panoramic Deck" },
  bridge: { pos: [-6, 8.2, 188], yaw: Math.PI + 0.08, pitch: -0.08, frame: "ship", label: "Detach Bridge" },
  lab: { pos: [72, 6.2, 425], yaw: Math.PI, pitch: -0.04, frame: "ship", label: "White Lab" },
  escape: { pos: [0, 11, 665], yaw: Math.PI, pitch: -0.08, frame: "ship", label: "Escape Launch" },
};

function createMetallicEnvTexture(renderer) {
  // Fast lightweight PMREM studio/sky environment map so metallic sci-fi hulls & glass reflect realistically!
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color("#10223b");

  const skyBand = new THREE.Mesh(
    new THREE.SphereGeometry(20, 16, 12),
    new THREE.MeshBasicMaterial({ color: "#3b82c4", side: THREE.BackSide })
  );
  envScene.add(skyBand);

  const warmPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 8),
    new THREE.MeshBasicMaterial({ color: "#ffab60", side: THREE.DoubleSide })
  );
  warmPanel.position.set(0, -10, 0);
  warmPanel.rotation.x = Math.PI * 0.5;
  envScene.add(warmPanel);

  const coolPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 16),
    new THREE.MeshBasicMaterial({ color: "#bce4ff", side: THREE.DoubleSide })
  );
  coolPanel.position.set(8, 10, -6);
  coolPanel.lookAt(0, 0, 0);
  envScene.add(coolPanel);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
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
    this.renderer.toneMappingExposure = 1.18;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // ── Scene & Camera ──
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color("#061022");
    this.scene.fog = new THREE.FogExp2("#284666", 0.00038);
    this.scene.environment = createMetallicEnvTexture(this.renderer);

    this.camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.4, 9500);
    this.camFrame = "ship"; // "ship" (rides inside moving station!) | "world" (hovers outside watching it tumble!)
    this.camPos = new THREE.Vector3(82, 7.2, -35);
    this.camYaw = Math.PI - 0.18;
    this.camPitch = -0.05;
    this.flySpeed = 68;

    // ── Global Realistic Daylight / Stratospheric Lighting ──
    this.hemiLight = new THREE.HemisphereLight("#9cc9f5", "#4a3328", 0.95);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight("#fff5e2", 3.1);
    this.sunLight.position.set(550, 320, -770);
    this.scene.add(this.sunLight);

    // Warm upward bounce from incandescent plasma bow-shockwave below the plunging hull
    this.shockBounce = new THREE.DirectionalLight("#ff7c30", 1.85);
    this.shockBounce.position.set(-120, -450, 120);
    this.scene.add(this.shockBounce);

    // ── Core Simulation Modules ──
    this.physics = createMegashipPhysics();
    this.atmosphere = createAtmosphereEnvironment(this.scene);
    this.megaship = generateCollapsingMegaship();
    this.scene.add(this.megaship.root);

    this.chaos = createMegashipChaosSim(this.megaship, this.physics);
    this.scene.add(this.chaos.exteriorDebrisRoot);

    // Start in Panoramic Deck so user IMMEDIATELY sees branching corridors, AI racers & rushing clouds outside the glass!
    this.setRegime("atmosphere");
    this.jumpToBookmark("panoramic");
    // Launch an initial visible debris collision on the Port Wing 1.2s in so user sees REAL impact torque immediately!
    setTimeout(() => this.chaos.launchImpactOnZone("port_cargo_wing"), 1200);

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
    let badge = "WebGL2 PBR · PMREM Active";
    try {
      if (typeof navigator !== "undefined" && navigator.gpu) {
        const adapter = await navigator.gpu.requestAdapter();
        if (adapter) badge = "WebGPU Ready · PBR + PMREM";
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
        this.flySpeed = Math.max(14, Math.min(280, this.flySpeed * (e.deltaY < 0 ? 1.15 : 0.87)));
      },
      { passive: false }
    );
  }

  setCameraFrame(frame) {
    if (frame === this.camFrame) return;
    // Convert current camera position cleanly between ship-local and world space so view doesn't jump!
    if (frame === "world") {
      this.megaship.root.localToWorld(this.camPos);
    } else {
      this.megaship.root.worldToLocal(this.camPos);
    }
    this.camFrame = frame;
  }

  jumpToBookmark(key) {
    const b = SECTOR_BOOKMARKS[key];
    if (!b) return;
    this.camFrame = b.frame;
    this.camPos.set(b.pos[0], b.pos[1], b.pos[2]);
    this.camYaw = b.yaw;
    this.camPitch = b.pitch;
  }

  setRegime(regime) {
    const isSpace = regime === "space";
    this.physics.setRegime(regime);
    this.shockBounce.intensity = isSpace ? 0.08 : 1.85;
    this.sunLight.intensity = isSpace ? 3.4 : 3.0;
    this.hemiLight.intensity = isSpace ? 0.55 : 0.98;
    this.scene.fog.color.setHex(isSpace ? 0x050a14 : 0x2a4e75);
    this.scene.fog.density = isSpace ? 0.00018 : 0.00036;
  }

  _updateUnrealCamera(dt, impactJolt) {
    const localQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(this.camPitch, this.camYaw, 0, "YXZ"));
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(localQuat);
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(localQuat);
    const up = new THREE.Vector3(0, 1, 0);

    const boost = this.keys.has("ShiftLeft") || this.keys.has("ShiftRight") ? 2.5 : 1.0;
    const move = this.flySpeed * boost * dt;

    if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) this.camPos.addScaledVector(forward, move);
    if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) this.camPos.addScaledVector(forward, -move);
    if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) this.camPos.addScaledVector(right, move);
    if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) this.camPos.addScaledVector(right, -move);
    if (this.keys.has("KeyE") || this.keys.has("Space")) this.camPos.addScaledVector(up, move);
    if (this.keys.has("KeyQ") || this.keys.has("ControlLeft")) this.camPos.addScaledVector(up, -move);

    const shake = impactJolt > 0.05 ? impactJolt * 0.75 : 0;
    const sx = shake ? (Math.random() - 0.5) * shake : 0;
    const sy = shake ? (Math.random() - 0.5) * shake : 0;

    if (this.camFrame === "ship") {
      // Transform camera seamlessly into the physically rolling & pitching station frame!
      const worldPos = this.camPos.clone().add(new THREE.Vector3(sx, sy, 0));
      this.megaship.root.localToWorld(worldPos);
      this.camera.position.copy(worldPos);
      this.camera.quaternion.copy(this.megaship.root.quaternion).multiply(localQuat);
    } else {
      this.camera.position.set(this.camPos.x + sx, this.camPos.y + sy, this.camPos.z);
      this.camera.quaternion.copy(localQuat);
    }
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

    // 1. Update REAL 6-DOF Falling & Impact-Torque Physics!
    const physOut = this.physics.update(dt, this.elapsed);
    this.megaship.root.quaternion.copy(physOut.quaternion);
    if (physOut.shudder) {
      this.megaship.root.rotateZ(physOut.shudder);
    }
    this.megaship.root.updateMatrixWorld(true);

    // 2. Update Real Altitude-Reactive Falling Atmosphere & Cloud Decks!
    this.atmosphere.update(dt, this.elapsed, this.physics.state);
    if (this.physics.state.regime === "atmosphere") {
      this.shockBounce.intensity = 0.5 + physOut.reentryHeat * 2.0;
    }

    // 3. Update Camera first so world pos is fresh for Airlock proximity sensors!
    this._updateUnrealCamera(dt, physOut.impactJolt);

    // 4. Update Branching AI Racers, Colliding Debris/Asteroids, 10 Airlocks & Tumbling Cargo!
    this.chaos.update(dt, this.elapsed, physOut, this.camera.position);

    this.renderer.render(this.scene, this.camera);

    if (this.hud.onTelemetry) {
      this.hud.onTelemetry({
        altitudeKm: (physOut.altitudeM / 1000).toFixed(1),
        fallSpeed: Math.round(physOut.fallSpeedMps),
        mach: physOut.machNumber.toFixed(1),
        rollDeg: physOut.rollDeg,
        pitchDeg: physOut.pitchDeg,
        rollRateDeg: physOut.rollRateDeg,
        lastCause: physOut.lastCause,
        openAirlocks: this.megaship.airlocks.filter((a) => a.openAmount > 0.35).length,
        totalAirlocks: this.megaship.airlocks.length,
        flySpeed: Math.round(this.flySpeed),
        camFrame: this.camFrame,
      });
    }
  };
}

// ── Auto-Mount in Browser ──
if (typeof window !== "undefined" && typeof document !== "undefined") {
  window.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("megaship-canvas");
    if (!canvas) return;

    const elGpu = document.getElementById("gpu-badge");
    const elCause = document.getElementById("torque-cause");
    const elAlt = document.getElementById("tele-alt");
    const elFall = document.getElementById("tele-fall");
    const elRoll = document.getElementById("tele-roll");
    const elAirlocks = document.getElementById("tele-airlocks");
    const elSpeed = document.getElementById("tele-speed");
    const btnFrame = document.getElementById("btn-frame");

    const app = new MegashipViewerApp(canvas, {
      onGpuBadge: (txt) => {
        if (elGpu) elGpu.textContent = txt;
      },
      onTelemetry: (t) => {
        if (elCause) elCause.textContent = t.lastCause;
        if (elAlt) elAlt.textContent = `${t.altitudeKm} km`;
        if (elFall) elFall.textContent = t.fallSpeed > 0 ? `-${t.fallSpeed} m/s (M${t.mach})` : "ORBITAL 0G";
        if (elRoll) elRoll.textContent = `${t.rollDeg}° (${t.rollRateDeg >= 0 ? "+" : ""}${t.rollRateDeg}°/s)`;
        if (elAirlocks) elAirlocks.textContent = `${t.openAirlocks} / ${t.totalAirlocks}`;
        if (elSpeed) elSpeed.textContent = `${t.flySpeed} m/s`;
        if (btnFrame) btnFrame.textContent = t.camFrame === "ship" ? "Cam Frame: Ship Deck" : "Cam Frame: World Space";
      },
    });
    window.__megashipApp = app;

    // Regime buttons
    document.querySelectorAll("[data-regime]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-regime]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        app.setRegime(btn.dataset.regime);
      });
    });

    // Camera Sector Bookmarks
    document.querySelectorAll("[data-cam]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-cam]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        app.jumpToBookmark(btn.dataset.cam);
      });
    });

    // Physical Impact & Torque Triggers
    document.getElementById("btn-hit-port")?.addEventListener("click", () => {
      app.chaos.launchImpactOnZone("port_cargo_wing");
    });
    document.getElementById("btn-hit-engine")?.addEventListener("click", () => {
      app.chaos.launchImpactOnZone("starboard_engine_bay");
    });
    document.getElementById("btn-blow-thruster")?.addEventListener("click", () => {
      app.physics.triggerThrusterBlowout(1);
    });
    document.getElementById("btn-wing-explode")?.addEventListener("click", () => {
      app.chaos.triggerWingExplosion();
    });

    const btnBreach = document.getElementById("btn-breach");
    let breachOn = false;
    btnBreach?.addEventListener("click", () => {
      breachOn = !breachOn;
      app.chaos.setHullBreach(breachOn);
      btnBreach.classList.toggle("danger-active", breachOn);
      btnBreach.textContent = breachOn ? "Seal Starboard Breach" : "Shatter Starboard Glass (Decompress)";
    });

    document.getElementById("btn-reset-drop")?.addEventListener("click", () => {
      app.physics.resetOrbitalDrop();
    });

    const btnRcs = document.getElementById("btn-rcs");
    let rcsOn = true;
    btnRcs?.addEventListener("click", () => {
      rcsOn = !rcsOn;
      app.physics.setRcsDamper(rcsOn);
      btnRcs.classList.toggle("active", rcsOn);
      btnRcs.textContent = rcsOn ? "RCS Damper: ON" : "RCS Damper: FREE TUMBLE";
    });

    btnFrame?.addEventListener("click", () => {
      app.setCameraFrame(app.camFrame === "ship" ? "world" : "ship");
    });
  });
}
