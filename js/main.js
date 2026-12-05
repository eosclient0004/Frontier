// ============================================================
// Frontier OS — window manager + Android-style shell.
// Mirrors Android behaviour: launcher (widgets + grid + dock), app drawer,
// recents multitasking, back/home gestures, notification shade with quick
// settings, lock screen and boot. Apps are registered factories; windows stay
// alive when backgrounded and are only destroyed from Recents.
// ============================================================
import { S, dyn, save, applySettings, busEmit, busOn, clamp, lerp, fmtPress, fmtSpeed, nowTime } from './state.js';
import { icon, tile, hydrateIcons } from './icons.js';
import { carTop } from './car.js';
import { startWallpaper } from './webgpu.js';
import mountCluster from './apps/cluster.js';
import mountVehicle from './apps/vehicle.js';
import mountCamera from './apps/camera.js';
import mountConfigurator from './apps/configurator.js';
import mountPaint from './apps/paint.js';
import mountAudio from './apps/audio.js';
import mountRadio from './apps/radio.js';
import mountGameCentre from './apps/gamecentre.js';
import mountFeed from './apps/feed.js';
import mountNav from './apps/nav.js';
import mountPlayStore, { STORE_APPS } from './apps/playstore.js';
import mountSettings from './apps/settings.js';
import { mountCalculator, mountClock, mountNotes, mountWeather, mountBrowser } from './apps/mini.js';

const APPS = {
  gamecentre:  { name: 'Game Centre', ic: 'gamepad', mount: mountGameCentre, core: true },
  playstore:   { name: 'Play Store', ic: 'store', mount: mountPlayStore, core: true },
  feed:        { name: 'Feed', ic: 'feed', mount: mountFeed, core: true },
  nav:         { name: 'Navigation', ic: 'nav', mount: mountNav, core: true },
  configurator:{ name: 'Configurator', ic: 'sliders', mount: mountConfigurator, core: true },
  paint:       { name: 'Paint Studio', ic: 'spray', mount: mountPaint, core: true },
  audio:       { name: 'Audio', ic: 'audio', mount: mountAudio, core: true },
  radio:       { name: 'Radio / Comms', ic: 'radio', mount: mountRadio, core: true },
  cluster:     { name: 'Cluster', ic: 'gauge', mount: mountCluster, core: true },
  vehicle:     { name: 'Vehicle', ic: 'car', mount: mountVehicle, core: true },
  camera:      { name: 'Camera', ic: 'camera', mount: mountCamera, core: true },
  settings:    { name: 'Settings', ic: 'gear', mount: mountSettings, core: true },
  calculator:  { name: 'Calculator', ic: 'calc', mount: mountCalculator },
  clock:       { name: 'Clock', ic: 'clock', mount: mountClock },
  notes:       { name: 'Notes', ic: 'note', mount: mountNotes },
  weather:     { name: 'Weather', ic: 'weather', mount: mountWeather },
  browser:     { name: 'Browser', ic: 'globe', mount: mountBrowser },
  telemetrypro:{ name: 'Telemetry Pro', ic: 'chart', mount: () => {}, pack: true },
  driftmode:   { name: 'Drift Mode', ic: 'drift', mount: () => {}, pack: true },
  photomode:   { name: 'Photo Mode', ic: 'aperture', mount: () => {}, pack: true },
};
const DOCK = ['gamecentre', 'nav', 'radio', 'configurator', 'paint'];
const visibleApps = () => Object.entries(APPS).filter(([id, a]) =>
  a.core || S.installed.includes(id)).filter(([, a]) => !a.pack)
  .sort((a, b) => a[0].localeCompare(b[0]));

// ---------------- window manager ----------------
const windows = new Map(); // id -> {el, killFns, backHandler}
let activeId = null;
const screenEl = document.getElementById('screen');

function toast(msg, ic = 'check') {
  const wrap = document.getElementById('toasts');
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = icon(ic) + `<span>${msg}</span>`;
  wrap.appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 320); }, 2600);
}

const notifications = [];
function notify(title, body, ic = 'bell', appId = null) {
  notifications.unshift({ title, body, ic, appId, t: nowTime() });
  renderNotifications();
  renderLockNotifs();
}

function makeApi(id, win) {
  return {
    state: S, dyn,
    open: openApp, goHome, lock: lockScreen, toast, notify,
    busEmit, busOn,
    onBack: fn => { win.backHandler = fn; },
    onKill: fn => win.killFns.push(fn),
    isActive: () => activeId === id && !document.getElementById('lockscreen').classList.contains('gone') && bootDone,
    setEngine(on) {
      S.vehicle.engineOn = on; save(); busEmit('vehicle');
      toast(on ? 'Engine started' : 'Engine stopped', 'power');
      notify('Vehicle', on ? 'Engine running — idle ' + '850 rpm' : 'Engine off', 'engine', 'cluster');
    },
    toggleEngine() { this.setEngine(!S.vehicle.engineOn); },
  };
}

async function openApp(id) {
  const def = APPS[id]; if (!def) return;
  closeOverlays();
  let win = windows.get(id);
  if (!win) {
    const el = document.createElement('div');
    el.className = 'app-window';
    el.innerHTML = `
      <div class="app-head">
        ${tile(id, def.ic, true)}
        <h1>${def.name}</h1>
        <div class="head-actions">
          <button class="iconbtn" data-win-home title="Home">${icon('home', 'sm')}</button>
        </div>
      </div>
      <div class="app-body" style="display:flex;flex-direction:column"></div>`;
    screenEl.appendChild(el);
    win = { el, body: el.querySelector('.app-body'), killFns: [], backHandler: null };
    windows.set(id, win);
    el.querySelector('[data-win-home]').onclick = goHome;
    try {
      const r = def.mount(win.body, makeApi(id, win));
      if (r && r.catch) r.catch(e => { console.error(e); win.body.innerHTML = '<div class="empty-note" style="margin:20px">App failed to start.</div>'; });
    } catch (e) {
      console.error(e);
      win.body.innerHTML = '<div class="empty-note" style="margin:20px">App failed to start.</div>';
    }
  }
  windows.forEach(w => w.el.classList.remove('active'));
  win.el.classList.add('active', 'enter');
  win.el.style.zIndex = 10;
  setTimeout(() => win.el.classList.remove('enter'), 280);
  activeId = id;
  document.getElementById('home').style.visibility = 'hidden';
  renderStatusMode();
}
function closeWindow(id) {
  const win = windows.get(id); if (!win) return;
  win.killFns.forEach(f => { try { f(); } catch (e) {} });
  win.el.remove();
  windows.delete(id);
  if (activeId === id) { activeId = null; goHome(); }
}
function goHome() {
  windows.forEach(w => w.el.classList.remove('active'));
  activeId = null;
  document.getElementById('home').style.visibility = '';
  closeOverlays();
  renderStatusMode();
}
function goBack() {
  if (document.getElementById('shade').classList.contains('open')) { toggleOverlay('shade', false); return; }
  if (document.getElementById('drawer').classList.contains('open')) { toggleOverlay('drawer', false); return; }
  if (document.getElementById('recents').classList.contains('open')) { toggleOverlay('recents', false); return; }
  const win = activeId && windows.get(activeId);
  if (win && win.backHandler && win.backHandler() === true) return;
  goHome();
}
function toggleOverlay(id, force) {
  const el = document.getElementById(id);
  const open = force !== undefined ? force : !el.classList.contains('open');
  ['drawer', 'recents', 'shade'].forEach(o => { if (o !== id) document.getElementById(o).classList.remove('open'); });
  el.classList.toggle('open', open);
  if (id === 'recents' && open) renderRecents();
  if (id === 'shade' && open) renderQS();
}
function closeOverlays() { ['drawer', 'recents', 'shade'].forEach(o => document.getElementById(o).classList.remove('open')); }

// ---------------- launcher rendering ----------------
function appItem(id, def, withDot = false) {
  const open = windows.has(id);
  return `<button class="app-item" data-open-app="${id}" data-app-id="${id}">
    ${tile(id, def.ic)}${open ? '<span class="tile" style="display:none"></span>' : ''}
    <span class="lbl">${def.name}</span>
    ${open ? '<span class="dot" style="position:absolute;top:4px;right:calc(50% - 34px);width:7px;height:7px;border-radius:50%;background:var(--acc)"></span>' : ''}
  </button>`;
}
function renderLauncher() {
  const gridApps = visibleApps().filter(([id]) => !DOCK.includes(id));
  document.getElementById('home-grid').innerHTML =
    `<div class="app-grid">${gridApps.map(([id, d]) => appItem(id, d)).join('')}</div>`;
  document.getElementById('dock-apps').innerHTML =
    DOCK.map(id => appItem(id, APPS[id])).join('');
  document.getElementById('drawer-btn').innerHTML = icon('grid');
  document.getElementById('drawer-grid').innerHTML =
    `<div class="app-grid">${visibleApps().map(([id, d]) => appItem(id, d)).join('')}</div>`;
  bindAppItems(document.getElementById('home'));
  bindAppItems(document.getElementById('drawer-grid'));
  renderHomeWidgets();
}
function bindAppItems(scope) {
  scope.querySelectorAll('[data-open-app]').forEach(el => {
    const id = el.dataset.openApp;
    el.onclick = () => openApp(id);
    let pressTimer = null;
    el.addEventListener('contextmenu', e => { e.preventDefault(); showCtxMenu(id, e.clientX, e.clientY); });
    el.addEventListener('pointerdown', () => {
      pressTimer = setTimeout(() => {
        const r = el.getBoundingClientRect();
        showCtxMenu(id, r.left + r.width / 2, r.top);
      }, 550);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev =>
      el.addEventListener(ev, () => clearTimeout(pressTimer)));
  });
}
function showCtxMenu(id, x, y) {
  const m = document.getElementById('ctx-menu');
  const def = APPS[id];
  const installed = S.installed.includes(id);
  const uninstallable = installed && !def.core;
  m.innerHTML = `
    <button data-a="open">${icon('play', 'sm')} Open</button>
    <button data-a="info">${icon('info', 'sm')} App info</button>
    ${uninstallable ? `<button data-a="uninstall" class="danger">${icon('trash', 'sm')} Uninstall</button>` : ''}
    ${windows.has(id) ? `<button data-a="close">${icon('x', 'sm')} Close app</button>` : ''}`;
  m.style.left = Math.min(x, innerWidth - 210) + 'px';
  m.style.top = Math.min(y, innerHeight - 190) + 'px';
  m.classList.add('open');
  const close = () => { m.classList.remove('open'); document.removeEventListener('pointerdown', away); };
  const away = e => { if (!m.contains(e.target)) close(); };
  document.addEventListener('pointerdown', away);
  m.querySelector('[data-a="open"]').onclick = () => { close(); openApp(id); };
  m.querySelector('[data-a="info"]').onclick = () => { close(); toast(`${def.name} · ${def.core ? 'System app' : installed ? 'Installed from Play Store' : 'Pack'}`, 'info'); };
  const un = m.querySelector('[data-a="uninstall"]');
  if (un) un.onclick = () => {
    close();
    S.installed = S.installed.filter(x => x !== id); save(); busEmit('installed');
    if (windows.has(id)) closeWindow(id);
    renderLauncher(); toast(`${def.name} uninstalled`);
  };
  const cl = m.querySelector('[data-a="close"]');
  if (cl) cl.onclick = () => { close(); closeWindow(id); renderLauncher(); };
}

function renderHomeWidgets() {
  document.getElementById('w-veh-car').innerHTML = carTop(S.paint, S.config, { steer: dyn.steer });
  document.getElementById('w-veh-press').textContent = `${fmtPress(S.config.pressF)} · ${fmtPress(S.config.pressR)}`;
  document.getElementById('w-veh-lock').textContent = S.vehicle.locked ? 'Locked' : 'Unlocked';
  document.getElementById('w-veh-lock').style.color = S.vehicle.locked ? '' : 'var(--warn)';
  const dest = S.nav.destId;
  document.getElementById('w-nav-line').textContent = dest ? `Route set · ${dest.replace(/^\w/, c => c.toUpperCase())}` : 'No route — tap to plan';
  drawMiniMap();
}
function drawMiniMap() {
  const c = document.getElementById('w-nav-map'); if (!c) return;
  const x = c.getContext('2d'), w = c.width, h = c.height;
  x.fillStyle = '#070a0c'; x.fillRect(0, 0, w, h);
  x.strokeStyle = 'rgba(255,255,255,.13)'; x.lineWidth = 4;
  for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(0, 14 + i * 26); x.lineTo(w, 8 + i * 26); x.stroke(); }
  for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(20 + i * 44, 0); x.lineTo(34 + i * 44, h); x.stroke(); }
  const acc = getComputedStyle(document.documentElement).getPropertyValue('--acc').trim() || '#ff6b1a';
  x.strokeStyle = acc; x.lineWidth = 3;
  x.beginPath(); x.moveTo(10, h - 12); x.lineTo(w * 0.5, h * 0.58); x.lineTo(w * 0.68, h * 0.58); x.lineTo(w - 14, 14); x.stroke();
  x.fillStyle = '#ff2d3f'; x.beginPath(); x.arc(w - 14, 14, 5, 0, 7); x.fill();
  x.fillStyle = '#fff'; x.beginPath(); x.moveTo(10, h - 20); x.lineTo(16, h - 6); x.lineTo(4, h - 6); x.closePath(); x.fill();
}

// ---------------- recents ----------------
function renderRecents() {
  const list = document.getElementById('recents-list');
  if (!windows.size) { list.innerHTML = '<div class="empty-note" style="margin:auto">No recent apps. Open an app from the launcher.</div>'; return; }
  list.innerHTML = [...windows.entries()].map(([id, w]) => {
    const def = APPS[id];
    return `<div class="recent-card" data-recent="${id}">
      <div class="rc-head">${tile(id, def.ic, true)}<span>${def.name}</span>
        <button class="rc-x" data-close-recent="${id}">${icon('x', 'sm')}</button></div>
      <div class="rc-body" style="background:radial-gradient(80% 90% at 50% 20%,${(getComputedStyle(document.documentElement).getPropertyValue('--acc') || '#ff6b1a').trim()}22,transparent),var(--panel2)">Running</div>
    </div>`;
  }).join('');
  list.querySelectorAll('[data-recent]').forEach(c => c.onclick = e => {
    if (e.target.closest('[data-close-recent]')) return;
    openApp(c.dataset.recent);
  });
  list.querySelectorAll('[data-close-recent]').forEach(b => b.onclick = () => {
    closeWindow(b.dataset.closeRecent); renderRecents(); renderLauncher();
  });
}
document.getElementById('recents-clear').onclick = () => {
  [...windows.keys()].forEach(closeWindow);
  toggleOverlay('recents', false); renderLauncher(); toast('All apps closed');
};

// ---------------- notifications + quick settings ----------------
function renderNotifications() {
  const list = document.getElementById('notif-list');
  list.innerHTML = notifications.length ? notifications.slice(0, 12).map(n => `
    <div class="notif" ${n.appId ? `data-notif-app="${n.appId}" style="cursor:pointer"` : ''}>
      <span class="n-ic" style="background:linear-gradient(145deg,var(--acc),var(--acc-dim))">${icon(n.ic, 'sm')}</span>
      <div><b>${n.title}</b><p>${n.body}</p></div><time>${n.t}</time>
    </div>`).join('') : '<div class="empty-note">No notifications</div>';
  list.querySelectorAll('[data-notif-app]').forEach(el => el.onclick = () => { toggleOverlay('shade', false); openApp(el.dataset.notifApp); });
}
function renderLockNotifs() {
  const el = document.getElementById('lock-notifs');
  el.innerHTML = notifications.slice(0, 2).map(n => `
    <div class="notif" style="background:rgba(10,13,16,.72);backdrop-filter:blur(10px)">
      <span class="n-ic" style="background:linear-gradient(145deg,var(--acc),var(--acc-dim))">${icon(n.ic, 'sm')}</span>
      <div><b>${n.title}</b><p>${n.body}</p></div></div>`).join('');
}
document.getElementById('notif-clear').onclick = () => { notifications.length = 0; renderNotifications(); renderLockNotifs(); };

const QS = [
  { id: 'wifi', label: 'Wi-Fi', ic: 'wifi', get: () => S.settings.wifi, set: v => { S.settings.wifi = v; } },
  { id: 'bt', label: 'Bluetooth', ic: 'bt', get: () => S.settings.bt, set: v => { S.settings.bt = v; } },
  { id: 'dnd', label: 'Do not disturb', ic: 'moon', get: () => S.settings.dnd, set: v => { S.settings.dnd = v; } },
  { id: 'lock', label: 'Door locks', ic: 'lock', get: () => S.vehicle.locked, set: v => { S.vehicle.locked = v; busEmit('vehicle'); } },
  { id: 'engine', label: 'Engine', ic: 'power', get: () => S.vehicle.engineOn, set: v => { S.vehicle.engineOn = v; busEmit('vehicle'); } },
  { id: 'theme', label: 'Cycle theme', ic: 'palette', get: () => false, set: () => {}, action: true },
];
function renderQS() {
  document.getElementById('qs-grid').innerHTML = QS.map(q => `
    <button class="qs-tile ${q.get() ? 'on' : ''}" data-qs="${q.id}">
      ${icon(q.ic)}<span>${q.label}</span><span class="qs-sub">${q.action ? 'tap to cycle' : q.get() ? 'On' : 'Off'}</span>
    </button>`).join('');
  document.getElementById('qs-grid').querySelectorAll('[data-qs]').forEach(b => b.onclick = () => {
    const q = QS.find(x => x.id === b.dataset.qs);
    if (q.action) {
      const keys = Object.keys({ ember: 1, perception: 1, alert: 1, volt: 1, violet: 1 });
      const i = keys.indexOf(S.settings.accent);
      S.settings.accent = keys[(i + 1) % keys.length]; save(); applySettings();
      toast('Theme cycled'); renderQS(); return;
    }
    q.set(!q.get()); save(); applySettings(); renderQS(); renderStatusBar();
    if (q.id === 'lock') toast(S.vehicle.locked ? 'Vehicle locked' : 'Vehicle unlocked', 'lock');
    if (q.id === 'engine') toast(S.vehicle.engineOn ? 'Engine started' : 'Engine stopped', 'power');
  });
  const br = document.getElementById('qs-bright-range');
  br.value = Math.round(S.settings.brightness * 100);
  br.style.setProperty('--p', ((br.value - 35) / 65 * 100) + '%');
}
document.getElementById('qs-bright-range').oninput = e => {
  S.settings.brightness = e.target.value / 100; save(); applySettings();
  e.target.style.setProperty('--p', ((e.target.value - 35) / 65 * 100) + '%');
};
document.getElementById('shade-close').onclick = () => toggleOverlay('shade', false);
document.getElementById('drawer-close').onclick = () => toggleOverlay('drawer', false);
document.getElementById('drawer-btn').onclick = () => toggleOverlay('drawer');
document.getElementById('drawer-search').oninput = e => {
  const q = e.target.value.toLowerCase();
  document.querySelectorAll('#drawer-grid [data-open-app]').forEach(el => {
    el.style.display = APPS[el.dataset.openApp].name.toLowerCase().includes(q) ? '' : 'none';
  });
};
document.getElementById('statusbar').onclick = e => { if (!e.target.closest('#sb-right')) toggleOverlay('shade'); };

// ---------------- status bar / clocks ----------------
function renderStatusBar() {
  const now = new Date();
  const t = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  document.getElementById('sb-time').textContent = t;
  document.getElementById('sb-date').textContent = now.toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' });
  document.getElementById('w-time').textContent = t;
  document.getElementById('w-date').textContent = now.toLocaleDateString([], { weekday: 'short', month: 'long', day: 'numeric' });
  document.getElementById('lock-time').textContent = t;
  document.getElementById('lock-date').textContent = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
  document.getElementById('shade-clock').textContent = t;
  const st = S.settings;
  document.getElementById('sb-right').innerHTML = `
    <span class="${st.wifi ? '' : 'off'}" title="Wi-Fi">${icon('wifi')}</span>
    <span class="${st.bt ? '' : 'off'}" title="Bluetooth">${icon('bt')}</span>
    <span class="${st.dnd ? '' : 'off'}" title="Do not disturb">${icon('moon')}</span>
    <span class="${S.vehicle.engineOn ? '' : 'off'}" title="Engine">${icon('power')}</span>
    <span class="sb-batt"><span class="cell"></span>62%</span>`;
  renderStatusMode();
}
function renderStatusMode() {
  const el = document.getElementById('sb-mode');
  const mode = !S.vehicle.engineOn ? 'PARKED' : dyn.speed > 2 ? 'DRIVING' : 'IDLE';
  el.textContent = mode;
  el.classList.toggle('on', mode !== 'PARKED');
}

// ---------------- lock / boot ----------------
let bootDone = false;
function lockScreen() {
  document.getElementById('lockscreen').classList.remove('gone');
  renderLockNotifs();
}
function unlock() {
  document.getElementById('lockscreen').classList.add('gone');
  if (S.vehicle.engineOn) { /* stay awake */ }
}
document.getElementById('lock-unlock-btn').onclick = unlock;
document.getElementById('lockscreen').addEventListener('pointerdown', e => {
  if (e.target.closest('#lock-unlock-btn')) return;
  const startY = e.clientY;
  const move = ev => { if (startY - ev.clientY > 90) { unlock(); cleanup(); } };
  const up = () => cleanup();
  const cleanup = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); };
  addEventListener('pointermove', move); addEventListener('pointerup', up);
});
document.getElementById('lockscreen').addEventListener('click', e => {
  if (!e.target.closest('#lock-unlock-btn')) unlock();
});

async function boot() {
  applySettings();
  hydrateIcons();
  renderLauncher();
  renderStatusBar();
  renderNotifications();
  startWallpaper(document.getElementById('gpu-bg'));
  const notes = ['Initialising GPU compositor…', 'Loading vehicle state…', 'Mounting apps…', 'Perception online.'];
  const fill = document.getElementById('boot-fill'), note = document.getElementById('boot-note');
  for (let i = 0; i <= 4; i++) {
    fill.style.width = (i * 25) + '%';
    if (notes[i - 1]) note.textContent = notes[i - 1];
    await new Promise(r => setTimeout(r, i === 0 ? 120 : 260));
  }
  document.getElementById('boot').classList.add('gone');
  bootDone = true;
  setTimeout(() => document.getElementById('boot').remove(), 600);
  notify('Frontier OS', 'Welcome back, Driver. TrailHawk EV-4 is ready.', 'car', 'vehicle');
  setTimeout(() => { if (S.settings.autoLock) lockScreen(); }, 400);
}

// ---------------- nav bar ----------------
document.getElementById('nav-home').onclick = goHome;
document.getElementById('nav-back').onclick = goBack;
document.getElementById('nav-recents').onclick = () => toggleOverlay('recents');
document.querySelectorAll('[data-open]').forEach(el => el.onclick = () => openApp(el.dataset.open));
document.getElementById('w-clock').onclick = () => openApp('clock');
addEventListener('keydown', e => {
  if (e.key === 'Escape') goBack();
  if (e.code === 'MetaLeft' || e.code === 'MetaRight') { /* reserved */ }
});

// home grid swipe dots (decorative paging affordance)
let dotIdx = 0;
document.getElementById('home-scroll').addEventListener('scroll', e => {
  const el = e.target;
  const idx = clamp(Math.round(el.scrollTop / Math.max(1, el.clientHeight * 0.7)), 0, 2);
  if (idx !== dotIdx) {
    dotIdx = idx;
    document.querySelectorAll('#page-dots span').forEach((s, i) => s.classList.toggle('on', i === idx));
  }
}, { passive: true });

// ---------------- shared dynamics simulation ----------------
// One physics tick feeds Cluster, Audio, Vehicle widgets and Game Centre.
setInterval(() => {
  const t = performance.now() / 1000;
  dyn.pitch = 3.2 + Math.sin(t * 0.35) * 1.6 + (dyn.speed > 5 ? Math.sin(t * 1.7) * 0.5 : 0);
  dyn.roll = -1.4 + Math.cos(t * 0.28) * 1.1;
  dyn.altitude = 3762 + Math.sin(t * 0.05) * 9;
  if (!activeId || activeId !== 'gamecentre') {
    // free-running dynamics when Cluster/Audio drive the car
    if (S.vehicle.engineOn) {
      const thr = dyn.throttle;
      if (dyn.brake > 0) dyn.speed = Math.max(0, dyn.speed - 26);
      else if (thr > 0.02) dyn.speed = clamp(dyn.speed + thr * 21 - dyn.speed * 0.045, 0, 226);
      else dyn.speed = Math.max(0, dyn.speed - dyn.speed * 0.06 - 0.4);
      const gearTop = [0, 52, 92, 132, 172, 212, 240][['P', '1', '2', '3', '4', '5', '6'].indexOf(dyn.gear)] || 52;
      const gIdx = clamp(1 + Math.floor(dyn.speed / 40), 1, 6);
      dyn.gear = dyn.speed < 1 && thr < 0.05 ? 'P' : String(gIdx);
      dyn.rpm = dyn.speed < 1 ? 850 + thr * 4200 : clamp(1300 + (dyn.speed % 40) / 40 * 3800 + thr * 700, 900, 6400);
    } else {
      dyn.rpm = Math.max(0, dyn.rpm - 240);
      dyn.speed = Math.max(0, dyn.speed - dyn.speed * 0.1);
      if (dyn.speed < 1) dyn.gear = 'P';
    }
  }
  dyn.history.push({ rpm: dyn.rpm, speed: dyn.speed });
  if (dyn.history.length > 400) dyn.history.shift();
  if (Math.random() < 0.25) renderStatusMode();
}, 120);

setInterval(renderStatusBar, 10000);

// external changes (Paint / Configurator / Settings / installs)
busOn('paint', renderHomeWidgets);
busOn('config', renderHomeWidgets);
busOn('vehicle', () => { renderHomeWidgets(); renderStatusBar(); });
busOn('settings', () => { renderStatusBar(); drawMiniMap(); });
busOn('installed', () => { renderLauncher(); });

boot();
