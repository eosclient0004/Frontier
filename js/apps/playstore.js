// Play Store — browse, search, install/uninstall. Installing a mini-app adds
// a real working icon to the launcher/drawer; packs unlock features elsewhere.
import { S, save, busEmit } from '../state.js';
import { icon, tile } from '../icons.js';
import { carSide } from '../car.js';

export const STORE_APPS = [
  { id: 'calculator', name: 'Calculator', dev: 'Frontier Tools', ic: 'calc', rating: 4.8, size: '2.1 MB', downloads: '120k', cat: 'Tools', desc: 'A proper calculator with full keyboard support. Installs to your app drawer.' },
  { id: 'clock', name: 'Clock', dev: 'Frontier Tools', ic: 'clock', rating: 4.7, size: '1.4 MB', downloads: '98k', cat: 'Tools', desc: 'World clock, stopwatch with laps, and a countdown timer with alerts.' },
  { id: 'notes', name: 'Notes', dev: 'Frontier Tools', ic: 'note', rating: 4.6, size: '1.8 MB', downloads: '76k', cat: 'Tools', desc: 'Quick notes that persist on the vehicle. Great for setup ideas and checklists.' },
  { id: 'weather', name: 'Weather', dev: 'SkyCast', ic: 'weather', rating: 4.5, size: '3.2 MB', downloads: '210k', cat: 'Tools', desc: '7-day forecasts and hourly conditions for South African cities and beyond.' },
  { id: 'browser', name: 'Browser', dev: 'Frontier Web', ic: 'globe', rating: 4.4, size: '5.6 MB', downloads: '340k', cat: 'Tools', desc: 'A lightweight browser for the in-car display. Try frontiermotors.example.' },
  { id: 'telemetrypro', name: 'Telemetry Pro', dev: 'Apex Labs', ic: 'chart', rating: 4.9, size: '4.0 MB', downloads: '45k', cat: 'Vehicle', pack: true, desc: 'Live RPM/speed trace widget inside the Vehicle app, fed by the shared dynamics model.' },
  { id: 'driftmode', name: 'Drift Mode', dev: 'Apex Labs', ic: 'drift', rating: 4.8, size: '6.3 MB', downloads: '61k', cat: 'Games', pack: true, desc: 'Unlocks the Drift Session mode in Game Centre with boosted steering and style scoring.' },
  { id: 'photomode', name: 'Photo Mode', dev: 'Apex Labs', ic: 'aperture', rating: 4.7, size: '2.9 MB', downloads: '52k', cat: 'Vehicle', pack: true, desc: 'Night and Thermal filters plus snapshots in the Camera/Perception app.' },
];

export default function mountPlayStore(root, api) {
  let query = '', cat = 'All', expanded = null;
  const downloading = new Map();

  root.innerHTML = `
  <div class="app-body" style="display:flex;flex-direction:column">
    <div style="padding:14px 20px 4px;display:flex;gap:12px;align-items:center;flex-wrap:wrap">
      <div class="searchbox" style="flex:1;min-width:200px;max-width:460px">${icon('search', 'sm')}<input id="ps-search" placeholder="Search apps, packs and games"></div>
      <span class="pill green" id="ps-account">Signed in · Driver</span>
    </div>
    <div class="store-hero">
      <h2>Vehicle packs & tools</h2>
      <p>Installs appear instantly on your home screen and drawer. Packs unlock features in Camera, Vehicle and Game Centre.</p>
      ${icon('store')}
    </div>
    <div class="tabs" id="ps-cats" style="margin-top:8px"></div>
    <div id="ps-list" style="overflow-y:auto;padding-bottom:20px"></div>
  </div>`;

  const $ = s => root.querySelector(s);
  const CATS = ['All', 'Tools', 'Vehicle', 'Games'];
  $('#ps-cats').innerHTML = CATS.map(c => `<button data-cat="${c}" class="${c === 'All' ? 'on' : ''}">${c}</button>`).join('');
  $('#ps-cats').querySelectorAll('[data-cat]').forEach(b => b.onclick = () => {
    cat = b.dataset.cat;
    $('#ps-cats').querySelectorAll('[data-cat]').forEach(x => x.classList.toggle('on', x === b));
    render();
  });
  $('#ps-search').oninput = e => { query = e.target.value; render(); };

  function stars(r) {
    const full = Math.round(r);
    return `<span class="stars">${'★'.repeat(full)}${'☆'.repeat(5 - full)}</span>`;
  }

  function render() {
    const list = STORE_APPS.filter(a =>
      (cat === 'All' || a.cat === cat) &&
      (a.name + a.dev + a.desc).toLowerCase().includes(query.toLowerCase()));
    $('#ps-list').innerHTML = (list.length ? list.map(a => {
      const installed = S.installed.includes(a.id);
      const dl = downloading.get(a.id);
      const open = expanded === a.id;
      return `<div class="store-item" data-app="${a.id}">
        ${tile(a.id, a.ic)}
        <div class="meta">
          <div class="row" style="gap:9px;flex-wrap:wrap"><span class="nm">${a.name}</span>
            ${a.pack ? '<span class="pill orange">Pack</span>' : ''}
            ${installed ? '<span class="pill green">Installed</span>' : ''}</div>
          <div class="dv">${a.dev} · ${a.size} · ${a.downloads} downloads</div>
          <div class="ds">${a.desc}</div>
          <div class="rt"><span>${stars(a.rating)} <b>${a.rating}</b></span><span>${a.cat}</span></div>
          <div class="dl-bar" id="dl-${a.id}" style="${dl !== undefined ? 'display:block' : ''}"><span style="width:${dl || 0}%"></span></div>
          ${open ? `<div class="shots">
            <div class="shot" style="background:linear-gradient(140deg,#14181d,#050607)">${carSide(S.paint, S.config, {})}</div>
            <div class="shot" style="background:linear-gradient(140deg,#1a1206,#050607);color:var(--acc)">${icon('gauge', 'lg')}</div>
            <div class="shot" style="background:linear-gradient(140deg,#061a20,#050607);color:var(--cyan)">${icon('scan', 'lg')}</div>
          </div>
          <div class="ds" style="margin-top:8px">Permissions: vehicle telemetry (read) · storage · notifications. No ads, no tracking.</div>` : ''}
        </div>
        <div style="display:flex;flex-direction:column;gap:7px;flex:none">
          ${installed
            ? `<button class="btn sm btn-acc" data-open="${a.id}">Open</button><button class="btn sm btn-danger" data-uninstall="${a.id}">Uninstall</button>`
            : `<button class="btn sm btn-acc" data-install="${a.id}" ${dl !== undefined ? 'disabled' : ''}>${dl !== undefined ? Math.round(dl) + '%' : 'Install'}</button>`}
          <button class="btn sm" data-expand="${a.id}">${open ? 'Less' : 'Details'}</button>
        </div>
      </div>`;
    }).join('') : '<div class="empty-note" style="margin:18px 20px">No apps match your search.</div>');

    const listEl = $('#ps-list');
    listEl.querySelectorAll('[data-install]').forEach(b => b.onclick = () => install(b.dataset.install));
    listEl.querySelectorAll('[data-open]').forEach(b => b.onclick = () => api.open(b.dataset.open));
    listEl.querySelectorAll('[data-uninstall]').forEach(b => b.onclick = () => uninstall(b.dataset.uninstall));
    listEl.querySelectorAll('[data-expand]').forEach(b => b.onclick = () => {
      expanded = expanded === b.dataset.expand ? null : b.dataset.expand; render();
    });
  }

  function install(id) {
    if (downloading.has(id)) return;
    downloading.set(id, 0); render();
    const timer = setInterval(() => {
      const v = Math.min(100, (downloading.get(id) || 0) + 6 + Math.random() * 10);
      downloading.set(id, v);
      const bar = $('#dl-' + id + ' span'); if (bar) bar.style.width = v + '%';
      const btn = root.querySelector(`[data-install="${id}"]`); if (btn) btn.textContent = Math.round(v) + '%';
      if (v >= 100) {
        clearInterval(timer); downloading.delete(id);
        if (!S.installed.includes(id)) S.installed.push(id);
        S.storeInstalledAt[id] = Date.now(); save(); busEmit('installed');
        render();
        const app = STORE_APPS.find(a => a.id === id);
        api.toast(`${app.name} installed`);
        api.notify('Play Store', `${app.name} is ready on your home screen.`);
      }
    }, 110);
  }
  function uninstall(id) {
    S.installed = S.installed.filter(x => x !== id);
    save(); busEmit('installed'); render();
    api.toast(`${STORE_APPS.find(a => a.id === id).name} uninstalled`);
  }

  render();
  const off = () => {};
  api.onKill(() => off());
}
