import { Builder, trs } from '../core/geom';
import { RNG, clamp } from '../core/rng';
import { HeroLayout, LOBBY_VOID, ringStrips } from './program';
import * as kit from './kit';
import { Vector3 } from 'three';

const V = (x: number, y: number, z: number) => new Vector3(x, y, z);

export interface InteriorCtx {
  layout: HeroLayout;
}

/**
 * Lobby fit-out: double-height volume with reception, feature wall, escalators,
 * security line, seating clusters and a suspended ring chandelier.
 */
export function buildLobby(b: Builder, ctx: InteriorCtx) {
  const L = ctx.layout;
  const lvl = L.levels[0];
  const core = L.core;
  const frontZ = core.z + core.d / 2;
  const edgeZ = lvl.d / 2;
  const born = 0.80;
  const o = { group: 'interior', born, ruin: 1e5 };
  const pod = { group: 'structure', born: 0.80 };

  // polished terrazzo floor over the structural slab
  b.box('terrazzo', lvl.w - 1.2, 0.03, lvl.d - 1.2, 0, 0.30, 0, { ...pod, born: 0.70 });
  // inlay bands
  for (const z of [-6, 4, 12]) {
    b.box('marble', lvl.w - 6, 0.012, 0.6, 0, 0.322, z, { ...pod, born: 0.71 });
  }

  // reception + backlit feature wall, offset to one side of the entrance
  kit.receptionDesk(b, -6.5, 0.31, frontZ + 3.2, 6.4, o);
  for (let i = 0; i < 9; i++) {
    b.box('metalBronze', 0.09, 3.3, 0.26, -10.6 + i * 0.55, 1.95, frontZ + 0.75, o);
  }
  // brand mark on the feature wall
  b.box('lampWarm', 2.6, 0.12, 0.06, -6.5, 2.7, frontZ + 0.62, o);

  // seating clusters in the tall volume
  for (let c = 0; c < 3; c++) {
    const z = frontZ + 6.5 + c * 4.4;
    kit.sofa(b, 7.2, 0.31, z, Math.PI / 2 + 0.06 * c, 2.2, o);
    kit.sofa(b, 10.4, 0.31, z, -Math.PI / 2 + 0.06 * c, 2.2, o);
    kit.coffeeTable(b, 8.8, 0.31, z, o);
    b.box('concreteLight', 4.6, 0.02, 3.2, 8.8, 0.325, z, o);
  }
  kit.sofa(b, -11.5, 0.31, frontZ + 7.0, 0, 2.6, o);
  kit.coffeeTable(b, -11.5, 0.31, frontZ + 8.5, o);
  kit.planter(b, -11.5, 0.31, frontZ + 4.0, 2.2, 2.2, 0.55, 77, o);
  kit.planter(b, 12.5, 0.31, frontZ + 3.0, 1.8, 1.8, 0.5, 91, o);

  // security line: turnstiles between lobby and lift bank
  for (let i = 0; i < 3; i++) {
    kit.turnstile(b, -3.6 + i * 2.4, 0.31, frontZ + 1.4, o);
  }
  b.box('metal', 0.16, 1.15, 7.4, -4.9, 0.9, frontZ + 1.4, o);
  b.box('metal', 0.16, 1.15, 7.4, 4.9, 0.9, frontZ + 1.4, o);
  b.box('glassFrosted', 0.06, 1.1, 7.2, -4.82, 0.9, frontZ + 1.4, o);

  // feature stair rising through the double-height void to the mezzanine
  kit.switchbackStair(b, 3.0, 8.75, 0.30, 5.6, 4.6, 8.05, 0.84, { group: 'interior', ruin: 1e5 });
  // stone plinth + railings around the stair
  b.box('marble', 6.4, 0.3, 6.3, 3.0, 0.45, 11.6, { ...o, born: 0.83 });
  kit.railing(b, V(-0.0, 0.6, 8.7), V(-0.0, 0.6, 14.2), 1.05, o, true);
  b.box('lampWarm', 6.0, 0.03, 0.06, 3.0, 4.1, 14.4, o);

  // balustrade around the mezzanine void
  const mezz = L.levels[1];
  const vy = mezz.y0 + 0.31;
  kit.railing(b, V(LOBBY_VOID.x0, vy, LOBBY_VOID.z1), V(LOBBY_VOID.x1, vy, LOBBY_VOID.z1), 1.1, o, true);
  kit.railing(b, V(LOBBY_VOID.x0, vy, LOBBY_VOID.z0), V(LOBBY_VOID.x1, vy, LOBBY_VOID.z0), 1.1, o, true);
  kit.railing(b, V(LOBBY_VOID.x0, vy, LOBBY_VOID.z0), V(LOBBY_VOID.x0, vy, LOBBY_VOID.z1), 1.1, o, true);
  kit.railing(b, V(LOBBY_VOID.x1, vy, LOBBY_VOID.z0), V(LOBBY_VOID.x1, vy, LOBBY_VOID.z1), 1.1, o, true);
  // cafe seating
  for (let i = 0; i < 3; i++) {
    kit.loungeChair(b, -4.2 + i * 2.6, mezz.y0 + 0.36, 18.0, 0.3, o);
    kit.coffeeTable(b, -4.2 + i * 2.6, mezz.y0 + 0.36, 16.8, o);
  }

  // ceilings: coffered soffit with coves, open over the mezzanine void
  const ceilY = 7.9;
  for (const st of ringStrips(lvl.w - 2.4, lvl.d - 2.4, LOBBY_VOID)) {
    b.box('ceiling', st.w, 0.10, st.d, st.x, ceilY, st.z, { ...o, born: 0.88 });
  }
  for (let i = 0; i < 5; i++) {
    const z = -14 + i * 7.4;
    b.box('metalDark', lvl.w - 4.0, 0.16, 0.22, 0, ceilY - 0.22, z, o);
  }
  for (let i = 0; i < 4; i++) {
    kit.lightCove(b, -lvl.w / 2 + 4.5, -12 + i * 8.5, lvl.w / 2 - 4.5, -12 + i * 8.5, ceilY - 0.1, o, true);
  }
  for (let i = 0; i < 16; i++) {
    const x = -lvl.w / 2 + 5 + (i % 4) * 9.5;
    const z = -12 + Math.floor(i / 4) * 9.2;
    kit.downlight(b, x, ceilY - 0.06, z, o, i % 3 === 0);
  }
  for (let i = 0; i < 3; i++) {
    kit.pendant(b, -6.5 + i * 4.4, ceilY, frontZ + 6.0, 3.2, 0.75, o);
  }

  // suspended ring sculpture above reception
  const ringY = 5.4;
  for (let i = 0; i < 3; i++) {
    b.torus('metalBronze', 2.2 - i * 0.55, 0.05, 40, 6, trs(-6.5, ringY + i * 0.55, frontZ + 3.2, Math.PI / 2 + i * 0.3, 0, i * 0.2), o);
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      b.cyl('metalDark', 0.006, 0.006, ringY + 3.5 - ringY, -6.5 + Math.cos(a) * (2.2 - i * 0.55), (ringY + 3.5 + ringY + i * 0.55) / 2, frontZ + 3.2 + Math.sin(a) * (2.2 - i * 0.55), o, 4);
    }
  }

  // lift lobby finishes on the ground floor
  buildLiftLobby(b, ctx, 0);
}

/** Stone-clad lift lobby on any floor, with ceiling cove and floor inlay. */
export function buildLiftLobby(b: Builder, ctx: InteriorCtx, levelIndex: number) {
  const L = ctx.layout;
  const lvl = L.levels[levelIndex];
  const core = L.core;
  const z0 = core.z + core.d / 2;
  const born = clamp(lvl.born + 0.075, 0, 0.98);
  const o = { group: 'interior', born, ruin: 1e5 };
  const depth = 2.9;
  const y = lvl.y0 + 0.30;

  // stone wall panels either side of the lift bank
  for (const s of [-1, 1]) {
    for (let i = 0; i < 2; i++) {
      b.box('marble', 0.06, 3.2, 2.0, s * (core.w / 2 + 0.02), y + 1.6, z0 + depth - 1.2 - i * 2.1, o);
    }
  }
  // ceiling soffit + cove
  b.box('plaster', core.w + 0.4, 0.14, depth, 0, y + 3.15, z0 + depth / 2, o);
  for (const s of [-1, 1]) {
    b.box('lampWarm', core.w + 0.1, 0.03, 0.09, 0, y + 3.06, z0 + depth / 2 + s * (depth / 2 - 0.24), o);
  }
  for (let i = 0; i < 4; i++) {
    kit.downlight(b, -5.2 + i * 3.4, y + 3.05, z0 + depth / 2, o, false);
  }
  // floor inlay
  b.box('marble', core.w, 0.012, 0.14, 0, y + 0.004, z0 + depth - 0.1, o);
  // elevator doors
  const xs = [-5.4, -1.8, 1.8, 5.4];
  for (const x of xs) kit.elevatorDoors(b, x, lvl.y0 + 0.28, z0 + 0.02, 'z+', 1.24, o);

  if (levelIndex > 0) {
    // fire stair door + exit sign
    b.box('metal', 1.0, 2.1, 0.06, -core.w / 2 - 0.9, y + 1.05, core.z - 1.0, o);
    b.box('screen', 0.36, 0.18, 0.03, -core.w / 2 - 0.9, y + 2.35, core.z - 1.0, o);
  }
}

/** Typical office floor: ceiling, carpet, partitions, desk clusters, core lobby. */
export function buildTypicalFloor(b: Builder, ctx: InteriorCtx, levelIndex: number) {
  const L = ctx.layout;
  const lvl = L.levels[levelIndex];
  if (lvl.kind === 'mech') return;
  const core = L.core;
  const born = clamp(lvl.born + 0.075, 0, 0.97);
  const o = { group: 'interior', born, ruin: 1e5 };
  const y = lvl.y0 + 0.30;
  const h = lvl.h - 0.30;
  const ceilY = lvl.y0 + Math.min(3.05, h - 0.35);

  // floor finish (carpet / raised access floor); open around the lobby void
  if (lvl.kind === 'mezz') {
    for (const st of ringStrips(lvl.w - 1.5, lvl.d - 1.5, LOBBY_VOID)) {
      b.box('terrazzo', st.w, 0.03, st.d, st.x, y + 0.01, st.z, { ...o, born: born + 0.01 });
    }
    buildLiftLobby(b, ctx, levelIndex);
    return;
  }
  b.box('plaster', lvl.w - 1.5, 0.02, lvl.d - 1.5, 0, y + 0.01, 0, { ...o, born: born + 0.01 });
  // ceiling plane with a service void above
  b.box('ceiling', lvl.w - 1.4, 0.06, lvl.d - 1.4, 0, ceilY, 0, o);
  // perimeter light coves
  for (const s of [-1, 1]) {
    b.box('lampCool', lvl.w - 3.0, 0.02, 0.12, 0, ceilY - 0.05, s * (lvl.d / 2 - 1.6), o);
    b.box('lampCool', 0.12, 0.02, lvl.d - 3.0, s * (lvl.w / 2 - 1.6), ceilY - 0.05, 0, o);
  }
  for (let i = 0; i < 6; i++) {
    const x = -lvl.w / 2 + 4 + (i % 3) * ((lvl.w - 8) / 2);
    const z = -lvl.d / 2 + 5 + Math.floor(i / 3) * (lvl.d - 10);
    b.cyl('metalDark', 0.28, 0.28, 0.06, x, ceilY - 0.03, z, o, 8);
    b.cyl('lampCool', 0.26, 0.26, 0.02, x, ceilY - 0.07, z, o, 8);
  }

  // core-facing partitions / meeting rooms
  const z0 = core.z + core.d / 2;
  for (const s of [-1, 1]) {
    const px = s * (core.w / 2 + 4.6);
    b.box('plaster', 0.12, 2.9, 8.4, px, y + 1.45, core.z + 0.4, o);
    b.box('glassFrosted', 0.04, 2.2, 3.2, px - s * 0.09, y + 1.5, core.z + 2.4, o);
  }
  b.box('plaster', 11.0, 2.9, 0.12, 0, y + 1.45, z0 + 5.4, o);
  b.box('glassFrosted', 6.4, 2.4, 0.04, 0, y + 1.55, z0 + 5.33, o);

  // desk clusters along the glazing
  const rng = new RNG(9001 + levelIndex * 13);
  const clusters = Math.max(2, Math.floor(lvl.w / 14));
  for (let c = 0; c < clusters; c++) {
    const x = -lvl.w / 2 + 6 + (c * (lvl.w - 12)) / Math.max(1, clusters - 1);
    const z = rng.chance(0.5) ? lvl.d / 2 - 4.2 : -lvl.d / 2 + 4.2;
    const ry = z > 0 ? Math.PI : 0;
    kit.desk(b, x - 1.6, y, z, ry, o);
    kit.desk(b, x, y, z, ry, o);
    kit.desk(b, x + 1.6, y, z, ry, o);
    b.box('plaster', 4.4, 0.72, 0.06, x, y + 0.66, z + (z > 0 ? -1.5 : 1.5), o);
  }
  // pantry / breakout
  kit.barCounter(b, 0, y, core.z - core.d / 2 - 2.6, 4.4, o);

  buildLiftLobby(b, ctx, levelIndex);
}

/** Sky lounge: double height club with bar, terrace and feature lighting. */
export function buildSkyLounge(b: Builder, ctx: InteriorCtx) {
  const L = ctx.layout;
  const i = L.levels.length - 1;
  const lvl = L.levels[i];
  const born = clamp(lvl.born + 0.075, 0, 0.96);
  const o = { group: 'interior', born, ruin: 1e5 };
  const y = lvl.y0 + 0.30;
  const H = lvl.h - 0.6;

  b.box('wood', lvl.w - 1.6, 0.03, lvl.d - 1.6, 0, y + 0.015, 0, o);
  b.box('ceiling', lvl.w - 1.8, 0.08, lvl.d - 1.8, 0, lvl.y1 - 0.45, 0, { ...o, born: born + 0.02 });
  for (let i2 = 0; i2 < 5; i2++) {
    kit.linearPendant(b, -lvl.w / 2 + 6 + i2 * ((lvl.w - 12) / 4), lvl.y1 - 0.45, -2.0, 2.0, o);
  }
  for (let i2 = 0; i2 < 3; i2++) {
    kit.pendant(b, -lvl.w / 2 + 8 + i2 * 8, lvl.y1 - 0.45, lvl.d / 2 - 5.5, 3.4, 0.9, o);
  }
  kit.barCounter(b, 0, y, -lvl.d / 2 + 5.0, 9.0, o);
  for (let i2 = 0; i2 < 4; i2++) {
    kit.loungeChair(b, -9 + i2 * 2.6, y, lvl.d / 2 - 5.2, Math.PI, o);
    kit.loungeChair(b, -9 + i2 * 2.6, y, lvl.d / 2 - 7.6, 0, o);
    kit.coffeeTable(b, -9 + i2 * 2.6, y, lvl.d / 2 - 6.4, o);
  }
  kit.sofa(b, lvl.w / 2 - 5.0, y, 0, -Math.PI / 2, 3.0, o);
  kit.planter(b, lvl.w / 2 - 3.0, y, lvl.d / 2 - 3.0, 2.4, 2.4, 0.6, 424, o);
  // feature wall + art
  b.box('marble', 0.12, H, 9.0, -lvl.w / 2 + 1.0, y + H / 2, -1.0, o);
  b.box('lampWarm', 0.08, 0.1, 7.0, -lvl.w / 2 + 1.1, y + H - 1.2, -1.0, o);
  b.torus('metalBronze', 1.5, 0.06, 48, 8, trs(lvl.w / 2 - 6, y + 2.4, lvl.d / 2 - 3.2, Math.PI / 2, 0, 0.3), o);

  buildLiftLobby(b, ctx, i);
}
