// ============================================================
// WebGPU renderers (WGSL) with 2D-canvas fallbacks.
// Two fullscreen passes, exactly the kind of code that ports 1:1 to
// wgpu (Rust/C++) later:  (1) animated terrain wallpaper, (2) perception scan.
// ============================================================
import { ACCENTS, S } from './state.js';

const hexRgb = h => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];

const WALL_FS = /* wgsl */`
struct U { time:f32, aspect:f32, mode:f32, pad:f32, acc:vec3f, _p:f32 };
@group(0) @binding(0) var<uniform> u:U;
fn hash(p:vec2f)->f32{ return fract(sin(dot(p, vec2f(127.1,311.7)))*43758.5453); }
@fragment fn fs(@builtin(position) fc:vec4f) -> @location(0) vec4f {
  let res = vec2f(u.aspect*900.0, 900.0);
  var p = (fc.xy*2.0 - res) / res.y;
  p.x *= 1.0;
  let t = u.time*0.05;
  var v = sin(p.x*2.1 + sin(p.y*3.0 + t)*1.6 + t*2.0)
        + sin(p.y*3.4 + sin(p.x*2.2 - t)*1.4)
        + sin((p.x+p.y)*4.5 - t*1.3)*0.6;
  v = v*0.33 + 0.5;
  let lines = abs(fract(v*7.0)-0.5);
  let contour = smoothstep(0.48, 0.5, lines) * 0.0 + (1.0-smoothstep(0.0,0.06,lines));
  let ridge = exp(-abs(p.y + 0.25*sin(p.x*3.0+t*2.0))*3.0);
  var col = mix(vec3f(0.012,0.016,0.02), vec3f(0.05,0.065,0.08), v);
  col += u.acc * contour * 0.16;
  col += u.acc * ridge * 0.05;
  let vig = 1.0 - dot(p,p)*0.32;
  col *= clamp(vig, 0.25, 1.0);
  col += (hash(fc.xy)-0.5)*0.012;
  return vec4f(col, 1.0);
}`;

const PERC_FS = /* wgsl */`
struct U { time:f32, aspect:f32, mode:f32, filt:f32, acc:vec3f, _p:f32 };
@group(0) @binding(0) var<uniform> u:U;
fn hash(p:vec2f)->f32{ return fract(sin(dot(p, vec2f(127.1,311.7)))*43758.5453); }
fn sdBox(p:vec2f, b:vec2f, r:f32)->f32{
  let q = abs(p)-b+r;
  return length(max(q, vec2f(0.0)))+min(max(q.x,q.y),0.0)-r;
}
@fragment fn fs(@builtin(position) fc:vec4f) -> @location(0) vec4f {
  let res = vec2f(u.aspect*900.0, 900.0);
  var p = (fc.xy*2.0 - res) / res.y;
  let t = u.time;
  var tint = u.acc;
  if(u.filt>1.5){ tint = vec3f(1.0,0.45,0.12); }
  else if(u.filt>0.5){ tint = vec3f(0.25,0.95,0.55); }
  var col = vec3f(0.008,0.012,0.016);
  // grid
  let g = abs(fract(p*9.0)-0.5);
  let grid = (1.0-smoothstep(0.0,0.05,min(g.x,g.y)))*0.10;
  col += tint*grid*0.7;
  // car body (top-down rounded box, tall)
  let carP = p*vec2f(1.0,1.0);
  let dCar = sdBox(carP, vec2f(0.30,0.62), 0.16);
  let inside = 1.0-smoothstep(-0.01,0.01,dCar);
  let glass = 1.0-smoothstep(-0.01,0.01,sdBox(carP-vec2f(0.0,0.18), vec2f(0.24,0.30), 0.10));
  let bed = 1.0-smoothstep(-0.01,0.01,sdBox(carP-vec2f(0.0,-0.38), vec2f(0.25,0.20), 0.06));
  var carCol = mix(vec3f(0.05,0.06,0.07), vec3f(0.10,0.13,0.16), clamp(carP.y*0.5+0.5,0.0,1.0));
  carCol = mix(carCol, vec3f(0.02,0.03,0.04), glass);
  carCol = mix(carCol, vec3f(0.03,0.035,0.04), bed*0.85);
  let bedRibs = step(0.75, fract(carP.x*22.0))*bed*(1.0-glass);
  carCol -= bedRibs*0.03;
  col = mix(col, carCol, inside);
  col += tint * (1.0-smoothstep(0.0,0.02,abs(dCar))) * 0.9;         // outline glow
  col += tint * (1.0-smoothstep(0.0,0.09,abs(dCar))) * 0.18;        // halo
  // proximity rings
  let rings = sin(abs(dCar)*46.0 - t*2.4)*0.5+0.5;
  col += tint * rings * exp(-abs(dCar)*3.2) * 0.20 * step(0.0,dCar);
  // scan sweep (horizontal band travelling vertically)
  let sy = fract(t*0.14)-0.5;
  let sweep = exp(-abs(p.y - sy*2.2)*14.0);
  col += tint * sweep * 0.20 * (0.35+0.65*step(0.0,dCar));
  // directional zones by mode: 0=360 1=front(top) 2=rear 3=left 4=right
  var zone = vec3f(0.0);
  let pulse = 0.65+0.35*sin(t*3.0);
  if(u.mode<0.5){ zone += vec3f(step(carP.y, -0.62)*step(0.0,dCar)*step(abs(p.x),0.30)); zone += vec3f(step(0.62,carP.y)*step(0.0,dCar)*step(abs(p.x),0.30)); }
  if(abs(u.mode-1.0)<0.5){ zone += vec3f(step(carP.y,-0.55)*step(0.0,dCar)*step(abs(p.x),0.34)); }
  if(abs(u.mode-2.0)<0.5){ zone += vec3f(step(0.55,carP.y)*step(0.0,dCar)*step(abs(p.x),0.34)); }
  if(abs(u.mode-3.0)<0.5){ zone += vec3f(step(p.x,-0.28)*step(0.0,dCar)*step(abs(p.y),0.62)); }
  if(abs(u.mode-4.0)<0.5){ zone += vec3f(step(0.28,p.x)*step(0.0,dCar)*step(abs(p.y),0.62)); }
  col += tint * zone * 0.35 * pulse;
  // detected objects (orbiting blips)
  for(var i=0;i<6;i++){
    let fi = f32(i);
    let a = t*(0.25+fi*0.03) + fi*1.7;
    let rad = 0.85 + 0.3*sin(t*0.4+fi*2.1);
    let op = vec2f(cos(a)*rad*0.75, sin(a)*rad);
    let dd = length(p-op);
    col += tint * exp(-dd*22.0) * 0.8;
    col += vec3f(1.0) * exp(-dd*60.0) * 0.7;
  }
  col += (hash(fc.xy+fract(t)*13.0)-0.5)*0.03;
  let vig = 1.0-dot(p,p)*0.22;
  return vec4f(col*clamp(vig,0.3,1.0), 1.0);
}`;

const VS = /* wgsl */`
@vertex fn vs(@builtin(vertex_index) i:u32) -> @builtin(position) vec4f {
  var p = array<vec2f,3>(vec2f(-1.,-1.), vec2f(3.,-1.), vec2f(-1.,3.));
  return vec4f(p[i], 0., 1.);
}`;

export const gpuInfo = { supported: false, adapter: '—', fallback: true };

// One module per pass containing VS + FS.
// Simpler robust path: one module per pass containing VS + FS.
async function createRenderer(canvas, fsSrc) {
  if (!navigator.gpu) return null;
  try {
    const adapter = await navigator.gpu.requestAdapter();
    if (!adapter) return null;
    const device = await adapter.requestDevice();
    try {
      const info = await adapter.info;
      gpuInfo.adapter = (info && (info.device || info.description)) || 'WebGPU adapter';
    } catch (e) { /* ignore */ }
    const ctx = canvas.getContext('webgpu');
    const format = navigator.gpu.getPreferredCanvasFormat();
    ctx.configure({ device, format, alphaMode: 'opaque' });
    const module = device.createShaderModule({ code: VS + '\n' + fsSrc });
    const pipeline = device.createRenderPipeline({
      layout: 'auto',
      vertex: { module, entryPoint: 'vs' },
      fragment: { module, entryPoint: 'fs', targets: [{ format }] },
      primitive: { topology: 'triangle-list' },
    });
    const uniform = device.createBuffer({ size: 32, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
    const bind = device.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries: [{ binding: 0, resource: { buffer: uniform } }] });
    gpuInfo.supported = true; gpuInfo.fallback = false;
    return {
      canvas, device, ctx, pipeline, uniform, bind,
      render(time, mode, filt) {
        const w = canvas.width, h = canvas.height;
        if (!w || !h) return;
        const a = ACCENTS[S.settings.accent] || ACCENTS.ember;
        const [r, g, b] = hexRgb(a.main);
        const data = new Float32Array(8);
        data[0] = time; data[1] = w / h; data[2] = mode; data[3] = filt;
        data[4] = r; data[5] = g; data[6] = b; data[7] = 0;
        device.queue.writeBuffer(uniform, 0, data);
        const enc = device.createCommandEncoder();
        const view = ctx.getCurrentTexture().createView();
        const pass = enc.beginRenderPass({ colorAttachments: [{ view, loadOp: 'clear', storeOp: 'store', clearValue: { r: 0, g: 0, b: 0, a: 1 } }] });
        pass.setPipeline(pipeline); pass.setBindGroup(0, bind); pass.draw(3); pass.end();
        device.queue.submit([enc.finish()]);
      },
      destroy() { try { device.destroy(); } catch (e) {} },
    };
  } catch (e) { console.warn('WebGPU init failed, using 2D fallback', e); return null; }
}

function fitCanvas(canvas) {
  const r = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  const w = Math.max(2, Math.round(r.width * dpr)), h = Math.max(2, Math.round(r.height * dpr));
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
}

// ---------- 2D fallbacks (same visual language) ----------
function fallbackWallpaper(ctx, w, h, t) {
  const a = (ACCENTS[S.settings.accent] || ACCENTS.ember).main;
  ctx.fillStyle = '#050708'; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = a; ctx.globalAlpha = 0.16; ctx.lineWidth = 1;
  for (let i = 0; i < 16; i++) {
    ctx.beginPath();
    for (let x = 0; x <= w; x += 14) {
      const y = h * (i / 16) + Math.sin(x * 0.008 + t * 0.4 + i) * 16 + Math.sin(x * 0.02 - t * 0.25 + i * 2) * 7;
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
function fallbackPerception(ctx, w, h, t, mode, filt) {
  const a = filt === 2 ? '#ff7a1a' : filt === 1 ? '#40e695' : (ACCENTS[S.settings.accent] || ACCENTS.ember).main;
  ctx.fillStyle = '#04060a'; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = a; ctx.globalAlpha = 0.14; ctx.lineWidth = 1;
  const step = Math.min(w, h) / 11;
  for (let x = 0; x < w; x += step) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
  for (let y = 0; y < h; y += step) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  ctx.globalAlpha = 1;
  const cw = Math.min(w, h) * 0.34, ch = Math.min(w, h) * 0.66, x0 = (w - cw) / 2, y0 = (h - ch) / 2;
  const sweepY = y0 + ((t * 0.12) % 1) * ch;
  const grad = ctx.createLinearGradient(0, sweepY - 26, 0, sweepY + 26);
  grad.addColorStop(0, 'transparent'); grad.addColorStop(0.5, a); grad.addColorStop(1, 'transparent');
  ctx.globalAlpha = 0.35; ctx.fillStyle = grad; ctx.fillRect(x0 - 30, sweepY - 26, cw + 60, 52); ctx.globalAlpha = 1;
  ctx.fillStyle = '#0d1218'; roundRect(ctx, x0, y0, cw, ch, cw * 0.3); ctx.fill();
  ctx.fillStyle = '#05080b'; roundRect(ctx, x0 + cw * 0.12, y0 + ch * 0.2, cw * 0.76, ch * 0.34, 14); ctx.fill();
  ctx.fillStyle = '#05080b'; roundRect(ctx, x0 + cw * 0.12, y0 + ch * 0.62, cw * 0.76, ch * 0.26, 10); ctx.fill();
  ctx.strokeStyle = a; ctx.lineWidth = 2; ctx.shadowColor = a; ctx.shadowBlur = 14;
  roundRect(ctx, x0, y0, cw, ch, cw * 0.3); ctx.stroke(); ctx.shadowBlur = 0;
  ctx.strokeStyle = a; ctx.globalAlpha = 0.5;
  for (let i = 1; i <= 3; i++) { roundRect(ctx, x0 - i * 16, y0 - i * 16, cw + i * 32, ch + i * 32, cw * 0.3); ctx.globalAlpha = 0.4 - i * 0.1; ctx.stroke(); }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 6; i++) {
    const ang = t * (0.25 + i * 0.03) + i * 1.7, rad = Math.min(w, h) * (0.42 + 0.12 * Math.sin(t * 0.4 + i * 2.1));
    const bx = w / 2 + Math.cos(ang) * rad * 0.8, by = h / 2 + Math.sin(ang) * rad;
    ctx.fillStyle = a; ctx.beginPath(); ctx.arc(bx, by, 3.5, 0, 7); ctx.fill();
  }
}
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

// ---------- public API ----------
export async function startWallpaper(canvas) {
  fitCanvas(canvas);
  const gpu = await createRenderer(canvas, WALL_FS);
  let raf = 0, alive = true;
  const loop = () => {
    if (!alive) return;
    const t = performance.now() / 1000;
    if (S.settings.wallpaper !== 'contour') {
      canvas.style.visibility = 'hidden'; // CSS wallpaper layer shows through
    } else {
      canvas.style.visibility = '';
      fitCanvas(canvas);
      if (gpu) gpu.render(t, 0, 0);
      else {
        const ctx2d = canvas.getContext('2d');
        if (ctx2d) fallbackWallpaper(ctx2d, canvas.width, canvas.height, t);
        else canvas.style.visibility = 'hidden';
      }
    }
    raf = requestAnimationFrame(loop);
  };
  // If WebGPU context was created but wallpaper is not contour, 2D path needs a 2d context —
  // getContext('2d') after 'webgpu' returns null, so in that case just clear via GPU black.
  loop();
  return () => { alive = false; cancelAnimationFrame(raf); gpu?.destroy(); };
}

export async function createPerception(canvas) {
  fitCanvas(canvas);
  const gpu = await createRenderer(canvas, PERC_FS);
  let raf = 0, alive = true;
  const state = { mode: 0, filt: 0, active: true };
  const loop = () => {
    if (!alive) return;
    if (state.active) {
      fitCanvas(canvas);
      const t = performance.now() / 1000;
      if (gpu) gpu.render(t, state.mode, state.filt);
      else {
        const c = canvas.getContext('2d');
        if (c) fallbackPerception(c, canvas.width, canvas.height, t, state.mode, state.filt);
      }
    }
    raf = requestAnimationFrame(loop);
  };
  loop();
  return {
    setMode: m => { state.mode = m; }, setFilter: f => { state.filt = f; },
    setActive: v => { state.active = v; },
    usingGPU: !!gpu,
    destroy: () => { alive = false; cancelAnimationFrame(raf); gpu?.destroy(); },
  };
}
