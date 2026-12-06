/* ═════════ Frontier HMI — shared state, persistence, helpers ═════════
   In the C++ port this becomes the central VehicleState / SettingsStore
   (single source of truth every screen subscribes to). */
(function(){
"use strict";
const KEY = "frontier-hmi-v1";
const defaults = {
  settings:{ theme:"midnight", wallpaper:"carbon", brightness:100, fontSize:"m", font:"system",
             masterVol:80, uiClicks:true, indicator:true, reduceMotion:false,
             speedUnit:"kmh", tempUnit:"c", pressUnit:"kpa", driverName:"Driver", garage:"Frontier GT" },
  vehicle:{ stiffness:45, damping:50, ride:145, antiRoll:40, drivetrain:"AWD", engine:"dual", power:380, torque:55,
            gear:"auto", shift:60, ratios:"Balanced", compound:"sport", pressure:254, wheelSize:"20 inch", brakeBias:38,
            downforce:30, wing:"ducktail", bodyKit:"Stock" },
  paint:{ baseColor:"#3a4048", baseName:"Midnight Graphite", finish:"gloss", custom:"#ff6a00" },
  audio:{ engine:55, exhaust:45, intake:30, noise:15, chime:60, profile:"stock", rpm:800 },
  storeInstalled:["neon-rush"],   // ids installed from Play Store
  gameHigh:0,
  climate:{ tempL:21.5, tempR:21.5, fan:3, ac:true, seat:0, defrost:false }
};
let state;
try{ state = Object.assign(structuredClone(defaults), JSON.parse(localStorage.getItem(KEY)||"{}")); }
catch(e){ state = structuredClone(defaults); }
state.settings = Object.assign({}, defaults.settings, state.settings);
state.vehicle  = Object.assign({}, defaults.vehicle, state.vehicle);
state.paint    = Object.assign({}, defaults.paint, state.paint);
state.audio    = Object.assign({}, defaults.audio, state.audio);
state.climate  = Object.assign({}, defaults.climate, state.climate);

function save(){ try{ localStorage.setItem(KEY, JSON.stringify(state)); }catch(e){} }
window.F = { state, defaults, save, $:s=>document.querySelector(s), $$:s=>[...document.querySelectorAll(s)] };

/* toast (Android-style snackbar) */
let toastTimer=null;
F.toast = function(msg){
  const t=F.$("#toast"); t.textContent=msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove("show"), 2600);
};
/* slider fill track (visual % for webkit gradient) */
F.fillRange = function(el){
  if(!el) return;
  const min=+el.min||0, max=+el.max||100, v=+el.value;
  el.style.setProperty("--fill", ((v-min)/(max-min)*100)+"%");
};
F.fillAllRanges = function(root){ (root||document).querySelectorAll('input[type=range]').forEach(F.fillRange); };
document.addEventListener("input", e=>{ if(e.target.matches('input[type=range]')) F.fillRange(e.target); });

/* tiny UI click (WebAudio, respects settings) — created lazily on first gesture */
let actx=null;
F.click = function(freq){
  if(!state.settings.uiClicks) return;
  try{
    actx = actx || new (window.AudioContext||window.webkitAudioContext)();
    const o=actx.createOscillator(), g=actx.createGain();
    o.type="sine"; o.frequency.value=freq||660;
    g.gain.setValueAtTime(state.settings.masterVol/100*0.08, actx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime+0.09);
    o.connect(g).connect(actx.destination); o.start(); o.stop(actx.currentTime+0.1);
  }catch(e){}
};
document.addEventListener("click", e=>{ if(e.target.closest("button")) F.click(); });

/* segmented control helper: syncs .active from value, fires callback */
F.seg = function(id, get, set){
  const root=document.getElementById(id); if(!root) return;
  const sync=()=>{ root.querySelectorAll("button").forEach(b=>b.classList.toggle("active", b.dataset.val==String(get()))); };
  root.addEventListener("click", e=>{
    const b=e.target.closest("button"); if(!b) return;
    set(b.dataset.val); sync();
  });
  sync(); return sync;
};
/* unit conversions */
F.convSpeed = kmh => state.settings.speedUnit==="mph" ? Math.round(kmh*0.621371) : Math.round(kmh);
F.convTemp  = c   => state.settings.tempUnit==="f" ? Math.round(c*9/5+32)+"°F" : (Math.round(c*2)/2)+"°";
F.convPress = kpa => state.settings.pressUnit==="psi" ? Math.round(kpa*0.145038) : Math.round(kpa);
F.pressUnitLabel = () => state.settings.pressUnit==="psi" ? "psi" : "kPa";
F.speedUnitLabel = () => state.settings.speedUnit==="mph" ? "mph" : "km/h";
})();
