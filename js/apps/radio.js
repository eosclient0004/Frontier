// Radio / Comms — player voice channels (listening to other players, PTT).
// Simulated squad chatter + real push-to-talk level meter (mic if granted).
import { S, ROSTER, save, avatarStyle, initials, nowTime, busOn } from '../state.js';
import { icon } from '../icons.js';

const CHANNELS = [
  { id: 'lobby', name: 'Lobby', desc: 'Matchmaking' },
  { id: 'squad1', name: 'Squad 1', desc: 'Your team' },
  { id: 'race', name: 'Race Control', desc: 'Officials' },
  { id: 'pit', name: 'Pit Crew', desc: 'Setup & tyres' },
];
const LINES = {
  lobby: [
    'Anyone readying up for Sprint GP?',
    'Lobby is full, that was quick.',
    'Check your tyre pressures before we roll out.',
    'New paint on the TrailHawk looks clean.',
    'Two spots left, who is in?',
    'Queue popped in under a minute this time.',
  ],
  squad1: [
    'Copy, moving to the ridge line now.',
    'Tyres are feeling soft on the descent, careful.',
    'I have eyes on the next checkpoint.',
    'Hold position, support is thirty seconds out.',
    'That overtake was textbook, nicely done.',
    'Fuel strategy: one stop should be enough.',
  ],
  race: [
    'Race Control to all drivers, track is green.',
    'Sector two is wet, expect reduced grip.',
    'Reminder: pit limiter applies in the marked zone.',
    'Yellow flag cleared, resume racing.',
  ],
  pit: [
    'Stiffness up two clicks for the next stint.',
    'Pressures look good at 254 all round.',
    'Manual box this time, watch your shift lights.',
    'AWD split set to 50/50 for the trail section.',
  ],
};

export default function mountRadio(root, api) {
  if (!S.radioLogs) S.radioLogs = {};
  root.innerHTML = `
  <div class="radio-layout">
    <div class="radio-side">
      <div class="micro" style="padding:16px 16px 8px">Voice channels</div>
      <div id="rd-channels"></div>
      <div class="divider" style="margin:12px 16px"></div>
      <div class="micro" style="padding:0 16px 8px">In channel</div>
      <div id="rd-members"></div>
    </div>
    <div class="radio-main">
      <div class="row" style="padding:14px 20px 0;justify-content:space-between">
        <div>
          <div style="font-size:17px;font-weight:700" id="rd-title">Lobby</div>
          <div class="dim" style="font-size:12px" id="rd-sub"></div>
        </div>
        <span class="pill green" id="rd-dnd-pill" style="display:none">DND on</span>
      </div>
      <div class="chat-log" id="rd-log"></div>
      <div class="ptt-zone">
        <button class="ptt-btn" id="rd-ptt" title="Hold to talk (or hold SPACE)">${icon('mic')}</button>
        <div style="flex:none;width:118px">
          <div class="micro">Push-to-talk</div>
          <div id="rd-ptt-state" style="font-size:12.5px;margin-top:3px" class="dim">Hold to transmit</div>
        </div>
        <div class="meter" id="rd-meter">${Array.from({ length: 22 }, () => '<i style="height:4px"></i>').join('')}</div>
        <div class="row" style="flex:1;min-width:150px">
          <input class="txt" id="rd-text" placeholder="Type a message…" style="flex:1;border-radius:22px">
          <button class="iconbtn" id="rd-send" style="background:var(--acc);color:#171106">${icon('send', 'sm')}</button>
        </div>
      </div>
    </div>
  </div>`;

  const $ = s => root.querySelector(s);
  const logEl = $('#rd-log');
  let speakingId = null;

  const members = () => ROSTER.filter(p => p.status !== 'racing' || S.radioChannel === 'race' || p.id === 'you');
  const isMuted = id => S.radioMuted.includes(id);

  function renderChannels() {
    $('#rd-channels').innerHTML = CHANNELS.map(c => `
      <button class="chan ${S.radioChannel === c.id ? 'on' : ''}" data-ch="${c.id}">
        <span style="color:var(--acc)">${icon('radio', 'sm')}</span>
        <span><span class="cn">${c.name}</span><br><span class="cm">${c.desc}</span></span>
        ${c.id === S.radioChannel ? '<span class="live-dot"></span>' : ''}
      </button>`).join('');
    $('#rd-channels').querySelectorAll('[data-ch]').forEach(b => b.onclick = () => {
      S.radioChannel = b.dataset.ch; save();
      renderChannels(); renderMembers(); renderLog(); seedIfEmpty();
      api.toast(`Joined ${CHANNELS.find(c => c.id === S.radioChannel).name}`);
    });
  }
  function renderMembers() {
    const list = members();
    $('#rd-members').innerHTML = list.map(p => `
      <div class="member ${speakingId === p.id ? 'speaking' : ''}" data-m="${p.id}">
        <div class="avatar" style="${avatarStyle(p)}">${initials(p.name)}<span class="presence" style="background:${p.status === 'racing' ? 'var(--warn)' : 'var(--good)'}"></span></div>
        <div><div class="mn">${p.name}</div><div class="ms">${p.id === 'you' ? 'You · transmitting' : p.status} · ${p.level} lvl</div></div>
        ${p.id !== 'you' ? `<button class="micbtn ${isMuted(p.id) ? 'muted' : ''}" data-mute="${p.id}" title="${isMuted(p.id) ? 'Unmute' : 'Mute'}">${icon(isMuted(p.id) ? 'micOff' : 'mic', 'sm')}</button>` : ''}
      </div>`).join('');
    $('#rd-members').querySelectorAll('[data-mute]').forEach(b => b.onclick = () => {
      const id = b.dataset.mute;
      S.radioMuted = isMuted(id) ? S.radioMuted.filter(x => x !== id) : [...S.radioMuted, id];
      save(); renderMembers();
      api.toast(isMuted(id) ? `Muted ${ROSTER.find(p => p.id === id).name}` : 'Unmuted');
    });
    const ch = CHANNELS.find(c => c.id === S.radioChannel);
    $('#rd-title').textContent = ch.name;
    $('#rd-sub').textContent = `${list.length} online · ${ch.desc}`;
  }
  function pushMsg(ch, who, text, mine = false) {
    (S.radioLogs[ch] = S.radioLogs[ch] || []).push({ who, text, mine, t: nowTime() });
    if (S.radioLogs[ch].length > 60) S.radioLogs[ch] = S.radioLogs[ch].slice(-60);
    save();
    if (ch === S.radioChannel) renderLog(true);
  }
  function renderLog(scroll = false) {
    const msgs = S.radioLogs[S.radioChannel] || [];
    logEl.innerHTML = msgs.length ? msgs.map(m => {
      const p = ROSTER.find(x => x.id === m.who) || { name: 'You', hue: 28 };
      return `<div class="msg ${m.mine ? 'me' : 'them'}">
        <div class="who" style="${m.mine ? '' : `color:hsl(${p.hue} 80% 68%)`}">${p.name}</div>
        ${escapeHtml(m.text)}<time>${m.t}</time></div>`;
    }).join('') : '<div class="empty-note">Channel is quiet. Hold PTT and say something.</div>';
    if (scroll) logEl.scrollTop = logEl.scrollHeight;
  }
  const escapeHtml = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function seedIfEmpty() {
    const ch = S.radioChannel;
    if ((S.radioLogs[ch] || []).length) return;
    const pool = LINES[ch] || LINES.lobby;
    const others = ROSTER.filter(p => p.id !== 'you');
    for (let i = 0; i < 3; i++) {
      const who = others[(Math.random() * others.length) | 0];
      pushMsg(ch, who.id, pool[(Math.random() * pool.length) | 0]);
    }
    renderLog(true);
  }

  // ---- simulated incoming transmissions ----
  let alive = true;
  const chatter = setInterval(() => {
    if (!alive || !api.isActive() || S.settings.dnd) return;
    const pool = LINES[S.radioChannel] || LINES.lobby;
    const candidates = ROSTER.filter(p => p.id !== 'you' && !isMuted(p.id));
    if (!candidates.length) return;
    const who = candidates[(Math.random() * candidates.length) | 0];
    speakingId = who.id; renderMembers();
    api.notify(`${who.name} · ${CHANNELS.find(c => c.id === S.radioChannel).name}`, pool[(Math.random() * pool.length) | 0]);
    setTimeout(() => {
      if (!alive) return;
      pushMsg(S.radioChannel, who.id, pool[(Math.random() * pool.length) | 0]);
      speakingId = null; if (api.isActive()) renderMembers();
    }, 1600);
  }, 9000);

  // ---- PTT + meter ----
  const meterBars = [...root.querySelectorAll('#rd-meter i')];
  let pttHeld = false, pttStart = 0, micStream = null, micAnalyser = null, micCtx = null;
  async function ensureMic() {
    if (micAnalyser || micStream) return;
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micCtx = new (window.AudioContext || window.webkitAudioContext)();
      const src = micCtx.createMediaStreamSource(micStream);
      micAnalyser = micCtx.createAnalyser(); micAnalyser.fftSize = 256;
      src.connect(micAnalyser);
    } catch (e) { /* simulated meter fallback */ }
  }
  function setMeter(level) {
    const lit = Math.round(level * meterBars.length);
    meterBars.forEach((b, i) => {
      b.style.height = (4 + Math.abs(Math.sin(i * 1.7 + performance.now() * 0.01)) * 26 * (pttHeld || speakingId ? 1 : 0.12)) + 'px';
      b.className = i < lit ? (i > 17 ? 'hot3' : i > 12 ? 'hot2' : 'hot') : '';
    });
  }
  function setPTT(on) {
    if (pttHeld === on) return;
    pttHeld = on; if (on) pttStart = performance.now();
    $('#rd-ptt').classList.toggle('tx', on);
    $('#rd-ptt-state').textContent = on ? 'Transmitting…' : 'Hold to transmit';
    $('#rd-ptt-state').style.color = on ? 'var(--bad)' : '';
    speakingId = on ? 'you' : null;
    renderMembers();
    if (on) { ensureMic(); }
    else if (api.isActive() && performance.now() - pttStart > 700) pushMsg(S.radioChannel, 'you', 'Transmission ended.', true);
  }
  const pttBtn = $('#rd-ptt');
  pttBtn.addEventListener('pointerdown', e => { e.preventDefault(); setPTT(true); });
  addEventListener('pointerup', () => setPTT(false));
  pttBtn.addEventListener('pointerleave', () => setPTT(false));
  const keyDown = e => {
    if (!api.isActive()) return;
    if (e.code === 'Space' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); setPTT(true); }
  };
  const keyUp = e => { if (e.code === 'Space') setPTT(false); };
  addEventListener('keydown', keyDown); addEventListener('keyup', keyUp);

  const sendText = () => {
    const v = $('#rd-text').value.trim(); if (!v) return;
    pushMsg(S.radioChannel, 'you', v, true);
    $('#rd-text').value = '';
    setTimeout(() => {
      if (!alive || !api.isActive()) return;
      const who = ROSTER.filter(p => p.id !== 'you')[(Math.random() * 7) | 0];
      speakingId = who.id; renderMembers();
      setTimeout(() => { if (alive) { pushMsg(S.radioChannel, who.id, ['Copy that.', 'Roger, loud and clear.', '10-4, see you at the start line.', 'Good call.'][Math.random() * 4 | 0]); speakingId = null; renderMembers(); } }, 1400);
    }, 1600);
  };
  $('#rd-send').onclick = sendText;
  $('#rd-text').addEventListener('keydown', e => { if (e.key === 'Enter') sendText(); });

  const offSettings = busOn('settings', () => { $('#rd-dnd-pill').style.display = S.settings.dnd ? '' : 'none'; });

  let raf = 0;
  (function loop() {
    if (!alive) return;
    if (api.isActive()) {
      let level = 0;
      if (pttHeld) {
        if (micAnalyser) {
          const d = new Uint8Array(micAnalyser.fftSize);
          micAnalyser.getByteTimeDomainData(d);
          level = d.reduce((s, v) => s + Math.abs(v - 128), 0) / d.length / 40;
        } else level = 0.45 + Math.sin(performance.now() * 0.02) * 0.2 + Math.random() * 0.25;
      } else if (speakingId) level = 0.5 + Math.random() * 0.4;
      setMeter(Math.min(1, level));
    }
    raf = requestAnimationFrame(loop);
  })();

  renderChannels(); renderMembers(); seedIfEmpty(); renderLog(true);
  $('#rd-dnd-pill').style.display = S.settings.dnd ? '' : 'none';
  api.onKill(() => {
    alive = false; clearInterval(chatter); cancelAnimationFrame(raf);
    removeEventListener('keydown', keyDown); removeEventListener('keyup', keyUp);
    offSettings();
    micStream?.getTracks().forEach(t => t.stop());
    micCtx?.close().catch(() => {});
  });
}
