/* ═════════ Radio (party comms) + Vehicle Audio (sound design) ═════════ */
(function(){
"use strict";
const {state,$,$$}=F;

/* ════════════════ RADIO / COMMS ════════════════
   Radio here is a voice party channel: you LISTEN to other drivers and
   talk back with Push-to-Talk. Simulated squad transmissions arrive on
   a timer; holding PTT transmits your line and a squad member replies. */
const CHANNELS=[
  {id:"alpha", name:"Squad Alpha", meta:"6 drivers online · encrypted", count:6},
  {id:"nearby", name:"Nearby Drivers", meta:"14 drivers in range · open", count:14},
  {id:"race", name:"Race Control", meta:"Officials + marshals · priority", count:4},
  {id:"pit", name:"Pit Crew", meta:"Your crew only · garage band", count:3}
];
const MEMBERS=[
  {name:"You", ini:"YO", color:"#ff6a00", you:true, vol:100},
  {name:"Thandi M.", ini:"TM", color:"#2ee6ff", vol:85},
  {name:"Pieter v.d. Berg", ini:"PB", color:"#7c5cff", vol:80},
  {name:"Aisha K.", ini:"AK", color:"#37e08b", vol:90},
  {name:"Sipho N.", ini:"SN", color:"#ffb347", vol:70},
  {name:"Lerato D.", ini:"LD", color:"#ff2d55", vol:75}
];
const RX_LINES=[
  "Car behind is holding position, no dive needed.",
  "Copy that — moving to the outside line at the next junction.",
  "Traffic is clearing ahead, you can push now.",
  "Pit wall says tyres are in the window. Stay out one more lap.",
  "I'm on your left at the merge, giving you room.",
  "Fuel strategy confirmed, saving two percent per lap.",
  "Watch the wet patch after the bridge, it's slippery.",
  "Lobby's nearly full — two slots left, tell your squad.",
  "Blue flags ahead, let the fast boys through cleanly.",
  "Received. Regroup at the charging point in five."
];
const TX_LINES=[
  "Copy that, holding position.",
  "Received — adjusting line now.",
  "Loud and clear, all good here.",
  "Copy, pushing on your mark.",
  "Understood, I'll cover the inside."
];
let currentChannel="alpha", joined=true, micOn=true, deafened=false, transmitting=false, speakingIdx=-1;
const rstate={masterVol:80};

function logLine(who,text,you){
  const log=$("#txLog"); if(!log) return;
  const d=new Date();
  const t=String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")+":"+String(d.getSeconds()).padStart(2,"0");
  const div=document.createElement("div");
  div.className="tx-line"+(you?" you":"");
  div.innerHTML='<span class="tx-time">'+t+'</span><b>'+who+':</b> '+text.replace(/</g,"&lt;");
  log.appendChild(div); log.scrollTop=log.scrollHeight;
  while(log.children.length>60) log.removeChild(log.firstChild);
}
function renderChannels(){
  $("#channelList").innerHTML=CHANNELS.map(c=>`
    <button class="channel-btn ${c.id===currentChannel?'active':''}" data-channel="${c.id}">
      <b>📻 ${c.name}</b><span>${c.count} online · ${c.meta.split("·")[1]||""}</span>
    </button>`).join("");
  const ch=CHANNELS.find(c=>c.id===currentChannel);
  $("#currentChannelName").textContent=ch.name;
  $("#channelMeta").textContent=ch.meta;
  const jb=$("#joinChannelBtn");
  jb.textContent=joined?"✓ In channel (tap to leave)":"Join channel";
  jb.classList.toggle("primary",!joined);
}
function renderMembers(){
  const list=$("#memberList"); if(!list) return;
  list.innerHTML=MEMBERS.map((m,i)=>`
    <div class="member ${speakingIdx===i?'speaking':''}" data-member="${i}">
      <span class="avatar" style="background:${m.color};width:34px;height:34px;font-size:.68rem;">${m.ini}</span>
      <span>${m.name}${m.you&&!micOn?' <span class="mic-off">MUTED</span>':''}</span>
      <input type="range" min="0" max="100" value="${m.vol}" data-vol="${i}" title="Volume for ${m.name}">
    </div>`).join("");
  list.querySelectorAll("input[type=range]").forEach(inp=>{
    F.fillRange(inp);
    inp.addEventListener("input",e=>{ MEMBERS[+e.target.dataset.vol].vol=+e.target.value; F.fillRange(e.target); });
  });
}
function setSpeaking(i){
  speakingIdx=i;
  renderMembers();
  $("#radioWave").classList.toggle("live", i>=0);
}
function simulateRX(delayMs){
  setTimeout(()=>{
    if(!joined||deafened||transmitting) return scheduleRX();
    if(F.currentApp()!=="radio") return scheduleRX();
    const pool=MEMBERS.map((m,i)=>i).filter(i=>i!==0);
    const i=pool[Math.floor(Math.random()*pool.length)];
    setSpeaking(i);
    logLine(MEMBERS[i].name, RX_LINES[Math.floor(Math.random()*RX_LINES.length)], false);
    setTimeout(()=>{ if(speakingIdx===i) setSpeaking(-1); }, 2600+Math.random()*1200);
    scheduleRX();
  }, delayMs||(9000+Math.random()*8000));
}
function scheduleRX(){ simulateRX(9000+Math.random()*8000); }

$("#channelList").addEventListener("click",e=>{
  const b=e.target.closest("[data-channel]"); if(!b) return;
  currentChannel=b.dataset.channel; joined=true;
  setSpeaking(-1); renderChannels();
  logLine("System","Joined "+CHANNELS.find(c=>c.id===currentChannel).name,false);
});
$("#joinChannelBtn").addEventListener("click",()=>{
  joined=!joined; renderChannels();
  if(!joined){ setSpeaking(-1); logLine("System","Left the channel — you will not hear transmissions",false); }
  else logLine("System","Joined "+CHANNELS.find(c=>c.id===currentChannel).name,false);
});
$("#micToggle").addEventListener("click",e=>{
  micOn=!micOn;
  e.currentTarget.textContent=micOn?"🎙 Mic on":"🎙 Mic muted";
  e.currentTarget.classList.toggle("active",micOn);
  renderMembers();
  F.toast(micOn?"Microphone live":"Microphone muted");
});
$("#deafenToggle").addEventListener("click",e=>{
  deafened=!deafened;
  e.currentTarget.classList.toggle("active",deafened);
  if(deafened) setSpeaking(-1);
  F.toast(deafened?"Deafened — incoming audio muted":"Un-deafened");
});
$("#masterVol").addEventListener("input",e=>{
  rstate.masterVol=+e.target.value;
  $("#valMasterVol").textContent=rstate.masterVol+"%";
  F.fillRange(e.target);
});
$("#valMasterVol").textContent=rstate.masterVol+"%";

/* Push-to-talk: hold button or Space */
const ptt=$("#pttBtn");
function startTX(){
  if(transmitting) return;
  if(!joined){ F.toast("Join a channel first"); return; }
  if(!micOn){ F.toast("🎙 Mic is muted — tap Mic on"); return; }
  transmitting=true;
  ptt.classList.add("transmitting"); ptt.textContent="🔴 TRANSMITTING…";
  setSpeaking(0);
}
function endTX(){
  if(!transmitting) return;
  transmitting=false;
  ptt.classList.remove("transmitting"); ptt.textContent="🎙 HOLD TO TALK";
  if(speakingIdx===0) setSpeaking(-1);
  logLine("You", TX_LINES[Math.floor(Math.random()*TX_LINES.length)], true);
  /* a squad member acknowledges */
  setTimeout(()=>{
    if(!joined||deafened) return;
    const pool=MEMBERS.map((m,i)=>i).filter(i=>i!==0);
    const i=pool[Math.floor(Math.random()*pool.length)];
    setSpeaking(i);
    logLine(MEMBERS[i].name, RX_LINES[Math.floor(Math.random()*RX_LINES.length)], false);
    setTimeout(()=>{ if(speakingIdx===i) setSpeaking(-1); },2400);
  },1200);
}
ptt.addEventListener("pointerdown",e=>{ e.preventDefault(); startTX(); });
["pointerup","pointerleave","pointercancel"].forEach(ev=>ptt.addEventListener(ev,endTX));
document.addEventListener("keydown",e=>{
  if(e.code==="Space"&&F.currentApp()==="radio"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){
    e.preventDefault(); if(!e.repeat) startTX();
  }
});
document.addEventListener("keyup",e=>{ if(e.code==="Space") endTX(); });
document.addEventListener("app-opened",e=>{ if(e.detail.app==="radio"&&joined) simulateRX(2500); });

renderChannels(); renderMembers();
logLine("System","Connected to Squad Alpha — hold PTT to talk",false);
logLine("Thandi M.","Morning all, lobby fills in five. Configs locked?",false);
logLine("Pieter v.d. Berg","Locked. Gravel spec on mine.",false);
scheduleRX();

/* ════════════════ VEHICLE AUDIO ════════════════
   Live WebAudio synthesis: two oscillators (engine fundamental + exhaust
   sub) → lowpass, plus looped noise for intake/tyre/wind. RPM drives
   pitch, mix sliders drive gains. C++ port: same node graph via
   SDL_audio / FMOD with the Configurator powertrain choosing timbre. */
const A=state.audio;
let actx=null, engineOn=false, nodes=null, displayRpm=A.rpm||800, revAnim=null, profileMode="stock";

function buildAudio(){
  if(nodes) return nodes;
  const Ctx=window.AudioContext||window.webkitAudioContext;
  actx=new Ctx();
  const master=actx.createGain(); master.gain.value=0; master.connect(actx.destination);
  const filter=actx.createBiquadFilter(); filter.type="lowpass"; filter.frequency.value=900; filter.Q.value=2;
  filter.connect(master);
  const engGain=actx.createGain(); engGain.connect(filter);
  const exhGain=actx.createGain(); exhGain.connect(filter);
  const eng=actx.createOscillator(); eng.type="sawtooth"; eng.connect(engGain); eng.start();
  const sub=actx.createOscillator(); sub.type="square"; sub.connect(engGain); sub.start();
  const exh=actx.createOscillator(); exh.type="sawtooth"; exh.detune.value=-18; exh.connect(exhGain); exh.start();
  /* noise (intake / wind) */
  const len=actx.sampleRate*2, buf=actx.createBuffer(1,len,actx.sampleRate), d=buf.getChannelData(0);
  for(let i=0;i<len;i++) d[i]=Math.random()*2-1;
  const noise=actx.createBufferSource(); noise.buffer=buf; noise.loop=true;
  const bp=actx.createBiquadFilter(); bp.type="bandpass"; bp.frequency.value=1200; bp.Q.value=0.7;
  const noiseGain=actx.createGain(); noise.connect(bp); bp.connect(noiseGain); noiseGain.connect(master); noise.start();
  nodes={master,filter,engGain,exhGain,eng,sub,exh,noiseGain,bp};
  return nodes;
}
function applyAudioParams(){
  $("#rpmVal").textContent=Math.round(displayRpm)+" rpm";
  $("#rpmValBig").textContent=Math.round(displayRpm);
  const frac=Math.max(0,Math.min(1,(displayRpm-800)/6200));
  const arc=$("#rpmArc"); if(arc) arc.style.strokeDashoffset=(424*(1-frac)).toFixed(1);
  const needle=$("#rpmNeedle");
  if(needle) needle.style.transform="rotate("+(-82+frac*164).toFixed(1)+"deg)";
  if(!nodes) return;
  const t=actx.currentTime;
  const ev = profileMode==="electric";
  const f = ev ? displayRpm/60*6 : displayRpm/60*2.1;
  nodes.eng.frequency.setTargetAtTime(f,t,0.03);
  nodes.sub.frequency.setTargetAtTime(f/2,t,0.03);
  nodes.exh.frequency.setTargetAtTime(f*1.005,t,0.03);
  nodes.filter.frequency.setTargetAtTime(ev?2600:380+displayRpm*0.16+A.intake*9,t,0.05);
  nodes.bp.frequency.setTargetAtTime(700+displayRpm*0.28,t,0.08);
  nodes.engGain.gain.setTargetAtTime(A.engine/100*0.30,t,0.05);
  nodes.exhGain.gain.setTargetAtTime(A.exhaust/100*0.34,t,0.05);
  nodes.noiseGain.gain.setTargetAtTime((A.intake*0.6+A.noise)/100*0.14,t,0.08);
}
function setEngine(on,silent){
  const btn=$("#engineBtn"), txt=$("#audioStateText");
  if(on){
    buildAudio(); actx.resume();
    nodes.master.gain.cancelScheduledValues(actx.currentTime);
    nodes.master.gain.setTargetAtTime(state.settings.masterVol/100*0.9, actx.currentTime, 0.15);
    engineOn=true;
    btn.textContent="⏻ Stop Engine Sound";
    txt.textContent="Engine running — "+profileMode+" profile · "+Math.round(displayRpm)+" rpm. Try Rev, or change the mix.";
  }else{
    if(nodes&&actx) nodes.master.gain.setTargetAtTime(0,actx.currentTime,0.08);
    engineOn=false;
    btn.textContent="▶ Start Engine Sound";
    txt.textContent="Engine off — press Start. Sound is synthesized live (WebAudio) from your mix below.";
  }
  if(!silent) F.toast(on?"Engine sound started":"Engine sound stopped");
}
$("#engineBtn").addEventListener("click",()=>setEngine(!engineOn));
$("#revBtn").addEventListener("click",()=>{
  if(revAnim) return;
  const start=displayRpm, peak=5600, t0=performance.now();
  revAnim=setInterval(()=>{
    const k=(performance.now()-t0)/900;
    if(k>=1){ displayRpm=A.rpm; clearInterval(revAnim); revAnim=null; }
    else displayRpm=start+(peak-start)*Math.sin(k*Math.PI*0.5)* (k<0.6? k/0.6 : 1-(k-0.6)/0.4*0.82);
    applyAudioParams();
  },30);
  if(!engineOn) F.toast("Start the engine first — or watch the needle rev anyway");
});
$("#rpmSlider").addEventListener("input",e=>{
  A.rpm=+e.target.value; if(!revAnim) displayRpm=A.rpm;
  $("#rpmVal").textContent=A.rpm+" rpm";
  applyAudioParams();
});
function syncAudioUI(){
  [["sndEngine","engine","valSndEngine"],["sndExhaust","exhaust","valSndExhaust"],["sndIntake","intake","valSndIntake"],
   ["sndNoise","noise","valSndNoise"],["sndChime","chime","valSndChime"]].forEach(([id,key,lab])=>{
    const el=document.getElementById(id); el.value=A[key]; document.getElementById(lab).textContent=A[key]+"%"; F.fillRange(el);
  });
  const rs=$("#rpmSlider"); rs.value=A.rpm; F.fillRange(rs);
  displayRpm=A.rpm;
}
[["sndEngine","engine","valSndEngine"],["sndExhaust","exhaust","valSndExhaust"],["sndIntake","intake","valSndIntake"],
 ["sndNoise","noise","valSndNoise"],["sndChime","chime","valSndChime"]].forEach(([id,key,lab])=>{
  document.getElementById(id).addEventListener("input",e=>{
    A[key]=+e.target.value; document.getElementById(lab).textContent=A[key]+"%"; applyAudioParams();
  });
});
const PROFILES={
  stock:   {engine:55,exhaust:40,intake:30,noise:15,chime:60},
  sport:   {engine:72,exhaust:78,intake:52,noise:22,chime:55},
  v8:      {engine:82,exhaust:96,intake:38,noise:18,chime:50},
  electric:{engine:26,exhaust:4, intake:88,noise:34,chime:75}
};
function applyProfile(name,silent){
  const p=PROFILES[name]; if(!p) return;
  Object.assign(A,p); A.profile=name; profileMode=name;
  syncAudioUI(); applyAudioParams();
  if(nodes){
    nodes.eng.type = name==="electric" ? "sine" : "sawtooth";
    nodes.exh.type = name==="electric" ? "triangle" : "sawtooth";
  }
  const seg=$("#soundProfileSeg");
  if(seg) seg.querySelectorAll("button").forEach(b=>b.classList.toggle("active",b.dataset.val===name));
  if(!silent) F.toast("Sound profile: "+name);
}
F.seg("soundProfileSeg",()=>A.profile,v=>applyProfile(v));
document.addEventListener("sound-profile",e=>applyProfile(e.detail.profile,true));
$("#chimeBtn").addEventListener("click",()=>{
  try{
    buildAudio(); actx.resume();
    [880,1174].forEach((f,i)=>{
      const o=actx.createOscillator(), g=actx.createGain();
      o.type="sine"; o.frequency.value=f;
      const t0=actx.currentTime+i*0.16;
      g.gain.setValueAtTime(A.chime/100*0.18*(engineOn?1:0.6),t0);
      g.gain.exponentialRampToValueAtTime(0.0001,t0+0.32);
      o.connect(g).connect(actx.destination); o.start(t0); o.stop(t0+0.35);
    });
    F.toast("♪ Alert chime at "+A.chime+"%");
  }catch(e){ F.toast("Audio unavailable in this browser"); }
});
$("#audioSaveBtn").addEventListener("click",()=>{
  F.save(); F.toast("✓ Vehicle sound setup saved ("+A.profile+")");
});
/* duck/stop engine sound when navigating away from Audio */
document.addEventListener("app-opened",e=>{ if(e.detail.app!=="audio"&&engineOn) setEngine(false,true); });
profileMode=A.profile||"stock";
syncAudioUI(); applyAudioParams();
})();
