import * as THREE from "three";

/*==========================================================================================================================================
  100% PROCEDURAL 3D GERSTNER WAVE OCEAN & PIER CRASHING SPRAY SIMULATOR
  - Real 3D trochoidal 8-wave Gerstner vertex displacement (Calm Glass -> Coastal Chop -> Violent Storm -> Hurricane Surge)
  - Analytical Gerstner normals + Jacobian whitecap crest foam + subsurface emerald crest scattering + Schlick Fresnel sky reflections
  - Dynamic caisson pier collision foam collars + animated 3D sea-spray plumes bursting off the concrete bridge piers
==========================================================================================================================================*/

export const OCEAN_PRESETS = {
  calm: {
    label: "Calm Glass",
    intensity: 0.1,
    deepColor: "#062536",
    shallowColor: "#0e4d64",
    foamTint: "#e8f3f8",
    windSpeed: 0.55,
  },
  choppy: {
    label: "Coastal Chop",
    intensity: 0.42,
    deepColor: "#072230",
    shallowColor: "#0d4a5c",
    foamTint: "#eef5f8",
    windSpeed: 0.95,
  },
  violent: {
    label: "Violent Storm",
    intensity: 0.82,
    deepColor: "#071821",
    shallowColor: "#143c44",
    foamTint: "#dce6ec",
    windSpeed: 1.42,
  },
  hurricane: {
    label: "Hurricane Surge",
    intensity: 1.0,
    deepColor: "#041017",
    shallowColor: "#123238",
    foamTint: "#d4dfe6",
    windSpeed: 1.75,
  },
};

const OCEAN_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform float uWindSpeed;
  uniform float uWaterLevel;
  uniform float uDeckUndersideTower;
  uniform float uDeckUndersideMid;
  uniform float uShoreHalfLen;
  uniform float uDeckHalfWidth;

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vCrest;
  varying float vWaveHeight;
  varying float vUnderDeckKiss;

  // Compute one Gerstner wave contribution (displacement + tangent + binormal)
  vec3 gerstnerWave(vec4 wave, vec2 xz, float time, float ampScale, inout vec3 tangent, inout vec3 binormal) {
    float steepness = wave.z * ampScale;
    float wavelength = wave.w;
    float k = 6.2831853 / wavelength;
    float c = sqrt(9.81 / k);
    vec2 d = normalize(wave.xy);
    float f = k * (dot(d, xz) - c * time);
    float a = steepness / k;

    float cosF = cos(f);
    float sinF = sin(f);

    tangent += vec3(
      -d.x * d.x * (steepness * sinF),
       d.x * (steepness * cosF),
      -d.x * d.y * (steepness * sinF)
    );
    binormal += vec3(
      -d.x * d.y * (steepness * sinF),
       d.y * (steepness * cosF),
      -d.y * d.y * (steepness * sinF)
    );

    return vec3(
      d.x * (a * cosF),
      a * sinF,
      d.y * (a * cosF)
    );
  }

  void main() {
    vec4 worldRaw = modelMatrix * vec4(position, 1.0);
    vec2 xz = worldRaw.xz;

    // Fade extreme vertex displacement very far toward the horizon so distant sea stays artifact-free
    float dist = length(xz);
    float horizonAtten = 1.0 - smoothstep(1350.0, 2900.0, dist);

    // Richer, taller wave envelope: gentle 0.5m swells -> towering 9-13m storm surge swells!
    float amp = mix(0.08, 1.32, pow(clamp(uIntensity, 0.0, 1.0), 1.2)) * horizonAtten;
    float t = uTime * uWindSpeed;

    vec3 tangent = vec3(1.0, 0.0, 0.0);
    vec3 binormal = vec3(0.0, 0.0, 1.0);
    vec3 disp = vec3(0.0);

    // 8 Multi-directional Gerstner swells (primary ocean trains + crossing wind chop)
    disp += gerstnerWave(vec4( 0.92,  0.38, 0.27, 165.0), xz, t * 0.95, amp, tangent, binormal);
    disp += gerstnerWave(vec4( 0.55,  0.84, 0.22, 102.0), xz, t * 1.05, amp, tangent, binormal);
    disp += gerstnerWave(vec4( 0.98, -0.22, 0.19,  70.0), xz, t * 1.12, amp, tangent, binormal);
    disp += gerstnerWave(vec4(-0.32,  0.94, 0.16,  48.0), xz, t * 1.18, amp, tangent, binormal);
    disp += gerstnerWave(vec4( 0.78, -0.62, 0.14,  31.0), xz, t * 1.25, amp, tangent, binormal);
    disp += gerstnerWave(vec4( 0.26,  0.96, 0.11,  19.0), xz, t * 1.35, amp, tangent, binormal);
    disp += gerstnerWave(vec4(-0.74, -0.67, 0.09,  13.5), xz, t * 1.48, amp, tangent, binormal);
    disp += gerstnerWave(vec4( 0.64,  0.76, 0.08,   9.2), xz, t * 1.62, amp, tangent, binormal);

    vec3 displacedWorld = vec3(worldRaw.x + disp.x, uWaterLevel + disp.y, worldRaw.z + disp.z);

    // ── Under-Deck Surge Ceiling Safety Clamp ──
    // Lets rising storm swells surge right up to kiss the very underside of the lower bridge deck truss,
    // while strictly clamping crests beneath the bottom steelwork so waves NEVER clip through the road!
    float bridgeMaskX = 1.0 - smoothstep(uDeckHalfWidth + 6.0, uDeckHalfWidth + 38.0, abs(displacedWorld.x));
    float bridgeMaskZ = 1.0 - smoothstep(uShoreHalfLen - 18.0, uShoreHalfLen + 25.0, abs(displacedWorld.z));
    float bridgeMask = bridgeMaskX * bridgeMaskZ;

    float zu = min(1.0, abs(displacedWorld.z) / max(1.0, uShoreHalfLen));
    float localDeckUnderside = mix(uDeckUndersideMid, uDeckUndersideTower, min(1.0, zu * zu * 1.45));
    float maxAllowedY = localDeckUnderside - 0.85;

    // Smoothly cap waves underneath the bridge deck footprint while tracking how close crests surge!
    float over = displacedWorld.y - maxAllowedY;
    float excess = max(0.0, over + 0.55) / 2.4;
    float softCappedY = maxAllowedY - 0.55 + 0.55 * (excess / (1.0 + excess));
    if (over > -0.55 && bridgeMask > 0.001) {
      displacedWorld.y = mix(displacedWorld.y, min(maxAllowedY, softCappedY), bridgeMask);
    }

    // Track under-deck kissing intensity for churning white impact foam beneath the girders!
    vUnderDeckKiss = smoothstep(localDeckUnderside - 5.2, localDeckUnderside - 0.9, displacedWorld.y) * bridgeMask;

    vec3 n = normalize(cross(binormal, tangent));

    vWorldPos = displacedWorld;
    vNormal = n;
    vWaveHeight = disp.y;

    // Crest folding metric: high elevation + pinched steepness produces crisp breaking whitecaps
    float steepSlope = 1.0 - clamp(n.y, 0.0, 1.0);
    vCrest = clamp((disp.y * 0.20 + steepSlope * 1.95) * (0.28 + uIntensity * 1.15), 0.0, 1.5);

    gl_Position = projectionMatrix * viewMatrix * vec4(displacedWorld, 1.0);
  }
`;

const OCEAN_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform float uWindSpeed;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSkyTopColor;
  uniform vec3 uSkyHorizonColor;
  uniform vec3 uDeepColor;
  uniform vec3 uShallowColor;
  uniform vec3 uFoamTint;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uTowerHalfSpan;
  uniform float uShoreHalfLen;
  uniform float uLightningFlash;

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vCrest;
  varying float vWaveHeight;
  varying float vUnderDeckKiss;

  // Fast procedural value noise & FBM for micro-ripples & aerated lacy ocean foam
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * vnoise(p);
      p = rot * p * 2.04 + vec2(11.7, 7.3);
      a *= 0.5;
    }
    return v;
  }

  // Analytical micro-ripple normal perturbation so even close-up water looks ultra-crisp
  vec3 microNormal(vec2 xz, float t, float detailAmp) {
    float e = 0.18;
    vec2 uv1 = xz * 0.17 + vec2(t * 0.42, t * 0.24);
    vec2 uv2 = xz * 0.41 + vec2(-t * 0.31, t * 0.52);
    float h0 = fbm(uv1) * 0.65 + fbm(uv2) * 0.35;
    float hx = fbm(uv1 + vec2(e, 0.0)) * 0.65 + fbm(uv2 + vec2(e, 0.0)) * 0.35;
    float hz = fbm(uv1 + vec2(0.0, e)) * 0.65 + fbm(uv2 + vec2(0.0, e)) * 0.35;
    return normalize(vec3((h0 - hx) * detailAmp, 1.0, (h0 - hz) * detailAmp));
  }

  void main() {
    vec3 V = normalize(cameraPosition - vWorldPos);
    float dist = length(cameraPosition - vWorldPos);
    float detailFade = 1.0 - smoothstep(180.0, 1300.0, dist);

    // Blend macro Gerstner normal with multi-scale wind ripple micro-normals
    float rippleStrength = mix(0.65, 2.35, uIntensity) * detailFade;
    vec3 mN = microNormal(vWorldPos.xz, uTime * uWindSpeed, rippleStrength);
    vec3 N = normalize(vec3(vNormal.x + mN.x * 0.55, vNormal.y, vNormal.z + mN.z * 0.55));
    vec3 L = normalize(uSunDir);

    // Physically-based Schlick Fresnel (F0 = 0.02 for seawater)
    float NdotV = max(dot(N, V), 0.001);
    float fresnel = 0.02 + 0.98 * pow(1.0 - NdotV, 5.0);

    // Sky reflection gradient with subtle storm-cloud darkening
    vec3 R = reflect(-V, N);
    float reflElev = clamp(R.y, 0.0, 1.0);
    vec3 skyRefl = mix(uSkyHorizonColor, uSkyTopColor, pow(reflElev, 0.55));
    // Add subtle sun halo reflection on water
    float sunReflDot = max(dot(R, L), 0.0);
    skyRefl += uSunColor * pow(sunReflDot, mix(14.0, 6.0, uIntensity)) * (0.28 + 0.15 * uLightningFlash);

    // Deep marine trough vs shallow sunlit crest + Subsurface Scattering (SSS) through tall backlit wave peaks!
    float heightMix = smoothstep(-2.5, 4.5, vWaveHeight);
    vec3 waterBody = mix(uDeepColor, uShallowColor, heightMix * 0.72 + 0.12);
    float backLit = pow(max(dot(V, -L + N * 0.55), 0.0), 3.0);
    float sssMask = smoothstep(0.15, 1.0, vCrest) * (0.35 + uIntensity * 0.85);
    vec3 sssColor = vec3(0.06, 0.44, 0.42) * (uSunColor * 0.85 + vec3(0.15)) * (backLit * 1.45 + 0.25) * sssMask;
    waterBody += sssColor;

    // Combine body & sky Fresnel reflection
    vec3 color = mix(waterBody, skyRefl, clamp(fresnel * 0.94, 0.04, 0.94));

    // Crisp sun specular glitter path (sharper on calm glass, broader on stormy chop)
    vec3 H = normalize(L + V);
    float specPow = mix(420.0, 68.0, uIntensity);
    float spec = pow(max(dot(N, H), 0.0), specPow) * mix(2.2, 0.9, uIntensity);
    color += uSunColor * spec * (0.45 + 0.55 * detailFade);

    // ── Whitewater Crest Foam, Wind Streaks & Bridge Caisson Pier Collision Foam ──
    float foamNoise = fbm(vWorldPos.xz * 0.14 + vec2(uTime * 0.28 * uWindSpeed, uTime * 0.14));
    float lacyNoise = fbm(vWorldPos.xz * 0.42 - vec2(uTime * 0.18, uTime * 0.33));

    // 1. Breaking wave whitecaps (virtually zero on Calm Glass, thick streaking whitecaps in Violent Storm!)
    float crestThresh = mix(1.08, 0.38, uIntensity);
    float whitecaps = smoothstep(crestThresh, crestThresh + 0.34, vCrest + (foamNoise - 0.45) * 0.52);
    whitecaps *= smoothstep(0.28, 0.75, lacyNoise + uIntensity * 0.28);

    // Wind-driven foam streaks (Langmuir streaks) in heavy storms
    float streakCoord = fbm(vec2(vWorldPos.x * 0.045 + uTime * 0.08, vWorldPos.z * 0.18 - uTime * 0.12));
    float windStreaks = smoothstep(0.62, 0.84, streakCoord) * smoothstep(0.45, 0.95, uIntensity) * 0.48;

    // 2. Churning foam collars around BOTH concrete bridge caisson piers (0, ±uTowerHalfSpan)
    vec2 dPier1 = (vWorldPos.xz - vec2(0.0, -uTowerHalfSpan)) / vec2(32.0, 14.5);
    vec2 dPier2 = (vWorldPos.xz - vec2(0.0,  uTowerHalfSpan)) / vec2(32.0, 14.5);
    float pierDist = min(length(dPier1), length(dPier2));
    float pierRing = smoothstep(1.62 + uIntensity * 0.55, 0.86, pierDist);
    float pierPulse = 0.65 + 0.35 * sin(pierDist * 14.0 - uTime * (2.6 + uIntensity * 2.8));
    float pierFoam = pierRing * smoothstep(0.24, 0.72, lacyNoise + pierPulse * 0.36) * (0.42 + uIntensity * 0.68);

    // 3. Shoreline coastal surf foam near North & South rocky cliffs
    float shoreSurf = smoothstep(uShoreHalfLen - 165.0, uShoreHalfLen - 115.0, abs(vWorldPos.z));
    float shoreFoam = shoreSurf * smoothstep(0.32, 0.72, foamNoise + 0.2 * sin(abs(vWorldPos.z) * 0.3 - uTime * 2.2)) * (0.3 + uIntensity * 0.55);

    // 4. Churning white surge impact foam where towering swells lick the very bottom of the bridge deck girders!
    float underDeckFoam = vUnderDeckKiss * smoothstep(0.18, 0.72, lacyNoise + 0.35) * 0.92;

    float totalFoam = clamp(whitecaps + windStreaks + pierFoam + shoreFoam + underDeckFoam, 0.0, 0.96);
    vec3 litFoam = uFoamTint * (0.52 + 0.55 * max(dot(N, L), 0.15) * uSunColor + vec3(0.25 * uLightningFlash));
    color = mix(color, litFoam, totalFoam);

    // Exponential atmospheric horizon fog matching scene.fog
    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
    color = mix(color, uFogColor + vec3(0.18 * uLightningFlash), clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(color, 1.0);
  }
`;

// Soft radial sea-spray droplet puff texture for pier crashing spray
function createSprayTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, "rgba(235, 244, 250, 0.92)");
  g.addColorStop(0.42, "rgba(218, 232, 242, 0.45)");
  g.addColorStop(1, "rgba(200, 220, 235, 0.0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createProceduralOcean({ towerHalfSpan = 224, shoreHalfLen = 544 } = {}) {
  const group = new THREE.Group();
  group.name = "ProceduralGerstnerOcean";

  // High-density inner Gerstner wave mesh + seamless distant ocean skirt
  // Non-linear radial vertex distribution: super dense near the bridge & piers, stretching smoothly to 5600m horizon!
  const seg = 220;
  const geo = new THREE.PlaneGeometry(2, 2, seg, seg);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const ux = pos.getX(i); // -1..1
    const uz = pos.getZ(i); // -1..1
    // Cubic warp puts high vertex resolution right under the 1.1km bridge while still reaching 3200m horizon!
    const wx = Math.sign(ux) * (Math.abs(ux) * 650 + Math.pow(Math.abs(ux), 2.75) * 2600);
    const wz = Math.sign(uz) * (Math.abs(uz) * 780 + Math.pow(Math.abs(uz), 2.75) * 2500);
    pos.setXYZ(i, wx, 0, wz);
  }
  geo.computeBoundingSphere();

  const uniforms = {
    uTime: { value: 0 },
    uIntensity: { value: OCEAN_PRESETS.choppy.intensity },
    uWindSpeed: { value: OCEAN_PRESETS.choppy.windSpeed },
    uWaterLevel: { value: 33.5 },
    uDeckUndersideTower: { value: 42.0 },
    uDeckUndersideMid: { value: 48.2 },
    uDeckHalfWidth: { value: 22.0 },
    uSunDir: { value: new THREE.Vector3(0.5, 0.3, 0.8).normalize() },
    uSunColor: { value: new THREE.Color(0xffd2a1) },
    uSkyTopColor: { value: new THREE.Color(0x3a6fa8) },
    uSkyHorizonColor: { value: new THREE.Color(0xc7aa8e) },
    uDeepColor: { value: new THREE.Color(OCEAN_PRESETS.choppy.deepColor) },
    uShallowColor: { value: new THREE.Color(OCEAN_PRESETS.choppy.shallowColor) },
    uFoamTint: { value: new THREE.Color(OCEAN_PRESETS.choppy.foamTint) },
    uFogColor: { value: new THREE.Color(0xb99d84) },
    uFogDensity: { value: 0.00042 },
    uTowerHalfSpan: { value: towerHalfSpan },
    uShoreHalfLen: { value: shoreHalfLen },
    uLightningFlash: { value: 0 },
  };

  const oceanMat = new THREE.ShaderMaterial({
    vertexShader: OCEAN_VERTEX_SHADER,
    fragmentShader: OCEAN_FRAGMENT_SHADER,
    uniforms,
  });

  const oceanMesh = new THREE.Mesh(geo, oceanMat);
  oceanMesh.frustumCulled = false;
  group.add(oceanMesh);

  // ── 3D Animated Pier Crashing Sea-Spray Plumes (erupting around both concrete caissons in heavy seas!) ──
  const sprayCount = 280;
  const sprayPos = new Float32Array(sprayCount * 3);
  const sprayMeta = [];
  for (let i = 0; i < sprayCount; i++) {
    const pierSign = i % 2 === 0 ? -1 : 1;
    const angle = (i / sprayCount) * Math.PI * 16 + (i % 7) * 0.4;
    const radX = 16 + (i % 13) * 1.45;
    const radZ = 9 + (i % 9) * 0.95;
    sprayMeta.push({
      pierSign,
      angle,
      radX,
      radZ,
      phase: (i * 0.37) % 1,
      speed: 0.38 + (i % 11) * 0.045,
      rise: 5.5 + (i % 7) * 2.1,
    });
  }
  const sprayGeo = new THREE.BufferGeometry();
  sprayGeo.setAttribute("position", new THREE.BufferAttribute(sprayPos, 3));
  const sprayTex = createSprayTexture();
  const sprayMat = new THREE.PointsMaterial({
    map: sprayTex,
    color: new THREE.Color("#dce8f0"),
    size: 13.5,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    blending: THREE.NormalBlending,
  });
  const sprayPoints = new THREE.Points(sprayGeo, sprayMat);
  sprayPoints.frustumCulled = false;
  group.add(sprayPoints);

  // Smooth interpolation targets so switching Calm -> Violent Storm swells dramatically instead of snapping!
  const target = {
    intensity: OCEAN_PRESETS.choppy.intensity,
    windSpeed: OCEAN_PRESETS.choppy.windSpeed,
    surgeNorm: 0.88, // Default elevated storm surge: waves reach dramatically right up under the bottom deck!
    deepColor: new THREE.Color(OCEAN_PRESETS.choppy.deepColor),
    shallowColor: new THREE.Color(OCEAN_PRESETS.choppy.shallowColor),
    foamTint: new THREE.Color(OCEAN_PRESETS.choppy.foamTint),
  };

  function getTargetWaterLevel() {
    // At surgeNorm = 0.0 -> normal sea level (y = 0m)
    // At surgeNorm = 1.0 -> extreme rising surge right beneath the bottom deck trusses (y = deckUndersideTower - 5.2m)
    // so roaring Gerstner wave crests surge right up to kiss the very underside of the bottom deck without passing it!
    const maxBaseLevel = Math.max(8, uniforms.uDeckUndersideTower.value - 5.0);
    return maxBaseLevel * target.surgeNorm;
  }

  function setSurgeLevel(norm01) {
    target.surgeNorm = Math.max(0, Math.min(1, Number(norm01)));
  }

  function setPreset(key) {
    const p = OCEAN_PRESETS[key] || OCEAN_PRESETS.choppy;
    target.intensity = p.intensity;
    target.windSpeed = p.windSpeed;
    target.deepColor.set(p.deepColor);
    target.shallowColor.set(p.shallowColor);
    target.foamTint.set(p.foamTint);
  }

  function setIntensity(val) {
    const v = Math.max(0, Math.min(1, Number(val)));
    target.intensity = v;
    target.windSpeed = 0.5 + v * 1.25;
    // Automatically darken water color as waves grow heavier & stormier
    target.deepColor.set("#062536").lerp(new THREE.Color("#041017"), v);
    target.shallowColor.set("#0e4d64").lerp(new THREE.Color("#123238"), v);
  }

  function setBridgeBounds(halfMain, totalHalfLen, deckUndersideTower = 42.0, deckUndersideMid = 48.2, deckWidth = 38) {
    uniforms.uTowerHalfSpan.value = halfMain;
    uniforms.uShoreHalfLen.value = totalHalfLen;
    uniforms.uDeckUndersideTower.value = deckUndersideTower;
    uniforms.uDeckUndersideMid.value = deckUndersideMid;
    uniforms.uDeckHalfWidth.value = deckWidth * 0.5 + 3.0;
  }

  function syncEnvironment({ sunDir, sunColor, skyTop, skyHorizon, fogColor, fogDensity }) {
    if (sunDir) uniforms.uSunDir.value.copy(sunDir).normalize();
    if (sunColor !== undefined) uniforms.uSunColor.value.set(sunColor);
    if (skyTop !== undefined) uniforms.uSkyTopColor.value.set(skyTop);
    if (skyHorizon !== undefined) uniforms.uSkyHorizonColor.value.set(skyHorizon);
    if (fogColor !== undefined) uniforms.uFogColor.value.set(fogColor);
    if (fogDensity !== undefined) uniforms.uFogDensity.value = fogDensity;
  }

  function update(dt, elapsed, lightningFlash = 0) {
    const k = 1 - Math.exp(-dt * 2.4);
    uniforms.uIntensity.value += (target.intensity - uniforms.uIntensity.value) * k;
    uniforms.uWindSpeed.value += (target.windSpeed - uniforms.uWindSpeed.value) * k;
    uniforms.uWaterLevel.value += (getTargetWaterLevel() - uniforms.uWaterLevel.value) * (1 - Math.exp(-dt * 1.8));
    uniforms.uDeepColor.value.lerp(target.deepColor, k);
    uniforms.uShallowColor.value.lerp(target.shallowColor, k);
    uniforms.uFoamTint.value.lerp(target.foamTint, k);
    uniforms.uLightningFlash.value = lightningFlash;
    uniforms.uTime.value += dt;

    // Update 3D crashing sea-spray plumes around both concrete bridge piers & under-deck surge trusses!
    const violence = uniforms.uIntensity.value;
    const baseY = uniforms.uWaterLevel.value;
    const maxSprayY = uniforms.uDeckUndersideTower.value - 0.6;
    const sprayVis = Math.max(0, (violence - 0.16) / 0.84);
    sprayMat.opacity = sprayVis * 0.58;
    sprayMat.size = 10 + sprayVis * 15;

    if (sprayVis > 0.01) {
      const halfSpan = uniforms.uTowerHalfSpan.value;
      const arr = sprayGeo.attributes.position.array;
      for (let i = 0; i < sprayCount; i++) {
        const m = sprayMeta[i];
        const age = (m.phase + elapsed * m.speed * (0.85 + violence * 0.95)) % 1.0;
        const arc = Math.sin(age * Math.PI); // launches up from rising waterline & falls back!
        // Last 30% of plumes burst dynamically beneath the main-span girders when water level is high!
        if (i >= sprayCount * 0.7 && target.surgeNorm > 0.45) {
          const zSpan = (((i * 37) % 100) / 100 - 0.5) * halfSpan * 1.85;
          const xSpan = (i % 2 === 0 ? -1 : 1) * (12 + (i % 9) * 1.5) + age * (10 + violence * 16);
          const py = Math.min(maxSprayY + 2.5, baseY + arc * (4.0 + violence * 8.5));
          arr[i * 3] = xSpan;
          arr[i * 3 + 1] = py;
          arr[i * 3 + 2] = zSpan;
        } else {
          const driftX = Math.cos(m.angle) * m.radX + age * (8 + violence * 16);
          const driftZ = m.pierSign * halfSpan + Math.sin(m.angle) * m.radZ + age * (3 + violence * 6);
          const py = Math.min(maxSprayY + 4.0, baseY - 0.5 + arc * m.rise * (0.45 + violence * 1.15));
          arr[i * 3] = driftX;
          arr[i * 3 + 1] = py;
          arr[i * 3 + 2] = driftZ;
        }
      }
      sprayGeo.attributes.position.needsUpdate = true;
    }
  }

  function dispose() {
    geo.dispose();
    oceanMat.dispose();
    sprayGeo.dispose();
    sprayMat.dispose();
    sprayTex.dispose();
  }

  // Exact CPU mirror of the 8-wave Gerstner shader so Cargo Ships & floating debris pitch/roll/heave on the real 3D waves!
  const CPU_WAVES = [
    [0.92, 0.38, 0.27, 165.0, 0.95],
    [0.55, 0.84, 0.22, 102.0, 1.05],
    [0.98, -0.22, 0.19, 70.0, 1.12],
    [-0.32, 0.94, 0.16, 48.0, 1.18],
    [0.78, -0.62, 0.14, 31.0, 1.25],
    [0.26, 0.96, 0.11, 19.0, 1.35],
    [-0.74, -0.67, 0.09, 13.5, 1.48],
    [0.64, 0.76, 0.08, 9.2, 1.62],
  ].map(([dx, dz, steep, wl, tMul]) => {
    const l = Math.hypot(dx, dz);
    const k = (Math.PI * 2) / wl;
    const c = Math.sqrt(9.81 / k);
    return { dx: dx / l, dz: dz / l, steep, k, c, tMul };
  });

  function sampleWaveHeight(x, z) {
    const dist = Math.hypot(x, z);
    const horizonAtten = 1 - Math.max(0, Math.min(1, (dist - 1350) / (2900 - 1350)));
    const inten = Math.max(0, Math.min(1, uniforms.uIntensity.value));
    const amp = (0.08 + (1.32 - 0.08) * Math.pow(inten, 1.2)) * horizonAtten;
    const t = uniforms.uTime.value * uniforms.uWindSpeed.value;

    let y = uniforms.uWaterLevel.value;
    for (let i = 0; i < CPU_WAVES.length; i++) {
      const w = CPU_WAVES[i];
      const steepness = w.steep * amp;
      const a = steepness / w.k;
      const f = w.k * (w.dx * x + w.dz * z - w.c * (t * w.tMul));
      y += a * Math.sin(f);
    }
    return y;
  }

  return {
    group,
    uniforms,
    setPreset,
    setIntensity,
    setSurgeLevel,
    setBridgeBounds,
    syncEnvironment,
    sampleWaveHeight,
    update,
    dispose,
  };
}
