import * as THREE from "three";
import { createCloudPuffTexture, createEarthTexture } from "./ProceduralSciFiTextures.js";

/*==========================================================================================================================================
  LEVEL 2 — REALISTIC FALLING EARTH ATMOSPHERE & ORBITAL SPACE ENVIRONMENT
  - Altitude-reactive Rayleigh/Mie Sky Dome (58 km Mesosphere -> 22 km Stratosphere -> 5 km Daytime Cloud Deck!)
  - 420 Volumetric 3D Cumulus & Cirrus Cloud Puffs rushing UPWARD past the windows as the 1.44 km megaship falls!
  - Giant curved sunlit Earth landmass/ocean + Fresnel atmospheric rim halo rising closer as altitude drops!
  - Sculpted ionized re-entry plasma bow-shockwave + upward-streaming ablative smoke & incandescent ember wake!
==========================================================================================================================================*/

function createRayleighSkyDome() {
  const geo = new THREE.SphereGeometry(4800, 40, 28);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uZenithColor: { value: new THREE.Color("#050c20") },
      uMidSkyColor: { value: new THREE.Color("#154b8a") },
      uHorizonColor: { value: new THREE.Color("#9bc8eb") },
      uGroundHaze: { value: new THREE.Color("#294a6e") },
      uSunDir: { value: new THREE.Vector3(0.55, 0.32, -0.77).normalize() },
      uReentryGlow: { value: 0.75 },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uZenithColor;
      uniform vec3 uMidSkyColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uGroundHaze;
      uniform vec3 uSunDir;
      uniform float uReentryGlow;
      varying vec3 vDir;

      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;

        // Upper hemisphere Rayleigh gradient: Horizon -> Mid Sky -> Deep Space/Stratosphere Zenith
        vec3 sky = mix(uHorizonColor, uMidSkyColor, smoothstep(0.0, 0.34, max(0.0, h)));
        sky = mix(sky, uZenithColor, smoothstep(0.28, 0.85, max(0.0, h)));

        // Lower hemisphere hazy sunlit Earth atmosphere below
        sky = mix(sky, uGroundHaze, smoothstep(0.02, -0.45, h));

        // Realistic Mie forward sun halo & blinding solar core
        float sunAmt = max(0.0, dot(d, uSunDir));
        sky += vec3(1.0, 0.92, 0.76) * pow(sunAmt, 14.0) * 0.42;
        sky += vec3(1.0, 0.98, 0.92) * pow(sunAmt, 220.0) * 1.45;

        // Subtle warm atmospheric scatter along the horizon during high-Mach re-entry
        float horizonBand = exp(-abs(h + 0.08) * 6.5);
        sky += vec3(0.95, 0.42, 0.14) * horizonBand * uReentryGlow * 0.32;

        gl_FragColor = vec4(sky, 1.0);
      }
    `,
  });
  return new THREE.Mesh(geo, mat);
}

function createStarfield() {
  const count = 3500;
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 3200 + Math.random() * 1400;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pos[i * 3 + 1] = r * Math.cos(phi);
    pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const k = Math.random();
    col[i * 3] = k < 0.2 ? 0.75 : 1.0;
    col[i * 3 + 1] = k < 0.2 ? 0.88 : k < 0.45 ? 0.95 : 1.0;
    col[i * 3 + 2] = k < 0.45 ? 1.0 : 0.84;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const mat = new THREE.PointsMaterial({
    size: 7.5,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
  });
  return new THREE.Points(geo, mat);
}

export function createAtmosphereEnvironment(scene) {
  const root = new THREE.Group();
  root.name = "AtmosphereAndOrbitalEnvironment";
  scene.add(root);

  // ── 1. Altitude-Reactive Rayleigh Sky Dome & High-Altitude Starfield ──
  const skyDome = createRayleighSkyDome();
  root.add(skyDome);

  const stars = createStarfield();
  root.add(stars);

  // ── 2. Giant Detailed Sunlit Earth Sphere + Rayleigh Fresnel Atmospheric Halo ──
  const earthTex = createEarthTexture();
  const earthGroup = new THREE.Group();
  const earthRadius = 1850;
  const earthMesh = new THREE.Mesh(
    new THREE.SphereGeometry(earthRadius, 64, 48),
    new THREE.MeshStandardMaterial({
      map: earthTex,
      roughness: 0.78,
      metalness: 0.06,
    })
  );
  earthGroup.add(earthMesh);

  // Luminous Rayleigh Blue Atmospheric Limb Halo (Fresnel shader!)
  const haloMat = new THREE.ShaderMaterial({
    transparent: true,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    uniforms: {
      uColor: { value: new THREE.Color("#4eb2ff") },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        float rim = pow(clamp(0.72 - dot(vNormal, vViewDir), 0.0, 1.0), 3.0);
        gl_FragColor = vec4(uColor * 1.4, rim * 0.85);
      }
    `,
  });
  const haloMesh = new THREE.Mesh(new THREE.SphereGeometry(earthRadius * 1.032, 48, 36), haloMat);
  earthGroup.add(haloMesh);
  earthGroup.position.set(160, -2450, 90);
  root.add(earthGroup);

  // ── 3. 420 Volumetric 3D Cloud Puffs Streaming UPWARD as the Station Falls! ──
  const cloudTex = createCloudPuffTexture();
  const cloudCount = 420;
  const cloudPos = new Float32Array(cloudCount * 3);
  const cloudMeta = [];

  for (let i = 0; i < cloudCount; i++) {
    // Keep a clear cylindrical corridor around the station interior so clouds swirl closely OUTSIDE windows without blocking interior corridors!
    const angle = Math.random() * Math.PI * 2;
    const dist = 210 + Math.random() * 1450;
    const x = Math.cos(angle) * dist;
    const z = Math.sin(angle) * dist * 1.3;
    const y = (Math.random() - 0.5) * 1800;
    cloudPos[i * 3] = x;
    cloudPos[i * 3 + 1] = y;
    cloudPos[i * 3 + 2] = z;
    cloudMeta.push({ x, y, z, speedMul: 0.75 + Math.random() * 0.65 });
  }
  const cloudGeo = new THREE.BufferGeometry();
  cloudGeo.setAttribute("position", new THREE.BufferAttribute(cloudPos, 3));
  const cloudMat = new THREE.PointsMaterial({
    map: cloudTex,
    color: "#eef6ff",
    size: 320,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
  });
  const cloudPoints = new THREE.Points(cloudGeo, cloudMat);
  cloudPoints.frustumCulled = false;
  root.add(cloudPoints);

  // ── 4. Upward-Rushing Re-Entry Ionized Plasma Embers & Dark Trailing Hull Smoke! ──
  const wakeCount = 340;
  const wakePos = new Float32Array(wakeCount * 3);
  const wakeMeta = [];
  for (let i = 0; i < wakeCount; i++) {
    // Distributed along the station's outer wings & keel, streaming UPWARD (+Y) as the ship falls downward (-Y)!
    const side = i % 2 === 0 ? 1 : -1;
    const x = side * (95 + Math.random() * 115) + (Math.random() - 0.5) * 80;
    const z = -620 + Math.random() * 1420;
    const y = -160 + Math.random() * 680;
    wakePos[i * 3] = x;
    wakePos[i * 3 + 1] = y;
    wakePos[i * 3 + 2] = z;
    wakeMeta.push({ x, y, z, speed: 340 + Math.random() * 280 });
  }
  const wakeGeo = new THREE.BufferGeometry();
  wakeGeo.setAttribute("position", new THREE.BufferAttribute(wakePos, 3));
  const wakeMat = new THREE.PointsMaterial({
    map: cloudTex,
    color: "#ff9b42",
    size: 46,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const wakePoints = new THREE.Points(wakeGeo, wakeMat);
  wakePoints.frustumCulled = false;
  root.add(wakePoints);

  // Dark billowing reentry smoke trail pouring UPWARD behind the falling wings
  const smokeCount = 220;
  const smokePos = new Float32Array(smokeCount * 3);
  const smokeMeta = [];
  for (let i = 0; i < smokeCount; i++) {
    const x = (Math.random() - 0.5) * 320;
    const z = -580 + Math.random() * 1340;
    const y = 30 + Math.random() * 780;
    smokePos[i * 3] = x;
    smokePos[i * 3 + 1] = y;
    smokePos[i * 3 + 2] = z;
    smokeMeta.push({ x, y, z, speed: 220 + Math.random() * 170 });
  }
  const smokeGeo = new THREE.BufferGeometry();
  smokeGeo.setAttribute("position", new THREE.BufferAttribute(smokePos, 3));
  const smokeMat = new THREE.PointsMaterial({
    map: cloudTex,
    color: "#333942",
    size: 105,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
  });
  const smokePoints = new THREE.Points(smokeGeo, smokeMat);
  smokePoints.frustumCulled = false;
  root.add(smokePoints);

  // ── 5. Sculpted Translucent Re-Entry Bow Plasma Shockwave Envelope (Hugs Windward Underside!) ──
  const bowShockMat = new THREE.ShaderMaterial({
    transparent: true,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0.8 },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float wave = 0.72 + 0.28 * sin(vUv.x * 26.0 - uTime * 11.0) * cos(vUv.y * 18.0 + uTime * 8.0);
        float edge = pow(1.0 - abs(vUv.y - 0.5) * 2.0, 1.6);
        float fresnel = pow(1.0 - abs(dot(vNormal, vView)), 1.3);
        vec3 col = mix(vec3(1.0, 0.32, 0.06), vec3(1.0, 0.86, 0.52), edge * wave);
        float alpha = (0.14 + fresnel * 0.36) * edge * wave * uIntensity;
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
  // Huge curved aerodynamic compression shockwave bowl sitting below the plunging megaship
  const bowShock = new THREE.Mesh(
    new THREE.SphereGeometry(1, 36, 18, 0, Math.PI * 2, Math.PI * 0.56, Math.PI * 0.44),
    bowShockMat
  );
  bowShock.scale.set(240, 110, 820);
  bowShock.position.set(0, -18, 70);
  root.add(bowShock);

  // Reusable colors for smooth altitude transition
  const cZenithHigh = new THREE.Color("#030816");
  const cZenithLow = new THREE.Color("#1f64b0");
  const cMidHigh = new THREE.Color("#0c3468");
  const cMidLow = new THREE.Color("#4e95d8");
  const cHorizHigh = new THREE.Color("#5ca4dd");
  const cHorizLow = new THREE.Color("#cce2f5");

  function update(dt, elapsed, physState) {
    const step = Math.min(0.05, dt);
    const isSpace = physState.regime === "space";

    earthMesh.rotation.y += step * 0.008;
    skyDome.visible = !isSpace;
    cloudPoints.visible = !isSpace;
    wakePoints.visible = !isSpace && physState.reentryHeat > 0.12;
    smokePoints.visible = !isSpace;
    bowShock.visible = !isSpace && physState.reentryHeat > 0.15;

    if (isSpace) {
      stars.visible = true;
      stars.material.opacity = 0.96;
      // Giant sunlit Earth majestically filling the view outside the Panoramic Observation Decks!
      earthGroup.position.set(1650, -680, 180);
      return;
    }

    // ── REAL ALTITUDE-DRIVEN ATMOSPHERE TRANSITION (58 km -> 2 km)! ──
    // altNorm = 1 at high Mesosphere (58 km), 0 at low Troposphere Cloud Sea (2 km)
    const altNorm = THREE.MathUtils.clamp((physState.altitudeM - 2000) / 56000, 0, 1);

    // Stars gently fade out as you plunge into thick bright daytime sky!
    stars.visible = altNorm > 0.25;
    stars.material.opacity = THREE.MathUtils.clamp((altNorm - 0.25) * 1.35, 0, 0.9);

    skyDome.material.uniforms.uZenithColor.value.copy(cZenithLow).lerp(cZenithHigh, altNorm);
    skyDome.material.uniforms.uMidSkyColor.value.copy(cMidLow).lerp(cMidHigh, altNorm);
    skyDome.material.uniforms.uHorizonColor.value.copy(cHorizLow).lerp(cHorizHigh, altNorm);
    skyDome.material.uniforms.uReentryGlow.value = physState.reentryHeat;

    // Giant Earth rises smoothly closer beneath the falling station as altitude drops!
    earthGroup.position.set(180, -2120 - altNorm * 1050, 90);

    // Volumetric 3D Clouds rush UPWARD (+Y) past every window at real falling speed!
    // Clouds thicken dramatically below 24 km!
    const cloudVisibility = THREE.MathUtils.clamp(1.25 - altNorm * 1.15, 0.16, 0.72);
    cloudMat.opacity = cloudVisibility;
    const fallVisualSpeed = physState.fallSpeedMps * 1.65;
    const cArr = cloudGeo.attributes.position.array;
    for (let i = 0; i < cloudCount; i++) {
      const m = cloudMeta[i];
      m.y += fallVisualSpeed * m.speedMul * step;
      if (m.y > 900) m.y = -900;
      cArr[i * 3 + 1] = m.y;
    }
    cloudGeo.attributes.position.needsUpdate = true;

    // Ionized plasma embers & dark trailing smoke roar UPWARD behind the falling hull!
    bowShockMat.uniforms.uTime.value = elapsed;
    bowShockMat.uniforms.uIntensity.value = physState.reentryHeat * 0.92;

    if (wakePoints.visible) {
      wakeMat.opacity = physState.reentryHeat * 0.65;
      const wArr = wakeGeo.attributes.position.array;
      for (let i = 0; i < wakeCount; i++) {
        const m = wakeMeta[i];
        m.y += m.speed * step;
        if (m.y > 540) m.y = -150;
        wArr[i * 3 + 1] = m.y;
      }
      wakeGeo.attributes.position.needsUpdate = true;
    }

    const sArr = smokeGeo.attributes.position.array;
    for (let i = 0; i < smokeCount; i++) {
      const m = smokeMeta[i];
      m.y += m.speed * step;
      if (m.y > 820) m.y = 20;
      sArr[i * 3 + 1] = m.y;
    }
    smokeGeo.attributes.position.needsUpdate = true;
  }

  return {
    root,
    skyDome,
    earthGroup,
    update,
  };
}
