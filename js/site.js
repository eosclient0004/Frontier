/* ============================================================
   AUTOSPACE — site behaviour
   Deliberately small: reveal on scroll, a paint picker, the mode
   tabs, the circuit preview and a few restrained micro-moments.
   ============================================================ */

import { carSide, carTop, PAINTS } from './vehicle.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------
   1. Hero car + paint picker
   ------------------------------------------------------------ */
const heroCar = $('#heroCar');
const swatches = $('#swatches');
const paintName = $('#paintName');
let currentPaint = PAINTS[0];

function paintCar(el, paint, opts = {}) {
  el.innerHTML = carSide(paint, { rim: paint.rim, ...opts });
}

if (heroCar) {
  paintCar(heroCar, currentPaint, { hero: true });

  PAINTS.forEach((p) => {
    const b = document.createElement('button');
    b.className = 'swatch';
    b.style.background = p.color;
    b.setAttribute('aria-label', p.name + ' paint');
    b.setAttribute('aria-pressed', p.id === currentPaint.id ? 'true' : 'false');
    b.addEventListener('click', () => {
      if (p.id === currentPaint.id) return;
      currentPaint = p;
      $$('.swatch', swatches).forEach((s) => s.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true');
      paintName.innerHTML = '<b>' + p.name + '</b>';
      heroCar.style.opacity = '0.35';
      heroCar.style.transform = 'translateY(4px) scale(.995)';
      setTimeout(() => {
        paintCar(heroCar, p, { hero: true });
        heroCar.style.opacity = '1';
        heroCar.style.transform = 'none';
      }, reduced ? 0 : 180);
      paintAll();
    });
    swatches.appendChild(b);
  });

  /* pointer parallax — capped so it reads as weight, not a toy */
  const stage = $('.stage-inner');
  if (stage && !reduced) {
    let raf = 0, tx = 0, ty = 0;
    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(() => {
        stage.style.transform = `translate3d(${tx * -5}px, ${ty * -3}px, 0)`;
        stage.style.transition = 'transform .5s cubic-bezier(.16,1,.3,1)';
        raf = 0;
      });
    });
    stage.addEventListener('pointerleave', () => { stage.style.transform = 'none'; });
  }
}

/* keep every car on the page in the chosen paint */
function paintAll() {
  $$('.js-car').forEach((el) => paintCar(el, currentPaint));
  $$('.garage-card').forEach((card) => {
    $('.car', card).innerHTML = carSide(currentPaint, { rim: currentPaint.rim });
    $('.car-top', card).innerHTML = carTop(currentPaint, { rim: currentPaint.rim });
  });
}

/* ------------------------------------------------------------
   2. Mode tabs
   ------------------------------------------------------------ */
const modeSwitch = $('#modeSwitch');
if (modeSwitch) {
  const tabs = $$('[role="tab"]', modeSwitch);
  const select = (i) => {
    tabs.forEach((t, j) => {
      t.setAttribute('aria-selected', j === i ? 'true' : 'false');
      t.tabIndex = j === i ? 0 : -1;
    });
    $$('.mode-panel').forEach((p, j) => p.classList.toggle('is-active', j === i));
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const next = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
      select(next);
      tabs[next].focus();
    });
  });
}

/* ------------------------------------------------------------
   3. Circuit map
   ------------------------------------------------------------ */
const TRACKS = [
  'M95 340 C76 310 78 240 85 200 C93 160 111 124 140 100 C169 76 222 62 260 58 C298 54 347 64 370 78 C393 93 381 138 398 145 C415 152 446 114 470 120 C494 126 528 150 540 180 C552 210 553 268 540 300 C527 332 497 358 462 372 C427 386 374 381 330 382 C286 383 239 385 200 378 C161 371 114 370 95 340 Z',
  'M120 110 C149 88 219 79 250 86 C281 93 307 131 306 152 C305 173 242 194 242 214 C242 234 275 266 306 272 C337 278 397 268 430 252 C463 236 483 175 502 178 C521 181 548 237 544 268 C540 299 516 347 480 364 C444 381 377 377 330 372 C283 367 235 335 196 332 C157 329 116 371 96 352 C76 333 74 260 78 220 C82 180 91 132 120 110 Z',
  'M120 296 C114 263 122 204 142 168 C162 132 197 96 240 80 C283 64 353 60 400 70 C447 80 498 107 520 142 C542 177 542 242 530 280 C518 318 488 353 450 372 C412 391 345 393 300 392 C255 391 210 384 180 368 C150 352 126 329 120 296 Z',
  'M100 352 C92 324 93 260 110 230 C127 200 171 175 200 170 C229 165 260 210 282 202 C304 194 307 139 332 120 C357 101 400 85 432 90 C464 95 510 125 522 150 C534 175 517 222 502 242 C487 262 438 254 430 272 C422 290 464 332 452 352 C440 372 395 387 360 392 C325 397 274 381 240 382 C206 383 181 403 158 398 C135 393 108 380 100 352 Z',
];

const mapName = $('#mapName');
const trackPath = $('#trackPath');
const trackBase = $('#trackBase');
const dotMotion = $('#dotMotion');
const trackList = $('#trackList');

function setTrack(i) {
  const d = TRACKS[i];
  trackPath.setAttribute('d', d);
  trackBase.setAttribute('d', d);
  if (dotMotion) {
    dotMotion.setAttribute('path', d);
    dotMotion.beginElement && dotMotion.beginElement();
  }
  const btn = $$('.track', trackList)[i];
  const label = btn && btn.querySelector('.ttl');
  mapName.textContent = label ? label.textContent : mapName.textContent;
  $$('.track', trackList).forEach((b, j) => b.setAttribute('aria-pressed', j === i ? 'true' : 'false'));
  mapName.style.opacity = '0';
  requestAnimationFrame(() => { mapName.style.transition = 'opacity .4s'; mapName.style.opacity = '1'; });
}

if (trackList) {
  $$('.track', trackList).forEach((b, i) => b.addEventListener('click', () => setTrack(i)));
  setTrack(0);

  /* draw the line on when the panel first scrolls into view */
  if (!reduced) {
    const panel = $('.map-panel');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        if (typeof trackPath.getTotalLength !== 'function') return;
        const len = trackPath.getTotalLength();
        trackPath.style.strokeDasharray = len;
        trackPath.style.strokeDashoffset = len;
        requestAnimationFrame(() => {
          trackPath.style.transition = 'stroke-dashoffset 1.8s cubic-bezier(.22,.61,.36,1)';
          trackPath.style.strokeDashoffset = '0';
        });
        io.disconnect();
      });
    }, { threshold: 0.35 });
    if (panel) io.observe(panel);
  }
}

/* ------------------------------------------------------------
   4. Garage
   ------------------------------------------------------------ */
const GARAGE = [
  { name: 'Quicksilver', cls: 'Sprint · RWD', progress: 86, paint: PAINTS[0] },
  { name: 'Liger', cls: 'Apex · AWD', progress: 64, paint: PAINTS[2] },
  { name: 'Egoist', cls: 'Grid · AWD', progress: 42, paint: PAINTS[0] },
  { name: 'Meridian', cls: 'Endurance · RWD', progress: 24, paint: PAINTS[3] },
];

const garageGrid = $('#garageGrid');
function buildGarage() {
  if (!garageGrid) return;
  garageGrid.innerHTML = '';
  GARAGE.forEach((g, i) => {
    const card = document.createElement('article');
    card.className = 'garage-card';
    card.setAttribute('data-reveal', '');
    card.setAttribute('data-delay', String(i % 3));
    card.innerHTML = `
      <span class="badge">${i === 0 ? 'Owned' : 'Season'}</span>
      <div class="thumb"><div class="car"></div><div class="car-top" aria-hidden="true"></div></div>
      <div class="nm">${g.name}</div>
      <div class="cl">${g.cls}</div>
      <div class="bar" role="progressbar" aria-valuenow="${g.progress}" aria-valuemin="0" aria-valuemax="100" aria-label="${g.name} unlock progress"><i style="--p:${g.progress}%"></i></div>
    `;
    $('.car', card).innerHTML = carSide(g.paint, { rim: g.paint.rim });
    $('.car-top', card).innerHTML = carTop(g.paint, { rim: g.paint.rim });
    garageGrid.appendChild(card);
  });
  observeReveals();
  revealNow();
}

/* ------------------------------------------------------------
   5. Scroll reveal
   ------------------------------------------------------------ */
let revealObserver = null;
function observeReveals() {
  if (!('IntersectionObserver' in window)) return;
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          revealObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  }
  $$('[data-reveal]:not(.is-in)').forEach((el) => revealObserver.observe(el));
}
function revealNow() {
  $$('[data-reveal]').forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) el.classList.add('is-in');
  });
}
observeReveals();
revealNow();
window.addEventListener('load', revealNow);

/* ------------------------------------------------------------
   6. Header state + mobile menu
   ------------------------------------------------------------ */
const header = $('#header');
let lastY = 0;
const onScroll = () => {
  const y = window.scrollY;
  header.classList.toggle('is-stuck', y > 12);
  lastY = y;
};
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const menuBtn = $('#menuBtn');
const mobileNav = $('#mobileNav');
if (menuBtn && mobileNav) {
  const close = () => {
    mobileNav.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };
  menuBtn.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  $$('a', mobileNav).forEach((a) => a.addEventListener('click', close));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

/* ------------------------------------------------------------
   6b. Stat count-up — once, when the strip arrives
   ------------------------------------------------------------ */
const statEls = $$('.strip-cell .v');
const statTargets = statEls.map((el) => {
  const em = el.querySelector('em');
  const label = em ? em.textContent : '';
  const raw = el.textContent.replace(label, '').replace(/[^\d.]/g, '');
  return { el, target: parseFloat(raw), suffix: em ? em.outerHTML : '' };
});
if (statTargets.length && !reduced && 'IntersectionObserver' in window) {
  const statIO = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      statIO.disconnect();
      statTargets.forEach(({ el, target, suffix }) => {
        const dur = 900;
        const t0 = performance.now();
        const decimals = String(target).includes('.') ? 1 : 0;
        const tick = (t) => {
          const p = Math.min(1, (t - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.innerHTML = (target * eased).toFixed(decimals) + (suffix || '');
          if (p < 1) requestAnimationFrame(tick);
          else el.innerHTML = target.toFixed(decimals) + (suffix || '');
        };
        requestAnimationFrame(tick);
      });
    });
  }, { threshold: 0.5 });
  const strip = $('.strip');
  if (strip) statIO.observe(strip);
}

/* ------------------------------------------------------------
   7. Card pointer glow — one subtle light, no tilt overload
   ------------------------------------------------------------ */
$$('[data-tilt]').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

/* ------------------------------------------------------------
   8. Toast
   ------------------------------------------------------------ */
const toast = $('#toast');
const toastMsg = $('#toastMsg');
let toastTimer = 0;
function showToast(msg) {
  if (!toast) return;
  toastMsg.textContent = msg;
  toast.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2600);
}

$$('[data-cta]').forEach((a) => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    showToast(
      a.dataset.cta === 'wishlist'
        ? 'Wishlisted — we will ping you when the grid opens'
        : 'Season 01 opens 14 March — wishlist to get the drop'
    );
  });
});

const cookiePrefs = $('#cookiePrefs');
if (cookiePrefs) {
  cookiePrefs.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('Cookie settings saved — optional analytics off');
  });
}

/* ------------------------------------------------------------
   9. Smooth in-page anchors that respect the fixed header
   ------------------------------------------------------------ */
$$('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const y = target.getBoundingClientRect().top + window.scrollY - 76;
    window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
  });
});

/* ------------------------------------------------------------
   10. Active nav link while scrolling
   ------------------------------------------------------------ */
const navLinks = $$('.nav a');
const sections = navLinks
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);
if (sections.length && 'IntersectionObserver' in window) {
  const navIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const link = navLinks.find((a) => a.getAttribute('href') === '#' + e.target.id);
      if (!link) return;
      navLinks.forEach((l) => l.removeAttribute('aria-current'));
      if (e.isIntersecting) link.setAttribute('aria-current', 'page');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => navIO.observe(s));
}

/* ------------------------------------------------------------
   11. First paint
   ------------------------------------------------------------ */
buildGarage();
revealNow();
