/* ============================================================
   AUTOSPACE — legal page behaviour
   TOC tracking, reading progress, shared chrome.
   ============================================================ */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* header state + reading progress */
const header = $('#header');
const progress = $('#readProgress');
const onScroll = () => {
  header.classList.toggle('is-stuck', window.scrollY > 12);
  if (progress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    progress.style.width = pct.toFixed(2) + '%';
  }
};
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);

/* mobile menu */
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

/* toast */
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

/* cookie preference control */
$$('#cookiePrefs, #cookiePrefsLink').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('Cookie settings saved — optional analytics off');
  });
});

/* TOC active state + smooth offset scrolling */
const tocLinks = $$('.toc a');
const headings = tocLinks
  .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
  .filter(Boolean);

if (headings.length && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        tocLinks.forEach((a) =>
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id)
        );
      });
    },
    { rootMargin: '-88px 0px -68% 0px', threshold: 0 }
  );
  headings.forEach((h) => io.observe(h));
}

$$('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const y = target.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
    history.replaceState(null, '', id);
  });
});

/* reveal the article sections gently as they arrive */
if ('IntersectionObserver' in window && !reduced) {
  const revealIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.style.transition = 'opacity .7s cubic-bezier(.16,1,.3,1), transform .7s cubic-bezier(.16,1,.3,1)';
        e.target.style.opacity = '1';
        e.target.style.transform = 'none';
        revealIO.unobserve(e.target);
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px -6% 0px' }
  );
  $$('.prose h2, .prose .table-wrap, .prose .note').forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(10px)';
    revealIO.observe(el);
  });
}
