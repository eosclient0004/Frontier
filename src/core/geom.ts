import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CylinderGeometry,
  Euler,
  IcosahedronGeometry,
  Matrix4,
  PlaneGeometry,
  Quaternion,
  SphereGeometry,
  TorusGeometry,
  Vector3,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/**
 * Batch geometry builder.
 *
 * Every element pushed into the builder carries four extra vertex attributes that
 * the shared shader patch uses:
 *   aCenter  – element centroid in local space (construction "grow" animation)
 *   aBorn    – construction progress (0..1) at which the element is erected
 *   aRand    – stable per-element random (broken glass panels, lit windows, char)
 *   aRuin    – world height above which apocalypse collapse culls the element
 *
 * Geometry is merged per (material, visibility-group) so a 40 storey tower with
 * ~50k pieces still draws in a couple of hundred calls.
 */

export interface BuildOpt {
  born?: number;
  rand?: number;
  ruin?: number;
  group?: string;
}

interface Bucket {
  mat: string;
  group: string;
  geos: BufferGeometry[];
}

export interface BuiltGeometry {
  mat: string;
  group: string;
  geometry: BufferGeometry;
  tris: number;
}

const V = new Vector3();

export class Builder {
  private buckets = new Map<string, Bucket>();
  private counter = 0;
  private uvTiles: Record<string, number> = {};
  private defaultTile = 2.2;
  /** World-space / local-space extents of everything added. */
  readonly bounds = { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity, minZ: Infinity, maxZ: -Infinity };

  constructor(private seed = 1) {}

  setUvTiles(map: Record<string, number>) {
    this.uvTiles = map;
    return this;
  }

  private tile(mat: string) {
    return this.uvTiles[mat] ?? this.defaultTile;
  }

  private bucket(mat: string, group: string): Bucket {
    const key = `${mat}|${group}`;
    let b = this.buckets.get(key);
    if (!b) {
      b = { mat, group, geos: [] };
      this.buckets.set(key, b);
    }
    return b;
  }

  private randOf(o?: BuildOpt): number {
    if (o?.rand !== undefined) return o.rand;
    // stable hash of the element index
    let h = Math.imul((this.counter + 1) | 0, 2654435761) ^ Math.imul(this.seed | 0, 2246822519);
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
  }

  private commit(mat: string, geo: BufferGeometry, opt?: BuildOpt) {
    const group = opt?.group ?? 'default';
    const idx = this.counter++;
    const rand = this.randOf(opt);

    geo.computeBoundingBox();
    const bb = geo.boundingBox!;
    bb.getCenter(V);

    const count = geo.attributes.position.count;
    const center = new Float32Array(count * 3);
    const rnd = new Float32Array(count);
    const born = new Float32Array(count);
    const ruin = new Float32Array(count);
    const bornVal = opt?.born ?? 0;
    const ruinVal = opt?.ruin ?? 1e5;
    for (let i = 0; i < count; i++) {
      center[i * 3] = V.x;
      center[i * 3 + 1] = V.y;
      center[i * 3 + 2] = V.z;
      rnd[i] = rand;
      born[i] = bornVal;
      ruin[i] = ruinVal;
    }
    geo.setAttribute('aCenter', new BufferAttribute(center, 3));
    geo.setAttribute('aRand', new BufferAttribute(rnd, 1));
    geo.setAttribute('aBorn', new BufferAttribute(born, 1));
    geo.setAttribute('aRuin', new BufferAttribute(ruin, 1));

    if (!geo.index) {
      const n = geo.attributes.position.count;
      geo.setIndex(Array.from({ length: n }, (_, i) => i));
    }

    const b = bb.clone();
    this.bounds.minX = Math.min(this.bounds.minX, b.min.x);
    this.bounds.maxX = Math.max(this.bounds.maxX, b.max.x);
    this.bounds.minY = Math.min(this.bounds.minY, b.min.y);
    this.bounds.maxY = Math.max(this.bounds.maxY, b.max.y);
    this.bounds.minZ = Math.min(this.bounds.minZ, b.min.z);
    this.bounds.maxZ = Math.max(this.bounds.maxZ, b.max.z);

    this.bucket(mat, group).geos.push(geo);
    void idx;
  }

  // ---------------------------------------------------------------- primitives

  /** Axis-aligned box, dimensions in metres. */
  box(mat: string, w: number, h: number, d: number, x: number, y: number, z: number, opt?: BuildOpt, ry = 0) {
    const geo = boxGeo(w, h, d, this.tile(mat));
    if (ry !== 0) geo.applyMatrix4(new Matrix4().makeRotationY(ry));
    geo.translate(x, y, z);
    this.commit(mat, geo, opt);
    return this;
  }

  /** Box with an arbitrary transform. */
  boxM(mat: string, w: number, h: number, d: number, m: Matrix4, opt?: BuildOpt) {
    const geo = boxGeo(w, h, d, this.tile(mat));
    geo.applyMatrix4(m);
    this.commit(mat, geo, opt);
    return this;
  }

  /** Box with full position / euler / scale (used for sloped members). */
  boxT(
    mat: string,
    w: number, h: number, d: number,
    pos: Vector3, euler: Euler, opt?: BuildOpt,
  ) {
    const geo = boxGeo(w, h, d, this.tile(mat));
    const m = new Matrix4().compose(pos, new Quaternion().setFromEuler(euler), new Vector3(1, 1, 1));
    geo.applyMatrix4(m);
    this.commit(mat, geo, opt);
    return this;
  }

  cyl(mat: string, rTop: number, rBot: number, h: number, x: number, y: number, z: number, opt?: BuildOpt, seg = 12, open = false) {
    const geo = cylGeo(rTop, rBot, h, seg, this.tile(mat), open);
    geo.translate(x, y, z);
    this.commit(mat, geo, opt);
    return this;
  }

  cylM(mat: string, rTop: number, rBot: number, h: number, seg: number, m: Matrix4, opt?: BuildOpt, open = false) {
    const geo = cylGeo(rTop, rBot, h, seg, this.tile(mat), open);
    geo.applyMatrix4(m);
    this.commit(mat, geo, opt);
    return this;
  }

  /** Round bar / pipe between two points. */
  pipe(mat: string, a: Vector3, b: Vector3, r: number, seg = 8, opt?: BuildOpt) {
    const dir = new Vector3().subVectors(b, a);
    const len = dir.length();
    if (len < 1e-4) return this;
    dir.normalize();
    const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir);
    const m = new Matrix4().compose(
      new Vector3().addVectors(a, b).multiplyScalar(0.5),
      q,
      new Vector3(1, 1, 1),
    );
    this.cylM(mat, r, r, len, seg, m, opt, true);
    return this;
  }

  /** Flat quad facing +Z, sized w×h. */
  quad(mat: string, w: number, h: number, m: Matrix4, opt?: BuildOpt) {
    const geo = quadGeo(w, h, this.tile(mat));
    geo.applyMatrix4(m);
    this.commit(mat, geo, opt);
    return this;
  }

  torus(mat: string, R: number, r: number, tubular: number, radial: number, m: Matrix4, opt?: BuildOpt) {
    const geo = new TorusGeometry(R, r, radial, tubular);
    geo.applyMatrix4(m);
    this.commit(mat, geo, opt);
    return this;
  }

  sphere(mat: string, r: number, x: number, y: number, z: number, opt?: BuildOpt, seg = 12) {
    const geo = new SphereGeometry(r, seg, Math.max(6, seg >> 1));
    geo.translate(x, y, z);
    this.commit(mat, geo, opt);
    return this;
  }

  ico(mat: string, r: number, x: number, y: number, z: number, opt?: BuildOpt, detail = 1) {
    const geo = new IcosahedronGeometry(r, detail);
    if (!geo.attributes.uv) {
      const n = geo.attributes.position.count;
      geo.setAttribute('uv', new BufferAttribute(new Float32Array(n * 2), 2));
    }
    geo.translate(x, y, z);
    this.commit(mat, geo, opt);
    return this;
  }

  /** Tapered cone along +Y (lamp shades, rubble peaks, rocket-like props). */
  cone(mat: string, r: number, h: number, x: number, y: number, z: number, opt?: BuildOpt, seg = 10) {
    const geo = cylGeo(0.0001, r, h, seg, this.tile(mat), true);
    geo.translate(x, y, z);
    this.commit(mat, geo, opt);
    return this;
  }

  addGeo(mat: string, geo: BufferGeometry, m: Matrix4, opt?: BuildOpt) {
    geo.applyMatrix4(m);
    if (!geo.attributes.uv) {
      const n = geo.attributes.position.count;
      geo.setAttribute('uv', new BufferAttribute(new Float32Array(n * 2), 2));
    }
    this.commit(mat, geo, opt);
    return this;
  }

  // ---------------------------------------------------------------- output

  finalize(): BuiltGeometry[] {
    const out: BuiltGeometry[] = [];
    for (const bucket of this.buckets.values()) {
      if (!bucket.geos.length) continue;
      const merged = mergeGeometries(bucket.geos, false);
      if (!merged) {
        console.warn('merge failed for', bucket.mat);
        continue;
      }
      merged.computeBoundingSphere();
      const tris = merged.index ? merged.index.count / 3 : merged.attributes.position.count / 3;
      merged.clearGroups();
      for (const g of bucket.geos) g.dispose();
      out.push({ mat: bucket.mat, group: bucket.group, geometry: merged, tris });
    }
    this.buckets.clear();
    return out;
  }
}

// ---------------------------------------------------------------- geometry factories

let geoCache = new Map<string, BufferGeometry>();

/** Box with per-face UVs scaled to metric size so textures tile consistently. */
export function boxGeo(w: number, h: number, d: number, tile = 2.2): BufferGeometry {
  const g = new BoxGeometry(w, h, d, 1, 1, 1);
  const uv = g.attributes.uv as BufferAttribute;
  // groups: +X, -X, +Y, -Y, +Z, -Z — 4 verts each
  const sizes: [number, number][] = [
    [d / tile, h / tile],
    [d / tile, h / tile],
    [w / tile, d / tile],
    [w / tile, d / tile],
    [w / tile, h / tile],
    [w / tile, h / tile],
  ];
  for (let f = 0; f < 6; f++) {
    const [su, sv] = sizes[f];
    for (let i = 0; i < 4; i++) {
      const k = f * 4 + i;
      uv.setXY(k, uv.getX(k) * su, uv.getY(k) * sv);
    }
  }
  uv.needsUpdate = true;
  return g;
}

export function cylGeo(rt: number, rb: number, h: number, seg: number, tile = 2.2, open = false): BufferGeometry {
  const g = new CylinderGeometry(rt, rb, h, Math.max(3, seg), 1, open);
  const uv = g.attributes.uv as BufferAttribute;
  const circ = Math.PI * (rt + rb);
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (circ / tile), uv.getY(i) * (h / tile));
  uv.needsUpdate = true;
  return g;
}

export function quadGeo(w: number, h: number, tile = 2.2): BufferGeometry {
  const g = new PlaneGeometry(w, h, 1, 1);
  const uv = g.attributes.uv as BufferAttribute;
  if (uv) for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (w / tile), uv.getY(i) * (h / tile));
  return g;
}

export function disposeCache() {
  for (const g of geoCache.values()) g.dispose();
  geoCache = new Map();
}

export function cached<T extends BufferGeometry>(key: string, make: () => T): T {
  let g = geoCache.get(key) as T | undefined;
  if (!g) {
    g = make();
    geoCache.set(key, g);
  }
  return g;
}

/** Build a transform from position / euler / scale. */
export function trs(
  x = 0, y = 0, z = 0,
  rx = 0, ry = 0, rz = 0,
  sx = 1, sy = 1, sz = 1,
): Matrix4 {
  return new Matrix4().compose(
    new Vector3(x, y, z),
    new Quaternion().setFromEuler(new Euler(rx, ry, rz, 'YXZ')),
    new Vector3(sx, sy, sz),
  );
}

/** Align +Z of a quad with an arbitrary direction (used for angled glazing). */
export function lookMatrix(pos: Vector3, normal: Vector3, up = new Vector3(0, 1, 0)): Matrix4 {
  const z = normal.clone().normalize();
  const x = new Vector3().crossVectors(up, z).normalize();
  const y = new Vector3().crossVectors(z, x).normalize();
  return new Matrix4().makeBasis(x, y, z).setPosition(pos);
}

export const vec = (x = 0, y = 0, z = 0) => new Vector3(x, y, z);

/** Add the FX vertex attributes to a geometry that did not come from the Builder. */
export function addFxAttributes(geo: BufferGeometry, rand = 0.5, ruin = 1e5): BufferGeometry {
  if (geo.attributes.aCenter) return geo;
  geo.computeBoundingBox();
  const c = new Vector3();
  geo.boundingBox?.getCenter(c);
  const n = geo.attributes.position.count;
  const center = new Float32Array(n * 3);
  const rnd = new Float32Array(n).fill(rand);
  const born = new Float32Array(n);
  const ruinA = new Float32Array(n).fill(ruin);
  for (let i = 0; i < n; i++) {
    center[i * 3] = c.x;
    center[i * 3 + 1] = c.y;
    center[i * 3 + 2] = c.z;
  }
  geo.setAttribute('aCenter', new BufferAttribute(center, 3));
  geo.setAttribute('aRand', new BufferAttribute(rnd, 1));
  geo.setAttribute('aBorn', new BufferAttribute(born, 1));
  geo.setAttribute('aRuin', new BufferAttribute(ruinA, 1));
  return geo;
}
