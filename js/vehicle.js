/* ═════════ Configurator + Paint Studio ═════════
   Configurator writes the single VehicleState every other screen reads
   (tyre widget, home shortcuts, stats). Paint is a clipped canvas layer:
   strokes live on an offscreen canvas and are composited onto the body
   silhouette — the same layering the C++ renderer will use (base coat
   texture × decal layer × clear-coat sheen per finish). */
(function(){
"use strict";
const {state,$,$$}=F;
const v=state.vehicle;

/* ════════════════ CONFIGURATOR ════════════════ */
const R=(id)=>document.getElementById(id);
const sliders=["cfgStiffness","cfgDamping","cfgRide","cfgAntiRoll","cfgPower","cfgTorque","cfgShift","cfgPressure","cfgBrakeBias","cfgDownforce"];
function readSliders(){
  v.stiffness=+R("cfgStiffness").value; v.damping=+R("cfgDamping").value; v.ride=+R("cfgRide").value;
  v.antiRoll=+R("cfgAntiRoll").value; v.power=+R("cfgPower").value; v.torque=+R("cfgTorque").value;
  v.shift=+R("cfgShift").value; v.pressure=+R("cfgPressure").value; v.brakeBias=+R("cfgBrakeBias").value;
  v.downforce=+R("cfgDownforce").value;
}
function computeStats(){
  const compoundGrip={road:4,sport:20,slick:38,at:12}[v.compound]||5;
  const driveGrip={AWD:14,RWD:6,FWD:8}[v.drivetrain]||8;
  const pressBonus=(v.pressure>=230&&v.pressure<=275)?10:0;
  const grip=Math.max(8,Math.min(99,Math.round(46+compoundGrip+driveGrip+pressBonus+v.downforce*0.18+(v.stiffness-45)*0.08)));
  const comfort=Math.max(5,Math.min(99,Math.round(102-v.stiffness*0.52-v.damping*0.14-Math.max(0,180-v.ride)*0.16-v.antiRoll*0.14)));
  const ratioBonus={"Comfort eco":-14,"Balanced":0,"Short track":6,"Long top-end":18}[v.ratios]||0;
  const topSpeed=Math.round(172+v.power*0.17+ratioBonus-v.downforce*0.12+(v.wing==="gt"?-6:0));
  const evBonus=(v.engine==="dual"||v.engine==="evsingle")?0.7:0;
  const driveBonus={AWD:0.5,RWD:0.15,FWD:0}[v.drivetrain]||0;
  const accel=Math.max(2.4, 10.6 - v.power/115 - evBonus - driveBonus - (v.gear==="dct"?0.3:0));
  return {grip,comfort,topSpeed,accel:Math.round(accel*10)/10};
}
function costRand(){
  let c=90000 + v.power*380 + ({dual:65000,v6:88000,v8:125000,evsingle:42000}[v.engine]||50000);
  c+= v.drivetrain==="AWD"?38000:0;
  c+= {road:0,sport:12000,slick:26000,at:18000}[v.compound]||0;
  c+= v.wing==="gt"?48000:v.wing==="ducktail"?14000:0;
  c+= {"Stock":0,"Carbon Pack":55000,"Widebody":92000,"Off-Road Armour":68000}[v.bodyKit]||0;
  c+= v.gear==="dct"?32000:v.gear==="manual"?-8000:0;
  return c;
}
F.updateCfgVisual=function(){
  const st=computeStats();
  $("#valStiffness").textContent=v.stiffness+"%";
  $("#valDamping").textContent=v.damping+"%";
  $("#valRide").textContent=v.ride+" mm";
  $("#valAntiRoll").textContent=v.antiRoll+"%";
  $("#valPower").textContent=v.power+" kW";
  $("#valTorque").textContent=v.torque+"% rear";
  $("#valShift").textContent=v.shift+"%";
  $("#valPressure").textContent=v.pressure+" kPa";
  $("#valBrake").textContent=v.brakeBias+"% rear";
  $("#valDownforce").textContent=v.downforce+"%";
  $("#statPower").textContent=v.power+" kW";
  $("#statGrip").textContent=st.grip+"%";
  $("#statComfort").textContent=st.comfort+"%";
  $("#statTop").textContent=st.topSpeed+" km/h";
  $("#statAccel").textContent=st.accel.toFixed(1)+" s";
  $("#barPower").style.width=(v.power/650*100)+"%";
  $("#barGrip").style.width=st.grip+"%";
  $("#barComfort").style.width=st.comfort+"%";
  $("#barTop").style.width=Math.min(100,st.topSpeed/320*100)+"%";
  $("#barAccel").style.width=Math.max(4,(10.5-st.accel)/8*100)+"%";
  const cost=costRand();
  $("#cfgCostBar").style.width=Math.min(100,cost/650000*100)+"%";
  $("#cfgCostText").textContent="R "+cost.toLocaleString("en-ZA");
  /* SVG car */
  const body=$("#cfgBodyPath"); if(body) body.setAttribute("fill",state.paint.baseColor);
  const grp=$("#cfgCarBody");
  if(grp) grp.setAttribute("transform","translate(0,"+((160-v.ride)*0.09).toFixed(1)+")");
  const rideTxt=$("#cfgRideText"); if(rideTxt) rideTxt.textContent=v.ride+"mm";
  const mf=$("#cfgMotorF"), mr=$("#cfgMotorR"), shaft=$("#cfgShaft");
  const frontOn = v.drivetrain==="AWD"||v.drivetrain==="FWD";
  const rearOn  = v.drivetrain==="AWD"||v.drivetrain==="RWD";
  if(mf) mf.classList.toggle("on",frontOn);
  if(mr) mr.classList.toggle("on",rearOn);
  if(shaft) shaft.style.opacity=v.drivetrain==="AWD"?"0.85":"0.12";
  $$(".cfg-wheel").forEach(w=>{ w.setAttribute("class","cfg-wheel "+v.compound); });
  const hint=$("#gearHint");
  if(hint) hint.textContent = v.gear==="manual" ? "Manual: gated shifter + clutch pedal profile. Shift speed controls rev-match aggressiveness."
    : v.gear==="dct" ? "DCT: dual-clutch, near-instant shifts. Launch control available."
    : "Automatic: the HMI shifts for you. Choose Manual for the gated shifter + clutch pedal profile.";
};
let syncDrive, syncGear, syncWing;
function syncCfgUI(){
  R("cfgStiffness").value=v.stiffness; R("cfgDamping").value=v.damping; R("cfgRide").value=v.ride;
  R("cfgAntiRoll").value=v.antiRoll; R("cfgPower").value=v.power; R("cfgTorque").value=v.torque;
  R("cfgShift").value=v.shift; R("cfgPressure").value=v.pressure; R("cfgBrakeBias").value=v.brakeBias;
  R("cfgDownforce").value=v.downforce;
  R("cfgEngine").value=v.engine; R("cfgRatios").value=v.ratios; R("cfgCompound").value=v.compound;
  R("cfgWheelSize").value=v.wheelSize; R("cfgBodyKit").value=v.bodyKit;
  if(syncDrive) syncDrive(); if(syncGear) syncGear(); if(syncWing) syncWing();
  F.fillAllRanges(); F.updateCfgVisual();
}
syncDrive=F.seg("cfgDrivetrainSeg",()=>v.drivetrain,x=>{ v.drivetrain=x; F.updateCfgVisual(); });
syncGear =F.seg("cfgGearSeg",()=>v.gear,x=>{ v.gear=x; F.updateCfgVisual(); });
syncWing =F.seg("cfgWingSeg",()=>v.wing,x=>{ v.wing=x; F.updateCfgVisual(); });
sliders.forEach(id=>R(id).addEventListener("input",()=>{ readSliders(); F.updateCfgVisual(); }));
[["cfgEngine","engine"],["cfgRatios","ratios"],["cfgCompound","compound"],["cfgWheelSize","wheelSize"],["cfgBodyKit","bodyKit"]]
.forEach(([id,key])=>R(id).addEventListener("change",e=>{ v[key]=e.target.value; F.updateCfgVisual(); }));
$("#cfgTabs").addEventListener("click",e=>{
  const b=e.target.closest("button[data-cfg-tab]"); if(!b) return;
  $$("#cfgTabs button").forEach(x=>x.classList.toggle("active",x===b));
  $$(".cfg-panel").forEach(p=>p.classList.toggle("active",p.dataset.cfgPanel===b.dataset.cfgTab));
});
const PRESETS={
  city:    {stiffness:28,damping:35,ride:175,antiRoll:25,drivetrain:"AWD",engine:"dual",power:300,torque:50,gear:"auto",shift:45,ratios:"Comfort eco",compound:"road",pressure:240,wheelSize:"18 inch",brakeBias:35,downforce:12,wing:"off",bodyKit:"Stock"},
  track:   {stiffness:82,damping:78,ride:108,antiRoll:70,drivetrain:"AWD",engine:"dual",power:560,torque:58,gear:"dct",shift:92,ratios:"Short track",compound:"slick",pressure:255,wheelSize:"21 inch",brakeBias:40,downforce:78,wing:"gt",bodyKit:"Carbon Pack"},
  offroad: {stiffness:35,damping:62,ride:205,antiRoll:30,drivetrain:"AWD",engine:"v6",power:340,torque:45,gear:"auto",shift:55,ratios:"Comfort eco",compound:"at",pressure:205,wheelSize:"18 inch",brakeBias:36,downforce:5,wing:"off",bodyKit:"Off-Road Armour"},
  drift:   {stiffness:68,damping:55,ride:122,antiRoll:45,drivetrain:"RWD",engine:"v8",power:610,torque:88,gear:"manual",shift:70,ratios:"Short track",compound:"sport",pressure:265,wheelSize:"20 inch",brakeBias:52,downforce:35,wing:"ducktail",bodyKit:"Widebody"}
};
function applyPreset(name){
  const p=PRESETS[name]; if(!p) return;
  Object.assign(v,p); syncCfgUI();
  F.toast("Preset loaded: "+name+" — review, then Save to Vehicle");
}
$("#cfgPresets").addEventListener("click",e=>{
  const b=e.target.closest("button[data-preset]"); if(b) applyPreset(b.dataset.preset);
});
document.addEventListener("cfg-preset",e=>applyPreset(e.detail.preset));
$("#cfgSaveBtn").addEventListener("click",()=>{
  readSliders(); F.save(); F.updateWidgets();
  const st=computeStats();
  F.toast("✓ Saved to vehicle · "+v.power+" kW · 0–100 in "+st.accel.toFixed(1)+"s · "+v.drivetrain+"/"+(v.gear==="auto"?"Auto":v.gear==="manual"?"Manual":"DCT"));
});
$("#cfgResetBtn").addEventListener("click",()=>{
  Object.assign(v, structuredClone(F.defaults.vehicle)); syncCfgUI(); F.toast("Build reset to stock");
});
syncCfgUI();

/* ════════════════ PAINT STUDIO ════════════════ */
const pc=$("#paintCanvas"), pctx=pc.getContext("2d");
const layer=document.createElement("canvas"); layer.width=pc.width; layer.height=pc.height;
const lctx=layer.getContext("2d");
let paintColor=state.paint.custom||"#ff6a00";
let tool="brush", finish=state.paint.finish||"gloss";
const undoStack=[], redoStack=[];

function carPath(c){
  c.beginPath();
  c.moveTo(65,320);
  c.lineTo(80,255);
  c.quadraticCurveTo(95,215,170,205);
  c.quadraticCurveTo(280,192,360,160);
  c.quadraticCurveTo(410,120,500,118);
  c.lineTo(600,120);
  c.quadraticCurveTo(690,125,755,185);
  c.quadraticCurveTo(845,205,860,255);
  c.lineTo(855,325);
  c.lineTo(783,335);
  c.arc(705,335,78,0,Math.PI,true);
  c.lineTo(283,335);
  c.arc(205,335,78,0,Math.PI,true);
  c.lineTo(70,330);
  c.closePath();
}
function shade(hex,amt){
  const n=parseInt(hex.slice(1),16);
  let r=(n>>16)+amt, g=((n>>8)&255)+amt, b=(n&255)+amt;
  r=Math.max(0,Math.min(255,r)); g=Math.max(0,Math.min(255,g)); b=Math.max(0,Math.min(255,b));
  return "rgb("+r+","+g+","+b+")";
}
function drawWheel(c,x,y){
  c.beginPath(); c.arc(x,y,58,0,7); c.fillStyle="#101216"; c.fill();
  c.lineWidth=5; c.strokeStyle="#3a4048"; c.stroke();
  c.beginPath(); c.arc(x,y,30,0,7); c.fillStyle="#9aa3ab"; c.fill();
  c.strokeStyle="#2b3138"; c.lineWidth=6;
  for(let i=0;i<5;i++){ const a=i*Math.PI*2/5; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(a)*28,y+Math.sin(a)*28); c.stroke(); }
  c.beginPath(); c.arc(x,y,9,0,7); c.fillStyle="#565f68"; c.fill();
}
function renderPaint(){
  const c=pctx, W=pc.width, H=pc.height;
  c.clearRect(0,0,W,H);
  const bg=c.createLinearGradient(0,0,0,H);
  bg.addColorStop(0,"#14181d"); bg.addColorStop(0.72,"#0b0e11"); bg.addColorStop(0.72,"#171b1f"); bg.addColorStop(1,"#0a0c0e");
  c.fillStyle=bg; c.fillRect(0,0,W,H);
  c.strokeStyle="rgba(255,255,255,.05)"; c.lineWidth=1;
  for(let x=0;x<W;x+=46){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,H); c.stroke(); }
  /* ground shadow */
  c.beginPath(); c.ellipse(460,418,400,26,0,0,7); c.fillStyle="rgba(0,0,0,.55)"; c.fill();
  /* body: base coat */
  c.save(); carPath(c); c.clip();
  const base=c.createLinearGradient(0,110,0,350);
  base.addColorStop(0,shade(state.paint.baseColor,55));
  base.addColorStop(0.45,state.paint.baseColor);
  base.addColorStop(1,shade(state.paint.baseColor,-45));
  c.fillStyle=base; c.fillRect(0,0,W,H);
  /* paint layer */
  c.drawImage(layer,0,0);
  /* finish sheen */
  if(finish==="gloss"){
    const g=c.createLinearGradient(0,100,300,360);
    g.addColorStop(0,"rgba(255,255,255,.28)"); g.addColorStop(0.5,"rgba(255,255,255,.03)"); g.addColorStop(1,"rgba(255,255,255,0)");
    c.fillStyle=g; c.fillRect(0,0,W,H);
  }else if(finish==="metallic"){
    const g=c.createLinearGradient(0,100,0,350);
    g.addColorStop(0,"rgba(220,230,240,.30)"); g.addColorStop(0.6,"rgba(180,195,210,.08)"); g.addColorStop(1,"rgba(120,135,150,.18)");
    c.fillStyle=g; c.fillRect(0,0,W,H);
  }else if(finish==="pearl"){
    const g=c.createLinearGradient(0,100,W,350);
    g.addColorStop(0,"rgba(255,170,220,.20)"); g.addColorStop(0.5,"rgba(120,220,255,.16)"); g.addColorStop(1,"rgba(255,220,150,.18)");
    c.fillStyle=g; c.fillRect(0,0,W,H);
    const g2=c.createLinearGradient(0,100,300,360);
    g2.addColorStop(0,"rgba(255,255,255,.20)"); g2.addColorStop(1,"rgba(255,255,255,0)");
    c.fillStyle=g2; c.fillRect(0,0,W,H);
  }else{ /* matte */
    c.fillStyle="rgba(255,255,255,.045)"; c.fillRect(0,0,W,H);
  }
  c.restore();
  /* outline + glass + details */
  carPath(c); c.strokeStyle="rgba(255,255,255,.35)"; c.lineWidth=2; c.stroke();
  c.beginPath();
  c.moveTo(372,168); c.quadraticCurveTo(415,132,498,130); c.lineTo(598,132);
  c.quadraticCurveTo(672,136,728,188); c.lineTo(650,196); c.lineTo(405,196); c.closePath();
  const glass=c.createLinearGradient(0,120,0,200);
  glass.addColorStop(0,"#7fb6c9"); glass.addColorStop(0.5,"#27404d"); glass.addColorStop(1,"#10181d");
  c.fillStyle=glass; c.fill();
  c.strokeStyle="rgba(0,0,0,.35)"; c.lineWidth=2; c.stroke();
  c.beginPath(); c.moveTo(540,130); c.lineTo(535,196); c.strokeStyle="rgba(10,12,14,.6)"; c.stroke();
  /* door lines + handles */
  c.strokeStyle="rgba(0,0,0,.28)"; c.lineWidth=2;
  c.beginPath(); c.moveTo(420,205); c.lineTo(415,330); c.stroke();
  c.beginPath(); c.moveTo(610,205); c.lineTo(615,330); c.stroke();
  c.fillStyle="rgba(0,0,0,.4)"; c.fillRect(452,218,34,6); c.fillRect(640,218,34,6);
  /* lights */
  c.beginPath(); c.moveTo(88,248); c.quadraticCurveTo(120,240,158,244); c.lineTo(150,262); c.quadraticCurveTo(112,264,90,260); c.closePath();
  c.fillStyle="#bfe9ff"; c.fill();
  c.beginPath(); c.moveTo(838,238); c.quadraticCurveTo(858,246,856,268); c.lineTo(822,266); c.quadraticCurveTo(824,250,838,238); c.closePath();
  c.fillStyle="#ff3b4e"; c.fill();
  /* wheels on top */
  drawWheel(c,205,352); drawWheel(c,705,352);
  $("#paintFinishName").textContent=finish.charAt(0).toUpperCase()+finish.slice(1);
  $("#paintBaseName").textContent=state.paint.baseName;
}
F.renderPaint=renderPaint;

/* swatches */
const SWATCHES=[
  ["Midnight Graphite","#3a4048"],["Solar Orange","#ff6a00"],["Cyber Cyan","#0aa5d8"],["Crimson","#c81e2b"],
  ["Pearl White","#e8e6df"],["British Green","#14532d"],["Royal Purple","#6d28d9"],["Taxi Yellow","#f2c418"],
  ["Sky Blue","#5aa7e8"],["Rose Gold","#c97b63"],["Stealth Black","#14161a"],["Champagne","#bfa06a"]
];
const swWrap=$("#paintColors");
SWATCHES.forEach(([name,hex])=>{
  const b=document.createElement("button");
  b.className="swatch"; b.style.background=hex; b.title=name; b.dataset.hex=hex; b.dataset.name=name;
  b.addEventListener("click",()=>{
    paintColor=hex; $("#paintCustomColor").value=hex;
    $$(".swatch").forEach(x=>x.classList.toggle("active",x===b));
  });
  swWrap.appendChild(b);
});
const defSw=swWrap.querySelector('[data-hex="'+paintColor+'"]');
if(defSw) defSw.classList.add("active");
$("#paintCustomColor").addEventListener("input",e=>{
  paintColor=e.target.value;
  $$(".swatch").forEach(x=>x.classList.remove("active"));
});
F.seg("paintFinishSeg",()=>finish,x=>{ finish=x; renderPaint(); });
F.seg("paintToolSeg",()=>tool,x=>{ tool=x; });
$("#brushSize").addEventListener("input",e=>{ $("#valBrush").textContent=e.target.value; });

function snapshot(){ undoStack.push(layer.toDataURL()); if(undoStack.length>25) undoStack.shift(); redoStack.length=0; }
function restore(url,cb){
  const img=new Image();
  img.onload=()=>{ lctx.clearRect(0,0,layer.width,layer.height); lctx.drawImage(img,0,0); renderPaint(); if(cb)cb(); };
  img.src=url;
}
$("#undoBtn").addEventListener("click",()=>{
  if(!undoStack.length){ F.toast("Nothing to undo"); return; }
  redoStack.push(layer.toDataURL()); restore(undoStack.pop());
});
$("#redoBtn").addEventListener("click",()=>{
  if(!redoStack.length){ F.toast("Nothing to redo"); return; }
  undoStack.push(layer.toDataURL()); restore(redoStack.pop());
});
$("#clearPaintBtn").addEventListener("click",()=>{ snapshot(); lctx.clearRect(0,0,layer.width,layer.height); renderPaint(); F.toast("Paint layer cleared — base coat remains"); });

/* pointer painting */
let painting=false,last=null;
function pos(e){
  const r=pc.getBoundingClientRect();
  return {x:(e.clientX-r.left)*pc.width/r.width, y:(e.clientY-r.top)*pc.height/r.height};
}
function strokeTo(p){
  const size=+$("#brushSize").value;
  lctx.save();
  if(tool==="eraser"){
    lctx.globalCompositeOperation="destination-out";
    lctx.strokeStyle="rgba(0,0,0,1)"; lctx.lineWidth=size; lctx.lineCap="round"; lctx.lineJoin="round";
    lctx.beginPath(); lctx.moveTo(last.x,last.y); lctx.lineTo(p.x,p.y); lctx.stroke();
  }else if(tool==="spray"){
    lctx.fillStyle=paintColor;
    for(let i=0;i<36;i++){
      const a=Math.random()*Math.PI*2, d=Math.random()*size;
      lctx.beginPath(); lctx.arc(p.x+Math.cos(a)*d, p.y+Math.sin(a)*d, 1.6,0,7); lctx.fill();
    }
  }else{
    lctx.strokeStyle=paintColor; lctx.lineWidth=size; lctx.lineCap="round"; lctx.lineJoin="round";
    lctx.beginPath(); lctx.moveTo(last.x,last.y); lctx.lineTo(p.x,p.y); lctx.stroke();
  }
  lctx.restore();
  last=p;
}
pc.addEventListener("pointerdown",e=>{ snapshot(); painting=true; last=pos(e); pc.setPointerCapture(e.pointerId); strokeTo(last); renderPaint(); });
pc.addEventListener("pointermove",e=>{ if(painting){ strokeTo(pos(e)); renderPaint(); } });
["pointerup","pointercancel"].forEach(ev=>pc.addEventListener(ev,()=>{ painting=false; }));

/* liveries (drawn onto the paint layer, clipped by the body at render) */
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-livery]"); if(!b) return;
  snapshot();
  const kind=b.dataset.livery, c=lctx;
  c.save();
  if(kind==="stripes"){
    c.strokeStyle="#f5f7fa"; c.lineWidth=30; c.lineCap="round";
    [238,282].forEach(y=>{ c.beginPath(); c.moveTo(55,y); c.lineTo(870,y-6); c.stroke(); });
    c.strokeStyle=paintColor; c.lineWidth=8;
    [238,282].forEach(y=>{ c.beginPath(); c.moveTo(55,y); c.lineTo(870,y-6); c.stroke(); });
  }else if(kind==="swoosh"){
    const g=c.createLinearGradient(60,0,870,0);
    g.addColorStop(0,paintColor); g.addColorStop(1,"#ffd9a8");
    c.strokeStyle=g; c.lineWidth=52; c.lineCap="round";
    c.beginPath(); c.moveTo(60,320); c.bezierCurveTo(320,190,560,330,865,225); c.stroke();
  }else if(kind==="twotone"){
    c.fillStyle=paintColor; c.globalAlpha=0.96; c.fillRect(40,282,850,90); c.globalAlpha=1;
    c.fillStyle="rgba(255,255,255,.85)"; c.fillRect(40,278,850,5);
  }else if(kind==="flame"){
    const cols=["#ff3b00","#ff7b00","#ffb300"];
    cols.forEach((col,i)=>{
      c.fillStyle=col; c.beginPath();
      c.moveTo(60,335);
      for(let x=60;x<560;x+=46){
        const peak=300-i*16-Math.random()*36;
        c.quadraticCurveTo(x+18,peak,x+38,332);
      }
      c.lineTo(60,335); c.closePath(); c.fill();
    });
  }
  c.restore();
  renderPaint();
  F.toast("Livery applied: "+b.textContent.trim());
});

$("#applyBaseBtn").addEventListener("click",()=>{
  state.paint.baseColor=paintColor;
  const hit=SWATCHES.find(([,hex])=>hex.toLowerCase()===paintColor.toLowerCase());
  state.paint.baseName=hit?hit[0]:"Custom "+paintColor.toUpperCase();
  renderPaint(); if(F.updateCfgVisual) F.updateCfgVisual(); F.updateWidgets();
  F.toast("Base coat set to "+state.paint.baseName);
});
$("#savePaintBtn").addEventListener("click",()=>{
  state.paint.finish=finish; state.paint.custom=paintColor;
  try{ state.paint.layer=layer.toDataURL("image/png"); }catch(e){}
  F.save(); renderPaint(); F.updateWidgets();
  F.toast("✓ Paint saved · "+state.paint.baseName+" · "+finish);
});

/* restore saved paint layer */
if(state.paint.layer){
  const img=new Image();
  img.onload=()=>{ lctx.drawImage(img,0,0); renderPaint(); };
  img.src=state.paint.layer;
}
$("#paintCustomColor").value=paintColor;
renderPaint();
})();
