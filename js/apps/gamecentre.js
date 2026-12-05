// Game Centre — multiplayer lobby (players waiting for a match) + a real,
// playable top-down driving game. Handling reads the Configurator setup;
// paint colours the car; gearbox MANUAL needs manual shifts.
import { S, dyn, ROSTER, save, clamp, derivedStats, avatarStyle, initials, speedVal } from '../state.js';
import { icon } from '../icons.js';

const MODES = [
  { id: 'sprint', name: 'Sprint GP', desc: 'Highway sprint · 90 s', ic: 'zap', col: ['#ff7a1a', '#e63e00'] },
  { id: 'trail', name: 'Trail Run', desc: 'Off-road · rough surface', ic: 'mountain', col: ['#2e9e5b', '#14663a'] },
  { id: 'drift', name: 'Drift Session', desc: 'Slide for style points', ic: 'drift', col: ['#ab47bc', '#6a1b9a'], lockedPack: true },
];

export default function mountGameCentre(root, api) {
  const bots = ROSTER.filter(p => p.id !== 'you');
  const ready = new Map(bots.map(b => [b.id, b.status === 'racing' ? false : Math.random() > 0.45]));
  let phase = 'lobby'; // lobby | countdown | race | paused | finished
  let raf = 0, alive = true, keys = {};

  root.innerHTML = `
  <div class="gc-layout">
    <div class="gc-left">
      <div style="padding:16px 16px 4px">
        <div class="micro acc">Matchmaking</div>
        <div style="font-size:18px;font-weight:700;margin-top:4px" id="gc-room">Sprint GP · Room #4471</div>
        <div class="dim" style="font-size:12px;margin-top:2px" id="gc-count"></div>
      </div>
      <div class="micro" style="padding:12px 16px 6px">Players</div>
      <div id="gc-players"></div>
      <div class="micro" style="padding:14px 16px 8px">Mode</div>
      <div id="gc-modes"></div>
      <div style="padding:6px 16px 16px;display:flex;flex-direction:column;gap:9px">
        <button class="btn btn-acc" id="gc-ready" style="justify-content:center">${S.gcReady ? 'Ready ✓ — tap to cancel' : 'Ready up'}</button>
        <div class="dim" style="font-size:11.5px;line-height:1.5" id="gc-hint">Race starts when everyone is ready. Controls: ← → steer · ↑ ↓ throttle/brake · <b>E/Q</b> shift (manual) · <b>P</b> pause.</div>
      </div>
    </div>
    <div class="gc-main" id="gc-stage">
      <canvas id="game-canvas"></canvas>
      <div class="game-hud" id="gc-hud" style="display:none">
        <div class="hud-box"><div class="micro">Score</div><div class="big num" id="gc-score">0</div></div>
        <div class="hud-box" style="text-align:center"><div class="micro">Time</div><div class="big num" id="gc-time">90</div></div>
        <div class="hud-box" style="text-align:right"><div class="micro">Speed · Gear</div><div class="big num"><span id="gc-speed">0</span> <span style="font-size:12px;color:var(--dim)" id="gc-speedunit"></span> <span style="color:var(--acc)" id="gc-gear">P</span></div></div>
      </div>
      <div class="game-touch" id="gc-touch" style="display:none">
        <div class="touch-cluster">
          <button class="touch-btn" data-k="left">${icon('arrowL')}</button>
          <button class="touch-btn" data-k="right">${icon('arrowR')}</button>
        </div>
        <div class="touch-cluster">
          <button class="touch-btn" data-k="shift" id="gc-shift-btn" style="display:none">SHIFT</button>
          <button class="touch-btn" data-k="down">BRK</button>
          <button class="touch-btn" data-k="up" style="border-color:var(--acc)">GAS</button>
        </div>
      </div>
      <div id="gc-overlay"></div>
    </div>
  </div>`;

  const $ = s => root.querySelector(s);
  const canvas = $('#game-canvas');
  const ctx2d = canvas.getContext('2d');
  const overlay = $('#gc-overlay');

  function hasDrift() { return S.installed.includes('driftmode'); }

  function renderPlayers() {
    const all = [{ ...ROSTER[0], ready: S.gcReady }, ...bots.map(b => ({ ...b, ready: ready.get(b.id) }))];
    const n = all.filter(p => p.ready).length;
    $('#gc-count').textContent = `${n}/${all.length} ready`;
    $('#gc-players').innerHTML = all.map(p => `
      <div class="lobby-player">
        <div class="avatar" style="${avatarStyle(p)}">${initials(p.name)}<span class="presence" style="background:${p.ready ? 'var(--good)' : 'var(--warn)'}"></span></div>
        <div><div class="lp-name">${p.name} ${p.id === 'you' ? '<span class="dim" style="font-size:11px">(you)</span>' : ''}</div>
        <div class="lp-sub">${p.car} · Lvl ${p.level}</div></div>
        <span class="ready-chip ${p.ready ? 'yes' : ''}">${p.ready ? 'READY' : 'WAITING'}</span>
      </div>`).join('');
    $('#gc-ready').textContent = S.gcReady ? 'Ready ✓ — tap to cancel' : 'Ready up';
    $('#gc-room').textContent = `${MODES.find(m => m.id === S.gcMode)?.name || 'Sprint GP'} · Room #4471`;
  }
  function renderModes() {
    $('#gc-modes').innerHTML = MODES.map(m => {
      const locked = m.lockedPack && !hasDrift();
      return `<button class="mode-card ${S.gcMode === m.id ? 'on' : ''}" data-mode="${m.id}">
        <span class="mi" style="background:linear-gradient(145deg,${m.col[0]},${m.col[1]})">${icon(m.ic)}</span>
        <span><b>${m.name} ${locked ? '<span class="pill orange" style="margin-left:4px">Pack</span>' : ''}</b><span>${locked ? 'Install Drift Mode from Play Store' : m.desc}</span></span>
      </button>`;
    }).join('');
    $('#gc-modes').querySelectorAll('[data-mode]').forEach(b => b.onclick = () => {
      const m = MODES.find(x => x.id === b.dataset.mode);
      if (m.lockedPack && !hasDrift()) { api.open('playstore'); api.toast('Drift Mode is a Play Store pack'); return; }
      S.gcMode = m.id; save(); renderModes(); renderPlayers();
    });
  }

  // bots ready up over time
  const readyTimer = setInterval(() => {
    if (!alive || phase !== 'lobby' || !api.isActive()) return;
    const waiting = bots.filter(b => !ready.get(b.id));
    if (waiting.length && Math.random() > 0.4) {
      const b = waiting[(Math.random() * waiting.length) | 0];
      ready.set(b.id, true); renderPlayers();
      api.toast(`${b.name} is ready`);
      maybeStart();
    }
  }, 2600);

  $('#gc-ready').onclick = () => {
    S.gcReady = !S.gcReady; save(); renderPlayers();
    if (S.gcReady) { api.toast('You are ready'); maybeStart(); } else api.toast('Ready cancelled');
  };
  function maybeStart() {
    if (phase !== 'lobby' || !S.gcReady) return;
    if (bots.every(b => ready.get(b.id))) startCountdown();
  }

  // ---------------- game ----------------
  const G = {
    speed: 0, gear: 1, rpm: 850, dist: 0, score: 0, lives: 3, timeLeft: 90,
    x: 0.5, vx: 0, roadOff: 0, traffic: [], pickups: [], shake: 0, near: 0,
    finished: false, last: 0, keys: {},
  };
  function resetGame() {
    G.speed = 0; G.gear = 1; G.rpm = 850; G.dist = 0; G.score = 0; G.lives = 3;
    G.timeLeft = 90; G.x = 0.5; G.vx = 0; G.traffic = []; G.pickups = []; G.shake = 0; G.finished = false;
    dyn.throttle = 0; dyn.brake = 0; dyn.speed = 0;
  }
  function startCountdown() {
    phase = 'countdown'; resetGame();
    $('#gc-hud').style.display = ''; $('#gc-touch').style.display = '';
    $('#gc-shift-btn').style.display = S.config.gearbox === 'MANUAL' ? '' : 'none';
    overlay.innerHTML = `<div class="countdown"><div class="n" id="gc-count-n">3</div></div>`;
    let n = 3;
    const step = () => {
      const el = $('#gc-count-n'); if (!el || !alive) return;
      if (n > 0) { el.textContent = n; el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; n--; setTimeout(step, 850); }
      else if (n === 0) { el.textContent = 'GO'; n--; setTimeout(step, 650); }
      else { overlay.innerHTML = ''; phase = 'race'; G.last = performance.now(); }
    };
    step();
    api.notify('Game Centre', 'Match starting — good luck!');
  }
  function endRace() {
    phase = 'finished'; G.finished = true;
    dyn.throttle = 0;
    const topSpeed = Math.round(G.topSpeed || 0);
    const place = 1 + bots.filter(() => Math.random() > 0.35).length;
    const stats = derivedStats(S.config);
    overlay.innerHTML = `<div class="game-overlay"><div class="panel">
      <div class="micro acc">Race finished</div>
      <h2>${place <= 3 ? ['Victory!', 'Podium finish!', 'Third place!'][place - 1] : 'Finished P' + place}</h2>
      <div class="dim" style="font-size:13px;margin-bottom:12px">of ${bots.length + 1} drivers · ${MODES.find(m => m.id === S.gcMode).name}</div>
      <div class="res-row"><span class="dim">Score</span><b class="num">${Math.round(G.score).toLocaleString()}</b></div>
      <div class="res-row"><span class="dim">Distance</span><b class="num">${(G.dist / 1000).toFixed(2)} km</b></div>
      <div class="res-row"><span class="dim">Top speed</span><b class="num">${topSpeed} km/h</b></div>
      <div class="res-row"><span class="dim">Near misses</span><b class="num">${G.near}</b></div>
      <div class="res-row" style="border:none"><span class="dim">Setup</span><b>${S.config.drive} · ${S.config.gearbox} · Handling ${stats.handling}</b></div>
      <div class="row" style="justify-content:center;margin-top:18px;gap:10px">
        <button class="btn btn-acc" id="gc-again">Race again</button>
        <button class="btn" id="gc-back-lobby">Back to lobby</button>
      </div></div></div>`;
    $('#gc-again').onclick = () => { overlay.innerHTML = ''; startCountdown(); };
    $('#gc-back-lobby').onclick = backToLobby;
    api.toast(`Race finished — P${place}`);
  }
  function backToLobby() {
    phase = 'lobby'; overlay.innerHTML = '';
    $('#gc-hud').style.display = 'none'; $('#gc-touch').style.display = 'none';
    S.gcReady = false; save();
    bots.forEach((b, i) => ready.set(b.id, i < 3));
    renderPlayers();
    drawIdle();
  }
  function pauseRace() {
    if (phase !== 'race') return;
    phase = 'paused';
    overlay.innerHTML = `<div class="game-overlay"><div class="panel">
      <h2>Paused</h2><div class="dim" style="font-size:13px;margin-bottom:16px">Press P or tap resume</div>
      <div class="row" style="justify-content:center;gap:10px">
        <button class="btn btn-acc" id="gc-resume">Resume</button>
        <button class="btn" id="gc-quit">Quit to lobby</button>
      </div></div></div>`;
    $('#gc-resume').onclick = () => { overlay.innerHTML = ''; phase = 'race'; G.last = performance.now(); };
    $('#gc-quit').onclick = backToLobby;
  }

  function showIdleOverlay() {
    if (phase !== 'lobby') return;
    overlay.innerHTML = `<div class="game-overlay" style="background:rgba(3,4,5,.45)"><div class="panel" style="background:rgba(10,13,16,.85)">
      <div class="micro acc">Waiting for match</div>
      <h2 style="font-size:21px">${S.gcReady ? 'You are ready — waiting for the lobby…' : 'Ready up to start the countdown'}</h2>
      <div class="dim" style="font-size:13px;line-height:1.6">Players ready up on the left. The race begins automatically when the room is full.<br>
      Your car uses the <b style="color:var(--txt)">Paint Studio</b> colours and <b style="color:var(--txt)">Configurator</b> setup.</div>
    </div></div>`;
  }

  // keyboard + touch
  const keyMap = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down' };
  const kd = e => {
    if (!api.isActive()) return;
    if (keyMap[e.code]) { G.keys[keyMap[e.code]] = true; e.preventDefault(); }
    if (e.code === 'KeyP') { phase === 'race' ? pauseRace() : phase === 'paused' && $('#gc-resume')?.click(); }
    if (phase === 'race' && (e.code === 'KeyE' || e.code === 'KeyQ')) shift(e.code === 'KeyE' ? 1 : -1);
  };
  const ku = e => { if (keyMap[e.code]) G.keys[keyMap[e.code]] = false; };
  addEventListener('keydown', kd); addEventListener('keyup', ku);
  root.querySelectorAll('.touch-btn').forEach(b => {
    const k = b.dataset.k;
    const on = e => { e.preventDefault(); if (k === 'shift') shift(1); else G.keys[k] = true; };
    const off = () => { if (k !== 'shift') G.keys[k] = false; };
    b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off);
  });
  function shift(dir) {
    if (S.config.gearbox !== 'MANUAL') return;
    G.gear = clamp(G.gear + dir, 1, 6);
    G.rpm = clamp(G.rpm - dir * 1600, 1200, 6200);
    api.toast(dir > 0 ? 'Shifted up → ' + G.gear : '← Shifted down ' + G.gear);
  }

  function spawn() {
    const lane = (Math.random() * 3) | 0;
    G.traffic.push({ lane, y: -0.15, sp: 0.35 + Math.random() * 0.3, col: ['#8b95a1', '#5b7fa6', '#a65b5b', '#b8a24a'][(Math.random() * 4) | 0], passed: false });
    if (Math.random() > 0.55) G.pickups.push({ lane: (Math.random() * 3) | 0, y: -0.1, kind: Math.random() > 0.5 ? 'score' : 'life' });
  }

  function update(dt) {
    const stats = derivedStats(S.config);
    const manual = S.config.gearbox === 'MANUAL';
    const thr = G.keys.up ? 1 : 0, brk = G.keys.down ? 1 : 0;
    dyn.throttle = thr; dyn.brake = brk;
    const gearTop = [0, 55, 95, 135, 175, 215, 248][G.gear];
    if (!manual) {
      const target = G.keys.up ? gearTop : G.gear;
      G.gear = clamp(1 + Math.floor(G.speed / 42), 1, 6);
      G.rpm = clamp(1100 + (G.speed % 42) / 42 * 4200 + thr * 900, 900, 6400);
    } else {
      G.rpm = clamp(900 + (G.speed / gearTop) * 5200 + thr * 600, 900, 6800);
      if (G.rpm > 6400 && thr) G.speed -= 14 * dt; // over-rev limiter
    }
    if (thr) G.speed += (manual ? 26 : 30) * dt * (0.55 + stats.accel / 160);
    if (brk) G.speed -= 95 * dt;
    G.speed -= G.speed * 0.12 * dt + 2.2 * dt;
    G.speed = clamp(G.speed, 0, 248);
    G.topSpeed = Math.max(G.topSpeed || 0, G.speed);

    // steering: config steer ratio + suspension stiffness shape turn rate
    const steerPower = (22 - S.config.steer) * 0.055 + stats.handling / 300;
    const driftBonus = S.gcMode === 'drift' ? 1.35 : 1;
    if (G.keys.left) G.vx -= steerPower * driftBonus * dt * 3.2;
    if (G.keys.right) G.vx += steerPower * driftBonus * dt * 3.2;
    G.vx *= Math.pow(0.02, dt); // grip damping (AWD grips hardest)
    if (S.config.drive === 'AWD') G.vx *= 0.82;
    G.x = clamp(G.x + G.vx * dt * (0.4 + G.speed / 160), 0.06, 0.94);
    dyn.steer = clamp(G.vx * 60, -45, 45);

    const rough = S.gcMode === 'trail' ? (1 - S.config.stiffness / 130) : 0;
    G.shake = Math.max(0, G.shake - dt * 2) + (S.gcMode === 'trail' ? rough * Math.random() * 0.5 : 0);
    G.dist += G.speed * dt * 0.277;
    G.score += G.speed * dt * (S.gcMode === 'drift' && Math.abs(G.vx) > 0.25 ? 4 : 1.4);
    G.roadOff += G.speed * dt * 0.09;
    G.timeLeft -= dt;
    if (G.timeLeft <= 0) { endRace(); return; }

    if (Math.random() < dt * (0.7 + G.speed / 130)) spawn();
    const rel = 0.55 + G.speed / 200;
    G.traffic.forEach(t => {
      t.y += dt * rel * (1 - t.sp * 0.55);
      const sameLane = Math.abs(t.lane / 2 - (G.x - 0.5) * 1.4) < 0.30;
      if (!t.passed && t.y > 0.72 && t.y < 0.95) {
        if (sameLane && Math.abs(t.y - 0.84) < 0.07) {
          t.passed = true; G.lives--; G.shake = 1.4; G.speed *= 0.45;
          api.toast(G.lives > 0 ? `Collision! ${G.lives} ${G.lives === 1 ? 'life' : 'lives'} left` : 'Wrecked!');
          if (G.lives <= 0) endRace();
        } else if (!sameLane && Math.abs(t.lane / 2 - (G.x - 0.5) * 1.4) < 0.55) {
          t.passed = true; G.near++; G.score += 120; api.toast('Near miss +120');
        }
      }
    });
    G.traffic = G.traffic.filter(t => t.y < 1.15);
    G.pickups.forEach(p => {
      p.y += dt * rel * 0.8;
      if (Math.abs(p.y - 0.84) < 0.06 && Math.abs(p.lane / 2 - (G.x - 0.5) * 1.4) < 0.3) {
        p.got = true;
        if (p.kind === 'score') { G.score += 250; api.toast('Pickup +250'); }
        else { G.lives = Math.min(3, G.lives + 1); api.toast('Spare life'); }
      }
    });
    G.pickups = G.pickups.filter(p => p.y < 1.1 && !p.got);

    // shared dynamics
    dyn.speed = G.speed; dyn.rpm = S.vehicle.engineOn ? G.rpm : G.rpm * 0.4;
    dyn.gear = ['P', '1', '2', '3', '4', '5', '6'][G.gear];
    dyn.heading = (dyn.heading + G.vx * dt * 22 + 360) % 360;

    $('#gc-score').textContent = Math.round(G.score).toLocaleString();
    $('#gc-time').textContent = Math.max(0, Math.ceil(G.timeLeft));
    $('#gc-speed').textContent = speedVal(G.speed);
    $('#gc-speedunit').textContent = S.settings.speedUnit === 'mph' ? 'mph' : 'km/h';
    $('#gc-gear').textContent = dyn.gear + (manual && G.rpm > 5600 ? ' ▲' : '');
  }

  function drawCarShape(x, y, w, h, color, isPlayer) {
    ctx2d.save(); ctx2d.translate(x, y);
    ctx2d.fillStyle = 'rgba(0,0,0,.45)'; rr(w * 0.08, h * 0.04, w * 0.84, h * 0.94, w * 0.22); ctx2d.fill();
    const grad = ctx2d.createLinearGradient(-w / 2, 0, w / 2, 0);
    grad.addColorStop(0, shadeHex(color, -25)); grad.addColorStop(0.5, color); grad.addColorStop(1, shadeHex(color, -35));
    ctx2d.fillStyle = grad; rr(-w / 2, -h / 2, w, h, w * 0.28); ctx2d.fill();
    ctx2d.fillStyle = '#0b0f13'; rr(-w * 0.38, -h * 0.22, w * 0.76, h * 0.3, w * 0.12); ctx2d.fill();
    ctx2d.fillStyle = isPlayer ? 'rgba(255,255,255,.16)' : 'rgba(0,0,0,.25)';
    rr(-w * 0.36, h * 0.12, w * 0.72, h * 0.22, w * 0.1); ctx2d.fill();
    ctx2d.fillStyle = '#cfe9ff'; ctx2d.fillRect(-w * 0.42, -h / 2 + 3, w * 0.22, 5); ctx2d.fillRect(w * 0.2, -h / 2 + 3, w * 0.22, 5);
    ctx2d.fillStyle = '#ff3b47'; ctx2d.fillRect(-w * 0.42, h / 2 - 7, w * 0.22, 5); ctx2d.fillRect(w * 0.2, h / 2 - 7, w * 0.22, 5);
    if (isPlayer) {
      ctx2d.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--acc').trim() || '#ff6b1a';
      ctx2d.lineWidth = 2; rr(-w / 2 - 5, -h / 2 - 5, w + 10, h + 10, w * 0.3); ctx2d.stroke();
    }
    ctx2d.restore();
  }
  function shadeHex(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    const t = amt < 0 ? 0 : 255, p = Math.abs(amt) / 100;
    r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function rr(x, y, w, h, r) {
    ctx2d.beginPath();
    ctx2d.moveTo(x + r, y); ctx2d.arcTo(x + w, y, x + w, y + h, r); ctx2d.arcTo(x + w, y + h, x, y + h, r);
    ctx2d.arcTo(x, y + h, x, y, r); ctx2d.arcTo(x, y, x + w, y, r); ctx2d.closePath();
  }

  function drawScene() {
    const w = canvas.width, h = canvas.height;
    if (!w || !h) return;
    ctx2d.save();
    if (G.shake > 0.05) ctx2d.translate((Math.random() - 0.5) * G.shake * 7, (Math.random() - 0.5) * G.shake * 5);
    // shoulders
    ctx2d.fillStyle = S.gcMode === 'trail' ? '#171208' : '#0a0c0e'; ctx2d.fillRect(0, 0, w, h);
    const roadW = w * 0.52, rx = (w - roadW) / 2;
    ctx2d.fillStyle = S.gcMode === 'trail' ? '#241a10' : '#14181d'; ctx2d.fillRect(rx, 0, roadW, h);
    ctx2d.fillStyle = 'rgba(255,255,255,.5)';
    ctx2d.fillRect(rx - 3, 0, 3, h); ctx2d.fillRect(rx + roadW, 0, 3, h);
    // lane dashes
    const dashH = h * 0.09, gap = h * 0.07;
    ctx2d.fillStyle = 'rgba(255,255,255,.55)';
    for (let l = 1; l < 3; l++) {
      const lx = rx + roadW * l / 3;
      for (let y = -gap; y < h; y += dashH + gap) {
        const yy = y + (G.roadOff * h * 0.4 % (dashH + gap));
        ctx2d.fillRect(lx - 2, yy, 4, dashH);
      }
    }
    if (S.gcMode === 'trail') {
      ctx2d.fillStyle = 'rgba(0,0,0,.25)';
      for (let i = 0; i < 40; i++) {
        const px = rx + ((i * 137.5 + G.roadOff * 300) % roadW);
        const py = (i * 89.3 + G.roadOff * h * 0.3) % h;
        ctx2d.beginPath(); ctx2d.arc(px, py, 3 + (i % 4), 0, 7); ctx2d.fill();
      }
    }
    // pickups
    G.pickups.forEach(p => {
      const px = rx + roadW * (p.lane + 0.5) / 3, py = p.y * h;
      ctx2d.save(); ctx2d.translate(px, py); ctx2d.rotate(performance.now() * 0.003);
      ctx2d.fillStyle = p.kind === 'life' ? '#37d99a' : '#ffc61a';
      ctx2d.shadowColor = ctx2d.fillStyle; ctx2d.shadowBlur = 14;
      ctx2d.beginPath(); ctx2d.arc(0, 0, 11, 0, 7); ctx2d.fill();
      ctx2d.shadowBlur = 0; ctx2d.fillStyle = '#111';
      ctx2d.font = 'bold 13px sans-serif'; ctx2d.textAlign = 'center'; ctx2d.textBaseline = 'middle';
      ctx2d.fillText(p.kind === 'life' ? '+' : '★', 0, 1);
      ctx2d.restore();
    });
    // traffic
    G.traffic.forEach(t => {
      const px = rx + roadW * (t.lane + 0.5) / 3, py = t.y * h;
      drawCarShape(px, py, roadW * 0.2, h * 0.16, t.col, false);
    });
    // player
    const px = rx + roadW * G.x, py = h * 0.84;
    ctx2d.save(); ctx2d.translate(px, py); ctx2d.rotate(G.vx * 0.35);
    ctx2d.translate(-px, -py);
    drawCarShape(px, py, roadW * 0.21, h * 0.17, S.paint.color, true);
    ctx2d.restore();
    // speed lines
    if (G.speed > 150) {
      ctx2d.strokeStyle = 'rgba(255,255,255,.14)'; ctx2d.lineWidth = 2;
      for (let i = 0; i < 8; i++) {
        const lx = (i * 173 + G.roadOff * 900) % w, ly = (i * 211 + performance.now() * 0.6) % h;
        ctx2d.beginPath(); ctx2d.moveTo(lx, ly); ctx2d.lineTo(lx, ly + 46); ctx2d.stroke();
      }
    }
    ctx2d.restore();
    // lives
    ctx2d.fillStyle = '#fff'; ctx2d.font = '600 13px sans-serif'; ctx2d.textAlign = 'left';
    ctx2d.fillStyle = 'rgba(0,0,0,.5)'; rr(12, h - 34, 96, 24, 8); ctx2d.fill();
    ctx2d.fillStyle = '#ff5b66';
    for (let i = 0; i < G.lives; i++) { ctx2d.beginPath(); ctx2d.arc(28 + i * 24, h - 22, 6, 0, 7); ctx2d.fill(); }
    ctx2d.fillStyle = 'rgba(255,255,255,.75)'; ctx2d.font = '11px sans-serif';
    ctx2d.fillText(`${(G.dist / 1000).toFixed(2)} km`, 92, h - 18);
  }

  function fit() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 1.75);
    const w = Math.max(2, Math.round(r.width * dpr)), h = Math.max(2, Math.round(r.height * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  }
  function drawIdle() {
    fit();
    G.speed = 0; G.traffic = []; G.pickups = []; G.x = 0.5;
    drawScene();
  }

  function loop(ts) {
    if (!alive) return;
    if (api.isActive()) {
      fit();
      if (phase === 'race') {
        const dt = clamp((ts - G.last) / 1000, 0, 0.05); G.last = ts;
        if (!S.vehicle.engineOn) { /* still drivable in-game */ }
        update(dt);
        if (phase === 'race') drawScene();
      } else if (phase === 'lobby') {
        drawIdle();
      } else if (phase === 'countdown' || phase === 'paused' || phase === 'finished') {
        drawScene();
      }
    }
    raf = requestAnimationFrame(loop);
  }

  renderPlayers(); renderModes(); showIdleOverlay();
  raf = requestAnimationFrame(loop);
  api.onKill(() => {
    alive = false; cancelAnimationFrame(raf); clearInterval(readyTimer);
    removeEventListener('keydown', kd); removeEventListener('keyup', ku);
    dyn.throttle = 0; dyn.brake = 0;
  });
}
