// Vehicle app — integrated widget board (tyres, locks, openings, attitude,
// altitude, compass, rear-wheel steering, torque) after the reference sheet.
import { S, dyn, clamp, fmtPress, pressVal, pressUnit, busOn, save } from '../state.js';
import { carTop, carSide } from '../car.js';
import { icon } from '../icons.js';

export default function mountVehicle(root, api) {
  root.innerHTML = `<div class="widget-grid" id="vh-grid"></div>`;
  const grid = root.querySelector('#vh-grid');
  let telPro = false;

  function render() {
    telPro = S.installed.includes('telemetrypro');
    const pressWarn = S.config.pressF < 220 || S.config.pressF > 295 || S.config.pressR < 220 || S.config.pressR > 295;
    grid.innerHTML = `
    <div class="vwidget">
      <div class="vw-head"><span class="micro acc">Tyre pressure</span><span class="pill ${pressWarn ? 'red' : 'cyan'}">${pressWarn ? 'Check' : 'OK'}</span></div>
      <div class="vw-body"><div style="height:172px">${carTop(S.paint, S.config, { steer: dyn.steer })}</div></div>
      <div class="row num" style="justify-content:space-between;font-size:12.5px">
        <span class="dim">FL/FR <b style="color:var(--txt)">${fmtPress(S.config.pressF)}</b></span>
        <span class="dim">RL/RR <b style="color:var(--txt)">${fmtPress(S.config.pressR)}</b></span>
      </div>
      <div class="dim" style="font-size:11px;margin-top:4px">Set in Configurator · tap card to open</div>
    </div>

    <div class="vwidget toggle-card" id="vh-lock">
      <div class="vw-head"><span class="micro acc">Locks</span><span class="state ${S.vehicle.locked ? 'closed' : 'open'}">${S.vehicle.locked ? 'LOCKED' : 'UNLOCKED'}</span></div>
      <div class="vw-body"><div style="height:150px">${carTop(S.paint, S.config, {})}</div></div>
      <div class="dim" style="font-size:12px;text-align:center">Tap to ${S.vehicle.locked ? 'unlock' : 'lock'} all doors</div>
    </div>

    <div class="vwidget">
      <div class="vw-head"><span class="micro acc">Axle torque</span><span class="pill orange" id="vh-mode">${S.config.mode}</span></div>
      <div class="vw-body" style="display:flex;flex-direction:column;gap:12px;width:100%">
        <div style="width:100%"><div class="row" style="justify-content:space-between;font-size:12px"><span class="dim">Front axle</span><b class="num" id="vh-tf">0%</b></div><div class="bar" style="margin-top:6px"><span id="vh-tfb" style="width:0%"></span></div></div>
        <div style="width:100%"><div class="row" style="justify-content:space-between;font-size:12px"><span class="dim">Rear axle</span><b class="num" id="vh-tr">0%</b></div><div class="bar" style="margin-top:6px"><span id="vh-trb" style="width:0%;background:var(--cyan)"></span></div></div>
        <div style="width:100%"><div class="row" style="justify-content:space-between;font-size:12px"><span class="dim">Regen braking</span><b class="num" id="vh-reg">0%</b></div><div class="bar" style="margin-top:6px"><span id="vh-regb" style="width:0%;background:var(--good)"></span></div></div>
      </div>
      <div class="dim" style="font-size:11.5px;text-align:center" id="vh-torque-note">${S.config.drive} · ${S.config.gearbox}</div>
    </div>

    <div class="vwidget toggle-card" id="vh-hood">
      <div class="vw-head"><span class="micro acc">Hood</span><span class="state ${S.vehicle.hood ? 'open' : 'closed'}">${S.vehicle.hood ? 'OPEN' : 'CLOSED'}</span></div>
      <div class="vw-body"><div style="width:100%">${carSide(S.paint, S.config, { hoodOpen: S.vehicle.hood })}</div></div>
    </div>

    <div class="vwidget toggle-card" id="vh-tail">
      <div class="vw-head"><span class="micro acc">Tailgate</span><span class="state ${S.vehicle.tailgate ? 'open' : 'closed'}">${S.vehicle.tailgate ? 'OPEN' : 'CLOSED'}</span></div>
      <div class="vw-body"><div style="width:100%">${carSide(S.paint, S.config, { tailgateOpen: S.vehicle.tailgate })}</div></div>
    </div>

    <div class="vwidget">
      <div class="vw-head"><span class="micro acc">Pitch / Roll</span><span class="pill grey">TILT</span></div>
      <div class="vw-body">
        <div style="text-align:center">
          <div id="vh-att-car" style="width:210px;margin:0 auto;transition:transform .4s">${carSide(S.paint, S.config, {})}</div>
          <div class="num" style="font-size:13px;margin-top:6px">Pitch <b id="vh-pitch" style="color:var(--acc)">3.2°</b> &nbsp;·&nbsp; Roll <b id="vh-roll" style="color:var(--cyan)">-1.4°</b></div>
        </div>
      </div>
    </div>

    <div class="vwidget">
      <div class="vw-head"><span class="micro acc">Altitude</span><span class="pill grey">GPS</span></div>
      <div class="vw-body" style="flex-direction:column;gap:4px">
        <div class="big-val num" id="vh-alt">3,762 <span style="font-size:14px;color:var(--dim)">FT</span></div>
        <div class="dim" style="font-size:12px">Barometric · 97.5 kPa ambient</div>
        <div class="num" style="font-size:12.5px;margin-top:8px" id="vh-amb">Ambient 22°C · Cabin 21.8°C</div>
      </div>
    </div>

    <div class="vwidget">
      <div class="vw-head"><span class="micro acc">Compass</span><span class="pill grey" id="vh-rws-pill">${S.vehicle.rws}</span></div>
      <div class="vw-body">
        <div style="text-align:center">
          <svg viewBox="0 0 120 120" style="width:128px;height:128px">
            <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.14)"/>
            ${['N', 'E', 'S', 'W'].map((l, i) => { const a = i * Math.PI / 2 - Math.PI / 2; return `<text x="${60 + 40 * Math.cos(a)}" y="${64 + 40 * Math.sin(a)}" text-anchor="middle" font-size="11" font-weight="700" fill="${l === 'N' ? 'var(--acc)' : '#9aa3ab'}">${l}</text>`; }).join('')}
            <g id="vh-needle" style="transform-origin:60px 60px;transition:transform .3s"><path d="M60 22 L66 60 L54 60 Z" fill="var(--acc)"/></g>
            <circle cx="60" cy="60" r="4" fill="#fff"/>
          </svg>
          <div class="num" style="font-size:14px"><b id="vh-heading">117° SE</b></div>
        </div>
      </div>
      <button class="btn sm" id="vh-rws" style="align-self:center">Rear-wheel steering: ${S.vehicle.rws}</button>
    </div>

    <div class="vwidget">
      <div class="vw-head"><span class="micro acc">Systems</span></div>
      <div style="display:flex;flex-direction:column;gap:2px">
        ${[
          ['engine', 'Engine', S.vehicle.engineOn ? 'Running' : 'Off', 'vh-engine'],
          ['gauge', 'Gearbox', S.config.gearbox, ''],
          ['susp', 'Suspension', `${S.config.stiffness}% · ${S.config.rideHeight > 0 ? '+' : ''}${S.config.rideHeight}mm`, ''],
          ['tyre', 'Compounds', S.config.compound, ''],
          ['shield', 'Driver assist', 'Perception 360°', ''],
        ].map(([ic, k, v, id]) => `<div class="kv" ${id ? `id="${id}" style="cursor:pointer"` : ''}><span class="k" style="display:flex;gap:9px;align-items:center">${icon(ic, 'sm')}${k}</span><span class="v">${v}</span></div>`).join('')}
      </div>
    </div>
    ${telPro ? `<div class="vwidget" style="grid-column:span 2;min-width:280px">
      <div class="vw-head"><span class="micro acc">Telemetry Pro — live trace</span><span class="pill cyan">PACK</span></div>
      <canvas id="vh-tel" width="560" height="150" style="width:100%;height:130px"></canvas>
      <div class="dim" style="font-size:11.5px">RPM (orange) and road speed (cyan) — shared with Cluster & Game Centre.</div>
    </div>` : ''}
    `;

    const setVeh = (patch, msg) => {
      Object.assign(S.vehicle, patch); save(); api.busEmit('vehicle');
      api.toast(msg); render();
    };
    grid.querySelector('#vh-lock').onclick = () => setVeh({ locked: !S.vehicle.locked }, S.vehicle.locked ? 'Vehicle locked' : 'Vehicle unlocked');
    grid.querySelector('#vh-hood').onclick = () => setVeh({ hood: !S.vehicle.hood }, S.vehicle.hood ? 'Hood opened' : 'Hood closed');
    grid.querySelector('#vh-tail').onclick = () => setVeh({ tailgate: !S.vehicle.tailgate }, S.vehicle.tailgate ? 'Tailgate opened' : 'Tailgate closed');
    grid.querySelector('#vh-rws').onclick = () => {
      const order = ['AUTO', 'LOCKED', 'OFF'];
      setVeh({ rws: order[(order.indexOf(S.vehicle.rws) + 1) % 3] }, 'Rear-wheel steering: ' + S.vehicle.rws);
    };
    const eng = grid.querySelector('#vh-engine');
    if (eng) eng.onclick = () => api.toggleEngine();
    const firstTyre = grid.querySelector('.vwidget');
    if (firstTyre) firstTyre.onclick = e => { if (!e.target.closest('#vh-lock')) api.open('configurator'); };
  }

  const offs = [
    busOn('config', render), busOn('paint', render), busOn('vehicle', render), busOn('settings', render),
  ];

  const COMPASS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  let raf = 0, alive = true;
  function tick() {
    if (!alive) return;
    if (api.isActive()) {
      const thr = dyn.throttle * 100;
      const bias = S.config.drive === 'FWD' ? 100 : S.config.drive === 'RWD' ? 0 : S.config.torqueFront;
      const tf = Math.round(thr * bias / 100), tr = Math.round(thr * (100 - bias) / 100);
      const set = (id, v) => { const e = grid.querySelector(id); if (e) e.textContent = v; };
      const setW = (id, v) => { const e = grid.querySelector(id); if (e) e.style.width = v + '%'; };
      set('#vh-tf', tf + '%'); set('#vh-tr', tr + '%');
      setW('#vh-tfb', tf); setW('#vh-trb', tr);
      const reg = Math.round(dyn.brake * 78);
      set('#vh-reg', reg + '%'); setW('#vh-regb', reg);
      set('#vh-pitch', dyn.pitch.toFixed(1) + '°'); set('#vh-roll', dyn.roll.toFixed(1) + '°');
      const att = grid.querySelector('#vh-att-car');
      if (att) att.style.transform = `rotate(${-dyn.pitch * 1.5}deg)`;
      const hd = ((Math.round(dyn.heading) % 360) + 360) % 360;
      set('#vh-heading', `${hd}° ${COMPASS[Math.round(hd / 45) % 8]}`);
      const nd = grid.querySelector('#vh-needle');
      if (nd) nd.style.transform = `rotate(${hd}deg)`;
      set('#vh-alt', '');
      const alt = grid.querySelector('#vh-alt');
      if (alt) alt.innerHTML = `${Math.round(dyn.altitude).toLocaleString()} <span style="font-size:14px;color:var(--dim)">FT</span>`;
      if (telPro) {
        const c = grid.querySelector('#vh-tel');
        if (c) {
          const x = c.getContext('2d'), w = c.width, h = c.height;
          x.clearRect(0, 0, w, h);
          x.strokeStyle = 'rgba(255,255,255,.08)';
          for (let i = 1; i < 4; i++) { x.beginPath(); x.moveTo(0, h * i / 4); x.lineTo(w, h * i / 4); x.stroke(); }
          const hist = dyn.history.slice(-160);
          const draw = (get, color, max) => {
            x.strokeStyle = color; x.lineWidth = 2; x.beginPath();
            hist.forEach((s, i) => { const px = i / 159 * w, py = h - clamp(get(s) / max, 0, 1) * (h - 12) - 4; i ? x.lineTo(px, py) : x.moveTo(px, py); });
            x.stroke();
          };
          draw(s => s.rpm, '#ff6b1a', 6500);
          draw(s => s.speed, '#27c9ee', 220);
        }
      }
    }
    raf = requestAnimationFrame(tick);
  }
  render(); tick();
  api.onKill(() => { alive = false; cancelAnimationFrame(raf); offs.forEach(f => f()); });
}
