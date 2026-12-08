// Volumetric god rays: additive shafts descending from breaks in the water
// ceiling, plus suspended dust motes catching the light, plus a faint caustic
// veil hanging in the air (light threaded through the surface above).

import * as THREE from 'three';
import { makeShaderMaterial } from '../lib/materials.js';
import { WORLD } from './env.js';
import { radialSprite, sparkSprite } from '../lib/textures.js';
import { NOISE } from '../lib/math.js';

const rayVert = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorld;
  varying vec3 vLocal;
  void main(){
    vUv = uv;
    vLocal = position;
    vec4 wp = modelMatrix * vec4(position,1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }`;

const rayFrag = /* glsl */ `
  uniform float uTime;
  uniform float uSeed;
  uniform vec3 uColor;
  uniform float uIntensity;
  varying vec2 vUv;
  varying vec3 vWorld;
  varying vec3 vLocal;

  float hash(float n){ return fract(sin(n)*43758.5453); }
  float noise(vec2 p){
    vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
    float a=hash(i.x+i.y*57.0), b=hash(i.x+1.0+i.y*57.0);
    float c=hash(i.x+(i.y+1.0)*57.0), d=hash(i.x+1.0+(i.y+1.0)*57.0);
    return mix(mix(a,b,f.x), mix(c,d,f.x), f.y);
  }

  void main(){
    // vUv.y = 0 at the source (surface), 1 at the bottom
    float y = vUv.y;
    float edge = sin(vUv.x * 3.14159);
    edge = pow(edge, 1.6);

    // slow, drifting striations across the shaft
    float n = noise(vec2(vUv.x*7.0 + uSeed*10.0, y*2.0 - uTime*0.11));
    n += noise(vec2(vUv.x*15.0 - uSeed*4.0, y*5.0 - uTime*0.19)) * 0.5;
    n = n / 1.5;

    float body = 0.55 + 0.45*n;
    // fade out at the bottom and softly at the top where it leaves the water
    float fade = smoothstep(0.0, 0.18, y) * smoothstep(1.0, 0.42, y);
    // a breathing pulse so shafts feel alive
    float pulse = 0.78 + 0.22*sin(uTime*0.35 + uSeed*6.28);

    // camera-facing boost: shafts get stronger when seen edge-on
    vec3 V = normalize(cameraPosition - vWorld);
    float glow = pow(abs(vUv.x - 0.5)*2.0, 2.0);
    float core = 1.0 - glow*0.6;

    float a = edge * body * fade * pulse * core * uIntensity;
    gl_FragColor = vec4(uColor * a, a);
  }`;

const causticVeilFrag = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uIntensity;
  varying vec2 vUv;
  varying vec3 vWorld;
  varying vec3 vLocal;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float vn(vec2 p){
    vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y);
  }
  float fbm(vec2 p){ float a=0.5,s=0.0; for(int i=0;i<4;i++){ s+=a*vn(p); p*=2.03; a*=0.5;} return s; }
  void main(){
    vec2 p = vWorld.xz * 0.06 + vec2(vWorld.y*0.01);
    p += vec2(uTime*0.02, -uTime*0.015);
    float n1 = fbm(p + fbm(p*1.3 + uTime*0.05));
    float n2 = fbm(p*1.9 + vec2(-uTime*0.031, uTime*0.027) + n1*2.2);
    float c = 1.0 - abs(n2*2.0 - 1.0);
    c = pow(clamp(c,0.0,1.0), 6.0);
    float heightFade = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.35, vUv.y);
    float a = c * heightFade * uIntensity;
    gl_FragColor = vec4(uColor * a, a);
  }`;

export function createGodRays(camera) {
  const group = new THREE.Group();
  const rand = (() => {
    let s = 7;
    return () => {
      s = (s * 16807) % 2147483647;
      return s / 2147483647;
    };
  })();

  const shafts = [];
  const SHAFT_COUNT = 16;
  const colors = [new THREE.Color(0.55, 1.0, 0.98), new THREE.Color(0.75, 1.0, 0.9), new THREE.Color(0.42, 0.94, 1.0)];

  for (let i = 0; i < SHAFT_COUNT; i++) {
    const topR = 2.5 + rand() * 7.5;
    const botR = topR * (2.2 + rand() * 2.4); // rays expand downward, like real caustic cones
    const len = 46 + rand() * 60;
    // tapered cylinder open-ended, axis along Y
    const geo = new THREE.CylinderGeometry(topR, botR, len, 24, 1, true);
    const mat = makeShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uSeed: { value: rand() * 12.0 },
        uColor: { value: colors[Math.floor(rand() * colors.length)].clone() },
        uIntensity: { value: 0.5 + rand() * 0.6 },
      },
      vertexShader: rayVert,
      fragmentShader: rayFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false,
    });
    const mesh = new THREE.Mesh(geo, mat);

    // Distribute shafts in a ring biased toward the middle, where the ceiling
    // has the deepest "window"
    const a = (i / SHAFT_COUNT) * Math.PI * 2 + rand() * 0.9;
    const r = Math.pow(rand(), 0.7) * WORLD.radius * 0.82;
    mesh.position.set(Math.cos(a) * r, WORLD.ceilingY - len * 0.5 + rand() * 6, Math.sin(a) * r);
    // tilt each shaft slightly, like light refracted off a swell
    mesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
    mesh.renderOrder = 2;
    mesh.frustumCulled = true;
    group.add(mesh);
    shafts.push({ mesh, mat, base: mat.uniforms.uIntensity.value, topR, phase: rand() * 6.28 });
  }

  // ---- a big soft cone of "shaft" that follows the sun direction ----------
  const keyLen = 120;
  const keyGeo = new THREE.CylinderGeometry(5, 34, keyLen, 32, 1, true);
  const keyMat = makeShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSeed: { value: 3.2 },
      uColor: { value: new THREE.Color(0.75, 1.0, 0.96) },
      uIntensity: { value: 0.55 },
    },
    vertexShader: rayVert,
    fragmentShader: rayFrag,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    fog: false,
  });
  const key = new THREE.Mesh(keyGeo, keyMat);
  key.position.set(16, WORLD.ceilingY - keyLen * 0.5, -6);
  key.renderOrder = 2;
  group.add(key);

  // ---- suspended dust motes in the shafts -------------------------------
  const motes = (() => {
    const COUNT = 520;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(COUNT * 3);
    const sizes = new Float32Array(COUNT);
    const seeds = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      const a = rand() * Math.PI * 2;
      const r = Math.pow(rand(), 0.75) * WORLD.radius * 0.8;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = -18 + rand() * (WORLD.ceilingY + 20);
      positions[i * 3 + 2] = Math.sin(a) * r;
      sizes[i] = 0.6 + rand() * 2.4;
      seeds[i] = rand() * 100;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    const mat = makeShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uTex: { value: sparkSprite(64) },
        uColor: { value: new THREE.Color(0.7, 1.0, 0.96) },
      },
      vertexShader: /* glsl */ `
        attribute float aSize; attribute float aSeed;
        uniform float uTime;
        varying float vFade;
        void main(){
          vec3 p = position;
          p.y += sin(uTime*0.21 + aSeed)*1.6 + mod(uTime*0.35 + aSeed*3.0, 9.0) - 4.5;
          p.x += sin(uTime*0.13 + aSeed*2.0)*1.4;
          p.z += cos(uTime*0.11 + aSeed*1.3)*1.4;
          vec4 mv = modelViewMatrix * vec4(p,1.0);
          gl_PointSize = aSize * 42.0 / -mv.z;
          vFade = 0.35 + 0.65*abs(sin(uTime*0.4 + aSeed));
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `out highp vec4 FRAG_OUT;

        uniform sampler2D uTex; uniform vec3 uColor;
        varying float vFade;
        void main(){
          vec4 t = texture2D(uTex, gl_PointCoord);
          float a = t.a * vFade;
          if (a < 0.01) discard;
          FRAG_OUT = vec4(uColor * a, a);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    points.renderOrder = 3;
    return { points, mat };
  })();
  group.add(motes.points);

  // ---- caustic light veil on the air itself ------------------------------
  const veil = (() => {
    const geo = new THREE.CylinderGeometry(WORLD.radius * 1.02, WORLD.radius * 0.98, 62, 48, 1, true);
    const mat = makeShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(0.35, 0.9, 0.9) },
        uIntensity: { value: 0.22 },
      },
      vertexShader: rayVert,
      fragmentShader: causticVeilFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false,
    });
    // reverse winding so we see the inner face
    const m = new THREE.Mesh(geo, mat);
    m.position.y = 8;
    m.renderOrder = 1;
    return { m, mat };
  })();
  group.add(veil.m);

  function update(t) {
    for (const s of shafts) {
      s.mat.uniforms.uTime.value = t;
      s.mat.uniforms.uIntensity.value = s.base * (0.75 + 0.25 * Math.sin(t * 0.25 + s.phase));
      // subtle sway of each shaft
      s.mesh.rotation.z += Math.sin(t * 0.1 + s.phase) * 0.00035;
    }
    keyMat.uniforms.uTime.value = t;
    motes.mat.uniforms.uTime.value = t;
    veil.mat.uniforms.uTime.value = t;
    // make the veil follow the camera on XZ so it reads as infinite volume
    veil.m.position.x = camera.position.x * 0.1;
    veil.m.position.z = camera.position.z * 0.1;
  }

  return { group, update };
}
