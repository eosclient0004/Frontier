// Camera / Perception app — 360° top-down surround view.
// Rendered by the WebGPU perception pass (see js/webgpu.js), 2D fallback.
import { S, busOn } from '../state.js';
import { icon } from '../icons.js';
import { createPerception } from '../webgpu.js';

const MODES = [
  { id: 0, name: '360°', label: 'SURROUND' },
  { id: 1, name: 'Front', label: 'FRONT' },
  { id: 2, name: 'Rear', label: 'REAR' },
  { id: 3, name: 'Left', label: 'LEFT' },
  { id: 4, name: 'Right', label: 'RIGHT' },
];

export default async function mountCamera(root, api) {
  const hasPhoto = () => S.installed.includes('photomode');
  root.innerHTML = `
  <div class="cam-wrap">
    <div class="cam-stage corners">
      <canvas id="cam-canvas"></canvas>
      <div class="cam-hud">
        <div class="row" style="justify-content:space-between">
          <span class="rec-dot"><i></i>PERCEPTION LIVE</span>
          <span class="micro" id="cam-mode-label">360° SURROUND · WEBGPU</span>
        </div>
        <div class="row" style="justify-content:space-between;align-items:flex-end">
          <div class="hud-box" style="pointer-events:none">
            <div class="micro">Detected</div>
            <div id="cam-objects" style="font-size:12.5px;line-height:1.6;margin-top:3px" class="num">Scanning…</div>
          </div>
          <div class="hud-box" style="text-align:right">
            <div class="micro">Render backend</div>
            <div id="cam-backend" style="font-size:12.5px;margin-top:3px">Initialising…</div>
          </div>
        </div>
      </div>
    </div>
    <div class="cam-thumbs" id="cam-thumbs"></div>
    <div class="row" id="cam-filters" style="padding:0 16px 14px;gap:9px;flex-wrap:wrap"></div>
  </div>`;

  const canvas = root.querySelector('#cam-canvas');
  const perc = await createPerception(canvas);
  root.querySelector('#cam-backend').textContent = perc.usingGPU ? 'WebGPU · WGSL pass' : 'Canvas 2D fallback';
  root.querySelector('#cam-mode-label').textContent = `360° SURROUND · ${perc.usingGPU ? 'WEBGPU' : '2D'}`;

  const thumbs = root.querySelector('#cam-thumbs');
  thumbs.innerHTML = MODES.map(m => `
    <button class="cam-thumb ${m.id === 0 ? 'on' : ''}" data-mode="${m.id}">
      <svg viewBox="0 0 128 74" preserveAspectRatio="none">
        <rect width="128" height="74" fill="#0a0e13"/>
        <rect x="52" y="12" width="24" height="50" rx="8" fill="none" stroke="#27c9ee" stroke-width="1.6"/>
        ${m.id === 1 || m.id === 0 ? '<rect x="52" y="2" width="24" height="9" fill="rgba(39,201,238,.5)"/>' : ''}
        ${m.id === 2 || m.id === 0 ? '<rect x="52" y="63" width="24" height="9" fill="rgba(39,201,238,.5)"/>' : ''}
        ${m.id === 3 ? '<rect x="30" y="12" width="10" height="50" fill="rgba(39,201,238,.5)"/>' : ''}
        ${m.id === 4 ? '<rect x="88" y="12" width="10" height="50" fill="rgba(39,201,238,.5)"/>' : ''}
      </svg><span>${m.label}</span>
    </button>`).join('');
  thumbs.querySelectorAll('.cam-thumb').forEach(b => b.onclick = () => {
    thumbs.querySelectorAll('.cam-thumb').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    const m = MODES.find(x => x.id === +b.dataset.mode);
    perc.setMode(m.id);
    root.querySelector('#cam-mode-label').textContent = `${m.name.toUpperCase()} · ${perc.usingGPU ? 'WEBGPU' : '2D'}`;
  });

  function renderFilters() {
    const wrap = root.querySelector('#cam-filters');
    if (!hasPhoto()) {
      wrap.innerHTML = `<span class="dim" style="font-size:12.5px">Photo Mode pack unlocks Night / Thermal filters and snapshots.</span>
        <button class="btn sm" id="cam-get-photo">${icon('aperture', 'sm')} Get Photo Mode</button>`;
      wrap.querySelector('#cam-get-photo').onclick = () => api.open('playstore');
      return;
    }
    const filters = [['Normal', 0], ['Night', 1], ['Thermal', 2]];
    wrap.innerHTML = `<span class="micro">Filter</span>` + filters.map(([n, v], i) =>
      `<button class="chip ${i === 0 ? 'on' : ''}" data-f="${v}">${n}</button>`).join('') +
      `<button class="btn sm" id="cam-snap" style="margin-left:auto">${icon('camera', 'sm')} Snapshot</button>`;
    wrap.querySelectorAll('.chip').forEach(ch => ch.onclick = () => {
      wrap.querySelectorAll('.chip').forEach(x => x.classList.remove('on'));
      ch.classList.add('on'); perc.setFilter(+ch.dataset.f);
    });
    wrap.querySelector('#cam-snap').onclick = () => {
      const a = document.createElement('a');
      a.download = 'perception-snapshot.png'; a.href = canvas.toDataURL('image/png'); a.click();
      api.toast('Snapshot saved'); api.notify('Camera', 'Perception snapshot saved to Gallery.');
    };
  }
  renderFilters();
  const off = busOn('installed', renderFilters);

  const OBJS = [
    ['Vehicle ahead', '12.4 m'], ['Vehicle rear-left', '8.1 m'], ['Pedestrian', '—'],
    ['Cone cluster', '5.6 m'], ['Barrier', '21.0 m'], ['Cyclist', '—'],
  ];
  const objEl = root.querySelector('#cam-objects');
  let oi = 0;
  const objTimer = setInterval(() => {
    if (!api.isActive()) return;
    const picks = [0, 1, 2 + (oi % 2), 3 + (oi % 3)];
    objEl.innerHTML = picks.map(i => `<div>${OBJS[i][0]} <span style="color:var(--acc)">${OBJS[i][1]}</span></div>`).join('');
    oi++;
  }, 1800);
  objEl.innerHTML = OBJS.slice(0, 4).map(o => `<div>${o[0]} <span style="color:var(--acc)">${o[1]}</span></div>`).join('');

  // pause rendering when app is not the active window
  const visTimer = setInterval(() => perc.setActive(api.isActive()), 300);
  api.onKill(() => { perc.destroy(); clearInterval(objTimer); clearInterval(visTimer); off(); });
}
