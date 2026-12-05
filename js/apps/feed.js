// Feed — the social / activity stream shared with the player roster.
// Posts, likes, comments, composer, stories, search. Persisted.
import { S, ROSTER, save, avatarStyle, initials } from '../state.js';
import { carSide, carTop } from '../car.js';
import { icon } from '../icons.js';

const seedPosts = () => [
  { id: 'p1', who: 'kabelo', time: '12m', text: 'New PB on Sprint GP — 1:42.18. The AWD split at 40/60 with Trail compound is a cheat code. Full setup in the Configurator presets if you want it.', media: 'car', likes: 128, shares: 14 },
  { id: 'p2', who: 'naledi', time: '48m', text: 'Paint studio appreciation post. Volcano Orange with the carbon hood hits different at golden hour. Drop your schemes below.', media: 'paint', likes: 342, shares: 41 },
  { id: 'p3', who: 'aisha', time: '1h', text: 'Race Control just confirmed sector 2 is wet for tonight\'s qualifier. Switch to Sport compound and soften the rear. You have been warned.', media: 'route', likes: 89, shares: 7 },
  { id: 'p4', who: 'thandi', time: '2h', text: 'Convoy run to the quarry done. 8 cars, zero punctures, one very dusty TrailHawk. Squad 1 channel was alive the whole way.', media: 'car2', likes: 215, shares: 19 },
  { id: 'p5', who: 'pieter', time: '4h', text: 'Unpopular opinion: manual gearbox in Game Centre is worth the extra 3 seconds a lap. E/Q shifting, foot to the floor. Try it.', media: null, likes: 67, shares: 3 },
];

export default function mountFeed(root, api) {
  if (!S.feedPosts) { S.feedPosts = seedPosts(); S.feedComments = { p1: [{ who: 'zanele', text: 'Tried your 40/60 split — instant traction out of turn 3.' }, { who: 'you', text: 'Saving this setup tonight.' }] }; save(); }
  let tab = 'foryou', query = '', openComments = new Set();
  const byId = id => ROSTER.find(p => p.id === id) || ROSTER[0];

  root.innerHTML = `
  <div class="app-body" style="display:flex;flex-direction:column">
    <div class="stories" id="fd-stories"></div>
    <div class="composer">
      <div class="row" style="align-items:flex-start;gap:12px">
        <div class="avatar" style="${avatarStyle(ROSTER[0])};width:40px;height:40px">${initials(ROSTER[0].name)}</div>
        <textarea id="fd-input" placeholder="Share a run, a setup, a paint scheme…"></textarea>
      </div>
      <div class="row" style="justify-content:flex-end;margin-top:8px;gap:8px">
        <button class="btn sm" id="fd-photo">${icon('camera', 'sm')} Attach perception shot</button>
        <button class="btn sm btn-acc" id="fd-post">Post</button>
      </div>
    </div>
    <div class="tabs" style="padding:0 14px">
      <button data-tab="foryou" class="on">For you</button>
      <button data-tab="following">Following</button>
      <button data-tab="media">Media</button>
      <span style="flex:1"></span>
      <span class="searchbox" style="max-width:230px;height:34px;margin:6px 0">${icon('search', 'sm')}<input id="fd-search" placeholder="Search feed" style="font-size:12.5px"></span>
    </div>
    <div id="fd-list" style="overflow-y:auto;padding-bottom:20px"></div>
  </div>`;

  const $ = s => root.querySelector(s);

  $('#fd-stories').innerHTML = ROSTER.slice(1).map(p => `
    <div class="story"><div class="ring"><div class="avatar" style="${avatarStyle(p)}">${initials(p.name)}</div></div><span>${p.name.split(' ')[0]}</span></div>`).join('') +
    `<div class="story"><div class="ring" style="background:rgba(255,255,255,.12)"><div class="avatar" style="background:#1b2026;color:var(--acc)">+</div></div><span>Your story</span></div>`;
  root.querySelectorAll('.story').forEach((el, i) => el.onclick = () => {
    const p = ROSTER[i + 1];
    if (p) api.toast(`${p.name} is ${p.status} · ${p.car}`);
  });

  function mediaHtml(kind) {
    if (kind === 'car') return `<div style="width:88%">${carSide(S.paint, S.config, {})}</div><span class="pill orange" style="position:absolute;top:10px;left:10px">PB RUN</span>`;
    if (kind === 'car2') return `<div style="height:170px">${carTop(S.paint, S.config, {})}</div><span class="pill cyan" style="position:absolute;top:10px;left:10px">CONVOY</span>`;
    if (kind === 'paint') return `<div style="width:88%">${carSide({ ...S.paint, color: '#ff6b1a', stripe: 'carbon' }, S.config, {})}</div><span class="pill orange" style="position:absolute;top:10px;left:10px">VOLCANO ORANGE</span>`;
    if (kind === 'route') return `<svg viewBox="0 0 300 170" style="width:100%;height:100%">
      <rect width="300" height="170" fill="#070a0c"/>
      ${Array.from({ length: 7 }, (_, i) => `<path d="M0 ${20 + i * 24} H300" stroke="rgba(255,255,255,.1)" stroke-width="5"/>`).join('')}
      ${Array.from({ length: 9 }, (_, i) => `<path d="M${20 + i * 34} 0 V170" stroke="rgba(255,255,255,.1)" stroke-width="5"/>`).join('')}
      <path d="M14 156 L120 156 L120 90 L220 90 L220 30 L286 30" fill="none" stroke="#ff6b1a" stroke-width="4"/>
      <circle cx="14" cy="156" r="6" fill="#37d99a"/><circle cx="286" cy="30" r="6" fill="#ff2d3f"/></svg>
      <span class="pill red" style="position:absolute;top:10px;left:10px">WET SECTOR 2</span>`;
    if (kind === 'shot') return `<div class="corners" style="width:82%;height:150px;border:1px solid var(--line2);border-radius:12px;background:radial-gradient(circle at 50% 50%,rgba(39,201,238,.18),transparent 65%);display:grid;place-items:center">
      <div style="height:130px">${carTop(S.paint, S.config, {})}</div></div><span class="pill cyan" style="position:absolute;top:10px;left:10px">PERCEPTION 360°</span>`;
    return '';
  }

  function visiblePosts() {
    let posts = [...S.feedPosts];
    if (tab === 'following') posts = posts.filter(p => p.who !== 'you');
    if (tab === 'media') posts = posts.filter(p => p.media);
    if (query) posts = posts.filter(p => (p.text + byId(p.who).name).toLowerCase().includes(query.toLowerCase()));
    return posts;
  }

  function render() {
    const list = $('#fd-list');
    const posts = visiblePosts();
    list.innerHTML = posts.length ? posts.map(p => {
      const u = byId(p.who);
      const liked = S.feedLiked.includes(p.id);
      const comments = S.feedComments[p.id] || [];
      const showC = openComments.has(p.id);
      return `<article class="post" data-post="${p.id}">
        <div class="post-head">
          <div class="avatar" style="${avatarStyle(u)}">${initials(u.name)}</div>
          <div><div class="nm">${u.name} <span class="pill ${u.status === 'racing' ? 'orange' : 'green'}" style="margin-left:4px">${u.status}</span></div>
          <div class="hd">${u.handle} · ${p.time} · ${u.car}</div></div>
          ${p.who !== 'you' ? `<button class="btn sm" style="margin-left:auto" data-follow="${u.id}">Follow</button>` : '<span class="pill grey" style="margin-left:auto">You</span>'}
        </div>
        <p class="post-text">${escapeHtml(p.text)}</p>
        ${p.media ? `<div class="post-media">${mediaHtml(p.media)}</div>` : ''}
        <div class="post-actions">
          <button data-act="like" class="${liked ? 'liked' : ''}">${icon('heart', 'sm')} <span class="num">${p.likes + (liked ? 1 : 0)}</span></button>
          <button data-act="comment">${icon('comment', 'sm')} <span class="num">${comments.length}</span></button>
          <button data-act="share">${icon('share', 'sm')} <span class="num">${p.shares}</span></button>
          <button data-act="open" style="margin-left:auto">${icon('nav', 'sm')} ${p.who === 'you' ? 'Garage' : 'View profile car'}</button>
        </div>
        ${showC ? `<div class="comments">
          ${comments.map(c => { const cu = byId(c.who); return `<div class="comment"><div class="avatar" style="${avatarStyle(cu)}">${initials(cu.name)}</div><div><b>${cu.name}</b>${escapeHtml(c.text)}</div></div>`; }).join('')}
          <div class="comment-input"><input class="txt" placeholder="Add a comment…" data-comment-input="${p.id}"><button class="btn sm btn-acc" data-comment-send="${p.id}">Post</button></div>
        </div>` : ''}
      </article>`;
    }).join('') : '<div class="empty-note" style="margin:18px 20px">No posts match. Try another search.</div>';

    list.querySelectorAll('[data-post]').forEach(card => {
      const id = card.dataset.post;
      const post = S.feedPosts.find(p => p.id === id);
      card.querySelector('[data-act="like"]').onclick = () => {
        S.feedLiked = S.feedLiked.includes(id) ? S.feedLiked.filter(x => x !== id) : [...S.feedLiked, id];
        save(); render();
      };
      card.querySelector('[data-act="comment"]').onclick = () => {
        openComments.has(id) ? openComments.delete(id) : openComments.add(id);
        render();
        const inp = card.querySelector('[data-comment-input]'); if (inp) inp.focus();
      };
      card.querySelector('[data-act="share"]').onclick = () => { post.shares++; save(); api.toast('Link copied — post shared'); render(); };
      card.querySelector('[data-act="open"]').onclick = () => api.open('configurator');
      const send = card.querySelector('[data-comment-send]');
      if (send) {
        const submit = () => {
          const inp = card.querySelector('[data-comment-input]');
          const v = inp.value.trim(); if (!v) return;
          (S.feedComments[id] = S.feedComments[id] || []).push({ who: 'you', text: v });
          save(); render();
        };
        send.onclick = submit;
        card.querySelector('[data-comment-input]').addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
      }
      const fol = card.querySelector('[data-follow]');
      if (fol) fol.onclick = () => { fol.textContent = 'Following'; fol.classList.add('btn-acc'); api.toast(`Following ${byId(post.who).name}`); };
    });
  }
  const escapeHtml = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  root.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => {
    tab = b.dataset.tab;
    root.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('on', x === b));
    render();
  });
  $('#fd-search').oninput = e => { query = e.target.value; render(); };

  function publish(media) {
    const v = $('#fd-input').value.trim();
    if (!v && !media) { api.toast('Write something first'); return; }
    S.feedPosts.unshift({ id: 'p' + Date.now(), who: 'you', time: 'now', text: v || 'Perception 360° capture from the TrailHawk.', media: media || null, likes: 0, shares: 0 });
    save(); $('#fd-input').value = ''; tab = 'foryou';
    root.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('on', x.dataset.tab === 'foryou'));
    render(); api.toast('Posted to Feed');
    $('#fd-list').scrollTop = 0;
  }
  $('#fd-post').onclick = () => publish(null);
  $('#fd-photo').onclick = () => publish('shot');

  render();
  api.onKill(() => {});
}
