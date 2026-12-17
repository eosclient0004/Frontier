import { Vector3 } from 'three';
import { Builder } from '../core/geom';
import { RNG, clamp } from '../core/rng';
import { HeroLayout } from './program';
import * as kit from './kit';

const V = (x: number, y: number, z: number) => new Vector3(x, y, z);

export interface MepCtx {
  layout: HeroLayout;
}

/**
 * Floor-by-floor services: supply / return ductwork, chilled water, sprinkler
 * branches, cable trays, VAV boxes and the vertical risers in the core shafts.
 */
export function buildFloorMep(b: Builder, ctx: MepCtx, levelIndex: number) {
  const L = ctx.layout;
  const lvl = L.levels[levelIndex];
  const core = L.core;
  const born = clamp(lvl.born + 0.055, 0, 0.97);
  const o = { group: 'mep', born, ruin: 1e5 };
  const y = lvl.y0 + Math.min(3.42, lvl.h - 0.55);
  const w = lvl.w - 3.0;
  const d = lvl.d - 3.0;

  if (lvl.kind === 'lobby') {
    // under-slab distribution for the double height lobby
    kit.ductRun(b, [V(-w / 2 + 1.2, 1.2, -d / 2 + 2.0), V(w / 2 - 3.0, 1.2, -d / 2 + 2.0)], 0.9, 0.55, o);
    kit.ductRun(b, [V(w / 2 - 3.0, 1.2, -d / 2 + 2.0), V(w / 2 - 3.0, 1.2, 4.5)], 0.8, 0.5, o);
    kit.pipeRun(b, 'pipeBlue', [V(-w / 2 + 2.2, 1.55, -d / 2 + 2.8), V(w / 2 - 4.0, 1.55, -d / 2 + 2.8), V(w / 2 - 4.0, 1.55, 3.2)], 0.09, o);
    kit.pipeRun(b, 'pipeRed', [V(-w / 2 + 2.2, 1.9, -d / 2 + 3.4), V(w / 2 - 5.0, 1.9, -d / 2 + 3.4), V(w / 2 - 5.0, 1.9, 3.6)], 0.055, o);
    kit.cableTray(b, V(-w / 2 + 2.0, 2.25, -d / 2 + 4.0), V(w / 2 - 6.0, 2.25, -d / 2 + 4.0), 0.4, o);
    return;
  }
  if (lvl.kind === 'mech' || lvl.kind === 'sky') {
    // exposed services are the look on the sky lounge ceiling
    kit.ductRun(b, [V(-w / 2, lvl.y1 - 0.9, -d / 2 + 4), V(w / 2, lvl.y1 - 0.9, -d / 2 + 4)], 1.0, 0.6, o, 'metal');
    kit.pipeRun(b, 'pipeBlue', [V(-w / 2, lvl.y1 - 0.7, -d / 2 + 5.4), V(w / 2, lvl.y1 - 0.7, -d / 2 + 5.4)], 0.1, o);
    kit.pipeRun(b, 'pipeCopper', [V(-w / 2, lvl.y1 - 0.62, -d / 2 + 6.0), V(w / 2, lvl.y1 - 0.62, -d / 2 + 6.0)], 0.06, o);
    kit.cableTray(b, V(-w / 2, lvl.y1 - 0.5, -d / 2 + 6.6), V(w / 2, lvl.y1 - 0.5, -d / 2 + 6.6), 0.4, o);
  }

  // perimeter supply duct loop with VAV boxes
  const y0 = y;
  kit.ductRun(b, [V(-w / 2, y0, -d / 2), V(w / 2, y0, -d / 2)], 0.85, 0.45, o);
  kit.ductRun(b, [V(-w / 2, y0, d / 2), V(w / 2, y0, d / 2)], 0.85, 0.45, o);
  kit.ductRun(b, [V(-w / 2, y0, -d / 2), V(-w / 2, y0, d / 2)], 0.7, 0.4, o);
  kit.ductRun(b, [V(w / 2, y0, -d / 2), V(w / 2, y0, d / 2)], 0.7, 0.4, o);
  // mains to the core
  kit.ductRun(b, [V(-w / 2, y0, -d / 2), V(core.x - core.w / 2 - 1.4, y0, -d / 2), V(core.x - core.w / 2 - 1.4, y0, core.z - core.d / 2 - 1.0)], 0.9, 0.5, o);

  const rng = new RNG(3300 + levelIndex * 29);
  for (let i = 0; i < 6; i++) {
    const side = i % 4;
    const t = rng.range(-0.38, 0.38);
    let x = 0, z = 0;
    if (side === 0) { x = t * w; z = -d / 2 + 0.8; }
    else if (side === 1) { x = t * w; z = d / 2 - 0.8; }
    else if (side === 2) { x = -w / 2 + 0.8; z = t * d; }
    else { x = w / 2 - 0.8; z = t * d; }
    b.box('metal', 0.7, 0.42, 0.46, x, y0 - 0.42, z, o);
    b.cyl('pipeGrey', 0.09, 0.09, 0.5, x + 0.25, y0 - 0.66, z, o, 8);
  }

  // chilled water loop
  kit.insulatedPipe(b, V(-w / 2 + 0.6, y0 - 0.95, -d / 2 + 0.6), V(w / 2 - 0.6, y0 - 0.95, -d / 2 + 0.6), 0.075, o);
  kit.insulatedPipe(b, V(-w / 2 + 0.6, y0 - 1.12, -d / 2 + 0.75), V(w / 2 - 0.6, y0 - 1.12, -d / 2 + 0.75), 0.075, o);
  kit.insulatedPipe(b, V(w / 2 - 0.6, y0 - 0.95, -d / 2 + 0.6), V(w / 2 - 0.6, y0 - 0.95, core.z - core.d / 2 - 1.4), 0.075, o);

  // sprinkler branch lines
  kit.pipeRun(b, 'pipeRed', [V(-w / 2 + 0.4, y0 - 1.45, -d / 2 + 1.0), V(w / 2 - 0.4, y0 - 1.45, -d / 2 + 1.0)], 0.05, o);
  for (let i = 0; i < 5; i++) {
    const z = -d / 2 + 2.4 + i * ((d - 5.0) / 4);
    kit.sprinklerLine(b, V(-w / 2 + 1.0, y0 - 1.45, z), V(w / 2 - 1.0, y0 - 1.45, z), o);
  }
  kit.pipeRun(b, 'pipeRed', [V(w / 2 - 1.0, y0 - 1.45, -d / 2 + 1.0), V(w / 2 - 1.0, y0 - 2.5, -d / 2 + 1.0), V(core.x + core.w / 2 + 1.2, y0 - 2.5, -d / 2 + 1.0), V(core.x + core.w / 2 + 1.2, y0 - 2.5, core.z + 1.0)], 0.05, o);

  // cable tray + data bundle
  kit.cableTray(b, V(-w / 2 + 0.3, y0 - 1.75, d / 2 - 0.8), V(w / 2 - 0.3, y0 - 1.75, d / 2 - 0.8), 0.42, o);
  kit.pipeRun(b, 'conduit', [V(-w / 2 + 0.3, y0 - 1.9, d / 2 - 1.25), V(core.x - core.w / 2 - 1.0, y0 - 1.9, d / 2 - 1.25)], 0.035, o);

  // vertical risers within the service shafts
  for (const s of [-1, 1]) {
    const sx = s * 1.7;
    const sz = core.z - core.d / 2 + 1.7;
    kit.pipeRun(b, 'pipeRed', [V(sx - 0.22, lvl.y0, sz), V(sx - 0.22, lvl.y1, sz)], 0.055, o);
    kit.pipeRun(b, 'pipeBlue', [V(sx + 0.05, lvl.y0, sz), V(sx + 0.05, lvl.y1, sz)], 0.045, o);
    kit.pipeRun(b, 'pipeGrey', [V(sx + 0.3, lvl.y0, sz), V(sx + 0.3, lvl.y1, sz)], 0.07, o);
    kit.cableTray(b, V(sx - 0.3, lvl.y0, sz - 0.5), V(sx - 0.3, lvl.y1, sz - 0.5), 0.32, o);
    b.cyl('duct', 0.24, 0.24, lvl.y1 - lvl.y0, sx - 0.55, (lvl.y0 + lvl.y1) / 2, sz + 0.55, o, 10);
  }

  // lift shaft rails + cables
  const xs = [-5.4, -1.8, 1.8, 5.4];
  const zc = core.z + core.d / 2 - 1.35;
  for (const x of xs) {
    for (const s of [-1, 1]) {
      b.box('steel', 0.09, lvl.y1 - lvl.y0, 0.09, x + s * 0.62, (lvl.y0 + lvl.y1) / 2, zc + 1.2, o);
    }
    b.cyl('metalDark', 0.012, 0.012, lvl.y1 - lvl.y0, x - 0.2, (lvl.y0 + lvl.y1) / 2, zc + 1.2, o, 4);
    b.cyl('metalDark', 0.012, 0.012, lvl.y1 - lvl.y0, x + 0.2, (lvl.y0 + lvl.y1) / 2, zc + 1.2, o, 4);
    if (levelIndex % 2 === 0) {
      b.box('metal', 1.2, 0.06, 0.9, x, lvl.y0 + lvl.h - 0.4, zc + 1.2, o);
    }
  }
}

/** Basement plant: fire pumps, tanks, LV switchgear, standby generator. */
export function buildBasementPlant(b: Builder, ctx: MepCtx) {
  const L = ctx.layout;
  const lvl = L.levels[0];
  const o = { group: 'mep', born: 0.125, ruin: 1e5 };
  const by = -4.55;
  const w = lvl.w, d = lvl.d;

  // fire pump room (front corner)
  kit.pump(b, -w / 2 + 5.0, by, d / 2 - 6.0, o);
  kit.pump(b, -w / 2 + 3.2, by, d / 2 - 6.0, o);
  kit.pipeRun(b, 'pipeRed', [V(-w / 2 + 2.0, by + 1.5, d / 2 - 4.6), V(-w / 2 + 2.0, by + 1.5, -d / 2 + 3.0)], 0.16, o);
  kit.pipeRun(b, 'pipeRed', [V(-w / 2 + 2.0, by + 1.5, d / 2 - 4.6), V(-w / 2 + 7.4, by + 1.5, d / 2 - 4.6)], 0.16, o);
  b.box('concreteDark', 7.2, 0.24, 5.6, -w / 2 + 5.0, by + 0.12, d / 2 - 6.0, o);

  // domestic water storage
  kit.waterTank(b, w / 2 - 7.0, by, d / 2 - 6.0, 2.4, 3.2, o);
  kit.waterTank(b, w / 2 - 1.6, by, d / 2 - 6.0, 2.2, 3.0, o);

  // LV switch room
  for (let i = 0; i < 5; i++) {
    kit.switchgear(b, -w / 2 + 5.0 + i * 2.6, by, -d / 2 + 4.0, 2.2, 1.1, o);
  }
  kit.cableTray(b, V(-w / 2 + 3.0, by + 2.6, -d / 2 + 2.6), V(w / 2 - 3.0, by + 2.6, -d / 2 + 2.6), 0.5, o);

  // standby generator + fuel tank
  kit.generator(b, w / 2 - 8.5, by, -d / 2 + 7.5, 5.6, 2.2, o);
  b.cyl('pipeGrey', 1.3, 1.3, 4.2, w / 2 - 3.0, by + 1.3, -d / 2 + 7.5, o, 16);

  // drainage sump
  b.box('concreteDark', 2.4, 0.2, 2.4, 3.0, -5.0, -d / 2 + 3.0, o);
  b.cyl('pipeGrey', 0.22, 0.22, 1.4, 3.0, -4.4, -d / 2 + 3.0, o, 8);
  // chilled water plant
  for (let i = 0; i < 2; i++) {
    kit.chiller(b, -w / 2 + 9.0 + i * 7.0, by, -d / 2 + 11.0, 5.2, 2.4, o);
  }
  kit.insulatedPipe(b, V(-w / 2 + 6.0, by + 3.4, -d / 2 + 11.0), V(w / 2 - 6.0, by + 3.4, -d / 2 + 11.0), 0.12, o);
  kit.insulatedPipe(b, V(-w / 2 + 6.0, by + 3.7, -d / 2 + 10.4), V(w / 2 - 6.0, by + 3.7, -d / 2 + 10.4), 0.12, o);
}

/** Roof plant, BMU rail, louvre screens and the aviation-lit mast. */
export function buildRoofPlant(b: Builder, ctx: MepCtx) {
  const L = ctx.layout;
  const top = L.levels[L.levels.length - 1];
  const o = { group: 'mep', born: 0.78, ruin: 1e5 };
  const y = L.roofY + 0.3;
  const pw = Math.min(top.w - 10, 26);
  const pd = Math.min(top.d - 10, 20);
  const cz = -1.0;

  // mechanical penthouse enclosure
  const ph = { group: 'structure', born: L.bornRoof, ruin: 1e5 };
  b.box('concreteDark', pw, 5.6, pd, 0, y + 2.8, cz, ph);
  b.box('metal', pw + 1.2, 0.35, pd + 1.2, 0, y + 5.75, cz, ph);
  // louvre bands on the penthouse
  for (let i = 0; i < 9; i++) {
    b.box('metalDark', pw + 1.3, 0.12, 0.16, 0, y + 1.2 + i * 0.44, cz + pd / 2 + 0.66, ph);
    b.box('metalDark', pw + 1.3, 0.12, 0.16, 0, y + 1.2 + i * 0.44, cz - pd / 2 - 0.66, ph);
  }
  // roof deck finish
  b.box('concreteLight', top.w - 0.8, 0.05, top.d - 0.8, 0, L.roofY + 0.31, 0, { ...ph, born: L.bornRoof - 0.01 });

  // cooling towers
  for (let i = 0; i < 2; i++) {
    kit.coolingTower(b, -pw / 2 + 4.0, y + 5.9, cz - pd / 2 + 4.0 + i * 6.4, 4.2, 4.2, 3.2, o);
  }
  // chillers + AHUs
  kit.chiller(b, pw / 2 - 5.0, y + 0.3, cz + 1.0, 5.6, 2.6, o);
  kit.ahu(b, -pw / 2 + 5.0, y + 0.3, cz + pd / 2 - 4.4, 5.0, 2.6, o);
  kit.ahu(b, 2.0, y + 0.3, cz + pd / 2 - 4.4, 5.0, 2.6, o);
  // solar array on the south terrace roof
  for (let i = 0; i < 8; i++) {
    kit.solarPanel(b, -top.w / 2 + 4.0 + (i % 4) * 2.2, y + 0.3, top.d / 2 - 3.4 - Math.floor(i / 4) * 2.0, 2.0, 1.2, 0.42, o);
  }
  // water tank + pipe risers
  kit.waterTank(b, pw / 2 + 3.4, y + 0.3, cz - pd / 2 + 2.4, 1.6, 3.0, o);
  kit.pipeRun(b, 'pipeBlue', [V(pw / 2 + 3.4, y + 3.3, cz - pd / 2 + 2.4), V(pw / 2 + 3.4, y + 3.3, cz - pd / 2 - 1.4), V(2.0, y + 3.3, cz - pd / 2 - 1.4), V(2.0, y - 1.0, cz - pd / 2 - 1.4)], 0.11, o);

  // BMU rail + cradle
  const rw = top.w / 2 - 1.2;
  const rd = top.d / 2 - 1.2;
  b.box('steel', rw * 2, 0.16, 0.16, 0, L.roofY + 1.35, -rd, o);
  b.box('steel', rw * 2, 0.16, 0.16, 0, L.roofY + 1.35, rd, o);
  b.box('steel', 0.16, 0.16, rd * 2, -rw, L.roofY + 1.35, 0, o);
  b.box('steel', 0.16, 0.16, rd * 2, rw, L.roofY + 1.35, 0, o);
  for (let i = 0; i < 4; i++) {
    b.box('steel', 0.12, 1.4, 0.12, -rw + 1.0 + i * 2.0, L.roofY + 2.2, rd, o);
  }
  b.box('safetyY', 2.4, 0.1, 0.8, rw - 0.6, L.roofY + 1.6, rd + 0.5, o);

  // aviation mast
  kit.antennaMast(b, 0, y + 5.9, cz, L.spireY - (y + 5.9), 0.22, { ...o, born: 0.80 });
  b.sphere('lampWarm', 0.28, 0, L.spireY + 0.3, cz, { ...o, born: 0.80, rand: 0.1 }, 8);

  // lift machine room + vent
  b.box('concreteLight', 8.0, 2.8, 5.0, 0, y + 1.4, cz + pd / 2 + 3.2, { ...o, born: 0.79 });
  kit.ductRun(b, [V(-2.0, y + 2.2, cz + pd / 2 + 5.8), V(-2.0, y + 2.2, cz + pd / 2 + 1.0)], 0.8, 0.5, o);
}
