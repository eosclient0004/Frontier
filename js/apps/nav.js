// Navigation — canvas street map, destination search, route planning,
// turn-by-turn instructions and a simulated drive. Units follow Settings.
import { S, dyn, save, speedVal, speedUnit, busOn } from '../state.js';
import { icon } from '../icons.js';

// World coordinates in "map units" (0..1000). Routes are Manhattan paths.
const PLACES = [
  { id: 'home', name: 'Home — Benoni', sub: 'Gauteng', x: 140, y: 760, ic: 'home' },
  { id: 'work', name: 'Frontier HQ', sub: 'Midrand', x: 520, y: 300, ic: 'nav' },
  { id: 'quarry', name: 'Koffiefontein Quarry (Trail)', sub: 'Off-road meet point', x: 830, y: 180, ic: 'mountain' },
  { id: 'track', name: 'Apex Circuit', sub: 'Raceway · Pits gate B', x: 760, y: 620, ic: 'flag' },
  { id: 'mall', name: 'Northmead Square', sub: 'Shopping · Parking P2', x: 420, y: 540, ic: 'store' },
  { id: 'lake', name: 'Rynfield Dam', sub: 'Picnic spot', x: 250, y: 430, ic: 'compass' },
];
const START = { x: 140, y: 760 };
const KM_PER_UNIT = 0.055;

function manhattanRoute(a, b) {
  // grid-snapped route: horizontal then vertical (with a mid jog for shape)
  const pts = [{ ...a }];
  const midX = Math.round((a.x + b.x) / 2 / 10) * 10;
  pts.push({ x: midX, y: a.y });
  pts.push({ x: midX, y: b.y });
  pts.push({ ...b });
  return pts;
}
function routeLen(pts) {
  let d = 0;
  for (let i = 1; i < pts.length; i++) d += Math.abs(pts[i].x - pts[i - 1].x) + Math.abs(pts[i].y - pts[i - 1].y);
  return d * KM_PER_UNIT;
}
function turnsFor(pts) {
  const names = ['Head north on Commissioner St', 'Turn right onto Atlas Ave', 'Continue onto R21 highway', 'Turn left onto Quarry Rd', 'Arrive at destination'];
  return pts.slice(1).map((p, i) => ({
    text: i === pts.length - 2 ? 'Arrive at destination' : names[Math.min(i, names.length - 2)],
    dist: Math.round((Math.abs(p.x - pts[i].x) + Math.abs(p.y - pts[i].y)) * KM_PER_UNIT * 10) / 10,
    ic: i === pts.length - 2 ? 'flag' : (i % 2 ? 'turnR' : 'turnL'),
  }));
}

export default function mountNav(root, api) {
  let route = null, dest = null, progress = 0, driving = false, traffic = false, navLastTurnIdx = -1;
  let segLens = [], totalLen = 0;

  root.innerHTML = `
  <div class="nav-layout">
    <div class="nav-side">
      <div style="padding:16px 16px 6px">
        <div class="searchbox" style="max-width:none">${icon('search', 'sm')}<input id="nv-search" placeholder="Search destinations"></div>
      </div>
      <div class="micro" style="padding:10px 18px 4px">Saved places</div>
      <div id="nv-places"></div>
      <div class="divider" style="margin:10px 18px"></div>
      <div id="nv-route-panel" style="padding:0 18px 18px"></div>
    </div>
    <div style="flex:1;display:flex;flex-direction:column;min-width:0;position:relative">
      <canvas id="nav-map"></canvas>
      <div class="row" style="position:absolute;top:14px;right:14px;gap:8px">
        <button class="btn sm" id="nv-traffic">${icon('zap', 'sm')} Traffic</button>
        <button class="btn sm" id="nv-recenter">${icon('compass', 'sm')} Recentre</button>
      </div>
      <div id="nv-banner" style="position:absolute;left:14px;bottom:14px;right:14px;display:none"></div>
    </div>
  </div>`;

  const $ = s => root.querySelector(s);
  const canvas = $('#nav-map'), cx = canvas.getContext('2d');

  function fit() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 1.75);
    const w = Math.max(2, Math.round(r.width * dpr)), h = Math.max(2, Math.round(r.height * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  }
  const toPx = (x, y) => [x / 1000 * canvas.width, y / 1000 * canvas.height];

  function draw() {
    fit();
    const w = canvas.width, h = canvas.height;
    cx.fillStyle = '#070a0c'; cx.fillRect(0, 0, w, h);
    // parks / water
    cx.fillStyle = 'rgba(46,94,63,.35)';
    cx.beginPath(); cx.ellipse(w * 0.68, h * 0.72, w * 0.14, h * 0.12, 0.4, 0, 7); cx.fill();
    cx.fillStyle = 'rgba(39,120,180,.3)';
    cx.beginPath(); cx.ellipse(w * 0.22, h * 0.34, w * 0.1, h * 0.09, -0.3, 0, 7); cx.fill();
    // street grid
    cx.strokeStyle = 'rgba(255,255,255,.13)'; cx.lineWidth = Math.max(2, w * 0.006);
    for (let gx = 0; gx <= 1000; gx += 90) { cx.beginPath(); const [x1] = toPx(gx, 0); cx.moveTo(x1, 0); cx.lineTo(x1 + (gx % 180 ? 14 : -10), h); cx.stroke(); }
    for (let gy = 0; gy <= 1000; gy += 90) { cx.beginPath(); const [, y1] = toPx(0, gy); cx.moveTo(0, y1); cx.lineTo(w, y1 + (gy % 180 ? -8 : 10)); cx.stroke(); }
    // labels
    cx.fillStyle = 'rgba(255,255,255,.4)'; cx.font = `${Math.max(10, w * 0.016)}px sans-serif`;
    cx.fillText('ATLAS AVE', w * 0.42, h * 0.52); cx.fillText('R21 HWY', w * 0.6, h * 0.24); cx.fillText('COMMISSIONER ST', w * 0.08, h * 0.8);
    if (traffic) {
      cx.strokeStyle = '#ff3b47'; cx.lineWidth = Math.max(3, w * 0.008); cx.setLineDash([]);
      cx.beginPath(); let [x1, y1] = toPx(520, 300); cx.moveTo(x1, y1); let [x2, y2] = toPx(660, 300); cx.lineTo(x2, y2); cx.stroke();
      cx.fillStyle = '#ff8a91'; cx.font = `bold ${Math.max(10, w * 0.015)}px sans-serif`; cx.fillText('SLOW', x1 + 6, y1 - 8);
    }
    // route
    if (route) {
      const acc = getComputedStyle(document.documentElement).getPropertyValue('--acc').trim() || '#ff6b1a';
      cx.strokeStyle = 'rgba(255,255,255,.85)'; cx.lineWidth = Math.max(7, w * 0.013); cx.lineJoin = 'round'; cx.lineCap = 'round';
      cx.beginPath();
      route.forEach((p, i) => { const [x, y] = toPx(p.x, p.y); i ? cx.lineTo(x, y) : cx.moveTo(x, y); });
      cx.stroke();
      cx.strokeStyle = acc; cx.lineWidth = Math.max(4, w * 0.008);
      cx.beginPath();
      route.forEach((p, i) => { const [x, y] = toPx(p.x, p.y); i ? cx.lineTo(x, y) : cx.moveTo(x, y); });
      cx.stroke();
      // travelled portion dimmed
      const pos = posAt(progress);
      cx.strokeStyle = 'rgba(255,255,255,.35)'; cx.lineWidth = Math.max(4, w * 0.008);
      cx.beginPath();
      let started = false;
      route.forEach((p, i) => {
        const [x, y] = toPx(p.x, p.y);
        if (!started) { cx.moveTo(x, y); started = true; }
        if (distAlong(p) <= progress) cx.lineTo(x, y); else if (pos) { cx.lineTo(...toPx(pos.x, pos.y)); started = 'done'; }
      });
      cx.stroke();
      // destination pin
      const d = dest, [dx, dy] = toPx(d.x, d.y);
      cx.fillStyle = '#ff2d3f'; cx.beginPath(); cx.arc(dx, dy - 10, Math.max(6, w * 0.012), 0, 7); cx.fill();
      cx.beginPath(); cx.moveTo(dx - 5, dy - 4); cx.lineTo(dx + 5, dy - 4); cx.lineTo(dx, dy + 4); cx.closePath(); cx.fill();
    }
    // places
    PLACES.forEach(p => {
      const [x, y] = toPx(p.x, p.y);
      cx.fillStyle = dest && dest.id === p.id ? '#ff6b1a' : 'rgba(255,255,255,.75)';
      cx.beginPath(); cx.arc(x, y, Math.max(3, w * 0.006), 0, 7); cx.fill();
    });
    // vehicle marker
    const vp = driving && route ? posAt(progress) : START;
    const [vx, vy] = toPx(vp.x, vp.y);
    const ang = route && driving ? headingAt(progress) : -0.6;
    cx.save(); cx.translate(vx, vy); cx.rotate(ang);
    cx.fillStyle = '#fff'; cx.strokeStyle = 'rgba(0,0,0,.4)';
    cx.beginPath(); cx.moveTo(0, -11); cx.lineTo(7, 9); cx.lineTo(-7, 9); cx.closePath(); cx.fill(); cx.stroke();
    cx.restore();
    cx.strokeStyle = 'rgba(255,255,255,.5)'; cx.beginPath(); cx.arc(vx, vy, 15 + Math.sin(performance.now() * 0.004) * 3, 0, 7); cx.stroke();
  }
  function segLengths() {
    segLens = []; totalLen = 0;
    for (let i = 1; i < route.length; i++) {
      const d = Math.abs(route[i].x - route[i - 1].x) + Math.abs(route[i].y - route[i - 1].y);
      segLens.push(d); totalLen += d;
    }
  }
  function distAlong(p) {
    let acc = 0;
    for (let i = 1; i < route.length; i++) {
      if (route[i] === p) return acc + segLens[i - 1];
      acc += segLens[i - 1];
    }
    return acc;
  }
  function posAt(d) {
    let acc = 0;
    for (let i = 1; i < route.length; i++) {
      const seg = segLens[i - 1];
      if (d <= acc + seg) {
        const t = seg ? (d - acc) / seg : 0;
        return { x: route[i - 1].x + (route[i].x - route[i - 1].x) * t, y: route[i - 1].y + (route[i].y - route[i - 1].y) * t };
      }
      acc += seg;
    }
    return { ...route[route.length - 1] };
  }
  function headingAt(d) {
    let acc = 0;
    for (let i = 1; i < route.length; i++) {
      if (d <= acc + segLens[i - 1]) {
        const dx = route[i].x - route[i - 1].x, dy = route[i].y - route[i - 1].y;
        return Math.atan2(dy, dx) + Math.PI / 2;
      }
      acc += segLens[i - 1];
    }
    return 0;
  }

  function renderPlaces(filter = '') {
    const list = PLACES.filter(p => (p.name + p.sub).toLowerCase().includes(filter.toLowerCase()));
    $('#nv-places').innerHTML = list.map(p => `
      <button class="place ${dest && dest.id === p.id ? 'on' : ''}" data-place="${p.id}">
        <span class="pi">${icon(p.ic, 'sm')}</span>
        <span><b>${p.name}</b><span>${p.sub}</span></span>
        ${dest && dest.id === p.id ? '<span class="pill orange" style="margin-left:auto">Route</span>' : ''}
      </button>`).join('') || '<div class="dim" style="padding:10px 18px;font-size:13px">No places found.</div>';
    $('#nv-places').querySelectorAll('[data-place]').forEach(b => b.onclick = () => selectDest(PLACES.find(p => p.id === b.dataset.place)));
  }
  $('#nv-search').oninput = e => renderPlaces(e.target.value);

  function selectDest(p) {
    dest = p; driving = false; progress = 0;
    route = manhattanRoute(START, p); segLengths();
    S.nav.destId = p.id; S.nav.driving = false; save();
    renderPlaces($('#nv-search').value);
    renderRoutePanel();
    api.toast(`Route to ${p.name}`);
  }

  function renderRoutePanel() {
    const panel = $('#nv-route-panel');
    if (!dest || !route) {
      panel.innerHTML = `<div class="micro">Route</div><p class="dim" style="font-size:13px;line-height:1.6;margin-top:8px">Pick a destination to plan a route from your current position.</p>`;
      return;
    }
    const km = routeLen(route);
    const etaMin = Math.max(1, Math.round(km / 42 * 60 * (traffic ? 1.25 : 1)));
    const turns = turnsFor(route);
    panel.innerHTML = `
      <div class="micro acc">Route to ${dest.name}</div>
      <div class="row" style="gap:16px;margin:10px 0 4px">
        <div><div class="num" style="font-size:24px;font-weight:700">${km.toFixed(1)}<span style="font-size:12px;color:var(--dim)"> km</span></div><div class="dim" style="font-size:11px">Distance</div></div>
        <div><div class="num" style="font-size:24px;font-weight:700">${etaMin}<span style="font-size:12px;color:var(--dim)"> min</span></div><div class="dim" style="font-size:11px">ETA ${traffic ? '· traffic' : ''}</div></div>
        <div><div class="num" style="font-size:24px;font-weight:700;color:var(--acc)">${speedVal(42)}<span style="font-size:12px;color:var(--dim)"> ${speedUnit()}</span></div><div class="dim" style="font-size:11px">Cruise</div></div>
      </div>
      <div class="bar" style="margin:8px 0 12px"><span id="nv-prog" style="width:${totalLen ? progress / totalLen * 100 : 0}%"></span></div>
      <div id="nv-turns">${turns.map((t, i) => `<div class="turn ${i === nextTurnIdx() ? 'next' : ''}">${icon(t.ic, 'sm')}<span style="flex:1">${t.text}</span><span class="dim num">${t.dist} km</span></div>`).join('')}</div>
      <div class="row" style="margin-top:14px;gap:9px">
        <button class="btn btn-acc sm" id="nv-go" style="flex:1;justify-content:center">${driving ? 'Pause drive' : progress > 0 ? 'Resume drive' : 'Start drive'}</button>
        <button class="btn sm" id="nv-stop">Cancel</button>
      </div>`;
    $('#nv-go').onclick = () => {
      driving = !driving;
      S.nav.driving = driving; save();
      renderRoutePanel();
      if (driving) api.toast('Navigation started');
    };
    $('#nv-stop').onclick = () => {
      dest = null; route = null; driving = false; progress = 0;
      S.nav.destId = null; S.nav.driving = false; save();
      renderPlaces(); renderRoutePanel(); updateBanner();
    };
  }
  function nextTurnIdx() {
    if (!route || !totalLen) return 0;
    const frac = progress / totalLen;
    return Math.min(route.length - 2, Math.floor(frac * (route.length - 1)));
  }
  function updateBanner() {
    const b = $('#nv-banner');
    if (!dest || !driving) { b.style.display = 'none'; return; }
    const turns = turnsFor(route);
    const i = nextTurnIdx();
    const remainKm = routeLen(route) * (1 - progress / totalLen);
    b.style.display = '';
    b.innerHTML = `<div class="card corners" style="display:flex;align-items:center;gap:14px;background:rgba(8,10,12,.92)">
      <span style="color:var(--acc)">${icon(turns[i].ic, 'lg')}</span>
      <div style="flex:1"><div style="font-size:15px;font-weight:600">${turns[i].text}</div>
      <div class="dim" style="font-size:12px">Then arrive at ${dest.name}</div></div>
      <div style="text-align:right"><div class="num" style="font-size:20px;font-weight:700">${remainKm.toFixed(1)} km</div>
      <div class="dim" style="font-size:11px">remaining</div></div></div>`;
  }

  $('#nv-traffic').onclick = e => {
    traffic = !traffic;
    e.currentTarget.classList.toggle('btn-acc', traffic);
    renderRoutePanel();
    api.toast(traffic ? 'Live traffic on — ETA updated' : 'Live traffic off');
  };
  $('#nv-recenter').onclick = () => api.toast('Map centred on vehicle');

  // restore previous destination
  if (S.nav.destId) {
    const p = PLACES.find(x => x.id === S.nav.destId);
    if (p) { dest = p; route = manhattanRoute(START, p); segLengths(); }
  }
  renderPlaces(); renderRoutePanel();

  let raf = 0, alive = true, last = performance.now();
  function loop(ts) {
    if (!alive) return;
    if (api.isActive()) {
      const dt = Math.min(0.05, (ts - last) / 1000); last = ts;
      if (driving && route && totalLen) {
        const kmh = traffic ? 30 : 42;
        dyn.speed = kmh; dyn.heading = (Math.atan2(Math.sin(headingAt(progress)), Math.cos(headingAt(progress))) * 180 / Math.PI + 360) % 360;
        progress += (kmh / 3.6) / KM_PER_UNIT * dt * 0.55; // map-time acceleration for demo
        if (progress >= totalLen) {
          progress = totalLen; driving = false;
          dyn.speed = 0;
          api.toast(`Arrived at ${dest.name}`); api.notify('Navigation', `You have arrived at ${dest.name}.`);
          renderRoutePanel();
        } else {
          const bar = $('#nv-prog'); if (bar) bar.style.width = (progress / totalLen * 100) + '%';
          updateBanner();
          const ni = nextTurnIdx();
          if (ni !== navLastTurnIdx) { navLastTurnIdx = ni; renderRoutePanel(); }
        }
      }
      draw();
    } else last = ts;
    raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);

  const off = busOn('settings', () => renderRoutePanel());
  api.onKill(() => { alive = false; cancelAnimationFrame(raf); off(); if (driving) dyn.speed = 0; });
}
