import { Box3, Group, Mesh, MeshStandardMaterial, Vector3 } from 'three';
import { Builder, trs } from '../core/geom';
import { MaterialLibrary } from '../render/materials';
import { makeDepthMaterial } from '../render/fx';
import { RNG, clamp } from '../core/rng';
import { columnGrid, computeLayout, footprintAbove, HeroLayout, HeroProgram, LOBBY_VOID, ringStrips, SLAB_T } from './program';
import { buildLobby, buildSkyLounge, buildTypicalFloor } from './heroInterior';
import { buildBasementPlant, buildFloorMep, buildRoofPlant } from './heroMep';
import * as kit from './kit';

export type LayerName = 'structure' | 'facade' | 'rebar' | 'mep' | 'interior' | 'site';
const LAYERS: LayerName[] = ['structure', 'facade', 'rebar', 'mep', 'interior', 'site'];
export const HERO_PLOT = 72;

export interface HeroResult {
  group: Group;
  layers: Record<LayerName, Group>;
  layout: HeroLayout;
  meshes: Mesh[];
  bounds: Box3;
  dispose(): void;
}

const V = (x: number, y: number, z: number) => new Vector3(x, y, z);

interface Side { ry: number; nx: number; nz: number; dx: number; dz: number; cx: number; cz: number; len: number; }

function sidesOf(w: number, d: number): Side[] {
  return [
    { ry: 0, nx: 0, nz: 1, dx: 1, dz: 0, cx: 0, cz: d / 2, len: w },
    { ry: Math.PI, nx: 0, nz: -1, dx: -1, dz: 0, cx: 0, cz: -d / 2, len: w },
    { ry: Math.PI / 2, nx: 1, nz: 0, dx: 0, dz: -1, cx: w / 2, cz: 0, len: d },
    { ry: -Math.PI / 2, nx: -1, nz: 0, dx: 0, dz: 1, cx: -w / 2, cz: 0, len: d },
  ];
}

// ============================================================ main assembly

export function buildHero(program: HeroProgram, lib: MaterialLibrary, seed: number): HeroResult {
  const layout = computeLayout(program);
  const rng = new RNG(seed);
  const b = new Builder(seed).setUvTiles({
    concrete: 3.0,
    concreteDark: 3.0,
    concreteLight: 3.0,
    slab: 3.0,
    glass: 3.4,
    glassSpandrel: 3.4,
    metal: 2.0,
    metalDark: 2.0,
    marble: 2.4,
    wood: 1.8,
    terrazzo: 2.4,
    paving: 3.2,
    sidewalk: 2.4,
    asphalt: 6.0,
    grass: 3.0,
    dirt: 4.0,
    rust: 0.8,
    rebar: 0.8,
  });

  buildSite(b, layout, rng);
  buildFoundation(b, layout, program);

  for (let i = 0; i < layout.levels.length; i++) {
    const lvl = layout.levels[i];
    buildStructure(b, layout, i);
    buildCoreShell(b, layout, i);
    buildFacade(b, layout, i, program, rng);
    buildRebar(b, layout, i);
    buildFloorMep(b, { layout }, i);
    if (lvl.kind === 'lobby') buildLobby(b, { layout });
    else if (lvl.kind === 'sky') buildSkyLounge(b, { layout });
    else buildTypicalFloor(b, { layout }, i);

    // open terraces at setbacks / podium roof
    const fa = footprintAbove(layout, i);
    if (fa.shrunk) buildTerrace(b, layout, i);
  }

  buildRoof(b, layout);
  buildBasementPlant(b, { layout });
  buildRoofPlant(b, { layout });

  // ------------------------------------------------------------ mesh build
  const layers = {} as Record<LayerName, Group>;
  for (const l of LAYERS) {
    layers[l] = new Group();
    layers[l].name = `hero:${l}`;
  }
  const group = new Group();
  group.name = 'hero';
  for (const l of LAYERS) group.add(layers[l]);

  const meshes: Mesh[] = [];
  const built = b.finalize();
  for (const g of built) {
    const layerName = (LAYERS as string[]).includes(g.group) ? (g.group as LayerName) : 'structure';
    const mat = (lib.hero as Record<string, unknown>)[g.mat] as MeshStandardMaterial | undefined;
    if (!mat) {
      console.warn('[hero] missing material', g.mat);
      continue;
    }
    const mesh = new Mesh(g.geometry, mat);
    mesh.name = `${layerName}:${g.mat}`;
    const isGlass = g.mat.startsWith('glass');
    mesh.castShadow = !isGlass;
    mesh.receiveShadow = true;
    mesh.userData.layer = layerName;
    mesh.userData.mat = g.mat;
    layers[layerName].add(mesh);
    meshes.push(mesh);
  }

  // construction-aware shadow depth pass
  const depth = makeDepthMaterial(new MeshStandardMaterial(), { ruinCut: true, fadeOnBuild: true });
  for (const m of meshes) {
    if (m.castShadow) m.customDepthMaterial = depth;
  }

  const bounds = new Box3(
    new Vector3(-program.width / 2 - 4, -6, -program.depth / 2 - 4),
    new Vector3(program.width / 2 + 4, layout.spireY + 2, program.depth / 2 + 4),
  );

  return {
    group,
    layers,
    layout,
    meshes,
    bounds,
    dispose() {
      for (const m of meshes) m.geometry.dispose();
      depth.dispose();
      group.traverse((o) => {
        if (o instanceof Mesh) o.geometry.dispose();
      });
    },
  };
}

// ============================================================ site & plaza

function buildSite(b: Builder, L: HeroLayout, rng: RNG) {
  const lvl0 = L.levels[0];
  const hw = lvl0.w / 2 + 0.3;
  const hd = lvl0.d / 2 + 0.3;
  const P = HERO_PLOT / 2;
  const o = { group: 'site', born: 0.82, ruin: 1e5 };
  const early = { ...o, born: 0.03 };

  // plaza paving ring around the footprint (the footprint is filled by the slab)
  const strips: [number, number, number, number][] = [
    [0, (P + hd) / 2, P * 2, P - hd],
    [0, -(P + hd) / 2, P * 2, P - hd],
    [(P + hw) / 2, 0, P - hw, hd * 2],
    [-(P + hw) / 2, 0, P - hw, hd * 2],
  ];
  for (const [x, z, w, d] of strips) {
    b.box('paving', w, 0.16, d, x, 0.08, z, o);
  }
  // darker inlay bands across the plaza
  for (let i = 0; i < 5; i++) {
    b.box('concreteDark', 0.5, 0.18, P - hd, (i - 2) * 7.0, 0.085, (P + hd) / 2, o);
  }
  b.box('sidewalk', P * 2 - 8, 0.17, 4.0, 0, 0.085, P - 2.0, { ...o, born: 0.90 });
  b.box('concreteDark', P * 2 - 8, 0.17, 0.3, 0, 0.086, P - 4.1, o);

  // planting beds
  for (const s of [-1, 1]) {
    b.box('dirt', 9.0, 0.34, 4.4, s * (P - 8.0), 0.17, P - 7.4, o);
    b.box('concreteLight', 9.3, 0.4, 4.7, s * (P - 8.0), 0.2, P - 7.4, { ...o, born: 0.84 });
    for (let i = 0; i < 3; i++) {
      kit.tree(b, s * (P - 8.0) - 3.0 + i * 3.0, P - 7.4, rng.range(5.0, 7.4), rng.int(1, 9999), o, false, 0.42);
    }
  }
  // trees along the plaza edges
  for (let i = 0; i < 4; i++) {
    kit.tree(b, -P + 6 + i * 8.0, -P + 6.0, rng.range(5.6, 8.2), rng.int(1, 9999), o, false, 0.1);
    if (i < 3) kit.tree(b, P - 5.0, -P + 12 + i * 8.0, rng.range(5.4, 7.4), rng.int(1, 9999), o, false, 0.1);
  }
  // benches + bollards + bike racks
  for (let i = 0; i < 4; i++) {
    kit.bench(b, -P + 12 + i * 7.0, P - 10.0, Math.PI, o);
    b.box('grass', 3.6, 0.2, 2.4, -P + 12 + i * 7.0, 0.1, P - 8.6, o);
  }
  for (let i = 0; i < 10; i++) {
    kit.bollard(b, -P + 8 + i * 4.0, P - 3.2, o);
  }
  for (let i = 0; i < 5; i++) {
    b.box('metal', 0.08, 0.9, 0.08, -P + 10 + i * 1.1, 0.45, -P + 6.0, o);
    b.box('metal', 0.5, 0.06, 0.06, -P + 10 + i * 1.1, 0.85, -P + 6.0, o);
  }
  // plaza lights
  for (let i = 0; i < 4; i++) {
    kit.streetLamp(b, -P + 10 + i * 12.0, P - 3.0, Math.PI, 5.4, o);
  }
  // flagpoles / signage at the entrance
  for (let i = 0; i < 3; i++) {
    kit.antennaMast(b, -9.0 + i * 9.0, 0.1, hd + 7.5, 7.5, 0.06, { ...o, born: 0.92 });
    b.box('screen', 0.03, 0.8, 1.4, -9.0 + i * 9.0, 6.4, hd + 7.6, o);
  }
  b.box('concreteDark', 5.6, 0.2, 1.2, hd + 3.2, 0.1, 0, { ...o, born: 0.88 });

  // excavation shoring, visible while the pit is open
  const sw = lvl0.w + 0.6, sd = lvl0.d + 0.6;
  b.box('concreteDark', sw, 5.6, 0.5, 0, -2.8, -sd / 2, early);
  b.box('concreteDark', 0.5, 5.6, sd, -sw / 2, -2.8, 0, early);
  b.box('concreteDark', 0.5, 5.6, sd, sw / 2, -2.8, 0, early);
  b.box('concreteDark', sw, 5.6, 0.5, 0, -2.8, sd / 2, early);
  for (let i = 0; i < 6; i++) {
    b.box('steel', sw - 0.4, 0.22, 0.22, 0, -1.0 - i * 0.75, -sd / 2 + 0.28, early);
    b.box('steel', 0.22, 0.22, sd - 0.4, -sw / 2 + 0.28, -1.0 - i * 0.75, 0, early);
  }
  for (let i = 0; i < 7; i++) {
    b.cyl('steel', 0.09, 0.09, 5.4, -sw / 2 + 2 + i * 4.2, -2.8, -sd / 2 + 0.3, early, 6);
  }
}

// ============================================================ substructure

function buildFoundation(b: Builder, L: HeroLayout, p: HeroProgram) {
  const lvl0 = L.levels[0];
  const w = lvl0.w, d = lvl0.d;
  const o = { group: 'structure', born: 0.07, ruin: 1e5 };
  const oWall = { group: 'structure', born: 0.095, ruin: 1e5 };

  // retaining walls / basement walls
  b.box('concreteDark', w + 0.4, 5.4, 0.5, 0, -2.7, -d / 2 - 0.05, oWall);
  b.box('concreteDark', 0.5, 5.4, d + 0.4, -w / 2 - 0.05, -2.7, 0, oWall);
  b.box('concreteDark', 0.5, 5.4, d + 0.4, w / 2 + 0.05, -2.7, 0, oWall);
  b.box('concreteDark', w + 0.4, 1.2, 0.5, 0, -0.6, d / 2 + 0.05, oWall);

  // mat / raft
  b.box('concreteDark', w - 0.7, 0.8, d - 0.7, 0, -4.75, 0, { ...o, born: 0.075 });
  b.box('concreteDark', L.core.w + 2.6, 1.5, L.core.d + 2.6, L.core.x, -4.4, L.core.z, { ...o, born: 0.078 });

  // piles + caps under every ground column
  const grid = columnGrid(w, d, L.core);
  const pilePts: [number, number][] = [...grid.pts];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    pilePts.push([L.core.x + (sx * L.core.w) / 2, L.core.z + (sz * L.core.d) / 2]);
  }
  for (const [x, z] of pilePts) {
    b.cyl('concreteDark', 0.62, 0.62, 11.0, x, -11.0, z, { ...o, born: 0.055 }, 10);
    b.box('concreteDark', 2.3, 1.15, 2.3, x, -4.35, z, { ...o, born: 0.065 });
    b.box('metal', 2.5, 0.1, 2.5, x, -3.75, z, { ...o, born: 0.07 });
  }

  // basement columns
  for (const [x, z] of grid.pts) {
    b.box('concrete', 0.8, 4.1, 0.8, x, -2.5, z, { ...o, born: 0.10 });
  }
  // lift pits
  for (let i = 0; i < 4; i++) {
    const x = -5.4 + i * 3.6;
    b.box('concreteDark', 2.5, 1.9, 2.7, x, -4.2, L.core.z + L.core.d / 2 - 1.35, { ...o, born: 0.09 });
  }
  // grade beams
  for (const [x, z] of grid.pts) {
    b.box('concreteDark', 3.0, 0.6, 0.45, x, -0.45, z, { ...o, born: 0.115 });
  }
  void p;
}

// ============================================================ structure

function buildStructure(b: Builder, L: HeroLayout, i: number) {
  const lvl = L.levels[i];
  const o = { group: 'structure', born: lvl.born, ruin: 1e5 };
  const core = L.core;

  // slab; the mezzanine level is cut open over the double-height lobby
  if (i === 1) {
    for (const st of ringStrips(lvl.w, lvl.d, LOBBY_VOID)) {
      b.box('slab', st.w, SLAB_T, st.d, st.x, lvl.y0 + SLAB_T / 2, st.z, o);
    }
    // upstand edge around the void
    b.box('metal', LOBBY_VOID.x1 - LOBBY_VOID.x0 + 0.3, 0.22, 0.2, 0, lvl.y0 + 0.34, LOBBY_VOID.z1, o);
    b.box('metal', 0.2, 0.22, LOBBY_VOID.z1 - LOBBY_VOID.z0, LOBBY_VOID.x1, lvl.y0 + 0.34, (LOBBY_VOID.z0 + LOBBY_VOID.z1) / 2, o);
    b.box('metal', 0.2, 0.22, LOBBY_VOID.z1 - LOBBY_VOID.z0, LOBBY_VOID.x0, lvl.y0 + 0.34, (LOBBY_VOID.z0 + LOBBY_VOID.z1) / 2, o);
  } else {
    b.box('slab', lvl.w, SLAB_T, lvl.d, 0, lvl.y0 + SLAB_T / 2, 0, o);
  }

  const grid = columnGrid(lvl.w, lvl.d, core);
  const colSize = lvl.y0 < L.height * 0.34 ? 0.9 : lvl.y0 < L.height * 0.66 ? 0.78 : 0.66;
  for (const [x, z] of grid.pts) {
    b.box('concrete', colSize, lvl.h, colSize, x, lvl.y0 + lvl.h / 2, z, o);
  }

  // perimeter band beams (the strong horizontal line at each floor)
  for (const s of sidesOf(lvl.w, lvl.d)) {
    const px = s.cx + s.nx * 0.42;
    const pz = s.cz + s.nz * 0.42;
    b.box('concrete', s.len, 0.62, 0.44, px, lvl.y1 - 0.31 - 0.16, pz, o, s.ry);
  }
  // interior beams on the column lines
  for (const x of grid.xs) {
    b.box('concrete', 0.4, 0.7, lvl.d - 1.6, x, lvl.y1 - 0.35 - 0.16, 0, o);
  }
  for (const z of grid.zs) {
    b.box('concrete', lvl.w - 1.6, 0.7, 0.4, 0, lvl.y1 - 0.35 - 0.16, z, o);
  }
  // outrigger walls mid-plan
  if (i % 6 === 0 && i > 1) {
    for (const s of [-1, 1]) {
      b.box('concrete', 0.45, lvl.h, 5.4, s * (lvl.w / 2 - 5.0), lvl.y0 + lvl.h / 2, core.z - core.d / 2 - 4.0, o);
    }
  }

  // roof slab at the very top
  if (i === L.levels.length - 1) {
    b.box('slab', lvl.w, 0.3, lvl.d, 0, L.roofY + 0.15, 0, { ...o, born: lvl.born + 0.02 });
  }
}

function buildCoreShell(b: Builder, L: HeroLayout, i: number) {
  const lvl = L.levels[i];
  const core = L.core;
  const o = { group: 'structure', born: Math.max(0.045, lvl.born - 0.012), ruin: 1e5 };
  const t = 0.42;
  const y = lvl.y0 + lvl.h / 2;
  const x0 = core.x - core.w / 2, x1 = core.x + core.w / 2;
  const z0 = core.z - core.d / 2, z1 = core.z + core.d / 2;

  // back + side walls
  b.box('concrete', core.w, lvl.h, t, core.x, y, z0, o);
  b.box('concrete', t, lvl.h, core.d, x0, y, core.z, o);
  b.box('concrete', t, lvl.h, core.d, x1, y, core.z, o);

  // front wall with lift door openings
  const doors = [-5.4, -1.8, 1.8, 5.4];
  const openings = doors.map((x) => [x - 0.72, x + 0.72] as [number, number]).sort((a, c) => a[0] - c[0]);
  let cursor = x0;
  for (const [a, c] of openings) {
    if (a > cursor) b.box('concrete', a - cursor, lvl.h, t, (cursor + a) / 2, y, z1, o);
    // lintel above the door
    b.box('concrete', c - a, lvl.h - 2.5, t, (a + c) / 2, lvl.y0 + 2.5 + (lvl.h - 2.5) / 2, z1, o);
    cursor = c;
  }
  if (cursor < x1) b.box('concrete', x1 - cursor, lvl.h, t, (cursor + x1) / 2, y, z1, o);

  // internal partitions
  const zc = core.z + core.d / 2 - 1.35;
  for (let k = 0; k < 3; k++) {
    const x = -3.6 + k * 3.6;
    b.box('concrete', 0.14, lvl.h, 2.7, x, y, zc, { ...o, born: lvl.born + 0.01 });
  }
  b.box('concreteLight', core.w - 0.9, 0.12, 0.14, core.x, y, core.z - core.d / 2 + 3.2, o);
  b.box('concreteLight', 0.14, lvl.h, 2.6, core.x - 3.4, y, core.z - core.d / 2 + 1.2, { ...o, born: lvl.born + 0.01 });
  b.box('concreteLight', 0.14, lvl.h, 2.6, core.x + 3.4, y, core.z - core.d / 2 + 1.2, { ...o, born: lvl.born + 0.01 });
  // stair enclosure
  b.box('concreteLight', 0.14, lvl.h, 4.9, -2.6, y, core.z - core.d / 2 + 2.6, { ...o, born: lvl.born + 0.012 });
  b.box('concreteLight', 0.14, lvl.h, 4.9, 2.6, y, core.z - core.d / 2 + 2.6, { ...o, born: lvl.born + 0.012 });

  // switchback stairs in the two shafts
  for (const sx of [-5.2, 5.2]) {
    kit.switchbackStair(b, sx, core.z - core.d / 2 + 0.4, lvl.y0, 3.6, 3.2, lvl.h, lvl.born + 0.02);
  }

  // lift cars (visible through the section)
  if (i % 7 === 2) {
    for (let k = 0; k < 4; k++) {
      if ((k + i) % 2 === 0) continue;
      kit.elevatorCab(b, -5.4 + k * 3.6, lvl.y0 + 0.3, zc, 2.3, 2.4, 2.6, { group: 'interior', born: lvl.born + 0.02, ruin: 1e5 });
    }
  }
}

// ============================================================ facade

interface FacadeStyle {
  spandrel: number;
  transom: number;
  mullionW: number;
  mullionD: number;
  inset: number;
  finEvery: number;
}

function styleFor(p: HeroProgram): FacadeStyle {
  if (p.facade === 'curtain') return { spandrel: 0.76, transom: 0.10, mullionW: 0.10, mullionD: 0.22, inset: 0.05, finEvery: 0 };
  if (p.facade === 'ribbon') return { spandrel: 1.36, transom: 0.24, mullionW: 0.16, mullionD: 0.28, inset: 0.07, finEvery: 0 };
  return { spandrel: 0.94, transom: 0.12, mullionW: 0.13, mullionD: 0.32, inset: 0.11, finEvery: 2 };
}

function buildFacade(b: Builder, L: HeroLayout, i: number, p: HeroProgram, rng: RNG) {
  const lvl = L.levels[i];
  const born = clamp(lvl.born + 0.042, 0.1, 0.985);
  const o = { group: 'facade', born, ruin: 1e5 };
  const S = styleFor(p);
  const podium = lvl.kind === 'lobby' || lvl.kind === 'mezz';
  const module = lvl.module;
  const baseY = lvl.y0 + SLAB_T;

  for (const s of sidesOf(lvl.w, lvl.d)) {
    const n = Math.max(2, Math.round(s.len / module));
    const mod = s.len / n;
    const px = (t: number, off: number) => s.cx + s.dx * t + s.nx * off;
    const pz = (t: number, off: number) => s.cz + s.dz * t + s.nz * off;

    const spandrelH = podium ? 0.34 : S.spandrel;
    const visionY0 = baseY + spandrelH + S.transom;
    const visionH = Math.max(0.6, lvl.y1 - visionY0 - 0.14);

    for (let k = 0; k < n; k++) {
      const t = -s.len / 2 + (k + 0.5) * mod;
      const rand = rng.next();
      // spandrel / sill band
      if (podium) {
        b.box('metalDark', mod - 0.04, spandrelH, 0.12, px(t, 0.07), baseY + spandrelH / 2, pz(t, 0.07), { ...o, rand }, s.ry);
      } else {
        b.box('glassSpandrel', mod - 0.05, spandrelH, 0.07, px(t, 0.1), baseY + spandrelH / 2, pz(t, 0.1), { ...o, rand }, s.ry);
        b.box('metalDark', mod - 0.02, 0.09, 0.16, px(t, 0.12), baseY + 0.05, pz(t, 0.12), { ...o, rand }, s.ry);
      }
      // vision glass (single quad — the mullion returns give it depth)
      const mat = podium ? 'glassClear' : 'glass';
      b.quad(mat, mod - S.mullionW * 0.72, visionH,
        trs(px(t, S.inset + 0.02), visionY0 + visionH / 2, pz(t, S.inset + 0.02), 0, s.ry, 0), { ...o, rand });
    }

    // vertical mullions
    for (let k = 0; k <= n; k++) {
      const t = -s.len / 2 + k * mod;
      const rand = rng.next();
      b.box('metal', S.mullionW, lvl.y1 - baseY, S.mullionD, px(t, 0.06), (baseY + lvl.y1) / 2, pz(t, 0.06), { ...o, rand }, s.ry);
      if (!podium && S.finEvery > 0 && k % S.finEvery === 0) {
        const d = p.finDepth;
        b.box('metal', 0.09, lvl.y1 - lvl.y0, d, px(t, 0.04 + d / 2), (lvl.y0 + lvl.y1) / 2, pz(t, 0.04 + d / 2), { ...o, rand }, s.ry);
      }
    }

    // horizontal transoms
    b.box('metal', s.len, S.transom, 0.26, s.cx + s.nx * 0.08, visionY0 - S.transom / 2, s.cz + s.nz * 0.08, { ...o, rand: rng.next() }, s.ry);
    b.box('metalDark', s.len, 0.14, 0.22, s.cx + s.nx * 0.05, lvl.y1 - 0.1, s.cz + s.nz * 0.05, { ...o, rand: rng.next() }, s.ry);

    // podium stone piers every ~9m for a grounded base
    if (podium) {
      const piers = Math.max(2, Math.round(s.len / 9));
      for (let k = 0; k <= piers; k++) {
        const t = -s.len / 2 + (k * s.len) / piers;
        b.box('concreteLight', 0.75, lvl.h, 0.55, px(t, 0.16), lvl.y0 + lvl.h / 2, pz(t, 0.16), o, s.ry);
      }
    }
  }

  // corner posts tie the glazing together
  const corners: [number, number][] = [
    [lvl.w / 2, lvl.d / 2], [-lvl.w / 2, lvl.d / 2], [lvl.w / 2, -lvl.d / 2], [-lvl.w / 2, -lvl.d / 2],
  ];
  for (const [x, z] of corners) {
    b.box('metal', 0.24, lvl.y1 - lvl.y0, 0.24, x, (lvl.y0 + lvl.y1) / 2, z, { ...o, rand: rng.next() });
  }

  // ground-floor entrance: portal, canopy, doors, steps
  if (i === 0) buildEntrance(b, L, p, rng);

  // parapet / terrace edge when the floor above steps back
  const fa = footprintAbove(L, i);
  if (fa.shrunk) {
    b.box('metal', lvl.w + 0.3, 0.55, 0.36, 0, lvl.y1 + 0.27, lvl.d / 2, o);
    b.box('metal', lvl.w + 0.3, 0.55, 0.36, 0, lvl.y1 + 0.27, -lvl.d / 2, o);
    b.box('metal', 0.36, 0.55, lvl.d + 0.3, lvl.w / 2, lvl.y1 + 0.27, 0, o);
    b.box('metal', 0.36, 0.55, lvl.d + 0.3, -lvl.w / 2, lvl.y1 + 0.27, 0, o);
  }
}

function buildEntrance(b: Builder, L: HeroLayout, p: HeroProgram, rng: RNG) {
  const lvl = L.levels[0];
  const zf = lvl.d / 2;
  const o = { group: 'facade', born: 0.80, ruin: 1e5 };
  const so = { group: 'structure', born: 0.78, ruin: 1e5 };

  // cantilevered canopy
  b.box('metalDark', 20.0, 0.5, 6.0, 0, 5.4, zf + 2.6, so);
  b.box('metal', 20.4, 0.12, 0.3, 0, 5.12, zf + 5.6, so);
  b.box('metal', 20.4, 0.55, 0.16, 0, 5.42, zf + 5.6, so);
  for (let i = 0; i < 7; i++) {
    b.cyl('lampWarm', 0.16, 0.16, 0.03, -7.5 + i * 2.5, 5.12, zf + 3.4, o, 10);
  }
  for (const x of [-8.6, 8.6]) {
    b.cyl('steel', 0.11, 0.14, 5.3, x, 2.65, zf + 4.6, so, 8);
  }
  // portal frame
  for (const x of [-6.4, 6.4]) {
    b.box('metalBronze', 0.5, 5.2, 0.7, x, 2.6, zf + 0.5, so);
  }
  b.box('metalBronze', 13.3, 0.6, 0.7, 0, 5.2, zf + 0.5, so);

  // revolving doors
  for (const x of [-3.0, 3.0]) {
    b.cyl('metalDark', 1.45, 1.5, 0.06, x, 0.32, zf + 0.55, o, 20);
    b.cyl('metalDark', 1.45, 1.5, 0.06, x, 3.05, zf + 0.55, o, 20);
    b.cyl('glassFrosted', 1.42, 1.42, 2.7, x, 1.68, zf + 0.55, o, 20, true);
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2;
      b.box('glassClear', 0.04, 2.6, 1.4, x + Math.cos(a) * 0.72, 1.68, zf + 0.55 + Math.sin(a) * 0.72, o, a);
    }
    b.cyl('metal', 0.07, 0.07, 2.75, x, 1.68, zf + 0.55, o, 8);
  }
  // swing doors
  for (const x of [-0.9, 0.9]) {
    b.box('glassClear', 1.1, 2.9, 0.05, x, 1.62, zf + 0.5, o);
    b.box('metal', 0.06, 2.9, 0.1, x - 0.55, 1.62, zf + 0.5, o);
    b.box('metal', 0.06, 2.9, 0.1, x + 0.55, 1.62, zf + 0.5, o);
  }
  // entrance steps + tactile paving
  for (let i = 0; i < 2; i++) {
    b.box('concreteLight', 16.0, 0.12, 1.0 + i * 0.4, 0, 0.06 + i * 0.06, zf + 1.6 + i * 0.5, { ...so, born: 0.86 });
  }
  b.box('concreteDark', 16.0, 0.04, 3.2, 0, 0.04, zf + 3.4, { ...so, born: 0.87 });
  void p;
  void rng;
}

function buildTerrace(b: Builder, L: HeroLayout, i: number) {
  const lvl = L.levels[i];
  const next = L.levels[i + 1];
  const o = { group: 'facade', born: next.born + 0.03, ruin: 1e5 };
  const so = { group: 'structure', born: next.born + 0.01, ruin: 1e5 };
  const y = next.y0;
  // deck ring around the smaller level above
  const rw = lvl.w, rd = lvl.d;
  const iw = next.w, id = next.d;
  const strips: [number, number, number, number][] = [
    [0, (rd + id) / 4, rw, (rd - id) / 2],
    [0, -(rd + id) / 4, rw, (rd - id) / 2],
    [(rw + iw) / 4, 0, (rw - iw) / 2, id],
    [-(rw + iw) / 4, 0, (rw - iw) / 2, id],
  ];
  for (const [x, z, w, d] of strips) {
    b.box('slab', w, 0.22, d, x, y + 0.11, z, so);
    b.box('paving', w - 0.2, 0.04, d - 0.2, x, y + 0.24, z, o);
  }
  // glass balustrade
  kit.railing(b, V(-rw / 2 + 0.2, y + 0.24, rd / 2 - 0.2), V(rw / 2 - 0.2, y + 0.24, rd / 2 - 0.2), 1.1, o, true);
  kit.railing(b, V(-rw / 2 + 0.2, y + 0.24, -rd / 2 + 0.2), V(rw / 2 - 0.2, y + 0.24, -rd / 2 + 0.2), 1.1, o, true);
  kit.railing(b, V(-rw / 2 + 0.2, y + 0.24, -rd / 2 + 0.2), V(-rw / 2 + 0.2, y + 0.24, rd / 2 - 0.2), 1.1, o, true);
  kit.railing(b, V(rw / 2 - 0.2, y + 0.24, -rd / 2 + 0.2), V(rw / 2 - 0.2, y + 0.24, rd / 2 - 0.2), 1.1, o, true);
  // planters + lounge
  kit.planter(b, rw / 2 - 3.2, y + 0.24, rd / 2 - 3.2, 2.4, 2.4, 0.6, 120 + i, o);
  kit.planter(b, -rw / 2 + 3.2, y + 0.24, rd / 2 - 3.2, 2.4, 2.4, 0.6, 220 + i, o);
  for (let k = 0; k < 3; k++) {
    kit.loungeChair(b, -rw / 2 + 5.0 + k * 2.4, y + 0.24, -rd / 2 + 5.0, 0, o);
  }
  b.box('grass', rw * 0.3, 0.06, 2.4, 2.0, y + 0.26, -rd / 2 + 3.2, o);
}

// ============================================================ rebar cages

function buildRebar(b: Builder, L: HeroLayout, i: number) {
  const lvl = L.levels[i];
  const born = Math.max(0.04, lvl.born - 0.006);
  const hide = born + 0.035;
  const o = { group: 'rebar', born, ruin: hide };
  const core = L.core;
  const grid = columnGrid(lvl.w, lvl.d, core);
  const colSize = lvl.y0 < L.height * 0.34 ? 0.9 : lvl.y0 < L.height * 0.66 ? 0.78 : 0.66;
  const r = 0.019;
  // tall towers carry far more levels than anyone can inspect up close: thin the cages out
  const detail = clamp(1.45 - L.levels.length / 44, 0.5, 1);

  for (const [x, z] of grid.pts) {
    const half = colSize / 2 - 0.075;
    const ys = lvl.y0 + 0.02;
    const ye = lvl.y1 - 0.02;
    const h = ye - ys;
    const cy = (ys + ye) / 2;
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
      b.cyl('rebar', r, r, h, x + Math.cos(a) * half, cy, z + Math.sin(a) * half, o, 4, true);
    }
    const hoops = Math.max(3, Math.round((h / 1.1) * detail));
    for (let k = 0; k < hoops; k++) {
      const y = ys + (h * (k + 0.5)) / hoops;
      b.torus('rebar', half * 1.32, 0.0105, 8, 3, trs(x, y, z, Math.PI / 2, 0, 0), o);
    }
  }

  // beam cages along the perimeter band
  for (const s of sidesOf(lvl.w, lvl.d)) {
    const y = lvl.y1 - 0.78;
    const px = s.cx + s.nx * 0.42;
    const pz = s.cz + s.nz * 0.42;
    for (const off of [-0.14, 0.14]) {
      b.box('rebar', s.len - 0.4, 0.034, 0.034, px, y + 0.12 + off, pz, o, s.ry);
      b.box('rebar', s.len - 0.4, 0.034, 0.034, px, y - 0.12 + off, pz, o, s.ry);
    }
    const stirrups = Math.max(3, Math.round(s.len / 2.6));
    for (let k = 0; k < stirrups; k++) {
      const t = -s.len / 2 + (k + 0.5) * (s.len / stirrups);
      b.torus('rebar', 0.3, 0.0095, 8, 3, trs(s.cx + s.dx * t + s.nx * 0.42, y, s.cz + s.dz * t + s.nz * 0.42, 0, s.ry + Math.PI / 2, 0), o);
    }
  }

  // slab edge reinforcement — the bars that bend out of broken slabs
  const ySlab = lvl.y0 + SLAB_T * 0.55;
  for (const s of sidesOf(lvl.w - 0.7, lvl.d - 0.7)) {
    const edgeBars = Math.max(3, Math.round(7 * detail));
    for (let k = 0; k < edgeBars; k++) {
      const t = -s.len / 2 + ((k + 0.5) * s.len) / edgeBars;
      b.pipe('rebar', V(s.cx + s.dx * t + s.nx * 0.2, ySlab, s.cz + s.dz * t + s.nz * 0.2), V(s.cx + s.dx * t + s.nx * 0.46, ySlab, s.cz + s.dz * t + s.nz * 0.46), 0.013, 4, o);
    }
  }

  // core wall verticals
  const wallFaces: { x: number; z: number; len: number; axis: 'x' | 'z' }[] = [
    { x: core.x, z: core.z - core.d / 2, len: core.w, axis: 'x' },
    { x: core.x - core.w / 2, z: core.z, len: core.d, axis: 'z' },
    { x: core.x + core.w / 2, z: core.z, len: core.d, axis: 'z' },
  ];
  for (const f of wallFaces) {
    const n = Math.max(4, Math.round(f.len / (0.6 / detail)));
    for (let k = 0; k < n; k++) {
      const t = -f.len / 2 + (k + 0.5) * (f.len / n);
      const px = f.axis === 'x' ? f.x + t : f.x;
      const pz = f.axis === 'x' ? f.z : f.z + t;
      b.cyl('rebar', 0.016, 0.016, lvl.h - 0.04, px, lvl.y0 + lvl.h / 2, pz, o, 3, true);
    }
  }
}

// ============================================================ roof & parapet

function buildRoof(b: Builder, L: HeroLayout) {
  const top = L.levels[L.levels.length - 1];
  const o = { group: 'facade', born: 0.75, ruin: 1e5 };
  const y = L.roofY;
  // parapet
  for (const s of sidesOf(top.w - 0.2, top.d - 0.2)) {
    b.box('concreteLight', s.len, 1.15, 0.34, s.cx - s.nx * 0.06, y + 0.58, s.cz - s.nz * 0.06, o, s.ry);
    b.box('metal', s.len, 0.09, 0.44, s.cx - s.nx * 0.06, y + 1.2, s.cz - s.nz * 0.06, { ...o, born: 0.755 }, s.ry);
  }
  // crown light band
  const crownY = y + 1.28;
  for (const s of sidesOf(top.w + 0.02, top.d + 0.02)) {
    b.box('lampWarm', s.len - 1.2, 0.05, 0.1, s.cx + s.nx * 0.14, crownY, s.cz + s.nz * 0.14, { ...o, born: 0.76 }, s.ry);
  }
  // terrace on the roof edge opposite the plant
  b.box('paving', 10.0, 0.08, 5.0, -top.w / 2 + 6.5, y + 0.36, top.d / 2 - 3.4, { ...o, born: 0.80 });
  kit.loungeChair(b, -top.w / 2 + 4.6, y + 0.4, top.d / 2 - 2.6, Math.PI / 2, { ...o, born: 0.82 });
  kit.loungeChair(b, -top.w / 2 + 8.4, y + 0.4, top.d / 2 - 2.6, -Math.PI / 2, { ...o, born: 0.82 });
  kit.planter(b, -top.w / 2 + 6.5, y + 0.4, top.d / 2 - 1.8, 3.0, 1.2, 0.55, 512, { ...o, born: 0.82 });
}
