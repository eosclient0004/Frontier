// ---------------------------------------------------------------------------
// main.js — ABYSSAL · 3D Fish Library
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { createViewport } from './world/environment.js';
import { createOcean, FLOOR_Y } from './world/ocean.js';
import { createFish, getSpeciesTextures } from './fish/fish.js';
import { SPECIES_ORDER, buildSpeciesGeometry } from './fish/species.js';
import { FishAgent, PreySchool } from './behavior/behaviors.js';
import { createUI } from './ui.js';
import { DOSSIERS } from './data/species.js';

const frame = () => new Promise((r) => requestAnimationFrame(r));

// --- fail loudly -------------------------------------------------------------
// The scene depends on WebGL 2; if the context or any shader is refused, show the
// real message instead of leaving a black canvas behind the loader.
const fatal = document.getElementById('fatal');
function showFatal(detail) {
  if (!fatal) return;
  const pre = document.getElementById('fatal-detail');
  if (pre) pre.textContent = String(detail || 'Unknown error');
  fatal.classList.add('on');
  document.getElementById('loader')?.classList.add('done');
  console.error('[abyssal]', detail);
}
window.addEventListener('error', (e) => showFatal(e.error?.stack || e.message));
window.addEventListener('unhandledrejection', (e) => showFatal(e.reason?.stack || e.reason));

if (!document.createElement('canvas').getContext('webgl2')) {
  showFatal('WebGL 2 is not available in this browser or GPU. Try a recent Chrome, Edge, Firefox or Safari.');
}

// --- viewport ---------------------------------------------------------------
const canvas = document.getElementById('scene');
const view = createViewport(canvas);
const timeUniform = { value: 0 };
const ocean = createOcean({ scene: view.scene, timeUniform });

// --- state ------------------------------------------------------------------
const state = {
  activeId: 'clownfish',
  mode: 'aquarium',
  paused: false,
  anatomy: false,
  wireframe: false,
  loaded: false,
  threat: new THREE.Vector3(0, 0, 0),
};
const fishObjects = {};
const agents = [];
const agentById = {};
let prey = null;

const ctx = {
  bounds: ocean.bounds,
  agents,
  ocean,
  anemone: ocean.anemone,
  camera: view.camera,
  threat: state.threat,
  prey: null,
  onBubble: null,
};

// --- UI ---------------------------------------------------------------------
const ui = createUI({
  onSelect(id) {
    selectSpecies(id);
    if (state.mode === 'studio') enterStudio(id);
  },
  onMode(mode) { setMode(mode); },
  onStudio(id) { enterStudio(id); },
  onTrigger(id, action) { triggerSpecies(id, action); },
});
document.querySelectorAll('.mode').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));
document.getElementById('btn-anatomy').addEventListener('click', () => toggleAnatomy());
document.getElementById('btn-wire').addEventListener('click', () => toggleWireframe());
document.getElementById('btn-pause').addEventListener('click', () => togglePause());

// --- boot -------------------------------------------------------------------
async function boot() {
  ui.loaderStep('compiling underwater shaders', 0.03);
  await frame();
  ui.setSpecies(state.activeId);

  for (let i = 0; i < SPECIES_ORDER.length; i++) {
    const id = SPECIES_ORDER[i];
    const d = DOSSIERS[id];
    ui.loaderStep(`painting ${d.common} — albedo, normal, roughness`, 0.06 + i * 0.17);
    await frame();
    await frame();
    getSpeciesTextures(id);
    ui.loaderStep(`modelling ${d.common} — body, fins, eyes`, 0.11 + i * 0.17);
    await frame();
    const fish = createFish(id, timeUniform);
    fish.root.visible = true;
    view.scene.add(fish.root);
    fishObjects[id] = fish;
    ui.loaderSpeciesDone(id);
    await frame();
  }

  ui.loaderStep('seeding behaviour agents', 0.94);
  await frame();
  for (const id of SPECIES_ORDER) {
    const agent = new FishAgent(fishObjects[id], ctx);
    agents.push(agent);
    agentById[id] = agent;
  }
  prey = new PreySchool(view.scene, timeUniform, 30);
  ctx.prey = prey;

  ui.loaderStep('stabilising the reef', 0.98);
  selectSpecies(state.activeId, true);
  ui.loaderDone();
  state.loaded = true;
  animate();
}

// --- species selection ------------------------------------------------------
function selectSpecies(id, silent = false) {
  state.activeId = id;
  ui.setSpecies(id);
  if (!silent) ui.hint(`<b style="color:#9ff0e2">${DOSSIERS[id].common}</b> — ${DOSSIERS[id].tagline}`);
}

function triggerSpecies(id, action) {
  const agent = agentById[id];
  if (!agent) return;
  // aim the stimulus just in front of the lens
  const dir = new THREE.Vector3();
  view.camera.getWorldDirection(dir);
  state.threat.copy(view.camera.position).addScaledVector(dir, 5);
  // bring the animal into view first when the user triggers from the panel
  if (state.mode === 'aquarium' && agent.pos.distanceTo(view.camera.position) > 16) {
    state.threat.copy(agent.pos);
  }
  if (action === 'dart') {
    agent.setState('dart');
    agent.target.copy(agent.home).add(new THREE.Vector3((Math.random() - 0.5) * 3, 0.4, (Math.random() - 0.5) * 3));
    agent.targetSpeed = agent.tuning.max;
  } else if (action === 'dash') {
    agent.setState(id === 'mahi' ? 'burst' : 'flick');
  } else if (action === 'gulp') {
    agent.setState('gulp');
    agent.target.set(agent.pos.x, ctx.bounds.maxY - 0.25, agent.pos.z);
  } else if (action === 'blow') {
    agent.setState('blow');
  } else {
    agent.trigger(ctx, action);
  }
  ui.hint(`<b style="color:#9ff0e2">${DOSSIERS[id].common}</b> — triggering behaviour`);
}

function setMode(mode) {
  state.mode = mode;
  ocean.setStudio(mode === 'studio');
  view.scene.fog.density = mode === 'studio' ? 0.013 : 0.02;
  ui.setMode(mode);
  if (mode === 'studio') {
    enterStudio(state.activeId);
  } else {
    for (const a of agents) a.obj.visible = true;
    if (prey) prey.group.visible = true;
    rig.theta = 0.72;
    rig.phi = 1.18;
    rig.dist = 15;
  }
}

function enterStudio(id) {
  state.activeId = id;
  ui.setSpecies(id);
  state.mode = 'studio';
  ui.setMode('studio');
  ocean.setStudio(true);
  view.scene.fog.density = 0.013;
  if (prey) prey.group.visible = false;
  for (const a of agents) a.obj.visible = a.id === id;
  const agent = agentById[id];
  if (agent) {
    agent.pos.set(0, 0.55, 0);
    agent.forward.set(-1, 0, 0);
    agent.speed = 0.55;
    agent.stageAngle = 0;
    agent.inflateTarget = 0;
    agent.flareTarget = 0.6;
    agent.setState('exhibit');
  }
  rig.theta = 0.85;
  rig.phi = 1.2;
  rig.dist = Math.max(5, fishObjects[id].def.length * 3.4 + 2.2);
  ui.hint(`<b style="color:#9ff0e2">${DOSSIERS[id].common}</b> — specimen view · orbit to inspect`);
}

// --- toggles ----------------------------------------------------------------
function toggleAnatomy() {
  state.anatomy = !state.anatomy;
  ui.setAnatomy(state.anatomy);
  if (!state.anatomy) ui.updateAnnotations([]);
  ui.hint(state.anatomy ? 'Anatomy labels on' : 'Anatomy labels off', 1800);
}
function toggleWireframe() {
  state.wireframe = !state.wireframe;
  ui.setWireframe(state.wireframe);
  for (const id of SPECIES_ORDER) {
    const f = fishObjects[id];
    if (!f) continue;
    f.bodyMaterial.wireframe = state.wireframe;
    for (const key of Object.keys(f.fins)) f.fins[key].material.wireframe = state.wireframe;
    f.eyes.forEach((e) => { e.visible = !state.wireframe; });
  }
  ui.hint(state.wireframe ? 'X-ray: procedural mesh only' : 'Shaded surfaces', 1800);
}
function togglePause() {
  state.paused = !state.paused;
  ui.setPaused(state.paused);
}

// --- camera rig -------------------------------------------------------------
const rig = {
  theta: 0.72,
  phi: 1.18,
  dist: 15,
  target: new THREE.Vector3(0, 1.3, 0),
  desired: new THREE.Vector3(0, 1.3, 0),
  dragging: false,
  moved: 0,
  lastX: 0,
  lastY: 0,
};
view.camera.position.set(9, 3, 12);

function updateCamera(dt) {
  const agent = agentById[state.activeId];
  if (state.mode === 'studio' && agent && !rig.dragging) {
    rig.theta += dt * 0.055;
  }
  if (state.mode === 'studio' && agent) {
    rig.desired.copy(agent.obj.position);
    rig.desired.y += agent.def.length * 0.05;
  } else {
    rig.desired.set(0, 1.35, 0);
  }
  rig.target.lerp(rig.desired, 1 - Math.exp(-dt * 2.4));

  const d = rig.dist;
  const sp = Math.sin(rig.phi);
  const px = rig.target.x + d * sp * Math.sin(rig.theta);
  const py = rig.target.y + d * Math.cos(rig.phi);
  const pz = rig.target.z + d * sp * Math.cos(rig.theta);
  view.camera.position.lerp(new THREE.Vector3(px, py, pz), 1 - Math.exp(-dt * 3.2));
  view.camera.position.y = Math.max(view.camera.position.y, FLOOR_Y + 0.55);
  view.camera.lookAt(rig.target);
}

// --- pointer ----------------------------------------------------------------
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();
const bodyList = SPECIES_ORDER.map((id) => fishObjects[id]).filter(Boolean);

function pointerFromEvent(e) {
  const r = canvas.getBoundingClientRect();
  pointerNDC.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  pointerNDC.y = -((e.clientY - r.top) / r.height) * 2 + 1;
}

function pickFish(e) {
  pointerFromEvent(e);
  raycaster.setFromCamera(pointerNDC, view.camera);
  const targets = bodyList.filter((f) => f.root.visible).map((f) => f.body);
  const hits = raycaster.intersectObjects(targets, false);
  if (!hits.length) return null;
  const mesh = hits[0].object;
  const id = SPECIES_ORDER.find((k) => fishObjects[k].body === mesh);
  return id ? { id, point: hits[0].point } : null;
}

canvas.addEventListener('pointerdown', (e) => {
  rig.dragging = true;
  rig.moved = 0;
  rig.lastX = e.clientX;
  rig.lastY = e.clientY;
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  if (rig.dragging) {
    const dx = e.clientX - rig.lastX;
    const dy = e.clientY - rig.lastY;
    rig.lastX = e.clientX;
    rig.lastY = e.clientY;
    rig.moved += Math.abs(dx) + Math.abs(dy);
    rig.theta -= dx * 0.005;
    rig.phi = THREE.MathUtils.clamp(rig.phi - dy * 0.004, 0.28, 1.46);
  } else {
    const hit = pickFish(e);
    canvas.style.cursor = hit ? 'pointer' : 'grab';
  }
});
canvas.addEventListener('pointerup', (e) => {
  rig.dragging = false;
  if (rig.moved < 6) {
    const hit = pickFish(e);
    if (hit) {
      if (state.mode === 'studio') {
        agentById[hit.id]?.trigger(ctx);
      } else {
        selectSpecies(hit.id);
        state.threat.copy(hit.point);
        agentById[hit.id]?.trigger(ctx);
        ui.hint(`<b style="color:#9ff0e2">${DOSSIERS[hit.id].common}</b> — reacting to you`);
      }
    }
  }
});
canvas.addEventListener('pointercancel', () => { rig.dragging = false; });
canvas.addEventListener('dblclick', (e) => {
  const hit = pickFish(e);
  if (hit) enterStudio(hit.id);
});
canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  rig.dist = THREE.MathUtils.clamp(rig.dist * Math.exp(e.deltaY * 0.0011), state.mode === 'studio' ? 2.6 : 5, 34);
}, { passive: false });

// keyboard shortcuts
window.addEventListener('keydown', (e) => {
  if (e.target instanceof HTMLInputElement) return;
  const num = parseInt(e.key, 10);
  if (num >= 1 && num <= 5) selectSpecies(SPECIES_ORDER[num - 1]);
  else if (e.key === 'a' || e.key === 'A') setMode('aquarium');
  else if (e.key === 's' || e.key === 'S') enterStudio(state.activeId);
  else if (e.key === 'x' || e.key === 'X') toggleWireframe();
  else if (e.key === 'n' || e.key === 'N') toggleAnatomy();
  else if (e.key === ' ') { e.preventDefault(); togglePause(); }
  else if (e.key === 'Escape') setMode('aquarium');
  else if (e.key === 'ArrowRight') selectSpecies(SPECIES_ORDER[(SPECIES_ORDER.indexOf(state.activeId) + 1) % 5]);
  else if (e.key === 'ArrowLeft') selectSpecies(SPECIES_ORDER[(SPECIES_ORDER.indexOf(state.activeId) + 4) % 5]);
});

// --- anatomy labels ---------------------------------------------------------
const anchors = {};
function buildAnchors(id) {
  const fish = fishObjects[id];
  const built = buildSpeciesGeometry(id);
  const shape = built.shape;
  const def = fish.def;
  const eye = def.eyes[0];
  const eyeAt = shape.surface(eye.t, eye.elevation);
  const pect = def.paired.find((p) => p.name.startsWith('pectoral'));
  const pectAt = shape.surface(pect.t, pect.elevation);
  const dorsal = def.vertical[0];
  const dmid = (dorsal.t0 + dorsal.t1) / 2;
  const du = (dmid - dorsal.t0) / (dorsal.t1 - dorsal.t0);
  return { fish, shape, eye, eyeAt, pect, pectAt, dorsal, dmid, du, def };
}
function updateAnnotations() {
  if (!state.anatomy) return;
  const id = state.activeId;
  const agent = agentById[id];
  if (!agent || !agent.obj.visible) { ui.updateAnnotations([]); return; }
  const a = anchors[id] || (anchors[id] = buildAnchors(id));
  const fish = a.fish;
  const camLocal = fish.root.worldToLocal(view.camera.position.clone());
  const side = camLocal.z >= 0 ? 1 : -1;
  const local = [
    ['Eye', new THREE.Vector3(a.eye.t - 0.5, a.eyeAt.y, side * a.eyeAt.z * 1.03)],
    ['Pectoral fin', new THREE.Vector3(a.pect.t - 0.5, a.pectAt.y, side * (a.pectAt.z + a.pect.span * 0.85))],
    ['Dorsal fin', new THREE.Vector3(a.dmid - 0.5, a.shape.topAt(a.dmid) + a.dorsal.height(a.du) * 0.45, 0)],
    ['Caudal fin', new THREE.Vector3(0.5 + a.def.caudal.len * 0.5, 0, 0)],
    ['Operculum', new THREE.Vector3(-0.30, 0.0, side * 0.035)],
  ];
  const w = window.innerWidth, h = window.innerHeight;
  const items = local.map(([label, p]) => {
    const world = fish.root.localToWorld(p.clone());
    const proj = world.clone().project(view.camera);
    const visible = proj.z < 1 && proj.z > -1 && Math.abs(proj.x) < 1.05 && Math.abs(proj.y) < 1.05;
    return {
      label,
      visible,
      x: (proj.x * 0.5 + 0.5) * w,
      y: (-proj.y * 0.5 + 0.5) * h,
    };
  });
  ui.updateAnnotations(items);
}

// --- loop -------------------------------------------------------------------
let last = performance.now();
let fpsAcc = 0, fpsFrames = 0, fpsTimer = 0;
let adaptiveChecked = false;

function animate() {
  requestAnimationFrame(animate);
  const now = performance.now();
  const dtRaw = (now - last) / 1000;
  last = now;
  const dt = Math.min(dtRaw, 0.05); // clamp after tab switches
  if (!state.paused) timeUniform.value += dt;

  if (state.loaded && !state.paused) {
    if (state.mode === 'studio') {
      const agent = agentById[state.activeId];
      if (agent) agent.exhibit(dt, ctx);
    } else {
      for (const a of agents) a.update(dt, ctx);
      if (prey) prey.update(dt, agents, ctx.bounds);
    }
  } else if (state.paused) {
    // keep the materials' clock frozen but still update camera
  }

  updateCamera(dt);
  ocean.update(state.paused ? 0 : dt);
  view.domeMat.uniforms.uTime.value = timeUniform.value;
  view.grade.uniforms.uTime.value = timeUniform.value;

  if (state.loaded) updateAnnotations();
  view.composer.render();

  // fps
  fpsAcc += dtRaw;
  fpsFrames++;
  fpsTimer += dtRaw;
  if (fpsTimer > 0.5) {
    const fps = Math.round(fpsFrames / fpsAcc);
    ui.setFPS(fps);
    fpsAcc = 0; fpsFrames = 0; fpsTimer = 0;
    if (!adaptiveChecked && fps > 0) {
      adaptiveChecked = true;
      if (fps < 42) {
        view.renderer.setPixelRatio(1);
        view.composer.setPixelRatio(1);
      }
    }
  }
}

// --- go ---------------------------------------------------------------------
boot().catch((err) => {
  console.error(err);
  const task = document.getElementById('loader-task');
  if (task) task.textContent = 'error: ' + err.message;
});
