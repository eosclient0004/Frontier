// The sea overhead: a slow-moving water surface seen from underneath.
//
// Physically the interesting thing is Snell's window: from below, light from
// the world above only enters the air cavern through a cone of half-angle
// ~48.6 deg. Outside that cone the underside is a dark mirror (total internal
// reflection). Inside it you see a compressed, rippling image of the sky and
// the sun, braided with the bright focused caustics of the surface itself.
//
// We render that as: a rippling normal field, a refracted "sky" disc whose
// texturing is zoomed toward the centre, TIR darkening at grazing angles,
// animated surface caustics, a wet meniscus at the rim, and a murky water
// volume behind everything.

import * as THREE from 'three';
import { makeShaderMaterial } from '../lib/materials.js';
import { GLSL_NOISE } from '../lib/glsl.js';
import { WORLD, PALETTE } from './env.js';

function rippleVert() {
  return /* glsl */ `
  uniform float uTime;
  uniform vec2 uCenter;
  varying vec3 vWorld;
  varying vec3 vUp;
  varying vec2 vPlane;
  varying float vDist;
  varying vec2 vUv;

  void main(){
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    float d = length(wp.xz - uCenter);
    // centroid-anchored swell so the sheet is never a static texture
    vec3 p = position;
    float s1 = sin(p.x*0.045 + uTime*0.31) * cos(p.z*0.052 - uTime*0.26);
    float s2 = sin((p.x+p.z)*0.088 - uTime*0.47);
    float s3 = sin(p.x*0.19 + p.z*0.16 + uTime*0.77) * 0.4;
    p.y += (s1*6.5 + s2*2.0 + s3*1.0);
    wp = modelMatrix * vec4(p, 1.0);
    vWorld = wp.xyz;
    vUp = normalize(cameraPosition - wp.xyz);
    vPlane = wp.xz;
    vDist = distance(cameraPosition, wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }`;
}

function rippleFrag() {
  return /* glsl */ `
  uniform float uTime;
  uniform vec3 uDeep;
  uniform vec3 uLit;
  varying vec3 vWorld;
  varying vec3 vUp;
  varying vec2 vPlane;
  varying float vDist;
  varying vec2 vUv;

  ${GLSL_NOISE}

  // Animated normal field from layered noise gradients. Two scales: broad swell
  // and fine capillary chop.
  vec3 surfNormal(vec2 p, float t){
    float e = 1.2;
    vec3 q = vec3(p*0.055, t*0.13);
    float h  = fbm3(q);
    float hx = fbm3(q + vec3(e*0.055,0.0,0.0));
    float hz = fbm3(q + vec3(0.0,0.0,e*0.055));
    vec3 q2 = vec3(p*0.21, t*0.33 + 5.0);
    float g  = fbm3(q2);
    float gx = fbm3(q2 + vec3(e*0.21,0.0,0.0));
    float gz = fbm3(q2 + vec3(0.0,0.0,e*0.21));
    float nx = (hx-h)*7.0 + (gx-g)*3.6;
    float nz = (hz-h)*7.0 + (gz-g)*3.6;
    return normalize(vec3(nx*-1.0, 1.0, nz*-1.0));
  }

  // thin bright caustic lattice (the same light threads that land on the floor)
  float surCaustic(vec2 p, float t){
    vec3 q = vec3(p*0.22, t*0.2);
    float n1 = fbm3(q + fbm3(q*0.7 + t*0.05));
    float n2 = fbm3(q*1.5 - vec3(t*0.04, 0.0, -t*0.05) + n1*2.0);
    float c = 1.0 - abs(n2*2.0-1.0);
    return pow(clamp(c,0.0,1.0), 4.0);
  }

  // ripple crests: a second network that reads as visible surface relief
  float crest(vec2 p, float t){
    vec3 q = vec3(p*0.09, t*0.22);
    float n = fbm3(q + fbm3(q*1.3 - t*0.06));
    return pow(0.5 + 0.5*sin(n*18.0 - t*1.5), 3.0);
  }

  void main(){
    vec3 V = normalize(cameraPosition - vWorld);
    float T = uTime;
    vec3 n = surfNormal(vPlane, T);

    // ---- Snell's window ---------------------------------------------------
    float cosT = clamp(dot(-V, n), 0.0, 1.0);
    float criticalCos = 0.655; // cos(49 deg)
    float window = smoothstep(criticalCos - 0.03, criticalCos + 0.09, cosT);

    // inside the window: compressed view of sky + sun, bright and warm-cool
    float skyGrad = pow(cosT, 1.1);
    vec3 sky = mix(vec3(0.16, 0.62, 0.64), vec3(0.92, 1.0, 1.0), skyGrad);
    vec2 sunUv = n.xz / max(n.y, 0.25);
    float sun = exp(-dot(sunUv - vec2(0.3, -0.2), sunUv - vec2(0.3, -0.2)) * 1.6);
    sky += vec3(1.0, 0.97, 0.86) * sun * 2.4 * window;

    // outside the window: total internal reflection of the dark cavern
    vec3 mirrored = mix(uDeep * 0.85, uLit*0.26, 0.15 + 0.3*abs(n.x*n.z));
    vec3 col = mix(mirrored, sky*1.9, window);

    // visible water threads: caustic lattice + crest highlights, always present
    float caus = surCaustic(vPlane, T);
    col += uLit * caus * (0.42 + window*0.7);
    float cr = crest(vPlane, T);
    col += vec3(0.55, 0.95, 0.95) * cr * (0.25 + window*0.35);

    // fine chop sparkle
    vec3 H = normalize(V + vec3(0.25,1.0,0.15));
    float spec = pow(max(dot(n, H), 0.0), 120.0);
    col += vec3(0.85,1.0,0.98) * spec * 2.2;

    // grazing angles go dark (you are looking *along* the underside of the sea)
    col *= mix(0.32, 1.0, smoothstep(0.0, 0.75, cosT));

    // wet meniscus at the rim, with a bright lip where water meets rock
    float r = length(vUv - 0.5) * 2.0;
    float rimWet = smoothstep(0.995, 0.9, r);
    col *= mix(0.1, 1.0, rimWet);
    col += vec3(0.3,1.0,0.95) * pow(1.0-rimWet, 2.5) * 0.35 * (0.6+0.4*sin(T*0.7 + vPlane.x*0.08));

    // absorption with distance (the far sheet reads fainter)
    col *= mix(0.35, 1.0, exp(-vDist * 0.011));
    // be sure nothing above the sheet renders bright black
    col = max(col, vec3(0.012, 0.05, 0.055));

    FRAG_OUT = vec4(col, 1.0);
  }`;
}

export function createWaterCeiling() {
  const geo = new THREE.CircleGeometry(WORLD.radius * 1.7, 180, 0, Math.PI * 2);
  geo.rotateX(Math.PI / 2); // face downward

  const mat = makeShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uCenter: { value: new THREE.Vector2(0, 0) },
      uDeep: { value: PALETTE.waterDeep.clone() },
      uLit: { value: PALETTE.waterLit.clone() },
    },
    vertexShader: rippleVert(),
    fragmentShader: rippleFrag(),
    side: THREE.DoubleSide,
    depthWrite: true,
    fog: false,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = WORLD.ceilingY + 1.5;
  mesh.frustumCulled = false;
  mesh.renderOrder = -2;

  // thick murky water volume beyond the cavern rim
  const skirtGeo = new THREE.CylinderGeometry(WORLD.radius * 1.55, WORLD.radius * 1.6, 40, 96, 1, true);
  const skirtMat = makeShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uTop: { value: PALETTE.waterLit.clone() },
      uBottom: { value: PALETTE.waterDeep.clone() },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv; varying vec3 vWorld;
      void main(){ vUv=uv; vec4 wp=modelMatrix*vec4(position,1.0); vWorld=wp.xyz;
        gl_Position=projectionMatrix*viewMatrix*wp; }`,
    fragmentShader: `out highp vec4 FRAG_OUT;

      uniform float uTime; uniform vec3 uTop; uniform vec3 uBottom;
      varying vec2 vUv; varying vec3 vWorld;
      ${GLSL_NOISE}
      void main(){
        float depthGrad = smoothstep(0.0, 1.0, vUv.y);
        vec3 col = mix(uBottom, uTop, pow(depthGrad, 1.5));
        col *= 0.65 + fbm3(vec3(vUv.x*20.0, vUv.y*4.0 + uTime*0.07, uTime*0.05)) * 0.8;
        col *= smoothstep(0.05, 0.55, vUv.y);
        FRAG_OUT = vec4(col*0.55, 1.0);
      }`,
    side: THREE.BackSide,
    fog: false,
  });
  const skirt = new THREE.Mesh(skirtGeo, skirtMat);
  skirt.position.y = WORLD.ceilingY + 1.5 + 20;
  skirt.frustumCulled = false;
  skirt.renderOrder = -3;

  const group = new THREE.Group();
  group.add(skirt);
  group.add(mesh);

  function update(t, camera) {
    mat.uniforms.uTime.value = t;
    skirtMat.uniforms.uTime.value = t;
    mat.uniforms.uCenter.value.set(camera.position.x * 0.12, camera.position.z * 0.12);
  }

  return { group, update, mesh, material: mat };
}
