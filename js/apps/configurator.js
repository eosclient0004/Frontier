// Configurator — drivetrain, gearbox, suspension, steering, tyres, presets.
// All values are live: they drive the Cluster, Audio shift points and Game handling.
import { S, dyn, save, busEmit, derivedStats, clamp, fmtPress, busOn } from '../state.js';
import { carSide, carTop } from '../car.js';
import { icon } from '../icons.js';

const DRIVES = {
  FWD: ['100% front', 'Efficient, predictable turn-in'],
  RWD: ['100% rear', 'Balanced, playful, drift-ready'],
  AWD: ['Split axle', 'Maximum traction in all modes'],
};
const GEARBOXES = [['AUTO', 'Automatic'], ['MANUAL', 'Manual H-gate'], ['DCT', 'Dual-clutch']];
const MODES = ['ECO', 'NORMAL', 'SPORT', 'TRAIL', 'ROCK'];
const COMPOUNDS = ['Eco', 'Sport', 'Trail', 'Race'];

export default function mountConfigurator(root, api) {
  const cfg = S.config;
  const sections = [
    ['zap', 'Drivetrain & gearbox', 'cfg-drive'],
    ['susp', 'Suspension', 'cfg-susp'],
    ['steer', 'Steering & tyres', 'cfg-steer'],
    ['gauge', 'Drive mode', 'cfg-mode'],
  ];

  root.innerHTML = `
  <div class="studio-layout">
    <div class="studio-stage">
      <div style="align-self:flex-start;width:100%">
        <div class="micro acc">Live preview</div>
        <div class="row" style="justify-content:space-between;align-items:baseline">
          <div style="font-size:19px;font-weight:700">TrailHawk EV-4</div>
          <div class="pill orange num" id="cfg-summary"></div>
        </div>
      </div>
      <div class="stage-car" id="cfg-side"></div>
      <div class="stage-top" id="cfg-top" style="height:150px"></div>
      <div style="width:min(520px,94%)" id="cfg-stats"></div>
    </div>
    <div class="studio-panel">
      ${sections.map(([ic, t, id], i) => `
      <div class="cfg-sec ${i === 0 ? 'open' : ''}" id="${id}">
        <button data-sec="${id}">${icon(ic)} ${t} <span class="chev">${icon('chevD', 'sm')}</span></button>
        <div class="cfg-body" id="${id}-body"></div>
      </div>`).join('')}
      <h3 style="margin-top:22px">Setup presets</h3>
      <div id="cfg-presets"></div>
      <div class="row">
        <input class="txt" id="cfg-preset-name" placeholder="Preset name…" style="flex:1">
        <button class="btn sm btn-acc" id="cfg-save-preset">Save</button>
      </div>
      <p class="dim" style="font-size:11.5px;line-height:1.55;margin-top:12px">Changes apply immediately to the shared vehicle state — watch the Cluster gear indicator, Audio shift points and Game Centre handling react.</p>
    </div>
  </div>`;

  const $ = s => root.querySelector(s);
  const paintRange = el => { const p = (el.value - el.min) / (el.max - el.min) * 100; el.style.setProperty('--p', p + '%'); };

  function sliderRow(id, label, min, max, val, unit, hint) {
    return `<div class="slider-row"><div class="sr-head"><span>${label}</span><b class="num" id="${id}-v">${val}${unit}</b></div>
      <input type="range" id="${id}" min="${min}" max="${max}" value="${val}">
      ${hint ? `<div class="sr-hint">${hint}</div>` : ''}</div>`;
  }

  function renderBodies() {
    // drivetrain
    $('#cfg-drive-body').innerHTML = `
      <div class="drive-cards">
        ${Object.entries(DRIVES).map(([k, [s]]) => `
        <button class="drive-card ${cfg.drive === k ? 'on' : ''}" data-drive="${k}">
          <svg viewBox="0 0 48 48" fill="none" stroke="${cfg.drive === k ? 'var(--acc)' : '#8b959e'}" stroke-width="2">
            <rect x="13" y="6" width="22" height="36" rx="7"/>
            <circle cx="13" cy="14" r="3.4" fill="${k !== 'RWD' ? 'var(--acc)' : 'none'}" stroke="${k !== 'RWD' ? 'var(--acc)' : '#8b959e'}"/>
            <circle cx="35" cy="14" r="3.4" fill="${k !== 'RWD' ? 'var(--acc)' : 'none'}" stroke="${k !== 'RWD' ? 'var(--acc)' : '#8b959e'}"/>
            <circle cx="13" cy="34" r="3.4" fill="${k !== 'FWD' ? 'var(--cyan)' : 'none'}" stroke="${k !== 'FWD' ? 'var(--cyan)' : '#8b959e'}"/>
            <circle cx="35" cy="34" r="3.4" fill="${k !== 'FWD' ? 'var(--cyan)' : 'none'}" stroke="${k !== 'FWD' ? 'var(--cyan)' : '#8b959e'}"/>
          </svg><b>${k}</b><span>${s}</span>
        </button>`).join('')}
      </div>
      <div class="slider-row" id="cfg-torque-row" style="${cfg.drive === 'AWD' ? '' : 'display:none'}">
        <div class="sr-head"><span>Torque split (front)</span><b class="num" id="cfg-torque-v">${cfg.torqueFront}%</b></div>
        <input type="range" id="cfg-torque" min="15" max="85" value="${cfg.torqueFront}" style="width:100%">
        <div class="torque-bar"><div class="f" id="cfg-tf" style="width:${cfg.torqueFront}%"></div><div class="r" id="cfg-tr" style="width:${100 - cfg.torqueFront}%"></div></div>
        <div class="sr-hint">Front (orange) / Rear (cyan) axle torque distribution.</div>
      </div>
      <div class="micro" style="margin:16px 0 8px">Gearbox</div>
      <div class="seg" id="cfg-gearbox">${GEARBOXES.map(([v, n]) => `<button data-v="${v}" class="${cfg.gearbox === v ? 'on' : ''}">${n}</button>`).join('')}</div>
      <div class="sr-hint" id="cfg-gearbox-hint" style="margin-top:8px">${cfg.gearbox === 'MANUAL' ? 'Manual: shift yourself in Game Centre with E / Q or the SHIFT button. Over-revving costs time.' : 'Automatic gear selection. Shift points follow the drive mode.'}</div>`;
    $('#cfg-drive-body').querySelectorAll('[data-drive]').forEach(b => b.onclick = () => {
      cfg.drive = b.dataset.drive;
      if (cfg.drive === 'FWD') cfg.torqueFront = 100; else if (cfg.drive === 'RWD') cfg.torqueFront = 0; else if (cfg.torqueFront === 0 || cfg.torqueFront === 100) cfg.torqueFront = 50;
      commit(); renderBodies(); renderPreview();
    });
    const tq = $('#cfg-torque');
    if (tq) { paintRange(tq); tq.oninput = () => { paintRange(tq); cfg.torqueFront = +tq.value; $('#cfg-torque-v').textContent = tq.value + '%'; $('#cfg-tf').style.width = tq.value + '%'; $('#cfg-tr').style.width = (100 - tq.value) + '%'; commit(false); renderStats(); }; tq.onchange = () => renderPreview(); }
    $('#cfg-gearbox').querySelectorAll('button').forEach(b => b.onclick = () => { cfg.gearbox = b.dataset.v; commit(); renderBodies(); renderPreview(); });

    // suspension
    $('#cfg-susp-body').innerHTML =
      sliderRow('cfg-ride', 'Ride height', -40, 80, cfg.rideHeight, ' mm', 'Negative = lowered stance, positive = trail lift. Watch the body rise in the preview.') +
      sliderRow('cfg-stiff', 'Damper stiffness', 0, 100, cfg.stiffness, '%', 'Stiffer sharpens handling but costs comfort (and composure over jumps in-game).');
    const ride = $('#cfg-ride'), stiff = $('#cfg-stiff');
    [ride, stiff].forEach(paintRange);
    ride.oninput = () => { paintRange(ride); cfg.rideHeight = +ride.value; $('#cfg-ride-v').textContent = ride.value + ' mm'; commit(false); renderPreview(); renderStats(); };
    ride.onchange = () => commit();
    stiff.oninput = () => { paintRange(stiff); cfg.stiffness = +stiff.value; $('#cfg-stiff-v').textContent = stiff.value + '%'; commit(false); renderStats(); };
    stiff.onchange = () => commit();

    // steering & tyres
    $('#cfg-steer-body').innerHTML =
      sliderRow('cfg-steeratio', 'Steering ratio', 9, 20, cfg.steer, ':1', 'Lower = quicker steering. Affects Cluster steer feel and in-game turn rate.') +
      `<div class="micro" style="margin:16px 0 8px">Tyre compound</div>
       <div class="seg" id="cfg-compound">${COMPOUNDS.map(c => `<button data-v="${c}" class="${cfg.compound === c ? 'on' : ''}">${c}</button>`).join('')}</div>` +
      sliderRow('cfg-pressf', 'Front pressure', 180, 320, cfg.pressF, '', '') +
      sliderRow('cfg-pressr', 'Rear pressure', 180, 320, cfg.pressR, '', '');
    const sr = $('#cfg-steeratio'), pf = $('#cfg-pressf'), pr = $('#cfg-pressr');
    [sr, pf, pr].forEach(paintRange);
    sr.oninput = () => { paintRange(sr); cfg.steer = +sr.value; $('#cfg-steeratio-v').textContent = sr.value + ':1'; commit(false); renderStats(); };
    sr.onchange = () => commit();
    const pressHint = el => {
      const v = +el.value, bad = v < 220 || v > 295;
      el.parentElement.querySelector('.sr-head b').innerHTML = fmtPress(v) + (bad ? ' <span class="bad">▲</span>' : '');
      el.parentElement.querySelector('.sr-head b').style.color = bad ? 'var(--bad)' : '';
    };
    pf.oninput = () => { paintRange(pf); cfg.pressF = +pf.value; pressHint(pf); commit(false); renderStats(); };
    pf.onchange = () => { commit(); renderBodies(); };
    pr.oninput = () => { paintRange(pr); cfg.pressR = +pr.value; pressHint(pr); commit(false); renderStats(); };
    pr.onchange = () => { commit(); renderBodies(); };
    pressHint(pf); pressHint(pr);
    $('#cfg-compound').querySelectorAll('button').forEach(b => b.onclick = () => { cfg.compound = b.dataset.v; commit(); renderBodies(); renderStats(); });

    // mode
    $('#cfg-mode-body').innerHTML = `
      <div class="seg" id="cfg-modes" style="flex-wrap:wrap">${MODES.map(m => `<button data-v="${m}" class="${cfg.mode === m ? 'on' : ''}">${m}</button>`).join('')}</div>
      <div class="sr-hint" style="margin-top:9px">Mode remaps throttle response, shift points and torque split bias across the vehicle.</div>`;
    $('#cfg-modes').querySelectorAll('button').forEach(b => b.onclick = () => { cfg.mode = b.dataset.v; commit(); renderBodies(); renderStats(); renderPreview(); });
  }

  function commit(announce = true) {
    save(); busEmit('config');
    if (announce) api.toast('Setup applied');
  }

  function renderPreview() {
    $('#cfg-side').innerHTML = carSide(S.paint, cfg, {});
    $('#cfg-top').innerHTML = carTop(S.paint, cfg, { steer: dyn.steer });
    $('#cfg-summary').textContent = `${cfg.drive} · ${cfg.gearbox} · ${cfg.rideHeight > 0 ? '+' : ''}${cfg.rideHeight}mm · ${cfg.mode}`;
  }
  function renderStats() {
    const st = derivedStats(cfg);
    const rows = [
      ['Handling', st.handling], ['Comfort', st.comfort], ['Traction', st.traction],
      ['Acceleration', st.accel],
    ];
    $('#cfg-stats').innerHTML = rows.map(([n, v]) => `
      <div class="stat-bar"><span class="dim">${n}</span><div class="bar"><span style="width:${v}%"></span></div><b class="num">${v}</b></div>`).join('') +
      `<div class="row" style="justify-content:space-between;margin-top:10px;font-size:12.5px">
         <span class="dim">Estimated top speed</span><b class="num">${st.topSpeed} km/h</b></div>`;
    $('#cfg-summary').textContent = `${cfg.drive} · ${cfg.gearbox} · ${cfg.rideHeight > 0 ? '+' : ''}${cfg.rideHeight}mm · ${cfg.mode}`;
  }
  function renderPresets() {
    $('#cfg-presets').innerHTML = S.presets.length ? S.presets.map((p, i) => `
      <span class="preset-chip">${p.name}
        <button data-load="${i}" title="Load">${icon('check', 'sm')}</button>
        <button data-del="${i}" title="Delete">${icon('x', 'sm')}</button>
      </span>`).join('') : '<div class="dim" style="font-size:12.5px;margin-bottom:10px">No presets yet.</div>';
    $('#cfg-presets').querySelectorAll('[data-load]').forEach(b => b.onclick = () => {
      Object.assign(cfg, JSON.parse(JSON.stringify(S.presets[+b.dataset.load].cfg)));
      commit(); renderBodies(); renderPreview(); renderStats();
      api.toast(`Preset loaded — ${S.presets[+b.dataset.load].name}`);
    });
    $('#cfg-presets').querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      const [gone] = S.presets.splice(+b.dataset.del, 1);
      save(); renderPresets(); api.toast(`Preset deleted — ${gone.name}`);
    });
  }

  root.querySelectorAll('[data-sec]').forEach(btn => btn.onclick = () => {
    root.querySelector('#' + btn.dataset.sec).classList.toggle('open');
  });
  $('#cfg-save-preset').onclick = () => {
    const name = $('#cfg-preset-name').value.trim() || `${cfg.drive} ${cfg.mode} setup`;
    S.presets.push({ name, cfg: JSON.parse(JSON.stringify(cfg)) });
    save(); $('#cfg-preset-name').value = ''; renderPresets();
    api.toast(`Preset saved — ${name}`);
  };

  const offPaint = busOn('paint', renderPreview);
  const offSettings = busOn('settings', () => { renderBodies(); renderStats(); });

  renderBodies(); renderPreview(); renderStats(); renderPresets();
  api.onKill(() => { offPaint(); offSettings(); });
}
