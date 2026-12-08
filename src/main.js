import * as THREE from 'three';
import { makeShaderMaterial } from './lib/materials.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { WORLD, FOG, PALETTE } from './world/env.js';
import { buildTerrain } from './world/terrain.js';
import { createWaterCeiling } from './world/waterCeiling.js';
import { createGodRays } from './world/godRays.js';
import { buildKelpForest, buildSeagrass, buildSeaFans, buildSponges, buildGlowCorals } from './world/kelp.js';
import { buildWreck } from './world/wreck.js';
import { buildVents } from './world/vents.js';
import { buildAltar } from './world/altar.js';
import { buildLighting } from './world/lighting.js';
import { createSchool } from './creatures/boids.js';
import {
  createSharks,
  createWhale,
  createManta,
  createJellyfish,
  createTurtle,
  createElectricEel,
  createCrab,
} from './creatures/megafauna.js';
import { DriftController, CinemaCam } from './player/controller.js';
import { createPost } from './fx/postfx.js';
import { tickShared } from './lib/glsl.js';
import { clamp, damp, TAU } from './lib/math.js';
import { radialSprite, sparkSprite, mistSprite } from './lib/textures.js';
import { SOUND } from './fx/sound.js';
import { createPlankton } from './fx/plankton.js';
import { Objectives } from './level/objectives.js';

const $ = (s) => document.querySelector(s);

/* ------------------------------------------------------------------ *
 * renderer / scene
 * ------------------------------------------------------------------ */

const canvas = $('#scene');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance',
  stencil: false,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.85));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(FOG.color.getHex(), FOG.density);
scene.background = new THREE.Color(0x03161c);

const camera = new THREE.PerspectiveCamera(66, window.innerWidth / window.innerHeight, 0.1, 460);
camera.position.set(4, 4, 34);

const clock = new THREE.Clock();

/* ------------------------------------------------------------------ *
 * world build (progressive, so the loader can breathe)
 * ------------------------------------------------------------------ */

let plankton, objectives, shockwave;
const state = {
  time: 0,
  started: false,
  hudOn: true,
  cinema: false,
  scans: 0,
  flash: 0,
  discovered: new Set(),
  hovered: null,
};

const updaters = [];
let post;
let controller, cinemaCam;
let terrain, water, rays, kelp, grass, fans, sponges, glowCorals, wreck, vents, lighting;
let sharks, whale, manta, jelly, turtle, eel, crab, schoolA, schoolB, schoolC, altar;
let bubbles;
let raycaster = new THREE.Raycaster();
let scanTargets = [];

async function build() {
  const bar = $('#load-bar');
  const msg = $('#load-msg');
  const steps = [
    ['shaping the cavern floor…', () => {
      terrain = buildTerrain();
      scene.add(terrain.group);
    }],
    ['flooding the sea overhead…', () => {
      water = createWaterCeiling();
      scene.add(water.group);
      updaters.push((dt, t, cam) => water.update(t, cam));
    }],
    ['threading god rays…', () => {
      rays = createGodRays(camera);
      scene.add(rays.group);
      updaters.push((dt, t) => rays.update(t));
    }],
    ['planting the kelp forest…', () => {
      kelp = buildKelpForest();
      scene.add(kelp.group);
      grass = buildSeagrass();
      scene.add(grass.mesh);
      fans = buildSeaFans();
      scene.add(fans.group);
      sponges = buildSponges();
      scene.add(sponges.group);
      glowCorals = buildGlowCorals(camera);
      scene.add(glowCorals.group);
      updaters.push((dt, t, cam) => glowCorals.update(t, cam));
    }],
    ['sinking the ship grave…', () => {
      wreck = buildWreck();
      scene.add(wreck.group);
      updaters.push((dt, t) => wreck.update(dt, t));
    }],
    ['raising the dry altar…', () => {
      altar = buildAltar();
      scene.add(altar.group);
      updaters.push((dt, t, cam) => altar.update(dt, t, cam));
    }],
    ['opening hydrothermal vents…', () => {
      vents = buildVents();
      scene.add(vents.group);
      updaters.push((dt, t) => vents.update(t));
    }],
    ['releasing the schools…', () => {
      schoolA = createSchool({ count: 210, size: 0.6, seed: 1, speed: 6.0, bounds: { center: new THREE.Vector3(-8, 18, 10), radius: 40, yMin: -8, yMax: 44 } });
      schoolB = createSchool({ count: 150, size: 0.5, seed: 2, speed: 7.0, preset: 'tuna', bounds: { center: new THREE.Vector3(20, 10, -10), radius: 46, yMin: -10, yMax: 40 } });
      schoolC = createSchool({ count: 130, size: 0.42, seed: 3, speed: 5.0, bounds: { center: new THREE.Vector3(-20, 26, -20), radius: 34, yMin: 0, yMax: 50 } });
      scene.add(schoolA.mesh, schoolB.mesh, schoolC.mesh);
    }],
    ['waking the sharks…', () => {
      sharks = createSharks();
      scene.add(sharks.group);
      updaters.push((dt, t) => sharks.update(dt, t));
    }],
    ['a whale passes…', () => {
      whale = createWhale();
      scene.add(whale.group);
      updaters.push((dt, t) => whale.update(dt, t));
      manta = createManta();
      scene.add(manta.group);
      updaters.push((dt, t) => manta.update(dt, t));
      jelly = createJellyfish(30);
      scene.add(jelly.group);
      updaters.push((dt, t) => jelly.update(dt, t));
      turtle = createTurtle();
      scene.add(turtle.group);
      updaters.push((dt, t) => turtle.update(dt, t));
      crab = createCrab(terrain.height);
      scene.add(crab.group);
      updaters.push((dt, t) => crab.update(dt, t));
    }],
    ['charging the electric eel…', () => {
      eel = createElectricEel();
      scene.add(eel.group);
      updaters.push((dt, t, cam) => eel.update(dt, t, cam));
    }],
    ['seeding the plankton…', () => {
      plankton = createPlankton(2800);
      scene.add(plankton.points);
    }],
    ['lighting the deep…', () => {
      lighting = buildLighting(scene);
      updaters.push((dt, t, cam) => lighting.update(t, cam));
      makeBubbles();
      shockwave = makeShockwave();
      scene.add(shockwave);
      objectives = new Objectives({ camera, altar, onEvent: handleLevelEvent });
      objectives.setShockwave(shockwave);
    }],
  ];

  for (let i = 0; i < steps.length; i++) {
    const [label, fn] = steps[i];
    msg.textContent = label;
    bar.style.width = `${Math.round(((i + 0.4) / steps.length) * 100)}%`;
    await new Promise((r) => setTimeout(r, 12));
    fn();
  }
  bar.style.width = '100%';

  // compose bloom + grade
  try {
    post = createPost(renderer, scene, camera);
  } catch (err) {
    console.warn('postprocessing unavailable, falling back to direct render', err);
    post = null;
  }

  // scan targets
  scanTargets = [
    { object: whale.fish.group, id: 'whale', title: 'Humpback whale', body: 'A megaptera crossing the air cavern. In a place with no water below, she still swims by instinct — the drift-current of the seam is enough to hold her aloft. Her song reflects off the water sheet above and fills the hollow.' },
    { object: sharks.group, id: 'shark', title: 'Hammerhead patrol', body: 'Scalloped hammerheads (Sphyrna lewini) circle the wreck at a lazy 4 knots. That wide cephalofoil houses electroreceptors: they read the ship\'s residual charge, and the eel\'s discharges, from 40 m out.' },
    { object: jelly.group, id: 'jelly', title: 'Moon jellies', body: 'Pulses timed by the same faint pressure rhythm the water above transmits through the rock. Harmless, luminous, and older than trees.' },
    { object: turtle.group, id: 'turtle', title: 'Green sea turtle', body: 'Grazing on seagrass flats between passes. She has been here long enough to know the wreck by feel rather than sight.' },
    { object: eel.group, id: 'eel', title: 'Electric eel', body: 'Electrophorus. A living capacitor: 860 volts across 6,000 electrocytes. In the absence of water her field arcs through damp air instead — get within 20 m and you are inside the circuit.' },
    { object: crab.group, id: 'crab', title: 'Spoil-heap crab', body: 'An opportunistic scavenger on the sand apron of the wreck. Counts are a good index of how much organic matter is still falling from the surface.' },
    { object: wreck.group, id: 'engine', title: 'The Ship Grave — engine block', body: 'A 1950s diesel straight-eight, still bolted to its beds. Corals claim the head, galvanic corrosion reads volcanic on a voltmeter, and the crank will never turn again.' },
    { object: vents.group, id: 'vent', title: 'Hydrothermal vent field', body: 'Superheated mineral fluid at 340 °C — it cannot boil here; the pressure is too high. The chemosynthetic bacteria around these smoker chimneys are the base of the food web, not sunlight.' },
    { object: glowCorals.group, id: 'bells', title: 'Forest of pristine bells', body: 'A bioluminescent colony unique to this seam. Their light is a chemical "hello" to neighbours — and, perhaps, a warning to anything carrying voltage.' },
    { object: altar.group, id: 'altar', title: 'The Dry Altar', body: 'A seamount that grew to meet the sea without ever touching it. The water sheet sags over the tip — you can see the meniscus bend — and every living glow in the basin orients to it. Whatever the hollow deep is for, this is its axis.' },
    { object: kelp.group, id: 'bells', title: 'Giant kelp canopy', body: 'Macrocystis drift-locked in the air cavern. Light from the water sheet above is refracted through the surface: it arrives in moving caustic nets, and the kelp grows toward the brightest lattice.' },
    { object: manta.group, id: 'whale', title: 'Giant oceanic manta', body: 'Wingspan near 6 m, cleaning-station regular. She banks on the thermal plume from the vents and rides it in slow, perfect circles.' },
  ];

  // controls
  controller = new DriftController(camera, canvas, terrain.height);
  controller.position.set(6, 9, 30);
  controller.onTap = () => scan();
  cinemaCam = new CinemaCam(camera);

  setupInput();
  window.addEventListener('resize', onResize);

  $('#load-btn').classList.remove('hidden');
  msg.textContent = 'ready — press descend';
  // cinematic auto-start if the player doesn't click
  setTimeout(() => { if (!state.started) startLevel(); }, 9000);
}

/* ------------------------------------------------------------------ *
 * ambient bubbles drifting upward toward the water sheet
 * ------------------------------------------------------------------ */

function makeBubbles() {
  const N = 260;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(N * 3);
  const spd = new Float32Array(N);
  const sz = new Float32Array(N);
  const ph = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const a = Math.random() * TAU;
    const r = Math.pow(Math.random(), 0.7) * WORLD.radius * 0.92;
    pos[i * 3] = Math.cos(a) * r;
    pos[i * 3 + 1] = -20 + Math.random() * 70;
    pos[i * 3 + 2] = Math.sin(a) * r;
    spd[i] = 0.6 + Math.random() * 1.6;
    sz[i] = 0.6 + Math.random() * 2.0;
    ph[i] = Math.random() * TAU;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSpeed', new THREE.BufferAttribute(spd, 1));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sz, 1));
  geo.setAttribute('aPhase', new THREE.BufferAttribute(ph, 1));
  const mat = makeShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uTex: { value: sparkSprite(64) },
      uCeil: { value: WORLD.ceilingY },
    },
    vertexShader: /* glsl */ `
      attribute float aSpeed; attribute float aSize; attribute float aPhase;
      uniform float uTime; uniform float uCeil;
      varying float vA;
      void main(){
        vec3 p = position;
        p.y += mod(uTime*aSpeed + aPhase*9.0, uCeil + 22.0) - 8.0;
        p.x += sin(uTime*0.7 + aPhase)*0.7;
        p.z += cos(uTime*0.6 + aPhase*1.3)*0.7;
        vec4 mv = modelViewMatrix * vec4(p,1.0);
        gl_PointSize = aSize * 30.0 / -mv.z;
        vA = 0.35 + 0.4*sin(uTime*3.0 + aPhase);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform sampler2D uTex;
      varying float vA;
      void main(){
        vec4 t = texture2D(uTex, gl_PointCoord);
        float a = t.a * vA;
        if (a < 0.01) discard;
        gl_FragColor = vec4(vec3(0.8,1.0,0.98)*a, a);
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  bubbles = new THREE.Points(geo, mat);
  bubbles.frustumCulled = false;
  scene.add(bubbles);
}

/* ------------------------------------------------------------------ *
 * level payoff: ripple rings when you touch the sea above
 * ------------------------------------------------------------------ */

function makeShockwave() {
  const geo = new THREE.RingGeometry(0.86, 1.0, 96, 1);
  geo.rotateX(Math.PI / 2);
  const mat = makeShaderMaterial({
    uniforms: { uFade: { value: 0 }, uTime: { value: 0 } },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform float uFade; uniform float uTime;
      varying vec2 vUv;
      void main(){
        float band = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.6, vUv.y);
        float a = band * uFade * 0.85;
        gl_FragColor = vec4(vec3(0.75,1.0,0.95)*a, a);
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    fog: false,
  });
  const m = new THREE.Mesh(geo, mat);
  m.visible = false;
  m.frustumCulled = false;
  return m;
}

let levelToastTimer;
function handleLevelEvent(kind) {
  if (kind === 'touched') {
    showBanner('THE SEA REMEMBERS YOU', 'you broke the surface from below — the water sheet answers');
    try { SOUND.whaleCall(); } catch (e) {}
    // a brief exposure surge + bloom kick
    if (post) post.bloom.strength = 1.6;
    setTimeout(() => { if (post) post.bloom.strength = 0.7; }, 1600);
    state.flash = 0.22;
  } else if (kind === 'altar') {
    showBanner('THE DRY ALTAR', 'surveyed — the hollow has an axis');
  } else if (kind === 'eel') {
    showBanner('INSIDE THE CIRCUIT', 'the electric eel has noticed you');
  }
}

function showBanner(title, sub) {
  let el = document.querySelector('#banner');
  if (!el) {
    el = document.createElement('div');
    el.id = 'banner';
    document.querySelector('#app').appendChild(el);
  }
  el.innerHTML = `<div class="b1">${title}</div><div class="b2">${sub}</div>`;
  el.classList.remove('show');
  void el.offsetWidth;
  el.classList.add('show');
}

/* ------------------------------------------------------------------ *
 * input & HUD
 * ------------------------------------------------------------------ */

function setupInput() {
  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyH') {
      state.hudOn = !state.hudOn;
      $('#hud').classList.toggle('hidden', !state.hudOn);
    }
    if (e.code === 'KeyF') {
      controller.enabled = !controller.enabled;
      if (!controller.enabled) {
        controller.dragging = true;
      }
      showToast(controller.enabled ? 'DRIFT CAM' : 'FREE CAM — drag to look');
    }
    if (e.code === 'KeyC') {
      toggleCinema();
    }
    if (e.code === 'KeyX' || e.code === 'KeyV') {
      scan();
    }
    if (e.code === 'KeyM') {
      const muted = state.muted = !state.muted;
      try { SOUND.setVolume(muted ? 0 : 0.85); } catch (err) {}
      showToast(muted ? 'AUDIO MUTED' : 'AUDIO ON');
    }
  });
  $('#load-btn').addEventListener('click', startLevel);
  // Belt and braces: any real gesture unlocks audio, so the cinematic
  // auto-start path never tries to construct an AudioContext without one.
  const unlockAudio = () => {
    try { SOUND.unlock(); } catch (e) { /* audio optional */ }
    window.removeEventListener('pointerdown', unlockAudio);
    window.removeEventListener('keydown', unlockAudio);
  };
  window.addEventListener('pointerdown', unlockAudio, { once: true });
  window.addEventListener('keydown', unlockAudio, { once: true });
}

function showToast(text) {
  const el = $('#prompt');
  el.textContent = text;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 1600);
}

function startLevel() {
  if (state.started) return;
  state.started = true;
  try { SOUND.unlock(); } catch (e) { /* audio optional */ }
  controller.enabled = true;
  $('#load-btn').classList.add('hidden');
  $('#loading').classList.add('gone');
  setTimeout(() => {
    $('#loading').style.display = 'none';
  }, 1400);
  $('#hud').classList.remove('hidden');
  // fade exposure up from black
  renderer.toneMappingExposure = 0.0;
  const start = performance.now();
  const fade = () => {
    const k = Math.min(1, (performance.now() - start) / 2600);
    renderer.toneMappingExposure = 1.18 * (0.15 + 0.85 * k);
    if (k < 1) requestAnimationFrame(fade);
  };
  fade();
}

function toggleCinema() {
  state.cinema = !state.cinema;
  cinemaCam.active = state.cinema;
  controller.enabled = !state.cinema;
  if (state.cinema) {
    cinemaCam.t = 0;
    showToast('CINEMA');
  } else {
    // snap the drift controller to where the cinema left us
    controller.position.copy(camera.position);
    const e = new THREE.Euler().setFromQuaternion(camera.quaternion, 'YXZ');
    controller.yaw = e.y;
    controller.pitch = e.x;
    controller.velocity.set(0, 0, 0);
    showToast('DRIFT CAM');
  }
}

function scan() {
  if (!scanTargets.length) return;
  raycaster.setFromCamera({ x: 0, y: 0 }, camera);
  const hits = raycaster.intersectObjects(scanTargets.map((s) => s.object), true);
  if (hits.length) {
    let obj = hits[0].object;
    let entry = null;
    while (obj && !entry) {
      entry = scanTargets.find((s) => s.object === obj);
      obj = obj.parent;
    }
    if (!entry) entry = scanTargets.find((s) => hits[0].object === s.object) || findById(guessId(hits[0]));
    if (entry) fileCard(entry);
    return;
  }
  // fallback: nearest target in view
  let best = null, bestD = Infinity;
  const fwd = new THREE.Vector3();
  camera.getWorldDirection(fwd);
  for (const s of scanTargets) {
    const p = new THREE.Vector3();
    s.object.getWorldPosition(p);
    const d = p.distanceTo(camera.position);
    const dir = p.clone().sub(camera.position).normalize();
    const dot = dir.dot(fwd);
    if (dot > 0.5 && d < bestD) { bestD = d; best = s; }
  }
  try { SOUND.ping(); } catch (e) {}
  if (best) fileCard(best);
  else showToast('NOTHING IN SCAN CONE');
}

function guessId(hit) {
  if (hit.object.name) return hit.object.name;
  return 'unknown';
}
function findById(id) {
  return scanTargets.find((s) => s.id === id);
}

let cardTimer;
function fileCard(entry) {
  const card = $('#card');
  card.classList.remove('hidden');
  requestAnimationFrame(() => card.classList.add('show'));
  $('#card-title').textContent = entry.title;
  $('#card-body').textContent = entry.body;
  clearTimeout(cardTimer);
  cardTimer = setTimeout(() => {
    card.classList.remove('show');
    setTimeout(() => card.classList.add('hidden'), 500);
  }, 8000);
  if (!state.discovered.has(entry.id)) {
    state.discovered.add(entry.id);
    const li = document.querySelector(`#discovery-list li[data-id="${entry.id}"]`);
    if (li) li.classList.add('found');
    state.scans++;
  }
}

/* ------------------------------------------------------------------ *
 * resize + loop
 * ------------------------------------------------------------------ */

function onResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.85));
  if (post) post.setSize(w, h);
}

let last = performance.now();
let fpsAcc = 0, fpsN = 0;

function animate() {
  requestAnimationFrame(animate);
  const now = performance.now();
  let dt = (now - last) / 1000;
  last = now;
  dt = Math.min(dt, 0.05);
  state.time += dt;
  const t = state.time;

  tickShared(t);
  if (bubbles) bubbles.material.uniforms.uTime.value = t;

  // schools
  const preds = sharks ? sharks.predatorPositions : [];
  if (schoolA) schoolA.update(dt, t, preds);
  if (schoolB) schoolB.update(dt, t, preds);
  if (schoolC) schoolC.update(dt, t, preds);

  for (const u of updaters) u(dt, t, camera);
  if (objectives) objectives.update(dt, t, eel);
  if (shockwave && shockwave.visible) shockwave.material.uniforms.uTime.value = t;
  if (plankton) {
    const cp = eel ? eel.state.spine[0] : null;
    const ca = eel ? Math.min(1, eel.state.charge / 1.4) : 0;
    plankton.update(t, camera, cp, ca);
  }

  // player or cinema
  if (state.started && !state.cinema) {
    controller.update(dt, t);
  } else if (state.cinema) {
    cinemaCam.update(dt, t);
  } else {
    // attract mode before descend: slow drift around the drop point
    camera.position.x = 4 + Math.sin(t * 0.08) * 3.5;
    camera.position.z = 36 + Math.cos(t * 0.07) * 3.0;
    camera.position.y = 5 + Math.sin(t * 0.11) * 1.2;
    camera.lookAt(6, 6, 0);
  }

  // HUD numbers
  if (state.started && state.hudOn) {
    $("#stat-species").textContent = `${state.scans} / 10`;
    $("#stat-depth").textContent = `${(1240 + (WORLD.ceilingY - camera.position.y) * 2).toFixed(0)} m`;
    $("#stat-o2").textContent = `${(objectives ? objectives.oxygen : 99).toFixed(0)}%`;
    const pr = $("#stat-pressure");
    if (pr) pr.textContent = `${(objectives ? objectives.pressure : 1013).toFixed(0)} hPa`;
  }

  // electric flash on the grade when the eel fires near the camera
  if (eel && eel.state) {
    const d = eel.state.spine[0].distanceTo(camera.position);
    state.flash = Math.max(0, Math.min(0.28, (1 - d / 26) * 0.22 * (eel.state.charge / 1.6)));
  }

  // fps
  fpsAcc += 1 / Math.max(dt, 0.0001);
  fpsN++;
  if (fpsN >= 30) {
    const fps = fpsAcc / fpsN;
    $('#fps').textContent = `${fps.toFixed(0)} FPS`;
    if (post) {
      // auto-quality: drop pixel ratio under load
      if (fps < 40 && renderer.getPixelRatio() > 1.0) {
        renderer.setPixelRatio(Math.max(1.0, renderer.getPixelRatio() - 0.25));
        post.setSize(window.innerWidth, window.innerHeight);
      }
    }
    fpsAcc = 0;
    fpsN = 0;
  }

  if (post) {
    post.grade.uniforms.uFlash.value = state.flash;
    post.render(t);
  } else {
    renderer.render(scene, camera);
  }
}

/* ------------------------------------------------------------------ *
 * go
 * ------------------------------------------------------------------ */

build().then(() => {
  animate();
});

// expose for console tinkering / automated screenshot checks
window.FRONTIER = {
  get scene() { return scene; },
  get camera() { return camera; },
  get renderer() { return renderer; },
  get state() { return state; },
  startLevel,
  toggleCinema,
};
