// Settings — OS preferences: theme, fonts, wallpaper, units, sound, system.
// Everything applies live to the whole shell (and persists).
import { S, ACCENTS, save, applySettings, resetAll } from '../state.js';
import { gpuInfo } from '../webgpu.js';
import { icon } from '../icons.js';

const WALLPAPERS = [
  ['contour', 'Terrain', 'linear-gradient(140deg,#18222a,#050708 70%)'],
  ['grid', 'Grid', 'linear-gradient(rgba(255,255,255,.15) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.15) 1px,transparent 1px),#0a0e12'],
  ['carbon', 'Carbon', 'repeating-linear-gradient(45deg,#14181d 0 6px,#0a0c0e 6px 12px)'],
  ['solid', 'Solid', 'radial-gradient(circle at 50% 30%,#151a1f,#040506)'],
];

export default function mountSettings(root, api) {
  let page = 'display';
  const PAGES = [
    ['display', 'Display', 'sun'],
    ['sound', 'Sound', 'audio'],
    ['vehicle', 'Vehicle units', 'gauge'],
    ['apps', 'Apps & storage', 'grid'],
    ['system', 'System', 'gear'],
    ['about', 'About', 'info'],
  ];

  root.innerHTML = `
  <div class="set-layout">
    <div class="set-nav">
      ${PAGES.map(([id, n, ic]) => `<button data-page="${id}" class="${id === page ? 'on' : ''}">${icon(ic, 'sm')} ${n}</button>`).join('')}
    </div>
    <div class="set-pane" id="set-pane"></div>
  </div>`;

  const $ = s => root.querySelector(s);
  const paintRange = el => { const p = (el.value - el.min) / (el.max - el.min) * 100; el.style.setProperty('--p', p + '%'); };
  const toggle = (id, on) => `<button class="sw ${on ? 'on' : ''}" data-toggle="${id}"></button>`;
  const row = (t, d, right) => `<div class="set-row"><div class="grow"><div class="t">${t}</div><div class="d">${d}</div></div>${right}</div>`;

  function wireToggles() {
    root.querySelectorAll('[data-toggle]').forEach(sw => sw.onclick = () => {
      const k = sw.dataset.toggle;
      S.settings[k] = !S.settings[k]; save(); applySettings();
      sw.classList.toggle('on', S.settings[k]);
      api.toast(`${k === 'wifi' ? 'Wi-Fi' : k === 'bt' ? 'Bluetooth' : k === 'dnd' ? 'Do not disturb' : k === 'animations' ? 'Animations' : k === 'autoLock' ? 'Auto-lock' : 'Haptics'} ${S.settings[k] ? 'on' : 'off'}`);
      render();
    });
  }

  function render() {
    root.querySelectorAll('[data-page]').forEach(b => b.classList.toggle('on', b.dataset.page === page));
    const st = S.settings, pane = $('#set-pane');
    if (page === 'display') {
      pane.innerHTML = `
        <h2>Display</h2><p class="sub">Theme, wallpaper, brightness and text — applied across the whole OS instantly.</p>
        <div class="micro acc" style="margin-bottom:4px">Accent theme</div>
        <div class="swatch-grid">${Object.entries(ACCENTS).map(([k, a]) =>
          `<button class="swatch ${st.accent === k ? 'on' : ''}" data-accent="${k}" title="${a.name}" style="background:linear-gradient(145deg,${a.main},${a.dim})"></button>`).join('')}</div>
        <div class="dim" style="font-size:12.5px;margin-bottom:14px">Active: <b style="color:var(--txt)">${ACCENTS[st.accent].name}</b> — drives the accent everywhere, including the WebGPU wallpaper and perception shader.</div>
        <div class="micro acc" style="margin-bottom:10px">Wallpaper</div>
        <div class="row" style="flex-wrap:wrap;gap:12px;margin-bottom:18px">${WALLPAPERS.map(([id, n, bg]) =>
          `<button class="wp-card ${st.wallpaper === id ? 'on' : ''}" data-wp="${id}" style="background:${bg}"><span>${n}</span></button>`).join('')}</div>
        ${row('Brightness', 'Dims the whole display compositor.', `<span class="num dim" id="set-bright-lab" style="width:44px;text-align:right">${Math.round(st.brightness * 100)}%</span>`)}
        <div style="padding:0 2px 10px"><input type="range" id="set-bright" min="35" max="100" value="${Math.round(st.brightness * 100)}" style="width:100%"></div>
        ${row('Font', 'Typeface used by the OS shell and every app.', `<select class="sel" id="set-font">${['Roboto', 'Inter', 'Mono', 'Serif'].map(f => `<option ${st.font === f ? 'selected' : ''}>${f}</option>`).join('')}</select>`)}
        ${row('Text size', 'Scales interface text from 80% to 140%.', `<span class="num dim" id="set-font-lab" style="width:44px;text-align:right">${Math.round(st.fontScale * 100)}%</span>`)}
        <div style="padding:0 2px 10px"><input type="range" id="set-fontscale" min="80" max="140" value="${Math.round(st.fontScale * 100)}" style="width:100%"></div>
        ${row('Animations', 'Window transitions and motion effects.', toggle('animations', st.animations))}
        ${row('Haptics', 'Subtle vibration feedback on touch targets.', toggle('haptics', st.haptics))}`;
      pane.querySelectorAll('[data-accent]').forEach(b => b.onclick = () => { st.accent = b.dataset.accent; save(); applySettings(); render(); api.toast('Theme — ' + ACCENTS[st.accent].name); });
      pane.querySelectorAll('[data-wp]').forEach(b => b.onclick = () => { st.wallpaper = b.dataset.wp; save(); applySettings(); render(); });
      const br = $('#set-bright'); paintRange(br);
      br.oninput = () => { paintRange(br); st.brightness = br.value / 100; save(); applySettings(); const lab = pane.querySelector('#set-bright-lab'); if (lab) lab.textContent = br.value + '%'; };
      const fs = $('#set-fontscale'); paintRange(fs);
      fs.oninput = () => { paintRange(fs); st.fontScale = fs.value / 100; save(); applySettings(); const lab = pane.querySelector('#set-font-lab'); if (lab) lab.textContent = fs.value + '%'; };
      fs.onchange = () => render();
      $('#set-font').onchange = e => { st.font = e.target.value; save(); applySettings(); };
    }
    else if (page === 'sound') {
      pane.innerHTML = `
        <h2>Sound</h2><p class="sub">Vehicle sound system. Detailed sources live in the Audio app.</p>
        ${row('Master volume', 'Overall vehicle audio level.', `<span class="num dim" style="width:44px;text-align:right">${Math.round(st.masterVol * 100)}%</span>`)}
        <div style="padding:0 2px 10px"><input type="range" id="set-vol" min="0" max="100" value="${Math.round(st.masterVol * 100)}" style="width:100%"></div>
        ${row('Wi-Fi', 'Connects vehicle services and Play Store.', toggle('wifi', st.wifi))}
        ${row('Bluetooth', 'Hands-free and device pairing.', toggle('bt', st.bt))}
        ${row('Do not disturb', 'Silences Radio/Comms indicators and notification toasts.', toggle('dnd', st.dnd))}
        <div class="row" style="margin-top:18px"><button class="btn sm" id="set-open-audio">${icon('audio', 'sm')} Open Audio app</button></div>`;
      const v = $('#set-vol'); paintRange(v);
      v.oninput = () => { paintRange(v); st.masterVol = v.value / 100; save(); applySettings(); };
      v.onchange = () => render();
      $('#set-open-audio').onclick = () => api.open('audio');
    }
    else if (page === 'vehicle') {
      pane.innerHTML = `
        <h2>Vehicle units</h2><p class="sub">Used by Cluster, Vehicle widgets, Navigation and Game Centre.</p>
        ${row('Speed', 'Kilometres or miles per hour.', `<div class="seg" id="set-speedunit"><button data-v="kmh" class="${st.speedUnit === 'kmh' ? 'on' : ''}">km/h</button><button data-v="mph" class="${st.speedUnit === 'mph' ? 'on' : ''}">mph</button></div>`)}
        ${row('Tyre pressure', 'kPa (SA standard), psi or bar.', `<div class="seg" id="set-pressunit"><button data-v="kpa" class="${st.pressUnit === 'kpa' ? 'on' : ''}">kPa</button><button data-v="psi" class="${st.pressUnit === 'psi' ? 'on' : ''}">psi</button><button data-v="bar" class="${st.pressUnit === 'bar' ? 'on' : ''}">bar</button></div>`)}
        ${row('Temperature', 'Cabin and ambient readouts.', `<div class="seg" id="set-tempunit"><button data-v="c" class="${st.tempUnit === 'c' ? 'on' : ''}">°C</button><button data-v="f" class="${st.tempUnit === 'f' ? 'on' : ''}">°F</button></div>`)}
        <div class="divider"></div>
        <div class="kv"><span class="k">Current setup</span><span class="v">${S.config.drive} · ${S.config.gearbox} · ${S.config.mode}</span></div>
        <div class="kv"><span class="k">Tyre pressures</span><span class="v num" id="set-press-live"></span></div>
        <div class="row" style="margin-top:16px"><button class="btn sm" id="set-open-cfg">${icon('sliders', 'sm')} Open Configurator</button></div>`;
      const segWire = (id, key) => pane.querySelectorAll(`#${id} button`).forEach(b => b.onclick = () => { st[key] = b.dataset.v; save(); applySettings(); render(); });
      segWire('set-speedunit', 'speedUnit'); segWire('set-pressunit', 'pressUnit'); segWire('set-tempunit', 'tempUnit');
      $('#set-open-cfg').onclick = () => api.open('configurator');
      import('../state.js').then(m => { const el = $('#set-press-live'); if (el) el.textContent = `${m.fmtPress(S.config.pressF)} / ${m.fmtPress(S.config.pressR)}`; });
    }
    else if (page === 'apps') {
      const used = (localStorage.getItem('frontier-os-v1') || '').length;
      const kb = Math.max(1, Math.round(used / 102.4) / 10);
      pane.innerHTML = `
        <h2>Apps & storage</h2><p class="sub">Installed apps appear on the home screen and in the drawer.</p>
        <div class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between"><span style="font-size:13.5px">Internal storage</span><b class="num">${kb} KB used</b></div>
          <div class="bar" style="margin-top:10px"><span style="width:${clampPct(kb)}%"></span></div>
          <div class="dim" style="font-size:11.5px;margin-top:7px">OS state, paint, setups, notes and feed activity.</div>
        </div>
        <div id="set-apps"></div>`;
      const core = [['gamecentre', 'Game Centre'], ['playstore', 'Play Store'], ['feed', 'Feed'], ['nav', 'Navigation'], ['configurator', 'Configurator'], ['paint', 'Paint Studio'], ['audio', 'Audio'], ['radio', 'Radio / Comms'], ['cluster', 'Cluster'], ['vehicle', 'Vehicle'], ['camera', 'Camera'], ['settings', 'Settings']];
      const extra = S.installed.map(id => [id, id[0].toUpperCase() + id.slice(1)]);
      pane.querySelector('#set-apps').innerHTML =
        core.map(([id, n]) => `<div class="kv"><span class="k">${n}</span><span class="pill grey">System</span></div>`).join('') +
        extra.map(([id, n]) => `<div class="kv"><span class="k">${n}</span><span class="pill green">Installed</span></div>`).join('');
    }
    else if (page === 'system') {
      pane.innerHTML = `
        <h2>System</h2><p class="sub">Shell behaviour and maintenance.</p>
        ${row('Auto-lock', 'Lock the display when the vehicle is parked and idle.', toggle('autoLock', st.autoLock))}
        ${row('Reset Frontier OS', 'Clear all settings, paint, setups, notes and installed apps, then reboot.', `<button class="btn sm btn-danger" id="set-reset">Reset…</button>`)}
        <div class="divider"></div>
        <div class="micro" style="margin-bottom:8px">Quick actions</div>
        <div class="row" style="flex-wrap:wrap;gap:9px">
          <button class="btn sm" id="set-lock-now">${icon('lock', 'sm')} Lock display now</button>
          <button class="btn sm" id="set-home">${icon('home', 'sm')} Go home</button>
        </div>`;
      $('#set-reset').onclick = () => { if (confirm('Reset Frontier OS to factory defaults?')) resetAll(); };
      $('#set-lock-now').onclick = () => api.lock();
      $('#set-home').onclick = () => api.goHome();
    }
    else {
      pane.innerHTML = `
        <h2>About Frontier OS</h2><p class="sub">Vehicle HMI · Android-style shell</p>
        <div class="kv"><span class="k">Version</span><span class="v">Frontier OS 1.0.0 (WebGPU build)</span></div>
        <div class="kv"><span class="k">Vehicle</span><span class="v">TrailHawk EV-4</span></div>
        <div class="kv"><span class="k">Render backend</span><span class="v" id="set-gpu">${gpuInfo.supported ? 'WebGPU · ' + gpuInfo.adapter : 'Canvas 2D fallback'}</span></div>
        <div class="kv"><span class="k">Compositor</span><span class="v">WGSL fullscreen passes (wallpaper, perception)</span></div>
        <div class="kv"><span class="k">Port path</span><span class="v">HTML/JS modules → C++ (wgpu + SDL/ImGui)</span></div>
        <div class="card" style="margin-top:18px">
          <div class="micro acc" style="margin-bottom:8px">Architecture</div>
          <p class="dim" style="font-size:13px;line-height:1.65">One shared <b style="color:var(--txt)">VehicleState</b> feeds every app — paint, drivetrain, gearbox and units change everywhere at once. The window manager mirrors Android: launcher, app drawer, recents, back/home, notification shade and quick settings.</p>
        </div>`;
    }
    wireToggles();
  }
  const clampPct = kb => Math.min(96, 4 + kb * 0.4);

  root.querySelectorAll('[data-page]').forEach(b => b.onclick = () => { page = b.dataset.page; render(); });
  render();
  api.onKill(() => {});
}
