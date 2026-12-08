// Headless smoke test: geometry, textures, behaviour, shader injection.
// Run with: node scripts/smoke.mjs
import * as THREE from 'three';
import { SPECIES_ORDER, SPECIES_DEFS, buildSpeciesGeometry } from '../src/fish/species.js';
import { createFish, getSpeciesTextures } from '../src/fish/fish.js';
import { FishAgent, SPECIES_TUNING } from '../src/behavior/behaviors.js';

let failures = 0;
const ok = (cond, msg) => {
  if (cond) console.log('  ✓', msg);
  else { failures++; console.log('  ✗', msg); }
};
const finite = (arr) => {
  for (let i = 0; i < arr.length; i++) if (!Number.isFinite(arr[i])) return false;
  return true;
};

console.log('\n— geometry ————————————————————————————————');
for (const id of SPECIES_ORDER) {
  const built = buildSpeciesGeometry(id);
  const shape = built.shape;
  // sample the parametric body for a sanity bounding box
  const box = new THREE.Box3();
  let bad = false;
  for (let i = 0; i <= 60; i++) {
    for (let j = 0; j <= 24; j++) {
      const p = shape.section(i / 60, (j / 24) * Math.PI * 2);
      if (!Number.isFinite(p.x) || !Number.isFinite(p.y) || !Number.isFinite(p.z)) bad = true;
      box.expandByPoint(p);
    }
  }
  const depth = box.max.y - box.min.y;
  const width = (box.max.z - box.min.z);
  const len = box.max.x - box.min.x;
  ok(!bad, `${id}: body surface finite`);
  ok(Math.abs(len - 1) < 0.02, `${id}: standard length normalised (${len.toFixed(3)})`);
  ok(depth > 0.2 && depth < 0.75, `${id}: depth ${depth.toFixed(3)} L`);
  ok(width > 0.02 && width < 0.5, `${id}: width ${width.toFixed(3)} L`);
  const dw = depth / Math.max(width, 1e-3);
  ok(id === 'puffer' ? dw > 1.0 && dw < 1.4 : dw > 1.2, `${id}: body proportions (D/W ${dw.toFixed(2)})`);

  // fin geometry attributes
  const allFins = [built.caudalGeo, ...built.verticals.map((v) => v.geo), ...built.paired.map((p) => p.geo)];
  let finOk = true;
  for (const g of allFins) {
    const pos = g.attributes.position.array;
    if (!finite(pos)) finOk = false;
    if (!g.attributes.aT || !g.attributes.aBasePos || !g.attributes.aBaseDist) finOk = false;
    g.computeBoundingSphere();
    if (!g.boundingSphere || !Number.isFinite(g.boundingSphere.radius)) finOk = false;
  }
  ok(finOk, `${id}: ${allFins.length} fins finite with swim attributes`);
}

console.log('\n— textures ————————————————————————————————');
const t0 = performance.now();
for (const id of SPECIES_ORDER) {
  const a = performance.now();
  const tex = getSpeciesTextures(id);
  const ms = Math.round(performance.now() - a);
  const img = tex.body.map.image;
  const d = img.data;
  // variance of albedo (must not be a flat colour) + alpha/opacity checks
  let min = 255, max = 0, sum = 0;
  for (let i = 0; i < d.length; i += 4 * 37) {
    const l = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
    min = Math.min(min, l); max = Math.max(max, l); sum += l;
  }
  const avg = sum / (d.length / (4 * 37));
  const finKeys = Object.keys(tex.fins);
  const finAlphaOk = finKeys.every((k) => {
    const fd = tex.fins[k].image.data;
    let transparent = 0;
    for (let i = 3; i < fd.length; i += 4 * 23) if (fd[i] < 200) transparent++;
    return transparent > 0;
  });
  ok(max - min > 20, `${id}: albedo has structure (range ${Math.round(max - min)}, avg ${Math.round(avg)}) [${ms}ms]`);
  ok(tex.body.normalMap.image.width === 1024, `${id}: normal map generated`);
  ok(finKeys.length >= 4 && finAlphaOk, `${id}: ${finKeys.length} fin membranes with soft alpha`);
}
console.log(`  total texture build ${Math.round(performance.now() - t0)}ms`);

console.log('\n— shader injection ————————————————————————');
{
  const time = { value: 0 };
  const fish = createFish('clownfish', time);
  const mat = fish.bodyMaterial;
  const shader = {
    uniforms: {},
    vertexShader: '#include <beginnormal_vertex>\n#include <begin_vertex>\n#include <fog_vertex>',
    fragmentShader: '#include <opaque_fragment>',
  };
  mat.onBeforeCompile(shader);
  ok(/aT/.test(shader.vertexShader) && /uAmp/.test(shader.vertexShader), 'body vertex shader has swim attributes');
  ok(/uFlare/.test(shader.vertexShader) && /aBasePos/.test(shader.vertexShader), 'flare uniform wired');
  ok(/causticLight/.test(shader.fragmentShader), 'caustic lighting injected');
  ok(shader.uniforms.uTime === time, 'shared time uniform bound');
  ok(fish.fins.caudal && fish.fins.dorsal && fish.fins.anal, 'unpaired fins present');
  ok(fish.flaps.length >= 4, 'paired fins on pivots');
  ok(fish.eyes.length === 2, 'two eyes');
}

console.log('\n— puffer spines / inflation ————————————————');
{
  const time = { value: 0 };
  const puffer = createFish('puffer', time);
  ok(puffer.spines && puffer.spines.mesh.count > 100, `spines instanced (${puffer.spines?.mesh.count})`);
  puffer.setTargets({ inflate: 1 });
  for (let i = 0; i < 60; i++) puffer.update(1 / 60, { speed: 0.2 });
  ok(puffer.bodyGroup.scale.y > 1.3, `inflates (Y ${puffer.bodyGroup.scale.y.toFixed(2)})`);
  ok(puffer.bodyGroup.scale.z > 1.3, `inflates (Z ${puffer.bodyGroup.scale.z.toFixed(2)})`);
}

console.log('\n— behaviour simulation ————————————————————');
{
  const time = { value: 0 };
  const bounds = { minX: -11, maxX: 11, minY: -2.05, maxY: 6.6, minZ: -8.5, maxZ: 8.5 };
  const fish = {};
  const agents = [];
  const ocean = { rocks: [{ position: new THREE.Vector3(-4, -3, 2) }] };
  const ctx = {
    bounds, agents, ocean,
    anemone: { position: new THREE.Vector3(-5, -2.8, 1.8), radius: 1.7 },
    camera: { position: new THREE.Vector3(8, 3, 10) },
    threat: new THREE.Vector3(0, 1, 0),
    prey: null,
    onBubble: () => {},
  };
  for (const id of SPECIES_ORDER) {
    fish[id] = createFish(id, time);
    const a = new FishAgent(fish[id], ctx);
    agents.push(a);
  }
  const seen = {};
  let nan = false;
  let outOfBounds = 0;
  for (let step = 0; step < 60 * 90; step++) {
    const dt = 1 / 60;
    time.value += dt;
    for (const a of agents) {
      a.update(dt, ctx);
      seen[a.state] = (seen[a.state] || 0) + 1;
      if (!Number.isFinite(a.pos.x) || !Number.isFinite(a.pos.y) || !Number.isFinite(a.pos.z) ||
          !Number.isFinite(a.forward.x) || !Number.isFinite(a.roll)) nan = true;
      if (a.pos.x < bounds.minX - 0.01 || a.pos.x > bounds.maxX + 0.01 ||
          a.pos.y < bounds.minY - 0.01 || a.pos.y > bounds.maxY + 0.01 ||
          a.pos.z < bounds.minZ - 0.01 || a.pos.z > bounds.maxZ + 0.01) outOfBounds++;
    }
  }
  ok(!nan, 'no NaN after 90 s of simulation');
  ok(outOfBounds === 0, 'all agents stayed inside the tank');
  ok(Object.keys(seen).length >= 8, `state machine visited ${Object.keys(seen).length} states`);
  console.log('   states:', Object.entries(seen).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}:${(v / 60).toFixed(1)}s`).join(' '));
  ok(seen.hover > 0 && seen.cruise > 0, 'clownfish hover + cruise observed');
  ok((seen.graze || 0) > 0, 'yellow tang grazing observed');
  ok((seen.display || 0) > 0 || (seen.gulp || 0) > 0, 'betta display/gulp observed');
  ok((seen.blow || 0) > 0 || (seen.curious || 0) > 0, 'puffer blowing/curious observed');
  ok((seen.burst || 0) > 0, 'mahi burst observed');

  // triggers: evaluate at peak of the response
  for (const a of agents) {
    ctx.threat.set(a.pos.x + 2, a.pos.y, a.pos.z);
    a.trigger(ctx);
  }
  let peakInflate = 0, peakFlare = 0;
  for (let i = 0; i < 60 * 8; i++) {
    for (const a of agents) a.update(1 / 60, ctx);
    peakInflate = Math.max(peakInflate, agents.find((a) => a.id === 'puffer').inflate);
    peakFlare = Math.max(peakFlare, agents.find((a) => a.id === 'betta').flare);
  }
  ok(peakInflate > 0.9, `puffer inflation trigger works (peak ${peakInflate.toFixed(2)})`);
  ok(peakFlare > 0.9, `betta flare trigger works (peak ${peakFlare.toFixed(2)})`);
}

console.log(`\n${failures === 0 ? 'ALL CHECKS PASSED' : failures + ' CHECK(S) FAILED'}\n`);
process.exit(failures ? 1 : 0);
