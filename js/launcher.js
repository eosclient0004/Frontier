/* ═════════ Launcher / OS shell ═════════
   Android behaviour: status bar clock, app pages with dots, tap icon →
   app slides in, Back returns home, Home button (gold, dock centre)
   always goes home, Recents (▣) shows open apps. Open apps keep state. */
(function(){
"use strict";
const {state,$,$$}=F;
const APPS={
  navigation:{title:"Navigation", sub:"Route · Traffic · Turn-by-turn"},
  feed:{title:"Feed", sub:"Lobby chat · Events · Squad updates"},
  game:{title:"Game Centre", sub:"Waiting lobby + Neon Rush GP"},
  configurator:{title:"Vehicle Configurator", sub:"Suspension · Drivetrain · Gearbox"},
  paint:{title:"Paint Studio", sub:"Vehicle paint & liveries"},
  audio:{title:"Vehicle Audio", sub:"Engine · Exhaust · Cabin sound design"},
  radio:{title:"Radio · Comms", sub:"Party voice channels — listen & talk"},
  store:{title:"Play Store", sub:"Apps · Themes · Sound packs"},
  settings:{title:"Settings", sub:"Display · Theme · Units · Profile"}
};
const recents=[]; /* open-app stack, most recent last */
let currentApp=null;

function tileFor(app){
  const btn=document.querySelector('.app-icon[data-open="'+app+'"]');
  return btn ? btn.querySelector(".tile").cloneNode(true) : null;
}
F.openApp=function(app){
  if(!APPS[app]) return;
  currentApp=app;
  $("#homeScreen").hidden=true;
  const scr=$("#appScreen"); scr.hidden=false;
  $$(".app-panel").forEach(p=>p.classList.toggle("active", p.dataset.panel===app));
  $("#appTitle").textContent=APPS[app].title;
  $("#appSubtitle").textContent=APPS[app].sub;
  const wrap=$("#appIconWrap"); wrap.innerHTML="";
  const t=tileFor(app); if(t) wrap.appendChild(t);
  const i=recents.indexOf(app); if(i>=0) recents.splice(i,1); recents.push(app);
  $("#recentsPanel").hidden=true;
  document.dispatchEvent(new CustomEvent("app-opened",{detail:{app}}));
};
F.goHome=function(){
  currentApp=null;
  $("#appScreen").hidden=true;
  $("#homeScreen").hidden=false;
  $("#recentsPanel").hidden=true;
};
F.currentApp=()=>currentApp;

document.addEventListener("click", e=>{
  const opener=e.target.closest("[data-open]");
  if(opener){ F.openApp(opener.dataset.open); }
  const themeBtn=e.target.closest("[data-set-theme]");
  if(themeBtn){ F.setTheme(themeBtn.dataset.setTheme); }
});

/* ── Back / Home / Recents ── */
function goBack(){
  if(!$("#recentsPanel").hidden){ $("#recentsPanel").hidden=true; return; }
  F.goHome();
}
$("#backBtn").addEventListener("click", goBack);
$("#backNavBtn").addEventListener("click", goBack);
$("#homeBtn").addEventListener("click", ()=>{ F.goHome(); F.toast("Home"); });
$("#recentsBtn").addEventListener("click", renderRecents);
$("#recentsClose").addEventListener("click", ()=>{$("#recentsPanel").hidden=true;});
function renderRecents(){
  const list=$("#recentsList"); list.innerHTML="";
  if(!recents.length){ list.innerHTML='<p class="recent-empty">No recent apps — open an app from the home screen.</p>'; }
  [...recents].reverse().forEach(app=>{
    const card=document.createElement("div"); card.className="recent-card panel";
    const t=tileFor(app); if(t) card.appendChild(t);
    const name=document.createElement("b"); name.textContent=APPS[app].title; card.appendChild(name);
    const open=document.createElement("button"); open.className="btn primary small"; open.textContent="Open";
    open.addEventListener("click",()=>F.openApp(app)); card.appendChild(open);
    const close=document.createElement("button"); close.className="rc-close icon-btn"; close.textContent="✕";
    close.setAttribute("aria-label","Close "+APPS[app].title);
    close.addEventListener("click",()=>{
      const i=recents.indexOf(app); if(i>=0) recents.splice(i,1);
      if(currentApp===app) F.goHome();
      renderRecents();
    });
    card.appendChild(close);
    list.appendChild(card);
  });
  $("#recentsPanel").hidden=false;
}

/* ── Launcher pages ── */
let page=0;
function setPage(n){
  page=Math.max(0,Math.min(2,n));
  $$(".page").forEach(p=>p.classList.toggle("active", +p.dataset.page===page));
  $$("#pageDots .dot").forEach(d=>d.classList.toggle("active", +d.dataset.page===page));
}
$$("#pageDots .dot").forEach(d=>d.addEventListener("click",()=>setPage(+d.dataset.page)));
let touchX=null;
const wrap=$("#pagesWrap");
wrap.addEventListener("pointerdown",e=>{touchX=e.clientX;});
wrap.addEventListener("pointerup",e=>{
  if(touchX===null) return;
  const dx=e.clientX-touchX; touchX=null;
  if(Math.abs(dx)>60) setPage(page+(dx<0?1:-1));
});

/* ── Search (Pixel-style app search) ── */
const searchInput=$("#searchInput"), searchResults=$("#searchResults");
searchInput.addEventListener("input",()=>{
  const q=searchInput.value.trim().toLowerCase();
  if(!q){ searchResults.hidden=true; searchResults.innerHTML=""; return; }
  const hits=Object.entries(APPS).filter(([k,v])=>(v.title+" "+v.sub).toLowerCase().includes(q));
  searchResults.innerHTML="";
  if(!hits.length){ searchResults.innerHTML='<button disabled>No apps match “'+q+'”</button>'; }
  hits.forEach(([k,v])=>{
    const b=document.createElement("button"); b.textContent="›  "+v.title+" — "+v.sub;
    b.addEventListener("click",()=>{ F.openApp(k); searchInput.value=""; searchResults.hidden=true; });
    searchResults.appendChild(b);
  });
  searchResults.hidden=false;
});

/* ── Clock / status bar ── */
function tickClock(){
  const d=new Date();
  const hh=String(d.getHours()).padStart(2,"0"), mm=String(d.getMinutes()).padStart(2,"0");
  $("#sbTime").textContent=hh+":"+mm;
  $("#clockTime").textContent=hh+":"+mm;
  $("#sbDate").textContent=d.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});
  $("#clockDate").textContent=d.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});
}
tickClock(); setInterval(tickClock,1000);

/* ── Home widgets ── */
F.updateWidgets=function(){
  const v=state.vehicle, s=state.settings;
  $("#widgetSpeed").textContent="0";
  $("#widgetSpeedUnit").textContent=F.speedUnitLabel();
  $("#vehicleStatePill").textContent="● PARK  ·  0 "+F.speedUnitLabel()+"  ·  DOORS LOCKED";
  const p=v.pressure, u=F.pressUnitLabel();
  const vals=[p,p-3,p-2,p-2];
  ["tyreFL","tyreFR","tyreRL","tyreRR"].forEach((id,i)=>{ const el=document.getElementById(id); if(el) el.textContent=F.convPress(vals[i]); });
  $$(".tyre-vals small").forEach(el=>el.textContent=u);
  ["twFL","twFR","twRL","twRR"].forEach(id=>{ const el=document.getElementById(id); if(el) el.classList.toggle("warn", Math.abs(v.pressure-254)>45); });
  const comp=state.vehicle.drivetrain==="AWD" ? "117° SE" : "84° E";
  $("#widgetCompassDeg").textContent=comp;
  const needle=$("#compassNeedle");
  if(needle){ needle.style.transform="rotate(35deg)"; needle.style.transformOrigin="60px 60px"; }
  $("#scStatus").textContent = (v.engine==="dual"?"Dual Motor":v.engine==="v8"?"V8 Performance":v.engine==="v6"?"V6 Hybrid":"Single Motor")
    +" · "+v.drivetrain+" · "+(v.gear==="auto"?"Automatic":v.gear==="manual"?"Manual":"DCT");
  $("#scTyres").textContent = F.convPress(v.pressure)+" "+u+" · "+v.compound.charAt(0).toUpperCase()+v.compound.slice(1)+" compound";
  $("#scPaint").textContent = state.paint.baseName+" · "+state.paint.finish.charAt(0).toUpperCase()+state.paint.finish.slice(1);
  $("#sbOutside").textContent = F.convTemp(18)+" outside";
  $("#sbProfile").textContent = s.driverName||"Driver";
};
/* gentle live attitude drift (parked demo data) */
setInterval(()=>{
  if(F.currentApp()) return;
  $("#pitchVal").textContent=(11+Math.round(Math.random()*2))+"°";
  $("#rollVal").textContent="−"+(5+Math.round(Math.random()*2))+"°";
},4000);

/* ── Climate / dock bar ── */
function renderClimate(){
  const c=state.climate;
  $("#tempL").textContent=F.convTemp(c.tempL);
  $("#tempR").textContent=F.convTemp(c.tempR);
  $("#fanVal").textContent=c.fan;
  $("#acBtn").classList.toggle("active",c.ac);
  $("#defrostBtn").classList.toggle("active",c.defrost);
  const seat=$("#seatBtn");
  seat.classList.toggle("active",c.seat>0);
  seat.innerHTML = c.seat>0 ? "♨ Seat "+c.seat : "♨ Seat";
}
function bumpTemp(which,d){
  /* dual-zone linked: the − button sits left, + sits right (as on the
     reference centre-stack), both drive the same set-point pair */
  const c=state.climate;
  const next=Math.max(16,Math.min(28,Math.round((c.tempL+d)*2)/2));
  c.tempL=c.tempR=next;
  renderClimate(); F.save(); F.updateWidgets();
}
$("#tempMinusL").addEventListener("click",()=>bumpTemp("L",-0.5));
$("#tempPlusR").addEventListener("click",()=>bumpTemp("R",0.5));
/* long-press friendly: also wire the mirrored sides */
$("#fanBtn").addEventListener("click",()=>{ state.climate.fan=state.climate.fan%5+1; renderClimate(); F.save(); F.toast("Fan speed "+state.climate.fan); });
$("#acBtn").addEventListener("click",e=>{ state.climate.ac=!state.climate.ac; renderClimate(); F.save(); F.toast(state.climate.ac?"A/C on":"A/C off"); });
$("#defrostBtn").addEventListener("click",()=>{ state.climate.defrost=!state.climate.defrost; renderClimate(); F.save(); });
$("#seatBtn").addEventListener("click",()=>{ state.climate.seat=(state.climate.seat+1)%4; renderClimate(); F.save(); if(state.climate.seat) F.toast("Seat heat level "+state.climate.seat); });
renderClimate();

/* ── Settings application (theme / wallpaper / font / brightness / units) ── */
F.setTheme=function(theme){
  state.settings.theme=theme; F.applySettings(); F.save();
  F.toast("Theme applied: "+theme.charAt(0).toUpperCase()+theme.slice(1));
};
F.applySettings=function(){
  const s=state.settings, b=document.body;
  b.dataset.theme=s.theme;
  b.dataset.wallpaper=s.wallpaper;
  b.classList.remove("wp-carbon","wp-nebula","wp-horizon");
  b.classList.add("wp-"+s.wallpaper);
  b.dataset.font=s.font;
  $("#screen").style.filter="brightness("+(s.brightness/100)+")";
  $("#screen").style.zoom = s.fontSize==="s" ? .9 : s.fontSize==="l" ? 1.14 : 1;
  if(s.reduceMotion) b.classList.add("reduce-motion"); else b.classList.remove("reduce-motion");
  renderClimate(); F.updateWidgets();
  document.dispatchEvent(new CustomEvent("settings-changed"));
};
F.applySettings();
F.fillAllRanges();
})();
