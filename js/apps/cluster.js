// Cluster app — digital instrument cluster (steer arc, proximity rings,
// speed, RPM segments, compass, pitch/roll) modelled on the reference dash.
import { S, dyn, save, clamp, speedVal, speedUnit, fmtPress, busOn } from '../state.js';
import { carTop } from '../car.js';
import { icon } from '../icons.js';

export default function mountCluster(root, api) {
  root.innerHTML = `
  <div class="cluster-wrap">
    <div class="cluster-main">
      <div class="card" style="display:flex;flex-direction:column;gap:8px">
        <div class="micro acc">Position</div>
        <canvas id="cl-map" width="260" height="150" style="width:100%;border-radius:12px;border:1px solid var(--line);background:#070a0c"></canvas>
        <div class="num" style="font-size:15px;line-height:1.6">
          <div><b>N 26.18063</b> <span class="dim" id="cl-latd"></span></div>
          <div><b>E 28.23041</b> <span class="dim" id="cl-lond"></span></div>
          <div class="dim" style="font-size:12px" id="cl-alt">Alt 1,495 m</div>
        </div>
        <div class="divider"></div>
        <div class="micro">Speed limit</div>
        <div class="row" style="gap:14px;align-items:center">
          <div id="cl-limit" style="width:56px;height:56px;border-radius:50%;background:#fff;color:#111;display:grid;place-items:center;font-weight:800;font-size:22px;border:6px solid #d7263d">40</div>
          <div><div class="num" style="font-size:26px;font-weight:700"><span id="cl-speed">0</span><span style="font-size:12px;color:var(--dim)"> ${speedUnit()}</span></div>
          <div class="dim" style="font-size:12px" id="cl-gearline">Gear P · Auto</div></div>
        </div>
      </div>

      <div class="card corners" style="position:relative;display:flex;flex-direction:column;align-items:center;padding:10px 8px 4px">
        <div class="row" style="gap:10px">
          <span class="micro">Steer</span>
          <span class="num" style="font-size:24px;font-weight:700"><span id="cl-steer">0</span>°</span>
          <span class="pill ${''}" id="cl-drive-pill"></span>
        </div>
        <svg id="cl-rings" viewBox="0 0 320 240" style="width:min(430px,100%);flex:1;min-height:0">
          ${[104, 84, 64, 46].map((r, i) => `<circle cx="160" cy="196" r="${r}" fill="none" stroke="rgba(255,255,255,${0.16 - i * 0.02})" stroke-width="1.4"/>`).join('')}
          ${[100, 75, 50, 25].map((cm, i) => `<text x="160" y="${196 - [104, 84, 64, 46][i] + 11}" text-anchor="middle" font-size="8.5" fill="#7d8791">${cm}cm</text>`).join('')}
          <g id="cl-obstacle"></g>
          <g id="cl-needle"></g>
          <g id="cl-car"></g>
        </svg>
        <div class="num" style="font-size:19px;font-weight:600"><span id="cl-heading">117</span>° <span id="cl-compass">SE</span></div>
        <div class="micro" style="margin-top:2px">Heading</div>
      </div>

      <div class="card" style="display:flex;flex-direction:column;gap:10px">
        <div class="micro acc">Attitude</div>
        <div class="row" style="justify-content:space-around;text-align:center">
          <div><div id="cl-pitch-car" style="transition:transform .3s"></div><div style="font-size:12px" class="num">Pitch <b id="cl-pitch">3.2°</b></div></div>
          <div><div id="cl-roll-car" style="transition:transform .3s"></div><div style="font-size:12px" class="num">Roll <b id="cl-roll">-1.4°</b></div></div>
        </div>
        <div class="divider"></div>
        <div class="micro">Tyre pressures</div>
        <div id="cl-tyres" style="font-size:13px;line-height:1.75" class="num"></div>
        <div class="divider"></div>
        <div class="micro">Powertrain</div>
        <div id="cl-pt" style="font-size:13px;line-height:1.7" class="num"></div>
      </div>
    </div>

    <div class="card" style="padding:12px 18px 14px">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px">
        <div class="micro">Engine · <span id="cl-rpm-num" class="num" style="color:var(--txt)">0</span> rpm</div>
        <div class="micro" id="cl-mode-line"></div>
      </div>
      <div class="rpm-segs" id="cl-rpmsegs">${Array.from({ length: 28 }, () => '<i></i>').join('')}</div>
      <div class="row" style="margin-top:14px;gap:16px;flex-wrap:wrap">
        <button class="btn btn-acc sm" id="cl-engine">${icon('power', 'sm')} ${S.vehicle.engineOn ? 'Stop engine' : 'Start engine'}</button>
        <div style="flex:1;min-width:170px"><div class="micro" style="margin-bottom:5px">Throttle</div><input type="range" id="cl-throttle" min="0" max="100" value="0" style="width:100%"></div>
        <button class="btn sm" id="cl-brake" style="height:44px">BRAKE</button>
        <div style="flex:1;min-width:170px"><div class="micro" style="margin-bottom:5px">Steering <span id="cl-steerlab" class="num" style="color:var(--txt)">0°</span></div><input type="range" id="cl-steer-range" min="-45" max="45" value="0" style="width:100%"></div>
        <div style="min-width:130px"><div class="micro" style="margin-bottom:5px">Obstacle <span id="cl-obslab" class="num" style="color:var(--txt)">55 cm</span></div><input type="range" id="cl-obs" min="25" max="100" value="55" style="width:100%"></div>
      </div>
    </div>
  </div>`;

  const $ = s => root.querySelector(s);
  const segs = [...root.querySelectorAll('#cl-rpmsegs i')];
  const miniCar = `<svg viewBox="0 0 60 44" style="width:74px;height:auto">${''}
    <path d="M6 32 L12 18 Q14 12 22 12 L40 12 Q48 12 51 19 L55 32" fill="none" stroke="#aeb8c0" stroke-width="2"/>
    <path d="M16 19 L20 14 L29 14 L29 19 Z M31 14 L39 14 Q44 14 46 19 L31 19 Z" fill="rgba(255,255,255,.14)"/>
    <circle cx="17" cy="33" r="5" fill="none" stroke="#aeb8c0" stroke-width="2"/><circle cx="45" cy="33" r="5" fill="none" stroke="#aeb8c0" stroke-width="2"/></svg>`;

  function renderCar() {
    $('#cl-car').innerHTML = `<g transform="translate(118 118) scale(0.38)">${carTop().replace(/<\/?svg[^>]*>/g, '')}</g>`;
  }
  function renderStatics() {
    $('#cl-drive-pill').textContent = `${S.config.drive} · ${S.config.gearbox}`;
    $('#cl-drive-pill').className = 'pill orange';
    $('#cl-gearline').textContent = `Gear ${dyn.gear} · ${S.config.gearbox === 'MANUAL' ? 'Manual' : 'Auto'} · ${S.config.mode}`;
    $('#cl-mode-line').textContent = `${S.config.mode} MODE · ${S.config.compound.toUpperCase()} TYRES`;
    $('#cl-tyres').innerHTML = `
      <div class="row" style="justify-content:space-between"><span class="dim">Front L / R</span><b>${fmtPress(S.config.pressF)}</b></div>
      <div class="row" style="justify-content:space-between"><span class="dim">Rear L / R</span><b>${fmtPress(S.config.pressR)}</b></div>`;
    $('#cl-pt').innerHTML = `
      <div class="row" style="justify-content:space-between"><span class="dim">Drivetrain</span><b>${S.config.drive}</b></div>
      <div class="row" style="justify-content:space-between"><span class="dim">Ride height</span><b>${S.config.rideHeight > 0 ? '+' : ''}${S.config.rideHeight} mm</b></div>
      <div class="row" style="justify-content:space-between"><span class="dim">Engine</span><b id="cl-pt-engine">${S.vehicle.engineOn ? 'Running' : 'Off'}</b></div>`;
    $('#cl-pitch-car').innerHTML = miniCar; $('#cl-roll-car').innerHTML = miniCar;
    $('#cl-engine').innerHTML = `${icon('power', 'sm')} ${S.vehicle.engineOn ? 'Stop engine' : 'Start engine'}`;
    renderCar();
  }
  const offs = busOn('config', renderStatics); const offs2 = busOn('paint', renderCar);
  const offs3 = busOn('vehicle', renderStatics); const offs4 = busOn('settings', renderStatics);

  // mini map
  function drawMap() {
    const c = $('#cl-map'); if (!c) return;
    const x = c.getContext('2d'), w = c.width, h = c.height;
    x.fillStyle = '#070a0c'; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(255,255,255,.14)'; x.lineWidth = 5;
    for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(0, 18 + i * 26); x.lineTo(w, 10 + i * 26); x.stroke(); }
    for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(16 + i * 34, 0); x.lineTo(30 + i * 34, h); x.stroke(); }
    x.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--acc').trim() || '#ff6b1a';
    x.lineWidth = 3; x.beginPath(); x.moveTo(8, h - 14); x.lineTo(w * 0.45, h * 0.62); x.lineTo(w * 0.62, h * 0.62); x.lineTo(w - 12, 18); x.stroke();
    x.fillStyle = '#ff2d3f'; x.beginPath(); x.arc(w - 12, 18, 5, 0, 7); x.fill();
    x.fillStyle = '#fff'; x.save(); x.translate(w * 0.45, h * 0.62); x.rotate(0.5); x.beginPath(); x.moveTo(0, -7); x.lineTo(5, 6); x.lineTo(-5, 6); x.closePath(); x.fill(); x.restore();
  }
  drawMap();

  const COMPASS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  let brakeHeld = false, lastObs = 55;
  const paintRange = el => { const p = (el.value - el.min) / (el.max - el.min) * 100; el.style.setProperty('--p', p + '%'); };

  $('#cl-engine').onclick = () => { api.toggleEngine(); renderStatics(); };
  const thr = $('#cl-throttle'), steerR = $('#cl-steer-range'), obsR = $('#cl-obs');
  [thr, steerR, obsR].forEach(paintRange);
  thr.oninput = () => { paintRange(thr); dyn.throttle = thr.value / 100; };
  steerR.oninput = () => { paintRange(steerR); dyn.steer = +steerR.value; $('#cl-steerlab').textContent = steerR.value + '°'; };
  obsR.oninput = () => { paintRange(obsR); lastObs = +obsR.value; $('#cl-obslab').textContent = obsR.value + ' cm'; };
  const brakeBtn = $('#cl-brake');
  const bOn = e => { e.preventDefault(); brakeHeld = true; dyn.brake = 1; brakeBtn.classList.add('btn-danger'); };
  const bOff = () => { brakeHeld = false; dyn.brake = 0; brakeBtn.classList.remove('btn-danger'); };
  brakeBtn.addEventListener('pointerdown', bOn);
  addEventListener('pointerup', bOff);

  let raf = 0, alive = true;
  function tick() {
    if (!alive) return;
    if (api.isActive()) {
      // obstacle blob (hatched red shape like the reference cluster)
      const cm = lastObs;
      const rad = 46 - (100 - cm) * 0.0 - (cm - 25) * 0.28; // nearer = closer to car
      const cx = 160 - rad * 0.72, cy = 196 - rad * 0.78;
      $('#cl-obstacle').innerHTML = `
        <g transform="translate(${cx} ${cy}) rotate(-18)">
          <rect x="-26" y="-11" width="52" height="22" rx="9" fill="rgba(255,45,63,.25)" stroke="#ff2d3f" stroke-dasharray="4 3"/>
          ${[-18, -9, 0, 9, 18].map(x => `<path d="M${x - 6} 9 L${x + 5} -9" stroke="#ff2d3f" stroke-width="2.4" opacity=".75"/>`).join('')}
        </g>`;
      // steer needle arc
      const a = dyn.steer * 1.4;
      let ticks = '';
      for (let i = -9; i <= 9; i++) {
        const aa = (-90 + i * 9) * Math.PI / 180, r1 = 118, r2 = i === 0 ? 130 : 124;
        ticks += `<path d="M${160 + r1 * Math.cos(aa)} ${196 + r1 * Math.sin(aa)} L${160 + r2 * Math.cos(aa)} ${196 + r2 * Math.sin(aa)}" stroke="${i === 0 ? '#ff2d3f' : 'rgba(255,255,255,.35)'}" stroke-width="1.4"/>`;
      }
      const na = (-90 + a) * Math.PI / 180;
      $('#cl-needle').innerHTML = ticks + `<path d="M160 196 L${160 + 112 * Math.cos(na)} ${196 + 112 * Math.sin(na)}" stroke="#ff2d3f" stroke-width="1.6"/>`;
      $('#cl-steer').textContent = Math.round(dyn.steer);

      $('#cl-speed').textContent = speedVal(dyn.speed);
      $('#cl-rpm-num').textContent = Math.round(dyn.rpm).toLocaleString();
      const lit = Math.round(clamp(dyn.rpm / 6500, 0, 1) * segs.length);
      segs.forEach((s, i) => { s.className = i < lit ? (i > 22 ? 'on red' : 'on') : ''; });
      const hd = ((Math.round(dyn.heading) % 360) + 360) % 360;
      $('#cl-heading').textContent = hd;
      $('#cl-compass').textContent = COMPASS[Math.round(hd / 45) % 8];
      $('#cl-pitch').textContent = dyn.pitch.toFixed(1) + '°';
      $('#cl-roll').textContent = dyn.roll.toFixed(1) + '°';
      $('#cl-pitch-car').style.transform = `rotate(${-dyn.pitch * 1.6}deg)`;
      $('#cl-roll-car').style.transform = `rotate(${-dyn.roll * 1.6}deg)`;
      const lim = dyn.speed > 85 ? 60 : dyn.speed > 45 ? 40 : 40;
      const limEl = $('#cl-limit'); if (limEl.textContent !== String(lim)) limEl.textContent = lim;
      limEl.style.opacity = speedVal(dyn.speed) > lim + 12 ? '1' : '0.92';
      $('#cl-gearline').textContent = `Gear ${dyn.gear} · ${S.config.gearbox === 'MANUAL' ? 'Manual' : 'Auto'} · ${S.config.mode}`;
      const pe = $('#cl-pt-engine'); if (pe) pe.textContent = S.vehicle.engineOn ? 'Running' : 'Off';
      if (thr.value != dyn.throttle * 100 && document.activeElement !== thr) { thr.value = dyn.throttle * 100; paintRange(thr); }
    }
    raf = requestAnimationFrame(tick);
  }
  renderStatics();
  tick();
  api.onKill(() => { alive = false; cancelAnimationFrame(raf); [offs, offs2, offs3, offs4].forEach(f => f && f()); removeEventListener('pointerup', bOff); });
}
