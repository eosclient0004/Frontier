// ---------------------------------------------------------------------------
// materials.js — PBR fish materials with GPU swim deformation.
//
// The body + fins all share one vertex program that implements a travelling
// lateral wave (carangiform / anguilliform depending on uEnvPow & uWaveLen),
// fin flutter towards the trailing edge, and "flare" scaling of fin membranes.
// ---------------------------------------------------------------------------
import * as THREE from 'three';

export const CAUSTIC_GLSL = /* glsl */`
float causticLayer(vec2 p, float t) {
  vec2 q = p;
  float c = 0.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    q += vec2(
      sin(q.y * 1.7 + t * (0.75 + fi * 0.11) + fi * 2.1),
      cos(q.x * 1.9 - t * (0.63 + fi * 0.09) + fi * 1.7)
    ) * 0.62;
    c += 1.0 / (0.42 + 4.2 * length(fract(q * 0.5) - 0.5));
  }
  return clamp(c * 0.16 - 0.42, 0.0, 1.0);
}

float causticLight(vec3 worldPos, float t, float strength) {
  // caustics are projected from the surface: strongest on upward faces
  vec2 p = worldPos.xz * 0.62;
  float c = causticLayer(p, t * 0.55);
  float c2 = causticLayer(p * 1.9 + 11.3, t * 0.81);
  float up = clamp(normalize(cross(dFdx(worldPos), dFdy(worldPos))).y * 0.5 + 0.5, 0.0, 1.0);
  float depthFade = clamp(1.35 - (worldPos.y + 2.4) * 0.13, 0.15, 1.0);
  return (c * 0.75 + c2 * 0.5) * strength * depthFade * (0.55 + 0.65 * up);
}
`;

const FISH_VERT_PARS = /* glsl */`
attribute float aT;
attribute float aBaseDist;
attribute float aSpan;
attribute vec3 aBasePos;
uniform float uTime;
uniform float uAmp;
uniform float uFreq;
uniform float uWaveLen;
uniform float uPhase;
uniform float uEnvPow;
uniform float uFinFlutter;
uniform float uFinRate;
uniform float uFlare;
uniform float uFlareGain;
uniform float uBodyYaw;
varying vec3 vFishWorld;
varying float vFishDepth;
`;

const FISH_VERT_NORMAL = /* glsl */`
#include <beginnormal_vertex>
{
  float ftN = clamp(aT, 0.0, 1.0);
  float envN = pow(ftN, uEnvPow);
  float wavN = uTime * uFreq * 6.2831853 - ftN * uWaveLen * 6.2831853 + uPhase;
  float slope = uAmp * envN * uWaveLen * 6.2831853 * cos(wavN);
  objectNormal = normalize(objectNormal + vec3(-slope * objectNormal.z, 0.0, slope * objectNormal.x));
}
`;

const FISH_VERT_POSITION = /* glsl */`
#include <begin_vertex>
{
  float ft = clamp(aT, 0.0, 1.0);
  float env = pow(ft, uEnvPow);
  float wav = uTime * uFreq * 6.2831853 - ft * uWaveLen * 6.2831853 + uPhase;
  float lat = uAmp * env * sin(wav);

  // trailing-edge flutter of fin membranes (extra ripple on top of the body wave)
  float fl = clamp(aBaseDist, 0.0, 1.0);
  lat += uFinFlutter * pow(fl, 1.8) *
         sin(uTime * uFinRate * 6.2831853 + uPhase * 1.7 + aSpan * 2.7 + ft * 2.0);

  transformed.z += lat;

  // flare / flare-down of fins around their attachment curve
  transformed = aBasePos + (transformed - aBasePos) * (1.0 + uFlare * uFlareGain);

  // whole-body yaw is applied on the CPU (object rotation); this is the
  // secondary "body yaw" used for head-counter-rotation while turning
  transformed.z += 0.0 * uBodyYaw;
}
`;

const FISH_FRAG_PARS = /* glsl */`
uniform float uTime;
uniform float uCaustic;
uniform float uExcite;
varying vec3 vFishWorld;
varying float vFishDepth;
${CAUSTIC_GLSL}
`;

const FISH_FRAG_END = /* glsl */`
{
  float caus = causticLight(vFishWorld, uTime, uCaustic);
  outgoingLight *= 0.93 + caus * 0.42;
  outgoingLight += vec3(0.012, 0.055, 0.075) * (0.35 + caus * 0.8);
  outgoingLight += diffuseColor.rgb * uExcite * 0.08;
}
#include <opaque_fragment>
`;

export function patchFishShader(material, uniforms, key = 'fish') {
  material.onBeforeCompile = (shader) => {
    // bind per-instance uniforms
    for (const k of ['uTime', 'uAmp', 'uFreq', 'uWaveLen', 'uPhase', 'uEnvPow', 'uFinFlutter', 'uFinRate', 'uFlare', 'uFlareGain', 'uBodyYaw', 'uCaustic', 'uExcite']) {
      if (uniforms[k]) shader.uniforms[k] = uniforms[k];
    }
    shader.vertexShader = FISH_VERT_PARS + shader.vertexShader
      .replace('#include <beginnormal_vertex>', FISH_VERT_NORMAL)
      .replace('#include <begin_vertex>', FISH_VERT_POSITION)
      .replace('#include <fog_vertex>', `#include <fog_vertex>
        vFishWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vFishDepth = 0.0;`);
    shader.fragmentShader = FISH_FRAG_PARS + shader.fragmentShader
      .replace('#include <opaque_fragment>', FISH_FRAG_END);
  };
  material.customProgramCacheKey = () => 'fishshader-' + key;
  return material;
}

export function makeFishUniforms(timeUniform, cfg = {}) {
  return {
    uTime: timeUniform,
    uAmp: { value: cfg.amp ?? 0.05 },
    uFreq: { value: cfg.freq ?? 2.2 },
    uWaveLen: { value: cfg.waveLen ?? 1.1 },
    uPhase: { value: cfg.phase ?? Math.random() * Math.PI * 2 },
    uEnvPow: { value: cfg.envPow ?? 2.4 },
    uFinFlutter: { value: cfg.finFlutter ?? 0.006 },
    uFinRate: { value: cfg.finRate ?? 2.2 },
    uFlare: { value: 0 },
    uFlareGain: { value: cfg.flareGain ?? 0.16 },
    uBodyYaw: { value: 0 },
    uCaustic: { value: cfg.caustic ?? 0.55 },
    uExcite: { value: 0 },
  };
}

export function createBodyMaterial(species, uniforms, tex) {
  const mat = new THREE.MeshPhysicalMaterial({
    map: tex.map,
    normalMap: tex.normalMap,
    normalScale: new THREE.Vector2(species.normalScale ?? 0.55, species.normalScale ?? 0.55),
    roughnessMap: tex.roughnessMap,
    roughness: species.roughness ?? 0.42,
    metalness: species.metalness ?? 0.06,
    clearcoat: species.clearcoat ?? 0.5,
    clearcoatRoughness: species.clearcoatRoughness ?? 0.3,
    sheen: species.sheen ?? 0.25,
    sheenColor: new THREE.Color(species.sheenColor ?? '#a8e4ff'),
    sheenRoughness: 0.65,
    iridescence: species.iridescence ?? 0,
    iridescenceIOR: 1.32,
    iridescenceThicknessRange: [110, 460],
    envMapIntensity: species.envMapIntensity ?? 0.9,
    side: THREE.FrontSide,
  });
  if (species.sheen === 0) mat.sheen = 0;
  return patchFishShader(mat, uniforms, species.id + '-body');
}

export function createFinMaterial(species, uniforms, map) {
  const mat = new THREE.MeshPhysicalMaterial({
    map,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    roughness: species.finRoughness ?? 0.4,
    metalness: 0.0,
    clearcoat: species.finClearcoat ?? 0.25,
    clearcoatRoughness: 0.4,
    envMapIntensity: 0.8,
    alphaTest: 0.02,
    premultipliedAlpha: false,
  });
  return patchFishShader(mat, uniforms, species.id + '-fin');
}

export function createEyeMaterial(map) {
  return new THREE.MeshPhysicalMaterial({
    map,
    roughness: 0.22,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.35,
    specularIntensity: 1.0,
  });
}

export function createSkinMaterial(color, opts = {}) {
  return new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color),
    roughness: opts.roughness ?? 0.55,
    metalness: 0,
    clearcoat: opts.clearcoat ?? 0.2,
    clearcoatRoughness: 0.5,
    side: opts.side ?? THREE.FrontSide,
    envMapIntensity: 0.8,
  });
}
