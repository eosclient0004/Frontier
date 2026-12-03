//============================================================================================================================================
//                                                      PARTICLEWORKSPACEBRIDGE.JSX
//============================================================================================================================================
// 🧩 Headless UI-only bridge that embeds the real Experimental/FluidEditor Particle Studio UI (Outliner, Inspector, and Timeline)
//    directly inside ToolDeck when the Particles workspace is active, plus a custom-designed Particle Workspace Header.
//    No WebGL2 / 3D viewport is created; playback clock, presets, selection, folders, effectors, forces, and timeline scrubbing all run live.

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Sparkles, ChevronDown, Play, Pause, SkipBack, StepForward, RotateCcw, Plus, Check,
  Move3d, PanelBottom, Layers,
} from "lucide-react";
import { FluidStudioApp } from "../../../FluidEditor/Engine/FluidStudioApp.js";
import { mountStudioUI } from "../../../FluidEditor/UI/StudioPanels.js";
import { ScenePresets } from "../../../FluidEditor/Engine/PresetScenes.js";
import { ParticleTemplates } from "../../../FluidEditor/Engine/ParticleCatalog.js";
import "./ParticleEmbed.css";
import "./ParticleWorkspaceHeader.css";

//------------------------------------------------------------------------------------------------------------------------
//                                            HEADLESS UI-ONLY FLUIDSTUDIOAPP CONTROLLER
//------------------------------------------------------------------------------------------------------------------------

export function createHeadlessParticleController(onSnapshot)
{
  let ui = null;
  let mounted = false;
  let rafId = 0;
  let lastTs = 0;

  const app = new FluidStudioApp({
    canvas: null,
    onMetrics: (metrics) => ui && ui.updateMetrics(metrics),
    onStateChange: (snapshot) =>
    {
      if (ui)
      {
        try { ui.renderAll(snapshot); } catch (err) { console.error("[ParticleWorkspace renderAll]", err); }
      }
      if (mounted && onSnapshot) onSnapshot(snapshot);
    },
    onError: (err) => console.warn("[ParticleWorkspace UI]", err),
  });

  // Complete headless solver / particles / gizmo stubs so every Outliner, Inspector, and Timeline control works without WebGL2.
  const solver = {
    time: 0,
    frame: 0,
    domainHalfExtent: [2, 3, 2],
    domainCentre: [0, 3, 0],
    gridCentre: [0, 0, 0],
    tracersNeedReset: false,
    debrisNeedReset: false,
    layout: { resolution: [64, 96, 64], cells: 64 * 96 * 64, tiles: 1, mode: "Fixed" },
    statistics: { stepMilliseconds: 0.4, passes: 4 },
    configure(resolution = [64, 96, 64], cellSize = 0.0625, centre = [0, 0, 0])
    {
      const r = Array.isArray(resolution) ? resolution : [64, 96, 64];
      this.layout = { resolution: [...r], cells: r[0] * r[1] * r[2], tiles: 1, mode: "Fixed" };
      this.domainHalfExtent = [r[0] * cellSize * 0.5, r[1] * cellSize * 0.5, r[2] * cellSize * 0.5];
      this.domainCentre = [centre[0] || 0, (centre[1] || 0) + this.domainHalfExtent[1], centre[2] || 0];
    },
    configureInfinite(tileRes = 32, cellSize = 0.08, pool = 16)
    {
      this.layout = { resolution: [tileRes, tileRes, tileRes], cells: tileRes * tileRes * tileRes * pool, tiles: pool, mode: "Infinite" };
    },
    relocate(shift = [0, 0, 0], centre = [0, 0, 0])
    {
      this.gridCentre = [...centre];
      this.domainCentre = [centre[0] + (shift[0] || 0), centre[1] + this.domainHalfExtent[1], centre[2] + (shift[2] || 0)];
    },
    step(_scene, dt)
    {
      this.time += dt;
      this.frame += 1;
    },
    updateTracers() { this.tracersNeedReset = false; },
    updateDebris() { this.debrisNeedReset = false; },
    reset() { this.time = 0; this.frame = 0; },
  };

  const particles = {
    onReady: null,
    isFallback: false,
    adapterName: "UI Preview (Decoupled Viewport)",
    ball: { active: false, pos: [0, 1.5, 0], vel: [0, 0, 0], radius: 0.45, mass: 2.0, restitution: 0.55, drag: 0.12, autoThrow: false },
    statistics: { systems: 0, particles: 0 },
    _statsById: new Map(),
    update(scene)
    {
      const list = (scene && scene.Particles) || [];
      let total = 0;
      for (const node of list)
      {
        const cap = Math.max(256, Math.round((node.Params && node.Params.maxParticles) || 3200));
        const alive = node.Enabled === false ? 0 : Math.round(cap * 0.47);
        this._statsById.set(node.Id, { alive, cap, A: Math.round(alive * 0.55), B: Math.round(alive * 0.3), C: Math.round(alive * 0.15), energy: 0.62 });
        total += alive;
      }
      this.statistics = { systems: list.length, particles: total };
    },
    statsFor(id) { return this._statsById.get(id) || { alive: 0, cap: 3200, A: 0, B: 0, C: 0, energy: 0 }; },
    render() {},
    reset() {},
    resetAll() {},
    prune() {},
    applyWindLink() {},
    computeFloorY() { return 0; },
    burstNode(node)
    {
      if (!node) return false;
      const prev = this.statsFor(node.Id);
      this._statsById.set(node.Id, { ...prev, alive: Math.min(prev.cap, prev.alive + 480) });
      return true;
    },
    throwBallAt() { this.ball = { ...this.ball, active: true }; return this.ball; },
    dropBallAt() { this.ball = { ...this.ball, active: true }; return this.ball; },
    clearBall() { this.ball = { ...this.ball, active: false }; },
    strikeLightning() {},
    triggerCrack() {},
    invalidateFireworkCache() {},
  };

  const gizmo = {
    enabled: true,
    focusedKey: null,
    focusTarget(key) { this.focusedKey = key; },
    clearSubTarget() { this.focusedKey = null; },
    cursorHint() { return null; },
    onPointerDown() { return false; },
    onPointerMove() { return false; },
    onPointerUp() { return false; },
    render() {},
  };

  app.context = { gl: null };
  app.solver = solver;
  app.renderer = { render() { return null; }, createBakeTarget() { return null; }, destroyBakeTarget() {} };
  app.particles = particles;
  app.gizmo = gizmo;
  app.checkpoints = null;
  app.supported = true;
  app.playing = false;

  // Load the default Particle Studio Showcase preset ("preset-particle-default")
  const initialPreset = ScenePresets.find((p) => p.Id === "preset-particle-default") || ScenePresets[0];
  app.loadPreset(initialPreset.Id, false);

  // Auto-select the first Particle Cloud so the Inspector opens directly on Particle Controls
  if (app.scene && Array.isArray(app.scene.Particles) && app.scene.Particles.length > 0)
  {
    app.select(app.scene.Particles[0].Id);
  }

  // Detached offscreen sinks for FluidEditor regions not shown in ToolDeck (legacy toolbar / statusbar / notch)
  const sink = () => document.createElement("div");

  function mount({ outliner, inspector, timeline })
  {
    const refs = {
      outliner,
      inspector,
      timeline,
      toolbar: sink(),
      transport: sink(),
      legend: sink(),
      notch: sink(),
      notchMenu: sink(),
      drawer: sink(),
      drawerTab: sink(),
      statusFps: sink(),
      statusStep: sink(),
      statusGrid: sink(),
      statusForces: sink(),
      statusText: sink(),
    };
    ui = mountStudioUI({ app, refs });
    mounted = true;
    app.particles.update(app.scene, 0);
    try { ui.renderAll(app.snapshot()); } catch (err) { console.error("[ParticleWorkspace initial render]", err); }
    if (onSnapshot) onSnapshot(app.snapshot());

    // Lightweight UI clock loop so Play / Pause / Scrub / Loop animate the embedded Timeline playhead smoothly
    const tick = (ts) =>
    {
      rafId = requestAnimationFrame(tick);
      if (!app.scene) return;
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 1 / 60;
      lastTs = ts;
      if (app.seekTarget !== null)
      {
        const target = Math.max(0, app.seekTarget);
        app.solver.time = target;
        app.seekTarget = null;
        if (app.hasStackTracks()) app.applyKeys(app.solver.time);
        app.particles.update(app.scene, 0);
        app.notify();
        return;
      }
      if (app.playing || app.stepRequested)
      {
        const stepDt = app.fixedDeltaTime * ((app.scene.Domain && app.scene.Domain.TimeScale) || 1);
        const tl = app.timeline();
        if (app.playing && tl.Loop && app.solver.time >= tl.End - stepDt * 0.5)
        {
          app.solver.reset();
        }
        else
        {
          app.solver.step(app.scene, app.stepRequested ? stepDt : dt * ((app.scene.Domain && app.scene.Domain.TimeScale) || 1));
        }
        app.stepRequested = false;
        if (app.hasStackTracks()) app.applyKeys(app.solver.time);
        app.particles.update(app.scene, stepDt);
        ui.updateMetrics({
          fps: 60,
          stepMilliseconds: 0.4,
          passes: 4,
          simulationTime: app.solver.time,
          simulationFrame: app.solver.frame,
          resolution: app.solver.layout.resolution,
          cells: app.solver.layout.cells,
          forces: (app.scene.Forces || []).filter((f) => f.Enabled !== false).length,
          emitters: (app.scene.Emitters || []).length,
          particleSystems: app.particles.statistics.systems,
          particles: app.particles.statistics.particles,
          playing: app.playing,
        });
        if (onSnapshot) onSnapshot(app.snapshot());
      }
    };
    rafId = requestAnimationFrame(tick);

    return () =>
    {
      mounted = false;
      cancelAnimationFrame(rafId);
      ui = null;
    };
  }

  function runDeckEvent(event)
  {
    if (!event || event.Topic !== "Tool" || event.Workspace !== "Particles") return;
    const key = event.Tool;
    const selNode = app.findNode(app.selection);
    if (key === "Simulate")
    {
      app.togglePlay();
    }
    else if (key === "Step")
    {
      app.playing = false;
      app.stepRequested = true;
    }
    else if (key === "Reset")
    {
      app.solver.reset();
      if (selNode && selNode.Kind === "Particles") app.resetParticles(selNode.Id);
      app.notify();
    }
    else if (key === "Auto-Key")
    {
      app.autoKey = !app.autoKey;
      app.notify();
    }
    else if (key === "3D Gizmos")
    {
      app.toggleGizmo();
    }
    else if (key === "Burst")
    {
      if (selNode && selNode.Kind === "Particles") { app.burstParticles(selNode.Id); app.notify(); }
    }
    else if (key === "Throw ball")
    {
      app.throwParticleBall();
    }
    else if (key === "Ribbon & silk")
    {
      app.addParticles("bokeh-stream-ribbons");
    }
    else if (key === "Grid matrix")
    {
      app.addParticles("effector-grid-cubes");
    }
    else if (key === "Point emitter")
    {
      app.addParticles("sparks");
    }
    else if (key === "Wind")
    {
      app.addForce("DirectionalWind");
    }
    else if (key === "Swirl")
    {
      app.addForce("VortexColumn");
    }
    else if (key === "Attractor")
    {
      app.addForce("PointAttractor");
    }
    else if (key === "Turbulence")
    {
      app.addForce("CurlNoiseTurbulence");
    }
  }

  return { app, mount, runDeckEvent };
}

//------------------------------------------------------------------------------------------------------------------------
//                                           CUSTOM PARTICLE WORKSPACE HEADER
//------------------------------------------------------------------------------------------------------------------------

export function ParticleWorkspaceHeader({
  controller,
  snapshot,
  viewMode,
  onViewMode,
  timelineOpen,
  onToggleTimeline,
})
{
  const [presetMenuOpen, setPresetMenuOpen] = useState(false);
  const [addMenuOpen, setAddMenuOpen] = useState(false);
  const [addQuery, setAddQuery] = useState("");
  const headerRef = useRef(null);

  useEffect(() =>
  {
    if (!presetMenuOpen && !addMenuOpen) return;
    const onDown = (e) =>
    {
      if (headerRef.current && !headerRef.current.contains(e.target))
      {
        setPresetMenuOpen(false);
        setAddMenuOpen(false);
      }
    };
    const onKey = (e) => { if (e.key === "Escape") { setPresetMenuOpen(false); setAddMenuOpen(false); } };
    addEventListener("pointerdown", onDown, true);
    addEventListener("keydown", onKey);
    return () => { removeEventListener("pointerdown", onDown, true); removeEventListener("keydown", onKey); };
  }, [presetMenuOpen, addMenuOpen]);

  const app = controller.app;
  const scene = snapshot?.scene || app.scene;
  const playing = !!app.playing;
  const time = Number(app.solver?.time || 0);
  const duration = Number(app.scene?.Timeline?.End || 8);
  const cloudCount = (scene?.Particles || []).length;
  const forceCount = (scene?.Forces || []).length;
  const gizmoOn = !!(app.gizmo && app.gizmo.enabled);

  const particleScenes = useMemo(() => ScenePresets.filter((p) => p.Family === "Particle Studio"), []);
  const otherScenes = useMemo(() => ScenePresets.filter((p) => p.Family !== "Particle Studio").slice(0, 8), []);
  const filteredTemplates = useMemo(() =>
  {
    const q = addQuery.trim().toLowerCase();
    const list = q
      ? ParticleTemplates.filter((t) => (t.Name + " " + t.Category + " " + t.Id).toLowerCase().includes(q))
      : ParticleTemplates;
    return list.slice(0, 28);
  }, [addQuery]);

  const loadScene = (presetId) =>
  {
    app.loadPreset(presetId, false);
    if (app.scene?.Particles?.length)
    {
      app.select(app.scene.Particles[0].Id);
    }
    setPresetMenuOpen(false);
  };

  const spawnCloud = (templateId) =>
  {
    app.addParticles(templateId);
    setAddMenuOpen(false);
    setAddQuery("");
  };

  return (
    <header className="pw-header" ref={headerRef}>
      <div className="pw-header-left">
        <button
          type="button"
          className={"pw-brand" + (presetMenuOpen ? " open" : "")}
          onClick={() => { setPresetMenuOpen((v) => !v); setAddMenuOpen(false); }}
          title="Switch Particle Workspace showcase scene"
        >
          <span className="pw-emblem"><Sparkles size={15} strokeWidth={1.8} /></span>
          <span className="pw-brand-copy">
            <strong>{scene?.Name || "Particle Studio · Showcase"}</strong>
            <small>{cloudCount} clouds · {forceCount} forces · {ParticleTemplates.length} presets</small>
          </span>
          <ChevronDown size={13} className="pv-dim" />
        </button>
        <span className="pw-pill-badge"><i />PARTICLE UI</span>
      </div>

      <div className="pw-header-centre">
        <div className="pw-transport" role="group" aria-label="Simulation playback">
          <button
            type="button"
            className={"pw-play-btn" + (playing ? " playing" : "")}
            onClick={() => app.togglePlay()}
            title={playing ? "Pause (Space)" : "Play (Space)"}
          >
            {playing ? <Pause size={12} fill="currentColor" /> : <Play size={12} fill="currentColor" />}
          </button>
          <button
            type="button"
            className="pw-icon-btn"
            onClick={() => { app.playing = false; app.seek(Math.max(0, time - 1 / 60)); }}
            title="Step back"
          >
            <SkipBack size={12} />
          </button>
          <button
            type="button"
            className="pw-icon-btn"
            onClick={() => { app.playing = false; app.stepRequested = true; }}
            title="Step forward"
          >
            <StepForward size={12} />
          </button>
          <button
            type="button"
            className="pw-icon-btn"
            onClick={() => { app.solver.reset(); app.notify(); }}
            title="Reset timeline"
          >
            <RotateCcw size={12} />
          </button>
          <span className="pw-clock">
            {time.toFixed(2)}s<span>/ {duration.toFixed(1)}s</span>
          </span>
        </div>
      </div>

      <div className="pw-header-right">
        <div className="pw-segmented" role="group" aria-label="Display mode">
          {["Shaded", "Wire", "Forces"].map((mode) => (
            <button key={mode} type="button" className={viewMode === mode ? "on" : ""} onClick={() => onViewMode(mode)}>
              {mode}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={"pw-chip-btn" + (gizmoOn ? " on" : "")}
          onClick={() => app.toggleGizmo()}
          title="Toggle 3D transform & effector gizmos"
        >
          <Move3d size={12} />Gizmos
        </button>

        <button
          type="button"
          className={"pw-chip-btn" + (timelineOpen ? " on" : "")}
          onClick={onToggleTimeline}
          title="Show or hide Particle Timeline"
        >
          <PanelBottom size={12} />Timeline
        </button>

        <button
          type="button"
          className="pw-chip-btn primary"
          onClick={() => { setAddMenuOpen((v) => !v); setPresetMenuOpen(false); }}
          title="Add a particle cloud from the 102 presets"
        >
          <Plus size={12} />Add Cloud
        </button>
      </div>

      {presetMenuOpen && (
        <div className="pw-popover" role="listbox" aria-label="Particle Workspace Scenes">
          <div className="pw-popover-title">Particle Studio Showcases ({particleScenes.length})</div>
          {particleScenes.map((p) => (
            <button
              key={p.Id}
              type="button"
              className={"pw-popover-row" + (scene?.PresetId === p.Id ? " current" : "")}
              onClick={() => loadScene(p.Id)}
            >
              <span>
                <strong>{p.Name}</strong>
                <small>{p.Summary || p.Family}</small>
              </span>
              {scene?.PresetId === p.Id && <Check size={13} />}
            </button>
          ))}
          <div className="pw-popover-title">Fluid &amp; Pyro Presets</div>
          {otherScenes.map((p) => (
            <button
              key={p.Id}
              type="button"
              className={"pw-popover-row" + (scene?.PresetId === p.Id ? " current" : "")}
              onClick={() => loadScene(p.Id)}
            >
              <span>
                <strong>{p.Name}</strong>
                <small>{p.Family}</small>
              </span>
              {scene?.PresetId === p.Id && <Check size={13} />}
            </button>
          ))}
        </div>
      )}

      {addMenuOpen && (
        <div className="pw-popover right" role="listbox" aria-label="Add Particle Cloud Preset">
          <div className="pw-popover-title">Spawn Particle Cloud ({ParticleTemplates.length} Presets)</div>
          <input
            type="text"
            className="pw-popover-search"
            placeholder="Filter 102 particle presets..."
            value={addQuery}
            onChange={(e) => setAddQuery(e.target.value)}
            autoFocus
          />
          {filteredTemplates.map((tpl) => (
            <button key={tpl.Id} type="button" className="pw-popover-row" onClick={() => spawnCloud(tpl.Id)}>
              <span>
                <strong>{tpl.Name}</strong>
                <small>{tpl.Category}</small>
              </span>
              <Plus size={12} />
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

//------------------------------------------------------------------------------------------------------------------------
//                                           DECOUPLED VIEWPORT STAGE (UI-ONLY)
//------------------------------------------------------------------------------------------------------------------------

export function ParticleViewportPlaceholder({ snapshot, viewMode, echo, debug, onContextMenu })
{
  const scene = snapshot?.scene;
  const node = snapshot?.node;
  const selKind = node?.Kind || "Scene";
  const clouds = scene?.Particles || [];
  const forces = scene?.Forces || [];

  return (
    <div className="pw-viewport-stage" onContextMenu={onContextMenu}>
      <div className="pw-viewport-grid" />
      <div className="pw-viewport-card">
        <div className="pw-viewport-eyebrow">
          <span>PARTICLE WORKSPACE · UI EMBED</span>
          <span>{viewMode.toUpperCase()}{debug ? ` · ${debug.toUpperCase()}` : ""}</span>
        </div>
        <h3>{node?.Name || scene?.Name || "Particle Studio"}</h3>
        <p>
          {echo
            ? `ToolDeck action: ${echo.Label} (${echo.Mode}). Embedded Particle Outliner, Inspector, and Timeline stay live and synchronized.`
            : `Selected ${selKind} in embedded Particle Outliner. Viewport 3D rendering stays decoupled while the full Particle Outliner, Inspector, and Timeline UI run live.`}
        </p>
        <div className="pw-viewport-chips">
          <span className="pw-viewport-chip active">{clouds.length} Particle Clouds</span>
          <span className="pw-viewport-chip">{forces.length} Force Fields</span>
          <span className="pw-viewport-chip">{ParticleTemplates.length} Unified Presets</span>
          <span className="pw-viewport-chip">Timeline {snapshot?.playing ? "Playing" : "Ready"}</span>
        </div>
      </div>
      <div className="pw-viewport-corner">
        <Layers size={11} style={{ verticalAlign: "-1px", marginRight: 5 }} />
        {scene?.Name || "Particle Studio"} · {node?.Name || "Scene Root"}
      </div>
      <div className="pw-viewport-status">
        <i />
        <span>Viewport decoupled · HTML UI only</span>
      </div>
    </div>
  );
}
