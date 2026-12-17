import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  Mesh,
  MeshStandardMaterial,
  Points,
  PointsMaterial,
  Sprite,
  SpriteMaterial,
  Vector3,
} from 'three';
import { Builder, trs } from '../core/geom';
import { RNG } from '../core/rng';
import { MaterialLibrary } from '../render/materials';
import { HeroLayout } from './program';
import { HERO_PLOT } from './hero';
import * as kit from './kit';

const V = (x: number, y: number, z: number) => new Vector3(x, y, z);

/**
 * Ruin dressing: collapsed slabs, rubble piles, bent rebar, shattered cladding,
 * overgrowth, burning embers, drifting smoke and a driving ash fall.
 *
 * Everything is generated from the same seed as the city, so a district always
 * ruins the same way.
 */
export class RuinLayer {
  readonly group = new Group();
  private rumble: Group;
  private plants: Group;
  private fires: Group;
  private smoke: Group;
  private ash!: Points;
  private ashVel!: Float32Array;
  private ashMat!: PointsMaterial;
  private smokeSprites: { s: Sprite; phase: number; speed: number; base: number }[] = [];
  private fireMats: SpriteMaterial[] = [];
  private smokeMats: SpriteMaterial[] = [];
  private flameLights: { sprite: Sprite; base: number }[] = [];
  private meshes: Mesh[] = [];
  private rng: RNG;

  constructor(
    private lib: MaterialLibrary,
    layout: HeroLayout,
    outerRadius: number,
    seed: number,
  ) {
    this.rng = new RNG(seed ^ 0x9e3779b9);
    this.group.name = 'ruin';
    this.rumble = new Group();
    this.plants = new Group();
    this.fires = new Group();
    this.smoke = new Group();
    this.group.add(this.rumble, this.plants, this.fires, this.smoke);

    this.buildDebris(layout);
    this.buildPlants(layout);
    this.buildFires(layout);
    this.buildAsh(outerRadius);
  }

  // ---------------------------------------------------------------- debris

  private buildDebris(L: HeroLayout) {
    const rng = this.rng;
    const b = new Builder(777).setUvTiles({ concrete: 2.0, concreteDark: 2.0, rubble: 1.6, rebar: 0.5, glass: 2 });
    const o = { group: 'ruin' };
    const H = L.height;
    const lvl0 = L.levels[0];
    const halfW = lvl0.w / 2;
    const halfD = lvl0.d / 2;

    // pancaked slabs + rubble field around the tower base
    const piles = 26;
    for (let i = 0; i < piles; i++) {
      const a = rng.range(0, Math.PI * 2);
      const rad = rng.range(0.55, 1.25);
      const px = Math.cos(a) * (halfW + 6) * rad;
      const pz = Math.sin(a) * (halfD + 6) * rad;
      if (Math.abs(px) > HERO_PLOT / 2 - 3 || Math.abs(pz) > HERO_PLOT / 2 - 3) continue;
      this.rubblePile(b, px, pz, rng.range(1.2, 4.6), rng.range(0.5, 2.2), rng.int(1, 9999), o);
    }

    // big fallen slab plates leaning on the podium
    for (let i = 0; i < 7; i++) {
      const a = rng.range(0, Math.PI * 2);
      const px = Math.cos(a) * (halfW + rng.range(2, 8));
      const pz = Math.sin(a) * (halfD + rng.range(2, 8));
      const w = rng.range(3.5, 8.0);
      const d = rng.range(3.0, 6.5);
      const tilt = trs(px, rng.range(0.3, 1.0), pz, rng.range(-0.5, 0.5), rng.range(0, 6.28), rng.range(-0.45, 0.45));
      b.boxM('concreteDark', w, 0.32, d, tilt, o);
      // snapped rebar sticking out of each plate
      for (let k = 0; k < 10; k++) {
        const x0 = px + rng.range(-w / 2, w / 2);
        const z0 = pz + rng.range(-d / 2, d / 2);
        const ang = rng.range(0, Math.PI * 2);
        const len = rng.range(0.5, 2.4);
        b.pipe('rebar', V(x0, rng.range(0.3, 0.9), z0), V(x0 + Math.cos(ang) * len, rng.range(0.6, 2.4), z0 + Math.sin(ang) * len), 0.018, 4, o);
      }
    }

    // rubble + dust inside the lobby footprint
    for (let i = 0; i < 16; i++) {
      const px = ((i % 4) - 1.5) * (lvl0.w / 5);
      const pz = (Math.floor(i / 4) - 1.5) * (lvl0.d / 5) + 3;
      this.rubblePile(b, px, pz, rng.range(1.0, 3.2), rng.range(0.4, 1.4), rng.int(1, 9999), { ...o, rand: rng.next() });
    }
    // collapsed mezzanine / escalator debris
    b.boxM('metalDark', 14, 0.3, 3.0, trs(-4, 1.2, 8, 0.1, 0.4, 0.5), o);
    b.boxM('steel', 10, 0.2, 0.6, trs(4, 0.8, 4, -0.2, 0.9, 0.3), o);
    for (let i = 0; i < 12; i++) {
      b.boxM('metal', rng.range(2, 5), 0.15, rng.range(0.4, 1.2), trs(rng.range(-10, 10), rng.range(0.2, 2.4), rng.range(-6, 10), rng.range(-1, 1), rng.range(0, 6), rng.range(-1, 1)), o);
    }

    // shattered cladding shards on the plaza
    for (let i = 0; i < 220; i++) {
      const a = rng.range(0, Math.PI * 2);
      const r = rng.range(halfW, HERO_PLOT / 2);
      const px = Math.cos(a) * r;
      const pz = Math.sin(a) * r * 1.2;
      b.boxM('glass', rng.range(0.15, 0.9), 0.03, rng.range(0.15, 0.9), trs(px, 0.18, pz, 0, rng.range(0, 6.28), 0), { ...o, rand: rng.next() });
    }

    // bent rebar bursting out of the facade at ground level + on the plaza
    for (let i = 0; i < 130; i++) {
      const side = rng.int(0, 3);
      const t = rng.range(-0.5, 0.5);
      let px = 0, pz = 0, nx = 0, nz = 0;
      if (side === 0) { px = t * lvl0.w; pz = halfD; nx = 0; nz = 1; }
      else if (side === 1) { px = t * lvl0.w; pz = -halfD; nx = 0; nz = -1; }
      else if (side === 2) { px = halfW; pz = t * lvl0.d; nx = 1; nz = 0; }
      else { px = -halfW; pz = t * lvl0.d; nx = -1; nz = 0; }
      const y = rng.range(0.2, Math.min(16, H * 0.2));
      const len = rng.range(0.4, 2.8);
      const out = rng.range(0.2, 1.6);
      const dx = rng.range(-0.6, 0.6);
      const dy = rng.range(0.2, 1.8);
      b.pipe('rebar', V(px + nx * 0.1, y, pz + nz * 0.1), V(px + nx * out + dx, y + dy, pz + nz * out + dx), 0.017, 4, o);
    }
    // loose bars jutting from the rubble
    for (let i = 0; i < 90; i++) {
      const a = rng.range(0, Math.PI * 2);
      const r = rng.range(4, HERO_PLOT / 2 - 3);
      const px = Math.cos(a) * r;
      const pz = Math.sin(a) * r;
      const l = rng.range(0.6, 3.2);
      b.pipe('rebar', V(px, 0.2, pz), V(px + rng.range(-1.4, 1.4), 0.2 + l, pz + rng.range(-1.4, 1.4)), 0.016, 4, o);
    }

    // charred debris field in the street
    for (let i = 0; i < 40; i++) {
      const a = rng.range(0, Math.PI * 2);
      const r = rng.range(HERO_PLOT / 2, HERO_PLOT / 2 + 30);
      const px = Math.cos(a) * r;
      const pz = Math.sin(a) * r;
      b.boxM('rubble', rng.range(0.4, 2.2), rng.range(0.1, 0.5), rng.range(0.4, 2.0), trs(px, 0.2, pz, rng.range(-0.3, 0.3), rng.range(0, 6.28), rng.range(-0.3, 0.3)), o);
    }

    const built = b.finalize();
    for (const g of built) {
      const mat = (this.lib.prop as unknown as Record<string, MeshStandardMaterial>)[g.mat];
      if (!mat) continue;
      const mesh = new Mesh(g.geometry, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.name = `ruin:${g.mat}`;
      this.rumble.add(mesh);
      this.meshes.push(mesh);
    }
  }

  private rubblePile(b: Builder, x: number, z: number, r: number, h: number, seed: number, o: { group: string; rand?: number }) {
    const rng = new RNG(seed);
    // dust skirt
    b.cyl('rubble', r * 1.5, r * 1.75, 0.06, x, 0.17, z, o, 10);
    const n = Math.max(6, Math.round(r * 5));
    for (let i = 0; i < n; i++) {
      const a = rng.range(0, Math.PI * 2);
      const rr = Math.sqrt(rng.next()) * r;
      const px = x + Math.cos(a) * rr;
      const pz = z + Math.sin(a) * rr;
      const s = rng.range(0.2, 0.9) * (1 - rr / (r * 1.5));
      const py = 0.18 + rng.range(0, 1) * h * (1 - rr / r) * 0.85;
      b.boxM('rubble', s * 2.4, s * 1.1, s * 1.8, trs(px, py, pz, rng.range(-0.5, 0.5), rng.range(0, 6.28), rng.range(-0.5, 0.5)), o);
      if (rng.chance(0.25)) {
        b.boxM('concreteDark', s * 1.7, s * 0.5, s * 1.3, trs(px, py + s, pz, rng.range(-0.4, 0.4), rng.range(0, 6.28), rng.range(-0.4, 0.4)), o);
      }
    }
    // rebar tangles
    for (let i = 0; i < Math.round(r * 2); i++) {
      const a = rng.range(0, Math.PI * 2);
      const rr = rng.range(0, r);
      const px = x + Math.cos(a) * rr;
      const pz = z + Math.sin(a) * rr;
      const y0 = 0.2 + rng.range(0, h * 0.5);
      b.pipe('rebar', V(px, y0, pz), V(px + rng.range(-1.2, 1.2), y0 + rng.range(0.4, 2.0), pz + rng.range(-1.2, 1.2)), 0.014, 4, o);
    }
  }

  // ---------------------------------------------------------------- plants

  private buildPlants(L: HeroLayout) {
    const rng = this.rng;
    const b = new Builder(4242);
    const o = { group: 'plant' };
    const lvl0 = L.levels[0];
    const halfW = lvl0.w / 2;
    const halfD = lvl0.d / 2;

    // vine mats climbing the podium
    for (let i = 0; i < 90; i++) {
      const side = rng.int(0, 3);
      const t = rng.range(-0.5, 0.5);
      let px = 0, pz = 0, nx = 0, nz = 0, ry = 0;
      if (side === 0) { px = t * lvl0.w; pz = halfD + 0.15; nz = 1; ry = 0; }
      else if (side === 1) { px = t * lvl0.w; pz = -halfD - 0.15; nz = -1; ry = Math.PI; }
      else if (side === 2) { px = halfW + 0.15; pz = t * lvl0.d; nx = 1; ry = Math.PI / 2; }
      else { px = -halfW - 0.15; pz = t * lvl0.d; nx = -1; ry = -Math.PI / 2; }
      const h = rng.range(1.4, Math.min(11, L.podiumTop));
      const w = rng.range(0.2, 0.9);
      b.box('foliageDry', w, h, 0.1, px, h / 2 + 0.2, pz, o, ry);
      if (rng.chance(0.55)) b.box('foliage', w * 0.8, h * 0.5, 0.12, px + nx * 0.02, h * 0.4, pz + nz * 0.02, o, ry);
    }
    // weeds and saplings in the rubble
    for (let i = 0; i < 60; i++) {
      const a = rng.range(0, Math.PI * 2);
      const r = rng.range(halfW, HERO_PLOT / 2);
      kit.shrub(b, Math.cos(a) * r, 0.2, Math.sin(a) * r, rng.range(0.25, 1.0), rng.int(1, 9999), o, rng.chance(0.4));
    }
    for (let i = 0; i < 12; i++) {
      const a = rng.range(0, Math.PI * 2);
      const r = rng.range(halfW + 2, HERO_PLOT / 2);
      kit.tree(b, Math.cos(a) * r, Math.sin(a) * r, rng.range(2.0, 5.0), rng.int(1, 9999), o, true, 0.2);
    }
    const built = b.finalize();
    for (const g of built) {
      const mat = (this.lib.prop as unknown as Record<string, MeshStandardMaterial>)[g.mat];
      if (!mat) continue;
      const mesh = new Mesh(g.geometry, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.plants.add(mesh);
      this.meshes.push(mesh);
    }
  }

  // ---------------------------------------------------------------- fire / smoke

  private buildFires(L: HeroLayout) {
    const rng = new RNG(9911);
    const glowTex = this.lib.textures.glow.map!;
    const smokeTex = this.lib.textures.smoke.map!;

    const fireSpots: { x: number; y: number; z: number; s: number }[] = [];
    for (let i = 0; i < 7; i++) {
      const a = rng.range(0, Math.PI * 2);
      const r = rng.range(6, HERO_PLOT / 2 - 6);
      fireSpots.push({ x: Math.cos(a) * r, y: 0.4, z: Math.sin(a) * r, s: rng.range(0.8, 2.4) });
    }
    // one fire part-way up the broken tower
    fireSpots.push({ x: -6, y: Math.max(4, L.height * 0.28), z: 8, s: 2.2 });
    fireSpots.push({ x: 7, y: Math.max(3, L.height * 0.2), z: -10, s: 1.6 });

    for (const f of fireSpots) {
      const mat = new SpriteMaterial({
        map: glowTex,
        color: new Color(2.4, 0.95, 0.25),
        transparent: true,
        opacity: 0.75,
        blending: AdditiveBlending,
        depthWrite: false,
      });
      this.fireMats.push(mat);
      const s = new Sprite(mat);
      s.position.set(f.x, f.y, f.z);
      s.scale.setScalar(f.s * 2.4);
      this.fires.add(s);
      this.flameLights.push({ sprite: s, base: f.s });

      // ember dust
      const emberMat = new SpriteMaterial({
        map: glowTex,
        color: new Color(2.0, 0.5, 0.12),
        transparent: true,
        opacity: 0.5,
        blending: AdditiveBlending,
        depthWrite: false,
      });
      const e = new Sprite(emberMat);
      e.position.set(f.x + rng.range(-2, 2), f.y + rng.range(0.5, 4), f.z + rng.range(-2, 2));
      e.scale.setScalar(f.s * 1.2);
      this.fires.add(e);

      // smoke column
      for (let k = 0; k < 5; k++) {
        const sm = new SpriteMaterial({
          map: smokeTex,
          color: new Color(0.19, 0.17, 0.16),
          transparent: true,
          opacity: 0.30 - k * 0.04,
          depthWrite: false,
        });
        this.smokeMats.push(sm);
        const sp = new Sprite(sm);
        sp.position.set(f.x + k * 1.2, f.y + 3 + k * 6.5, f.z + k * 0.8);
        sp.scale.setScalar(6 + k * 5.5);
        this.smoke.add(sp);
        this.smokeSprites.push({ s: sp, phase: rng.range(0, 6.28), speed: rng.range(0.05, 0.16), base: sp.scale.x });
      }
    }
  }

  // ---------------------------------------------------------------- ash

  private buildAsh(radius: number) {
    const n = 2600;
    const pos = new Float32Array(n * 3);
    this.ashVel = new Float32Array(n * 3);
    const rng = new RNG(1234);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = rng.range(-radius, radius);
      pos[i * 3 + 1] = rng.range(0, 90);
      pos[i * 3 + 2] = rng.range(-radius, radius);
      this.ashVel[i * 3] = rng.range(-0.25, 0.6);
      this.ashVel[i * 3 + 1] = -rng.range(0.4, 1.6);
      this.ashVel[i * 3 + 2] = rng.range(-0.3, 0.3);
    }
    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(pos, 3));
    const tex = this.lib.textures.glow.map!;
    this.ashMat = new PointsMaterial({
      size: 0.22,
      map: tex,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      color: new Color(0.62, 0.60, 0.57),
      sizeAttenuation: true,
    });
    this.ash = new Points(geo, this.ashMat);
    this.ash.frustumCulled = false;
    this.group.add(this.ash);
  }

  // ---------------------------------------------------------------- runtime

  setMode(mode: 'final' | 'build' | 'ruin', damage: number, opts: { fire: boolean; ash: boolean; flora: boolean }) {
    this.group.visible = mode === 'ruin';
    this.fires.visible = opts.fire;
    this.plants.visible = opts.flora;
    this.ash.visible = opts.ash;
    this.smoke.visible = opts.fire;
    const d = damage;
    this.rumble.visible = d > 0.08;
    this.rumble.scale.setScalar(0.6 + 0.4 * Math.min(1, d * 1.4));
    this.plants.scale.setScalar(0.7 + 0.3 * Math.min(1, d * 2.0));
    for (const m of this.fireMats) m.opacity = 0.25 + 0.6 * d;
    for (const m of this.smokeMats) m.opacity = (0.10 + 0.22 * d) * 0.9;
    this.ashMat.opacity = 0.25 + 0.45 * d;
  }

  update(dt: number, time: number, cam: Vector3, intensity: number) {
    if (!this.group.visible) return;
    // flicker
    for (const f of this.flameLights) {
      const k = 0.8 + Math.sin(time * 9 + f.base * 13) * 0.12 + Math.sin(time * 23.3 + f.base) * 0.08;
      f.sprite.scale.setScalar(f.base * 2.4 * k);
    }
    for (const s of this.smokeSprites) {
      s.s.position.y += s.speed * (6 + intensity * 10) * dt;
      s.s.position.x += Math.sin(time * 0.3 + s.phase) * 0.6 * dt;
      const k = 1 + Math.sin(time * 0.5 + s.phase) * 0.06;
      if (s.s.position.y > 170) {
        s.s.position.y = 8;
        s.s.scale.setScalar(s.base);
      } else {
        s.s.scale.setScalar(s.s.scale.x * (1 + dt * 0.16) * k);
      }
    }
    // ash fall around the camera
    const attr = this.ash.geometry.getAttribute('position') as BufferAttribute;
    const arr = attr.array as Float32Array;
    const vel = this.ashVel;
    const R = 160;
    for (let i = 0; i < arr.length; i += 3) {
      arr[i] += (vel[i] + Math.sin(time * 0.4 + i) * 0.12) * dt;
      arr[i + 1] += vel[i + 1] * dt;
      arr[i + 2] += vel[i + 2] * dt;
      if (arr[i + 1] < 0) {
        arr[i + 1] += 90;
        arr[i] = cam.x + (((arr[i] - cam.x + R) % (2 * R)) + 2 * R) % (2 * R) - R;
        arr[i + 2] = cam.z + (((arr[i + 2] - cam.z + R) % (2 * R)) + 2 * R) % (2 * R) - R;
      }
      if (arr[i] > cam.x + R) arr[i] -= 2 * R;
      if (arr[i] < cam.x - R) arr[i] += 2 * R;
      if (arr[i + 2] > cam.z + R) arr[i + 2] -= 2 * R;
      if (arr[i + 2] < cam.z - R) arr[i + 2] += 2 * R;
    }
    attr.needsUpdate = true;
  }

  dispose() {
    for (const m of this.meshes) m.geometry.dispose();
    for (const m of this.fireMats) m.dispose();
    for (const m of this.smokeMats) m.dispose();
    this.ashMat.dispose();
    this.ash.geometry.dispose();
    this.group.clear();
  }
}
