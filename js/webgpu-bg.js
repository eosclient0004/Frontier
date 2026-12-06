/* ═════════ WebGPU ambient background ═════════
   Attempts a real WebGPU render (animated orange/cyan glow field behind
   the UI). If WebGPU is unavailable it silently falls back to the CSS
   gradients in hmi.css. In the C++ port this shader becomes the
   Vulkan/WebGPU background pass of the HMI renderer. */
(function(){
"use strict";
const canvas=document.getElementById("gpuBg");
const statusEl=document.getElementById("aboutGpuStatus");
function setStatus(t){ if(statusEl) statusEl.textContent=t; }
async function init(){
  if(!navigator.gpu){ setStatus("WebGPU: not available — CSS/Canvas2D fallback active"); canvas.remove(); return; }
  try{
    const adapter=await navigator.gpu.requestAdapter();
    if(!adapter) throw new Error("no adapter");
    const device=await adapter.requestDevice();
    const ctx=canvas.getContext("webgpu");
    const format=navigator.gpu.getPreferredCanvasFormat();
    const resize=()=>{ canvas.width=Math.max(2,innerWidth>>1); canvas.height=Math.max(2,innerHeight>>1); };
    resize(); addEventListener("resize",resize);
    ctx.configure({device, format, alphaMode:"opaque"});
    const module=device.createShaderModule({code:`
      struct U { t:f32, aspect:f32, accent:f32, accent2:f32 };
      @group(0) @binding(0) var<uniform> u:U;
      @vertex fn vs(@builtin(vertex_index) i:u32) -> @builtin(position) vec4f {
        var p = array<vec2f,3>(vec2f(-1.,-1.), vec2f(3.,-1.), vec2f(-1.,3.));
        return vec4f(p[i],0.,1.);
      }
      @fragment fn fs(@builtin(position) fc:vec4f) -> @location(0) vec4f {
        let p = fc.xy / vec2f(960.0*u.aspect, 540.0);
        let t = u.t*0.05;
        let a = sin(p.x*3.0 + t)*0.5+0.5;
        let b = cos(p.y*4.0 - t*1.3)*0.5+0.5;
        let g1 = exp(-pow(length(p-vec2f(0.12+0.05*sin(t*1.7),0.88)),2.0)*4.5);
        let g2 = exp(-pow(length(p-vec2f(0.9+0.04*cos(t),0.08)),2.0)*4.0);
        var col = vec3f(0.023,0.027,0.031);
        col += vec3f(1.0,0.42,0.0) * g1 * 0.16 * u.accent;
        col += vec3f(0.05,0.65,0.95) * g2 * 0.15 * u.accent2;
        col += vec3f(0.10,0.12,0.14) * a * b * 0.35;
        return vec4f(col,1.0);
      }`});
    const uni=device.createBuffer({size:16, usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});
    const bind=device.createBindGroup({layout:device.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}), entries:[{binding:0,resource:{buffer:uni}}]});
    const pipe=device.createRenderPipeline({layout:device.createPipelineLayout({bindGroupLayouts:[bind]}),
      vertex:{module,entryPoint:"vs"}, fragment:{module,entryPoint:"fs",targets:[{format}]},
      primitive:{topology:"triangle-list"}});
    setStatus("WebGPU: ACTIVE — GPU ambient background rendering");
    const start=performance.now();
    (function frame(now){
      requestAnimationFrame(frame);
      if(document.hidden) return;
      const cs=getComputedStyle(document.body);
      const acc = document.body.dataset.theme==="cyan" ? [0.2,1.0] : document.body.dataset.theme==="crimson" ? [1.0,0.5] : [1.0,0.8];
      device.queue.writeBuffer(uni,0,new Float32Array([(now-start)/1000, canvas.width/Math.max(1,canvas.height), acc[0], acc[1]]));
      const enc=device.createCommandEncoder();
      const pass=enc.beginRenderPass({colorAttachments:[{view:ctx.getCurrentTexture().createView(), loadOp:"clear", clearValue:{r:0.02,g:0.025,b:0.03,a:1}, storeOp:"store"}]});
      pass.setPipeline(pipe); pass.setBindGroup(0,bind); pass.draw(3); pass.end();
      device.queue.submit([enc.finish()]);
    })(start);
  }catch(e){
    setStatus("WebGPU: fallback active ("+e.message+")");
    canvas.remove();
  }
}
init();
})();
