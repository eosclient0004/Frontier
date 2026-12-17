import {
  CylinderGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  Vector3,
} from 'three';
import { addFxAttributes, Builder, boxGeo } from '../core/geom';
import { RNG, clamp } from '../core/rng';
import { MaterialLibrary } from '../render/materials';
import { HeroLayout } from './program';
import { HERO_PLOT } from './hero';
import * as kit from './kit';

/**
 * Construction layer: tower crane, site establishment, hoarding, laydown areas,
 * climbing formwork deck, edge protection screens and the placing boom.
 * Visible only while the construction sequence is being played.
 */
export class ConstructionLayer {
  readonly group = new Group();
  private crane = new Group();
  private mast: Group;
  private slewing = new Group();
  private trolley = new Group();
  private hook = new Group();
  private cable!: Mesh;
  private cable2!: Mesh;
  private deck = new Group();
  private screen = new Group();
  private staticGroup = new Group();
  private jibLen = 46;
  private progress = 0.2;
  private baseY = 0;
  private layout: HeroLayout;

  constructor(lib: MaterialLibrary, layout: HeroLayout, seed: number) {
    this.layout = layout;
    this.group.name = 'construction';
    this.group.add(this.crane, this.staticGroup, this.deck, this.screen);
    this.buildStatic(lib, layout, seed);
    this.mast = new Group();
    this.crane.add(this.mast);
    this.crane.add(this.slewing);
    this.buildCrane(lib, layout);
  }

  // ------------------------------------------------------------------ cranes

  private buildCrane(lib: MaterialLibrary, L: HeroLayout) {
    const yellow = lib.prop.safetyY;
    const steel = lib.prop.steel;
    const dark = lib.prop.metalDark;
    const concrete = lib.prop.concreteDark;

    // one 3m mast segment, instanced up the tower
    const segB = new Builder(11);
    this.mastSection(segB);
    const seg = segB.finalize();
    const segMesh = new Mesh(seg[0].geometry, yellow);
    segMesh.castShadow = true;
    segMesh.receiveShadow = true;
    this.segMesh = segMesh;
    this.segHeight = 3.0;

    // slewing platform + cab
    const sb = new Builder(12);
    sb.box('safetyY', 2.4, 0.5, 2.4, 0, 0.25, 0);
    sb.box('metalDark', 1.6, 1.5, 1.7, 1.6, 1.3, 1.0);
    sb.box('glass', 0.06, 0.9, 1.4, 2.42, 1.5, 1.0);
    sb.box('safetyY', 0.7, 1.4, 0.7, -1.0, 1.0, -0.8);
    const sp = sb.finalize();
    for (const g of sp) {
      const m = new Mesh(g.geometry, g.mat === 'safetyY' ? yellow : g.mat === 'glass' ? lib.prop.glass : dark);
      m.castShadow = true;
      this.slewing.add(m);
    }

    // jib, counter-jib and counterweights
    const jb = new Builder(13);
    const L1 = this.jibLen;
    jb.box('safetyY', L1, 0.16, 0.16, L1 / 2, 1.6, 0);
    jb.box('safetyY', L1, 0.16, 0.16, L1 / 2, 2.6, 0);
    jb.box('safetyY', L1, 0.16, 0.16, L1 / 2, 2.1, 0.55);
    jb.box('safetyY', L1, 0.16, 0.16, L1 / 2, 2.1, -0.55);
    for (let i = 0; i < 20; i++) {
      const x = 1.5 + i * (L1 - 3) / 19;
      jb.box('safetyY', 0.08, 0.95, 0.08, x, 2.1, 0.55);
      jb.box('safetyY', 0.08, 0.95, 0.08, x, 2.1, -0.55);
      jb.pipe('safetyY', new Vector3(x, 1.65, 0.55), new Vector3(x + 2, 2.55, 0.55), 0.03, 4);
      jb.pipe('safetyY', new Vector3(x, 1.65, -0.55), new Vector3(x + 2, 2.55, -0.55), 0.03, 4);
    }
    jb.box('safetyY', 6, 0.5, 0.5, L1 / 2 + 0.6, 2.1, 0);
    // counter jib
    jb.box('safetyY', 12, 0.18, 0.18, -6, 2.6, 0.5);
    jb.box('safetyY', 12, 0.18, 0.18, -6, 2.6, -0.5);
    jb.box('safetyY', 12, 0.14, 0.14, -6, 1.5, 0);
    for (let i = 0; i < 6; i++) {
      jb.pipe('safetyY', new Vector3(-1 - i * 2, 1.55, 0.45), new Vector3(-2.4 - i * 2, 2.55, 0.45), 0.028, 4);
    }
    jb.box('concreteDark', 2.4, 1.9, 2.2, -8.4, 1.05, 0);
    jb.box('concreteDark', 1.8, 1.3, 2.0, -11.0, 0.75, 0);
    jb.box('metalDark', 0.5, 1.2, 0.5, -12.4, 1.9, 0);
    // tower head + peak
    jb.box('safetyY', 1.6, 4.6, 1.6, 0, 4.2, 0);
    jb.box('metalDark', 0.3, 6.0, 0.3, 0, 7.8, 0);
    jb.pipe('metalDark', new Vector3(-10, 2.7, 0), new Vector3(0, 10.0, 0), 0.04, 4);
    jb.pipe('metalDark', new Vector3(0, 10.0, 0), new Vector3(18, 2.7, 0), 0.04, 4);
    jb.pipe('metalDark', new Vector3(0, 10.0, 0), new Vector3(30, 2.7, 0), 0.04, 4);
    const jbBuilt = jb.finalize();
    for (const g of jbBuilt) {
      const m = new Mesh(g.geometry, g.mat === 'safetyY' ? yellow : g.mat === 'concreteDark' ? concrete : dark);
      m.castShadow = true;
      m.receiveShadow = true;
      this.slewing.add(m);
    }

    // trolley + hook block + cables
    const tb = new Builder(14);
    tb.box('metalDark', 1.4, 0.3, 1.4, 0, 0, 0);
    tb.box('safetyY', 0.5, 0.4, 0.5, 0, 0.3, 0);
    const tbBuilt = tb.finalize();
    for (const g of tbBuilt) {
      const m = new Mesh(g.geometry, g.mat === 'safetyY' ? yellow : dark);
      this.trolley.add(m);
    }
    const hb = new Builder(15);
    hb.box('safetyY', 0.9, 0.7, 0.9, 0, 0, 0);
    hb.cyl('metalDark', 0.16, 0.16, 0.5, 0, 0.45, 0);
    hb.box('concreteDark', 1.6, 1.0, 1.6, 0, -1.1, 0);
    const hbBuilt = hb.finalize();
    for (const g of hbBuilt) {
      const m = new Mesh(g.geometry, g.mat === 'safetyY' ? yellow : g.mat === 'metalDark' ? dark : concrete);
      m.castShadow = true;
      this.hook.add(m);
    }

    const cableMat = lib.prop.steel as MeshStandardMaterial;
    this.cable = new Mesh(addFxAttributes(new CylinderGeometry(0.028, 0.028, 1, 5, 1, true)), cableMat);
    this.cable2 = new Mesh(addFxAttributes(new CylinderGeometry(0.028, 0.028, 1, 5, 1, true)), cableMat);
    this.cable.castShadow = false;
    this.cable2.castShadow = false;
    this.hook.add(this.trolley);
    // trolley + hook live in the slewing frame so the jib swing carries them
    this.slewing.add(this.trolley, this.cable, this.cable2, this.hook);
    this.crane.add(this.slewing);
    this.crane.position.set(30, 0, -26);
    this.crane.rotation.y = -0.6;
  }

  private segMesh!: Mesh;
  private segHeight = 3;

  private mastSection(b: Builder) {
    const h = this.segHeight;
    const s = 1.05;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      b.box('safetyY', 0.14, h, 0.14, sx * s, h / 2, sz * s);
    }
    for (let i = 0; i < 3; i++) {
      const y = (i + 0.5) * (h / 3);
      b.box('safetyY', s * 2, 0.07, 0.07, 0, y, s);
      b.box('safetyY', s * 2, 0.07, 0.07, 0, y, -s);
      b.box('safetyY', 0.07, 0.07, s * 2, s, y, 0);
      b.box('safetyY', 0.07, 0.07, s * 2, -s, y, 0);
    }
    b.pipe('safetyY', new Vector3(-s, 0, s), new Vector3(s, h, s), 0.045, 4);
    b.pipe('safetyY', new Vector3(s, 0, -s), new Vector3(-s, h, -s), 0.045, 4);
    b.box('metalDark', 2.6, 0.14, 2.6, 0, 0.05, 0);
  }

  // ------------------------------------------------------------------ site

  private buildStatic(lib: MaterialLibrary, L: HeroLayout, seed: number) {
    const rng = new RNG(seed ^ 0x5bd1e995);
    const b = new Builder(seed).setUvTiles({ concrete: 2.0, metal: 1.2, wood: 1.0, safety: 1.0 });
    const P = HERO_PLOT / 2;

    // hoarding around the plot
    const panelH = 2.4;
    for (const [ax, az, len, ry, cx, cz] of [
      [1, 0, P * 2, 0, 0, P],
      [1, 0, P * 2, 0, 0, -P],
      [0, 1, P * 2, Math.PI / 2, P, 0],
      [0, 1, P * 2, Math.PI / 2, -P, 0],
    ] as const) {
      const n = Math.round(len / 3.0);
      for (let i = 0; i < n; i++) {
        const t = -len / 2 + (i + 0.5) * (len / n);
        const x = cx + ax * t;
        const z = cz + az * t;
        b.box('safety', 2.92, panelH, 0.08, x, panelH / 2 + 0.1, z, undefined, ry);
        b.box('metalDark', 0.09, panelH + 0.2, 0.09, x + ax * 1.5, panelH / 2 + 0.1, z + az * 1.5);
        b.box('metalDark', 0.09, panelH + 0.2, 0.09, x - ax * 1.5, panelH / 2 + 0.1, z - az * 1.5);
      }
      // banner band
      b.box('paint', len, 0.55, 0.06, cx + ax * 0, 1.85, cz, undefined, ry);
    }
    // gate at the front
    b.box('metalDark', 8, 0.2, 0.2, 0, 2.5, P, undefined, 0);
    for (const x of [-4, 4]) b.box('metalDark', 0.2, 2.6, 0.2, x, 1.3, P);

    // site offices (stacked containers)
    const contAt = (x: number, z: number, level: number, ry: number) => {
      b.box('metal', 6.0, 2.6, 2.44, x, 1.4 + level * 2.62, z, undefined, ry);
      b.box('metalDark', 6.02, 0.08, 2.46, x, 0.14 + level * 2.62, z, undefined, ry);
      b.box('glass', 1.6, 0.9, 0.05, x, 1.9 + level * 2.62, z + 1.23, undefined, ry);
      b.box('metalDark', 0.9, 2.0, 0.05, x + 1.6, 1.05 + level * 2.62, z + 1.23, undefined, ry);
    };
    contAt(-24, 24, 0, 0);
    contAt(-17.4, 24, 0, 0);
    contAt(-20.7, 24, 1, 0);
    // stairs to the upper container
    for (let i = 0; i < 8; i++) b.box('metal', 1.2, 0.06, 0.28, -23.6, 0.2 + i * 0.33, 22.2 + i * 0.28);

    // laydown: rebar bundles, pipe stacks, pallets, blocks
    for (let i = 0; i < 4; i++) {
      const x = 18 + i * 3.4;
      const z = 25.5;
      for (let k = 0; k < 7; k++) {
        b.cyl('rebar', 0.035, 0.035, 10.5, x + (k % 2) * 0.16, 0.25 + Math.floor(k / 2) * 0.075, z + (k % 2) * 0.2, undefined, 5);
      }
      b.box('metalDark', 0.3, 0.5, 1.4, x, 0.25, z - 4.4);
      b.box('metalDark', 0.3, 0.5, 1.4, x, 0.25, z + 4.4);
    }
    for (let i = 0; i < 8; i++) {
      b.cyl('pipeGrey', 0.28, 0.28, 9.0, -24 + (i % 4) * 0.62, 0.35 + Math.floor(i / 4) * 0.55, -24, undefined, 8);
    }
    for (let i = 0; i < 10; i++) {
      b.box('wood', 2.4, 0.2, 1.6, 8 + (i % 5) * 2.6, 0.25 + Math.floor(i / 5) * 0.22, -27);
    }
    for (let i = 0; i < 12; i++) {
      b.box('concreteLight', 1.6, 0.8, 1.6, 20 + (i % 6) * 1.8, 0.5 + Math.floor(i / 6) * 0.85, -18);
    }
    // aggregate / sand pile
    for (let i = 0; i < 16; i++) {
      const a = rng.range(0, 6.28);
      const r = rng.range(0, 4.5);
      b.ico('gravel', rng.range(0.5, 1.4), 14 + Math.cos(a) * r, 0.3 + rng.range(0, 0.7), 20 + Math.sin(a) * r, undefined, 0);
    }
    // skips, barriers, cones
    b.box('safetyY', 2.4, 1.4, 1.4, 24, 0.7, -27);
    for (let i = 0; i < 8; i++) {
      b.box('safety', 2.0, 0.9, 0.15, -28, 0.55, -12 + i * 2.6);
      b.box('paint', 2.0, 0.18, 0.18, -28, 0.85, -12 + i * 2.6);
    }
    for (let i = 0; i < 10; i++) {
      const a = rng.range(0, 6.28);
      const r = rng.range(20, 32);
      b.cone('safety', 0.22, 0.62, Math.cos(a) * r, 0.35, Math.sin(a) * r, undefined, 8);
      b.box('paint', 0.3, 0.06, 0.3, Math.cos(a) * r, 0.05, Math.sin(a) * r);
    }
    // generator + lighting tower
    b.box('safetyY', 3.0, 1.6, 1.6, -24, 0.9, -18);
    b.cyl('metalDark', 0.09, 0.09, 6.0, -21, 3.0, -20);
    b.box('metalDark', 1.2, 0.5, 0.6, -21, 6.0, -20);
    b.box('lampCool', 1.0, 0.1, 0.5, -21, 5.75, -20);

    const built = b.finalize();
    for (const g of built) {
      const mat = (lib.prop as unknown as Record<string, MeshStandardMaterial>)[g.mat];
      if (!mat) continue;
      const m = new Mesh(g.geometry, mat);
      m.castShadow = true;
      m.receiveShadow = true;
      this.staticGroup.add(m);
    }

    // formwork deck (rescaled each frame)
    const deckMat = lib.prop.formwork as MeshStandardMaterial;
    const edgeMat = lib.prop.safety as MeshStandardMaterial;
    const deckMesh = new Mesh(addFxAttributes(boxGeo(1, 0.24, 1, 2)), deckMat);
    deckMesh.scale.set(10, 1, 10);
    deckMesh.castShadow = true;
    deckMesh.receiveShadow = true;
    this.deck.add(deckMesh);
    this.deckMesh = deckMesh;
    const beamGeo = addFxAttributes(boxGeo(1, 0.5, 0.2, 2));
    for (const [x, z, sx, sz] of [
      [0, 0.5, 1, 0],
      [0, -0.5, 1, 0],
      [0.5, 0, 0, 1],
      [-0.5, 0, 0, 1],
    ] as const) {
      const m = new Mesh(beamGeo, edgeMat);
      m.userData.edge = [x, z, sx, sz];
      this.deck.add(m);
    }
    // props under the deck
    for (let i = 0; i < 12; i++) {
      const m = new Mesh(addFxAttributes(new CylinderGeometry(0.05, 0.05, 1, 5)), lib.prop.scaffolding as MeshStandardMaterial);
      m.userData.prop = i;
      this.deck.add(m);
    }

    // edge protection screen
    const netMat = lib.prop.netting as unknown as MeshStandardMaterial;
    for (let i = 0; i < 4; i++) {
      const m = new Mesh(addFxAttributes(boxGeo(1, 1, 0.05, 2)), netMat);
      m.userData.screenSide = i;
      m.castShadow = false;
      this.screen.add(m);
    }
    void L;
  }

  private deckMesh!: Mesh;

  // ------------------------------------------------------------------ update

  setVisible(v: boolean) {
    this.group.visible = v;
  }

  update(progress: number, time: number, layout: HeroLayout) {
    this.progress = progress;
    const levels = layout.levels;

    // current working level
    let active = 0;
    for (let i = 0; i < levels.length; i++) if (progress >= levels[i].born) active = i;
    const lvl = levels[active];
    const topY = lvl.y0 + (progress > lvl.born + 0.05 ? lvl.h : 0.6);
    const cranesDone = progress > 0.93;
    this.crane.visible = !cranesDone;
    this.deck.visible = progress > 0.16 && progress < 0.76 && !cranesDone;
    this.screen.visible = this.deck.visible;
    this.staticGroup.visible = progress < 0.985;

    // mast growth
    const mastTop = clamp(topY + 18, 14, layout.height + 26);
    const sections = Math.max(4, Math.ceil(mastTop / this.segHeight));
    while (this.mast.children.length < sections) this.mast.add(new Mesh(this.segMesh.geometry, this.segMesh.material));
    for (let i = 0; i < this.mast.children.length; i++) {
      const m = this.mast.children[i] as Mesh;
      m.position.y = i * this.segHeight;
      m.castShadow = true;
      m.receiveShadow = true;
      m.visible = i < sections;
    }
    const mastHeight = sections * this.segHeight;
    this.slewing.position.y = mastHeight;
    this.slewing.rotation.y = Math.sin(time * 0.07) * 0.9 + 0.25;

    // trolley + hoist (all in the slewing frame)
    const trolleyR = 12 + Math.sin(time * 0.19) * 9 + Math.sin(time * 0.61) * 2.4;
    this.trolley.position.set(trolleyR, 1.42, 0);
    const drop = clamp(6 + Math.sin(time * 0.33) * 3.5 + (1 - progress) * 8, 3, mastHeight - 5);
    this.hook.position.set(trolleyR, 1.42 - drop, 0);
    const cableLen = Math.max(0.5, drop - 0.55);
    this.cable.position.set(trolleyR, 1.42 - drop / 2, 0.22);
    this.cable2.position.set(trolleyR, 1.42 - drop / 2, -0.22);
    this.cable.scale.y = cableLen;
    this.cable2.scale.y = cableLen;

    // deck sizing
    const w = lvl.w - 3.2;
    const d = lvl.d - 3.2;
    this.deck.position.set(0, topY, 0);
    this.deckMesh.scale.set(w, 1, d);
    for (const child of this.deck.children) {
      if (child === this.deckMesh) continue;
      const edge = child.userData.edge as [number, number, number, number] | undefined;
      if (edge) {
        const [ex, ez, sx, sz] = edge;
        child.position.set(ex * w, 0.42, ez * d);
        child.scale.set(sx ? w : 0.6, 1, sz ? d : 0.6);
      } else {
        const i = child.userData.prop as number;
        child.position.set(((i % 4) - 1.5) * (w / 4.2), -1.2, ((Math.floor(i / 4) - 1) * d) / 3);
        child.scale.set(1, 2.4, 1);
      }
    }
    // containment screen
    this.screen.position.set(0, topY + 1.2, 0);
    for (const child of this.screen.children) {
      const side = child.userData.screenSide as number;
      const horiz = side < 2;
      const sgn = side % 2 === 0 ? 1 : -1;
      child.position.set(horiz ? 0 : (sgn * w) / 2, 0, horiz ? (sgn * d) / 2 : 0);
      child.scale.set(horiz ? w : 0.06, 2.4, horiz ? 0.06 : d);
      child.rotation.y = horiz ? 0 : Math.PI / 2;
    }
  }

  dispose() {
    this.group.traverse((o) => {
      if (o instanceof Mesh) o.geometry.dispose();
    });
    this.group.clear();
  }
}
