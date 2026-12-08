/* ==========================================================================
   site.js — nav, reveals, hero + garage scenes, consent, legal pages
   Vanilla ES modules, no dependencies.
   ========================================================================== */

import { createCarScene, PAINT_PRESETS } from './car.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const onIdle = (fn) => (window.requestIdleCallback ? window.requestIdleCallback(fn, { timeout: 1200 }) : setTimeout(fn, 1));

/* ------------------------------------------------------------------ nav -- */
function initNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const toggle = nav.querySelector('.nav-toggle');
  const stuck = () => nav.classList.toggle('is-stuck', window.scrollY > 12);
  stuck();
  window.addEventListener('scroll', stuck, { passive: true });

  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('.nav-links a').forEach((a) =>
    a.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle?.setAttribute('aria-expanded', 'false');
    })
  );
}

/* --------------------------------------------------------------- reveal -- */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window) || reducedMotion.matches) {
    els.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );
  els.forEach((el) => io.observe(el));
}

/* ------------------------------------------------------------ hero scene -- */
function initHero() {
  const host = document.querySelector('.stage-canvas');
  const hero = document.querySelector('.hero');
  if (!host) return null;
  // render at the roomy desktop framing and let CSS fit it to the box, so the
  // car keeps its place in the composition on tall screens too
  host.style.aspectRatio = '2.35';
  host.style.height = 'auto';
  const canvas = document.createElement('canvas');
  host.appendChild(canvas);
  const scene = createCarScene(canvas, { paint: PAINT_PRESETS.obsidian, autoSpin: true, startAngle: 0.72 });
  document.body.dataset.hasScenes = '1';
  setTimeout(() => hero?.classList.add('is-ready'), 900);
  return scene;
}

/* --------------------------------------------------- hero paint picker ---- */
function initHeroPicker(hero) {
  if (!hero) return;
  const rail = document.querySelector('.model-rail');
  if (!rail) return;
  const label = rail.querySelector('[data-paint-label]');
  const names = { '#0d0f0e': 'Obsidian', '#2b3033': 'Graphite', '#767d7c': 'Titanium', '#d9dcd5': 'Mineral', '#3df58e': 'Signal' };
  rail.querySelectorAll('[data-swatch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const hex = btn.dataset.swatch;
      rail.querySelectorAll('[data-swatch]').forEach((b) => b.setAttribute('aria-checked', String(b === btn)));
      hero.setPaint(hex);
      if (label) label.textContent = names[hex] || 'Custom';
      // keep the garage in step when you scroll down to it
      document.querySelectorAll('.garage .swatches [data-swatch]').forEach((b) =>
        b.setAttribute('aria-checked', String(b.dataset.swatch === hex))
      );
      const gLabel = document.querySelector('.garage [data-paint-label]');
      if (gLabel) gLabel.textContent = names[hex] || 'Custom';
    });
  });
}

/* ---------------------------------------------------------- garage scene -- */
function initGarage(hero) {
  const host = document.querySelector('.garage-stage');
  if (!host) return;
  host.style.minHeight = '0';
  const canvas = document.createElement('canvas');
  host.appendChild(canvas);
  const scene = createCarScene(canvas, { paint: PAINT_PRESETS.obsidian, autoSpin: true, startAngle: 2.2 });

  const readouts = document.querySelectorAll('[data-paint-label]');
  const setPaintLabels = (text) => readouts.forEach((n) => (n.textContent = text));
  const nameOf = (hex) => {
    const hit = Object.entries(PAINT_PRESETS).find(([, v]) => v.toLowerCase() === hex.toLowerCase());
    return hit ? hit[0][0].toUpperCase() + hit[0].slice(1) : 'Custom';
  };

  document.querySelectorAll('[data-swatch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const hex = btn.dataset.swatch;
      document.querySelectorAll('[data-swatch]').forEach((b) => b.setAttribute('aria-checked', String(b === btn)));
      scene.setPaint(hex);
      hero?.setPaint(hex);
      setPaintLabels(nameOf(hex));
      document.querySelectorAll('.model-rail [data-swatch]').forEach((b) =>
        b.setAttribute('aria-checked', String(b.dataset.swatch === hex))
      );
    });
  });

  document.querySelectorAll('[data-finish]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-finish]').forEach((b) => b.setAttribute('aria-checked', String(b === btn)));
      const finish = btn.dataset.finish;
      scene.setFinish(finish);
      hero?.setFinish(finish);
      const specPow = { Gloss: '1.0', Satin: '0.62', Matte: '0.34', Metallic: '1.24' }[finish];
      const out = document.querySelector('[data-finish-label]');
      if (out) out.textContent = finish;
      const gloss = document.querySelector('[data-gloss]');
      if (gloss) gloss.textContent = specPow;
    });
  });

  const lift = document.querySelector('[data-lift]');
  if (lift) {
    const paint = () => lift.style.setProperty('--fill', `${lift.value}%`);
    paint();
    lift.addEventListener('input', () => {
      paint();
      const v = Number(lift.value);
      const mm = Math.round((v - 50) * 0.8);
      const out = document.querySelector('[data-lift-label]');
      if (out) out.textContent = `${mm > 0 ? '+' : ''}${mm} mm`;
      scene.setLift(mm / 1000);
      hero?.setLift(mm / 1000);
    });
  }

  document.querySelectorAll('[data-nudge]').forEach((btn) => {
    btn.addEventListener('click', () => scene.nudge(Number(btn.dataset.nudge)));
  });
}

/* ------------------------------------------------------------- spec count -- */
function initSpecs() {
  const specs = document.querySelectorAll('[data-count]');
  if (!specs.length) return;
  const run = (el) => {
    const to = Number(el.dataset.count);
    const dec = Number(el.dataset.dec || 0);
    if (reducedMotion.matches) {
      el.textContent = to.toFixed(dec);
      return;
    }
    const dur = 1100;
    const t0 = performance.now();
    el.closest('.spec')?.classList.add('is-hot');
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      el.textContent = (to * e).toFixed(dec);
      if (k < 1) requestAnimationFrame(step);
      else setTimeout(() => el.closest('.spec')?.classList.remove('is-hot'), 700);
    };
    requestAnimationFrame(step);
  };

  if (!('IntersectionObserver' in window)) {
    specs.forEach(run);
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          run(e.target);
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.6 }
  );
  specs.forEach((el) => io.observe(el));
}

/* ---------------------------------------------------------------- consent -- */
const CONSENT_KEY = 'autospace.consent.v1';

function readConsent() {
  try {
    return JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null');
  } catch {
    return null;
  }
}

function writeConsent(value) {
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ ...value, at: new Date().toISOString() }));
  } catch {
    /* storage blocked — the banner will simply show again next visit */
  }
}

function initConsent() {
  const banner = document.querySelector('[data-cookie-banner]');
  const modal = document.querySelector('[data-cookie-modal]');
  if (!banner || !modal) return;

  const toggles = [...modal.querySelectorAll('[data-pref]')];
  const state = readConsent();

  const syncToggles = (src) => {
    toggles.forEach((t) => {
      const on = src ? Boolean(src[t.dataset.pref]) : t.dataset.pref === 'essential';
      t.setAttribute('aria-checked', String(on));
      if (t.dataset.pref === 'essential') {
        t.setAttribute('aria-disabled', 'true');
        t.tabIndex = -1;
      }
    });
  };

  const close = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  };
  const open = () => {
    syncToggles(readConsent());
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    modal.querySelector('.modal-card')?.focus();
  };

  const save = (value) => {
    writeConsent(value);
    banner.classList.remove('is-shown');
    close();
  };

  if (!state) onIdle(() => banner.classList.add('is-shown'));

  banner.querySelector('[data-accept]')?.addEventListener('click', () =>
    save({ essential: true, diagnostics: false, marketing: false })
  );
  banner.querySelector('[data-reject]')?.addEventListener('click', () =>
    save({ essential: true, diagnostics: false, marketing: false })
  );
  banner.querySelector('[data-manage]')?.addEventListener('click', open);
  document.querySelectorAll('[data-open-prefs]').forEach((b) => b.addEventListener('click', open));

  toggles.forEach((t) =>
    t.addEventListener('click', () => {
      if (t.dataset.pref === 'essential') return;
      t.setAttribute('aria-checked', t.getAttribute('aria-checked') === 'true' ? 'false' : 'true');
    })
  );

  modal.querySelector('[data-save]')?.addEventListener('click', () => {
    save({
      essential: true,
      diagnostics: toggles.find((t) => t.dataset.pref === 'diagnostics')?.getAttribute('aria-checked') === 'true',
      marketing: toggles.find((t) => t.dataset.pref === 'marketing')?.getAttribute('aria-checked') === 'true',
    });
  });
  modal.querySelector('[data-close]')?.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
  });
}

/* ----------------------------------------------------------------- legal -- */
function initLegal() {
  const bar = document.querySelector('.doc-progress');
  const links = [...document.querySelectorAll('.toc a')];
  const sections = links
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (bar) {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
  }

  if (links.length && sections.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === `#${e.target.id}`));
        }
      },
      { rootMargin: '-15% 0px -70% 0px' }
    );
    sections.forEach((s) => io.observe(s));
  }

  document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = String(new Date().getFullYear())));
}

/* ------------------------------------------------------------------ boot -- */
function boot() {
  initNav();
  initReveal();
  const hero = initHero();
  initHeroPicker(hero);
  initGarage(hero);
  initSpecs();
  initConsent();
  initLegal();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
