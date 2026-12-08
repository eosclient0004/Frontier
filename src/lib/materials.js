// Material patching helpers: animated caustics, kelp/soft-body sway, wind-ripple
// on vegetation. All injected via onBeforeCompile so we keep real PBR lighting.

import * as THREE from 'three';
import { GLSL_NOISE, GLSL_CAUSTICS, clock } from './glsl.js';
import { WORLD } from '../world/env.js';

/* ------------------------------------------------------------------ *
 *  CAUSTICS
 * ------------------------------------------------------------------ */

/**
 * Adds animated caustic light + depth absorption to any standard material.
 * Works with InstancedMesh and skinned geometry.
 */
export function patchCaustics(material, opts = {}) {
  const {
    strength = 1.0,
    scale = 0.09,
    tint = new THREE.Color(0.55, 1.0, 0.95),
    reflectSway = false,
  } = opts;

  const prev = material.onBeforeCompile;
  material.onBeforeCompile = (shader, renderer) => {
    if (prev) prev(shader, renderer);
    shader.uniforms.uTime = clock().uTime;
    shader.uniforms.uCaustic = { value: strength };
    shader.uniforms.uCausticScale = { value: scale };
    shader.uniforms.uCausticTint = { value: tint };
    shader.uniforms.uCeilY = { value: WORLD.ceilingY };

    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vCWorld;')
      .replace(
        '#include <project_vertex>',
        `#include <project_vertex>
        #ifdef USE_INSTANCING
          vCWorld = ( modelMatrix * instanceMatrix * vec4( transformed, 1.0 ) ).xyz;
        #else
          vCWorld = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
        #endif`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uTime; uniform float uCaustic; uniform float uCausticScale;
        uniform vec3 uCausticTint; uniform float uCeilY;
        varying vec3 vCWorld;
        vec3 additiveLight = vec3(0.0);
        ${GLSL_NOISE}
        ${GLSL_CAUSTICS}`
      )
      .replace(
        '#include <tonemapping_fragment>',
        `{
          // caustics projected down from the water sheet, fading with depth
          float depth = max(0.0, uCeilY - vCWorld.y);
          float atten = exp(-depth * 0.022);
          vec3 cp = vec3(vCWorld.x, vCWorld.y * 0.35, vCWorld.z) * uCausticScale * 10.0;
          float c = causticNet(cp, uTime);
          // second, slower layer for richness
          float c2 = causticNet(cp * 1.63 + 17.0, uTime * 0.72);
          additiveLight += uCausticTint * (c * 0.75 + c2 * 0.35) * uCaustic * atten * 0.55;
        }
        outgoingLight += additiveLight;
        #include <tonemapping_fragment>`
      );
  };
  material.customProgramCacheKey = () => `caustic-${strength}-${scale}-${reflectSway}`;
  return material;
}

/* ------------------------------------------------------------------ *
 *  SWAY (kelp stalks, sea fans, anemones)
 * ------------------------------------------------------------------ */

/**
 * Bend vertices horizontally as a function of local height and time.
 * `heightAxis` picks which local axis drives the falloff (default 'y').
 */
export function patchSway(material, opts = {}) {
  const {
    strength = 0.4,
    heightAxis = 'y',
    heightScale = 1.0,
    speed = 0.8,
    phase = 0.0,
    billow = 0.0,
    axis = new THREE.Vector3(1, 0, 0),
  } = opts;

  const prev = material.onBeforeCompile;
  material.onBeforeCompile = (shader, renderer) => {
    if (prev) prev(shader, renderer);
    shader.uniforms.uTime = clock().uTime;
    shader.uniforms.uSwayAmp = { value: strength };
    shader.uniforms.uSwaySpeed = { value: speed };
    shader.uniforms.uSwayPhase = { value: phase };
    shader.uniforms.uSwayBillow = { value: billow };
    shader.uniforms.uSwayAxis = { value: axis.clone().normalize() };
    shader.uniforms.uSwayHeightScale = { value: heightScale };
    shader.uniforms.uSwayHeightAxis = { value: heightAxis };

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uTime; uniform float uSwayAmp; uniform float uSwaySpeed;
        uniform float uSwayPhase; uniform float uSwayBillow; uniform vec3 uSwayAxis;
        uniform float uSwayHeightScale; uniform int uSwayHeightAxis;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        {
          float hh = 0.0;
          if (uSwayHeightAxis == 0) hh = transformed.x;
          else if (uSwayHeightAxis == 1) hh = transformed.y;
          else hh = transformed.z;
          hh *= uSwayHeightScale;
          float w = sin(uTime * uSwaySpeed + hh * 1.7 + uSwayPhase);
          float w2 = sin(uTime * uSwaySpeed * 1.73 + hh * 3.1 + uSwayPhase * 1.7);
          float bend = (w * 0.7 + w2 * 0.3) * uSwayAmp * hh * hh;
          // primary bend axis
          transformed += uSwayAxis * bend;
          // perpendicular secondary wobble
          vec3 perp = normalize(cross(uSwayAxis, vec3(0.0,1.0,0.0)) + vec3(0.0001));
          transformed += perp * (w2 * uSwayAmp * 0.45 * hh * hh);
          // billow: widen/shrink leaflets for that underwater flutter
          if (uSwayBillow > 0.0) {
            transformed.xz *= 1.0 + sin(uTime * uSwaySpeed * 2.2 + hh * 4.0 + uSwayPhase) * uSwayBillow;
          }
        }`
      );
  };
  material.customProgramCacheKey = () =>
    `sway-${strength}-${heightAxis}-${heightScale}-${speed}-${phase}-${billow}`;
  return material;
}

/* ------------------------------------------------------------------ *
 *  FISH WIGGLE
 * ------------------------------------------------------------------ */

export function patchFishWiggle(material, opts = {}) {
  const { amp = 0.09, freq = 7.0, phase = 0.0, axis = 'x' } = opts;
  const prev = material.onBeforeCompile;
  material.onBeforeCompile = (shader, renderer) => {
    if (prev) prev(shader, renderer);
    shader.uniforms.uTime = clock().uTime;
    shader.uniforms.uWigAmp = { value: amp };
    shader.uniforms.uWigFreq = { value: freq };
    shader.uniforms.uWigPhase = { value: phase };
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uTime; uniform float uWigAmp; uniform float uWigFreq; uniform float uWigPhase;
        #ifdef USE_INSTANCING
          in float aPhase;
        #endif`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        {
          float ph = uWigPhase;
          #ifdef USE_INSTANCING
            ph += aPhase;
          #endif
          // body extends along local +z; tail (positive z) moves most
          float s = transformed.z;
          float k = smoothstep(-1.2, 1.4, s);
          transformed.${axis === 'x' ? 'x' : 'y'} += sin(uTime * uWigFreq + ph - s * 2.6) * uWigAmp * k;
        }`
      );
  };
  material.customProgramCacheKey = () => `fishwig-${amp}-${freq}-${phase}-${axis}`;
  return material;
}

/* ------------------------------------------------------------------ *
 *  helpers
 * ------------------------------------------------------------------ */

export function stdMat(params = {}) {
  return new THREE.MeshStandardMaterial({
    roughness: 0.85,
    metalness: 0.0,
    ...params,
  });
}

/** Merge an array of BufferGeometry (must share attribute layout). */
export function mergeGeos(geos) {
  const out = new THREE.BufferGeometry();
  const attrNames = ['position', 'normal', 'uv', 'color'];
  const present = {};
  for (const name of attrNames) {
    present[name] = geos.every((g) => g.getAttribute(name));
  }
  for (const name of attrNames) {
    if (!present[name]) continue;
    const itemSize = geos[0].getAttribute(name).itemSize;
    let total = 0;
    for (const g of geos) total += g.getAttribute(name).count;
    const arr = new Float32Array(total * itemSize);
    let off = 0;
    for (const g of geos) {
      arr.set(g.getAttribute(name).array, off);
      off += g.getAttribute(name).array.length;
    }
    out.setAttribute(name, new THREE.BufferAttribute(arr, itemSize));
  }
  // index
  let idxTotal = 0;
  for (const g of geos) idxTotal += g.index ? g.index.count : 0;
  const hasIndex = geos.every((g) => g.index);
  if (hasIndex) {
    const idx = new Uint32Array(idxTotal);
    let off = 0;
    let vOff = 0;
    for (const g of geos) {
      const gi = g.index.array;
      for (let i = 0; i < gi.length; i++) idx[off + i] = gi[i] + vOff;
      off += gi.length;
      vOff += g.getAttribute('position').count;
    }
    out.setIndex(new THREE.BufferAttribute(idx, 1));
  }
  return out;
}

/* ------------------------------------------------------------------ *
 *  ES 3.0 ShaderMaterial factory
 * ------------------------------------------------------------------ */

/**
 * Every hand-written shader in the level goes through this factory.
 *
 * It deliberately does NOT set glslVersion and does NOT prepend a prologue.
 * three emits `#version 300 es` and supplies the ES3 macro layer itself
 * (attribute->in, varying->out/in, gl_FragColor->pc_fragColor, plus the
 * `layout(location=0) out highp vec4 pc_fragColor;` declaration). Shaders here
 * therefore use the classic GLSL1 idiom and write gl_FragColor.
 *
 * Setting glslVersion: THREE.GLSL3 instead would REMOVE the pc_fragColor
 * declaration and the gl_FragColor define, breaking every shader that writes
 * gl_FragColor; prepending our own #version puts a second directive after
 * three's prefix, which is a hard compile error. See tools/README.md.
 */
export function makeShaderMaterial({ uniforms = {}, vertexShader, fragmentShader, ...rest }) {
  // NOTE: do not set glslVersion and do not prepend #version / an `out`
  // declaration. three supplies both. Shaders keep the classic idiom
  // (attribute/varying/gl_FragColor) and three's macro layer upgrades them to
  // ES 3.0. Stripping a user-supplied #version is still worth doing so a stray
  // one can never land after three's own directive.
  const strip = (src) => String(src || '').replace(/^\s*#version[^\n]*\n/, '');
  const warn = (name, body) => {
    if (process.env.NODE_ENV !== 'production' && /\bout\s+highp\s+vec4\b|\bFRAG_OUT\b|#version/.test(body)) {
      console.warn(`[makeShaderMaterial] ${name} declares its own output/#version; three handles this.`);
    }
  };
  const bodyV = strip(vertexShader);
  const bodyF = strip(fragmentShader);
  if (typeof process !== 'undefined' && process.env && process.env.NODE_ENV !== 'production') {
    warn('vertexShader', bodyV);
    warn('fragmentShader', bodyF);
  }
  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: bodyV,
    fragmentShader: bodyF,
    ...rest,
  });
}
