// Shared GLSL snippets and a small shader-material factory.

export const GLSL_NOISE = /* glsl */ `
vec3 hash33(vec3 p){
  p = vec3(dot(p,vec3(127.1,311.7,74.7)),
           dot(p,vec3(269.5,183.3,246.1)),
           dot(p,vec3(113.5,271.9,124.6)));
  return fract(sin(p)*43758.5453123);
}
float hash13(vec3 p3){
  p3 = fract(p3*0.1031);
  p3 += dot(p3, p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float vnoise(vec3 p){
  vec3 i = floor(p); vec3 f = fract(p);
  f = f*f*(3.0-2.0*f);
  float n000=hash13(i+vec3(0.,0.,0.)); float n100=hash13(i+vec3(1.,0.,0.));
  float n010=hash13(i+vec3(0.,1.,0.)); float n110=hash13(i+vec3(1.,1.,0.));
  float n001=hash13(i+vec3(0.,0.,1.)); float n101=hash13(i+vec3(1.,0.,1.));
  float n011=hash13(i+vec3(0.,1.,1.)); float n111=hash13(i+vec3(1.,1.,1.));
  return mix(mix(mix(n000,n100,f.x),mix(n010,n110,f.x),f.y),
             mix(mix(n001,n101,f.x),mix(n011,n111,f.x),f.y),f.z);
}
float fbm3(vec3 p){ float a=0.5, s=0.0; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.03+11.7; a*=0.5;} return s; }
float fbm2v(vec3 p){ float a=0.5, s=0.0; for(int i=0;i<5;i++){ s+=a*vnoise(p); p=p*2.02+7.3; a*=0.5;} return s; }
`;

// Animated caustic light network, returns 0..~1.2
export const GLSL_CAUSTICS = /* glsl */ `
float causticNet(vec3 p, float t){
  // two domains warped at different speeds; thin bright ridges via 1-|sin|
  vec3 q = p*0.18;
  q += vec3(t*0.06, -t*0.043, t*0.031);
  float n1 = fbm3(q + fbm3(q*0.7 + t*0.04));
  float n2 = fbm3(q*1.37 - vec3(t*0.031, t*0.05, -t*0.024) + n1*2.4);
  float c = 1.0 - abs(n2*2.0 - 1.0);
  c = pow(clamp(c, 0.0, 1.0), 4.5);
  return c;
}
`;

let sharedUniforms = null;
export function clock() {
  if (!sharedUniforms) sharedUniforms = { uTime: { value: 0 } };
  return sharedUniforms;
}

export function tickShared(t) {
  clock().uTime.value = t;
}

export function makeShaderMaterial({ uniforms = {}, vertexShader, fragmentShader, ...rest }) {
  return new (requireThree().ShaderMaterial)({
    uniforms: { uTime: clock().uTime, ...uniforms },
    vertexShader,
    fragmentShader,
    ...rest,
  });
}

// tiny indirection so this module doesn't need a direct three import cycle elsewhere
import * as THREE from 'three';
function requireThree() {
  return THREE;
}

export const BASIC_VERT = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vNormalW;
void main(){
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const BASIC_VERT_DISPLACE = /* glsl */ `
uniform float uTime;
uniform float uAmp;
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vNormalW;
void main(){
  vUv = uv;
  vec3 p = position;
  float w = sin(p.x*0.35 + uTime*0.9) * cos(p.z*0.29 - uTime*0.7);
  w += sin(p.x*0.11 - uTime*0.4)*0.6;
  p.y += w * uAmp;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorld = wp.xyz;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

// three.js ALWAYS emits "#version 300 es" itself for non-RawShaderMaterial
// materials (see WebGLProgram.js) and supplies these macros:
//     #define attribute in        #define varying out      (vertex)
//     #define varying in          #define gl_FragColor pc_fragColor
// So hand-written shaders must NOT declare #version, must NOT declare their own
// fragment output, and should write gl_FragColor as usual. Emitting any of
// those ourselves produces "#version directive must occur before anything else"
// and the program fails to compile.
export const GLSL3 = { vert: '', frag: '' };
