/* ═════════ Feed · Play Store · Settings ═════════ */
(function(){
"use strict";
const {state,$,$$}=F;

/* ════════════════ FEED ════════════════ */
const PLAYERS=[
  {name:"You", tag:"YOU", color:"#ff6a00", ready:true,  you:true},
  {name:"Thandi M.", tag:"TM", color:"#2ee6ff", ready:true},
  {name:"Pieter v.d. Berg", tag:"PB", color:"#7c5cff", ready:true},
  {name:"Aisha K.", tag:"AK", color:"#37e08b", ready:true},
  {name:"Sipho N.", tag:"SN", color:"#ffb347", ready:false},
  {name:"Lerato D.", tag:"LD", color:"#ff2d55", ready:false},
  {name:"Johan S.", tag:"JS", color:"#3b82f6", ready:true},
  {name:"— open slot —", tag:"?", color:"#5b6672", ready:false, empty:true}
];
let posts=[
  {name:"Race Control", handle:"@racecontrol", time:"2m", tag:"events", color:"#ff6a00", ini:"RC", text:"Neon Rush GP lobby is OPEN. Next match starts when all 8 drivers ready up. Map vote is live in the lobby — get your votes in! 🏁", likes:128, comments:34, liked:false},
  {name:"Thandi M.", handle:"@thandi_gt", time:"9m", tag:"squad", color:"#2ee6ff", ini:"TM", text:"Just dropped my configurator to Sport Track preset — ride height 110mm, slicks on. Lobby, I'm ready. Who's bringing the AWD launch?", likes:42, comments:11, liked:false},
  {name:"Frontier Garage", handle:"@frontiergarage", time:"31m", tag:"updates", color:"#7c5cff", ini:"FG", text:"UPDATE: Paint Studio now supports pearlescent finish + racing liveries. Also: new V8 Growl sound pack in the Play Store. Free for all drivers this week.", likes:216, comments:58, liked:false},
  {name:"Pieter v.d. Berg", handle:"@pieter_gravel", time:"1h", tag:"squad", color:"#ffb347", ini:"PB", text:"Off-road preset dialled in for the mountain pass run. All-terrain tyres at 210 kPa. Radio channel 3 if anyone wants to convoy.", likes:31, comments:7, liked:false},
  {name:"Aisha K.", handle:"@aisha_builds", time:"2h", tag:"updates", color:"#37e08b", ini:"AK", text:"Pro tip: in Configurator, rear torque bias above 65% on RWD = instant drift machine. Drift King preset already does it for you. 💨", likes:97, comments:23, liked:false},
  {name:"Sipho N.", handle:"@sipho_s", time:"3h", tag:"events", color:"#ff2d55", ini:"SN", text:"Desert Sprint time trial starts Friday 18:00 SAST. Top 10 get the Crimson Race theme free. Details in Navigation → Events.", likes:64, comments:19, liked:false}
];
let feedFilter="all", myReady=true, inQueue=false;

function renderPlayers(){
  const html=PLAYERS.map(p=>`
    <div class="lobby-player">
      <span class="avatar" style="background:${p.color};width:34px;height:34px;font-size:.68rem;">${p.tag}</span>
      <span>${p.name}</span>
      ${p.empty?'<span class="wait">waiting…</span>':p.ready?'<span class="ready">READY ✓</span>':'<span class="wait">not ready</span>'}
    </div>`).join("");
  $("#lobbyPlayers").innerHTML=html;
  const gp=$("#gameLobbyPlayers"); if(gp) gp.innerHTML=html;
  const sr=$("#storyRow");
  if(sr) sr.innerHTML=PLAYERS.filter(p=>!p.empty).map(p=>`
    <div class="story"><span class="avatar ${p.ready?'talking':''}" style="background:${p.color}">${p.tag}</span>${p.name.split(" ")[0]}</div>`).join("");
  const readyCount=PLAYERS.filter(p=>p.ready).length;
  const rb=$("#readyBtn");
  if(rb){ rb.textContent=myReady?"✓ You're ready":"Ready up"; rb.classList.toggle("primary",!myReady); }
  const badge=$("#feedBadge"); if(badge) badge.textContent=String(posts.length);
}
function renderFeed(){
  const list=$("#feedList"); if(!list) return;
  const keepScroll=list.scrollTop;
  const shown=posts.filter(p=>feedFilter==="all"||p.tag===feedFilter);
  list.innerHTML=shown.length?shown.map((p,i)=>`
    <article class="post">
      <div class="post-head">
        <span class="avatar" style="background:${p.color}">${p.ini}</span>
        <div><b>${p.name}</b><br><span>${p.handle} · ${p.time}</span></div>
        <span class="post-tag">${p.tag}</span>
      </div>
      <p>${p.text}</p>
      <div class="post-actions">
        <button data-like="${posts.indexOf(p)}" class="${p.liked?'liked':''}">${p.liked?'♥':'♡'} ${p.likes}</button>
        <button data-comment="${posts.indexOf(p)}">💬 ${p.comments}</button>
        <button data-share="${posts.indexOf(p)}">↗ Share</button>
      </div>
    </article>`).join(""):'<p class="muted">Nothing here yet — be the first to post.</p>';
}
$("#feedTabs").addEventListener("click",e=>{
  const b=e.target.closest("button[data-filter]"); if(!b) return;
  feedFilter=b.dataset.filter;
  $$("#feedTabs button").forEach(x=>x.classList.toggle("active",x===b));
  renderFeed();
});
$("#feedList").addEventListener("click",e=>{
  const like=e.target.closest("[data-like]"), com=e.target.closest("[data-comment]"), sh=e.target.closest("[data-share]");
  if(like){ const p=posts[+like.dataset.like]; p.liked=!p.liked; p.likes+=p.liked?1:-1; renderFeed(); }
  if(com){ const p=posts[+com.dataset.comment]; p.comments++; renderFeed(); F.toast("💬 Comment added — drive safe!"); }
  if(sh){ F.toast("↗ Post link copied to squad radio"); }
});
function addPost(text){
  posts.unshift({name:state.settings.driverName||"You", handle:"@"+(state.settings.driverName||"you").toLowerCase().replace(/\s+/g,"_"),
    time:"now", tag:"squad", color:"#ff6a00", ini:(state.settings.driverName||"YO").slice(0,2).toUpperCase(),
    text:text.replace(/</g,"&lt;"), likes:0, comments:0, liked:false});
  feedFilter="all"; $$("#feedTabs button").forEach(x=>x.classList.toggle("active",x.dataset.filter==="all"));
  renderFeed(); renderPlayers();
}
$("#postBtn").addEventListener("click",()=>{
  const inp=$("#postInput"), v=inp.value.trim(); if(!v) return;
  addPost(v); inp.value=""; F.toast("Posted to the lobby feed");
});
$("#postInput").addEventListener("keydown",e=>{ if(e.key==="Enter") $("#postBtn").click(); });
$("#readyBtn").addEventListener("click",()=>{
  myReady=!myReady; PLAYERS[0].ready=myReady; renderPlayers();
  F.toast(myReady?"✓ You're ready — waiting for the lobby":"Ready cleared");
});
$("#queueBtn").addEventListener("click",e=>{
  inQueue=!inQueue; e.target.textContent=inQueue?"✓ In queue (tap to leave)":"Join queue";
  e.target.classList.toggle("primary",inQueue);
  F.toast(inQueue?"Queued for next match":"Left the queue");
});
document.addEventListener("click",e=>{
  const v=e.target.closest(".vote-btn"); if(!v) return;
  $$(".vote-btn").forEach(x=>x.classList.remove("voted")); v.classList.add("voted");
  F.toast("Voted: "+v.dataset.vote);
});
/* lobby countdown (shared by Feed + Game Centre) */
let lobbySecs=299;
setInterval(()=>{
  lobbySecs = lobbySecs>0 ? lobbySecs-1 : 299;
  const t=String(Math.floor(lobbySecs/60)).padStart(2,"0")+":"+String(lobbySecs%60).padStart(2,"0");
  const a=$("#lobbyCountdown"), b=$("#lobbyCountdownGame");
  if(a) a.textContent=t; if(b) b.textContent=t;
  /* a waiting driver readies up every ~25s */
  if(lobbySecs%25===0){
    const w=PLAYERS.find(p=>!p.ready&&!p.empty&&!p.you);
    if(w){ w.ready=true; renderPlayers(); }
  }
},1000);
renderPlayers(); renderFeed();
F.renderFeedPlayers=renderPlayers;

/* ════════════════ PLAY STORE ════════════════ */
const STORE=[
  {id:"neon-rush", name:"Neon Rush GP", dev:"Frontier Studios", cat:"games", price:"Free", rating:4.8, size:"84 MB", ico:"🏎", grad:"linear-gradient(150deg,#ffb347,#ff6a00)", desc:"The lobby arcade racer built into Game Centre. Dodge traffic, grab energy cells.", action:"open-game"},
  {id:"drift-kings", name:"Drift Kings Arena", dev:"SlideWorks", cat:"games", price:"R 149", rating:4.6, size:"210 MB", ico:"💨", grad:"linear-gradient(150deg,#ff2d55,#7c5cff)", desc:"Arcade drift battles for the waiting lobby. Unlocks after Neon Rush GP.", action:"toast"},
  {id:"theme-cyber", name:"Cyber Cyan Theme", dev:"Frontier Themes", cat:"themes", price:"Free", rating:4.9, size:"6 MB", ico:"🎨", grad:"linear-gradient(150deg,#00b7ff,#7c5cff)", desc:"Wireframe EV-blue cockpit theme from the concept boards. Applies instantly.", action:"theme:cyan"},
  {id:"theme-crimson", name:"Crimson Race Theme", dev:"Frontier Themes", cat:"themes", price:"R 49", rating:4.7, size:"6 MB", ico:"🏁", grad:"linear-gradient(150deg,#ff2d55,#ff9500)", desc:"Track-cluster red theme, straight off the race dash concept.", action:"theme:crimson"},
  {id:"theme-arctic", name:"Arctic Light Theme", dev:"Frontier Themes", cat:"themes", price:"Free", rating:4.5, size:"5 MB", ico:"☀", grad:"linear-gradient(150deg,#fff,#9db4cc)", desc:"Daylight cockpit theme for bright conditions.", action:"theme:arctic"},
  {id:"sound-v8", name:"V8 Growl Sound Pack", dev:"Frontier Audio", cat:"audio", price:"Free", rating:4.8, size:"38 MB", ico:"🔊", grad:"linear-gradient(150deg,#e63946,#7a0c14)", desc:"Full V8 exhaust bark for the Audio app's sound designer.", action:"sound:v8"},
  {id:"sound-ev", name:"Electric Whine Pack", dev:"Frontier Audio", cat:"audio", price:"Free", rating:4.6, size:"22 MB", ico:"⚡", grad:"linear-gradient(150deg,#2ee6ff,#2563eb)", desc:"Futuristic EV whine + regen chimes for dual-motor builds.", action:"sound:electric"},
  {id:"maps-sa", name:"Offline Maps · South Africa", dev:"Frontier Nav", cat:"nav", price:"Free", rating:4.7, size:"412 MB", ico:"🗺", grad:"linear-gradient(150deg,#37e08b,#0f7a4d)", desc:"Full SA road network for Navigation — Benoni to Cape Town, no signal needed.", action:"toast"},
  {id:"offroad-pack", name:"Off-Road Setup Pack", dev:"Frontier Garage", cat:"vehicle", price:"R 99", rating:4.6, size:"18 MB", ico:"⛰", grad:"linear-gradient(150deg,#a3e635,#3f6212)", desc:"Adds the Off-Road preset + all-terrain visual kit to Configurator.", action:"preset:offroad"},
  {id:"track-pack", name:"Track Day Pack", dev:"Frontier Garage", cat:"vehicle", price:"R 129", rating:4.8, size:"24 MB", ico:"🏁", grad:"linear-gradient(150deg,#64748b,#1e293b)", desc:"Slicks, GT wing and data overlays for Configurator presets.", action:"preset:track"}
];
let storeCat="all", storeQuery="";
function isInstalled(id){ return state.storeInstalled.includes(id); }
function renderStore(){
  const grid=$("#storeGrid"); if(!grid) return;
  const items=STORE.filter(a=>(storeCat==="all"||a.cat===storeCat) &&
    (a.name+" "+a.dev+" "+a.desc).toLowerCase().includes(storeQuery.toLowerCase()));
  grid.innerHTML=items.length?items.map(a=>{
    const inst=isInstalled(a.id);
    return `<div class="store-card panel" data-store-id="${a.id}">
      <div class="store-card-top">
        <span class="store-ico" style="background:${a.grad}">${a.ico}</span>
        <div><h4>${a.name}</h4><div class="dev">${a.dev}</div></div>
      </div>
      <div class="store-meta"><span class="stars">★ ${a.rating}</span><span>${a.size}</span><span>${a.cat}</span></div>
      <p class="store-desc">${a.desc}</p>
      <div class="install-bar"><i></i></div>
      <div class="store-actions">
        ${inst?`<button class="btn primary small" data-store-open="${a.id}">Open</button>
                <button class="btn small" data-store-uninstall="${a.id}">Uninstall</button>`
              :`<button class="btn primary small" data-store-install="${a.id}">Install</button>`}
        <span class="price">${a.price}</span>
      </div></div>`;
  }).join(""):'<p class="muted">No apps match your search.</p>';
  renderInstalledGrid();
}
function renderInstalledGrid(){
  const grid=$("#installedGrid"); if(!grid) return;
  const installed=STORE.filter(a=>isInstalled(a.id));
  grid.innerHTML=installed.length?installed.map(a=>`
    <button class="app-icon" data-store-open="${a.id}">
      <span class="tile" style="background:${a.grad};font-size:1.7rem;color:#fff;">${a.ico}</span>
      <span class="app-name">${a.name}</span></button>`).join("")
    :'<p class="muted" style="grid-column:1/-1;text-align:center;">Nothing installed yet — visit the Play Store (page 1) to install apps. They appear here.</p>';
}
function runStoreAction(a){
  if(a.action.startsWith("theme:")){ F.setTheme(a.action.split(":")[1]); }
  else if(a.action.startsWith("sound:")){
    const p=a.action.split(":")[1];
    document.dispatchEvent(new CustomEvent("sound-profile",{detail:{profile:p}}));
    F.openApp("audio"); F.toast("Sound pack applied: "+p);
  }
  else if(a.action.startsWith("preset:")){
    document.dispatchEvent(new CustomEvent("cfg-preset",{detail:{preset:a.action.split(":")[1]}}));
    F.openApp("configurator");
  }
  else if(a.action==="open-game"){ F.openApp("game"); }
  else { F.toast(a.name+" — open it from page 2 of the launcher"); }
}
$("#storeGrid").addEventListener("click",e=>{
  const ins=e.target.closest("[data-store-install]"),
        un=e.target.closest("[data-store-uninstall]"),
        op=e.target.closest("[data-store-open]");
  if(ins){
    const card=ins.closest(".store-card"), bar=card.querySelector(".install-bar"), fill=bar.querySelector("i");
    const a=STORE.find(x=>x.id===ins.dataset.storeInstall);
    bar.style.display="block"; ins.disabled=true; ins.textContent="Installing…";
    let p=0;
    const iv=setInterval(()=>{
      p+=Math.random()*16+6; if(p>=100){ p=100; clearInterval(iv);
        state.storeInstalled.push(a.id); F.save(); renderStore();
        F.toast("✓ Installed: "+a.name+" (find it on launcher page 2)");
        return;
      }
      fill.style.width=p+"%";
    },140);
  }
  if(un){
    const a=STORE.find(x=>x.id===un.dataset.storeUninstall);
    state.storeInstalled=state.storeInstalled.filter(x=>x!==a.id); F.save(); renderStore();
    F.toast("Uninstalled: "+a.name);
  }
  if(op){
    const a=STORE.find(x=>x.id===op.dataset.storeOpen);
    if(a) runStoreAction(a);
  }
});
/* installed apps on launcher page 2 use the same Open action */
$("#installedGrid").addEventListener("click",e=>{
  const op=e.target.closest("[data-store-open]"); if(!op) return;
  const a=STORE.find(x=>x.id===op.dataset.storeOpen);
  if(a) runStoreAction(a);
});
$("#storeCats").addEventListener("click",e=>{
  const b=e.target.closest("button[data-cat]"); if(!b) return;
  storeCat=b.dataset.cat;
  $$("#storeCats button").forEach(x=>x.classList.toggle("active",x===b));
  renderStore();
});
$("#storeSearch").addEventListener("input",e=>{ storeQuery=e.target.value; renderStore(); });
renderStore();

/* ════════════════ SETTINGS ════════════════ */
const s=state.settings;
function syncSettingsUI(){
  $("#brightnessRange").value=s.brightness; $("#valBrightness").textContent=s.brightness+"%";
  $("#volRange").value=s.masterVol; $("#valSetVol").textContent=s.masterVol+"%";
  $("#uiClickToggle").checked=s.uiClicks;
  $("#indicatorToggle").checked=s.indicator;
  $("#motionToggle").checked=s.reduceMotion;
  $("#fontFamilySelect").value=s.font;
  $("#driverNameInput").value=s.driverName;
  $("#garageNameInput").value=s.garage;
  F.seg("fontSizeSeg",()=>s.fontSize,v=>{ s.fontSize=v; F.applySettings(); F.save(); });
  F.seg("wallpaperSeg",()=>s.wallpaper,v=>{ s.wallpaper=v; F.applySettings(); F.save(); F.toast("Wallpaper: "+v); });
  F.seg("unitSpeedSeg",()=>s.speedUnit,v=>{ s.speedUnit=v; F.applySettings(); F.save(); });
  F.seg("unitTempSeg",()=>s.tempUnit,v=>{ s.tempUnit=v; F.applySettings(); F.save(); });
  F.seg("unitPressSeg",()=>s.pressUnit,v=>{ s.pressUnit=v; F.applySettings(); F.save(); });
}
syncSettingsUI();
$("#brightnessRange").addEventListener("input",e=>{ s.brightness=+e.target.value; $("#valBrightness").textContent=s.brightness+"%"; F.applySettings(); F.save(); });
$("#volRange").addEventListener("input",e=>{ s.masterVol=+e.target.value; $("#valSetVol").textContent=s.masterVol+"%"; F.save(); });
$("#uiClickToggle").addEventListener("change",e=>{ s.uiClicks=e.target.checked; F.save(); });
$("#indicatorToggle").addEventListener("change",e=>{ s.indicator=e.target.checked; F.save(); });
$("#motionToggle").addEventListener("change",e=>{ s.reduceMotion=e.target.checked; F.applySettings(); F.save(); });
$("#fontFamilySelect").addEventListener("change",e=>{ s.font=e.target.value; F.applySettings(); F.save(); F.toast("Font updated"); });
$("#profileSaveBtn").addEventListener("click",()=>{
  s.driverName=$("#driverNameInput").value.trim()||"Driver";
  s.garage=$("#garageNameInput").value.trim()||"Frontier GT";
  F.save(); F.updateWidgets(); F.toast("✓ Profile saved — welcome, "+s.driverName);
});
$("#settingsNav").addEventListener("click",e=>{
  const b=e.target.closest("button[data-set-section]"); if(!b) return;
  $$("#settingsNav button").forEach(x=>x.classList.toggle("active",x===b));
  $$(".set-section").forEach(p=>p.classList.toggle("active",p.dataset.section===b.dataset.setSection));
});
F.fillAllRanges();
})();
