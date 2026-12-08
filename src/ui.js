// ---------------------------------------------------------------------------
// ui.js — species rail, dossier, HUD, loader and projected anatomy labels.
// ---------------------------------------------------------------------------
import { DOSSIERS, DOSSIER_ORDER } from './data/species.js';

const $ = (sel) => document.querySelector(sel);

const iconPlay = `<svg viewBox="0 0 20 20"><path d="M6 4.5v11l9-5.5z" fill="currentColor"/></svg>`;
const iconFish = `<svg viewBox="0 0 20 20"><path d="M2 10c3.4-4 9-4 12.4 0-3.4 4-9 4-12.4 0z" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="11.4" cy="9.4" r="1" fill="currentColor"/></svg>`;
const iconCamera = `<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="3" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M10 2v3M10 15v3M2 10h3M15 10h3" stroke="currentColor" stroke-width="1.2"/></svg>`;

export function createUI(handlers) {
  const railList = $('#rail-list');
  const dossier = $('#dossier');
  const annoLayer = $('#annotations');
  const hint = $('#hint');

  // ---- species rail -------------------------------------------------------
  const buttons = new Map();
  DOSSIER_ORDER.forEach((id, i) => {
    const d = DOSSIERS[id];
    const btn = document.createElement('button');
    btn.className = 'species-btn';
    btn.type = 'button';
    btn.dataset.id = id;
    btn.innerHTML = `
      <img class="species-thumb" src="${d.refs[0].src}" alt="${d.common}" loading="lazy" />
      <span class="species-meta">
        <span class="species-name">${d.common}</span>
        <span class="species-latin">${d.latin}</span>
      </span>
      <span class="species-index">0${i + 1}</span>`;
    btn.addEventListener('click', () => handlers.onSelect(id));
    railList.appendChild(btn);
    buttons.set(id, btn);
  });

  // ---- dossier ------------------------------------------------------------
  function renderDossier(id) {
    const d = DOSSIERS[id];
    if (!d) return;
    const stats = [
      ['Size', d.size],
      ['Depth', d.depth],
      ['Diet', d.diet],
      ['Range', d.range],
    ];
    const bars = (d.swim.bars || []).map((v, i) => `
      <div class="gait-row">
        <span class="gait-label">${d.swim.labels[i]}</span>
        <span class="gait-track"><span class="gait-fill" style="width:${Math.round(v * 100)}%"></span></span>
      </div>`).join('');
    const refs = d.refs.map((r) => `
      <a class="ref" href="${r.link}" target="_blank" rel="noopener noreferrer" title="${r.credit}">
        <img src="${r.src}" alt="${r.label}" loading="lazy" />
        <span class="ref-label">${r.label}</span>
      </a>`).join('');
    const sources = d.sources.map((s) => `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.name}</a>`).join('');
    const actions = d.actions.map((a, i) => `
      <button class="btn ${i === 0 ? '' : 'ghost'}" data-action="${a.key}">
        ${i === 0 ? iconPlay : iconFish} ${a.label}
      </button>`).join('');

    dossier.innerHTML = `
      <div class="dossier-inner">
        <div class="dossier-eyebrow">
          <span class="family">${d.family}</span>
          <span class="sep">/</span>
          <span>${d.order}</span>
          <span class="iucn">IUCN ${d.iucn}</span>
        </div>
        <h2 class="dossier-title">${d.common}</h2>
        <div class="dossier-latin">${d.latin}</div>
        <p class="dossier-tagline">${d.tagline}</p>
        <p class="dossier-blurb">${d.blurb}</p>

        <div class="stat-grid">
          ${stats.map(([k, v]) => `<div class="stat"><div class="stat-k">${k}</div><div class="stat-v">${v}</div></div>`).join('')}
        </div>

        <div class="section">
          <div class="section-title">Morphology</div>
          <ul class="bullets">${d.morphology.map((m) => `<li>${m}</li>`).join('')}</ul>
        </div>

        <div class="section">
          <div class="section-title">Behaviour</div>
          <ul class="bullets">${d.behaviour.map((m) => `<li>${m}</li>`).join('')}</ul>
        </div>

        <div class="section">
          <div class="section-title">Swim gait</div>
          <div class="gait">
            <div class="gait-mode">${d.swim.mode}</div>
            <div class="gait-bars">${bars}</div>
            <div class="gait-detail">${d.swim.detail}</div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">Reference plates</div>
          <div class="refs">${refs}</div>
        </div>

        <div class="actions">
          ${actions}
          <button class="btn ghost" data-action="studio">${iconCamera} Enter specimen view</button>
        </div>

        <div class="sources">
          <div class="sources-title">Field sources</div>
          ${sources}
        </div>
      </div>`;

    dossier.querySelectorAll('[data-action]').forEach((b) => {
      b.addEventListener('click', () => {
        if (b.dataset.action === 'studio') handlers.onStudio(id);
        else handlers.onTrigger(id, b.dataset.action);
      });
    });
    dossier.scrollTop = 0;
  }

  // ---- loading ------------------------------------------------------------
  const loader = $('#loader');
  const fill = $('#loader-fill');
  const task = $('#loader-task');
  const list = $('#loader-list');
  const rows = new Map();
  DOSSIER_ORDER.forEach((id) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${DOSSIERS[id].common}</span><b>pending</b>`;
    list.appendChild(li);
    rows.set(id, li);
  });

  const api = {
    setSpecies(id) {
      for (const [key, btn] of buttons) btn.classList.toggle('active', key === id);
      if (dossier.dataset.id !== id) {
        dossier.dataset.id = id;
        renderDossier(id);
      }
      api.activeId = id;
    },
    setMode(mode) {
      document.querySelectorAll('.mode').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
      $('#hud-mode').textContent = mode;
      $('#btn-wire').classList.remove('on');
      api.annoLayer.style.opacity = mode === 'studio' ? '1' : '1';
    },
    setFPS(v) { $('#fps').textContent = v; },
    setPaused(p) {
      $('#btn-pause').classList.toggle('on', p);
      $('#btn-pause').lastChild.textContent = p ? ' Resume' : ' Pause';
    },
    setWireframe(on) { $('#btn-wire').classList.toggle('on', on); },
    setAnatomy(on) { $('#btn-anatomy').classList.toggle('on', on); },
    hint(text, ms = 3800) {
      hint.innerHTML = `<span class="hint-dot"></span>${text}`;
      clearTimeout(api._hintT);
      api._hintT = setTimeout(() => {
        hint.innerHTML = `<span class="hint-dot"></span>Drag to orbit · Scroll to zoom · Click a fish for its signature behaviour`;
      }, ms);
    },
    // ---- loader -----------------------------------------------------------
    loaderStep(taskText, progress) {
      if (taskText) task.textContent = taskText;
      if (progress !== undefined) fill.style.width = Math.round(progress * 100) + '%';
    },
    loaderSpeciesDone(id) {
      const li = rows.get(id);
      if (!li) return;
      li.classList.add('ok');
      li.querySelector('b').textContent = 'ready';
    },
    loaderDone() {
      fill.style.width = '100%';
      task.textContent = 'ready';
      setTimeout(() => loader.classList.add('done'), 420);
    },
    // ---- annotations ------------------------------------------------------
    annoLayer,
    updateAnnotations(items) {
      const layer = annoLayer;
      if (!items || items.length === 0) {
        layer.style.display = 'none';
        return;
      }
      layer.style.display = 'block';
      while (layer.children.length < items.length) {
        const el = document.createElement('div');
        el.className = 'anno';
        layer.appendChild(el);
      }
      for (let i = 0; i < layer.children.length; i++) {
        const el = layer.children[i];
        const it = items[i];
        if (!it || !it.visible) { el.style.opacity = '0'; continue; }
        el.style.opacity = '1';
        el.textContent = it.label;
        el.style.left = `${it.x}px`;
        el.style.top = `${it.y}px`;
      }
    },
    activeId: DOSSIER_ORDER[0],
  };
  api.annoLayer = annoLayer;
  return api;
}
