// Audio app — VEHICLE sound synthesis (engine, exhaust, intake, wind, tyres).
// Pure WebAudio: oscillators + filtered noise, driven by the shared dyn.rpm.
// This is the module that becomes the C++ audio DSP graph later.
import { S, dyn, save, clamp, busOn } from '../state.js';
import { icon } from '../icons.js';

const PROFILES = {
  stock:  { name: 'Stock',      desc: 'Quiet factory note. Saw through a tight low-pass.', type: 'sawtooth', lp: 0.5, sub: 0.5, gains: { engine: 55, exhaust: 35, intake: 25, wind: 30, tires: 45 } },
  sport:  { name: 'Sport',      desc: 'Sharper crackle, open exhaust bark on lift-off.',   type: 'sawtooth', lp: 0.9, sub: 0.35, gains: { engine: 70, exhaust: 65, intake: 40, wind: 30, tires: 45 } },
  race:   { name: 'Race',       desc: 'Straight-through, aggressive. Neighbours will know.', type: 'square',  lp: 1.5, sub: 0.25, gains: { engine: 85, exhaust: 95, intake: 70, wind: 40, tires: 55 } },
  ev:     { name: 'EV Whine',   desc: 'Electric drive unit whine, no combustion at all.', type: 'sine',    lp: 2.2, sub: 0.0, gains: { engine: 60, exhaust: 0, intake: 10, wind: 35, tires: 50 } },
};

export default function mountAudio(root, api) {
  const a = S.audio;
  root.innerHTML = `
  <div class="audio-layout">
    <div class="audio-main">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:10px">
        <div>
          <div style="font-size:19px;font-weight:700">Vehicle sound</div>
          <div class="dim" style="font-size:12.5px;margin-top:2px">Synthesised live from engine RPM — not music. Hold <b>REV</b> or drag throttle.</div>
        </div>
        <div class="row" style="gap:9px">
          <button class="btn sm" id="au-horn">${icon('horn', 'sm')} Horn</button>
          <button class="btn sm" id="au-ind">${icon('zap', 'sm')} Indicators</button>
          <button class="btn btn-acc sm" id="au-engine">${icon('power', 'sm')} ${S.vehicle.engineOn ? 'Stop engine' : 'Start engine'}</button>
        </div>
      </div>
      <canvas id="audio-scope" width="900" height="170" style="margin-top:16px"></canvas>
      <div class="row" style="gap:18px;margin-top:14px;flex-wrap:wrap;align-items:flex-end">
        <div style="flex:1;min-width:220px">
          <div class="micro" style="margin-bottom:6px">Throttle · <span id="au-thr-lab" class="num" style="color:var(--txt)">0%</span></div>
          <input type="range" id="au-throttle" min="0" max="100" value="0" style="width:100%">
        </div>
        <div style="text-align:right">
          <div class="micro">RPM</div>
          <div class="num" style="font-size:30px;font-weight:700;line-height:1.1" id="au-rpm">0</div>
        </div>
        <div style="text-align:right">
          <div class="micro">Gear</div>
          <div class="num" style="font-size:30px;font-weight:700;line-height:1.1;color:var(--acc)" id="au-gear">P</div>
        </div>
      </div>
      <button class="big-rev" id="au-rev" style="margin-top:16px">HOLD TO REV</button>
      <div class="divider"></div>
      <div class="micro" style="margin-bottom:10px">Sound profile</div>
      <div class="profile-grid" id="au-profiles"></div>
    </div>
    <div class="audio-side">
      <div class="micro acc">Sources</div>
      <div id="au-sources"></div>
      <div class="divider"></div>
      <div class="micro" style="margin-bottom:8px">Master volume</div>
      <div class="row"><input type="range" id="au-master" min="0" max="100" value="${Math.round(S.settings.masterVol * 100)}" style="flex:1"><b class="num" id="au-master-v" style="font-size:12.5px">${Math.round(S.settings.masterVol * 100)}%</b></div>
      <div class="divider"></div>
      <div class="micro" style="margin-bottom:8px">One-shots</div>
      <div class="row" style="flex-wrap:wrap;gap:8px">
        <button class="btn sm" id="au-door">${icon('key', 'sm')} Door chime</button>
        <button class="btn sm" id="au-seat">${icon('check', 'sm')} Seatbelt</button>
        <button class="btn sm" id="au-lock">${icon('lock', 'sm')} Lock chirp</button>
      </div>
      <p class="dim" style="font-size:11.5px;line-height:1.6;margin-top:16px">Engine note follows the shared dynamics model: gearbox type (Configurator) changes shift points, drive mode changes throttle response.</p>
    </div>
  </div>`;

  const $ = s => root.querySelector(s);
  const paintRange = el => { const p = (el.value - el.min) / (el.max - el.min) * 100; el.style.setProperty('--p', p + '%'); };

  $('#au-profiles').innerHTML = Object.entries(PROFILES).map(([k, p]) => `
    <button class="profile-card ${a.profile === k ? 'on' : ''}" data-p="${k}"><b>${p.name}</b><span>${p.desc}</span></button>`).join('');

  const SRC = [['engine', 'Engine', 'engine'], ['exhaust', 'Exhaust', 'wind'], ['intake', 'Intake', 'wave'], ['wind', 'Wind', 'wind'], ['tires', 'Tyres', 'tyre']];
  $('#au-sources').innerHTML = SRC.map(([k, n, ic]) => `
    <div class="src-row">${icon(ic)}<span class="sn">${n}</span>
      <input type="range" data-src="${k}" min="0" max="100" value="${a[k]}">
      <span class="sv num" id="au-src-${k}">${a[k]}%</span></div>`).join('');
  root.querySelectorAll('[data-src]').forEach(r => { paintRange(r); r.oninput = () => { paintRange(r); a[r.dataset.src] = +r.value; $('#au-src-' + r.dataset.src).textContent = r.value + '%'; save(); }; });
  const master = $('#au-master'); paintRange(master);
  master.oninput = () => { paintRange(master); S.settings.masterVol = master.value / 100; $('#au-master-v').textContent = master.value + '%'; save(); if (nodes.master) nodes.master.gain.value = S.settings.masterVol * 0.9; };

  // ---------- WebAudio graph ----------
  const nodes = {};
  let ctx = null;
  function noiseBuffer(c) {
    const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  function ensureCtx() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const master = ctx.createGain(); master.gain.value = S.settings.masterVol * 0.9;
    const analyser = ctx.createAnalyser(); analyser.fftSize = 1024;
    master.connect(analyser); analyser.connect(ctx.destination);

    const engGain = ctx.createGain(); engGain.gain.value = 0;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 2;
    const osc = ctx.createOscillator(); osc.type = 'sawtooth'; osc.frequency.value = 60;
    const sub = ctx.createOscillator(); sub.type = 'square'; sub.frequency.value = 30;
    const subG = ctx.createGain(); subG.gain.value = 0.4;
    osc.connect(lp); sub.connect(subG); subG.connect(lp); lp.connect(engGain); engGain.connect(master);
    osc.start(); sub.start();

    const mkNoise = (type, freq, q) => {
      const src = ctx.createBufferSource(); src.buffer = noiseBuffer(ctx); src.loop = true;
      const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
      const g = ctx.createGain(); g.gain.value = 0;
      src.connect(f); f.connect(g); g.connect(master); src.start();
      return { f, g };
    };
    const exhaust = mkNoise('bandpass', 320, 0.8);
    const intake = mkNoise('bandpass', 950, 0.6);
    const wind = mkNoise('lowpass', 600, 0.4);
    const tyres = mkNoise('lowpass', 380, 0.4);
    Object.assign(nodes, { master, analyser, engGain, lp, osc, sub, subG, exhaust, intake, wind, tyres });
  }
  function applyProfile(k) {
    a.profile = k; save();
    const p = PROFILES[k];
    Object.assign(a, p.gains); save();
    root.querySelectorAll('[data-src]').forEach(r => { r.value = a[r.dataset.src]; paintRange(r); $('#au-src-' + r.dataset.src).textContent = a[r.dataset.src] + '%'; });
    root.querySelectorAll('.profile-card').forEach(c => c.classList.toggle('on', c.dataset.p === k));
    if (ctx) { nodes.osc.type = p.type; nodes.subG.gain.value = p.sub; }
    api.toast(`Profile — ${p.name}`);
  }
  $('#au-profiles').querySelectorAll('.profile-card').forEach(c => c.onclick = () => { ensureCtx(); applyProfile(c.dataset.p); });

  function setEngine(on) {
    if (on) ensureCtx();
    api.setEngine(on);
    $('#au-engine').innerHTML = `${icon('power', 'sm')} ${on ? 'Stop engine' : 'Start engine'}`;
  }
  $('#au-engine').onclick = () => setEngine(!S.vehicle.engineOn);

  // rev + throttle
  const thr = $('#au-throttle'); paintRange(thr);
  let revHeld = false;
  thr.oninput = () => { paintRange(thr); dyn.throttle = thr.value / 100; $('#au-thr-lab').textContent = thr.value + '%'; };
  const rev = $('#au-rev');
  const revOn = e => { e.preventDefault(); ensureCtx(); if (!S.vehicle.engineOn) setEngine(true); revHeld = true; rev.classList.add('revving'); };
  const revOff = () => { revHeld = false; rev.classList.remove('revving'); };
  rev.addEventListener('pointerdown', revOn);
  addEventListener('pointerup', revOff);
  rev.addEventListener('pointerleave', revOff);

  // one-shots
  function beep(freq, dur = 0.18, type = 'sine', vol = 0.25, when = 0) {
    ensureCtx();
    const t = ctx.currentTime + when;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(nodes.master); o.start(t); o.stop(t + dur + 0.05);
  }
  $('#au-horn').onclick = () => { beep(370, 0.45, 'square', 0.3); beep(440, 0.45, 'square', 0.3); };
  $('#au-door').onclick = () => { beep(660, 0.16); beep(520, 0.22, 'sine', 0.25, 0.16); };
  $('#au-seat').onclick = () => { beep(880, 0.14); beep(880, 0.14, 'sine', 0.25, 0.2); };
  $('#au-lock').onclick = () => { beep(1200, 0.07, 'triangle', 0.22); beep(1200, 0.07, 'triangle', 0.22, 0.12); api.toast(S.vehicle.locked ? 'Lock chirp' : 'Unlock chirp'); };
  let indTimer = null;
  $('#au-ind').onclick = e => {
    ensureCtx();
    if (indTimer) { clearInterval(indTimer); indTimer = null; e.currentTarget.classList.remove('btn-acc'); }
    else {
      e.currentTarget.classList.add('btn-acc');
      const tick = () => beep(1400, 0.045, 'square', 0.12);
      tick(); indTimer = setInterval(tick, 650);
    }
  };

  const offSettings = busOn('settings', () => {
    master.value = Math.round(S.settings.masterVol * 100); paintRange(master);
    $('#au-master-v').textContent = Math.round(S.settings.masterVol * 100) + '%';
    if (nodes.master) nodes.master.gain.value = S.settings.masterVol * 0.9;
  });
  const offVeh = busOn('vehicle', () => { $('#au-engine').innerHTML = `${icon('power', 'sm')} ${S.vehicle.engineOn ? 'Stop engine' : 'Start engine'}`; });

  // scope + engine voice loop
  const scope = $('#audio-scope').getContext('2d');
  let raf = 0, alive = true;
  function tick() {
    if (!alive) return;
    if (api.isActive()) {
      if (revHeld) { dyn.throttle = clamp(dyn.throttle + 0.03, 0, 1); thr.value = dyn.throttle * 100; paintRange(thr); $('#au-thr-lab').textContent = Math.round(dyn.throttle * 100) + '%'; }
      $('#au-rpm').textContent = Math.round(dyn.rpm).toLocaleString();
      $('#au-gear').textContent = dyn.gear;
      const w = 900, h = 170;
      scope.clearRect(0, 0, w, h);
      scope.fillStyle = '#07090b'; scope.fillRect(0, 0, w, h);
      if (ctx && nodes.analyser) {
        const data = new Uint8Array(nodes.analyser.fftSize);
        nodes.analyser.getByteTimeDomainData(data);
        scope.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--acc').trim() || '#ff6b1a';
        scope.lineWidth = 2.4; scope.beginPath();
        data.forEach((v, i) => { const x = i / data.length * w, y = v / 255 * h; i ? scope.lineTo(x, y) : scope.moveTo(x, y); });
        scope.stroke();
      } else {
        scope.strokeStyle = 'rgba(255,255,255,.18)'; scope.lineWidth = 1.4; scope.beginPath();
        for (let x = 0; x < w; x += 6) { const y = h / 2 + Math.sin(x * 0.05 + performance.now() * 0.004) * (2 + dyn.rpm / 300); x ? scope.lineTo(x, y) : scope.moveTo(x, y); }
        scope.stroke();
      }
      // drive the synth from dyn
      if (ctx && nodes.osc) {
        const rpm = dyn.rpm, thrNow = dyn.throttle;
        const p = PROFILES[a.profile];
        const f0 = 28 + rpm * 0.085;
        nodes.osc.frequency.setTargetAtTime(f0, ctx.currentTime, 0.03);
        nodes.sub.frequency.setTargetAtTime(f0 / 2, ctx.currentTime, 0.03);
        nodes.lp.frequency.setTargetAtTime(300 + rpm * 0.32 * p.lp + thrNow * 900, ctx.currentTime, 0.05);
        const on = S.vehicle.engineOn ? 1 : 0;
        nodes.engGain.gain.setTargetAtTime(on * (a.engine / 100) * 0.5, ctx.currentTime, 0.09);
        nodes.exhaust.g.gain.setTargetAtTime(on * (a.exhaust / 100) * (0.10 + thrNow * 0.30), ctx.currentTime, 0.08);
        nodes.intake.g.gain.setTargetAtTime(on * (a.intake / 100) * (0.05 + thrNow * 0.22), ctx.currentTime, 0.08);
        nodes.intake.f.frequency.setTargetAtTime(700 + rpm * 0.22, ctx.currentTime, 0.1);
        nodes.wind.g.gain.setTargetAtTime(on * (a.wind / 100) * (dyn.speed / 220) * 0.4, ctx.currentTime, 0.15);
        nodes.tyres.g.gain.setTargetAtTime(on * (a.tires / 100) * (dyn.speed / 220) * 0.3, ctx.currentTime, 0.15);
      }
    }
    raf = requestAnimationFrame(tick);
  }
  tick();
  api.onKill(() => {
    alive = false; cancelAnimationFrame(raf);
    removeEventListener('pointerup', revOff);
    if (indTimer) clearInterval(indTimer);
    offSettings(); offVeh();
    if (ctx) { ctx.close().catch(() => {}); ctx = null; }
  });
}
