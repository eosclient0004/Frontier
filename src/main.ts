import { Clock, Mesh, Vector3 } from 'three';
import { RenderSystem } from './render/world';
import { MaterialLibrary } from './render/materials';
import { fx } from './render/fx';
import { buildCity, CityResult } from './world/city';
import { buildHero, HeroResult } from './world/hero';
import { RuinLayer } from './world/ruin';
import { ConstructionLayer } from './world/site';
import { AppState, initialState, Mode, STAGES } from './state';
import { UI } from './ui';
import { clamp } from './core/rng';

const canvas = document.getElementById('view') as HTMLCanvasElement;
const state: AppState = initialState();
let rs: RenderSystem;
let lib: MaterialLibrary;
let ui: UI;

let hero: HeroResult | null = null;
let city: CityResult | null = null;
let ruin: RuinLayer | null = null;
let siteLayer: ConstructionLayer | null = null;

let sceneTris = 0;
let sceneMeshes = 0;
let heroTimer = 0;
let cityTimer = 0;
let building = false;
let pendingHero = false;
let pendingCity = false;
let rebarTouched = false;

function countScene() {
  sceneTris = 0;
  sceneMeshes = 0;
  const roots = [city?.group, hero?.group, ruin?.group, siteLayer?.group];
  for (const root of roots) {
    if (!root) continue;
    root.traverse((o) => {
      const m = o as Mesh;
      if (!m.isMesh || !m.geometry) return;
      sceneMeshes++;
      const g = m.geometry;
      sceneTris += (g.index ? g.index.count : (g.attributes.position?.count ?? 0)) / 3;
    });
  }
}

// ============================================================ boot

function nextFrame(): Promise<void> {
  return new Promise((r) => requestAnimationFrame(() => r()));
}

async function boot() {
  try {
    rs = new RenderSystem(canvas);
    ui = new UI(state, {
      program(patch) {
        Object.assign(state.program, patch);
        ui.sync();
        scheduleHero();
      },
      city(patch) {
        Object.assign(state.city, patch);
        ui.sync();
        scheduleCity();
      },
      mode(m) {
        setMode(m);
      },
      sun(hour, az) {
        state.hour = hour;
        state.azimuth = az;
        rs.updateSun(hour, az);
        lib.updateNight(rs.sunState.night);
        ui.sync();
      },
      ruin(patch) {
        Object.assign(state.ruin, patch);
        ui.sync();
        applyState();
      },
      layers(patch) {
        if ('rebar' in patch) rebarTouched = true;
        Object.assign(state.layers, patch);
        applyState();
      },
      quality(patch) {
        Object.assign(state.quality, patch);
        rs.setQuality(patch);
        ui.sync();
      },
      cut(v) {
        state.cut = v;
        ui.sync();
        applyState();
      },
      camera(p) {
        cameraPreset(p);
      },
      play() {
        if (state.mode !== 'build') setMode('build');
        else {
          state.playing = !state.playing;
          if (state.playing && state.progress >= 0.999) state.progress = 0;
          ui.setProgress(state.progress, state.playing);
        }
      },
      scrub(p) {
        if (state.mode !== 'build') setMode('build');
        state.playing = false;
        state.progress = p;
        ui.setProgress(p, false);
        if (hero) ui.setStageLabel(stageLabel());
      },
      speed() {
        ui.nextSpeed();
      },
      regen() {
        state.city.seed = Math.floor(Math.random() * 99999999) + 1;
        state.program.seed = state.city.seed;
        ui.sync();
        rebuildAll();
      },
    });

    ui.loader(0.08, 'initializing renderer');
    await nextFrame();

    lib = new MaterialLibrary();
    ui.loader(0.24, 'baking pbr textures');
    await nextFrame();

    ui.loader(0.34, 'generating district');
    await nextFrame();
    city = buildCity(state.city, lib);
    rs.scene.add(city.group);

    ui.loader(0.55, 'pouring structure');
    await nextFrame();
    hero = buildHero(state.program, lib, state.program.seed);
    rs.scene.add(hero.group);

    ui.loader(0.76, 'installing services');
    await nextFrame();
    ruin = new RuinLayer(lib, hero.layout, 460, state.city.seed);
    rs.scene.add(ruin.group);

    ui.loader(0.86, 'raising cranes');
    await nextFrame();
    siteLayer = new ConstructionLayer(lib, hero.layout, state.program.seed);
    rs.scene.add(siteLayer.group);

    ui.loader(0.94, 'lighting the scene');
    await nextFrame();

    lib.setTint(state.program.tint);
    lib.updateNight(rs.sunState.night);
    rs.setQuality(state.quality);
    applyState();
    ui.sync();
    ui.hideLoader();

    const L = hero.layout;
    rs.camera.position.set(210, 150, 240);
    rs.controls.target.set(0, 44, 0);
    const d = Math.max(90, L.height * 2.0);
    rs.flyTo(new Vector3(d * 0.75, Math.max(42, L.height * 0.95), d * 0.95), new Vector3(0, L.height * 0.42, 0), 2.4);

    countScene();
    ui.setBuildMeta(`${sceneMeshes} meshes · ${(sceneTris / 1e6).toFixed(2)}M tris`);
    clock.start();
    requestAnimationFrame(loop);
  } catch (e) {
    console.error(e);
    const msg = e instanceof Error ? `${e.message}\n${e.stack ?? ''}` : String(e);
    const el = document.getElementById('err')!;
    el.textContent = `STARTUP FAILURE\n${msg}`;
    el.classList.add('on');
    document.getElementById('loader')?.classList.add('gone');
  }
}

// ============================================================ rebuild

function disposeHero() {
  if (!hero) return;
  rs.scene.remove(hero.group);
  hero.dispose();
  hero = null;
  if (ruin) {
    rs.scene.remove(ruin.group);
    ruin.dispose();
    ruin = null;
  }
  if (siteLayer) {
    rs.scene.remove(siteLayer.group);
    siteLayer.dispose();
    siteLayer = null;
  }
}

function disposeCity() {
  if (!city) return;
  rs.scene.remove(city.group);
  city.dispose();
  city = null;
}

function scheduleHero() {
  pendingHero = true;
  window.clearTimeout(heroTimer);
  heroTimer = window.setTimeout(() => {
    if (building) return;
    building = true;
    try {
      disposeHero();
      lib.setTint(state.program.tint);
      hero = buildHero(state.program, lib, state.program.seed);
      rs.scene.add(hero.group);
      ruin = new RuinLayer(lib, hero.layout, 460, state.city.seed);
      rs.scene.add(ruin.group);
      siteLayer = new ConstructionLayer(lib, hero.layout, state.program.seed);
      rs.scene.add(siteLayer.group);
      applyState();
      ui.sync();
      pendingHero = false;
      countScene();
      ui.setBuildMeta(`${sceneMeshes} meshes · ${(sceneTris / 1e6).toFixed(2)}M tris`);
    } finally {
      building = false;
    }
  }, 240);
}

function scheduleCity() {
  pendingCity = true;
  window.clearTimeout(cityTimer);
  cityTimer = window.setTimeout(() => {
    if (building) return;
    building = true;
    try {
      disposeCity();
      city = buildCity(state.city, lib);
      rs.scene.add(city.group);
      if (hero) {
        if (ruin) {
          rs.scene.remove(ruin.group);
          ruin.dispose();
        }
        ruin = new RuinLayer(lib, hero.layout, 460, state.city.seed);
        rs.scene.add(ruin.group);
      }
      applyState();
      pendingCity = false;
      countScene();
      ui.setBuildMeta(`${sceneMeshes} meshes · ${(sceneTris / 1e6).toFixed(2)}M tris`);
    } finally {
      building = false;
    }
  }, 340);
}

function rebuildAll() {
  if (!rs) return;
  building = true;
  try {
    disposeHero();
    disposeCity();
    city = buildCity(state.city, lib);
    rs.scene.add(city.group);
    hero = buildHero(state.program, lib, state.program.seed);
    rs.scene.add(hero.group);
    ruin = new RuinLayer(lib, hero.layout, 460, state.city.seed);
    rs.scene.add(ruin.group);
    siteLayer = new ConstructionLayer(lib, hero.layout, state.program.seed);
    rs.scene.add(siteLayer.group);
    applyState();
    ui.sync();
    countScene();
    ui.setBuildMeta(`${sceneMeshes} meshes · ${(sceneTris / 1e6).toFixed(2)}M tris`);
  } finally {
    building = false;
  }
}

// ============================================================ state

function setMode(m: Mode) {
  state.mode = m;
  // rebar is the star of the build and ruin views, and clutter in the finished one —
  // until the user states a preference we follow the mode.
  if (!rebarTouched) state.layers.rebar = m !== 'final';
  if (m === 'build') {
    if (state.progress <= 0.02 || state.progress >= 0.999) state.progress = 0.001;
    state.playing = true;
  } else {
    state.playing = false;
  }
  rs.setMood(m === 'ruin' ? 'ruin' : 'day');
  rs.updateSun(state.hour, state.azimuth);
  lib.updateNight(rs.sunState.night);
  applyState();
  ui.sync();
  if (m === 'ruin' && state.cut === 0 && state.layers.facade) {
    // nothing — keep the user's framing
  }
}

function applyState() {
  if (!hero) return;
  const mode = state.mode;
  const dmg = state.ruin.damage;

  fx.uGrow.value = mode === 'build' ? 1 : 0;
  fx.uProgress.value = mode === 'build' ? state.progress : 1;
  fx.uDamage.value = mode === 'ruin' ? dmg : 0;
  fx.uAsh.value = mode === 'ruin' ? 0.30 + 0.70 * dmg : 0;
  fx.uChar.value = mode === 'ruin' ? 0.15 + 0.75 * dmg : 0;
  fx.uBlast.value.set(state.ruin.blastX, 0, state.ruin.blastZ);
  fx.uBlastR.value = state.ruin.blastR;
  fx.uRuinY.value = mode === 'ruin'
    ? hero.layout.height * clamp(1 - 0.60 * dmg, 0.20, 1)
    : 1e5;

  // hero layers
  hero.layers.facade.visible = state.layers.facade;
  hero.layers.structure.visible = state.layers.structure;
  hero.layers.rebar.visible = state.layers.rebar;
  hero.layers.mep.visible = state.layers.mep;
  hero.layers.interior.visible = state.layers.interior;
  hero.layers.site.visible = state.layers.props;

  // context city
  if (city) {
    city.context.visible = state.layers.context;
    city.skyline.visible = state.layers.context;
    city.props.visible = state.layers.props;
    city.blocks.visible = state.layers.props;
  }

  // section cut
  if (state.cut > 0.5) {
    const w = state.program.width;
    fx.uCut.value = 1;
    fx.uCutX.value = w / 2 + 2 - (state.cut / 100) * (w + 6);
  } else {
    fx.uCut.value = 0;
  }

  siteLayer?.setVisible(mode === 'build' && state.layers.props);
  ruin?.setMode(mode, dmg, { fire: state.ruin.fire, ash: state.ruin.ash, flora: state.ruin.flora });
  if (ruin) ruin.group.visible = mode === 'ruin';
}

function stageLabel(): string {
  const p = state.progress;
  const L = hero?.layout;
  if (!L) return '';
  if (p < 0.035) return '<b>Site establishment</b> · hoarding, crane base, laydown';
  if (p < 0.075) return '<b>Excavation</b> · shoring, dewatering, piling mat';
  if (p < 0.14) return '<b>Substructure</b> · piles, caps, raft, basement walls';
  if (p < 0.19) return '<b>Podium</b> · level 0–2 frame, core rising';
  if (p < 0.72) {
    let lv = 0;
    for (let i = 0; i < L.levels.length; i++) if (p >= L.levels[i].born) lv = i;
    const facadeLv = Math.max(0, lv - 2);
    return `<b>Structure</b> · level ${Math.min(lv + 1, L.levels.length)}/${L.levels.length} · columns, beams, slab pour &nbsp;|&nbsp; <b>Facade</b> · level ${facadeLv + 1}`;
  }
  if (p < 0.80) return '<b>Roof</b> · parapet, crown, plant deck, BMU rail';
  if (p < 0.90) return '<b>Services</b> · risers, AHUs, lift install, fire systems';
  if (p < 0.97) return '<b>Fit-out</b> · lobby, sky lounge, lifts, landscaping';
  return '<b>Commissioning</b> · testing, snagging, handover';
}

// ============================================================ camera

function cameraPreset(p: string) {
  const L = hero?.layout;
  if (!L) return;
  const h = L.height;
  const w = state.program.width;
  let pos = new Vector3(80, 60, 100);
  let target = new Vector3(0, h * 0.4, 0);
  if (p === 'street') {
    pos.set(w * 1.5, 3.2, L.levels[0].d * 1.9 + 26);
    target.set(0, 15, 0);
  } else if (p === 'aerial') {
    pos.set(170, h * 1.05 + 70, 190);
    target.set(0, h * 0.4, 0);
  } else if (p === 'lobby') {
    pos.set(2.0, 3.4, L.levels[0].d / 2 - 3.0);
    target.set(-2, 4.6, L.core.z + 2);
    state.cut = 0;
    ui.sync();
    applyState();
  } else if (p === 'crown') {
    pos.set(60, h + 30, 74);
    target.set(0, h - 2, 0);
  } else if (p === 'core') {
    pos.set(w * 1.35, h * 0.52, L.levels[0].d * 1.25);
    target.set(0, h * 0.42, 0);
    state.cut = 52;
    ui.sync();
    applyState();
  }
  rs.flyTo(pos, target, 1.25);
}

// ============================================================ loop

const clock = new Clock();
let fpsAcc = 0;
let fpsFrames = 0;
let statTimer = 0;
let labelTimer = 0;

function loop() {
  requestAnimationFrame(loop);
  const dt = Math.min(0.06, clock.getDelta());

  if (state.playing && state.mode === 'build') {
    state.progress = clamp(state.progress + dt * 0.062 * state.speed, 0, 1);
    if (state.progress >= 1) {
      state.progress = 1;
      state.playing = false;
      ui.setProgress(1, false);
    } else {
      ui.setProgress(state.progress, true);
    }
    fx.uProgress.value = state.progress;
  }

  rs.update(dt);
  if (hero && siteLayer) siteLayer.update(state.mode === 'build' ? state.progress : 0, clock.elapsedTime, hero.layout);
  ruin?.update(dt, clock.elapsedTime, rs.camera.position, state.ruin.damage);
  rs.render();

  // stats
  fpsAcc += dt;
  fpsFrames++;
  statTimer += dt;
  labelTimer += dt;
  if (statTimer > 0.5) {
    ui.setStats(fpsFrames / fpsAcc, sceneTris, sceneMeshes);
    fpsAcc = 0;
    fpsFrames = 0;
    statTimer = 0;
  }
  if (labelTimer > 0.25) {
    ui.setStageLabel(stageLabel());
    labelTimer = 0;
  }
}

window.addEventListener('error', (e) => {
  if (ui) ui.error(e.message);
});
window.addEventListener('unhandledrejection', (e) => {
  if (ui) ui.error(String(e.reason));
});

boot();
