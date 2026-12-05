// Store mini-apps: Calculator, Clock, Notes, Weather, Browser — all functional.
import { S, save, clamp } from '../state.js';
import { icon } from '../icons.js';

// ---------------- Calculator ----------------
export function mountCalculator(root, api) {
  root.innerHTML = `<div class="calc-wrap">
    <div class="calc-disp"><div class="expr num" id="calc-expr"></div><div class="val num" id="calc-val">0</div></div>
    <div class="calc-grid" id="calc-grid"></div></div>`;
  const $ = s => root.querySelector(s);
  let expr = '', justEval = false;
  const KEYS = [
    ['C', 'fn'], ['±', 'fn'], ['%', 'fn'], ['÷', 'op'],
    ['7', ''], ['8', ''], ['9', ''], ['×', 'op'],
    ['4', ''], ['5', ''], ['6', ''], ['−', 'op'],
    ['1', ''], ['2', ''], ['3', ''], ['+', 'op'],
    ['0', ''], ['.', ''], ['⌫', 'fn'], ['=', 'eq'],
  ];
  $('#calc-grid').innerHTML = KEYS.map(([k, c]) => `<button class="calc-key ${c}" data-k="${k}">${k}</button>`).join('');
  function show() {
    $('#calc-expr').textContent = expr;
    if (!expr) { $('#calc-val').textContent = '0'; return; }
    const js = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/,/g, '');
    if (/^[0-9+\-*/.() ]+$/.test(js)) {
      try {
        const v = Function('"use strict";return(' + js + ')')();
        $('#calc-val').textContent = typeof v === 'number' && isFinite(v) ? fmt(v) : 'Error';
      } catch (e) { $('#calc-val').textContent = '…'; }
    } else $('#calc-val').textContent = '…';
  }
  const fmt = v => Math.abs(v) >= 1e12 || (v !== 0 && Math.abs(v) < 1e-9) ? v.toExponential(6) : String(Math.round(v * 1e10) / 1e10);
  function press(k) {
    if (k === 'C') { expr = ''; justEval = false; }
    else if (k === '⌫') expr = expr.slice(0, -1);
    else if (k === '=') {
      const js = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
      try { const v = Function('"use strict";return(' + js + ')')(); expr = String(Math.round(v * 1e10) / 1e10); } catch (e) { expr = ''; }
      justEval = true;
    }
    else if (k === '±') expr = expr.startsWith('-(') ? expr.slice(2, -1) : '-(' + expr + ')';
    else if (k === '%') expr += '/100';
    else {
      if (justEval && /[0-9.]/.test(k)) expr = '';
      justEval = false;
      expr += k;
    }
    show();
  }
  $('#calc-grid').querySelectorAll('[data-k]').forEach(b => b.onclick = () => press(b.dataset.k));
  const kd = e => {
    if (!api.isActive()) return;
    if (/^[0-9.]$/.test(e.key)) press(e.key);
    else if (e.key === '+') press('+');
    else if (e.key === '-') press('−');
    else if (e.key === '*') press('×');
    else if (e.key === '/') { e.preventDefault(); press('÷'); }
    else if (e.key === 'Enter' || e.key === '=') press('=');
    else if (e.key === 'Backspace') press('⌫');
    else if (e.key === 'Escape') press('C');
  };
  addEventListener('keydown', kd);
  api.onKill(() => removeEventListener('keydown', kd));
  show();
}

// ---------------- Clock ----------------
const CITIES = [
  ['Johannesburg', 'Africa/Johannesburg'], ['Cape Town', 'Africa/Johannesburg'],
  ['London', 'Europe/London'], ['New York', 'America/New_York'],
  ['Tokyo', 'Asia/Tokyo'], ['Sydney', 'Australia/Sydney'], ['Dubai', 'Asia/Dubai'],
];
export function mountClock(root, api) {
  let tab = 'world', swStart = 0, swElapsed = 0, swRunning = false, laps = [];
  let timMins = 5, timEnd = 0, timRunning = false, timDone = false;
  root.innerHTML = `
  <div style="display:flex;flex-direction:column;height:100%">
    <div class="tabs">
      <button data-t="world" class="on">World clock</button>
      <button data-t="stopwatch">Stopwatch</button>
      <button data-t="timer">Timer</button>
    </div>
    <div id="ck-body" style="flex:1;overflow-y:auto"></div>
  </div>`;
  const $ = s => root.querySelector(s);
  root.querySelectorAll('[data-t]').forEach(b => b.onclick = () => {
    tab = b.dataset.t;
    root.querySelectorAll('[data-t]').forEach(x => x.classList.toggle('on', x === b));
    render();
  });
  const fmtT = ms => {
    const s = ms / 1000, m = Math.floor(s / 60), ss = Math.floor(s % 60), cs = Math.floor((s % 1) * 100);
    return `${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
  };
  function render() {
    const b = $('#ck-body'); if (!b) return;
    if (tab === 'world') {
      b.innerHTML = CITIES.map(([n, tz]) => {
        const t = new Date().toLocaleTimeString([], { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false });
        const d = new Date().toLocaleDateString([], { timeZone: tz, weekday: 'short', day: 'numeric', month: 'short' });
        return `<div class="wx-day"><span class="wd">${n}</span><span class="dim" style="font-size:12px">${d}</span><span class="wt" style="font-size:19px;font-weight:600">${t}</span></div>`;
      }).join('');
    } else if (tab === 'stopwatch') {
      b.innerHTML = `<div class="stopwatch-big num" id="sw-time">${fmtT(swElapsed)}</div>
        <div class="row" style="justify-content:center;gap:10px;padding-bottom:14px">
          <button class="btn btn-acc" id="sw-toggle">${swRunning ? 'Pause' : 'Start'}</button>
          <button class="btn" id="sw-lap" ${swRunning ? '' : 'disabled'}>Lap</button>
          <button class="btn" id="sw-reset">Reset</button>
        </div>
        <div id="sw-laps" style="padding:0 24px 20px">${laps.map((l, i) => `<div class="kv"><span class="k">Lap ${laps.length - i}</span><span class="v num">${fmtT(l)}</span></div>`).join('')}</div>`;
      $('#sw-toggle').onclick = () => {
        if (swRunning) { swElapsed += performance.now() - swStart; swRunning = false; }
        else { swStart = performance.now(); swRunning = true; }
        render();
      };
      $('#sw-lap').onclick = () => { laps.unshift(swElapsed + performance.now() - swStart); render(); };
      $('#sw-reset').onclick = () => { swRunning = false; swElapsed = 0; laps = []; render(); };
    } else {
      const remain = timRunning ? Math.max(0, timEnd - performance.now()) : timMins * 60000;
      b.innerHTML = `<div class="stopwatch-big num" id="tm-time" style="${timDone ? 'color:var(--bad)' : ''}">${fmtT(remain).slice(0, 5)}</div>
        <div class="row" style="justify-content:center;gap:10px;padding-bottom:14px;align-items:center">
          <span class="micro">Minutes</span>
          <button class="btn sm" id="tm-minus">−</button><b class="num" style="font-size:19px;width:34px;text-align:center">${timMins}</b><button class="btn sm" id="tm-plus">+</button>
          <button class="btn btn-acc" id="tm-toggle">${timRunning ? 'Pause' : 'Start'}</button>
          <button class="btn" id="tm-reset">Reset</button>
        </div>
        <p class="dim" style="text-align:center;font-size:12.5px;padding:0 30px">The timer alerts you in the notification shade when it finishes.</p>`;
      $('#tm-minus').onclick = () => { timMins = clamp(timMins - 1, 1, 180); timRunning = false; timDone = false; render(); };
      $('#tm-plus').onclick = () => { timMins = clamp(timMins + 1, 1, 180); timRunning = false; timDone = false; render(); };
      $('#tm-toggle').onclick = () => {
        if (timRunning) { timMins = Math.max(1, Math.round((timEnd - performance.now()) / 60000)); timRunning = false; }
        else { timEnd = performance.now() + timMins * 60000; timRunning = true; timDone = false; }
        render();
      };
      $('#tm-reset').onclick = () => { timRunning = false; timDone = false; render(); };
    }
  }
  let raf = 0, alive = true, lastWorldSec = -1;
  (function loop() {
    if (!alive) return;
    if (api.isActive()) {
      const sec = new Date().getSeconds();
      if (tab === 'world' && sec !== lastWorldSec) { lastWorldSec = sec; render(); }
      else if (tab === 'stopwatch' && swRunning) { const el = $('#sw-time'); if (el) el.textContent = fmtT(swElapsed + performance.now() - swStart); }
      else if (tab === 'timer') {
        const el = $('#tm-time');
        if (timRunning) {
          const remain = timEnd - performance.now();
          if (remain <= 0) {
            timRunning = false; timDone = true;
            api.toast('Timer finished'); api.notify('Clock', 'Your timer has finished.');
            render();
          } else if (el) el.textContent = fmtT(remain).slice(0, 5);
        }
      }
    }
    raf = requestAnimationFrame(loop);
  })();
  render();
  api.onKill(() => { alive = false; cancelAnimationFrame(raf); });
}

// ---------------- Notes ----------------
export function mountNotes(root, api) {
  let editingId = null;
  root.innerHTML = `
  <div style="display:flex;flex-direction:column;height:100%">
    <div class="row" style="padding:14px 18px 4px;justify-content:space-between">
      <span class="dim" style="font-size:12.5px" id="nt-count"></span>
      <button class="btn sm btn-acc" id="nt-new">${icon('plus', 'sm')} New note</button>
    </div>
    <div id="nt-list" style="flex:1;overflow-y:auto"></div>
    <div id="nt-editor" style="display:none;flex-direction:column;gap:10px;padding:16px 18px;flex:1;overflow-y:auto">
      <input class="txt" id="nt-title" placeholder="Title" style="font-size:16px;font-weight:600">
      <textarea class="txt" id="nt-body" placeholder="Write…" style="flex:1;min-height:180px;resize:none;line-height:1.6"></textarea>
      <div class="row" style="gap:9px">
        <button class="btn btn-acc sm" id="nt-save">Save</button>
        <button class="btn sm" id="nt-cancel">Cancel</button>
        <button class="btn sm btn-danger" id="nt-delete" style="margin-left:auto">${icon('trash', 'sm')} Delete</button>
      </div>
    </div>
  </div>`;
  const $ = s => root.querySelector(s);
  const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function renderList() {
    $('#nt-editor').style.display = 'none';
    $('#nt-list').style.display = '';
    $('#nt-count').textContent = `${S.notes.length} note${S.notes.length === 1 ? '' : 's'} · saved on vehicle`;
    $('#nt-list').innerHTML = S.notes.length ? S.notes.map(n => `
      <button class="note-item" data-note="${n.id}"><b>${esc(n.title || 'Untitled')}</b><p>${esc(n.body || 'Empty note')}</p>
      <span class="dim" style="font-size:11px">${new Date(n.ts).toLocaleDateString([], { day: 'numeric', month: 'short' })} · ${new Date(n.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}</span></button>`).join('')
      : '<div class="empty-note" style="margin:18px">No notes yet. Tap “New note”.</div>';
    $('#nt-list').querySelectorAll('[data-note]').forEach(b => b.onclick = () => openEditor(+b.dataset.note));
  }
  function openEditor(id) {
    editingId = id;
    const n = S.notes.find(x => x.id === id);
    $('#nt-list').style.display = 'none';
    const ed = $('#nt-editor'); ed.style.display = 'flex';
    $('#nt-title').value = n ? n.title : '';
    $('#nt-body').value = n ? n.body : '';
    $('#nt-delete').style.display = n ? '' : 'none';
    $('#nt-title').focus();
  }
  $('#nt-new').onclick = () => openEditor(null);
  $('#nt-cancel').onclick = renderList;
  $('#nt-save').onclick = () => {
    const title = $('#nt-title').value.trim(), body = $('#nt-body').value;
    if (editingId) {
      const n = S.notes.find(x => x.id === editingId);
      if (n) { n.title = title; n.body = body; n.ts = Date.now(); }
    } else S.notes.unshift({ id: Date.now(), title, body, ts: Date.now() });
    save(); renderList(); api.toast('Note saved');
  };
  $('#nt-delete').onclick = () => {
    S.notes = S.notes.filter(x => x.id !== editingId);
    save(); renderList(); api.toast('Note deleted');
  };
  renderList();
  api.onKill(() => {});
}

// ---------------- Weather ----------------
const WX_CITIES = ['Johannesburg', 'Cape Town', 'Durban', 'Pretoria', 'London', 'New York'];
const CONDS = [['Sunny', 'sun', 27, 15], ['Partly cloudy', 'weather', 24, 13], ['Cloudy', 'weather', 21, 11], ['Light rain', 'weather', 19, 10], ['Thunderstorms', 'zap', 23, 14]];
function wxSeed(city, day) {
  let h = 0; const s = city + day;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 9973;
  return h;
}
export function mountWeather(root, api) {
  let city = 'Johannesburg';
  root.innerHTML = `
  <div style="display:flex;flex-direction:column;height:100%">
    <div class="row" style="padding:16px 20px 6px;gap:10px;flex-wrap:wrap">
      <select class="sel" id="wx-city">${WX_CITIES.map(c => `<option ${c === city ? 'selected' : ''}>${c}</option>`).join('')}</select>
      <span class="pill cyan">Live simulation</span>
      <span class="dim" style="font-size:12px;margin-left:auto" id="wx-updated"></span>
    </div>
    <div id="wx-body" style="flex:1;overflow-y:auto;padding-bottom:16px"></div>
  </div>`;
  const $ = s => root.querySelector(s);
  function render() {
    const days = Array.from({ length: 7 }, (_, i) => {
      const h = wxSeed(city, i);
      const [cond, ic, baseHi, baseLo] = CONDS[h % CONDS.length];
      const date = new Date(Date.now() + i * 86400000);
      return {
        label: i === 0 ? 'Today' : date.toLocaleDateString([], { weekday: 'short' }),
        date: date.toLocaleDateString([], { day: 'numeric', month: 'short' }),
        cond, ic, hi: baseHi + (h % 5) - 2, lo: baseLo + (h % 4) - 1, rain: cond.includes('rain') || cond.includes('Thunder') ? 40 + h % 50 : h % 15,
      };
    });
    const t = days[0];
    $('#wx-body').innerHTML = `
      <div style="padding:18px 22px 6px;display:flex;gap:22px;align-items:center;flex-wrap:wrap">
        <div>
          <div class="micro acc">${city}</div>
          <div class="num" style="font-size:64px;font-weight:200;line-height:1">${t.hi}°</div>
          <div class="dim" style="font-size:13px">${t.cond} · H ${t.hi}° / L ${t.lo}° · Rain ${t.rain}%</div>
        </div>
        <div style="color:var(--acc)">${icon(t.ic, 'lg')}</div>
        <div class="card" style="flex:1;min-width:210px;padding:13px 16px">
          <div class="micro" style="margin-bottom:8px">Driving conditions</div>
          <div style="font-size:13px;line-height:1.65">${t.rain > 50 ? 'Wet roads expected — consider Sport compound and softer rear damping.' : 'Dry grip available. A good window for a Trail or Sprint session.'}<br><span class="dim">Wind 14 km/h NW · Humidity 48% · UV moderate</span></div>
        </div>
      </div>
      <div style="padding:10px 6px 0">${days.map(d => `
        <div class="wx-day"><span class="wd">${d.label} <span class="dim" style="font-size:11px">${d.date}</span></span>
          <span style="color:var(--acc)">${icon(d.ic, 'sm')}</span><span class="dim" style="font-size:12.5px">${d.cond}</span>
          <span class="wt"><span class="dim">${d.lo}°</span> <b>${d.hi}°</b> <span style="color:var(--cyan);font-size:11.5px">${d.rain}%</span></span></div>`).join('')}</div>`;
    $('#wx-updated').textContent = 'Updated ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  }
  $('#wx-city').onchange = e => { city = e.target.value; render(); };
  render();
  api.onKill(() => {});
}

// ---------------- Browser ----------------
const PAGES = {
  'frontiermotors.example': {
    title: 'Frontier Motors',
    html: `<h1>TrailHawk EV-4</h1><p>Electric trail capability, 3762 ft of attitude. Dual-motor AWD, 80 mm of lift travel and a 254 kPa conscience.</p>
      <div class="web-card"><h2 style="margin-top:0">Configure yours</h2><p>Open the Configurator app on this display to set drivetrain, gearbox and suspension. <a data-go="configurator">Launch Configurator →</a></p></div>
      <h2>From the blog</h2><p><a data-page="apexracing.example">Apex Racing: Inside Sprint GP qualifying</a></p><p><a data-page="traillife.example">Trail Life: The quarry convoy, in photos</a></p>`,
  },
  'apexracing.example': {
    title: 'Apex Racing',
    html: `<h1>Apex Racing News</h1><p>Qualifying for tonight's Sprint GP is under lights. Race Control confirms sector 2 will be wet — drivers are advised to soften rear damping and check pressures.</p>
      <div class="web-card"><h2 style="margin-top:0">Lobby status</h2><p>Rooms fill in under a minute. <a data-go="gamecentre">Open Game Centre →</a></p></div>
      <p><a data-page="frontiermotors.example">← Back to Frontier Motors</a></p>`,
  },
  'traillife.example': {
    title: 'Trail Life',
    html: `<h1>The Quarry Convoy</h1><p>Eight cars, one dusty TrailHawk, zero punctures. Our convoy ran the Koffiefontein loop with Squad 1 on comms the entire way.</p>
      <div class="web-card"><h2 style="margin-top:0">Plan your run</h2><p><a data-go="nav">Open Navigation →</a> and set the quarry as your destination.</p></div>
      <p><a data-page="frontiermotors.example">← Back to Frontier Motors</a></p>`,
  },
};
export function mountBrowser(root, api) {
  let url = 'frontiermotors.example';
  root.innerHTML = `
  <div style="display:flex;flex-direction:column;height:100%">
    <div class="browser-bar">
      <button class="iconbtn" id="bw-back">${icon('arrowL', 'sm')}</button>
      <button class="iconbtn" id="bw-reload">${icon('send', 'sm')}</button>
      <div class="url">${icon('shield', 'sm')}<input id="bw-url" value="${url}"></div>
      <button class="btn sm btn-acc" id="bw-go">Go</button>
    </div>
    <div class="web-page" id="bw-page"></div>
  </div>`;
  const $ = s => root.querySelector(s);
  const histStack = [];
  function render() {
    $('#bw-url').value = url;
    const p = PAGES[url];
    $('#bw-page').innerHTML = p ? p.html : `<h1>Page not found</h1><p>No site at <b>${url}</b> on this demo network. Try:</p><p><a data-page="frontiermotors.example">frontiermotors.example</a> · <a data-page="apexracing.example">apexracing.example</a> · <a data-page="traillife.example">traillife.example</a></p>`;
    $('#bw-page').querySelectorAll('[data-page]').forEach(a => a.onclick = () => navigate(a.dataset.page));
    $('#bw-page').querySelectorAll('[data-go]').forEach(a => a.onclick = () => api.open(a.dataset.go));
  }
  function navigate(u) {
    u = u.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/$/, '');
    if (u !== url) histStack.push(url);
    url = u || 'frontiermotors.example';
    render();
  }
  $('#bw-go').onclick = () => navigate($('#bw-url').value);
  $('#bw-url').addEventListener('keydown', e => { if (e.key === 'Enter') navigate(e.target.value); });
  $('#bw-back').onclick = () => { if (histStack.length) { url = histStack.pop(); render(); } else api.toast('No earlier page'); };
  $('#bw-reload').onclick = () => { render(); api.toast('Page reloaded'); };
  render();
  api.onKill(() => {});
}
