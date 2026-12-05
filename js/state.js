// ============================================================
// Frontier OS — central state (mirrors the C++ "Vehicle HAL" + Settings store)
// In the C++ port this becomes a singleton VehicleState + JSON settings file.
// Every app reads/writes here, so paint/config/settings changes propagate live.
// ============================================================

const KEY = 'frontier-os-v1';

export const ACCENTS = {
  ember:      { name: 'Ember Orange',    main: '#ff6b1a', dim: '#ff8c4a' },
  perception: { name: 'Perception Cyan', main: '#27c9ee', dim: '#6fd8f5' },
  alert:      { name: 'Alert Red',       main: '#ff2d3f', dim: '#ff6b78' },
  volt:       { name: 'Volt',            main: '#b8e62e', dim: '#d2f06a' },
  violet:     { name: 'Ion Violet',      main: '#9b7bff', dim: '#bda6ff' },
};

export const ROSTER = [
  { id:'you',   name:'You (Driver)', handle:'@you',        car:'TrailHawk EV-4', level:24, hue:28,  status:'online'  },
  { id:'kabelo',name:'Kabelo M.',    handle:'@kb_trail',   car:'Dune Runner X',  level:31, hue:205, status:'racing'  },
  { id:'naledi',name:'Naledi K.',    handle:'@naledi_z',   car:'Volt Striker',   level:28, hue:330, status:'online'  },
  { id:'pieter',name:'Pieter v.d. Berg', handle:'@pvdb',   car:'Atlas 4×4',      level:19, hue:150, status:'lobby'   },
  { id:'aisha', name:'Aisha R.',     handle:'@aisha.r',    car:'Night Circuit',  level:35, hue:262, status:'online'  },
  { id:'thandi',name:'Thandiwe N.',  handle:'@thandi',     car:'TrailHawk EV-4', level:22, hue:14,  status:'racing'  },
  { id:'johan', name:'Johan S.',     handle:'@johan_s',    car:'Atlas 4×4',      level:17, hue:190, status:'online'  },
  { id:'zanele',name:'Zanele D.',    handle:'@zanele_d',   car:'Volt Striker',   level:26, hue:96,  status:'lobby'   },
];

const defaults = () => ({
  settings: {
    accent: 'ember', fontScale: 1, font: 'Roboto', brightness: 1,
    wallpaper: 'contour', speedUnit: 'kmh', pressUnit: 'kpa', tempUnit: 'c',
    masterVol: 0.8, dnd: false, wifi: true, bt: true, animations: true,
    autoLock: true, haptics: true,
  },
  paint: {
    color: '#dfe3e6', finish: 'gloss', preset: 'Lunar White',
    twoTone: true, roofColor: '#14171b', stripe: 'sweep', wheel: '#22262d',
  },
  config: {
    drive: 'AWD', torqueFront: 50, gearbox: 'AUTO',
    rideHeight: 20, stiffness: 55, steer: 14, compound: 'Sport',
    pressF: 254, pressR: 248, mode: 'TRAIL',
  },
  vehicle: { locked: true, hood: false, tailgate: false, engineOn: false, rws: 'AUTO' },
  audio: { profile: 'sport', engine: 70, exhaust: 65, intake: 40, wind: 30, tires: 45, horn: 70 },
  nav: { destId: null, driving: false },
  installed: ['calculator', 'notes'],
  presets: [
    { name: 'Desert Crawler', cfg: { drive:'AWD', torqueFront:50, gearbox:'AUTO', rideHeight:65, stiffness:35, steer:16, compound:'Trail', pressF:240, pressR:236, mode:'TRAIL' } },
    { name: 'Tarmac Attack',  cfg: { drive:'RWD', torqueFront:0,  gearbox:'MANUAL', rideHeight:-25, stiffness:85, steer:11, compound:'Race', pressF:268, pressR:272, mode:'SPORT' } },
  ],
  notes: [
    { id: 1, title: 'Trail checklist', body: 'Check tyre pressures before leaving Benoni.\nSpare strap in the bed. Comms channel 2 for the convoy.', ts: Date.now() - 86400000 },
    { id: 2, title: 'Setup idea', body: 'Try softer rear stiffness with the new Trail compound for the quarry run.', ts: Date.now() - 172800000 },
  ],
  feedLiked: [], feedPosts: null, feedComments: {},
  radioMuted: [], radioLogs: {}, radioChannel: 'lobby',
  gcReady: false, gcMode: 'sprint',
  storeInstalledAt: {},
});

// ---- tiny event bus -------------------------------------------------------
const bus = new Map();
export const busOn = (ev, fn) => {
  if (!bus.has(ev)) bus.set(ev, new Set());
  bus.get(ev).add(fn);
  return () => bus.get(ev)?.delete(fn);
};
export const busEmit = (ev, data) => bus.get(ev)?.forEach(f => { try { f(data); } catch (e) { console.error(e); } });

// ---- load / save ----------------------------------------------------------
export const S = defaults();
try {
  const raw = localStorage.getItem(KEY);
  if (raw) {
    const saved = JSON.parse(raw);
    for (const k of Object.keys(S)) if (saved[k] !== undefined) S[k] = saved[k];
    // deep-merge nested objects so new keys always exist
    const d = defaults();
    for (const k of ['settings', 'paint', 'config', 'vehicle', 'audio', 'nav'])
      S[k] = { ...d[k], ...(saved[k] || {}) };
  }
} catch (e) { /* fresh start */ }

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* quota */ }
}
export function resetAll() { localStorage.removeItem(KEY); location.reload(); }

// ---- live vehicle dynamics (not persisted) --------------------------------
export const dyn = {
  rpm: 0, speed: 0, throttle: 0, brake: 0, steer: 0, gear: 'P',
  heading: 117, pitch: 3.2, roll: -1.4, altitude: 3762, torqueF: 0, torqueR: 0,
  history: [], // {rpm, speed} samples for Telemetry Pro
};

// ---- unit helpers ---------------------------------------------------------
export const speedVal = kmh => S.settings.speedUnit === 'mph' ? Math.round(kmh * 0.621371) : Math.round(kmh);
export const speedUnit = () => S.settings.speedUnit === 'mph' ? 'mph' : 'km/h';
export const pressVal = kpa => {
  const u = S.settings.pressUnit;
  if (u === 'psi') return Math.round(kpa * 0.145038);
  if (u === 'bar') return (kpa / 100).toFixed(2);
  return Math.round(kpa);
};
export const pressUnit = () => S.settings.pressUnit === 'psi' ? 'psi' : S.settings.pressUnit === 'bar' ? 'bar' : 'kPa';
export const fmtPress = kpa => `${pressVal(kpa)} ${pressUnit()}`;
export const fmtSpeed = kmh => `${speedVal(kmh)} ${speedUnit()}`;

// ---- derived vehicle stats (shared by Configurator / Cluster / Game) -----
export function derivedStats(cfg = S.config) {
  const driveBase = { FWD: { h: 68, t: 62, p: 0 }, RWD: { h: 84, t: 58, p: 100 }, AWD: { h: 79, t: 86, p: cfg.torqueFront } }[cfg.drive];
  const comp = { Eco: 4, Sport: 0, Trail: -3, Race: 3 }[cfg.compound] ?? 0;
  const handling = clamp(Math.round(driveBase.h + (cfg.stiffness - 55) * 0.22 - cfg.rideHeight * 0.08 + comp - (cfg.steer - 14) * 0.4), 5, 99);
  const comfort  = clamp(Math.round(100 - cfg.stiffness * 0.62 - Math.abs(cfg.rideHeight) * 0.18), 5, 99);
  const traction = clamp(Math.round(driveBase.t + (cfg.compound === 'Trail' ? 14 : cfg.compound === 'Race' ? 6 : 0) + (cfg.drive === 'AWD' ? 6 : 0)), 5, 99);
  const accel    = clamp(Math.round(62 + (cfg.mode === 'SPORT' ? 22 : cfg.mode === 'ECO' ? -14 : 6) + (cfg.compound === 'Race' ? 6 : 0)), 5, 99);
  const topSpeed = Math.round(178 + (cfg.mode === 'SPORT' ? 22 : 0) + (cfg.rideHeight > 40 ? -14 : 0) + (cfg.compound === 'Eco' ? 6 : 0));
  return { handling, comfort, traction, accel, topSpeed, torqueFrontPct: driveBase.p, torqueRearPct: 100 - driveBase.p };
}
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;

// ---- settings application (CSS vars + shell) ------------------------------
export function applySettings() {
  const st = S.settings, root = document.documentElement.style;
  const a = ACCENTS[st.accent] || ACCENTS.ember;
  root.setProperty('--acc', a.main);
  root.setProperty('--acc-dim', a.dim);
  root.setProperty('--acc-soft', a.main + '29');
  root.setProperty('--font', st.font === 'Mono' ? "'JetBrains Mono',ui-monospace,monospace"
    : st.font === 'Inter' ? "'Inter',system-ui,sans-serif"
    : st.font === 'Serif' ? "Georgia,'Times New Roman',serif"
    : "'Roboto',system-ui,sans-serif");
  document.body.style.fontSize = (15 * st.fontScale) + 'px';
  document.body.classList.toggle('anim-on', st.animations);
  document.getElementById('device').dataset.wallpaper = st.wallpaper;
  document.getElementById('brightness-veil').style.opacity = String(1 - st.brightness);
  busEmit('settings');
}

export const avatarStyle = p => `background:linear-gradient(135deg,hsl(${p.hue} 65% 52%),hsl(${(p.hue + 40) % 360} 70% 38%))`;
export const initials = name => name.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?';
export const nowTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
