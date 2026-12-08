// Hydrothermal vent field: black smokers with drifting plume particles,
// shimmering heat-light, bacterial mats, and tube-worm clusters.

import * as THREE from 'three';
import { makeShaderMaterial } from '../lib/materials.js';
import { terrainHeight } from './terrain.js';
import { NOISE, clamp, mulberry32 } from '../lib/math.js';
import { patchCaustics } from '../lib/materials.js';
import { mistSprite } from '../lib/textures.js';

export function buildVents() {
  const group = new THREE.Group();
  const rnd = mulberry32(8080);

  const sites = [
    { x: -30, z: 18, s: 1.0 },
    { x: -26, z: 26, s: 0.7 },
    { x: -36, z: 24, s: 0.55 },
    { x: -22, z: 12, s: 0.45 },
  ];

  const rockMat = new THREE.MeshStandardMaterial({ color: 0x23262a, roughness: 0.9, metalness: 0.15 });
  patchCaustics(rockMat, { strength: 0.6, scale: 0.18, tint: new THREE.Color(0.25, 0.9, 0.8) });

  const chimneys = [];
  for (const site of sites) {
    const y0 = terrainHeight(site.x, site.z);
    const h = (4 + rnd() * 7) * site.s;
    const rTop = (0.35 + rnd() * 0.4) * site.s;
    const rBot = rTop * (2.2 + rnd() * 1.2);
    const geo = new THREE.CylinderGeometry(rTop, rBot, h, 12, 14, true);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const t = y / h + 0.5;
      const ang = Math.atan2(z, x);
      const lump = NOISE.fbm3(Math.cos(ang) * 2, y * 0.4, Math.sin(ang) * 2, 3) * 0.35;
      const rr = Math.sqrt(x * x + z * z) * (1 + lump) * (1 + Math.pow(t, 3) * 0.5);
      p.setXYZ(i, Math.cos(ang) * rr, y + Math.sin(ang * 4) * 0.1, Math.sin(ang) * rr);
    }
    geo.computeVertexNormals();
    // mineraL banding via vertex colour
    const col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const t = clamp(p.getY(i) / h + 0.5, 0, 1);
      const band = Math.sin(t * 20 + NOISE.noise2(t * 6, 1) * 4) * 0.5 + 0.5;
      const c = new THREE.Color(0x262a2e).lerp(new THREE.Color(0x6e5a3a), band * t * 0.7);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.25, side: THREE.DoubleSide });
    patchCaustics(mat, { strength: 0.5, scale: 0.18 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(site.x, y0 + h / 2 - 0.4, site.z);
    mesh.castShadow = true;
    group.add(mesh);
    chimneys.push({ mesh, h, top: new THREE.Vector3(site.x, y0 + h - 0.6, site.z), phase: rnd() * 6.28 });

    // bacterial mat around the base
    const matGeo = new THREE.CircleGeometry(rTop * 6.5, 22);
    matGeo.rotateX(-Math.PI / 2);
    const mp = matGeo.attributes.position;
    for (let i = 0; i < mp.count; i++) {
      mp.setY(i, NOISE.noise2(mp.getX(i) * 0.7, mp.getZ(i) * 0.7) * 0.15);
    }
    matGeo.computeVertexNormals();
    const bacterial = new THREE.Mesh(
      matGeo,
      new THREE.MeshStandardMaterial({ color: 0x59603a, roughness: 0.95 })
    );
    patchCaustics(bacterial.material, { strength: 1.0, scale: 0.3 });
    bacterial.position.set(site.x, y0 + 0.08, site.z);
    group.add(bacterial);
  }

  // ---- smoke plumes: soft particles rising and billowing ------------------
  const MIST = mistSprite(128);
  const plumes = [];
  for (const ch of chimneys) {
    const N = 46;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(N * 3);
    const life = new Float32Array(N);
    const seed = new Float32Array(N);
    const sz = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      life[i] = Math.random();
      seed[i] = Math.random() * 100;
      sz[i] = 0.5 + Math.random();
      pos[i * 3] = ch.top.x;
      pos[i * 3 + 1] = ch.top.y;
      pos[i * 3 + 2] = ch.top.z;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aLife', new THREE.BufferAttribute(life, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sz, 1));
    const mat = makeShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uTex: { value: MIST },
        uTop: { value: ch.top.clone() },
        uHeat: { value: 0.55 },
      },
      vertexShader: /* glsl */ `
        attribute float aLife; attribute float aSeed; attribute float aSize;
        uniform float uTime; uniform vec3 uTop;
        varying float vLife; varying float vSeed;
        void main(){
          float t = fract(aLife + uTime * 0.075 + aSeed*0.37);
          vec3 p = uTop;
          p.y += t * 13.0;
          p.x += sin(aSeed + uTime*0.6 + t*5.0) * t * 2.4;
          p.z += cos(aSeed*1.7 + uTime*0.5 + t*4.0) * t * 2.4;
          vec4 mv = modelViewMatrix * vec4(p,1.0);
          gl_PointSize = (70.0 + t*180.0) * aSize / -mv.z;
          vLife = t; vSeed = aSeed;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `out highp vec4 FRAG_OUT;

        uniform sampler2D uTex; uniform float uHeat;
        varying float vLife; varying float vSeed;
        void main(){
          vec4 t = texture2D(uTex, gl_PointCoord);
          float a = t.a * (1.0 - vLife) * smoothstep(0.0,0.12,vLife) * 0.55;
          if (a < 0.004) discard;
          vec3 col = mix(vec3(0.05,0.09,0.09), vec3(0.35,0.28,0.22), (1.0-vLife)*uHeat);
          FRAG_OUT = vec4(col, a);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    group.add(pts);
    plumes.push(mat);
  }

  // heat light at the base of the biggest vent
  const heat = new THREE.PointLight(new THREE.Color(1.0, 0.45, 0.15), 20, 22, 2);
  heat.position.set(sites[0].x, terrainHeight(sites[0].x, sites[0].z) + 2, sites[0].z);
  group.add(heat);

  // ---- tube worms: white tubes with red plumes ---------------------------
  const wormGroup = new THREE.Group();
  const tubeMat = new THREE.MeshStandardMaterial({ color: 0xd8d2be, roughness: 0.7 });
  const plumeMat = new THREE.MeshStandardMaterial({
    color: 0xc02030,
    emissive: new THREE.Color(0x501014),
    emissiveIntensity: 0.6,
    roughness: 0.6,
  });
  for (const site of sites) {
    const y0 = terrainHeight(site.x, site.z);
    const n = Math.floor(10 + rnd() * 14);
    for (let i = 0; i < n; i++) {
      const a = rnd() * Math.PI * 2;
      const r = 1.2 + rnd() * 3.4;
      const x = site.x + Math.cos(a) * r;
      const z = site.z + Math.sin(a) * r;
      const h = 0.7 + rnd() * 1.8;
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, h, 5), tubeMat);
      tube.position.set(x, y0 + h / 2, z);
      tube.rotation.z = (rnd() - 0.5) * 0.3;
      tube.rotation.x = (rnd() - 0.5) * 0.3;
      wormGroup.add(tube);
      const plume = new THREE.Mesh(new THREE.SphereGeometry(0.11 + rnd() * 0.05, 6, 5), plumeMat);
      plume.position.set(x, y0 + h, z);
      plume.scale.y = 1.8;
      wormGroup.add(plume);
    }
  }
  group.add(wormGroup);

  function update(t) {
    for (const m of plumes) m.uniforms.uTime.value = t;
    heat.intensity = 14 + Math.sin(t * 2.3) * 4 + Math.sin(t * 9.0) * 2;
    wormGroup.rotation.y = Math.sin(t * 0.05) * 0.01;
  }

  return { group, update, heat };
}
