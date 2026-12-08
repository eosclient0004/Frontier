// ---------------------------------------------------------------------------
// ocean.js — the reef tank: sand, rocks, kelp, host anemone, marine snow,
// bubbles, god rays, surface shimmer. Everything procedural.
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { Img, toTexture, normalTextureFromHeight, fbm, hash2, smoothstep, clamp, mix } from '../fish/imagedata.js';
import { CAUSTIC_GLSL } from '../fish/materials.js';

export const FLOOR_Y = -3.15;
export const SURFACE_Y = 9.5;

// --- swaying geometry (kelp blades, anemone tentacles) ----------------------
export function patchKelpSway(material, timeUniform) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = timeUniform;
    shader.vertexShader = `uniform float uTime;\n` + shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
       {
         float ph = instanceMatrix[3].x * 1.7 + instanceMatrix[3].z * 2.3;
         float h = max(position.y + 1.7, 0.0);
         transformed.x += pow(h / 3.4, 1.7) * (0.42 * sin(uTime * 0.85 + ph) + 0.16 * sin(uTime * 1.7 + ph * 2.0));
         transformed.z += pow(h / 3.4, 1.7) * 0.22 * cos(uTime * 0.7 + ph * 1.3);
       }`,
    );
  };
  material.customProgramCacheKey = () => 'kelp';
  return material;
}

export function patchTentacleSway(material, timeUniform) {
  material.onBeforeCompile = ((orig) => (shader) => {
    orig(shader);
    shader.uniforms.uTime = timeUniform;
    shader.vertexShader = `uniform float uTime;\n` + shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
       {
         float ph = instanceMatrix[3].x * 2.1 + instanceMatrix[3].z * 1.7 + instanceMatrix[3].y;
         float bend = pow(clamp(position.y, 0.0, 1.0), 1.8);
         transformed.x += bend * (0.10 * sin(uTime * 1.15 + ph) + 0.04 * sin(uTime * 2.3 + ph * 2.0));
         transformed.z += bend * 0.09 * cos(uTime * 0.95 + ph * 1.4);
       }`,
    );
  })(material.onBeforeCompile);
  material.customProgramCacheKey = () => 'tentacle';
  return material;
}

// --- caustic lighting for ordinary PBR materials ---------------------------
export function patchCaustics(material, timeUniform, strength = 1) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = timeUniform;
    shader.uniforms.uCausStrength = { value: strength };
    shader.vertexShader = `varying vec3 vWPos;\n` + shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
       vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`,
    );
    shader.fragmentShader = `uniform float uTime; uniform float uCausStrength; varying vec3 vWPos;\n${CAUSTIC_GLSL}\n` +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `{
          float c = causticLight(vWPos, uTime, uCausStrength);
          outgoingLight *= 0.88 + c * 0.55;
          outgoingLight += vec3(0.008, 0.035, 0.045) * (0.4 + c * 0.8);
        }
        #include <opaque_fragment>`,
      );
  };
  material.customProgramCacheKey = () => 'caustic-' + strength.toFixed(2);
  return material;
}

// --- textures ---------------------------------------------------------------
function makeSandTextures() {
  const W = 1024, H = 1024;
  const img = new Img(W, H);
  const height = new Float32Array(W * H);
  img.fill((u, v, out) => {
    // wind/water ripples running slightly diagonally
    const rip = Math.sin((v * 26.0 + u * 3.5) * Math.PI * 2 + fbm(u * 3.2, v * 3.2, 3) * 3.4);
    const rip2 = Math.sin((u * 44.0 - v * 6.0) * Math.PI * 2 + fbm(u * 6.0, v * 6.0, 2) * 2.2);
    const coarse = fbm(u * 9, v * 9, 4);
    const grain = hash2(Math.floor(u * 900), Math.floor(v * 900));
    const fine = fbm(u * 300, v * 300, 2);
    let r = 196, g = 182, b = 148;
    r += (coarse - 0.5) * 34 + (fine - 0.5) * 22 + (grain - 0.5) * 16;
    g += (coarse - 0.5) * 30 + (fine - 0.5) * 18 + (grain - 0.5) * 14;
    b += (coarse - 0.5) * 24 + (fine - 0.5) * 14 + (grain - 0.5) * 10;
    // cool water cast
    r *= 0.92; b *= 1.06;
    // dark shell / pebble specks
    const speck = hash2(Math.floor(u * 220), Math.floor(v * 220));
    if (speck > 0.988) { r += 40; g += 36; b += 28; }
    else if (speck < 0.012) { r -= 60; g -= 58; b -= 48; }
    out[0] = clamp(r, 0, 255); out[1] = clamp(g, 0, 255); out[2] = clamp(b, 0, 255); out[3] = 255;
    height[(Math.floor(v * H) * W) + Math.floor(u * W)] = 0.5 + rip * 0.16 + rip2 * 0.06 + (grain - 0.5) * 0.18 + (coarse - 0.5) * 0.25;
  });
  const map = toTexture(img, { srgb: true, anisotropy: 8 });
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(14, 14);
  const nrm = normalTextureFromHeight(height, W, H, 5.0);
  nrm.repeat.set(14, 14);
  return { map, normalMap: nrm };
}

function makeRockTexture() {
  const W = 512, H = 512;
  const img = new Img(W, H);
  const height = new Float32Array(W * H);
  img.fill((u, v, out) => {
    const n = fbm(u * 8, v * 8, 5);
    const ridges = Math.pow(Math.abs(fbm(u * 16 + 3, v * 16 + 7, 3) - 0.5) * 2, 0.6);
    const moss = smoothstep(0.5, 0.78, fbm(u * 5 + 11, v * 5 + 3, 4));
    let r = 96 + n * 40, g = 92 + n * 36, b = 84 + n * 30;
    r -= ridges * 26; g -= ridges * 26; b -= ridges * 24;
    // algae film
    r = mix(r, 74, moss * 0.5); g = mix(g, 96, moss * 0.55); b = mix(b, 66, moss * 0.45);
    // coralline pink patches
    const coral = smoothstep(0.62, 0.85, fbm(u * 12 + 31, v * 9 + 17, 3));
    r = mix(r, 150, coral * 0.35); g = mix(g, 96, coral * 0.3); b = mix(b, 112, coral * 0.3);
    out[0] = clamp(r, 0, 255); out[1] = clamp(g, 0, 255); out[2] = clamp(b, 0, 255); out[3] = 255;
    height[(Math.floor(v * H) * W) + Math.floor(u * W)] = 0.5 + n * 0.4 - ridges * 0.35 + (hash2(u * 400, v * 400) - 0.5) * 0.2;
  });
  const map = toTexture(img, { srgb: true, anisotropy: 4 });
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  const nrm = normalTextureFromHeight(height, W, H, 6.0);
  nrm.repeat.set(1, 1);
  return { map, normalMap: nrm };
}

function makeSpriteTexture(size = 64) {
  const img = new Img(size, size);
  img.fill((u, v, out) => {
    const d = Math.hypot(u - 0.5, v - 0.5) * 2;
    const a = Math.pow(clamp(1 - d), 2.2);
    const core = Math.pow(clamp(1 - d * 1.7), 3.0);
    out[0] = 235; out[1] = 248; out[2] = 255; out[3] = (a * 0.8 + core * 0.5) * 255;
  });
  return toTexture(img, { srgb: true });
}

function makeBubbleTexture(size = 64) {
  const img = new Img(size, size);
  img.fill((u, v, out) => {
    const dx = u - 0.5, dy = v - 0.5;
    const d = Math.hypot(dx, dy) * 2;
    const rim = smoothstep(0.72, 0.95, d) * (1 - smoothstep(0.95, 1.0, d));
    const hi = Math.max(0, 1 - Math.hypot(dx + 0.12, dy + 0.14) * 5.5);
    const a = rim * 0.85 + hi * 0.9 + (1 - d) * 0.08;
    out[0] = 220 + hi * 35; out[1] = 246; out[2] = 255; out[3] = clamp(a) * 255;
  });
  return toTexture(img, { srgb: true });
}

function makeShaftTexture() {
  const W = 128, H = 256;
  const img = new Img(W, H);
  img.fill((u, v, out) => {
    const edge = Math.pow(Math.sin(Math.PI * clamp(u)), 1.8);
    const fade = smoothstep(0.0, 0.25, v) * (1 - smoothstep(0.55, 1.0, v));
    const streak = 0.55 + 0.45 * fbm(u * 6, v * 3.5, 3);
    out[0] = 200; out[1] = 245; out[2] = 255;
    out[3] = clamp(edge * fade * streak) * 255;
  });
  return toTexture(img, { srgb: true });
}

// --- kelp blade -------------------------------------------------------------
function bladeGeometry() {
  const geo = new THREE.PlaneGeometry(0.42, 3.4, 2, 14);
  const pos = geo.attributes.position;
  const colors = [];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const t = (y + 1.7) / 3.4;
    pos.setX(i, x * (0.35 + 0.9 * Math.sin(Math.PI * (0.12 + t * 0.82))));
    pos.setZ(i, Math.pow(t, 2) * 0.55 + Math.sin(t * 3.0) * 0.06);
    const g = mix(0.36, 0.72, t);
    colors.push(0.24 * g, 0.58 * g, 0.30 * g);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

// --- main -------------------------------------------------------------------
export function createOcean({ scene, timeUniform }) {
  const group = new THREE.Group();
  group.name = 'ocean';
  scene.add(group);

  const sandTex = makeSandTextures();
  const rockTex = makeRockTexture();

  // ---- sand floor ---------------------------------------------------------
  const sandGeo = new THREE.PlaneGeometry(150, 150, 190, 190);
  {
    const pos = sandGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i);
      const n = fbm(x * 0.06 + 4, y * 0.06 + 9, 3);
      const dune = Math.sin(x * 0.14 + Math.cos(y * 0.11) * 2.0) * 0.16;
      pos.setZ(i, (n - 0.5) * 1.1 + dune);
    }
    sandGeo.computeVertexNormals();
  }
  const sandMat = patchCaustics(new THREE.MeshStandardMaterial({
    map: sandTex.map,
    normalMap: sandTex.normalMap,
    normalScale: new THREE.Vector2(0.9, 0.9),
    roughness: 0.94,
    metalness: 0.0,
    color: 0xbfc3ac,
  }), timeUniform, 0.9);
  const sand = new THREE.Mesh(sandGeo, sandMat);
  sand.rotation.x = -Math.PI / 2;
  sand.position.y = FLOOR_Y;
  sand.receiveShadow = true;
  group.add(sand);

  // ---- rocks --------------------------------------------------------------
  const rockMat = patchCaustics(new THREE.MeshStandardMaterial({
    map: rockTex.map,
    normalMap: rockTex.normalMap,
    normalScale: new THREE.Vector2(1.1, 1.1),
    roughness: 0.92,
    metalness: 0.0,
    color: 0x8f9a86,
  }), timeUniform, 0.85);
  const rockGeoBase = new THREE.IcosahedronGeometry(1, 4);
  {
    const pos = rockGeoBase.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const n = fbm(v.x * 2.1 + 5, v.y * 2.1 + v.z * 1.4 + 2, 4);
      const n2 = fbm(v.x * 6 + 1, v.z * 6 + 3, 3);
      const k = 1 + (n - 0.5) * 0.55 + (n2 - 0.5) * 0.2;
      v.multiplyScalar(k);
      v.y *= 0.78;
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    rockGeoBase.computeVertexNormals();
  }
  const rockDefs = [
    { p: [-6.4, FLOOR_Y + 0.2, 2.6], s: [2.7, 2.3, 2.3], r: 0.4 },
    { p: [-3.0, FLOOR_Y + 0.1, 4.2], s: [1.7, 1.5, 1.6], r: 1.9 },
    { p: [5.8, FLOOR_Y + 0.3, -3.0], s: [3.0, 2.6, 2.4], r: 2.6 },
    { p: [8.6, FLOOR_Y + 0.1, 1.8], s: [1.8, 1.4, 1.7], r: 0.9 },
    { p: [-9.2, FLOOR_Y + 0.1, -3.6], s: [2.1, 1.7, 1.9], r: 4.1 },
    { p: [1.4, FLOOR_Y - 0.1, -6.8], s: [2.4, 1.9, 2.2], r: 3.3 },
    { p: [-1.2, FLOOR_Y + 0.05, 7.6], s: [1.2, 1.0, 1.2], r: 2.2 },
  ];
  const rocks = [];
  for (const d of rockDefs) {
    const m = new THREE.Mesh(rockGeoBase, rockMat);
    m.position.fromArray(d.p);
    m.scale.fromArray(d.s);
    m.rotation.set(d.r, d.r * 2.1, d.r * 0.4);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
    rocks.push(m);
  }

  // ---- kelp ---------------------------------------------------------------
  const kelpGeo = bladeGeometry();
  const kelpMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    side: THREE.DoubleSide,
    roughness: 0.68,
    metalness: 0.0,
    color: 0x8fd39a,
  });
  patchKelpSway(kelpMat, timeUniform);
  const kelp = new THREE.InstancedMesh(kelpGeo, kelpMat, 96);
  const dummy = new THREE.Object3D();
  const kelpSpots = [
    [-8.6, -3.6], [-7.4, -4.6], [7.2, -5.2], [8.4, -4.0], [-10.4, 4.0], [9.6, 5.2], [3.6, -7.4],
  ];
  let ki = 0;
  for (let i = 0; i < 96; i++) {
    const spot = kelpSpots[i % kelpSpots.length];
    const a = hash2(i * 3.1, 7.7) * Math.PI * 2;
    const r = 0.2 + hash2(i * 5.7, 1.3) * 2.6;
    dummy.position.set(spot[0] + Math.cos(a) * r, FLOOR_Y - 0.1, spot[1] + Math.sin(a) * r);
    dummy.rotation.set((hash2(i, 2) - 0.5) * 0.16, a, (hash2(i, 9) - 0.5) * 0.2);
    const s = 0.55 + hash2(i * 2.3, 8.1) * 0.85;
    dummy.scale.set(s, s * (0.75 + hash2(i, 4) * 0.7), s);
    dummy.updateMatrix();
    kelp.setMatrixAt(ki++, dummy.matrix);
  }
  kelp.castShadow = false;
  group.add(kelp);

  // ---- host anemone (clownfish territory) ---------------------------------
  const anemoneGroup = new THREE.Group();
  const ANEMONE_POS = new THREE.Vector3(-5.1, FLOOR_Y + 0.32, 1.9);
  anemoneGroup.position.copy(ANEMONE_POS);
  // purple foot / column
  const footMat = patchCaustics(new THREE.MeshStandardMaterial({
    color: 0x5f3570, roughness: 0.62, metalness: 0.0, clearcoat: 0.2,
  }), timeUniform, 0.7);
  const foot = new THREE.Mesh(new THREE.SphereGeometry(1.35, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.62), footMat);
  foot.scale.set(1.0, 0.52, 1.0);
  foot.position.y = 0.02;
  foot.castShadow = true;
  anemoneGroup.add(foot);
  // oral disc
  const disc = new THREE.Mesh(new THREE.CircleGeometry(1.05, 40), footMat);
  disc.rotation.x = -Math.PI / 2;
  disc.position.y = 0.47;
  anemoneGroup.add(disc);

  const tentacleCount = 150;
  const tentGeo = new THREE.CylinderGeometry(0.02, 0.062, 1, 6, 1, false);
  tentGeo.translate(0, 0.5, 0);
  {
    const colors = [];
    const pos = tentGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const t = clamp(pos.getY(i));
      const r = mix(0.66, 0.98, Math.pow(t, 1.6));
      const g = mix(0.28, 0.72, Math.pow(t, 2.2));
      const b = mix(0.62, 0.80, Math.pow(t, 1.2));
      colors.push(r, g, b);
    }
    tentGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  }
  const tentMat = patchCaustics(new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.56, metalness: 0.0, clearcoat: 0.35, clearcoatRoughness: 0.4,
  }), timeUniform, 0.75);
  patchTentacleSway(tentMat, timeUniform);
  const tentacles = new THREE.InstancedMesh(tentGeo, tentMat, tentacleCount);
  {
    const d = new THREE.Object3D();
    for (let i = 0; i < tentacleCount; i++) {
      const golden = 2.399963229728653;
      const a = i * golden;
      const r = 0.24 + Math.sqrt((i + 0.5) / tentacleCount) * 1.02;
      d.position.set(Math.cos(a) * r, 0.36 + (1 - r) * 0.12, Math.sin(a) * r);
      const tilt = 0.35 + r * 0.55;
      d.rotation.set(
        Math.cos(a) * tilt,
        a,
        -Math.sin(a) * tilt,
      );
      const len = 0.72 + hash2(i * 3.3, 1.7) * 0.75 + (1 - r) * 0.35;
      d.scale.set(1, len, 1);
      d.updateMatrix();
      tentacles.setMatrixAt(i, d.matrix);
    }
    tentacles.computeBoundingSphere();
  }
  anemoneGroup.add(tentacles);
  anemoneGroup.scale.setScalar(1.28);
  group.add(anemoneGroup);

  // ---- marine snow --------------------------------------------------------
  const SNOW_COUNT = 2200;
  const snowPos = new Float32Array(SNOW_COUNT * 3);
  const snowSeed = new Float32Array(SNOW_COUNT * 3);
  for (let i = 0; i < SNOW_COUNT; i++) {
    snowPos[i * 3] = (Math.random() - 0.5) * 34;
    snowPos[i * 3 + 1] = FLOOR_Y + Math.random() * 15;
    snowPos[i * 3 + 2] = (Math.random() - 0.5) * 28;
    snowSeed[i * 3] = Math.random() * Math.PI * 2;
    snowSeed[i * 3 + 1] = 0.02 + Math.random() * 0.12;
    snowSeed[i * 3 + 2] = 0.4 + Math.random() * 0.8;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
  const snowMat = new THREE.PointsMaterial({
    size: 0.055,
    map: makeSpriteTexture(64),
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    color: 0xbfe8f5,
    sizeAttenuation: true,
    fog: true,
  });
  const snow = new THREE.Points(snowGeo, snowMat);
  group.add(snow);

  // ---- bubbles ------------------------------------------------------------
  const BUBBLE_COUNT = 110;
  const bubblePos = new Float32Array(BUBBLE_COUNT * 3);
  const bubbleData = [];
  const bubbleGeo = new THREE.BufferGeometry();
  bubbleGeo.setAttribute('position', new THREE.BufferAttribute(bubblePos, 3));
  const bubbleMat = new THREE.PointsMaterial({
    size: 0.17,
    map: makeBubbleTexture(64),
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    color: 0xd8f6ff,
    sizeAttenuation: true,
  });
  const bubbles = new THREE.Points(bubbleGeo, bubbleMat);
  group.add(bubbles);
  const VENT = new THREE.Vector3(6.4, FLOOR_Y + 0.4, 2.4);
  for (let i = 0; i < BUBBLE_COUNT; i++) {
    bubbleData.push({
      x: VENT.x + (Math.random() - 0.5) * 0.5,
      y: VENT.y + Math.random() * 8,
      z: VENT.z + (Math.random() - 0.5) * 0.5,
      seed: Math.random() * 100,
      speed: 0.5 + Math.random() * 0.9,
      size: 0.6 + Math.random() * 1.4,
    });
  }

  // ---- god rays -----------------------------------------------------------
  const shaftTex = makeShaftTexture();
  const shafts = new THREE.Group();
  const shaftDefs = [
    { x: -6, z: -2, w: 5.5, o: 0.1 },
    { x: 1.5, z: 3.5, w: 7.0, o: 0.07 },
    { x: 8, z: -4, w: 4.5, o: 0.09 },
    { x: -2.5, z: -7.5, w: 6.0, o: 0.06 },
    { x: 5.5, z: 6.5, w: 4.0, o: 0.075 },
  ];
  for (const def of shaftDefs) {
    for (let k = 0; k < 2; k++) {
      const geo = new THREE.PlaneGeometry(def.w, 30);
      const mat = new THREE.MeshBasicMaterial({
        map: shaftTex,
        transparent: true,
        opacity: def.o,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        color: 0xa6e8ff,
        fog: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(def.x, 5.5, def.z);
      mesh.rotation.y = k === 0 ? 0.35 : 0.35 + Math.PI / 2;
      mesh.rotation.x = -0.18;
      mesh.renderOrder = 1;
      shafts.add(mesh);
    }
  }
  group.add(shafts);

  // ---- surface shimmer ----------------------------------------------------
  const surfaceMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: timeUniform,
      uColor: { value: new THREE.Color(0x9fe6ff) },
    },
    vertexShader: /* glsl */`
      varying vec2 vUv; varying vec3 vW;
      void main(){
        vUv = uv * 18.0;
        vW = (modelMatrix * vec4(position,1.0)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
      }`,
    fragmentShader: /* glsl */`
      uniform float uTime; uniform vec3 uColor; varying vec2 vUv; varying vec3 vW;
      float pattern(vec2 p, float t){
        vec2 q = p;
        float c = 0.0;
        for (int i = 0; i < 3; i++){
          float fi = float(i);
          q += vec2(sin(q.y*1.4 + t*0.9 + fi), cos(q.x*1.6 - t*0.7 + fi*2.0)) * 0.6;
          c += 1.0 / (0.35 + 5.0*length(fract(q*0.5)-0.5));
        }
        return pow(clamp(c*0.12-0.15, 0.0, 1.5), 1.6);
      }
      void main(){
        float c = pattern(vUv, uTime*0.5);
        float fade = smoothstep(0.0, 6.0, vW.y - 4.0);
        gl_FragColor = vec4(uColor * c * 0.55, clamp(c * 0.5) * fade);
      }`,
  });
  const surface = new THREE.Mesh(new THREE.PlaneGeometry(90, 90, 1, 1), surfaceMat);
  surface.rotation.x = Math.PI / 2;
  surface.position.y = SURFACE_Y;
  group.add(surface);

  // ---- dust motes near the lens ------------------------------------------
  const DUST = 700;
  const dustPos = new Float32Array(DUST * 3);
  for (let i = 0; i < DUST; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 26;
    dustPos[i * 3 + 1] = FLOOR_Y + Math.random() * 10;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 22;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
    size: 0.022, map: makeSpriteTexture(32), transparent: true, opacity: 0.35,
    depthWrite: false, blending: THREE.AdditiveBlending, color: 0xcdeffc, sizeAttenuation: true,
  }));
  group.add(dust);

  // ---- update -------------------------------------------------------------
  let t = 0;
  const bounds = {
    minX: -11, maxX: 11,
    minY: FLOOR_Y + 1.1, maxY: 6.6,
    minZ: -8.5, maxZ: 8.5,
  };

  function update(dt) {
    t += dt;
    // marine snow drift
    const p = snowGeo.attributes.position;
    for (let i = 0; i < SNOW_COUNT; i++) {
      const s = snowSeed[i * 3], sp = snowSeed[i * 3 + 1], sway = snowSeed[i * 3 + 2];
      p.array[i * 3 + 1] -= dt * sp * 0.55;
      p.array[i * 3] += Math.sin(t * 0.35 + s) * dt * 0.06 * sway;
      p.array[i * 3 + 2] += Math.cos(t * 0.28 + s * 1.4) * dt * 0.05 * sway;
      if (p.array[i * 3 + 1] < FLOOR_Y) {
        p.array[i * 3 + 1] = FLOOR_Y + 14;
        p.array[i * 3] = (Math.random() - 0.5) * 34;
        p.array[i * 3 + 2] = (Math.random() - 0.5) * 28;
      }
    }
    p.needsUpdate = true;

    // bubbles rise and wobble
    const bp = bubbleGeo.attributes.position;
    for (let i = 0; i < BUBBLE_COUNT; i++) {
      const b = bubbleData[i];
      b.y += dt * b.speed * 1.3;
      if (b.y > SURFACE_Y - 0.5) {
        b.y = VENT.y;
        b.x = VENT.x + (Math.random() - 0.5) * 0.5;
        b.z = VENT.z + (Math.random() - 0.5) * 0.5;
      }
      bp.array[i * 3] = b.x + Math.sin(t * 1.6 + b.seed) * 0.16;
      bp.array[i * 3 + 1] = b.y;
      bp.array[i * 3 + 2] = b.z + Math.cos(t * 1.3 + b.seed * 1.3) * 0.16;
    }
    bp.needsUpdate = true;

    // dust drift
    const dp = dustGeo.attributes.position;
    for (let i = 0; i < DUST; i++) {
      dp.array[i * 3 + 1] += Math.sin(t * 0.4 + i) * dt * 0.02;
      dp.array[i * 3] += Math.cos(t * 0.23 + i * 0.7) * dt * 0.02;
    }
    dp.needsUpdate = true;

    // rays slowly breathe and drift
    shafts.children.forEach((m, i) => {
      m.material.opacity = (shaftDefs[Math.floor(i / 2)]?.o ?? 0.08) * (0.75 + 0.35 * Math.sin(t * 0.25 + i * 1.7));
      m.rotation.z = Math.sin(t * 0.08 + i) * 0.02;
    });
    surfaceMat.uniforms.uTime.value = t;
  }

  function setStudio(on) {
    group.visible = !on;
    if (on) {
      group.visible = true;
      // keep only the floating particulate: clean stage, no reef clutter
      sand.visible = false;
      kelp.visible = false;
      rocks.forEach((r) => { r.visible = false; });
      anemoneGroup.visible = false;
      bubbles.visible = false;
      shafts.visible = true;
      snow.visible = true;
      snowMat.opacity = 0.22;
      surface.visible = false;
      dust.visible = true;
    } else {
      sand.visible = true;
      kelp.visible = true;
      rocks.forEach((r) => { r.visible = true; });
      anemoneGroup.visible = true;
      bubbles.visible = true;
      shafts.visible = true;
      snow.visible = true;
      snowMat.opacity = 0.5;
      surface.visible = true;
      dust.visible = true;
    }
  }

  return {
    group, sand, rocks, kelp, anemoneGroup, tentacles, shafts, surface, snow, bubbles,
    bounds, update, setStudio,
    anemone: { position: ANEMONE_POS, radius: 1.7 },
    vent: VENT,
    floorY: FLOOR_Y,
    surfaceY: SURFACE_Y,
  };
}
