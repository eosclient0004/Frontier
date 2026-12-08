// Offline preview renders (no WebGL): a tiny z-buffer rasterizer used to QA
// silhouettes, UV mapping and skin patterns. Writes PNGs to ./preview.
// Usage: node scripts/render-preview.mjs
import * as THREE from 'three';
import sharp from 'sharp';
import fs from 'fs';
import { SPECIES_ORDER } from '../src/fish/species.js';
import { createFish } from '../src/fish/fish.js';

fs.mkdirSync('preview', { recursive: true });
const time = { value: 0 };

const s2l = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));

function sampleTex(tex, u, v) {
  const img = tex.image;
  const w = img.width, h = img.height;
  let x = Math.floor((u - Math.floor(u)) * w);
  let y = Math.floor((v - Math.floor(v)) * h);
  x = Math.min(w - 1, Math.max(0, x));
  y = Math.min(h - 1, Math.max(0, y));
  const i = (y * w + x) * 4;
  return [s2l(img.data[i] / 255), s2l(img.data[i + 1] / 255), s2l(img.data[i + 2] / 255), img.data[i + 3] / 255];
}

function renderFish(fish, opts = {}) {
  const W = opts.w ?? 900, H = opts.h ?? 560;
  const color = new Float32Array(W * H * 3);
  const depth = new Float32Array(W * H).fill(Infinity);

  // background: studio gradient
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const t = y / H;
      const i = (y * W + x) * 3;
      color[i] = 0.012 + t * 0.03;
      color[i + 1] = 0.05 + t * 0.10;
      color[i + 2] = 0.075 + t * 0.13;
    }
  }

  const cam = new THREE.PerspectiveCamera(opts.fov ?? 32, W / H, 0.01, 100);
  const s = fish.def.length;
  const dist = s * (opts.zoom ?? 2.1);
  const ax = opts.cam ?? [0.42, 0.16, 0.9];
  cam.position.set(dist * ax[0], dist * ax[1], dist * ax[2]);
  cam.lookAt(new THREE.Vector3(0, 0, 0));
  cam.updateMatrixWorld(true);
  const view = cam.matrixWorldInverse;
  const proj = cam.projectionMatrix;

  const light = new THREE.Vector3(0.5, 0.75, 0.75).normalize();
  const fillL = new THREE.Vector3(-0.7, -0.2, 0.4).normalize();

  fish.root.updateMatrixWorld(true);
  const meshes = [];
  fish.root.traverse((o) => {
    if (o.isMesh && o.visible && o.material && !o.isInstancedMesh) meshes.push(o);
  });

  const v = new THREE.Vector3();
  const n = new THREE.Vector3();
  const nMat = new THREE.Matrix3();

  for (const mesh of meshes) {
    const g = mesh.geometry;
    const pos = g.attributes.position;
    const uv = g.attributes.uv;
    const nor = g.attributes.normal;
    const idx = g.index ? g.index.array : null;
    const tri = idx ? idx.length / 3 : pos.count / 3;
    const tex = mesh.material.map;
    const baseColor = mesh.material.color
      ? [s2l(mesh.material.color.r), s2l(mesh.material.color.g), s2l(mesh.material.color.b)]
      : [0.6, 0.6, 0.6];
    const alphaBlend = mesh.material.transparent;
    nMat.getNormalMatrix(mesh.matrixWorld);

    const verts = [];
    for (let i = 0; i < pos.count; i++) {
      const p = new THREE.Vector3().fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld);
      const nn = new THREE.Vector3().fromBufferAttribute(nor, i).applyMatrix3(nMat).normalize();
      verts.push({ p, nn, u: uv ? uv.getX(i) : 0, v: uv ? uv.getY(i) : 0 });
    }
    for (let t = 0; t < tri; t++) {
      const a = verts[idx ? idx[t * 3] : t * 3];
      const b = verts[idx ? idx[t * 3 + 1] : t * 3 + 1];
      const c = verts[idx ? idx[t * 3 + 2] : t * 3 + 2];
      // project
      const pa = a.p.clone().applyMatrix4(view).applyMatrix4(proj);
      const pb = b.p.clone().applyMatrix4(view).applyMatrix4(proj);
      const pc = c.p.clone().applyMatrix4(view).applyMatrix4(proj);
      const va = a.p.clone().applyMatrix4(view).z;
      const vb = b.p.clone().applyMatrix4(view).z;
      const vc = c.p.clone().applyMatrix4(view).z;
      if (va > -0.01 || vb > -0.01 || vc > -0.01) continue;
      const ax = (pa.x * 0.5 + 0.5) * W, ay = (-pa.y * 0.5 + 0.5) * H;
      const bx = (pb.x * 0.5 + 0.5) * W, by = (-pb.y * 0.5 + 0.5) * H;
      const cx = (pc.x * 0.5 + 0.5) * W, cy = (-pc.y * 0.5 + 0.5) * H;
      const area = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
      const minX = Math.max(0, Math.floor(Math.min(ax, bx, cx)));
      const maxX = Math.min(W - 1, Math.ceil(Math.max(ax, bx, cx)));
      const minY = Math.max(0, Math.floor(Math.min(ay, by, cy)));
      const maxY = Math.min(H - 1, Math.ceil(Math.max(ay, by, cy)));
      if (maxX < minX || maxY < minY) continue;

      for (let y = minY; y <= maxY; y++) {
        for (let x = minX; x <= maxX; x++) {
          const px = x + 0.5, py = y + 0.5;
          let w0 = ((bx - ax) * (py - ay) - (by - ay) * (px - ax)) / area;
          let w1 = ((cx - bx) * (py - by) - (cy - by) * (px - bx)) / area;
          let w2 = ((ax - cx) * (py - cy) - (ay - cy) * (px - cx)) / area;
          // barycentric: w0 -> a, w1 -> b, w2 -> c (area sign handled)
          let ba = 1 - w1 - w2, bb = w1, bc = w2;
          if (Math.abs(area) < 1e-9) { ba = 1; bb = 0; bc = 0; }
          if (ba < -0.002 || bb < -0.002 || bc < -0.002) continue;
          const z = ba * va + bb * vb + bc * vc;
          const di = y * W + x;
          if (z >= depth[di]) continue;
          const u = ba * a.u + bb * b.u + bc * c.u;
          const vv = ba * a.v + bb * b.v + bc * c.v;
          const texel = tex ? sampleTex(tex, u, vv) : [baseColor[0], baseColor[1], baseColor[2], 1];
          if (alphaBlend && texel[3] < 0.35) continue;
          n.copy(a.nn).multiplyScalar(ba).addScaledVector(b.nn, bb).addScaledVector(c.nn, bc);
          if (n.lengthSq() < 1e-9) continue;
          n.normalize();
          let lam = Math.abs(n.dot(light));
          let lam2 = Math.abs(n.dot(fillL));
          const shade = 0.34 + 0.68 * lam + 0.22 * lam2;
          depth[di] = z;
          const ci = di * 3;
          // simple fresnel-ish rim
          const rim = Math.pow(1 - Math.abs(n.z), 3) * 0.12;
          color[ci] = texel[0] * shade + rim * 0.3;
          color[ci + 1] = texel[1] * shade + rim * 0.6;
          color[ci + 2] = texel[2] * shade + rim * 0.7;
        }
      }
    }
  }

  // ACES-ish tone map + sRGB encode
  const out = Buffer.alloc(W * H * 4);
  for (let i = 0; i < W * H; i++) {
    for (let k = 0; k < 3; k++) {
      let c = Math.max(0, color[i * 3 + k] * 1.05);
      c = (c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14);
      c = c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
      out[i * 4 + k] = Math.min(255, Math.round(c * 255));
    }
    out[i * 4 + 3] = 255;
  }
  return sharp(out, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
}

async function main() {
  const files = [];
  for (const id of SPECIES_ORDER) {
    const fish = createFish(id, time);
    const buf = await renderFish(fish, { w: 1000, h: 620 });
    const path = `preview/${id}.png`;
    fs.writeFileSync(path, buf);
    const buf34 = await renderFish(fish, { w: 900, h: 640, cam: [-0.95, 0.28, 0.7], fov: 34 });
    fs.writeFileSync(`preview/${id}-34.png`, buf34);
    files.push(path);
    // texture plate as well
    const tex = fish.bodyMaterial.map.image;
    await sharp(Buffer.from(tex.data), { raw: { width: tex.width, height: tex.height, channels: 4 } })
      .png()
      .toFile(`preview/${id}-albedo.png`);
    const finMost = fish.fins[fish.fins.caudal ? 'caudal' : Object.keys(fish.fins)[0]];
    if (finMost && finMost.material.map) {
      const ft = finMost.material.map.image;
      await sharp(Buffer.from(ft.data), { raw: { width: ft.width, height: ft.height, channels: 4 } })
        .png().toFile(`preview/${id}-fin.png`);
    }
    console.log('wrote', path);
    for (const [style, texObj] of Object.entries(fish.def.finStyles ? {} : {})) void style;
  }

  // contact sheet (2 columns)
  const cols = 2, cw = 760, ch = 471;
  const rows = Math.ceil(files.length / cols);
  const composites = [];
  for (let i = 0; i < files.length; i++) {
    const img = await sharp(files[i]).resize(cw, ch, { fit: 'contain', background: '#04141b' }).toBuffer();
    composites.push({ input: img, left: (i % cols) * cw, top: Math.floor(i / cols) * ch });
  }
  await sharp({ create: { width: cols * cw, height: rows * ch, channels: 4, background: '#04141b' } })
    .composite(composites)
    .png()
    .toFile('preview/contact-sheet.png');
  console.log('wrote preview/contact-sheet.png');
}

main();
