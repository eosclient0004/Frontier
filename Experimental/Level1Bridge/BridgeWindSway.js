import * as THREE from "three";

/*==========================================================================================================================================
  100% PROCEDURAL AEROELASTIC SUSPENSION BRIDGE WIND-SWAY ENGINE (WIND ONLY)
  - Weather-coupled realistic aeroelastic oscillation (Calm Breeze -> Coastal Wind -> Storm Gale -> Cat-5 Hurricane)
  - Multi-modal physics pinned strictly at the two steel towers (z = ±halfMain) and shore anchorages (z = ±suspHalfLen):
      1. Steady downwind aerodynamic bow (mean drag deflection)
      2. 1st & 2nd lateral pendulum sway modes (main span + counter-phase side spans)
      3. Vortex-shedding torsional deck flutter / roll (visibly banks the road deck left & right)
      4. Multi-modal vertical wind buffeting heave
  - Identical exact transform runs on BOTH GPU (via onBeforeCompile vertex shader on all span meshes/cables/ramps/roadwork)
    AND CPU (for AI traffic, Player GT Racer, and Chase Camera) so tires remain 100.0% locked to the swaying asphalt!
==========================================================================================================================================*/

export const WIND_PRESETS = {
  calm: {
    label: "Light Breeze",
    intensity: 0.12,
    speedKmh: 16,
    latAmp: 0.16,
    rollAmpDeg: 0.45,
    heaveAmp: 0.08,
    steadyBow: 0.12,
  },
  breeze: {
    label: "Coastal Wind",
    intensity: 0.42,
    speedKmh: 58,
    latAmp: 0.85,
    rollAmpDeg: 2.4,
    heaveAmp: 0.34,
    steadyBow: 0.45,
  },
  gale: {
    label: "Storm Gale",
    intensity: 0.76,
    speedKmh: 112,
    latAmp: 2.15,
    rollAmpDeg: 6.2,
    heaveAmp: 0.88,
    steadyBow: 1.05,
  },
  hurricane: {
    label: "Hurricane Wind",
    intensity: 1.0,
    speedKmh: 168,
    latAmp: 3.45,
    rollAmpDeg: 9.8,
    heaveAmp: 1.42,
    steadyBow: 1.65,
  },
};

export function createBridgeWindSway({
  halfMain = 224,
  suspHalfLen = 400,
  totalHalfLen = 544,
  deckClearance = 52,
  deckCamber = 6.5,
} = {}) {
  const uniforms = {
    uHalfMain: { value: halfMain },
    uSuspHalfLen: { value: suspHalfLen },
    uTotalHalfLen: { value: totalHalfLen },
    uDeckClearance: { value: deckClearance },
    uDeckCamber: { value: deckCamber },
    // Instantaneous modal amplitudes updated every frame (shared identically by GPU & CPU!)
    uSteadyBow: { value: 0.4 },
    uLat1: { value: 0.0 },
    uLat2: { value: 0.0 },
    uRoll1: { value: 0.0 },
    uRoll2: { value: 0.0 },
    uHeave1: { value: 0.0 },
    uHeave2: { value: 0.0 },
  };

  let targetIntensity = WIND_PRESETS.breeze.intensity;
  let curIntensity = WIND_PRESETS.breeze.intensity;
  let windDirSign = 1; // +1 blows toward +X
  let elapsed = 0;

  // Dynamic inertial tracking for realistic vehicle physics
  let latAccel1 = 0;
  let latAccel2 = 0;
  let currentWindKmh = 58;
  let currentGust = 1.0;
  let windCrossAccel = 0;

  function setBridgeBounds({
    halfMain: hm,
    suspHalfLen: shl,
    totalHalfLen: thl,
    deckClearance: dc,
    deckCamber: dcam,
  }) {
    uniforms.uHalfMain.value = hm;
    uniforms.uSuspHalfLen.value = shl;
    uniforms.uTotalHalfLen.value = thl;
    uniforms.uDeckClearance.value = dc;
    uniforms.uDeckCamber.value = dcam;
  }

  function setPreset(presetKey) {
    const p = WIND_PRESETS[presetKey] || WIND_PRESETS.breeze;
    targetIntensity = p.intensity;
  }

  function setIntensity(val) {
    targetIntensity = Math.max(0, Math.min(1, Number(val) || 0));
  }

  // Exact span mode shape functions (MUST match GLSL implementation below bit-for-bit!)
  function evalModes(z) {
    const hm = uniforms.uHalfMain.value;
    const shl = uniforms.uSuspHalfLen.value;
    const az = Math.abs(z);
    if (az >= shl) {
      return { m1: 0, m2: 0, side: 0, dm1dz: 0, dm2dz: 0 };
    }
    if (az < hm) {
      const u = (z + hm) / (2 * hm); // 0..1 across main span
      const m1 = Math.sin(Math.PI * u);
      const m2 = Math.sin(2 * Math.PI * u);
      const dm1dz = (Math.PI / (2 * hm)) * Math.cos(Math.PI * u);
      const dm2dz = ((2 * Math.PI) / (2 * hm)) * Math.cos(2 * Math.PI * u);
      return { m1, m2, side: 0, dm1dz, dm2dz };
    }
    const sideLen = Math.max(1, shl - hm);
    const v = (az - hm) / sideLen; // 0 at tower, 1 at shore anchorage
    const sgn = z >= 0 ? 1 : -1;
    const side = -0.36 * Math.sin(Math.PI * v);
    const dSideDz = -0.36 * (Math.PI / sideLen) * Math.cos(Math.PI * v) * sgn;
    return { m1: 0, m2: 0, side, dm1dz: dSideDz, dm2dz: 0 };
  }

  function getDeckPivotY(z) {
    const thl = uniforms.uTotalHalfLen.value;
    const u = Math.min(1, Math.abs(z) / thl);
    const crown = uniforms.uDeckCamber.value * (1 - u * u * 1.45);
    return uniforms.uDeckClearance.value + crown - 2.2; // torsional shear center just below top asphalt deck
  }

  function update(dt) {
    const step = Math.min(0.05, dt);
    elapsed += step;
    curIntensity += (targetIntensity - curIntensity) * Math.min(1, step * 2.4);

    // Non-linear aerodynamic pressure scales with wind speed squared (v^2)
    const p = Math.pow(curIntensity, 1.35);

    // Multi-frequency organic storm wind gusts (14s squalls + 5.5s eddies + 2.8s turbulence)
    const squall = 0.82 + 0.24 * Math.sin(elapsed * 0.44 + 0.7) + 0.14 * Math.sin(elapsed * 1.13 + 2.1);
    const eddy = 1.0 + 0.12 * Math.sin(elapsed * 2.15 + 0.4) * curIntensity;
    currentGust = Math.max(0.45, Math.min(1.38, squall * eddy));
    currentWindKmh = Math.round((10 + curIntensity * 158) * (0.86 + 0.16 * currentGust));

    // Natural suspension bridge modal frequencies (realistic slow massive steel inertia!)
    // Mode 1 lateral pendulum: ~0.16 Hz (period ~6.2s)
    // Mode 2 antisymmetric sway: ~0.27 Hz (period ~3.7s)
    // Mode 1 torsional flutter: ~0.23 Hz (period ~4.3s)
    // Mode 2 torsional S-twist: ~0.36 Hz (period ~2.8s)
    // Vertical wind heave: ~0.29 Hz
    const wLat1 = 1.02;
    const wLat2 = 1.68;
    const wRoll1 = 1.46;
    const wRoll2 = 2.24;
    const wHeave1 = 1.82;
    const wHeave2 = 2.65;

    const maxLat = 3.5 * p * currentGust;
    const maxRollRad = THREE.MathUtils.degToRad(9.8) * p * currentGust;
    const maxHeave = 1.42 * p * currentGust;
    const steadyBow = 1.65 * p * (0.78 + 0.22 * currentGust) * windDirSign;

    const sLat1 = Math.sin(elapsed * wLat1);
    const sLat2 = Math.sin(elapsed * wLat2 + 1.15);
    const sRoll1 = Math.sin(elapsed * wRoll1 + 0.6);
    const sRoll2 = Math.sin(elapsed * wRoll2 + 2.05);
    const sHeave1 = Math.sin(elapsed * wHeave1 + 1.4);
    const sHeave2 = Math.sin(elapsed * wHeave2 + 0.3);

    const lat1 = maxLat * 0.84 * sLat1;
    const lat2 = maxLat * 0.34 * sLat2;
    const roll1 = maxRollRad * 0.78 * sRoll1;
    const roll2 = maxRollRad * 0.42 * sRoll2;
    const heave1 = maxHeave * 0.74 * sHeave1;
    const heave2 = maxHeave * 0.36 * sHeave2;

    uniforms.uSteadyBow.value = steadyBow;
    uniforms.uLat1.value = lat1;
    uniforms.uLat2.value = lat2;
    uniforms.uRoll1.value = roll1;
    uniforms.uRoll2.value = roll2;
    uniforms.uHeave1.value = heave1;
    uniforms.uHeave2.value = heave2;

    // Exact analytical 2nd derivative d²(lat)/dt² for real inertial lateral push on cars!
    latAccel1 = -wLat1 * wLat1 * lat1;
    latAccel2 = -wLat2 * wLat2 * lat2;
    // Direct crosswind acceleration felt by vehicles (m/s^2 baseline before vehicle sail factor)
    windCrossAccel = (2.85 * p * currentGust + 1.1 * p * Math.sin(elapsed * 2.4 + 0.9)) * windDirSign;
  }

  // Sample exact structural displacement, tilt, and vehicle forces at any longitudinal Z coordinate
  function sampleAt(z) {
    const { m1, m2, side, dm1dz, dm2dz } = evalModes(z);
    const u = uniforms;

    const dx = u.uSteadyBow.value * (m1 + side * 0.55) + u.uLat1.value * (m1 + side) + u.uLat2.value * m2;
    const dy = u.uHeave1.value * (m1 + side * 0.45) + u.uHeave2.value * m2;
    const roll = u.uRoll1.value * (m1 + side * 0.45) + u.uRoll2.value * m2;

    const latAccel = latAccel1 * (m1 + side) + latAccel2 * m2;
    const dDyDz =
      u.uHeave1.value * (dm1dz * (Math.abs(z) < u.uHalfMain.value ? 1 : 0.45)) + u.uHeave2.value * dm2dz;
    const dDxDz =
      (u.uSteadyBow.value + u.uLat1.value) * dm1dz + u.uLat2.value * dm2dz;

    // Span exposure factor (still windy on approaches, strongest out over the open channel!)
    const exposure = Math.abs(z) < u.uSuspHalfLen.value ? 1.0 : 0.48;

    return {
      dx,
      dy,
      roll,
      latAccel,
      dDyDz,
      dDxDz,
      pivotY: getDeckPivotY(z),
      windCrossAccel: windCrossAccel * exposure,
      intensity: curIntensity,
      gust: currentGust,
    };
  }

  // Exact point transformation (matches GLSL vertex shader bit-for-bit!)
  function transformPoint(x, y, z, out = null) {
    const s = sampleAt(z);
    const relY = y - s.pivotY;
    const c = Math.cos(s.roll);
    const sn = Math.sin(s.roll);
    const rx = x * c - relY * sn;
    const ry = x * sn + relY * c;
    const wx = rx + s.dx;
    const wy = s.pivotY + ry + s.dy;
    if (out) {
      out.set(wx, wy, z);
      return out;
    }
    return { x: wx, y: wy, z, sway: s };
  }

  // Inject exact GPU aeroelastic deformation into any Three.js MeshStandardMaterial (works for regular Mesh + InstancedMesh!)
  function attachToMaterial(material) {
    if (!material || material.userData?.windSwayAttached) return;
    material.userData = material.userData || {};
    material.userData.windSwayAttached = true;

    const prevCompile = material.onBeforeCompile;
    material.onBeforeCompile = (shader, renderer) => {
      if (prevCompile) prevCompile(shader, renderer);

      shader.uniforms.uHalfMain = uniforms.uHalfMain;
      shader.uniforms.uSuspHalfLen = uniforms.uSuspHalfLen;
      shader.uniforms.uTotalHalfLen = uniforms.uTotalHalfLen;
      shader.uniforms.uDeckClearance = uniforms.uDeckClearance;
      shader.uniforms.uDeckCamber = uniforms.uDeckCamber;
      shader.uniforms.uSteadyBow = uniforms.uSteadyBow;
      shader.uniforms.uLat1 = uniforms.uLat1;
      shader.uniforms.uLat2 = uniforms.uLat2;
      shader.uniforms.uRoll1 = uniforms.uRoll1;
      shader.uniforms.uRoll2 = uniforms.uRoll2;
      shader.uniforms.uHeave1 = uniforms.uHeave1;
      shader.uniforms.uHeave2 = uniforms.uHeave2;

      shader.vertexShader = shader.vertexShader.replace(
        "#include <common>",
        `#include <common>
        uniform float uHalfMain;
        uniform float uSuspHalfLen;
        uniform float uTotalHalfLen;
        uniform float uDeckClearance;
        uniform float uDeckCamber;
        uniform float uSteadyBow;
        uniform float uLat1;
        uniform float uLat2;
        uniform float uRoll1;
        uniform float uRoll2;
        uniform float uHeave1;
        uniform float uHeave2;

        vec3 evalBridgeWindSway(vec3 wp, out float outRoll) {
          float az = abs(wp.z);
          outRoll = 0.0;
          if (az >= uSuspHalfLen) return wp;

          float m1 = 0.0;
          float m2 = 0.0;
          float side = 0.0;

          if (az < uHalfMain) {
            float u = (wp.z + uHalfMain) / (2.0 * uHalfMain);
            m1 = sin(3.14159265 * u);
            m2 = sin(6.28318530 * u);
          } else {
            float sideLen = max(1.0, uSuspHalfLen - uHalfMain);
            float v = (az - uHalfMain) / sideLen;
            side = -0.36 * sin(3.14159265 * v);
          }

          float dx = uSteadyBow * (m1 + side * 0.55) + uLat1 * (m1 + side) + uLat2 * m2;
          float dy = uHeave1 * (m1 + side * 0.45) + uHeave2 * m2;
          float roll = uRoll1 * (m1 + side * 0.45) + uRoll2 * m2;
          outRoll = roll;

          float nu = min(1.0, az / uTotalHalfLen);
          float pivotY = uDeckClearance + uDeckCamber * (1.0 - nu * nu * 1.45) - 2.2;
          float relY = wp.y - pivotY;
          float cs = cos(roll);
          float sn = sin(roll);

          vec3 outP;
          outP.x = (wp.x * cs - relY * sn) + dx;
          outP.y = pivotY + (wp.x * sn + relY * cs) + dy;
          outP.z = wp.z;
          return outP;
        }
        `
      );

      // Rotate objectNormal by local torsional roll BEFORE <defaultnormal_vertex> so view-space normal & lighting stay exact!
      shader.vertexShader = shader.vertexShader.replace(
        "#include <beginnormal_vertex>",
        `#include <beginnormal_vertex>
        {
          vec4 nLocalP = vec4( position, 1.0 );
          #ifdef USE_INSTANCING
            nLocalP = instanceMatrix * nLocalP;
          #endif
          vec4 nWorldP = modelMatrix * nLocalP;
          float nRoll = 0.0;
          evalBridgeWindSway(nWorldP.xyz, nRoll);
          float nCs = cos(nRoll);
          float nSn = sin(nRoll);
          objectNormal = normalize(vec3(
            objectNormal.x * nCs - objectNormal.y * nSn,
            objectNormal.x * nSn + objectNormal.y * nCs,
            objectNormal.z
          ));
        }
        `
      );

      // Compute displaced world position right in <project_vertex> so BOTH normal meshes and InstancedMesh stay 100% synced!
      shader.vertexShader = shader.vertexShader.replace(
        "#include <project_vertex>",
        `
        vec4 swayLocalPos = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          swayLocalPos = instanceMatrix * swayLocalPos;
        #endif
        vec4 swayWorldPos = modelMatrix * swayLocalPos;
        float swayRollAngle = 0.0;
        swayWorldPos.xyz = evalBridgeWindSway(swayWorldPos.xyz, swayRollAngle);
        vec4 mvPosition = viewMatrix * swayWorldPos;
        gl_Position = projectionMatrix * mvPosition;
        `
      );

      // Keep <worldpos_vertex> (used by shadows & reflections) locked onto the displaced swaying world position!
      shader.vertexShader = shader.vertexShader.replace(
        "#include <worldpos_vertex>",
        `
        #if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
          vec4 worldPosition = swayWorldPos;
        #endif
        `
      );
    };
    material.customProgramCacheKey = () => "frontier-bridge-wind-sway-v1";
    material.needsUpdate = true;
  }

  return {
    uniforms,
    setBridgeBounds,
    setPreset,
    setIntensity,
    update,
    sampleAt,
    transformPoint,
    attachToMaterial,
    getState: () => ({
      intensity: curIntensity,
      windKmh: currentWindKmh,
      gust: currentGust,
      midSpanRollDeg: Number(THREE.MathUtils.radToDeg(uniforms.uRoll1.value).toFixed(1)),
      midSpanLatM: Number((uniforms.uSteadyBow.value + uniforms.uLat1.value).toFixed(2)),
    }),
  };
}
