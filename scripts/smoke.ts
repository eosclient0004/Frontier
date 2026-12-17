/**
 * Headless generator smoke test.
 *
 * Shims just enough of the canvas API for the procedural texture bakery, then
 * runs the full hero / city / ruin / crane builders across a matrix of programs
 * and validates the merged geometry (finite positions, sane tri counts, all
 * material keys resolved).
 */
import { Mesh, Vector3 } from 'three';

// ------------------------------------------------------------------ DOM shim
function makeCtx() {
  return {
    createImageData: (w: number, h: number) => ({
      data: new Uint8ClampedArray(w * h * 4),
      width: w,
      height: h,
    }),
    putImageData: () => {},
    createRadialGradient: () => ({ addColorStop: () => {} }),
    fillRect: () => {},
    fillStyle: '',
  };
}
function makeCanvas() {
  return {
    width: 0,
    height: 0,
    style: {},
    getContext: () => makeCtx(),
    addEventListener: () => {},
    removeEventListener: () => {},
  };
}
(globalThis as unknown as { document: unknown }).document = {
  createElement: () => makeCanvas(),
  createElementNS: () => makeCanvas(),
};
(globalThis as unknown as { self: unknown }).self = globalThis;

const { MaterialLibrary } = await import('../src/render/materials');
const { buildHero } = await import('../src/world/hero');
const { buildCity } = await import('../src/world/city');
const { RuinLayer } = await import('../src/world/ruin');
const { ConstructionLayer } = await import('../src/world/site');
const { initialState } = await import('../src/state');

const t0 = performance.now();
const lib = new MaterialLibrary();
console.log(`materials + textures: ${(performance.now() - t0).toFixed(0)}ms`);

function validate(name: string, meshes: Mesh[], expectMaxTris = 6_000_000) {
  let tris = 0;
  let verts = 0;
  let bad = 0;
  let voidMat = 0;
  for (const m of meshes) {
    const g = m.geometry;
    const pos = g.attributes.position;
    verts += pos.count;
    tris += (g.index ? g.index.count : pos.count) / 3;
    if (!m.material) voidMat++;
    const arr = pos.array as Float32Array;
    for (let i = 0; i < arr.length; i++) {
      if (!Number.isFinite(arr[i])) { bad++; break; }
    }
    for (const a of ['aCenter', 'aRand', 'aBorn', 'aRuin']) {
      if (!g.attributes[a]) { bad++; break; }
    }
  }
  const status = bad === 0 && voidMat === 0 && tris > 0 && tris < expectMaxTris ? 'OK ' : 'FAIL';
  console.log(
    `${status} ${name.padEnd(34)} meshes=${String(meshes.length).padStart(3)} tris=${(tris / 1000).toFixed(0).padStart(5)}k verts=${(verts / 1000).toFixed(0).padStart(5)}k bad=${bad} noMat=${voidMat}`,
  );
  if (status === 'FAIL') process.exitCode = 1;
  return tris;
}

// ---------------------------------------------------------------- hero matrix
const st = initialState();
const programs = [
  { ...st.program, facade: 'fin' as const, floors: 24 },
  { ...st.program, facade: 'curtain' as const, floors: 34, width: 44, depth: 36 },
  { ...st.program, facade: 'ribbon' as const, floors: 12, podium: false, lounge: false },
  { ...st.program, facade: 'fin' as const, floors: 52, width: 50, depth: 42 },
  { ...st.program, facade: 'curtain' as const, floors: 8, width: 24, depth: 20, podium: false },
];
let heroTris = 0;
let lastHero: ReturnType<typeof buildHero> | null = null;
for (const p of programs) {
  const t = performance.now();
  const hero = buildHero(p, lib, 20261217);
  const dt = performance.now() - t;
  heroTris = validate(`hero ${p.facade} f${p.floors} ${p.width}x${p.depth}`, hero.meshes);
  if (p.floors === 24) {
    const byLayer: Record<string, number> = {};
    for (const m of hero.meshes) {
      const g = m.geometry;
      const t = (g.index ? g.index.count : g.attributes.position.count) / 3;
      const k = String(m.userData.layer);
      byLayer[k] = (byLayer[k] ?? 0) + t;
    }
    console.log('     layer tris: ' + Object.entries(byLayer).map(([k, v]) => `${k}=${(v / 1000).toFixed(0)}k`).join(' '));
  }
  console.log(`     layout height=${hero.layout.height.toFixed(1)}m penthouse=${hero.layout.penthouseY.toFixed(1)}m built in ${dt.toFixed(0)}ms layers=${Object.keys(hero.layers).length}`);
  if (lastHero) lastHero.dispose();
  lastHero = hero;
}

// ---------------------------------------------------------------- city matrix
for (const blocks of [5]) {
  for (const lod of ['med'] as const) {
    const t = performance.now();
    const city = buildCity({ ...st.city, blocks, lod }, lib);
    const dt = performance.now() - t;
    validate(`city ${blocks}x${blocks} ${lod}`, city.meshes, 9_000_000);
    console.log(`     context groups=${city.context.children.length} props=${city.props.children.length} skyline=${city.skyline.children.length} built in ${dt.toFixed(0)}ms`);
    city.dispose();
  }
}

// ------------------------------------------------------------- ruin + crane
if (lastHero) {
  const t = performance.now();
  const ruin = new RuinLayer(lib, lastHero.layout, 460, 20261217);
  const meshes: Mesh[] = [];
  ruin.group.traverse((o) => { if (o instanceof Mesh) meshes.push(o); });
  validate('ruin dressing', meshes, 3_000_000);
  ruin.setMode('ruin', 0.65, { fire: true, ash: true, flora: true });
  ruin.update(0.016, 1.2, new Vector3(40, 20, 40), 0.65);
  console.log(`     ruin built in ${(performance.now() - t).toFixed(0)}ms`);

  const t2 = performance.now();
  const crane = new ConstructionLayer(lib, lastHero.layout, 4242);
  const cmeshes: Mesh[] = [];
  crane.group.traverse((o) => { if (o instanceof Mesh) cmeshes.push(o); });
  validate('construction + cranes', cmeshes, 2_000_000);
  for (const p of [0.05, 0.2, 0.45, 0.7, 0.95]) crane.update(p, 3.0, lastHero.layout);
  console.log(`     construction built in ${(performance.now() - t2).toFixed(0)}ms`);

  crane.dispose();
  ruin.dispose();
  lastHero.dispose();
}

console.log(`\ntotal ${(performance.now() - t0).toFixed(0)}ms`);
