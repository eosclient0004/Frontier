// Procedural ambience: cavern rumble, water press, whale song, eel crackle.
// No audio files — everything is synthesised with WebAudio on first gesture.

export const SOUND = (() => {
  // Set true by unlock() from a real user gesture (click/keydown). Until then
  // init() is a no-op so we never trip the browser's autoplay policy.
  let unlocked = false;
  let ctx = null;
  let master = null;
  let started = false;
  let nodes = {};
  let whaleTimer = null;
  let crackleActive = 0;

  function makeNoiseBuffer(seconds = 3.0) {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      // pink-ish noise via three-pole filter
      b0 = 0.99765 * b0 + w * 0.0990460;
      b1 = 0.96300 * b1 + w * 0.2965164;
      b2 = 0.57000 * b2 + w * 1.0526913;
      d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.18;
    }
    return buf;
  }

  function loopNoise(buffer, gainVal, filterType, freq, q = 0.7) {
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const filt = ctx.createBiquadFilter();
    filt.type = filterType;
    filt.frequency.value = freq;
    filt.Q.value = q;
    const g = ctx.createGain();
    g.gain.value = gainVal;
    src.connect(filt).connect(g).connect(master);
    src.start();
    return { src, filt, g };
  }

  function init() {
    if (started) return;
    // Browsers refuse to start an AudioContext without a user gesture, and each
    // attempt logs a warning. Never construct one until a gesture has unlocked
    // audio, otherwise a non-gesture path (e.g. the cinematic auto-start) floods
    // the console and still produces silence.
    if (!unlocked) return;
    started = true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      // Some browsers create the context 'suspended' until a gesture; only
      // construct it once we know we are inside one.
      ctx = new AC();
    } catch (e) {
      started = false;
      return;
    }
    master = ctx.createGain();
    master.gain.value = 0.0;
    master.connect(ctx.destination);
    // slow fade-in
    master.gain.linearRampToValueAtTime(0.85, ctx.currentTime + 4.0);

    const noise = makeNoiseBuffer(4.0);
    // deep cavern rumble (very low, filtered)
    nodes.rumble = loopNoise(noise, 0.30, 'lowpass', 90, 0.9);
    // water above: broadband hiss, gently band-passed
    nodes.press = loopNoise(noise, 0.10, 'bandpass', 620, 0.5);
    // air-cavern air movement
    nodes.air = loopNoise(noise, 0.055, 'highpass', 2200, 0.4);

    // slow LFO on the water press so it "breathes"
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.055;
    const lfoG = ctx.createGain();
    lfoG.gain.value = 0.05;
    lfo.connect(lfoG).connect(nodes.press.g.gain);
    lfo.start();
    nodes.lfo = lfo;

    scheduleWhaleSong();
    // start a distant water drip pattern
    drip();
  }

  // distant whale call: sine glides with a soft attack
  function whaleCall() {
    if (!ctx) return;
    const t0 = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    const g = ctx.createGain();
    const g2 = ctx.createGain();
    const filt = ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.value = 900;
    const base = 110 + Math.random() * 70;
    osc.frequency.setValueAtTime(base, t0);
    osc.frequency.exponentialRampToValueAtTime(base * 1.6, t0 + 1.1);
    osc.frequency.exponentialRampToValueAtTime(base * 0.75, t0 + 2.6);
    osc2.frequency.setValueAtTime(base * 0.5, t0);
    osc2.frequency.exponentialRampToValueAtTime(base * 0.8, t0 + 1.4);
    osc2.frequency.exponentialRampToValueAtTime(base * 0.36, t0 + 3.0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.09, t0 + 0.5);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 3.2);
    g2.gain.value = 0.35;
    osc.connect(g);
    osc2.connect(g2).connect(g);
    g.connect(filt).connect(master);
    osc.start(t0); osc.stop(t0 + 3.4);
    osc2.start(t0); osc2.stop(t0 + 3.4);
  }

  function scheduleWhaleSong() {
    clearTimeout(whaleTimer);
    whaleTimer = setTimeout(() => {
      if (ctx && ctx.state === 'running') whaleCall();
      // occasional double call
      if (Math.random() > 0.4) setTimeout(() => ctx && whaleCall(), 3800);
      scheduleWhaleSong();
    }, 9000 + Math.random() * 14000);
  }

  // soft water drip into the cavern (the ceiling weeping)
  function drip() {
    if (!ctx) return;
    const t0 = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    const f = 700 + Math.random() * 1100;
    osc.frequency.setValueAtTime(f, t0);
    osc.frequency.exponentialRampToValueAtTime(f * 0.55, t0 + 0.09);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.035, t0 + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
    osc.connect(g).connect(master);
    osc.start(t0); osc.stop(t0 + 0.25);
    setTimeout(drip, 500 + Math.random() * 5200);
  }

  // electrical crackle for the eel — call with intensity 0..1
  function crackle(intensity = 1) {
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    if (now - crackleActive < 0.06) return;
    crackleActive = now;
    const dur = 0.05 + Math.random() * 0.09;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = Math.pow(1 - i / len, 2.2);
      d[i] = (Math.random() * 2 - 1) * env * (Math.random() > 0.6 ? 1 : 0.35);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1400;
    const g = ctx.createGain();
    g.gain.value = 0.16 * Math.min(1.5, intensity);
    src.connect(hp).connect(g).connect(master);
    src.start();
    // low thump tail
    if (Math.random() > 0.5) {
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.setValueAtTime(70, ctx.currentTime);
      o.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.25);
      const og = ctx.createGain();
      og.gain.setValueAtTime(0.12 * intensity, ctx.currentTime);
      og.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.3);
      o.connect(og).connect(master);
      o.start(); o.stop(ctx.currentTime + 0.32);
    }
  }

  // sonar ping on scan
  function ping() {
    if (!ctx || ctx.state !== 'running') return;
    const t0 = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(1400, t0);
    o.frequency.exponentialRampToValueAtTime(560, t0 + 0.5);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.14, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.1);
    const delay = ctx.createDelay();
    delay.delayTime.value = 0.23;
    const fb = ctx.createGain();
    fb.gain.value = 0.32;
    o.connect(g).connect(master);
    g.connect(delay).connect(fb).connect(delay);
    delay.connect(master);
    o.start(t0); o.stop(t0 + 1.2);
  }

  function unlock() {
    unlocked = true;
    if (!started) init();
    resume();
  }

  function resume() {
    if (ctx && ctx.state === 'suspended') ctx.resume();
  }

  function setVolume(v) {
    if (master) master.gain.linearRampToValueAtTime(v, ctx.currentTime + 0.6);
  }

  return { init, unlock, whaleCall, crackle, ping, resume, setVolume, get ready() { return !!ctx; } };
})();
