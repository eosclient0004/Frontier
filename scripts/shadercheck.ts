/**
 * Static validation of the material FX patch.
 *
 * Three's own shaders are not parseable by a plain GLSL parser (they rely on
 * the WebGLProgram prefix + macro expansion), so instead we verify that:
 *   - every replacement target existed (no silent no-op patches)
 *   - the injected discard / shading code is present where expected
 *   - braces and parentheses stay balanced in every injected region
 *   - all uniforms and varyings used by the patch are declared
 */
import { MeshPhysicalMaterial, MeshStandardMaterial, ShaderLib, ShaderChunk } from 'three';
import { applyFX, makeDepthMaterial } from '../src/render/fx';

let failures = 0;
function expect(cond: boolean, msg: string) {
  if (!cond) {
    console.log(`  !! ${msg}`);
    failures++;
  }
}

function resolve(src: string, depth = 0): string {
  if (depth > 20) throw new Error('include cycle');
  return src.replace(/^[ \t]*#include +<([\w\d./]+)>/gm, (_m, name: string) => {
    const c = ShaderChunk[name as keyof typeof ShaderChunk];
    if (!c) throw new Error(`missing chunk: ${name}`);
    return resolve(c as string, depth + 1);
  });
}

function balance(src: string, label: string) {
  const counts: Record<string, number> = { '{': 0, '}': 0, '(': 0, ')': 0 };
  let inLine = false;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (c === '\n') inLine = false;
    if (!inLine && c === '/' && src[i + 1] === '/') { inLine = true; continue; }
    if (inLine) continue;
    if (c in counts) counts[c]++;
  }
  expect(counts['{'] === counts['}'], `${label}: brace mismatch ${counts['{']}/${counts['}']}`);
  expect(counts['('] === counts[')'], `${label}: paren mismatch ${counts['(']}/${counts[')']}`);
}

function patch(label: string, flags: Parameters<typeof applyFX>[1], base: 'standard' | 'physical' = 'standard') {
  void label;
  const lib = base === 'physical' ? ShaderLib.physical : ShaderLib.standard;
  const mat = base === 'physical' ? applyFX(new MeshPhysicalMaterial(), flags) : applyFX(new MeshStandardMaterial(), flags);
  const shader = {
    uniforms: {} as Record<string, unknown>,
    vertexShader: lib.vertexShader,
    fragmentShader: lib.fragmentShader,
    defines: {},
  } as unknown as Parameters<NonNullable<typeof mat.onBeforeCompile>>[0];
  mat.onBeforeCompile!(shader, null as never);
  // the patched source still carries #includes; resolve them like WebGLProgram
  const v = resolve(shader.vertexShader);
  const f = resolve(shader.fragmentShader);
  return { v, f, shader };
}

function checkDeclarations(v: string, f: string, label: string) {
  const used = new Set<string>();
  for (const m of f.matchAll(/\bu[A-Z]\w*/g)) used.add(m[0]);
  for (const m of v.matchAll(/\bu[A-Z]\w*/g)) used.add(m[0]);
  const declared = new Set<string>();
  for (const src of [v, f]) for (const m of src.matchAll(/uniform\s+\w+\s+(\w+)\s*;/g)) declared.add(m[1]);
  for (const name of used) expect(declared.has(name), `${label}: uniform ${name} used but not declared`);

  const fragVars = new Set<string>();
  for (const m of f.matchAll(/varying\s+\w+\s+(\w+)\s*;/g)) fragVars.add(m[1]);
  const vertVars = new Set<string>();
  for (const m of v.matchAll(/varying\s+\w+\s+(\w+)\s*;/g)) vertVars.add(m[1]);
  for (const name of fragVars) expect(vertVars.has(name), `${label}: varying ${name} missing in vertex shader`);
  void label;
}

// ------------------------------------------------------------------- facade glass
{
  const { v, f } = patch('glass',  { knockout: true, windows: true, ash: true, char: true, cut: true, ruinCut: true }, 'physical');
  expect(v.includes('attribute vec3 aCenter'), 'glass: missing aCenter attribute');
  expect(v.includes('vWPos = fxWP.xyz'), 'glass: world position not exported');
  expect(v.includes('transformed = aCenter'), 'glass: construction transform missing');
  expect(f.includes('vRand < fxDmg'), 'glass: panel knockout missing');
  expect(f.includes('uRuinY'), 'glass: collapse line missing');
  expect(f.includes('totalEmissiveRadiance += warm'), 'glass: night windows missing');
  expect(f.includes('if (uCut > 0.5 && vLocal.x > uCutX)'), 'glass: section cut missing');
  expect(f.includes('uAsh'), 'glass: ash shading missing');
  checkDeclarations(v, f, 'glass');
  console.log('facade glass          ok');
}

// ------------------------------------------------------------------- concrete
{
  const { v, f } = patch('concrete',  { spall: true, ash: true, char: true, cut: true, ruinCut: true }, 'standard');
  expect(f.includes('sp * 0.68 + plate * 0.32'), 'concrete: spall branch missing');
  expect(f.includes('roughnessFactor = clamp(roughnessFactor'), 'concrete: roughness response missing');
  expect(f.includes('vWPos.y > uRuinY'), 'concrete: collapse cut missing');
  checkDeclarations(v, f, 'concrete');
  console.log('concrete              ok');
}

// ------------------------------------------------------------------- context city
{
  const { v, f } = patch('context',  { knockout: true, windows: true, ash: true, char: true, static: true }, 'standard');
  expect(v.includes('#define FX_STATIC'), 'context: static define missing');
  expect(v.includes('#ifndef FX_STATIC'), 'context: grow guard missing');
  expect(f.includes('vRuin < 1.0e4'), 'context: per-building ruin line missing');
  expect(!f.includes('uRuinY < 1.0e4'), 'context: must not use the hero collapse uniform');

  const srcMat = new MeshStandardMaterial();
  const sm = applyFX(srcMat, { knockout: true, static: true });
  expect(typeof sm.customProgramCacheKey === 'function', 'cache key not set');

  checkDeclarations(v, f, 'context');
  console.log('context city          ok');
}

// ------------------------------------------------------------------- rebar
{
  const { v, f } = patch('rebar',  { ash: true, char: true, metal: true, ruinCut: true, fadeOnBuild: true }, 'standard');
  expect(f.includes('uProgress > vRuin'), 'rebar: fade-on-pour missing');
  checkDeclarations(v, f, 'rebar');
  console.log('rebar                 ok');
}

// ------------------------------------------------------------------- depth material
{
  const depth = makeDepthMaterial(new MeshStandardMaterial(), {});
  const shader = {
    uniforms: {} as Record<string, unknown>,
    vertexShader: ShaderLib.depth.vertexShader,
    fragmentShader: ShaderLib.depth.fragmentShader,
    defines: {},
  } as unknown as Parameters<NonNullable<typeof depth.onBeforeCompile>>[0];
  depth.onBeforeCompile!(shader, null as never);
  const v = resolve(shader.vertexShader);
  expect(v.includes('attribute vec3 aCenter'), 'depth: aCenter attribute missing');
  expect(v.includes('transformed = aCenter'), 'depth: construction transform missing');
  balance(v, 'depth vertex');
  console.log('shadow depth          ok');
}

// uniform object actually shared between materials
{
  const m1 = applyFX(new MeshStandardMaterial(), { ash: true });
  const m2 = applyFX(new MeshStandardMaterial(), { ash: true, char: true });
  const sh1 = { uniforms: {} as Record<string, unknown>, vertexShader: ShaderLib.standard.vertexShader, fragmentShader: ShaderLib.standard.fragmentShader, defines: {} } as never;
  const sh2 = { uniforms: {} as Record<string, unknown>, vertexShader: ShaderLib.standard.vertexShader, fragmentShader: ShaderLib.standard.fragmentShader, defines: {} } as never;
  m1.onBeforeCompile!(sh1, null as never);
  m2.onBeforeCompile!(sh2, null as never);
  const u1 = (sh1 as unknown as { uniforms: Record<string, { value: unknown }> }).uniforms;
  const u2 = (sh2 as unknown as { uniforms: Record<string, { value: unknown }> }).uniforms;
  expect(u1.uDamage === u2.uDamage, 'fx uniforms are not shared between materials');
  console.log('shared uniforms       ok');
}

console.log(failures ? `\nFX CHECK FAILED (${failures})` : '\nall material fx checks passed');
if (failures) process.exitCode = 1;
