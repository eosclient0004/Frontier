// Bioluminescent plankton: thousands of points that bloom when the camera
// (or a fish) disturbs them. Rendered as additive sprites with a repulsion
// "surge" when something moves through.

import * as THREE from 'three';
import { makeShaderMaterial } from '../lib/materials.js';
import { sparkSprite } from '../lib/textures.js';
import { WORLD } from '../world/env.js';
import { TAU } from '../lib/math.js';

export function createPlankton(count = 2600) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const seed = new Float32Array(count);
  const size = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const a = Math.random() * TAU;
    const r = Math.pow(Math.random(), 0.55) * WORLD.radius * 0.95;
    pos[i * 3] = Math.cos(a) * r;
    pos[i * 3 + 1] = -18 + Math.random() * (WORLD.ceilingY + 18);
    pos[i * 3 + 2] = Math.sin(a) * r;
    seed[i] = Math.random() * 100;
    size[i] = 0.5 + Math.random() * 2.2;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));

  const mat = makeShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uTex: { value: sparkSprite(64) },
      uCam: { value: new THREE.Vector3() },
      uColor: { value: new THREE.Color(0.42, 1.0, 0.86) },
      uChargePos: { value: new THREE.Vector3(999, 999, 999) },
      uChargeAmt: { value: 0 },
    },
    vertexShader: /* glsl */ `
      attribute float aSeed; attribute float aSize;
      uniform float uTime; uniform vec3 uCam; uniform vec3 uChargePos; uniform float uChargeAmt;
      varying float vA; varying float vGlow;
      void main(){
        vec3 p = position;
        // lazy convection drift
        p.x += sin(uTime*0.13 + aSeed)*1.3;
        p.y += sin(uTime*0.09 + aSeed*1.7)*0.9 + sin(uTime*0.05 + p.x*0.02)*0.6;
        p.z += cos(uTime*0.11 + aSeed*0.7)*1.3;
        vec4 mv = modelViewMatrix * vec4(p,1.0);
        float d = length(p - uCam);
        // proximity blooms them: a spark when you drift close
        float near = smoothstep(14.0, 1.0, d);
        // a wave of disturbance travelling with the camera
        float wave = 0.5 + 0.5*sin(uTime*0.9 - d*0.28 + aSeed);
        // eel charge makes nearby plankton flare in green
        float chg = uChargeAmt * smoothstep(26.0, 2.0, length(p - uChargePos));
        float flick = 0.35 + 0.65*sin(uTime*2.1 + aSeed*5.0);
        vA = (0.06 + near*near*0.85 + wave*0.06) * flick + chg*0.9;
        vGlow = chg;
        gl_PointSize = aSize * (10.0 + near*26.0 + chg*20.0) / -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `out highp vec4 FRAG_OUT;

      uniform sampler2D uTex; uniform vec3 uColor;
      varying float vA; varying float vGlow;
      void main(){
        vec4 t = texture2D(uTex, gl_PointCoord);
        float a = t.a * vA;
        if (a < 0.004) discard;
        vec3 col = mix(uColor, vec3(0.55, 1.0, 0.65), vGlow);
        FRAG_OUT = vec4(col * a * 1.6, a);
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;

  function update(t, cam, chargePos = null, chargeAmt = 0) {
    mat.uniforms.uTime.value = t;
    mat.uniforms.uCam.value.copy(cam.position);
    if (chargePos) mat.uniforms.uChargePos.value.copy(chargePos);
    mat.uniforms.uChargeAmt.value = chargeAmt;
  }

  return { points, update };
}
