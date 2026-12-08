// Post pipeline: HDR scene -> bloom -> tonemapped grade with chromatic
// aberration, film grain, vignette, and a gentle blue-lift shadow grade.

import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uAberration: { value: 0.0016 },
    uVignette: { value: 1.05 },
    uGrain: { value: 0.045 },
    uSaturation: { value: 1.06 },
    uLift: { value: new THREE.Color(0.008, 0.022, 0.03) },
    uContrast: { value: 1.045 },
    uFlash: { value: 0 },
    uTint: { value: new THREE.Color(1.0, 1.0, 1.0) },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `out highp vec4 FRAG_OUT;

    uniform sampler2D tDiffuse;
    uniform float uTime, uAberration, uVignette, uGrain, uSaturation, uContrast, uFlash;
    uniform vec3 uLift, uTint;
    varying vec2 vUv;

    float rand(vec2 co){ return fract(sin(dot(co.xy, vec2(12.9898,78.233))) * 43758.5453); }

    void main(){
      vec2 uv = vUv;
      vec2 c = uv - 0.5;
      float r2 = dot(c,c);

      // chromatic aberration: stronger at the edge of frame
      float ab = uAberration * (0.35 + r2 * 2.6);
      vec3 col;
      col.r = texture2D(tDiffuse, uv + c * ab).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - c * ab).b;

      // slight barrel-ish softness at edges
      float edgeFade = smoothstep(0.02, 0.62, r2);
      col = mix(col, col * 0.94, edgeFade);

      // grade: lift shadows toward deep teal
      col += uLift * (1.0 - smoothstep(0.0, 0.35, dot(col, vec3(0.33))));

      // contrast + saturation
      col = (col - 0.5) * uContrast + 0.5;
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, uSaturation);
      col *= uTint;

      // vignette
      float v = 1.0 - uVignette * pow(length(c) * 1.32, 2.4);
      col *= clamp(v, 0.0, 1.0);

      // electric flash (eel discharge hits)
      col += uFlash * vec3(0.55, 1.0, 0.9);

      // animated grain
      float g = (rand(uv * 1024.0 + fract(uTime) * 100.0) - 0.5) * uGrain;
      col += g;

      FRAG_OUT = vec4(max(col, 0.0), 1.0);
    }`,
};

export function createPost(renderer, scene, camera) {
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const composer = new EffectComposer(renderer);
  composer.setSize(size.x, size.y);
  composer.setPixelRatio(renderer.getPixelRatio());

  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const bloom = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 0.62, 0.72, 0.72);
  bloom.threshold = 0.62;
  bloom.strength = 0.7;
  bloom.radius = 0.78;
  composer.addPass(bloom);

  const output = new OutputPass();
  composer.addPass(output);

  const grade = new ShaderPass(GradeShader);
  composer.addPass(grade);

  function setSize(w, h) {
    composer.setSize(w, h);
    bloom.setSize(w, h);
  }

  function render(t) {
    grade.uniforms.uTime.value = t;
    composer.render();
  }

  return { composer, render, setSize, bloom, grade, renderPass, output };
}
