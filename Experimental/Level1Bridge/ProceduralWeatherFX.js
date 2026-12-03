import * as THREE from "three";

/*==========================================================================================================================================
  100% PROCEDURAL WEATHER ELEMENTS: WIND-SLANTED 3D RAIN, SWIRLING SNOW & DENSE BRIDGE-BLOCKING FOGGY MIST
  - Camera-tracking 3,200 3D rain streaks whose fall angle & speed couple live to BridgeWindSway wind speed!
  - Camera-tracking 3,000 fluttering 3D snowflakes (Gentle Snowfall -> Sideways Whiteout Blizzard)
  - 56 layered volumetric 3D foggy mist banks drifting directly across the Top & Bottom Bridge Decks + live fog visibility attenuation
  - Wet asphalt / frost deck material response synced to active precipitation
==========================================================================================================================================*/

export const WEATHER_FX_PRESETS = {
  clear: { label: "Clear", rain: 0.0, snow: 0.0, mist: 0.06, fogColor: null },
  rain: { label: "Rain", rain: 0.58, snow: 0.0, mist: 0.36, fogColor: 0x6f7c88 },
  storm: { label: "Downpour", rain: 1.0, snow: 0.0, mist: 0.68, fogColor: 0x4e5964 },
  snow: { label: "Snow", rain: 0.0, snow: 0.62, mist: 0.44, fogColor: 0xc2ccd6 },
  blizzard: { label: "Blizzard", rain: 0.0, snow: 1.0, mist: 0.84, fogColor: 0xd0dae2 },
};

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createSnowflakeTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 28);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.45, "rgba(236,244,252,0.75)");
  g.addColorStop(1, "rgba(220,235,248,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBridgeMistTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext("2d");
  const puffs = [
    [128, 68, 66, 0.34],
    [76, 72, 52, 0.3],
    [180, 70, 50, 0.3],
    [108, 56, 44, 0.25],
    [152, 58, 42, 0.25],
  ];
  for (const [x, y, r, a] of puffs) {
    const g = ctx.createRadialGradient(x, y, r * 0.1, x, y, r);
    g.addColorStop(0, `rgba(232,238,244,${a})`);
    g.addColorStop(0.55, `rgba(216,225,234,${a * 0.52})`);
    g.addColorStop(1, "rgba(205,216,226,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createProceduralWeatherFX() {
  const root = new THREE.Group();
  root.name = "ProceduralWeatherFX";
  const rng = mulberry32(7731);

  // ── 1. Wind-Slanted 3D Rain Streaks (3,200 camera-tracking streak segments) ──
  const rainCount = 3200;
  const rainBoxW = 190;
  const rainBoxH = 115;
  const rainData = Array.from({ length: rainCount }, () => ({
    x: (rng() - 0.5) * rainBoxW,
    y: (rng() - 0.5) * rainBoxH,
    z: (rng() - 0.5) * rainBoxW,
    speed: 48 + rng() * 26,
    len: 1.8 + rng() * 1.6,
  }));
  const rainPos = new Float32Array(rainCount * 6); // 2 vertices per streak
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute("position", new THREE.BufferAttribute(rainPos, 3));
  const rainMat = new THREE.LineBasicMaterial({
    color: new THREE.Color("#c8dce8"),
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const rainLines = new THREE.LineSegments(rainGeo, rainMat);
  rainLines.frustumCulled = false;
  rainLines.visible = false;
  root.add(rainLines);

  // ── 2. Swirling 3D Snowflakes (3,000 camera-tracking fluttering snow sprites) ──
  const snowCount = 3000;
  const snowBoxW = 200;
  const snowBoxH = 115;
  const snowData = Array.from({ length: snowCount }, () => ({
    x: (rng() - 0.5) * snowBoxW,
    y: (rng() - 0.5) * snowBoxH,
    z: (rng() - 0.5) * snowBoxW,
    fallSpeed: 3.4 + rng() * 3.8,
    phase: rng() * Math.PI * 2,
    swirlFreq: 0.9 + rng() * 1.4,
  }));
  const snowPos = new Float32Array(snowCount * 3);
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPos, 3));
  const snowTex = createSnowflakeTexture();
  const snowMat = new THREE.PointsMaterial({
    map: snowTex,
    color: new THREE.Color("#f2f7fc"),
    size: 1.15,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const snowPoints = new THREE.Points(snowGeo, snowMat);
  snowPoints.frustumCulled = false;
  snowPoints.visible = false;
  root.add(snowPoints);

  // ── 3. Dense Volumetric Bridge-Blocking Foggy Mist Banks hovering directly across the roadway! ──
  const mistTex = createBridgeMistTexture();
  const mistMat = new THREE.SpriteMaterial({
    map: mistTex,
    color: new THREE.Color("#cbd5df"),
    transparent: true,
    opacity: 0,
    depthWrite: false,
    fog: false,
  });
  const mistCount = 56;
  const mistBanks = [];
  for (let i = 0; i < mistCount; i++) {
    const sp = new THREE.Sprite(mistMat);
    const zNorm = (i / (mistCount - 1)) * 2 - 1; // spans entire bridge length!
    const zPos = zNorm * 510 + (rng() - 0.5) * 28;
    const xPos = (rng() - 0.5) * 68;
    const hOff = -4 + rng() * 24; // hugs both Bottom Deck tunnel edges & Top Deck roadway!
    const sc = 46 + rng() * 58;
    sp.scale.set(sc * 1.85, sc * 0.72, 1);
    sp.visible = false;
    root.add(sp);
    mistBanks.push({
      sprite: sp,
      x: xPos,
      z: zPos,
      hOff,
      driftSpeed: 4.5 + rng() * 7.5,
      phase: rng() * Math.PI * 2,
    });
  }

  let activePreset = "clear";
  const cur = { rain: 0, snow: 0, mist: 0.06 };
  const target = { rain: 0, snow: 0, mist: 0.06 };
  const targetFogTint = new THREE.Color(0xb99d84);
  let useTintOverride = false;

  function setPreset(key) {
    activePreset = key;
    const p = WEATHER_FX_PRESETS[key] || WEATHER_FX_PRESETS.clear;
    target.rain = p.rain;
    target.snow = p.snow;
    target.mist = p.mist;
    if (p.fogColor !== null) {
      targetFogTint.setHex(p.fogColor);
      useTintOverride = true;
    } else {
      useTintOverride = false;
    }
  }

  function setMistLevel(val) {
    target.mist = Math.max(0, Math.min(1, Number(val) || 0));
  }

  function update(dt, elapsed, cameraPos, bridge, windIntensity = 0.4, baseFogColorHex = 0xb99d84, baseFogDensity = 0.00038) {
    const k = 1 - Math.exp(-dt * 2.2);
    cur.rain += (target.rain - cur.rain) * k;
    cur.snow += (target.snow - cur.snow) * k;
    cur.mist += (target.mist - cur.mist) * k;

    // 1. Update Wind-Slanted 3D Rain Streaks around Camera
    if (cur.rain > 0.015) {
      rainLines.visible = true;
      rainMat.opacity = Math.min(0.62, cur.rain * 0.58);
      const windVx = 6 + windIntensity * 34; // wind tilts rain fiercely in storms!
      const halfW = rainBoxW * 0.5;
      const halfH = rainBoxH * 0.5;
      const arr = rainGeo.attributes.position.array;

      for (let i = 0; i < rainCount; i++) {
        const d = rainData[i];
        d.y -= d.speed * (0.7 + cur.rain * 0.55) * dt;
        d.x += windVx * dt;

        // Wrap cleanly around moving camera position
        let rx = d.x - cameraPos.x;
        let ry = d.y - cameraPos.y;
        let rz = d.z - cameraPos.z;
        if (rx > halfW) d.x -= rainBoxW;
        else if (rx < -halfW) d.x += rainBoxW;
        if (ry < -halfH) d.y += rainBoxH;
        else if (ry > halfH) d.y -= rainBoxH;
        if (rz > halfW) d.z -= rainBoxW;
        else if (rz < -halfW) d.z += rainBoxW;

        const streakScale = d.len * (0.7 + cur.rain * 0.55);
        const dxTail = -(windVx / d.speed) * streakScale;
        const idx = i * 6;
        arr[idx] = d.x;
        arr[idx + 1] = d.y;
        arr[idx + 2] = d.z;
        arr[idx + 3] = d.x + dxTail;
        arr[idx + 4] = d.y + streakScale;
        arr[idx + 5] = d.z;
      }
      rainGeo.attributes.position.needsUpdate = true;
    } else {
      rainLines.visible = false;
    }

    // 2. Update Swirling 3D Snowflakes around Camera
    if (cur.snow > 0.015) {
      snowPoints.visible = true;
      snowMat.opacity = Math.min(0.88, cur.snow * 0.85);
      snowMat.size = 0.85 + cur.snow * 0.7;
      const windVx = 3 + windIntensity * 26;
      const halfW = snowBoxW * 0.5;
      const halfH = snowBoxH * 0.5;
      const arr = snowGeo.attributes.position.array;

      for (let i = 0; i < snowCount; i++) {
        const d = snowData[i];
        d.y -= d.fallSpeed * (0.7 + cur.snow * 0.65) * dt;
        d.x += (windVx + Math.sin(elapsed * d.swirlFreq + d.phase) * 3.8) * dt;
        d.z += Math.cos(elapsed * d.swirlFreq * 0.8 + d.phase) * 2.6 * dt;

        if (d.x - cameraPos.x > halfW) d.x -= snowBoxW;
        else if (d.x - cameraPos.x < -halfW) d.x += snowBoxW;
        if (d.y - cameraPos.y < -halfH) d.y += snowBoxH;
        else if (d.y - cameraPos.y > halfH) d.y -= snowBoxH;
        if (d.z - cameraPos.z > halfW) d.z -= snowBoxW;
        else if (d.z - cameraPos.z < -halfW) d.z += snowBoxW;

        arr[i * 3] = d.x;
        arr[i * 3 + 1] = d.y;
        arr[i * 3 + 2] = d.z;
      }
      snowGeo.attributes.position.needsUpdate = true;
    } else {
      snowPoints.visible = false;
    }

    // 3. Update Volumetric Bridge-Blocking Foggy Mist Banks drifting across Top & Bottom Decks!
    const mistVis = Math.max(0, (cur.mist - 0.14) / 0.86);
    if (mistVis > 0.01) {
      mistMat.opacity = mistVis * 0.42;
      const baseC = new THREE.Color(baseFogColorHex);
      if (useTintOverride) baseC.lerp(targetFogTint, Math.min(0.75, mistVis * 0.85));
      mistMat.color.copy(baseC);

      const windMul = 0.35 + windIntensity * 2.2;
      for (let i = 0; i < mistBanks.length; i++) {
        const b = mistBanks[i];
        b.sprite.visible = true;
        b.x += b.driftSpeed * windMul * dt;
        if (b.x > 65) b.x = -65;
        const deckY = bridge ? bridge.getDeckY(b.z, "top") : 54;
        b.sprite.position.set(b.x, deckY + b.hOff + Math.sin(elapsed * 0.45 + b.phase) * 2.2, b.z);
      }
    } else {
      for (let i = 0; i < mistBanks.length; i++) mistBanks[i].sprite.visible = false;
    }

    // 4. Wet / Frost Bridge Asphalt Response
    if (bridge?.mats?.asphalt) {
      // Rain makes road asphalt slick & reflective (lower roughness); snow dusts it slightly
      bridge.mats.asphalt.roughness = Math.max(0.32, 0.92 - cur.rain * 0.56 + cur.snow * 0.06);
      bridge.mats.asphalt.metalness = 0.05 + cur.rain * 0.22;
    }

    // Return effective fog density & blended fog color so bridge visibility genuinely drops in thick mist/blizzard!
    const extraFog = Math.pow(cur.mist, 1.75) * 0.0044;
    const effectiveFogDensity = baseFogDensity + extraFog;
    const outFogColor = new THREE.Color(baseFogColorHex);
    if (useTintOverride) {
      outFogColor.lerp(targetFogTint, Math.min(0.82, Math.max(cur.rain, cur.snow, mistVis) * 0.85));
    }

    return {
      effectiveFogDensity,
      effectiveFogColor: outFogColor,
      rain: cur.rain,
      snow: cur.snow,
      mist: cur.mist,
      preset: activePreset,
    };
  }

  function dispose() {
    rainGeo.dispose();
    rainMat.dispose();
    snowGeo.dispose();
    snowMat.dispose();
    snowTex.dispose();
    mistMat.dispose();
    mistTex.dispose();
  }

  return {
    root,
    setPreset,
    setMistLevel,
    getPreset: () => activePreset,
    update,
    dispose,
  };
}
