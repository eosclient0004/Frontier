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

  // Animated normal field from layered noise gradients.
  vec3 surfNormal(vec2 p, float t){
    float e = 1.5;
    vec3 q = vec3(p*0.040, t*0.15);
    float h  = fbm3(q);
    float hx = fbm3(q + vec3(e*0.040,0.0,0.0));
    float hz = fbm3(q + vec3(0.0,0.0,e*0.040));
    vec3 q2 = vec3(p*0.15, t*0.31 + 5.0);
    float g  = fbm3(q2);
    float gx = fbm3(q2 + vec3(e*0.15,0.0,0.0));
    float gz = fbm3(q2 + vec3(0.0,0.0,e*0.15));
    // small-scale chop
    vec3 q3 = vec3(p*0.52, t*0.6 + 11.0);
    float c  = vnoise(q3);
    float cx = vnoise(q3 + vec3(0.24,0.0,0.0));
    float cz = vnoise(q3 + vec3(0.0,0.0,0.24));
    float nx = (hx-h)*9.0 + (gx-g)*4.4 + (cx-c)*1.5;
    float nz = (hz-h)*9.0 + (gz-g)*4.4 + (cz-c)*1.5;
    return normalize(vec3(nx*-1.0, 1.0, nz*-1.0));
  }

  // bright focused caustic network on the underside of the surface
  float surCaustic(vec2 p, float t){
    vec3 q = vec3(p*0.28, t*0.22);
    float n1 = fbm3(q + fbm3(q*0.7 + t*0.05));
    float n2 = fbm3(q*1.6 - vec3(t*0.05, 0.0, -t*0.04) + n1*2.0);
    float c = 1.0 - abs(n2*2.0-1.0);
    return pow(clamp(c,0.0,1.0), 5.0);
  }

  void main(){
    vec3 V = normalize(cameraPosition - vWorld);

    float T = uTime;
    vec3 n = surfNormal(vPlane, T);

    // ---- Snell's window ---------------------------------------------------
    float cosT = clamp(dot(-V, n), 0.0, 1.0);
    float criticalCos = 0.661; // cos(48.6 deg)
    float window = smoothstep(criticalCos - 0.015, criticalCos + 0.075, cosT);

    // Seen through the window: a compressed sky. Near vertical the view
    // compresses the most, so texture toward the middle.
    float skyGrad = pow(cosT, 1.4);
    vec3 skyLow = vec3(0.20, 0.68, 0.70);
    vec3 skyHigh = vec3(0.86, 1.0, 0.99);
    vec3 sky = mix(skyLow, skyHigh, skyGrad);
    // sun hot spot slightly off-axis
    vec2 sunUv = (n.xz / max(n.y, 0.2)) ;
    float sun = exp(-dot(sunUv - vec2(0.22, -0.12), sunUv - vec2(0.22, -0.12)) * 2.2);
    sky += vec3(1.0, 0.98, 0.85) * sun * 1.6 * window;

    // total internal reflection: the underside mirrors the dim cavern
    vec3 mirrored = mix(uDeep, uLit*0.30, 0.18 + 0.3*abs(n.x*n.z));
    // faint reflected glow of the cavern's own lights smeared by the mirror
    mirrored += uLit * pow(clamp(1.0-abs(n.x*n.z)*3.0,0.0,1.0), 6.0) * 0.06;

    vec3 col = mix(mirrored, sky*2.1, window);

    // caustics on the underside, strongest inside the window
    float caus = surCaustic(vPlane, T);
    col += uLit * caus * (0.35 + window*0.75);

    // specular glints riding the ripples
    vec3 H = normalize(V + vec3(0.3,1.0,0.15));
    float spec = pow(max(dot(n, H), 0.0), 90.0);
    col += vec3(0.8,1.0,0.98) * spec * 1.4;

    // darken at grazing angles
    col *= mix(0.5, 1.0, smoothstep(0.0, 0.6, cosT));

    // wet meniscus + rock occlusion band near the rim
    float r = length(vUv - 0.5) * 2.0;
    float rimWet = smoothstep(0.995, 0.9, r);
    col *= mix(0.14, 1.0, rimWet);
    col += vec3(0.25,1.0,0.95) * pow(1.0-rimWet, 3.0) * 0.18 * (0.6+0.4*sin(T*0.8 + vPlane.x*0.1));

    // atmospheric absorption with distance
    float absorb = exp(-vDist * 0.014);
    col *= mix(0.28, 1.0, absorb);

    gl_FragColor = vec4(col, 1.0);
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
  mesh.position.y = WORLD.ceilingY + 4;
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
  skirt.position.y = WORLD.ceilingY + 4 + 20;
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
