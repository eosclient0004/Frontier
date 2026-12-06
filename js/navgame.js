/* ═════════ Navigation + Game Centre ═════════ */
(function(){
"use strict";
const {state,$,$$}=F;

/* ════════════════ NAVIGATION ════════════════ */
const DESTS={
  joburg:{name:"Johannesburg CBD", km:38, pts:[[90,430],[230,400],[360,330],[470,300],[590,210],[700,150],[790,95]],
    steps:[["Head north on Rynfield Rd","2.0 km",0],["Turn left onto North Rand Rd","4.5 km",.12],["Merge onto N12 highway toward Joburg","18 km",.3],["Take exit 7 — M1 South","9 km",.62],["Turn right into Marshall St","3.0 km",.85],["Arrive: Johannesburg CBD","—",1]]},
  home:{name:"Home · Benoni", km:12, pts:[[90,430],[210,390],[330,360],[450,300],[560,240],[680,170],[790,110]],
    steps:[["Leave the office park","0.5 km",0],["Turn left onto Fredenharry St","3 km",.15],["Join Rondebult Rd north","5 km",.45],["Take the Benoni exit","3 km",.8],["Arrive: Home","—",1]]},
  work:{name:"Work · Midrand", km:24, pts:[[90,430],[220,380],[350,320],[480,250],[610,190],[720,140],[800,90]],
    steps:[["Head west from home","1 km",0],["Merge onto N3 north","8 km",.2],["Continue onto N1 toward Midrand","11 km",.55],["Exit 114 — Allandale Rd","3 km",.88],["Arrive: Office, Midrand","—",1]]},
  airport:{name:"OR Tambo Intl ✈", km:18, pts:[[90,430],[230,410],[370,350],[500,310],[620,240],[730,170],[800,100]],
    steps:[["Head north on Rynfield Rd","2 km",0],["Join R21 toward the airport","10 km",.25],["Follow signs: Terminal A departures","5 km",.7],["Arrive: OR Tambo departures","—",1]]},
  mall:{name:"Lakeside Mall", km:6, pts:[[90,430],[220,400],[340,370],[460,330],[580,290],[700,240],[790,190]],
    steps:[["Head east on Lake Ave","1.5 km",0],["Turn left at the robots","2 km",.3],["Continue straight past the park","2 km",.65],["Arrive: Lakeside Mall parking","—",1]]}
};
let nav={key:"joburg", progress:0, playing:false, zoom:1, traffic:true, alt:false, lastStep:-1, speed:0};
function routePts(){
  const d=DESTS[nav.key], pts=d.pts.map(p=>p.slice());
  if(nav.alt){ pts[2][1]-=42; pts[3][1]-=30; pts[4][1]+=18; }
  return pts;
}
function cumLens(pts){
  const cum=[0];
  for(let i=1;i<pts.length;i++){ const dx=pts[i][0]-pts[i-1][0], dy=pts[i][1]-pts[i-1][1]; cum.push(cum[i-1]+Math.hypot(dx,dy)); }
  return cum;
}
function pointAt(pts,cum,frac){
  const total=cum[cum.length-1], target=frac*total;
  let i=1; while(i<cum.length-1&&cum[i]<target) i++;
  const segLen=cum[i]-cum[i-1]||1, t=(target-cum[i-1])/segLen;
  const x=pts[i-1][0]+(pts[i][0]-pts[i-1][0])*t, y=pts[i-1][1]+(pts[i][1]-pts[i-1][1])*t;
  const ang=Math.atan2(pts[i][1]-pts[i-1][1], pts[i][0]-pts[i-1][0]);
  return {x,y,ang};
}
function renderSteps(){
  const d=DESTS[nav.key];
  const cur=d.steps.findIndex(s=>nav.progress < s[2]+0.001);
  const curIdx=cur<0?d.steps.length-1:cur;
  $("#navSteps").innerHTML=d.steps.map((s,i)=>`
    <li class="${i===curIdx?'current':i<curIdx?'done':''}">
      <span class="turn-ico">${i===curIdx?'➤':i<curIdx?'✓':'↱'}</span>
      <span>${s[0]}<small>${s[1]}</small></span>
    </li>`).join("");
  nav.lastStep=curIdx;
}
function updateNavHUD(){
  const d=DESTS[nav.key];
  const remainKm=d.km*(1-nav.progress);
  const speedKmh=nav.playing?46:0;
  $("#navDestName").textContent=d.name;
  $("#navDistRemain").textContent=remainKm.toFixed(1)+" km remaining";
  $("#navStatDist").textContent=d.km+" km";
  $("#navSpeedNow").textContent=F.convSpeed(speedKmh);
  const hrs=remainKm/Math.max(1,speedKmh||46);
  const eta=new Date(Date.now()+hrs*3600e3);
  $("#navEtaTime").textContent=String(eta.getHours()).padStart(2,"0")+":"+String(eta.getMinutes()).padStart(2,"0");
  const totalMin=Math.round(d.km/46*60*(nav.alt&&nav.traffic?0.85:1));
  $("#navTotalTime").textContent=Math.floor(totalMin/60)+"h "+(totalMin%60)+"min";
  $("#navStatTraffic").textContent=!nav.traffic?"Off":nav.alt?"Light ✓":"Moderate";
  $("#navStatTraffic").className=nav.alt||!nav.traffic?"":"warn";
  /* home widget */
  const wEta=$("#widgetNavEta"), wDest=$("#widgetNavDest");
  if(wDest) wDest.textContent="Benoni → "+d.name.split("·")[0].trim();
  if(wEta){ const rm=Math.round(remainKm/46*60); wEta.textContent=Math.floor(rm/60)+"h "+(rm%60)+"min"; }
}
function setDestination(key){
  if(!DESTS[key]) return;
  nav.key=key; nav.progress=0; nav.lastStep=-1; nav.alt=false;
  renderSteps(); updateNavHUD();
}
const navCanvas=$("#navCanvas"), nctx=navCanvas.getContext("2d");
function drawNav(){
  const c=nctx, W=navCanvas.width, H=navCanvas.height;
  const pts=routePts(), cum=cumLens(pts);
  const car=pointAt(pts,cum,nav.progress);
  c.setTransform(1,0,0,1,0,0);
  c.fillStyle="#0b0f12"; c.fillRect(0,0,W,H);
  const z=nav.zoom;
  const ox=W/2-car.x*z, oy=H/2-car.y*z;
  c.setTransform(z,0,0,z,ox,oy);
  /* city blocks + streets */
  c.strokeStyle="rgba(255,255,255,.07)"; c.lineWidth=10/z;
  for(let x=0;x<=880;x+=88){ c.beginPath(); c.moveTo(x,-80); c.lineTo(x,600); c.stroke(); }
  for(let y=0;y<=560;y+=88){ c.beginPath(); c.moveTo(-80,y); c.lineTo(960,y); c.stroke(); }
  c.strokeStyle="rgba(255,255,255,.13)"; c.lineWidth=16/z;
  [[0,300,880,300],[440,0,440,560],[0,470,880,470]].forEach(([x1,y1,x2,y2])=>{ c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); });
  /* park + river */
  c.fillStyle="rgba(55,160,90,.20)";
  c.beginPath(); c.ellipse(650,420,120,62,0.4,0,7); c.fill();
  c.beginPath(); c.ellipse(180,140,95,50,-0.3,0,7); c.fill();
  c.strokeStyle="rgba(70,150,230,.45)"; c.lineWidth=20; c.lineCap="round";
  c.beginPath(); c.moveTo(-20,520); c.bezierCurveTo(260,430,520,560,900,380); c.stroke();
  c.lineWidth=1;
  /* area labels */
  c.fillStyle="rgba(240,244,248,.5)"; c.font="600 15px Arial";
  c.fillText("BENONI",60,415); c.fillText("BOKSBURG",300,500); c.fillText("GERMISTON",560,330);
  c.fillText("KEMPTON PARK",600,120); c.fillText("JOHANNESBURG",660,80);
  /* route */
  const trace=()=>{ c.beginPath(); pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); };
  c.lineJoin="round"; c.lineCap="round";
  trace(); c.strokeStyle="rgba(0,0,0,.55)"; c.lineWidth=17; c.stroke();
  trace(); c.strokeStyle=getComputedStyle(document.body).getPropertyValue("--accent")||"#ff6a00"; c.lineWidth=8; c.stroke();
  if(nav.traffic&&!nav.alt){
    c.strokeStyle="rgba(255,60,60,.85)"; c.lineWidth=8;
    c.beginPath(); c.moveTo(pts[2][0],pts[2][1]); c.lineTo(pts[3][0],pts[3][1]); c.stroke();
    c.strokeStyle="rgba(255,170,40,.85)";
    c.beginPath(); c.moveTo(pts[3][0],pts[3][1]); c.lineTo(pts[4][0],pts[4][1]); c.stroke();
  }
  /* completed portion */
  c.strokeStyle="rgba(46,230,255,.9)"; c.lineWidth=4;
  c.beginPath();
  for(let f=0;f<=nav.progress;f+=0.02){ const p=pointAt(pts,cum,f); f===0?c.moveTo(p.x,p.y):c.lineTo(p.x,p.y); }
  const pend=pointAt(pts,cum,nav.progress); c.lineTo(pend.x,pend.y); c.stroke();
  /* start + dest pins */
  c.fillStyle="#37e08b"; c.beginPath(); c.arc(pts[0][0],pts[0][1],11,0,7); c.fill();
  c.fillStyle="#06281a"; c.font="bold 12px Arial"; c.textAlign="center"; c.fillText("S",pts[0][0],pts[0][1]+4);
  const dp=pts[pts.length-1];
  c.fillStyle="#ff3b4e"; c.beginPath(); c.arc(dp[0],dp[1],13,0,7); c.fill();
  c.fillStyle="#fff"; c.fillText("◎",dp[0],dp[1]+4); c.textAlign="left";
  /* car marker (top-view, rotated) */
  c.save(); c.translate(car.x,car.y); c.rotate(car.ang+Math.PI/2);
  c.fillStyle="rgba(0,0,0,.4)"; c.beginPath(); c.ellipse(2,4,15,26,0,0,7); c.fill();
  c.fillStyle="#ff6a00";
  c.beginPath(); c.roundRect(-13,-24,26,48,9); c.fill();
  c.fillStyle="#17202a"; c.beginPath(); c.roundRect(-9,-8,18,22,5); c.fill();
  c.fillStyle="#bfe9ff"; c.fillRect(-10,-20,6,5); c.fillRect(4,-20,6,5);
  c.restore();
  c.setTransform(1,0,0,1,0,0);
  if(nav.progress>=1&&nav.playing){
    nav.playing=false; $("#navPlayBtn").textContent="▶ Simulate Drive";
    F.toast("🏁 Arrived: "+DESTS[nav.key].name);
  }
}
let lastNavT=performance.now();
setInterval(()=>{
  const now=performance.now(), dt=(now-lastNavT)/1000; lastNavT=now;
  if(F.currentApp()!=="navigation") return;
  if(nav.playing){
    const d=DESTS[nav.key];
    nav.progress=Math.min(1, nav.progress + (46*dt/3600)/d.km);
    const before=nav.lastStep; renderSteps();
    if(nav.lastStep!==before){ /* step changed */ }
    updateNavHUD();
  }
  drawNav();
},33);
$("#navPlayBtn").addEventListener("click",e=>{
  if(nav.progress>=1) nav.progress=0;
  nav.playing=!nav.playing;
  e.target.textContent=nav.playing?"⏸ Pause":"▶ Simulate Drive";
  updateNavHUD();
});
$("#navZoomIn").addEventListener("click",()=>{ nav.zoom=Math.min(2.6,nav.zoom+0.3); });
$("#navZoomOut").addEventListener("click",()=>{ nav.zoom=Math.max(0.7,nav.zoom-0.3); });
$("#navTrafficToggle").addEventListener("click",e=>{
  nav.traffic=!nav.traffic; e.currentTarget.classList.toggle("active",nav.traffic); updateNavHUD();
});
$("#navRerouteBtn").addEventListener("click",()=>{
  if(!nav.traffic){ F.toast("Traffic overlay is off — turn Traffic on to reroute"); return; }
  nav.alt=!nav.alt;
  F.toast(nav.alt?"⟳ Rerouted — avoiding the congested stretch (−15% time)":"Back to the fastest route");
  updateNavHUD();
});
$("#navDestChips").addEventListener("click",e=>{
  const b=e.target.closest("button[data-dest]"); if(!b) return;
  setDestination(b.dataset.dest);
  F.toast("Route to "+DESTS[b.dataset.dest].name+" · "+DESTS[b.dataset.dest].km+" km");
});
function navSearchGo(q){
  q=q.toLowerCase();
  const map={home:"home",work:"work",office:"work",airport:"airport","or tambo":"airport",mall:"mall",shopping:"mall",joburg:"joburg",johannesburg:"joburg",cbd:"joburg",benoni:"home"};
  for(const k in map){ if(q.includes(k)){ setDestination(map[k]); F.toast("Route: "+DESTS[map[k]].name); return; } }
  F.toast("No match for “"+q+"” — try: home, work, airport, mall, Johannesburg");
}
$("#navSearch").addEventListener("keydown",e=>{ if(e.key==="Enter") navSearchGo(e.target.value); });
renderSteps(); updateNavHUD();

/* ════════════════ GAME CENTRE — NEON RUSH GP ════════════════ */
const gc=$("#gameCanvas"), g=gc.getContext("2d");
const GW=gc.width, GH=gc.height;
const ROAD={x0:210,x1:670};
const LANES=[ROAD.x0+80,(ROAD.x0+ROAD.x1)/2,ROAD.x1-80];
let game=null;
function newGame(){
  return {running:false,paused:false,over:false,playerX:LANES[1],speedKmh:0,hull:100,score:0,dist:0,
    enemies:[],cells:[],parts:[],spawnT:0,cellT:2.2,invuln:0,time:0,shake:0,keys:{}};
}
game=newGame();
$("#gameHigh").textContent=state.gameHigh||0;
function drawGameCar(c,x,y,color,enemy){
  c.save(); c.translate(x,y);
  if(enemy) c.rotate(Math.PI);
  c.fillStyle="rgba(0,0,0,.45)"; c.beginPath(); c.roundRect(-24,-40,52,86,14); c.fill();
  const grad=c.createLinearGradient(-24,0,24,0);
  grad.addColorStop(0,color); grad.addColorStop(0.5,"#ffffff55"); grad.addColorStop(0.55,color); grad.addColorStop(1,color);
  c.fillStyle=grad; c.beginPath(); c.roundRect(-26,-44,52,88,14); c.fill();
  c.fillStyle="#10161d"; c.beginPath(); c.roundRect(-18,-16,36,34,8); c.fill();
  c.fillStyle="#9fd8ef"; c.beginPath(); c.roundRect(-18,-30,36,12,5); c.fill();
  c.fillStyle="#d8f4ff"; c.fillRect(-22,-42,11,5); c.fillRect(11,-42,11,5);
  c.fillStyle="#ff3b4e"; c.fillRect(-22,38,11,5); c.fillRect(11,38,11,5);
  c.fillStyle="#0c0e11";
  [[-28,-30],[20,-30],[-28,20],[20,20]].forEach(([wx,wy])=>c.fillRect(wx,wy,8,18));
  c.restore();
}
function spawnEnemy(){
  const lane=Math.floor(Math.random()*3);
  const used=game.enemies.some(e=>Math.abs(e.x-LANES[lane])<70&&e.y<40);
  if(used) return;
  const colors=["#3b82f6","#7c5cff","#37e08b","#e8ecf1","#ffb347"];
  game.enemies.push({x:LANES[lane],y:-70,kmh:55+Math.random()*45,color:colors[Math.floor(Math.random()*colors.length)]});
}
function spawnCell(){
  const lane=Math.floor(Math.random()*3);
  game.cells.push({x:LANES[lane],y:-40,ph:Math.random()*6});
}
function burst(x,y,color,n){
  for(let i=0;i<(n||14);i++) game.parts.push({x,y,vx:(Math.random()-.5)*260,vy:(Math.random()-.5)*260,life:.7,color,r:2+Math.random()*3});
}
function gameStep(dt){
  const k=game.keys;
  const gas=k.up||k.gas, brake=k.down||k.brake;
  const target=gas?215:brake?55:120+Math.min(60,game.time*2);
  game.speedKmh += (target-game.speedKmh)*Math.min(1,dt*(gas?1.4:2.2));
  if(k.left) game.playerX-=340*dt;
  if(k.right) game.playerX+=340*dt;
  game.playerX=Math.max(ROAD.x0+34,Math.min(ROAD.x1-34,game.playerX));
  game.time+=dt;
  game.dist+=game.speedKmh*dt/3600;
  game.score+=Math.round(game.speedKmh*dt*0.9);
  const relPx=kmh=>kmh*2.1; /* px/s per km/h of closing speed */
  game.spawnT-=dt;
  if(game.spawnT<=0){ spawnEnemy(); game.spawnT=Math.max(0.55,1.5-game.time*0.012)*(0.7+Math.random()*0.6); }
  game.cellT-=dt;
  if(game.cellT<=0){ spawnCell(); game.cellT=2+Math.random()*2.5; }
  game.enemies=game.enemies.filter(e=>{
    e.y += relPx(game.speedKmh-e.kmh)*dt;
    if(e.y>GH+90){ game.score+=15; return false; }
    /* collision */
    if(game.invuln<=0 && Math.abs(e.x-game.playerX)<46 && Math.abs(e.y-368)<78){
      game.hull-=34; game.invuln=1.2; game.shake=10; burst(game.playerX,350,"#ff8c1a",22);
      F.click(180);
      if(game.hull<=0){ endGame(); }
      return false;
    }
    return true;
  });
  game.cells=game.cells.filter(cl=>{
    cl.y+=relPx(game.speedKmh)*dt*0.85; cl.ph+=dt*5;
    if(cl.y>GH+40) return false;
    if(Math.abs(cl.x-game.playerX)<44&&Math.abs(cl.y-368)<66){
      game.score+=50; burst(cl.x,cl.y,"#2ee6ff",16); F.click(990); return false;
    }
    return true;
  });
  game.parts=game.parts.filter(p=>{ p.x+=p.vx*dt; p.y+=p.vy*dt; p.life-=dt; return p.life>0; });
  if(game.invuln>0) game.invuln-=dt;
  if(game.shake>0) game.shake=Math.max(0,game.shake-dt*26);
}
function endGame(){
  game.running=false; game.over=true;
  const sc=game.score;
  if(sc>(state.gameHigh||0)){ state.gameHigh=sc; F.save(); }
  $("#gameHigh").textContent=state.gameHigh;
  $("#gameOverlayTitle").textContent="💥 WRECKED";
  $("#gameOverlayMsg").textContent="Match over — score "+sc+" · distance "+game.dist.toFixed(1)+" km · best "+state.gameHigh+". The lobby is waiting for a rematch!";
  $("#gameOverlayBtn").textContent="🏁 Race Again";
  $("#gameOverlay").classList.remove("hidden");
  burst(game.playerX,368,"#ff6a00",40);
}
function startGame(){
  const keepHigh=state.gameHigh||0;
  game=newGame(); game.running=true; state.gameHigh=keepHigh;
  $("#gameOverlay").classList.add("hidden");
  F.toast("🏁 Match started — good luck, driver!");
}
function drawGame(){
  const c=g;
  c.save();
  if(game.shake>0) c.translate((Math.random()-.5)*game.shake,(Math.random()-.5)*game.shake);
  /* surroundings */
  const bg=c.createLinearGradient(0,0,0,GH);
  bg.addColorStop(0,"#0a0d12"); bg.addColorStop(1,"#07090c");
  c.fillStyle=bg; c.fillRect(-20,-20,GW+40,GH+40);
  c.strokeStyle="rgba(46,230,255,.10)"; c.lineWidth=1;
  const off=(game.dist*900)%64;
  for(let y=-64+off;y<GH;y+=64){ c.beginPath(); c.moveTo(0,y); c.lineTo(ROAD.x0-14,y); c.moveTo(ROAD.x1+14,y); c.lineTo(GW,y); c.stroke(); }
  /* road */
  c.fillStyle="#15191e"; c.fillRect(ROAD.x0,0,ROAD.x1-ROAD.x0,GH);
  c.fillStyle="#ff6a00"; c.fillRect(ROAD.x0-6,0,5,GH); c.fillRect(ROAD.x1+1,0,5,GH);
  c.fillStyle="rgba(46,230,255,.8)"; c.fillRect(ROAD.x0+3,0,2,GH); c.fillRect(ROAD.x1-5,0,2,GH);
  /* lane dashes */
  c.fillStyle="rgba(255,255,255,.55)";
  [360,520].forEach(x=>{
    for(let y=-60+off;y<GH;y+=64) c.fillRect(x-3,y,6,34);
  });
  /* energy cells */
  game.cells.forEach(cl=>{
    const pulse=1+Math.sin(cl.ph)*0.15;
    c.save(); c.translate(cl.x,cl.y); c.scale(pulse,pulse);
    c.fillStyle="rgba(46,230,255,.25)"; c.beginPath(); c.arc(0,0,22,0,7); c.fill();
    c.font="22px Arial"; c.textAlign="center"; c.fillText("⚡",0,8); c.restore();
  });
  /* enemies + player */
  game.enemies.forEach(e=>drawGameCar(c,e.x,e.y,e.color,true));
  const blink=game.invuln>0&&(Math.floor(game.invuln*10)%2===0);
  if(!blink) drawGameCar(c,game.playerX,368,"#ff6a00",false);
  /* exhaust flame when accelerating */
  if(game.running&&game.speedKmh>140&&!game.paused){
    c.fillStyle="rgba(80,180,255,.75)";
    c.beginPath(); c.moveTo(game.playerX-14,412); c.lineTo(game.playerX-7,412+16+Math.random()*14); c.lineTo(game.playerX,412); c.fill();
    c.beginPath(); c.moveTo(game.playerX+7,412); c.lineTo(game.playerX+14,412+16+Math.random()*14); c.lineTo(game.playerX+21,412); c.fill();
  }
  /* particles */
  game.parts.forEach(p=>{ c.globalAlpha=Math.max(0,p.life); c.fillStyle=p.color; c.beginPath(); c.arc(p.x,p.y,p.r,0,7); c.fill(); });
  c.globalAlpha=1;
  c.restore();
}
let lastGameT=performance.now();
setInterval(()=>{
  const now=performance.now(), dt=Math.min(0.05,(now-lastGameT)/1000); lastGameT=now;
  if(F.currentApp()!=="game") return;
  if(game.running&&!game.paused) gameStep(dt);
  drawGame();
  $("#gameScore").textContent=game.score;
  $("#gameSpeedHud").textContent=F.convSpeed(game.speedKmh);
  $("#gameHullBar").style.width=Math.max(0,game.hull)+"%";
  $("#gameHullBar").style.background=game.hull>55?"linear-gradient(90deg,#37e08b,#a3e635)":game.hull>25?"#ffb347":"#ff4757";
},33);
drawGame();

$("#gameOverlayBtn").addEventListener("click",startGame);
$("#gameStartBtn").addEventListener("click",startGame);
$("#gameRestartBtn").addEventListener("click",startGame);
$("#gamePauseBtn").addEventListener("click",e=>{
  if(!game.running) return;
  game.paused=!game.paused;
  e.target.textContent=game.paused?"▶ Resume":"❚❚ Pause";
});
/* keyboard steering */
const KEYMAP={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down"};
document.addEventListener("keydown",e=>{
  if(F.currentApp()!=="game"||/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  const k=KEYMAP[e.code]; if(k){ game.keys[k]=true; e.preventDefault(); }
});
document.addEventListener("keyup",e=>{
  const k=KEYMAP[e.code]; if(k) game.keys[k]=false;
});
/* touch controls */
[["touchLeft","left"],["touchRight","right"],["touchGas","up"],["touchBrake","down"]].forEach(([id,k])=>{
  const el=document.getElementById(id); if(!el) return;
  el.addEventListener("pointerdown",e=>{ e.preventDefault(); game.keys[k]=true; });
  ["pointerup","pointerleave","pointercancel"].forEach(ev=>el.addEventListener(ev,()=>{ game.keys[k]=false; }));
});
})();
