import { Material, MeshDepthMaterial, RGBADepthPacking, Vector3 } from 'three';

/**
 * Shared material FX layer.
 *
 * One uniform block drives construction sequencing, night lighting, blast damage
 * and the section cut across every building material, so thousands of merged
 * elements animate without ever touching the CPU.
 */

export const fx = {
  uProgress: { value: 1 },
  uGrow: { value: 0 },
  uDamage: { value: 0 },
  uBlast: { value: new Vector3(20, 0, -40) },
  uBlastR: { value: 95 },
  uNight: { value: 0 },
  uAsh: { value: 0 },
  uChar: { value: 0 },
  uCut: { value: 0 },
  uCutX: { value: 999 },
  uTime: { value: 0 },
  uFogDensity: { value: 0.0016 },
  uEmber: { value: 0 },
  uRuinY: { value: 1e5 },
};

export interface FxFlags {
  /** glass / cladding panels get punched out by blast damage */
  knockout?: boolean;
  /** concrete spalls away, exposing the rebar cage inside */
  spall?: boolean;
  /** soot / scorch on damaged surfaces */
  char?: boolean;
  /** ash settles on upward faces */
  ash?: boolean;
  /** emissive lit windows at night */
  windows?: boolean;
  /** participates in the section cut */
  cut?: boolean;
  /** excluded from the construction grow-in (context city) */
  static?: boolean;
  /** rebar / exposed metal — rust, soot, no spall */
  metal?: boolean;
  /** dissolve the hero above the collapse line */
  ruinCut?: boolean;
  /** rebar fades out once its floor is poured (construction mode) */
  fadeOnBuild?: boolean;
}

const COMMON_V = /* glsl */ `
attribute vec3 aCenter;
attribute float aRand;
attribute float aBorn;
attribute float aRuin;
uniform float uProgress;
uniform float uGrow;
uniform float uCut;
uniform float uCutX;
varying float vRand;
varying float vRuin;
varying vec3 vWPos;
varying vec3 vNW;
varying vec3 vLocal;
float fxEase(float t){ t = clamp(t, 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
`;

const COMMON_F = /* glsl */ `
uniform float uProgress;
uniform float uDamage;
uniform vec3 uBlast;
uniform float uBlastR;
uniform float uNight;
uniform float uAsh;
uniform float uChar;
uniform float uCut;
uniform float uCutX;
uniform float uTime;
uniform float uEmber;
uniform float uRuinY;
varying float vRand;
varying float vRuin;
varying vec3 vWPos;
varying vec3 vNW;
varying vec3 vLocal;

float fxHash(vec3 p){
  p = fract(p * 0.3183099 + vec3(0.11, 0.37, 0.73));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float fxNoise(vec3 x){
  vec3 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(fxHash(i + vec3(0.0,0.0,0.0)), fxHash(i + vec3(1.0,0.0,0.0)), f.x),
        mix(fxHash(i + vec3(0.0,1.0,0.0)), fxHash(i + vec3(1.0,1.0,0.0)), f.x), f.y),
    mix(mix(fxHash(i + vec3(0.0,0.0,1.0)), fxHash(i + vec3(1.0,0.0,1.0)), f.x),
        mix(fxHash(i + vec3(0.0,1.0,1.0)), fxHash(i + vec3(1.0,1.0,1.0)), f.x), f.y), f.z);
}
float fxFbm(vec3 p){
  return 0.52 * fxNoise(p) + 0.29 * fxNoise(p * 2.03 + 5.1) + 0.19 * fxNoise(p * 4.07 - 3.3);
}
`;

/** Per-fragment damage factor: localised around the blast, saturating with global damage. */
const DAMAGE_MASK_F = /* glsl */ `
float fxBlastDist = distance(vec3(vWPos.x, 0.0, vWPos.z), vec3(uBlast.x, 0.0, uBlast.z));
float fxBlastF = 1.0 - smoothstep(uBlastR * 0.10, uBlastR, fxBlastDist);
float fxDmg = clamp(uDamage * (0.30 + 0.85 * fxBlastF), 0.0, 1.0);
`;

export function applyFX<T extends Material>(mat: T, flags: FxFlags): T {
  const f = { ...flags };
  const key = [
    f.knockout && 'k',
    f.spall && 's',
    f.char && 'c',
    f.ash && 'a',
    f.windows && 'w',
    f.cut && 'u',
    f.static && 'n',
    f.metal && 'm',
    f.ruinCut && 'r',
    f.fadeOnBuild && 'f',
  ]
    .filter(Boolean)
    .join('') || 'base';

  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, fx);

    // ------------------------------------------------------------- vertex
    let vs = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>\n${COMMON_V}`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vRand = aRand;
        vRuin = aRuin;
        vLocal = position;
        #ifndef FX_STATIC
          float fxT = fxEase((uProgress - aBorn) * 26.0);
          float fxA = mix(1.0, fxT, uGrow);
          transformed = aCenter + (position - aCenter) * fxA;
        #endif`,
      )
      .replace(
        '#include <project_vertex>',
        `vec4 fxWP = modelMatrix * vec4(transformed, 1.0);
        vWPos = fxWP.xyz;
        vNW = normalize(mat3(modelMatrix) * objectNormal);
        #include <project_vertex>`,
      );

    if (f.static) vs = `#define FX_STATIC 1\n` + vs;
    shader.vertexShader = vs;

    // ----------------------------------------------------------- fragment
    let fs = shader.fragmentShader.replace('#include <common>', `#include <common>\n${COMMON_F}`);

    const discardBlock: string[] = [];
    if (f.knockout || f.spall || f.char) discardBlock.push(DAMAGE_MASK_F);

    if (f.cut) {
      discardBlock.push(`if (uCut > 0.5 && vLocal.x > uCutX) discard;`);
    }

    if (f.knockout) {
      discardBlock.push(`
        // whole panels are blown out rather than eroded — reads as cladding failure
        if (fxDmg > 0.03 && vRand < fxDmg * 0.86) discard;`);
    }

    if (f.spall) {
      discardBlock.push(`
        // concrete spalls off in plates, revealing the rebar cage inside
        if (fxDmg > 0.06) {
          float sp = fxFbm(vWPos * 0.62 + 4.7);
          float plate = fxFbm(vWPos * 2.4 - 9.1);
          float threshold = 1.0 - fxDmg * 0.74;
          if (sp * 0.68 + plate * 0.32 > threshold) discard;
        }`);
    }

    if (f.ruinCut) {
      discardBlock.push(`
        // loose, ragged collapse line for the fully simulated hero tower
        if (uRuinY < 1.0e4) {
          float rag = fxFbm(vWPos * 0.34 + 2.0);
          if (vWPos.y > uRuinY + (rag - 0.5) * 2.4) discard;
        }`);
    }

    if (f.fadeOnBuild) {
      discardBlock.push(`
        // during construction the cage disappears as concrete is poured
        if (uGrow > 0.5 && uProgress > vRuin) discard;`);
    }

    // ruin-line collapse (per-element, city wide)
    discardBlock.push(`
      if (uDamage > 0.30 && vRuin < 1.0e4) {
        float cd = smoothstep(0.30, 1.0, uDamage);
        float top = mix(1.0e5, vRuin, cd);
        if (vWPos.y > top) {
          if (fxFbm(vWPos * 0.26 + 13.0) < 0.70) discard;
        }
      }`);

    if (discardBlock.length) {
      fs = fs.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\n${discardBlock.join('\n')}`);
    }

    if (f.ash || f.char) {
      fs = fs.replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        float fxUp = smoothstep(0.10, 0.85, vNW.y);
        float fxMottle = fxFbm(vWPos * 1.9);
        if (uAsh > 0.001) {
          vec3 dust = vec3(0.30, 0.29, 0.275) * (0.68 + 0.42 * fxMottle);
          float amt = clamp(uAsh * (0.30 + 0.70 * fxUp) * (0.55 + 0.55 * fxMottle), 0.0, 0.92);
          diffuseColor.rgb = mix(diffuseColor.rgb, dust, amt);
        }
        if (uChar > 0.001) {
          float soot = smoothstep(0.35, 0.85, fxFbm(vWPos * 0.70 + 21.0));
          diffuseColor.rgb *= 1.0 - uChar * (0.35 + 0.55 * soot);
        }`,
      );
      fs = fs.replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor + uAsh * 0.30 * smoothstep(0.1, 0.9, vNW.y) + uChar * 0.18, 0.0, 1.0);`,
      );
    }

    if (f.char && !f.ash) {
      fs = fs.replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        float fxMottle2 = fxFbm(vWPos * 1.9);
        if (uChar > 0.001) {
          float soot = smoothstep(0.35, 0.85, fxFbm(vWPos * 0.70 + 21.0));
          diffuseColor.rgb *= 1.0 - uChar * (0.35 + 0.55 * soot);
        }`,
      );
    }

    if (f.windows) {
      fs = fs.replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        if (uNight > 0.001) {
          float r1 = fract(vRand * 37.31);
          float r2 = fract(vRand * 91.77);
          float lit = step(0.42, r1);
          vec3 warm = mix(vec3(1.0, 0.66, 0.34), vec3(0.70, 0.83, 1.0), step(0.78, r2));
          float flick = 0.80 + 0.20 * sin(uTime * 0.9 + vRand * 63.0);
          float inten = (0.55 + 0.75 * r2) * flick;
          totalEmissiveRadiance += warm * lit * uNight * inten * 2.4;
          if (uDamage > 0.55 && r1 > 0.82) {
            totalEmissiveRadiance *= 0.25;   // dead floors
          }
        }`,
      );
    }

    shader.fragmentShader = fs;
  };

  mat.customProgramCacheKey = () => `fx:${key}`;
  mat.needsUpdate = true;
  return mat;
}

/** Shadow-casting twin that follows construction growth and ruin collapse. */
export function makeDepthMaterial(mat: Material, flags: FxFlags): MeshDepthMaterial {
  const depth = new MeshDepthMaterial({ depthPacking: RGBADepthPacking });
  const dynamic = !flags.static;
  const ruinCut = !!flags.ruinCut;
  const fade = !!flags.fadeOnBuild && dynamic;
  depth.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, fx);
    let vs = shader.vertexShader.replace(
      '#include <common>',
      `#include <common>
      attribute vec3 aCenter;
      attribute float aBorn;
      attribute float aRuin;
      uniform float uProgress;
      uniform float uGrow;
      varying float vRuin;
      varying vec3 vWPos;
      float fxEase(float t){ t = clamp(t, 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }`,
    );
    vs = vs.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      vRuin = aRuin;
      ${dynamic ? `
      float fxT = fxEase((uProgress - aBorn) * 26.0);
      float fxA = mix(1.0, fxT, uGrow);
      transformed = aCenter + (position - aCenter) * fxA;` : ''}`,
    );
    vs = vs.replace(
      '#include <project_vertex>',
      `vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
      #include <project_vertex>`,
    );
    shader.vertexShader = vs;

    if (ruinCut || fade) {
      const discardBlock = [
        ruinCut
          ? `if (uRuinY < 1.0e4 && vWPos.y > uRuinY + sin(vWPos.x * 0.7) * 0.6 + cos(vWPos.z * 0.6) * 0.6) discard;`
          : '',
        fade ? `if (uGrow > 0.5 && uProgress > vRuin) discard;` : '',
      ].join('\n');
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform float uRuinY;
          varying float vRuin;
          varying vec3 vWPos;`,
        )
        .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\n${discardBlock}`);
    }
  };
  depth.customProgramCacheKey = () => `fxdepth:${dynamic ? 'd' : 's'}:${ruinCut ? 'r' : ''}${fade ? 'f' : ''}`;
  depth.transparent = false;
  void mat;
  return depth;
}
