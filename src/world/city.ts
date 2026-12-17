import { Box3, Group, Mesh, MeshStandardMaterial, Vector3 } from 'three';
import { Builder } from '../core/geom';
import { RNG, clamp } from '../core/rng';
import { MaterialLibrary } from '../render/materials';
import { HERO_PLOT } from './hero';
import * as kit from './kit';

/**
 * District generator: street grid, sidewalks, street furniture, context
 * buildings, a park block and a distant skyline ring. Everything is merged per
 * material and per city layer.
 */

export const LOT = 76;
export const SIDEWALK = 6;
export const STREET = 22;
export const PITCH = LOT + SIDEWALK * 2 + STREET;

export interface CityOptions {
  seed: number;
  blocks: number;
  density: number;
  lod: 'low' | 'med' | 'high';
}

export interface CityResult {
  group: Group;
  blocks: Group;
  props: Group;
  context: Group;
  skyline: Group;
  meshes: Mesh[];
  heroBlock: { i: number; j: number; x: number; z: number };
  /** world positions of rooftops that can smoke in ruin mode */
  ruinTops: { x: number; y: number; z: number; r: number }[];
  dispose(): void;
}

const V = (x: number, y: number, z: number) => new Vector3(x, y, z);

export function buildCity(opts: CityOptions, lib: MaterialLibrary): CityResult {
  const rng = new RNG(opts.seed);
  const b = new Builder(opts.seed).setUvTiles({
    asphalt: 8.0,
    paving: 3.0,
    sidewalk: 2.6,
    concrete: 3.0,
    concreteLight: 3.0,
    concreteDark: 3.0,
    glass: 4.0,
    glassSpandrel: 3.0,
    metal: 2.0,
    metalDark: 2.0,
    wood: 1.6,
    grass: 3.4,
    dirt: 4.0,
    rubble: 3.0,
  });
  const n = opts.blocks;
  const halfSpan = ((n - 1) / 2) * PITCH;
  const edge = halfSpan + LOT / 2 + SIDEWALK + STREET / 2;
  const heroBlock = { i: Math.floor((n - 1) / 2), j: Math.floor((n - 1) / 2), x: 0, z: 0 };
  const ruinTops: { x: number; y: number; z: number; r: number }[] = [];

  // ---------------------------------------------------------------- ground
  const groundSize = 2400;
  b.box('asphalt', groundSize, 0.3, groundSize, 0, -0.15, 0, { group: 'props', born: 0, ruin: 1e5 });

  // far horizon plate (fog blending)
  b.box('dirt', groundSize * 1.4, 0.1, groundSize * 1.4, 0, -0.36, 0, { group: 'props', born: 0, ruin: 1e5 });

  // ---------------------------------------------------------------- blocks
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const bx = (i - (n - 1) / 2) * PITCH;
      const bz = (j - (n - 1) / 2) * PITCH;
      const isHero = i === heroBlock.i && j === heroBlock.j;
      const isPark = !isHero && ((i === 0 && j === n - 1) || (i === n - 1 && j === 0) || (n >= 5 && i === n - 2 && j === 1));
      buildBlock(b, lib, opts, rng, bx, bz, i, j, isHero, isPark, ruinTops);
    }
  }

  // ---------------------------------------------------------------- streets
  buildStreets(b, opts, rng, n, halfSpan);

  // ------------------------------------------------------------- skyline ring
  buildSkyline(b, opts, rng, edge + 90, ruinTops);

  const built = b.finalize();
  const group = new Group();
  group.name = 'city';
  const blocks = new Group();
  const props = new Group();
  const context = new Group();
  const skyline = new Group();
  const byLayer: Record<string, Group> = { blocks, props, context, skyline };
  for (const g of Object.values(byLayer)) group.add(g);

  const meshes: Mesh[] = [];
  for (const g of built) {
    const layer = byLayer[g.group] ?? context;
    const mat = ((layer === props ? lib.prop : lib.context) as unknown as Record<string, MeshStandardMaterial>)[g.mat];
    if (!mat) {
      console.warn('[city] missing material', g.mat);
      continue;
    }
    const mesh = new Mesh(g.geometry, mat);
    mesh.name = `${g.group}:${g.mat}`;
    mesh.castShadow = !g.mat.startsWith('glass');
    mesh.receiveShadow = true;
    mesh.userData.layer = g.group;
    layer.add(mesh);
    meshes.push(mesh);
  }

  return {
    group,
    blocks,
    props,
    context,
    skyline,
    meshes,
    heroBlock,
    ruinTops,
    dispose() {
      for (const m of meshes) m.geometry.dispose();
      group.clear();
    },
  };
}

// ============================================================ block content

function buildBlock(
  b: Builder, lib: MaterialLibrary, opts: CityOptions, rng: RNG,
  bx: number, bz: number, i: number, j: number,
  isHero: boolean, isPark: boolean,
  ruinTops: { x: number; y: number; z: number; r: number }[],
) {
  const half = LOT / 2;
  const sidewalkY = 0.15;

  // sidewalk slab under the whole block
  b.box('sidewalk', LOT + SIDEWALK * 2, 0.3, LOT + SIDEWALK * 2, bx, sidewalkY - 0.15, bz, { group: 'props', born: 0, ruin: 1e5 });
  // curb
  const curbW = LOT + SIDEWALK * 2;
  for (const s of [-1, 1]) {
    b.box('curb', curbW + 0.3, 0.34, 0.34, bx, 0.17, bz + (s * curbW) / 2, { group: 'props', born: 0, ruin: 1e5 });
    b.box('curb', 0.34, 0.34, curbW + 0.3, bx + (s * curbW) / 2, 0.17, bz, { group: 'props', born: 0, ruin: 1e5 });
  }

  if (isHero) {
    // the tower's own site; leave the lot clear for the hero geometry
    return;
  }

  // lot surface: paving / plaza / grass
  const surf = isPark ? 'grass' : rng.chance(0.35) ? 'paving' : 'concreteLight';
  b.box(surf, LOT, 0.08, LOT, bx, sidewalkY + 0.01, bz, { group: 'props', born: 0, ruin: 1e5 });

  if (isPark) {
    buildPark(b, rng, bx, bz, LOT);
    return;
  }

  // street furniture on the sidewalk ring
  const lots = subdivide(rng, bx, bz, half - 2.5, opts.density);
  for (const l of lots) {
    const distFromCenter = Math.hypot(l.x, l.z) / (PITCH * opts.blocks * 0.5);
    const towerBias = clamp(1 - distFromCenter * 1.15, 0, 1);
    const floors = Math.round(
      rng.range(4, 12) + towerBias * rng.range(10, 46) * (0.55 + opts.density * 0.55),
    );
    const floorH = rng.range(3.5, 4.3);
    const style = pickStyle(rng, towerBias);
    buildContextBuilding(b, rng, l.x, l.z, l.w, l.d, floors, floorH, style, opts.lod, sidewalkY, ruinTops);
  }

  // sidewalk trees + lamps on the block perimeter
  for (let k = 0; k < 5; k++) {
    const t = -half + 7 + k * ((LOT - 14) / 4);
    if (rng.chance(0.8)) kit.tree(b, bx + t, bz + half + SIDEWALK / 2, rng.range(4.5, 7.5), rng.int(1, 9999), { group: 'props', born: 0, ruin: 1e5 }, rng.chance(0.2), sidewalkY);
    if (rng.chance(0.7)) kit.tree(b, bx + t, bz - half - SIDEWALK / 2, rng.range(4.5, 7.5), rng.int(1, 9999), { group: 'props', born: 0, ruin: 1e5 }, rng.chance(0.2), sidewalkY);
    if (rng.chance(0.55)) kit.tree(b, bx + half + SIDEWALK / 2, bz + t, rng.range(4.5, 7.0), rng.int(1, 9999), { group: 'props', born: 0, ruin: 1e5 }, rng.chance(0.2), sidewalkY);
  }
  for (let k = 0; k < 3; k++) {
    const t = -half + 12 + k * ((LOT - 24) / 2);
    kit.streetLamp(b, bx + t, bz + half + SIDEWALK * 0.7, Math.PI, 7.6, { group: 'props', born: 0, ruin: 1e5 });
  }
  if (rng.chance(0.5)) kit.busShelter(b, bx - half + 8, bz - half - 3.4, 0, { group: 'props', born: 0, ruin: 1e5 });
  if (rng.chance(0.6)) kit.trashBin(b, bx + half + 2.4, bz + 8, { group: 'props', born: 0, ruin: 1e5 });
  if (rng.chance(0.4)) kit.hydrant(b, bx + half + 2.2, bz - 10, { group: 'props', born: 0, ruin: 1e5 });
  for (let k = 0; k < 4; k++) {
    if (rng.chance(0.5)) kit.bench(b, bx - half + 10 + rng.range(0, LOT - 20), bz + half + 2.4, Math.PI, { group: 'props', born: 0, ruin: 1e5 });
  }
  for (let k = 0; k < 3; k++) {
    kit.planter(b, bx - half + 8 + rng.range(0, LOT - 16), sidewalkY, bz + half + 3.0, 2.2, 1.6, 0.5, rng.int(1, 9999), { group: 'props', born: 0, ruin: 1e5 });
  }
}

interface Lot { x: number; z: number; w: number; d: number; }

function subdivide(rng: RNG, bx: number, bz: number, half: number, density: number): Lot[] {
  const r = rng.next();
  const gap = 3.2;
  const out: Lot[] = [];
  if (r < 0.30) {
    out.push({ x: bx, z: bz, w: half * 2 - 4, d: half * 2 - 4 });
  } else if (r < 0.68) {
    const split = rng.range(0.38, 0.62);
    const w = half * 2 - 4;
    const w1 = w * split - gap / 2;
    const w2 = w * (1 - split) - gap / 2;
    out.push({ x: bx - (w / 2 - w1 / 2), z: bz, w: w1, d: half * 2 - 4 });
    out.push({ x: bx + (w / 2 - w2 / 2), z: bz, w: w2, d: half * 2 - 4 });
  } else if (r < 0.88) {
    const w = half * 2 - 4;
    const d = half * 2 - 4;
    const d1 = d * 0.42 - gap / 2;
    const d2 = d * 0.58 - gap / 2;
    out.push({ x: bx, z: bz - (d / 2 - d1 / 2), w, d: d1 });
    out.push({ x: bx, z: bz + (d / 2 - d2 / 2), w, d: d2 });
  } else {
    const w = (half * 2 - 4 - gap) / 2;
    const d = (half * 2 - 4 - gap) / 2;
    for (let sx = -1; sx <= 1; sx += 2) for (let sz = -1; sz <= 1; sz += 2) {
      out.push({ x: bx + sx * (w / 2 + gap / 2), z: bz + sz * (d / 2 + gap / 2), w, d });
    }
  }
  // density culls a few lots
  return out.filter((_, k) => k === 0 || rng.chance(0.25 + density * 0.75));
}

type Style = 'glass' | 'punched' | 'concrete' | 'residential' | 'deco';

function pickStyle(rng: RNG, towerBias: number): Style {
  if (towerBias > 0.55) {
    return rng.weighted<Style>([['glass', 5], ['concrete', 2], ['residential', 2], ['punched', 1]]);
  }
  return rng.weighted<Style>([['punched', 3], ['concrete', 3], ['residential', 3], ['glass', 2], ['deco', 2]]);
}

/**
 * Context building: readable massing, floor bands, a real base with shopfronts,
 * and rooftop plant. Detail scales with the LOD setting.
 */
function buildContextBuilding(
  b: Builder, rng: RNG, x: number, z: number, w: number, d: number,
  floors: number, floorH: number, style: Style, lod: CityOptions['lod'],
  baseY: number, ruinTops: { x: number; y: number; z: number; r: number }[],
) {
  const h = floors * floorH;
  const ruinY = h * rng.range(0.25, 0.92);
  const o = { group: 'context', born: 0, ruin: ruinY };
  const oProps = { group: 'props', born: 0, ruin: ruinY };
  const detail = lod === 'low' ? 0 : lod === 'med' ? 1 : 2;
  const seed = rng.int(1, 99999);

  // massing: optional setback tower on a podium
  const podiumFloors = floors > 14 ? rng.int(1, 3) : 0;
  const towerW = podiumFloors ? w * rng.range(0.62, 0.82) : w;
  const towerD = podiumFloors ? d * rng.range(0.62, 0.85) : d;
  const podiumH = podiumFloors * floorH * 1.15;

  if (podiumFloors) {
    buildMass(b, rng, x, z, w, d, 0, podiumH, baseY, 0, style, o, oProps, detail, seed, ruinY);
  }
  buildMass(
    b, rng, x, z, towerW, towerD,
    podiumFloors ? podiumH : 0, h, baseY, podiumFloors ? Math.max(1, Math.round(podiumH / floorH)) : floors,
    style, o, oProps, detail, seed, ruinY,
  );

  // crown / roof plant
  const ry = h;
  b.box('concreteDark', towerW * 0.9, 0.6, towerD * 0.9, x, baseY + ry + 0.3, z, o);
  kit.acUnit(b, x - towerW * 0.2, baseY + ry + 0.6, z - towerD * 0.15, 3.2, 2.4, 1.4, oProps);
  kit.acUnit(b, x + towerW * 0.22, baseY + ry + 0.6, z + towerD * 0.2, 2.4, 2.0, 1.2, oProps);
  b.box('concreteLight', towerW * 0.45, 2.6, towerD * 0.35, x + towerW * 0.15, baseY + ry + 1.9, z - towerD * 0.2, oProps);
  if (rng.chance(0.45)) kit.waterTank(b, x - towerW * 0.24, baseY + ry + 0.6, z + towerD * 0.24, 1.5, 2.4, oProps);
  if (floors > 16 && rng.chance(0.5)) kit.antennaMast(b, x + towerW * 0.3, baseY + ry, z - towerD * 0.3, rng.range(6, 15), 0.14, oProps);

  // street-level retail
  const glassH = 3.4;
  for (const s of sidesOf(w, d)) {
    b.box('glassClear', s.len - 1.4, glassH, 0.06, x + s.cx + s.nx * 0.1, baseY + glassH / 2 + 0.15, z + s.cz + s.nz * 0.1, o, s.ry);
    b.box('metalDark', s.len - 1.2, 0.24, 0.3, x + s.cx + s.nx * 0.12, baseY + glassH + 0.3, z + s.cz + s.nz * 0.12, o, s.ry);
  }
  // entrance canopy
  b.box('metalDark', 7.4, 0.3, 3.2, x, baseY + 3.9, z + d / 2 + 1.4, o);
  for (const sx of [-1, 1]) b.box('metal', 0.14, 3.7, 0.14, x + sx * 3.2, baseY + 1.95, z + d / 2 + 2.7, o);
  b.box('glassClear', 3.2, 2.6, 0.08, x, baseY + 1.4, z + d / 2 + 0.06, o);

  ruinTops.push({ x, y: baseY + h, z, r: Math.max(w, d) * 0.6 });
}

function buildMass(
  b: Builder, rng: RNG, x: number, z: number, w: number, d: number,
  y0: number, y1: number, baseY: number, startFloor: number, style: Style,
  o: { group: string; born: number; ruin: number }, oProps: { group: string; born: number; ruin: number },
  detail: number, seed: number, ruinY: number,
) {
  const h = y1 - y0;
  if (h <= 0.2) return;
  const floorH = h / Math.max(1, Math.round(h / 3.9));
  const nFloors = Math.max(1, Math.round(h / floorH));
  const yBase = baseY + y0;
  const coreMat = style === 'glass' ? 'concreteDark' : style === 'punched' ? 'concreteLight' : 'concrete';

  // solid body (opaque core so the facade reads as a skin)
  b.box(coreMat, w - 0.5, h, d - 0.5, x, yBase + h / 2, z, o);

  // floor bands + glazing per floor
  for (let f = 0; f < nFloors; f++) {
    const fy = yBase + f * floorH;
    const bandH = style === 'punched' ? 0.22 : style === 'glass' ? 0.85 : 0.5;
    const sillH = style === 'punched' ? 0.85 : style === 'residential' ? 0.25 : 0.2;
    const glassH = floorH - bandH - sillH - 0.14;

    for (const s of sidesOf(w, d)) {
      const bankY = fy + 0.14 + bandH;
      const px = x + s.cx + s.nx * 0.02;
      const pz = z + s.cz + s.nz * 0.02;
      if (glassH > 0.4) {
        const glassMat = style === 'residential' ? 'glass' : style === 'deco' ? 'glassSpandrel' : 'glass';
        b.box(glassMat, s.len - 0.7, glassH, 0.06, px + s.nx * 0.29, bankY + glassH / 2, pz + s.nz * 0.29, o, s.ry);
      }
      // spandrel band at each slab
      b.box(style === 'glass' ? 'glassSpandrel' : 'concreteLight', s.len - 0.5, bandH, 0.16, px + s.nx * 0.32, fy + 0.07 + bandH / 2, pz + s.nz * 0.32, o, s.ry);
      // sill
      if (sillH > 0.15) {
        b.box(coreMat, s.len - 0.5, sillH, 0.2, px + s.nx * 0.32, bankY + glassH + sillH / 2, pz + s.nz * 0.32, o, s.ry);
      }
      // mullions
      if (detail > 0) {
        const spacing = style === 'glass' ? 2.4 : 3.0;
        const n = Math.max(1, Math.round(s.len / spacing));
        for (let k = 1; k < n; k++) {
          const t = -s.len / 2 + (k * s.len) / n;
          b.box('metal', 0.08, glassH, 0.2, x + s.cx + s.dx * t + s.nx * 0.34, bankY + glassH / 2, z + s.cz + s.dz * t + s.nz * 0.34, o, s.ry);
        }
      }
      // balconies for residential
      if (style === 'residential' && detail > 0 && f % 2 === 0) {
        b.box('concreteLight', s.len * 0.55, 0.16, 1.3, px + s.nx * 0.9, fy + 0.5, pz + s.nz * 0.9, o, s.ry);
        b.box('glassFrosted', s.len * 0.55, 1.0, 0.03, px + s.nx * 1.5, fy + 1.1, pz + s.nz * 1.5, o, s.ry);
      }
      // corner piers
      if (detail > 1 && style !== 'glass') {
        for (const sign of [-1, 1]) {
          b.box(coreMat, 0.6, floorH, 0.6, x + s.cx + s.dx * sign * (s.len / 2) + s.nx * 0.16, fy + floorH / 2, z + s.cz + s.dz * sign * (s.len / 2) + s.nz * 0.16, o);
        }
      }
    }
    // occasional mechanical floor louvres
    if (detail > 0 && f > 3 && f % 7 === 0) {
      for (const s of sidesOf(w, d)) {
        for (let k = 0; k < 5; k++) {
          b.box('metalDark', s.len - 1.2, 0.1, 0.18, x + s.cx + s.nx * 0.42, fy + 0.5 + k * 0.16, z + s.cz + s.nz * 0.42, o, s.ry);
        }
      }
    }
  }

  // parapet + cornice
  for (const s of sidesOf(w, d)) {
    b.box('concreteLight', s.len + 0.4, 0.9, 0.34, x + s.cx + s.nx * 0.05, yBase + h + 0.45, z + s.cz + s.nz * 0.05, o, s.ry);
    b.box('metal', s.len + 0.6, 0.12, 0.5, x + s.cx + s.nx * 0.05, yBase + h + 0.94, z + s.cz + s.nz * 0.05, o, s.ry);
  }
  // vertical accent fins on modern glass towers
  if (style === 'glass' && detail > 1) {
    for (const s of sidesOf(w, d)) {
      const n = Math.max(3, Math.round(s.len / 5.2));
      for (let k = 0; k <= n; k++) {
        const t = -s.len / 2 + (k * s.len) / n;
        b.box('metal', 0.12, h, 0.7, x + s.cx + s.dx * t + s.nx * 0.42, yBase + h / 2, z + s.cz + s.dz * t + s.nz * 0.42, o, s.ry);
      }
    }
  }
  void startFloor; void rng; void seed; void ruinY;
}

function sidesOf(w: number, d: number) {
  return [
    { ry: 0, nx: 0, nz: 1, dx: 1, dz: 0, cx: 0, cz: d / 2, len: w },
    { ry: Math.PI, nx: 0, nz: -1, dx: -1, dz: 0, cx: 0, cz: -d / 2, len: w },
    { ry: Math.PI / 2, nx: 1, nz: 0, dx: 0, dz: -1, cx: w / 2, cz: 0, len: d },
    { ry: -Math.PI / 2, nx: -1, nz: 0, dx: 0, dz: 1, cx: -w / 2, cz: 0, len: d },
  ];
}

// ============================================================ park

function buildPark(b: Builder, rng: RNG, bx: number, bz: number, size: number) {
  const half = size / 2 - 4;
  const o = { group: 'props', born: 0, ruin: 1e5 };
  // pond
  b.box('water', 14, 0.3, 9, bx - 6, 0.1, bz + 10, o);
  b.box('concreteLight', 15, 0.42, 10, bx - 6, 0.16, bz + 10, o);
  // paths
  for (const [px, pz, pw, pd] of [
    [bx, bz, 3.6, size - 10],
    [bx, bz + 2, size - 10, 3.2],
  ] as const) {
    b.box('paving', pw, 0.08, pd, px, 0.24, pz, o);
  }
  // lawn mounds
  for (let i = 0; i < 5; i++) {
    const gx = bx + rng.range(-half, half);
    const gz = bz + rng.range(-half, half);
    b.box('grass', rng.range(6, 14), 0.22, rng.range(6, 12), gx, 0.2, gz, o);
  }
  for (let i = 0; i < 22; i++) {
    const tx = bx + rng.range(-half, half);
    const tz = bz + rng.range(-half, half);
    if (Math.hypot(tx - bx, tz - bz + 2) < 4) continue;
    kit.tree(b, tx, tz, rng.range(5.0, 10.0), rng.int(1, 99999), o, rng.chance(0.15), 0.22);
  }
  for (let i = 0; i < 4; i++) {
    kit.bench(b, bx - 10 + i * 7, bz - 6 + (i % 2) * 3, i % 2 ? 0 : Math.PI, o);
  }
  for (let i = 0; i < 5; i++) {
    kit.streetLamp(b, bx + rng.range(-half, half), bz + rng.range(-half, half), rng.range(0, 6.28), 4.6, o);
  }
  for (let i = 0; i < 6; i++) {
    kit.planter(b, bx + rng.range(-half, half), 0.22, bz + rng.range(-half, half), 2.4, 2.4, 0.6, rng.int(1, 999), o);
  }
}

// ============================================================ streets

function buildStreets(b: Builder, opts: CityOptions, rng: RNG, n: number, halfSpan: number) {
  const o = { group: 'props', born: 0, ruin: 1e5 };
  const inner = halfSpan + LOT / 2 + SIDEWALK;
  const roadHalf = STREET / 2;
  const cityHalf = inner + STREET;

  // street surface between sidewalks
  for (let i = 0; i < n; i++) {
    const cx = (i - (n - 1) / 2) * PITCH;
    // north-south
    b.box('asphalt', STREET, 0.06, cityHalf * 2, cx, 0.03, 0, o);
    // east-west
    b.box('asphalt', cityHalf * 2, 0.06, STREET, 0, 0.03, cx, o);
  }

  // lane markings + crosswalks
  for (let i = 0; i < n; i++) {
    const cx = (i - (n - 1) / 2) * PITCH;
    for (let t = -cityHalf + 10; t < cityHalf - 10; t += 8) {
      b.box('roadMark', 0.16, 0.012, 3.4, cx, 0.065, t, o);
      b.box('roadMark', 3.4, 0.012, 0.16, t, 0.065, cx, o);
    }
    // crosswalks at each intersection
    for (let j = 0; j < n; j++) {
      const cz = (j - (n - 1) / 2) * PITCH;
      const off = LOT / 2 + SIDEWALK + 3.4;
      for (let k = -3; k <= 3; k++) {
        b.box('roadMark', 0.55, 0.012, 3.0, cx + k * 1.05, 0.066, cz + off, o);
        b.box('roadMark', 0.55, 0.012, 3.0, cx + k * 1.05, 0.066, cz - off, o);
        b.box('roadMark', 3.0, 0.012, 0.55, cx + off, 0.066, cz + k * 1.05, o);
        b.box('roadMark', 3.0, 0.012, 0.55, cx - off, 0.066, cz + k * 1.05, o);
      }
      // traffic lights on two corners
      kit.trafficLight(b, cx + roadHalf + 1.2, cz + roadHalf + 1.2, Math.PI * 0.75, o);
      kit.trafficLight(b, cx - roadHalf - 1.2, cz - roadHalf - 1.2, -Math.PI * 0.25, o);
    }
  }

  // parked cars along the curbs
  const paints = ['carPaintA', 'carPaintB', 'carPaintC'];
  for (let i = 0; i < n; i++) {
    const cx = (i - (n - 1) / 2) * PITCH;
    for (let j = 0; j < n; j++) {
      const cz = (j - (n - 1) / 2) * PITCH;
      for (let k = 0; k < 3; k++) {
        if (!rng.chance(0.5)) continue;
        const side = rng.chance(0.5) ? 1 : -1;
        kit.car(b, cx + roadHalf - 1.6, cz + (rng.range(-20, 20)), side > 0 ? Math.PI / 2 : -Math.PI / 2, rng.pick(paints), rng.int(1, 9999), o);
      }
      for (let k = 0; k < 2; k++) {
        if (!rng.chance(0.45)) continue;
        const side = rng.chance(0.5) ? 1 : -1;
        kit.car(b, cx + rng.range(-20, 20), cz + roadHalf - 1.6, side > 0 ? Math.PI : 0, rng.pick(paints), rng.int(1, 9999), o);
      }
    }
  }
  void opts;
}

// ============================================================ skyline

function buildSkyline(
  b: Builder, opts: CityOptions, rng: RNG, radius: number,
  ruinTops: { x: number; y: number; z: number; r: number }[],
) {
  const o = { group: 'skyline', born: 0, ruin: 1e5 };
  const count = 34 + opts.blocks * 4;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + rng.range(-0.05, 0.05);
    const r = radius + rng.range(-70, 210);
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const h = rng.range(26, 150) * (0.55 + opts.density * 0.6);
    const w = rng.range(16, 38);
    const d = rng.range(16, 34);
    const ruinY = h * rng.range(0.2, 0.85);
    const oo = { ...o, ruin: ruinY };
    // stacked massing for a readable silhouette
    const tiers = rng.int(1, 3);
    let cy = 0;
    for (let t = 0; t < tiers; t++) {
      const th = h * (t === tiers - 1 ? 0.55 : 0.28);
      const tw = w * (1 - t * 0.16);
      const td = d * (1 - t * 0.16);
      b.box('concreteDark', tw, th, td, x, cy + th / 2, z, oo);
      // glazing bands
      const bands = Math.max(3, Math.round(th / 4.2));
      for (let k = 0; k < bands; k++) {
        const by = cy + (k + 0.5) * (th / bands);
        for (const s of sidesOf(tw, td)) {
          b.box(rng.chance(0.25) ? 'glassSpandrel' : 'glass', s.len * 0.94, th / bands * 0.55, 0.05, x + s.cx + s.nx * 0.03, by, z + s.cz + s.nz * 0.03, { ...oo, rand: 0.3 + rng.next() * 0.7 }, s.ry);
        }
      }
      cy += th;
      if (t < tiers - 1) {
        b.box('metalDark', tw + 1.4, 0.5, td + 1.4, x, cy, z, oo);
      }
    }
    if (rng.chance(0.4)) {
      kit.antennaMast(b, x, cy, z, rng.range(8, 28), 0.18, oo);
    }
    ruinTops.push({ x, y: cy, z, r: Math.max(w, d) * 0.5 });
  }
}
