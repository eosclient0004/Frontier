// Paint Studio — vehicle paint configurator. Draft state previews live in the
// shared parametrised renderer; "Apply" commits to S.paint (used everywhere).
import { S, save, busEmit } from '../state.js';
import { carSide, carTop, shade } from '../car.js';
import { icon } from '../icons.js';

const PRESETS = [
  ['Lunar White', '#dfe3e6'], ['Obsidian', '#14171b'], ['Volcano Orange', '#ff6b1a'],
  ['Perception Cyan', '#27c9ee'], ['Alert Red', '#d7263d'], ['Solar Yellow', '#ffc61a'],
  ['Forest Trail', '#2e5e3f'], ['Midnight Blue', '#1d3fae'], ['Desert Sand', '#c9a87c'],
  ['Graphite', '#4a5058'], ['Bubblegum', '#ff7ab8'], ['British Green', '#14532d'],
  ['Copper', '#b87333'], ['Iced Silver', '#c7ced6'],
];
const FINISHES = [
  ['gloss', 'Gloss', '1.0×'], ['metallic', 'Metallic', '1.4×'], ['matte', 'Matte', '1.2×'],
  ['pearl', 'Pearl', '1.8×'], ['chrome', 'Chrome', '2.6×'],
];
const STRIPES = [['none', 'None'], ['sweep', 'Side sweep'], ['centre', 'Centreline'], ['carbon', 'Carbon hood']];
const WHEELS = ['#22262d', '#c8ccd2', '#14171b', '#8a5a2b', '#d7263d', '#27c9ee'];
const COST = { gloss: 0, metallic: 2400, matte: 1800, pearl: 3900, chrome: 6900 };

export default function mountPaint(root, api) {
  const draft = JSON.parse(JSON.stringify(S.paint));
  let dirty = false;

  root.innerHTML = `
  <div class="studio-layout">
    <div class="studio-stage">
      <div class="micro" style="align-self:flex-start">Paint studio · preview <span id="pt-dirty" class="pill orange" style="display:none;margin-left:8px">Unapplied</span></div>
      <div class="stage-car" id="pt-side"></div>
      <div class="row" style="gap:22px;align-items:center">
        <div class="stage-top" id="pt-top" style="height:150px"></div>
        <div style="min-width:170px">
          <div class="micro">Current scheme</div>
          <div id="pt-name" style="font-size:19px;font-weight:700;margin-top:4px"></div>
          <div class="dim num" id="pt-hex" style="font-size:12.5px;margin-top:2px"></div>
          <div class="dim" id="pt-finish-lab" style="font-size:12.5px"></div>
        </div>
      </div>
    </div>
    <div class="studio-panel">
      <h3>Factory colours</h3>
      <div class="paint-swatches" id="pt-swatches"></div>
      <h3>Custom colour</h3>
      <div class="row">
        <input type="color" id="pt-custom" value="${draft.color}" style="width:54px;height:42px;border:none;background:none;cursor:pointer;padding:0">
        <input class="txt" id="pt-hex-input" value="${draft.color}" style="flex:1;text-transform:uppercase;font-family:var(--font)">
        <button class="btn sm" id="pt-random">Shuffle</button>
      </div>
      <h3>Finish</h3>
      <div class="seg" id="pt-finishes" style="flex-wrap:wrap"></div>
      <h3>Two-tone roof</h3>
      <div class="row" style="justify-content:space-between">
        <span style="font-size:13.5px">Contrasting roof panel</span>
        <button class="sw ${draft.twoTone ? 'on' : ''}" id="pt-twotone"></button>
      </div>
      <div class="paint-swatches" id="pt-roof-swatches" style="margin-top:12px;grid-template-columns:repeat(7,1fr)"></div>
      <h3>Livery</h3>
      <div class="seg" id="pt-stripes"></div>
      <h3>Wheel finish</h3>
      <div class="paint-swatches" id="pt-wheels" style="grid-template-columns:repeat(6,1fr)"></div>
      <div class="divider"></div>
      <div class="kv"><span class="k">Paintwork</span><span class="v num" id="pt-cost">R 0</span></div>
      <div class="kv"><span class="k">Coverage</span><span class="v">Applied to all views</span></div>
      <div class="row" style="margin-top:16px;gap:10px">
        <button class="btn btn-acc" id="pt-apply" style="flex:1;justify-content:center">Apply paint</button>
        <button class="btn" id="pt-revert">Revert</button>
      </div>
      <p class="dim" style="font-size:11.5px;line-height:1.55;margin-top:12px">Applying updates the vehicle everywhere instantly — launcher widget, Configurator, Cluster, Camera perception tint and the Game Centre car.</p>
    </div>
  </div>`;

  const $ = s => root.querySelector(s);
  const markDirty = () => { dirty = true; $('#pt-dirty').style.display = ''; };

  function renderPreview() {
    $('#pt-side').innerHTML = carSide(draft, S.config, {});
    $('#pt-top').innerHTML = carTop(draft, S.config, {});
    $('#pt-name').textContent = draft.preset || 'Custom mix';
    $('#pt-hex').textContent = draft.color.toUpperCase();
    $('#pt-finish-lab').textContent = FINISHES.find(f => f[0] === draft.finish)?.[1] + ' finish' + (draft.twoTone ? ' · two-tone roof' : '');
    const cost = (COST[draft.finish] || 0) + (draft.stripe !== 'none' ? 950 : 0) + (draft.twoTone ? 1200 : 0);
    $('#pt-cost').textContent = 'R ' + cost.toLocaleString();
    $('#pt-custom').value = draft.color;
    if (document.activeElement !== $('#pt-hex-input')) $('#pt-hex-input').value = draft.color.toUpperCase();
    $('#pt-swatches').querySelectorAll('.paint-sw').forEach(el =>
      el.classList.toggle('on', el.dataset.c.toLowerCase() === draft.color.toLowerCase()));
    $('#pt-roof-swatches').querySelectorAll('.paint-sw').forEach(el =>
      el.classList.toggle('on', el.dataset.c.toLowerCase() === draft.roofColor.toLowerCase()));
    $('#pt-wheels').querySelectorAll('.paint-sw').forEach(el =>
      el.classList.toggle('on', el.dataset.c.toLowerCase() === draft.wheel.toLowerCase()));
    $('#pt-finishes').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === draft.finish));
    $('#pt-stripes').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === draft.stripe));
    $('#pt-twotone').classList.toggle('on', draft.twoTone);
  }

  $('#pt-swatches').innerHTML = PRESETS.map(([n, c]) =>
    `<button class="paint-sw" data-c="${c}" title="${n}" style="background:linear-gradient(145deg,${shade(c, 18)},${shade(c, -14)})"></button>`).join('');
  $('#pt-swatches').querySelectorAll('.paint-sw').forEach(el => el.onclick = () => {
    draft.color = el.dataset.c;
    draft.preset = PRESETS.find(p => p[1] === el.dataset.c)?.[0] || 'Custom';
    markDirty(); renderPreview();
  });
  $('#pt-roof-swatches').innerHTML = ['#14171b', '#dfe3e6', '#ff6b1a', '#27c9ee', '#d7263d', '#2e5e3f', '#8a5a2b'].map(c =>
    `<button class="paint-sw" data-c="${c}" style="background:${c}"></button>`).join('');
  $('#pt-roof-swatches').querySelectorAll('.paint-sw').forEach(el => el.onclick = () => { draft.roofColor = el.dataset.c; draft.twoTone = true; markDirty(); renderPreview(); });
  $('#pt-wheels').innerHTML = WHEELS.map(c => `<button class="paint-sw" data-c="${c}" style="background:${c}"></button>`).join('');
  $('#pt-wheels').querySelectorAll('.paint-sw').forEach(el => el.onclick = () => { draft.wheel = el.dataset.c; markDirty(); renderPreview(); });

  $('#pt-finishes').innerHTML = FINISHES.map(([v, n, m]) => `<button data-v="${v}">${n}<br><span style="font-size:10px;opacity:.7">${m}</span></button>`).join('');
  $('#pt-finishes').querySelectorAll('button').forEach(b => b.onclick = () => { draft.finish = b.dataset.v; markDirty(); renderPreview(); });
  $('#pt-stripes').innerHTML = STRIPES.map(([v, n]) => `<button data-v="${v}">${n}</button>`).join('');
  $('#pt-stripes').querySelectorAll('button').forEach(b => b.onclick = () => { draft.stripe = b.dataset.v; markDirty(); renderPreview(); });

  $('#pt-custom').oninput = e => { draft.color = e.target.value; draft.preset = 'Custom mix'; markDirty(); renderPreview(); };
  $('#pt-hex-input').onchange = e => {
    let v = e.target.value.trim(); if (!v.startsWith('#')) v = '#' + v;
    if (/^#[0-9a-f]{6}$/i.test(v)) { draft.color = v; draft.preset = 'Custom mix'; markDirty(); renderPreview(); }
  };
  $('#pt-twotone').onclick = () => { draft.twoTone = !draft.twoTone; markDirty(); renderPreview(); };
  $('#pt-random').onclick = () => {
    const p = PRESETS[Math.floor(Math.random() * PRESETS.length)];
    draft.color = p[1]; draft.preset = p[0];
    draft.finish = FINISHES[Math.floor(Math.random() * FINISHES.length)][0];
    draft.stripe = STRIPES[Math.floor(Math.random() * STRIPES.length)][0];
    draft.twoTone = Math.random() > 0.4;
    markDirty(); renderPreview();
  };
  $('#pt-revert').onclick = () => { Object.assign(draft, JSON.parse(JSON.stringify(S.paint))); dirty = false; $('#pt-dirty').style.display = 'none'; renderPreview(); };
  $('#pt-apply').onclick = () => {
    Object.assign(S.paint, draft); save(); busEmit('paint');
    dirty = false; $('#pt-dirty').style.display = 'none';
    api.toast(`Paint applied — ${draft.preset}`); api.notify('Paint Studio', `${draft.preset} (${draft.finish}) applied to TrailHawk EV-4.`);
  };

  renderPreview();
  api.onKill(() => {});
}
