// Import all scene builders, capture shader sources from every material
// (custom ShaderMaterials + three-generated programs), then validate them in
// real GL via the native glsl compiler.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

// ---- stub browser enough to instantiate the scene graph ----
globalThis.document = { createElement: () => ({ width: 64, height: 64, getContext: () => ({ createRadialGradient: () => ({ addColorStop() {} }), fillRect() {}, fill() {}, beginPath() {}, arc() {}, ellipse() {}, clearRect() {}, putImageData() {}, createImageData: (w,h)=>({data:new Uint8ClampedArray(w*h*4)}) }) }) };
globalThis.ImageData = class { constructor(w,h,d){this.width=w;this.height=h;this.data=d||new Uint8ClampedArray(w*h*4);} };
globalThis.self = globalThis;

const THREE = await import('/home/user/Frontier/node_modules/three/build/three.module.js');
const { buildTerrain } = await import('/home/user/Frontier/src/world/terrain.js');
const { buildKelpForest, buildSeagrass, buildSeaFans, buildSponges, buildGlowCorals } = await import('/home/user/Frontier/src/world/kelp.js');
const { buildWreck } = await import('/home/user/Frontier/src/world/wreck.js');
const { buildVents } = await import('/home/user/Frontier/src/world/vents.js');
const { buildAltar } = await import('/home/user/Frontier/src/world/altar.js');
const { createWaterCeiling } = await import('/home/user/Frontier/src/world/waterCeiling.js');
const { createGodRays } = await import('/home/user/Frontier/src/world/godRays.js');
const { createWhale, createElectricEel, createCrab, createSharks, createTurtle, createManta, createJellyfish } = await import('/home/user/Frontier/src/creatures/megafauna.js');
const { createSchool } = await import('/home/user/Frontier/src/creatures/boids.js');
const { createPlankton } = await import('/home/user/Frontier/src/fx/plankton.js');
const { buildLighting } = await import('/home/user/Frontier/src/world/lighting.js');

const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(60, 1.6, 0.1, 400);
cam.position.set(0, 10, 30);
cam.lookAt(0, 0, 0);
const add = (o) => scene.add(o);
add(buildTerrain().group);
add(buildKelpForest().group); add(buildSeagrass().mesh); add(buildSeaFans().group); add(buildSponges().group);
add(buildGlowCorals(cam).group); add(buildWreck().group); add(buildVents().group); add(buildAltar().group);
add(createWaterCeiling().group); add(createGodRays(cam).group);
add(createWhale().group); add(createElectricEel().group); add(createSharks().group); add(createTurtle().group);
add(createManta().group); add(createJellyfish(6).group);
for (const s of [createSchool({count:10,seed:1}), createSchool({count:10,seed:2,preset:'tuna'})]) add(s.mesh);
add(createPlankton(50).points);
buildLighting(scene);

// ---- collect materials (webgl1 & webgl2 variants) ----
const materials = [];
scene.traverse((o) => {
  if (!o.material) return;
  const ms = Array.isArray(o.material) ? o.material : [o.material];
  for (const m of ms) if (!materials.includes(m)) materials.push(m);
});
console.log('materials:', materials.length);

// post-processing shaders: import the composer pieces
const { ShaderPass } = await import('/home/user/Frontier/node_modules/three/examples/jsm/postprocessing/ShaderPass.js');
// extract the Grade shader module source directly
const gradeSrc = fs.readFileSync('/home/user/Frontier/src/fx/postfx.js','utf8');

const captures = [];
function genFor(mat, gl2) {
  // three's WebGLProgram takes a "parameters" object. We only need the two
  // GLSL stage strings, which WebGLProgram exposes via .vertexShader/.fragmentShader
  const { WebGLProgram } = THREE; // not exported publicly
  return null;
}

// Use three's actual shader chunk assembly through a headless "compile" call:
// WebGLProgram isn't exported, so instead use Material.onBeforeCompile manually
// against three's ShaderLib for the standard material and replicate three's
// prefix generation by compiling through the real three build with a fake GL.
const { WebGLRenderer } = THREE;
// Build the same code path three uses, without a GPU: replicate prefixes.
const glslVersion = '#version 300 es';
const PREFIX = {
  vertex: `#define SHADER_NAME test
#define attribute in
#define varying out
#define texture2D texture
precision highp float;
precision highp int;
precision highp sampler2D;
#define STANDARD
#define USE_COLOR
#define USE_INSTANCING
in vec3 position;
in vec3 normal;
in vec2 uv;
in vec3 color;
in mat4 instanceMatrix;
uniform mat4 modelMatrix; uniform mat4 modelViewMatrix; uniform mat4 projectionMatrix; uniform mat4 viewMatrix;
uniform mat3 normalMatrix; uniform vec3 cameraPosition; uniform bool isOrthographic;
attribute vec3 tangent; attribute vec2 uv1;
`,
  fragment: `#define SHADER_NAME test
#define varying in
layout(location = 0) out highp vec4 pc_fragColor;
#define gl_FragColor pc_fragColor
#define texture2D texture
precision highp float;
precision highp int;
precision highp sampler2D;
#define STANDARD
#define USE_COLOR
uniform mat4 viewMatrix; uniform vec3 cameraPosition; uniform bool isOrthographic;
`,
};

for (const m of materials) {
  if (m.isShaderMaterial) {
    captures.push({ name: 'custom:' + (m.name || m.type), vert: m.vertexShader, frag: m.fragmentShader });
  }
}

// For patched standard materials: run onBeforeCompile against the real ShaderLib
const shaderLib = THREE.ShaderLib.standard;
for (const m of materials) {
  if (!m.isMeshStandardMaterial) continue;
  const shader = {
    uniforms: THREE.UniformsUtils.clone(m.uniforms && Object.keys(m.uniforms).length ? m.uniforms : shaderLib.uniforms),
    vertexShader: shaderLib.vertexShader,
    fragmentShader: shaderLib.fragmentShader,
  };
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\n#define USE_INSTANCING')
  if (m.onBeforeCompile) {
    try { m.onBeforeCompile(shader, {}); } catch (e) { console.log('onBeforeCompile failed for', m.type, e.message); }
  }
  captures.push({ name: 'std:' + (m.name || m.type) + ':' + Math.random().toString(36).slice(2,6), vert: shader.vertexShader, frag: shader.fragmentShader });
}

console.log('captures:', captures.length);
fs.writeFileSync('/tmp/qa/captures.json', JSON.stringify(captures));

// ---- static guard: gl_FragColor is NEVER legal in this project ----
// The preprocess step below renames gl_FragColor -> pc_fragColor, so a leftover
// gl_FragColor inside a hand-written shader would be MASKED by the compile run
// and silently crash at runtime (the GLSL3 prologue declares `out FRAG_OUT`).
// Scan the real source files instead.
{
  const files = [];
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = `${dir}/${e.name}`;
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith('.js')) files.push(p);
    }
  })('/home/user/Frontier/src');

  const hits = [];
  for (const f of files) {
    fs.readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
      if (/\bgl_FragColor\s*=/.test(line) && !/^\s*(\/\/|\*)/.test(line)) {
        hits.push(`${f.replace('/home/user/Frontier/', '')}:${i + 1}: ${line.trim()}`);
      }
    });
  }
  if (hits.length) {
    console.error('\nFRAG_OUT GUARD FAILED - use FRAG_OUT, never gl_FragColor:');
    for (const h of hits) console.error('  ' + h);
    process.exitCode = 1;
  } else {
    console.log('FRAG_OUT guard: clean (no gl_FragColor in src/)');
  }
}

// ---- validate through the native compiler ----


function expandUnroll(src) {
  let guard = 0;
  while (/unroll_loop_start/.test(src) && guard++ < 200) {
    const m = /[ \t]*#pragma unroll_loop_start[ \t]*\r?\n[ \t]*for[ \t]*\([ \t]*int[ \t]+(\w+)[ \t]*=[ \t]*0[ \t]*;[ \t]*\1[ \t]*<[ \t]*([^;]+);[ \t]*\1[ \t]*\+\+[ \t]*\)[ \t]*\{/.exec(src);
    if (!m) break;
    const varName = m[1];
    const countStr = m[2].trim();
    const start = m.index;
    // find matching closing brace of the for-body
    let i = src.indexOf('{', m.index + m[0].length - 1);
    let depth = 0, j = i;
    for (; j < src.length; j++) { if (src[j] === '{') depth++; else if (src[j] === '}') { depth--; if (depth === 0) break; } }
    const body = src.slice(i + 1, j);
    let count = parseInt(countStr, 10);
    if (!Number.isFinite(count)) {
      const nm = countStr.match(/NUM_\w+/);
      const defRe = new RegExp('#define[ \\t]+' + (nm ? nm[0] : 'NUM_\\w+') + '[ \\t]+(\\d+)');
      const dm = defRe.exec(src);
      count = dm ? parseInt(dm[1], 10) : 0;
    }
    let expanded = '';
    for (let k = 0; k < count; k++) {
      expanded += body.replace(/\bUNROLLED_LOOP_INDEX\b/g, String(k));
    }
    // find matching #pragma unroll_loop_end
    let endIdx = src.indexOf('#pragma unroll_loop_end', j);
    if (endIdx < 0) break;
    endIdx = src.indexOf('\n', endIdx);
    src = src.slice(0, start) + expanded + src.slice(endIdx + 1);
  }
  return src;
}

function toES3(src, stage) {
  src = preprocess(src, stage);
  src = src.replace(/^\s*#version[^\n]*\n/, '');
  src = src.replace(/\battribute\b/g, 'in').replace(/\bvarying\b/g, stage === 'vert' ? 'out' : 'in');
  src = src.replace(/texture2D\s*\(/g, 'texture(');
  src = src.replace(/gl_FragColor/g, 'pc_fragColor');
  src = src.replace(/layout\s*\(\s*location\s*=\s*0\s*\)\s*out\s+highp\s+vec4\s+FRAG_OUT\s*;/g, '');
  src = src.replace(/\bFRAG_OUT\b/g, 'pc_fragColor');
  src = expandUnroll(src);
  return src;
}

function preprocess(src, stage) {
  // expand #include <chunk>
  return src.replace(/#include <([a-zA-Z0-9_]+)>/g, (m, name) => {
    const chunk = THREE.ShaderChunk[name];
    if (!chunk) { console.log('MISSING CHUNK', name); return ''; }
    return stage === 'vert' ? chunk.replace(/#include <([a-zA-Z0-9_]+)>/g, (mm, n2) => THREE.ShaderChunk[n2] || '') : chunk;
  });
}

const VERT_PREFIX = `#define SHADER_NAME qa
#define NUM_SPOT_LIGHT_COORDS 1
#define NUM_CLIPPING_PLANES 0
#define NUM_DIR_LIGHTS 1
#define NUM_SPOT_LIGHTS 1
#define NUM_POINT_LIGHTS 3
#define NUM_HEMI_LIGHTS 1
#define USE_INSTANCING
#define USE_COLOR
precision highp float;
precision highp int;
in vec3 position;
in vec3 normal;
in vec2 uv;
in vec3 color;
in mat4 instanceMatrix;

uniform mat4 modelMatrix; uniform mat4 modelViewMatrix; uniform mat4 projectionMatrix; uniform mat4 viewMatrix;
uniform mat3 normalMatrix; uniform vec3 cameraPosition; uniform bool isOrthographic;
`;
const FRAG_PREFIX = `#define SHADER_NAME qa
#define NUM_SPOT_LIGHT_MAPS 0
#define NUM_SPOT_LIGHT_SHADOWS 1
#define NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS 1
#define NUM_SPOT_LIGHT_COORDS 1
#define NUM_CLIPPING_PLANES 0
#define NUM_DIR_LIGHTS 1
#define NUM_SPOT_LIGHTS 1
#define NUM_POINT_LIGHTS 3
#define NUM_HEMI_LIGHTS 1
#define NUM_RECT_AREA_LIGHTS 0
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
#define USE_INSTANCING
#define USE_COLOR
struct SpotLightShadow { float shadowBias; float shadowNormalBias; float shadowRadius; vec2 shadowMapSize; };
struct PointLightShadow { float shadowBias; float shadowNormalBias; float shadowRadius; vec2 shadowMapSize; float shadowCameraNear; float shadowCameraFar; };
uniform SpotLightShadow spotLightShadows[1];
uniform PointLightShadow directionalLightShadows[1];
vec4 linearToOutputTexel(vec4 v) { return v; }
layout(location = 0) out highp vec4 pc_fragColor;
uniform mat4 viewMatrix; uniform vec3 cameraPosition; uniform bool isOrthographic;
`;
let payload = '';
let si = 0;
for (const c of captures) {
  const name = (c.name.replace(/[^A-Za-z0-9_:.-]/g,'_') + '_' + (si++));
  const v = toES3(c.vert, 'vert');
  const f = toES3(c.frag, 'frag');
  payload += `###VERT ${name}\n#version 300 es\n${VERT_PREFIX}${v}\n###FRAG ${name}\n#version 300 es\n${FRAG_PREFIX}${f}\n###END ${name}\n`;
}
fs.writeFileSync('/tmp/qa/shader-payload.txt', payload);
console.log('payload bytes', payload.length);
