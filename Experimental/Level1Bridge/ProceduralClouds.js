import * as THREE from "three";

/*==========================================================================================================================================
  100% PROCEDURAL VOLUMETRIC SKY CLOUD DOME + 3D DRIFTING LOW-ALTITUDE TOWER CLOUD BANKS
  - Perspective-projected multi-octave warped FBM cloud canopy with directional sun self-shadowing & Henyey-Greenstein silver lining
  - 4 Presets: Clear Cirrus · Fair-Weather Cumulus · Brooding Storm Front · Dramatic Sunset Deck
  - Low-altitude 3D drifting cloud banks gliding past the 174m bridge tower crowns + internal storm sheet-lightning flashes
==========================================================================================================================================*/

export const CLOUD_PRESETS = {
  clear: { label: "High Cirrus", coverage: 0.24, density: 0.52, storminess: 0.0, speed: 0.5 },
  cumulus: { label: "Fair Cumulus", coverage: 0.5, density: 0.82, storminess: 0.12, speed: 0.85 },
  overcast: { label: "Storm Front", coverage: 0.84, density: 1.0, storminess: 0.85, speed: 1.45 },
  tempest: { label: "Dark Tempest", coverage: 0.94, density: 1.15, storminess: 1.0, speed: 1.85 },
};

const CLOUD_VERTEX_SHADER = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const CLOUD_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uCoverage;
  uniform float uDensity;
  uniform float uStorminess;
  uniform float uSpeed;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uCloudLitColor;
  uniform vec3 uCloudShadowColor;
  uniform vec3 uFogColor;
  uniform float uLightningFlash;
  uniform vec2 uLightningCenter;

  varying vec3 vDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.5);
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

  float fbm5(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * vnoise(p);
      p = rot * p * 2.03 + vec2(9.2, 5.7);
      a *= 0.5;
    }
    return v;
  }

  float sampleCloud(vec2 uv, float t, float coverage) {
    // Domain-warped organic cumulus billow shapes
    vec2 drift = vec2(t * 0.022, t * 0.011);
    vec2 warp = vec2(
      fbm5(uv * 0.55 + drift * 0.7),
      fbm5(uv * 0.55 - drift * 0.5 + vec2(4.3, 8.1))
    );
    float base = fbm5(uv + drift + warp * 0.65);
    float detail = fbm5(uv * 2.35 + drift * 1.45 - warp * 0.3);
    float n = base * 0.76 + detail * 0.24;

    float threshold = mix(0.76, 0.22, clamp(coverage, 0.0, 1.0));
    float softness = mix(0.24, 0.34, coverage);
    return smoothstep(threshold, threshold + softness, n);
  }

  void main() {
    vec3 dir = normalize(vDir);
    if (dir.y <= 0.005) discard;

    // Perspective projection onto a curved atmospheric cloud ceiling!
    float curv = dir.y + 0.16;
    vec2 cloudUV = (dir.xz / curv) * 0.72;
    float t = uTime * uSpeed;

    float c = sampleCloud(cloudUV, t, uCoverage);
    if (c < 0.004) discard;

    // Secondary high wispy layer for extra realism & depth
    float cirrus = sampleCloud(cloudUV * 1.65 + vec2(12.4, -7.1), t * 0.65, uCoverage * 0.78) * 0.42;
    float density = clamp((c + cirrus * (1.0 - c * 0.5)) * uDensity, 0.0, 1.0);

    // Directional sun self-shadowing (sample slightly toward sun on cloud plane!)
    vec3 L = normalize(uSunDir);
    vec2 sunStep = L.xz * 0.14;
    float cTowardSun = sampleCloud(cloudUV + sunStep, t, uCoverage);
    float cFarSun = sampleCloud(cloudUV + sunStep * 2.2, t, uCoverage);
    float shadow = clamp((cTowardSun * 0.65 + cFarSun * 0.35), 0.0, 1.0);

    // Beer-Lambert optical transmittance + Henyey-Greenstein silver lining near the sun!
    float sunAlign = max(dot(dir, L), 0.0);
    float silverLining = pow(sunAlign, 8.0) * (1.0 - shadow * 0.72) * (1.0 - uStorminess * 0.48);
    float warmRim = pow(sunAlign, 3.0) * 0.35 * (1.0 - uStorminess * 0.55);

    // Sculpted cloud lighting (bright golden/white sunlit tops vs cool dark storm bases)
    float litFactor = clamp(1.0 - shadow * mix(0.68, 0.92, uStorminess), 0.12, 1.0);
    vec3 baseShadow = mix(uCloudShadowColor, vec3(0.11, 0.13, 0.17), uStorminess * 0.82);
    vec3 baseLit = mix(uCloudLitColor, vec3(0.46, 0.51, 0.57), uStorminess * 0.72);
    vec3 col = mix(baseShadow, baseLit, litFactor);
    col += uSunColor * (silverLining * 1.25 + warmRim);

    // Internal Storm Sheet-Lightning Flash glowing inside brooding thunderheads!
    if (uLightningFlash > 0.01) {
      float dBolt = length(cloudUV - uLightningCenter);
      float boltGlow = exp(-dBolt * 0.85) * uLightningFlash * (0.45 + c * 0.9);
      col += vec3(0.78, 0.88, 1.0) * boltGlow * 2.6;
    }

    // Smooth atmospheric fade right down into the horizon fog so there is NEVER a hard horizon seam!
    float horizonFade = smoothstep(0.015, 0.24, dir.y);
    col = mix(uFogColor, col, smoothstep(0.02, 0.32, dir.y));
    float alpha = clamp(density * horizonFade * mix(0.86, 0.98, uStorminess), 0.0, 0.96);

    gl_FragColor = vec4(col, alpha);
  }
`;

// Multi-lobe painted cumulus cloud puff texture for low-altitude 3D tower mist/clouds
function createLowCloudPuffTexture() {
  const W = 256;
  const H = 128;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");

  const puffs = [
    [128, 72, 62, 0.42],
    [82, 74, 48, 0.38],
    [176, 76, 46, 0.38],
    [110, 56, 42, 0.36],
    [150, 58, 38, 0.34],
    [52, 82, 30, 0.26],
    [206, 84, 28, 0.26],
  ];
  for (const [x, y, r, a] of puffs) {
    const g = ctx.createRadialGradient(x, y - r * 0.2, r * 0.1, x, y, r);
    g.addColorStop(0, `rgba(255,255,255,${a})`);
    g.addColorStop(0.55, `rgba(232,238,245,${a * 0.55})`);
    g.addColorStop(1, "rgba(215,224,235,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createProceduralClouds() {
  const group = new THREE.Group();
  group.name = "ProceduralVolumetricClouds";

  // 1. High-Altitude Volumetric Sky Cloud Dome
  const domeGeo = new THREE.SphereGeometry(4800, 48, 28, 0, Math.PI * 2, 0, Math.PI * 0.52);
  const uniforms = {
    uTime: { value: 0 },
    uCoverage: { value: CLOUD_PRESETS.cumulus.coverage },
    uDensity: { value: CLOUD_PRESETS.cumulus.density },
    uStorminess: { value: CLOUD_PRESETS.cumulus.storminess },
    uSpeed: { value: CLOUD_PRESETS.cumulus.speed },
    uSunDir: { value: new THREE.Vector3(0.5, 0.3, 0.8).normalize() },
    uSunColor: { value: new THREE.Color(0xffd2a1) },
    uCloudLitColor: { value: new THREE.Color(0xfff1dc) },
    uCloudShadowColor: { value: new THREE.Color(0x4c5a6e) },
    uFogColor: { value: new THREE.Color(0xb99d84) },
    uLightningFlash: { value: 0 },
    uLightningCenter: { value: new THREE.Vector2(0.8, -0.6) },
  };

  const domeMat = new THREE.ShaderMaterial({
    vertexShader: CLOUD_VERTEX_SHADER,
    fragmentShader: CLOUD_FRAGMENT_SHADER,
    uniforms,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
  });

  const domeMesh = new THREE.Mesh(domeGeo, domeMat);
  domeMesh.renderOrder = 1;
  domeMesh.frustumCulled = false;
  group.add(domeMesh);

  // 2. Low-Altitude 3D Drifting Cloud Banks Gliding Around the 174m Towers & Headlands!
  const puffTex = createLowCloudPuffTexture();
  const puffMat = new THREE.SpriteMaterial({
    map: puffTex,
    color: new THREE.Color("#e6ded6"),
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    fog: true,
  });

  const lowClouds = [];
  const bankCount = 34;
  for (let i = 0; i < bankCount; i++) {
    const sp = new THREE.Sprite(puffMat);
    const angle = (i / bankCount) * Math.PI * 2 + (i % 5) * 0.35;
    const radius = 260 + (i % 7) * 185;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius * 1.15;
    const y = 135 + (i % 9) * 28;
    const sx = 240 + (i % 6) * 85;
    const sy = 95 + (i % 5) * 32;
    sp.position.set(x, y, z);
    sp.scale.set(sx, sy, 1);
    group.add(sp);
    lowClouds.push({ sprite: sp, baseX: x, y, z, driftSpeed: 3.5 + (i % 6) * 1.4 });
  }

  const target = {
    coverage: CLOUD_PRESETS.cumulus.coverage,
    density: CLOUD_PRESETS.cumulus.density,
    storminess: CLOUD_PRESETS.cumulus.storminess,
    speed: CLOUD_PRESETS.cumulus.speed,
  };

  let lightningFlash = 0;
  let nextLightningIn = 3.5;

  function setPreset(key) {
    const p = CLOUD_PRESETS[key] || CLOUD_PRESETS.cumulus;
    target.coverage = p.coverage;
    target.density = p.density;
    target.storminess = p.storminess;
    target.speed = p.speed;
  }

  function setCoverage(val) {
    const v = Math.max(0, Math.min(1, Number(val)));
    target.coverage = v;
    target.density = 0.45 + v * 0.72;
    target.storminess = Math.max(0, (v - 0.55) / 0.45);
    target.speed = 0.45 + v * 1.3;
  }

  function syncEnvironment({ sunDir, sunColor, cloudLit, cloudShadow, fogColor }) {
    if (sunDir) uniforms.uSunDir.value.copy(sunDir).normalize();
    if (sunColor !== undefined) uniforms.uSunColor.value.set(sunColor);
    if (cloudLit !== undefined) {
      uniforms.uCloudLitColor.value.set(cloudLit);
      puffMat.color.set(cloudLit);
    }
    if (cloudShadow !== undefined) uniforms.uCloudShadowColor.value.set(cloudShadow);
    if (fogColor !== undefined) uniforms.uFogColor.value.set(fogColor);
  }

  function update(dt, cameraPos) {
    const k = 1 - Math.exp(-dt * 2.2);
    uniforms.uCoverage.value += (target.coverage - uniforms.uCoverage.value) * k;
    uniforms.uDensity.value += (target.density - uniforms.uDensity.value) * k;
    uniforms.uStorminess.value += (target.storminess - uniforms.uStorminess.value) * k;
    uniforms.uSpeed.value += (target.speed - uniforms.uSpeed.value) * k;
    uniforms.uTime.value += dt;

    // Keep cloud dome centered on camera XZ so the canopy stays infinite
    if (cameraPos) {
      domeMesh.position.set(cameraPos.x, 0, cameraPos.z);
    }

    // Subtle internal sheet-lightning pulses during heavy storm fronts!
    if (uniforms.uStorminess.value > 0.62) {
      nextLightningIn -= dt;
      if (nextLightningIn <= 0) {
        lightningFlash = 0.7 + Math.random() * 0.45;
        uniforms.uLightningCenter.value.set((Math.random() - 0.5) * 3.2, (Math.random() - 0.5) * 3.2);
        nextLightningIn = 3.2 + Math.random() * 5.8;
      }
    }
    lightningFlash = Math.max(0, lightningFlash - dt * 4.5);
    uniforms.uLightningFlash.value = lightningFlash;

    // Drift low-altitude 3D cloud banks gracefully across the strait & upper towers!
    const cov = uniforms.uCoverage.value;
    const storm = uniforms.uStorminess.value;
    puffMat.opacity = Math.max(0.0, (cov - 0.22) * 0.44);
    const windMul = uniforms.uSpeed.value;
    for (const c of lowClouds) {
      c.sprite.position.x += c.driftSpeed * windMul * dt;
      if (c.sprite.position.x > 1650) c.sprite.position.x = -1650;
      // Lower clouds slightly during heavy storms so mist wraps right around the 174m Art-Deco tower crowns!
      c.sprite.position.y = c.y - storm * 34;
    }

    return lightningFlash;
  }

  function dispose() {
    domeGeo.dispose();
    domeMat.dispose();
    puffTex.dispose();
    puffMat.dispose();
  }

  return {
    group,
    uniforms,
    setPreset,
    setCoverage,
    syncEnvironment,
    update,
    dispose,
  };
}
