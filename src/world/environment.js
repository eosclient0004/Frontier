// ---------------------------------------------------------------------------
// environment.js — renderer, underwater IBL, lights, atmosphere & post FX.
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { Img, toTexture, fbm, smoothstep, clamp } from '../fish/imagedata.js';

/** equirectangular underwater environment used for IBL reflections */
function makeEnvTexture() {
  const W = 512, H = 256;
  const img = new Img(W, H);
  img.fill((u, v, out) => {
    // v: 0 zenith -> 1 nadir
    const up = 1 - v;
    let r, g, b;
    if (v < 0.42) {
      const t = v / 0.42;
      r = 150 - 90 * t; g = 220 - 70 * t; b = 240 - 40 * t;
    } else {
      const t = (v - 0.42) / 0.58;
      r = 60 - 45 * t; g = 150 - 110 * t; b = 200 - 130 * t;
    }
    // sun glow near the zenith
    const du = Math.min(Math.abs(u - 0.5), 1 - Math.abs(u - 0.5));
    const sun = Math.exp(-Math.pow(du / 0.10, 2)) * Math.exp(-Math.pow((v - 0.10) / 0.10, 2));
    r += sun * 160; g += sun * 170; b += sun * 150;
    // soft caustic banding near the surface
    const band = Math.pow(Math.max(0, Math.sin(v * 84 + Math.sin(u * 22) * 2.0)), 18) * (1 - v * 2.4);
    r += band * 60; g += band * 80; b += band * 80;
    // vignette towards the nadir
    const deep = smoothstep(0.35, 1.0, v);
    r *= 1 - deep * 0.55; g *= 1 - deep * 0.5; b *= 1 - deep * 0.35;
    out[0] = clamp(r, 0, 255); out[1] = clamp(g, 0, 255); out[2] = clamp(b, 0, 255); out[3] = 255;
  });
  const tex = toTexture(img, { srgb: true, wrapS: THREE.RepeatWrapping, wrapT: THREE.ClampToEdgeWrapping });
  tex.mapping = THREE.EquirectangularReflectionMapping;
  return tex;
}

const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uVignette: { value: 1.0 },
    uGrain: { value: 0.035 },
    uWarm: { value: 0.05 },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
  `,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uVignette;
    uniform float uGrain;
    uniform float uWarm;
    varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 uv = vUv;
      // very subtle lens wobble (water between lens and subject)
      uv += vec2(sin(uv.y*9.0 + uTime*0.7), cos(uv.x*7.0 - uTime*0.6)) * 0.00055;
      // slight chromatic separation at the edges
      vec2 dir = uv - 0.5;
      float ca = dot(dir, dir) * 0.0016;
      vec3 col;
      col.r = texture2D(tDiffuse, uv + dir * ca).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - dir * ca).b;
      // underwater colour grade: cool shadows, teal mid-tones
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(col, col * vec3(0.82, 1.0, 1.08), 0.35);
      col *= 1.0 + uWarm * (l - 0.5);
      // vignette
      float vig = smoothstep(0.95, 0.25, length(dir * vec2(1.15, 1.0)));
      col *= mix(1.0, vig, 0.65 * uVignette);
      // fine grain
      col += (hash(uv * 1024.0 + fract(uTime) * 91.0) - 0.5) * uGrain;
      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

export function createViewport(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x072a38, 0.021);

  const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.08, 220);
  camera.position.set(7.5, 2.4, 10.5);

  // --- lights --------------------------------------------------------------
  const sun = new THREE.DirectionalLight(0xd6f4ff, 2.6);
  sun.position.set(6, 16, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 2;
  sun.shadow.camera.far = 48;
  sun.shadow.camera.left = -16;
  sun.shadow.camera.right = 16;
  sun.shadow.camera.top = 16;
  sun.shadow.camera.bottom = -16;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);

  const hemi = new THREE.HemisphereLight(0x9fe6ff, 0x0a2a30, 0.85);
  scene.add(hemi);

  // fill from the camera side so flanks read in the deep
  const fill = new THREE.DirectionalLight(0x69c6de, 0.65);
  fill.position.set(-9, 3, -7);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0x4fd4c0, 0.35);
  rim.position.set(-2, -6, 9);
  scene.add(rim);

  // --- IBL -----------------------------------------------------------------
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envTex = makeEnvTexture();
  const envRT = pmrem.fromEquirectangular(envTex);
  scene.environment = envRT.texture;
  envTex.dispose();
  pmrem.dispose();

  // --- sky / water dome ----------------------------------------------------
  const domeGeo = new THREE.SphereGeometry(150, 32, 24);
  const domeMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uTop: { value: new THREE.Color(0x2a9fc4) },
      uMid: { value: new THREE.Color(0x08506e) },
      uBottom: { value: new THREE.Color(0x02141f) },
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main(){
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uTop, uMid, uBottom;
      uniform float uTime;
      varying vec3 vDir;
      void main(){
        float h = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 col = mix(uBottom, uMid, smoothstep(0.0, 0.55, h));
        col = mix(col, uTop, smoothstep(0.5, 1.0, h));
        // shimmering surface light above
        float surf = smoothstep(0.72, 1.0, h);
        float shimmer = 0.5 + 0.5 * sin(vDir.x * 30.0 + uTime * 0.8) * sin(vDir.z * 26.0 - uTime * 0.6);
        col += surf * vec3(0.25, 0.45, 0.5) * (0.35 + 0.65 * shimmer);
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const dome = new THREE.Mesh(domeGeo, domeMat);
  dome.frustumCulled = false;
  scene.add(dome);

  // --- post ----------------------------------------------------------------
  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
  composer.setSize(window.innerWidth, window.innerHeight);
  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);
  const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.42, 0.75, 0.82);
  composer.addPass(bloom);
  const grade = new ShaderPass(GradeShader);
  composer.addPass(grade);
  composer.addPass(new OutputPass());

  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
    bloom.setSize(w, h);
  }
  window.addEventListener('resize', resize);

  return { renderer, scene, camera, sun, hemi, fill, rim, dome, domeMat, composer, bloom, grade, resize };
}
