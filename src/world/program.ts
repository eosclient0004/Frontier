import { clamp } from '../core/rng';

/** User-facing tower program. */
export interface HeroProgram {
  floors: number;
  width: number;
  depth: number;
  facade: 'fin' | 'curtain' | 'ribbon';
  finDepth: number;
  podium: boolean;
  lounge: boolean;
  tint: number;
  seed: number;
}

export type LevelKind = 'lobby' | 'mezz' | 'typical' | 'sky' | 'mech';

export interface Level {
  index: number;
  y0: number;
  y1: number;
  h: number;
  w: number;
  d: number;
  kind: LevelKind;
  /** facade module width in metres for this level */
  module: number;
  /** construction progress at which the level's structure is poured */
  born: number;
}

export interface CoreRect {
  x: number;
  z: number;
  w: number;
  d: number;
}

export interface HeroLayout {
  program: HeroProgram;
  levels: Level[];
  height: number;
  roofY: number;
  penthouseY: number;
  spireY: number;
  core: CoreRect;
  podiumTop: number;
  towerTop: number;
  setback1: number;
  setback2: number;
  slab: number;
  /** progress at which ground-breaking + foundation happen */
  bornSite: number;
  bornRoof: number;
}

/** Void over the double-height lobby, cut through the mezzanine slab. */
export const LOBBY_VOID = { x0: -11, x1: 11, z0: 8.6, z1: 15.5 };

export const CORE_W = 15.2;
export const CORE_D = 11.4;
export const SLAB_T = 0.28;

export function computeLayout(p: HeroProgram): HeroLayout {
  const floors = clamp(p.floors, 6, 64);
  const lobbyH = 8.4;
  const mezzH = 4.2;
  const typicalH = 3.9;
  const skyH = 6.6;

  const setback1 = Math.max(6, Math.round(floors * 0.56));
  const setback2 = Math.max(setback1 + 4, Math.round(floors * 0.82));

  const levels: Level[] = [];
  let y = 0;
  for (let i = 0; i < floors; i++) {
    let h: number;
    let kind: LevelKind = 'typical';
    if (i === 0) { h = lobbyH; kind = 'lobby'; }
    else if (i === 1) { h = mezzH; kind = 'mezz'; }
    else if (i === floors - 1) { h = p.lounge ? skyH : 4.3; kind = p.lounge ? 'sky' : 'typical'; }
    else h = typicalH;

    let w = p.width;
    let d = p.depth;
    if (i >= setback2) { w -= 3.6; d -= 3.6; }
    else if (i >= setback1) { w -= 1.8; d -= 1.8; }
    if (i < 2 && p.podium) { w += 14; d += 14; }

    const module = kind === 'lobby' ? 2.4 : p.facade === 'ribbon' ? 1.8 : 1.55;

    levels.push({ index: i, y0: y, y1: y + h, h, w, d, kind, module, born: 0 });
    y += h;
  }

  const height = y;
  const roofY = height;
  const penthouseY = roofY + 8.0;
  const spireY = penthouseY + (p.lounge ? 20 : 15);

  // construction schedule: podium early, tower climbing, roof late
  const bornSite = 0.025;
  const towerStart = 0.17;
  const towerEnd = 0.70;
  for (const l of levels) {
    const t = l.index === 0 ? 0 : (l.index - 1) / Math.max(1, floors - 2);
    l.born = l.index === 0
      ? 0.155
      : l.index === 1
        ? 0.185
        : towerStart + (towerEnd - towerStart) * t;
  }

  return {
    program: p,
    levels,
    height,
    roofY,
    penthouseY,
    spireY,
    core: { x: 0, z: -0.6, w: CORE_W, d: CORE_D },
    podiumTop: levels[1].y1,
    towerTop: height,
    setback1,
    setback2,
    slab: SLAB_T,
    bornSite,
    bornRoof: 0.735,
  };
}

export function levelAtHeight(layout: HeroLayout, y: number): Level {
  for (const l of layout.levels) if (y >= l.y0 && y < l.y1) return l;
  return layout.levels[layout.levels.length - 1];
}

/** Footprint of the level above (for roof parapets / terraces). */
export function footprintAbove(layout: HeroLayout, i: number) {
  const cur = layout.levels[i];
  const next = layout.levels[i + 1];
  return {
    w: next ? next.w : cur.w,
    d: next ? next.d : cur.d,
    shrunk: next ? next.w < cur.w - 0.01 || next.d < cur.d - 0.01 : false,
  };
}

/** Structural column grid for a given footprint, excluding the core. */
export function columnGrid(w: number, d: number, core: CoreRect): { xs: number[]; zs: number[]; pts: [number, number][] } {
  const nx = Math.max(2, Math.round(w / 9.2));
  const nz = Math.max(2, Math.round(d / 9.2));
  const inset = 0.95;
  const xs: number[] = [];
  const zs: number[] = [];
  for (let i = 0; i < nx; i++) xs.push(-w / 2 + inset + (i * (w - inset * 2)) / (nx - 1));
  for (let i = 0; i < nz; i++) zs.push(-d / 2 + inset + (i * (d - inset * 2)) / (nz - 1));

  const pts: [number, number][] = [];
  const inCore = (x: number, z: number) =>
    Math.abs(x - core.x) < core.w / 2 + 0.55 && Math.abs(z - core.z) < core.d / 2 + 0.55;
  for (const x of xs) for (const z of zs) {
    if (inCore(x, z)) continue;
    pts.push([x, z]);
  }
  // interior columns flanking the core keep long spans out of the lobby
  const flanks: [number, number][] = [
    [core.x - core.w / 2 - 0.85, core.z - core.d / 4],
    [core.x + core.w / 2 + 0.85, core.z - core.d / 4],
    [core.x - core.w / 2 - 0.85, core.z + core.d / 3],
    [core.x + core.w / 2 + 0.85, core.z + core.d / 3],
  ];
  for (const f of flanks) {
    if (Math.abs(f[0]) < w / 2 - 1.4 && Math.abs(f[1]) < d / 2 - 1.4) {
      if (!pts.some((p) => Math.hypot(p[0] - f[0], p[1] - f[1]) < 2.0)) pts.push(f);
    }
  }
  return { xs, zs, pts };
}

/** Split a rectangular slab into four strips around a rectangular void. */
export function ringStrips(w: number, d: number, hole: { x0: number; x1: number; z0: number; z1: number }) {
  const out: { x: number; z: number; w: number; d: number }[] = [];
  const push = (x0: number, x1: number, z0: number, z1: number) => {
    if (x1 - x0 > 0.02 && z1 - z0 > 0.02) {
      out.push({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, w: x1 - x0, d: z1 - z0 });
    }
  };
  const { x0, x1, z0, z1 } = hole;
  push(-w / 2, w / 2, -d / 2, z0);
  push(-w / 2, w / 2, z1, d / 2);
  push(-w / 2, x0, z0, z1);
  push(x1, w / 2, z0, z1);
  return out;
}
