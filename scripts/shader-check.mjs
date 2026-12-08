/**
 * Static GLSL validation.
 *
 * The sandbox has no WebGL, so `WebGLRenderer` never compiles our shaders here.
 * This script rebuilds the exact shader strings three would compile — ShaderLib
 * source + our onBeforeCompile injections + resolved #include chunks — and checks:
 *   1. every `#include <name>` resolves to a real THREE.ShaderChunk
 *   2. the result parses as GLSL
 *   3. varyings the fragment stage reads are written by the vertex stage
 *
 * Not a replacement for a driver compile, but it catches the failure modes that
 * actually break a page: typo'd chunk names, unbalanced braces, missing varyings.
 */
import * as THREE from 'three';
import { parser } from '@shaderfrog/glsl-parser';
import { preprocess } from '@shaderfrog/glsl-parser/preprocessor/index.js';
import { createBodyMaterial, createFinMaterial } from '../src/fish/materials.js';
import { patchCaustics, patchKelpSway, patchTentacleSway } from '../src/world/ocean.js';

const failures = [];
const notes = [];
const fail = (msg) => failures.push(msg);

/* ------------------------------------------------------------------ includes */

function resolveIncludes(src, label) {
  let out = src;
  let guard = 0;
  while (/#include <([\w./]+)>/.test(out) && guard++ < 32) {
    out = out.replace(/#include <([\w./]+)>/g, (m, name) => {
      const chunk = THREE.ShaderChunk[name];
      if (typeof chunk !== 'string') {
        fail(`${label}: unknown shader chunk "#include <${name}>"`);
        return '';
      }
      return chunk;
    });
  }
  return out;
}

function checkBalance(src, label) {
  const clean = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
  for (const [open, close, what] of [['{', '}', 'braces'], ['(', ')', 'parens']]) {
    let depth = 0;
    for (const ch of clean) {
      if (ch === open) depth++;
      else if (ch === close) depth--;
      if (depth < 0) { fail(`${label}: unbalanced ${what}`); return; }
    }
    if (depth !== 0) fail(`${label}: unbalanced ${what} (depth ${depth})`);
  }
}

// three compiles one variant per feature set; we check the bare variant (no
// defines) which is the branch that matters for our hand-written injections.
function parseStage(src, label) {
  let branch = src;
  try {
    branch = preprocess(src, { defines: new Map() });
  } catch (err) {
    fail(`${label}: preprocessor failed -> ${err.message}`);
    return;
  }
  checkBalance(branch, label);
  try {
    parser.parse(branch, { quiet: true });
  } catch (err) {
    const line = branch.split('\n')[(err.location?.start?.line ?? 1) - 1] ?? '';
    fail(`${label}: GLSL parse error -> ${err.message}\n      near: ${String(line).trim()}`);
  }
}

/* ---------------------------------------------------------------- varyings */

function declared(src, keyword) {
  const out = new Map();
  const re = new RegExp(`^\\s*(?:flat\\s+)?${keyword}\\s+([\\w]+)\\s+([\\w,\\s]+);`, 'gm');
  let m;
  while ((m = re.exec(src))) {
    const type = m[1];
    for (const name of m[2].split(',').map((s) => s.trim()).filter(Boolean)) out.set(name, type);
  }
  return out;
}

function checkVaryings(vert, frag, label) {
  const vOut = declared(vert, 'varying');
  for (const [name, type] of declared(frag, 'varying')) {
    if (!vOut.has(name)) fail(`${label}: fragment reads varying '${name}' the vertex shader never declares`);
    else if (vOut.get(name) !== type) fail(`${label}: varying '${name}' type mismatch (${vOut.get(name)} vs ${type})`);
  }
}

/* ------------------------------------------------------------------ compile */

function compileLabel(label, base, patch, expect = []) {
  const shader = { uniforms: {}, vertexShader: base.vertexShader, fragmentShader: base.fragmentShader };
  try {
    patch(shader);
  } catch (err) {
    fail(`${label}: onBeforeCompile threw -> ${err.message}`);
    return;
  }
  const vert = resolveIncludes(shader.vertexShader, `${label} (vertex)`);
  const frag = resolveIncludes(shader.fragmentShader, `${label} (fragment)`);
  parseStage(vert, `${label} (vertex)`);
  parseStage(frag, `${label} (fragment)`);
  checkVaryings(vert, frag, label);
  for (const token of expect) {
    if (!vert.includes(token) && !frag.includes(token)) fail(`${label}: expected injected symbol '${token}' missing`);
  }
}

const swim = { freq: 2.1, amp: 0.05, waveLen: 1.05, envPow: 2.2, tail: 0.2, head: 0.02 };
const tempSpecies = {
  id: 'check', length: 0.2, swim, normalScale: 0.5, finStyle: {}, palette: {},
};
const tempUniforms = { uTime: { value: 0 }, uSpeed: { value: 0.3 } };
const stubTex = { map: null, normalMap: null, roughnessMap: null };

compileLabel('body', THREE.ShaderLib.physical, createBodyMaterial(tempSpecies, tempUniforms, stubTex).onBeforeCompile, ['causticLight', 'uFinFlutter', 'objectNormal']);
compileLabel('fin', THREE.ShaderLib.physical, createFinMaterial(tempSpecies, tempUniforms, null).onBeforeCompile, ['causticLight', 'aBaseDist']);

const kelpMat = patchKelpSway(new THREE.MeshStandardMaterial({ vertexColors: true }), { value: 0 });
compileLabel('kelp', THREE.ShaderLib.standard, kelpMat.onBeforeCompile, ['instanceMatrix']);

const tentMat = patchTentacleSway(
  patchCaustics(new THREE.MeshStandardMaterial({ vertexColors: true }), { value: 0 }, 0.75),
  { value: 0 },
);
compileLabel('tentacle', THREE.ShaderLib.standard, tentMat.onBeforeCompile, ['causticLight', 'instanceMatrix']);

const rockMat = patchCaustics(new THREE.MeshStandardMaterial({ color: 0x445566 }), { value: 0 }, 1);
compileLabel('caustic', THREE.ShaderLib.standard, rockMat.onBeforeCompile, ['causticLight', 'vWPos']);

/* ------------------------------------------------------------------- report */

if (notes.length) {
  console.log('notes:');
  for (const n of notes) console.log('  · ' + n);
}
if (failures.length) {
  console.error(`\n${failures.length} shader problem(s):`);
  for (const f of failures) console.error('  ✗ ' + f);
  process.exit(1);
}
console.log('\nSHADERS OK — chunks resolved, GLSL parsed, varyings matched');
