/*============================================================================================================================================
                                                             OCEANOPTICS.JS
============================================================================================================================================*/
// 🧩 Animated 8-wave Gerstner ocean shader with Schlick Fresnel, GGX sun glitter, subsurface crest scatter, Kelvin wake foam, and physical sky.

import * as THREE from '../ParticleEditor/Vendor/three.esm.min.js';

//------------------------------------------------------------------------------------------------------------------------
//                                                   LIGHTING ATMOSPHERES
//------------------------------------------------------------------------------------------------------------------------

export const OceanAtmospheres = {
    GoldenHour: {
        Label: 'Golden Hour',
        SunElevationDeg: 18,
        SunAzimuthDeg: 48,
        SunColor: '#ffd9a8',
        SunIntensity: 4.1,
        SkyZenith: '#18477d',
        SkyHorizon: '#ebb078',
        SunGlow: '#ffd287',
        FogColor: '#c8a383',
        FogDensity: 0.00044,
        WaterDeep: '#071d33',
        WaterShallow: '#0f566b',
        HemiSky: '#f7d8b5',
        HemiGround: '#244159',
        HemiIntensity: 1.35,
        CabinGlow: 1.25
    },
    AtlanticNoon: {
        Label: 'Atlantic Noon',
        SunElevationDeg: 52,
        SunAzimuthDeg: 42,
        SunColor: '#fff8ee',
        SunIntensity: 3.8,
        SkyZenith: '#1e5ca8',
        SkyHorizon: '#b4d6ee',
        SunGlow: '#ffffff',
        FogColor: '#a6c9e2',
        FogDensity: 0.00038,
        WaterDeep: '#062342',
        WaterShallow: '#0e6980',
        HemiSky: '#c6e3f8',
        HemiGround: '#1e435e',
        HemiIntensity: 1.48,
        CabinGlow: 0.25
    },
    StormSquall: {
        Label: 'North Sea Squall',
        SunElevationDeg: 28,
        SunAzimuthDeg: 46,
        SunColor: '#d4e2ec',
        SunIntensity: 2.75,
        SkyZenith: '#334657',
        SkyHorizon: '#8a9ca8',
        SunGlow: '#c0d2de',
        FogColor: '#7b8f9c',
        FogDensity: 0.00072,
        WaterDeep: '#0a1e2b',
        WaterShallow: '#1d4d58',
        HemiSky: '#adc1cf',
        HemiGround: '#213640',
        HemiIntensity: 1.45,
        CabinGlow: 1.55
    },
    BlueTwilight: {
        Label: 'Blue Twilight',
        SunElevationDeg: 6,
        SunAzimuthDeg: 54,
        SunColor: '#ffa573',
        SunIntensity: 2.6,
        SkyZenith: '#0f2347',
        SkyHorizon: '#6e576e',
        SunGlow: '#ff8e5c',
        FogColor: '#424964',
        FogDensity: 0.00056,
        WaterDeep: '#051224',
        WaterShallow: '#0d3950',
        HemiSky: '#7d92bd',
        HemiGround: '#122438',
        HemiIntensity: 1.05,
        CabinGlow: 2.35
    }
};

//------------------------------------------------------------------------------------------------------------------------
//                                              SHARED GERSTNER WAVE PARAMETERS
//------------------------------------------------------------------------------------------------------------------------

const GerstnerWaves = [
    // [dirX, dirZ, amplitude, wavelength, steepness, speedMul]
    [0.86, 0.51, 0.56, 68.0, 0.38, 1.0],
    [0.52, -0.85, 0.36, 44.0, 0.34, 1.05],
    [-0.38, 0.92, 0.24, 29.0, 0.30, 1.12],
    [0.95, -0.31, 0.16, 19.0, 0.26, 1.15],
    [-0.78, -0.62, 0.10, 12.5, 0.22, 1.2],
    [0.24, 0.97, 0.065, 8.2, 0.18, 1.25]
];

export function SampleOceanHeightCpu(WorldX, WorldZ, ElapsedSeconds, SeaState)
{
    let Y = 0;
    const AmpScale = 0.22 + SeaState * 1.15;
    for (let I = 0; I < GerstnerWaves.length; I++)
    {
        const W = GerstnerWaves[I];
        const K = (Math.PI * 2) / W[3];
        const Speed = Math.sqrt(9.81 * K) * W[5];
        const Phase = K * (W[0] * WorldX + W[1] * WorldZ) - Speed * ElapsedSeconds;
        Y += Math.sin(Phase) * W[2] * AmpScale;
    }
    return Y;
}

export function EvaluateVesselBuoyancy(WorldX, WorldZ, HalfLength, HalfBeam, ElapsedSeconds, SeaState)
{
    const SampleL = Math.max(8, HalfLength * 0.65);
    const SampleB = Math.max(3, HalfBeam * 0.72);
    const YBow = SampleOceanHeightCpu(WorldX, WorldZ + SampleL, ElapsedSeconds, SeaState);
    const YStern = SampleOceanHeightCpu(WorldX, WorldZ - SampleL, ElapsedSeconds, SeaState);
    const YStbd = SampleOceanHeightCpu(WorldX + SampleB, WorldZ, ElapsedSeconds, SeaState);
    const YPort = SampleOceanHeightCpu(WorldX - SampleB, WorldZ, ElapsedSeconds, SeaState);
    const YCenter = SampleOceanHeightCpu(WorldX, WorldZ, ElapsedSeconds, SeaState);

    // Larger vessels damp wave response proportionally to displacement
    const MassDamping = Math.min(1.0, 46.0 / Math.max(36.0, HalfLength * 2.0));
    const Heave = (0.4 * YCenter + 0.15 * (YBow + YStern + YStbd + YPort)) * 0.65 * MassDamping;
    const Pitch = Math.atan2(YStern - YBow, SampleL * 2.0) * 0.72 * MassDamping;
    const Roll = Math.atan2(YStbd - YPort, SampleB * 2.0) * 0.78 * MassDamping;
    return { Heave, Pitch, Roll };
}

//------------------------------------------------------------------------------------------------------------------------
//                                           RADIAL OCEAN GRID GEOMETRY
//------------------------------------------------------------------------------------------------------------------------

function ConstructPolarOceanGeometry(Rings = 112, Sectors = 168, MaxRadius = 2600)
{
    const Positions = [];
    const Indices = [];

    // Center vertex
    Positions.push(0, 0, 0);

    for (let R = 1; R <= Rings; R++)
    {
        const T = R / Rings;
        // Dense near ships (0-240m), smoothly expanding to horizon (2600m)
        const Radius = MaxRadius * (0.04 * T + 0.96 * Math.pow(T, 2.75));
        for (let S = 0; S < Sectors; S++)
        {
            const Angle = (S / Sectors) * Math.PI * 2;
            Positions.push(Math.cos(Angle) * Radius, 0, Math.sin(Angle) * Radius);
        }
    }

    // Inner fan
    for (let S = 0; S < Sectors; S++)
    {
        const Next = (S + 1) % Sectors;
        Indices.push(0, 1 + Next, 1 + S);
    }

    // Concentric rings
    for (let R = 1; R < Rings; R++)
    {
        const InnerStart = 1 + (R - 1) * Sectors;
        const OuterStart = 1 + R * Sectors;
        for (let S = 0; S < Sectors; S++)
        {
            const Next = (S + 1) % Sectors;
            const I0 = InnerStart + S;
            const I1 = InnerStart + Next;
            const O0 = OuterStart + S;
            const O1 = OuterStart + Next;
            Indices.push(I0, I1, O0, I1, O1, O0);
        }
    }

    const Geometry = new THREE.BufferGeometry();
    Geometry.setAttribute('position', new THREE.Float32BufferAttribute(Positions, 3));
    Geometry.setIndex(Indices);
    return Geometry;
}

//------------------------------------------------------------------------------------------------------------------------
//                                            PHYSICAL SKY & OCEAN SHADERS
//------------------------------------------------------------------------------------------------------------------------

const SkyVertexShader = /* glsl */ `
varying vec3 vWorldDir;
void main() {
    vec4 WorldPos = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * WorldPos;
}
`;

const SkyFragmentShader = /* glsl */ `
uniform vec3 uSunDir;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uSunGlow;
uniform vec3 uFogColor;
uniform float uTime;
varying vec3 vWorldDir;

float Hash21(vec2 P) {
    P = fract(P * vec2(123.34, 456.21));
    P += dot(P, P + 45.32);
    return fract(P.x * P.y);
}

float ValueNoise(vec2 P) {
    vec2 I = floor(P);
    vec2 F = fract(P);
    F = F * F * (3.0 - 2.0 * F);
    float A = Hash21(I);
    float B = Hash21(I + vec2(1.0, 0.0));
    float C = Hash21(I + vec2(0.0, 1.0));
    float D = Hash21(I + vec2(1.0, 1.0));
    return mix(mix(A, B, F.x), mix(C, D, F.x), F.y);
}

float CloudFbm(vec2 P) {
    float V = 0.0;
    float Amp = 0.5;
    for (int I = 0; I < 4; I++) {
        V += Amp * ValueNoise(P);
        P = P * 2.04 + vec2(11.3, 7.1);
        Amp *= 0.5;
    }
    return V;
}

void main() {
    vec3 Dir = normalize(vWorldDir);
    float Elev = clamp(Dir.y, 0.0, 1.0);
    vec3 Sky = mix(uSkyHorizon, uSkyZenith, pow(Elev, 0.52));

    float SunCos = max(dot(Dir, normalize(uSunDir)), 0.0);
    float MieWide = pow(SunCos, 7.0) * 0.42;
    float MieTight = pow(SunCos, 90.0) * 0.85;
    float SunDisc = smoothstep(0.99935, 0.99975, SunCos) * 4.5;
    Sky += uSunGlow * (MieWide + MieTight + SunDisc);

    // Subtle high-altitude maritime cloud wisps
    if (Dir.y > 0.03) {
        vec2 CloudUv = Dir.xz / (Dir.y + 0.18) * 1.45 + vec2(uTime * 0.004, uTime * 0.002);
        float Density = smoothstep(0.47, 0.82, CloudFbm(CloudUv));
        float HorizonFade = smoothstep(0.03, 0.26, Dir.y);
        vec3 CloudCol = mix(uSkyHorizon * 1.15, vec3(1.0) * (0.75 + 0.35 * MieWide) + uSunGlow * 0.35 * pow(SunCos, 3.0), 0.55);
        Sky = mix(Sky, CloudCol, Density * HorizonFade * 0.48);
    }

    // Horizon atmospheric veil
    float HorizonBand = exp(-abs(Dir.y) * 26.0);
    Sky = mix(Sky, uFogColor, HorizonBand * 0.35);

    gl_FragColor = vec4(Sky, 1.0);
}
`;

const OceanVertexShader = /* glsl */ `
uniform float uTime;
uniform float uSeaState;
uniform vec3 uCameraFocus;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vCrest;

void ApplyGerstner(vec2 Dir, float Amp, float WaveLen, float Steep, float SpeedMul, vec2 XZ, float Scale, inout vec3 Disp, inout vec3 TanX, inout vec3 TanZ) {
    float K = 6.2831853 / WaveLen;
    float Speed = sqrt(9.81 * K) * SpeedMul;
    float A = Amp * Scale;
    float Phase = K * dot(Dir, XZ) - Speed * uTime;
    float C = cos(Phase);
    float S = sin(Phase);
    float Q = Steep / max(0.001, K * A * 6.0);

    Disp.x += Q * A * Dir.x * C;
    Disp.y += A * S;
    Disp.z += Q * A * Dir.y * C;

    float WA = K * A;
    TanX += vec3(-Q * Dir.x * Dir.x * WA * S, Dir.x * WA * C, -Q * Dir.x * Dir.y * WA * S);
    TanZ += vec3(-Q * Dir.x * Dir.y * WA * S, Dir.y * WA * C, -Q * Dir.y * Dir.y * WA * S);
}

void main() {
    vec3 WorldBase = position + vec3(uCameraFocus.x, 0.0, uCameraFocus.z);
    float Dist = length(position.xz);
    float DistanceAtten = 1.0 - smoothstep(420.0, 2200.0, Dist);
    float AmpScale = (0.22 + uSeaState * 1.15) * DistanceAtten;

    vec3 Disp = vec3(0.0);
    vec3 TanX = vec3(1.0, 0.0, 0.0);
    vec3 TanZ = vec3(0.0, 0.0, 1.0);

    ApplyGerstner(vec2( 0.86,  0.51), 0.56, 68.0, 0.38, 1.00, WorldBase.xz, AmpScale, Disp, TanX, TanZ);
    ApplyGerstner(vec2( 0.52, -0.85), 0.36, 44.0, 0.34, 1.05, WorldBase.xz, AmpScale, Disp, TanX, TanZ);
    ApplyGerstner(vec2(-0.38,  0.92), 0.24, 29.0, 0.30, 1.12, WorldBase.xz, AmpScale, Disp, TanX, TanZ);
    ApplyGerstner(vec2( 0.95, -0.31), 0.16, 19.0, 0.26, 1.15, WorldBase.xz, AmpScale, Disp, TanX, TanZ);
    ApplyGerstner(vec2(-0.78, -0.62), 0.10, 12.5, 0.22, 1.20, WorldBase.xz, AmpScale, Disp, TanX, TanZ);
    ApplyGerstner(vec2( 0.24,  0.97), 0.065, 8.2, 0.18, 1.25, WorldBase.xz, AmpScale, Disp, TanX, TanZ);

    vec3 FinalPos = WorldBase + Disp;
    vWorldPos = FinalPos;
    vNormal = normalize(cross(TanZ, TanX));
    vCrest = clamp((Disp.y / max(0.25, AmpScale * 0.95)) * 0.5 + 0.5, 0.0, 1.0);
    gl_Position = projectionMatrix * viewMatrix * vec4(FinalPos, 1.0);
}
`;

const OceanFragmentShader = /* glsl */ `
uniform float uTime;
uniform float uSeaState;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uSunGlow;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uWaterDeep;
uniform vec3 uWaterShallow;
uniform vec4 uWakeVessels[4];
uniform int uWakeCount;

varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vCrest;

float Hash(vec2 P) {
    return fract(sin(dot(P, vec2(127.1, 311.7))) * 43758.5453123);
}

float Noise2D(vec2 P) {
    vec2 I = floor(P);
    vec2 F = fract(P);
    F = F * F * (3.0 - 2.0 * F);
    return mix(
        mix(Hash(I), Hash(I + vec2(1.0, 0.0)), F.x),
        mix(Hash(I + vec2(0.0, 1.0)), Hash(I + vec2(1.0, 1.0)), F.x),
        F.y
    );
}

float WaveDetailHeight(vec2 P) {
    float H = 0.0;
    H += sin(dot(P, vec2(1.15, 0.72)) * 0.92 - uTime * 2.1) * 0.18;
    H += sin(dot(P, vec2(-0.84, 1.24)) * 1.65 - uTime * 2.8) * 0.11;
    H += Noise2D(P * 0.24 + vec2(uTime * 0.42, -uTime * 0.31)) * 0.45;
    H += Noise2D(P * 0.78 + vec2(-uTime * 0.65, uTime * 0.54)) * 0.22;
    H += Noise2D(P * 2.15 + vec2(uTime * 1.15, uTime * 0.88)) * 0.08;
    return H;
}

vec3 SampleSkyReflection(vec3 R, vec3 SunDir) {
    float Elev = clamp(R.y, 0.0, 1.0);
    vec3 Sky = mix(uSkyHorizon, uSkyZenith, pow(Elev, 0.50));
    float SunCos = max(dot(R, SunDir), 0.0);
    Sky += uSunGlow * (pow(SunCos, 10.0) * 0.38 + pow(SunCos, 120.0) * 0.75);
    return Sky;
}

float ComputeWakeFoam(vec2 XZ) {
    float TotalFoam = 0.0;
    float FoamTex = Noise2D(XZ * 0.42 + vec2(0.0, uTime * 1.6)) * 0.65 + Noise2D(XZ * 1.35 - vec2(uTime * 0.5, uTime * 2.8)) * 0.35;

    for (int I = 0; I < 4; I++) {
        if (I >= uWakeCount) break;
        vec4 V = uWakeVessels[I]; // xy = centerX, centerZ; z = halfLength; w = halfBeam
        vec2 Local = XZ - V.xy;
        float HalfL = V.z;
        float HalfB = V.w;

        // Waterline hull foam collar following streamlined hull ellipse
        float Ellip = length(vec2(Local.x / max(1.0, HalfB * 1.08), Local.y / max(1.0, HalfL * 1.03)));
        float Collar = exp(-pow((Ellip - 1.0) * 7.5, 2.0)) * smoothstep(0.32, 0.82, FoamTex);
        // Stronger bow wave foam near forward stem
        float BowBias = smoothstep(0.15, 0.95, Local.y / HalfL);
        TotalFoam += Collar * (0.45 + 0.65 * BowBias);

        // Trailing Kelvin V-wake arms behind bow (+Z forward, wake trails toward -Z)
        float BehindBow = HalfL * 0.92 - Local.y;
        if (BehindBow > 0.0 && BehindBow < HalfL * 3.8) {
            float ArmDist = abs(abs(Local.x) - (HalfB * 0.35 + BehindBow * 0.34));
            float ArmWidth = 1.6 + BehindBow * 0.055;
            float WakeArm = exp(-pow(ArmDist / ArmWidth, 2.0));
            float LongitudinalFade = (1.0 - smoothstep(HalfL * 0.5, HalfL * 3.8, BehindBow)) * smoothstep(0.0, 6.0, BehindBow);
            float Ripple = 0.55 + 0.45 * sin(BehindBow * 0.85 - uTime * 5.2);
            TotalFoam += WakeArm * LongitudinalFade * Ripple * smoothstep(0.28, 0.80, FoamTex) * 0.72;

            // Turbulent propeller wash directly astern
            if (Local.y < -HalfL * 0.75) {
                float SternDist = -Local.y - HalfL * 0.75;
                float WashWidth = HalfB * 0.48 + SternDist * 0.07;
                float Wash = exp(-pow(Local.x / WashWidth, 2.0)) * (1.0 - smoothstep(0.0, HalfL * 2.6, SternDist));
                TotalFoam += Wash * smoothstep(0.25, 0.75, FoamTex) * 0.68;
            }
        }
    }
    return clamp(TotalFoam, 0.0, 1.0);
}

void main() {
    vec3 ViewVec = cameraPosition - vWorldPos;
    float ViewDist = length(ViewVec);
    vec3 V = ViewVec / max(0.001, ViewDist);
    vec3 SunDir = normalize(uSunDir);

    // Analytic gradient micro-ripples attenuated cleanly with distance to eliminate horizon shimmer
    float DetailFade = 1.0 - smoothstep(85.0, 950.0, ViewDist);
    float Eps = 0.28;
    float H0 = WaveDetailHeight(vWorldPos.xz);
    float HX = WaveDetailHeight(vWorldPos.xz + vec2(Eps, 0.0));
    float HZ = WaveDetailHeight(vWorldPos.xz + vec2(0.0, Eps));
    float RippleStrength = (0.14 + uSeaState * 0.16) * DetailFade;
    vec3 MicroN = normalize(vec3((H0 - HX) * RippleStrength / Eps, 1.0, (H0 - HZ) * RippleStrength / Eps));

    vec3 N = normalize(vec3(vNormal.x + MicroN.x, vNormal.y, vNormal.z + MicroN.z));

    // Physical Schlick Fresnel (water IOR 1.333 -> F0 = 0.02)
    float NdotV = max(dot(N, V), 0.001);
    float Fresnel = 0.02 + 0.98 * pow(1.0 - NdotV, 5.0);

    // Sky reflection + GGX sun specular sparkle
    vec3 R = reflect(-V, N);
    R.y = max(R.y, 0.015);
    vec3 SkyRefl = SampleSkyReflection(R, SunDir);

    vec3 H = normalize(V + SunDir);
    float NdotH = max(dot(N, H), 0.0);
    float Rough = mix(0.055, 0.16, uSeaState) + (1.0 - DetailFade) * 0.14;
    float Alpha2 = Rough * Rough * Rough * Rough;
    float Denom = NdotH * NdotH * (Alpha2 - 1.0) + 1.0;
    float Ggx = Alpha2 / max(0.0001, 3.14159 * Denom * Denom);
    vec3 SunSpec = uSunColor * Ggx * Fresnel * 1.15;

    // Deep absorption + sunlit turquoise subsurface wave crest scatter
    float BackScatter = pow(max(dot(V, -SunDir + N * 0.45), 0.0), 3.0) * vCrest;
    float CrestGlow = smoothstep(0.55, 1.0, vCrest) * max(0.15, dot(N, SunDir) * 0.5 + 0.5);
    vec3 WaterBody = mix(uWaterDeep, uWaterShallow, clamp(CrestGlow * 0.55 + BackScatter * 0.85, 0.0, 1.0));
    WaterBody += uWaterShallow * vec3(0.35, 1.05, 0.95) * BackScatter * 0.65;

    vec3 Color = mix(WaterBody, SkyRefl, clamp(Fresnel * 0.95, 0.04, 0.96)) + SunSpec;

    // Whitecap wind foam + per-vessel Kelvin wake & waterline collar
    float WindFoamMask = smoothstep(0.76 - uSeaState * 0.14, 0.98, vCrest) * smoothstep(0.38, 0.82, Noise2D(vWorldPos.xz * 0.55 + uTime * 0.35));
    float WakeFoam = ComputeWakeFoam(vWorldPos.xz);
    float Foam = clamp(WindFoamMask * uSeaState * 0.55 + WakeFoam, 0.0, 1.0);
    vec3 FoamColor = mix(vec3(0.82, 0.89, 0.93), uSunColor * 1.08, 0.35);
    Color = mix(Color, FoamColor, Foam * 0.88);

    // Distance atmospheric perspective seamlessly meeting horizon sky
    float FogFactor = 1.0 - exp(-pow(ViewDist * uFogDensity, 1.45));
    Color = mix(Color, uFogColor, clamp(FogFactor, 0.0, 1.0));

    gl_FragColor = vec4(Color, 1.0);
}
`;

//------------------------------------------------------------------------------------------------------------------------
//                                           OCEAN ENVIRONMENT CONTROLLER
//------------------------------------------------------------------------------------------------------------------------

export function ConstructOceanEnvironment(Scene, Renderer)
{
    const SunDir = new THREE.Vector3(0.6, 0.3, 0.7).normalize();

    const SkyUniforms = {
        uSunDir: { value: SunDir.clone() },
        uSkyZenith: { value: new THREE.Color('#1d3f6b') },
        uSkyHorizon: { value: new THREE.Color('#d99a6c') },
        uSunGlow: { value: new THREE.Color('#ffbc75') },
        uFogColor: { value: new THREE.Color('#b58d72') },
        uTime: { value: 0 }
    };
    const SkyDome = new THREE.Mesh(
        new THREE.SphereGeometry(3200, 40, 24),
        new THREE.ShaderMaterial({
            vertexShader: SkyVertexShader,
            fragmentShader: SkyFragmentShader,
            uniforms: SkyUniforms,
            side: THREE.BackSide,
            depthWrite: false
        })
    );
    Scene.add(SkyDome);

    const OceanUniforms = {
        uTime: { value: 0 },
        uSeaState: { value: 0.42 },
        uCameraFocus: { value: new THREE.Vector3() },
        uSunDir: { value: SunDir.clone() },
        uSunColor: { value: new THREE.Color('#ffd19b') },
        uSkyZenith: { value: new THREE.Color('#1d3f6b') },
        uSkyHorizon: { value: new THREE.Color('#d99a6c') },
        uSunGlow: { value: new THREE.Color('#ffbc75') },
        uFogColor: { value: new THREE.Color('#b58d72') },
        uFogDensity: { value: 0.00052 },
        uWaterDeep: { value: new THREE.Color('#071a2b') },
        uWaterShallow: { value: new THREE.Color('#0e4c5c') },
        uWakeVessels: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] },
        uWakeCount: { value: 1 }
    };

    const OceanSurface = new THREE.Mesh(
        ConstructPolarOceanGeometry(112, 168, 2600),
        new THREE.ShaderMaterial({
            vertexShader: OceanVertexShader,
            fragmentShader: OceanFragmentShader,
            uniforms: OceanUniforms
        })
    );
    OceanSurface.frustumCulled = false;
    Scene.add(OceanSurface);

    // Primary maritime light rig
    const SunLight = new THREE.DirectionalLight('#ffd19b', 3.6);
    SunLight.castShadow = true;
    SunLight.shadow.mapSize.set(2048, 2048);
    SunLight.shadow.camera.left = -140;
    SunLight.shadow.camera.right = 140;
    SunLight.shadow.camera.top = 120;
    SunLight.shadow.camera.bottom = -120;
    SunLight.shadow.camera.near = 10;
    SunLight.shadow.camera.far = 520;
    SunLight.shadow.bias = -0.00045;
    SunLight.shadow.normalBias = 0.08;
    Scene.add(SunLight, SunLight.target);

    const BounceFill = new THREE.DirectionalLight('#6da8c4', 0.75);
    Scene.add(BounceFill);

    const HemiLight = new THREE.HemisphereLight('#f2c79d', '#1a2f42', 1.1);
    Scene.add(HemiLight);

    const Pmrem = new THREE.PMREMGenerator(Renderer);
    let CurrentRadianceTarget = null;

    function ApplyAtmosphere(PresetKey, CabinMaterials)
    {
        const Preset = OceanAtmospheres[PresetKey] || OceanAtmospheres.GoldenHour;
        const ElevRad = THREE.MathUtils.degToRad(Preset.SunElevationDeg);
        const AzimRad = THREE.MathUtils.degToRad(Preset.SunAzimuthDeg);
        SunDir.set(
            Math.cos(ElevRad) * Math.sin(AzimRad),
            Math.sin(ElevRad),
            Math.cos(ElevRad) * Math.cos(AzimRad)
        ).normalize();

        SkyUniforms.uSunDir.value.copy(SunDir);
        SkyUniforms.uSkyZenith.value.set(Preset.SkyZenith);
        SkyUniforms.uSkyHorizon.value.set(Preset.SkyHorizon);
        SkyUniforms.uSunGlow.value.set(Preset.SunGlow);
        SkyUniforms.uFogColor.value.set(Preset.FogColor);

        OceanUniforms.uSunDir.value.copy(SunDir);
        OceanUniforms.uSunColor.value.set(Preset.SunColor);
        OceanUniforms.uSkyZenith.value.set(Preset.SkyZenith);
        OceanUniforms.uSkyHorizon.value.set(Preset.SkyHorizon);
        OceanUniforms.uSunGlow.value.set(Preset.SunGlow);
        OceanUniforms.uFogColor.value.set(Preset.FogColor);
        OceanUniforms.uFogDensity.value = Preset.FogDensity;
        OceanUniforms.uWaterDeep.value.set(Preset.WaterDeep);
        OceanUniforms.uWaterShallow.value.set(Preset.WaterShallow);

        SunLight.color.set(Preset.SunColor);
        SunLight.intensity = Preset.SunIntensity;
        SunLight.position.copy(SunDir).multiplyScalar(220);
        BounceFill.position.copy(SunDir).multiplyScalar(-140);
        BounceFill.position.y = Math.max(25, BounceFill.position.y + 70);
        BounceFill.color.set(Preset.WaterShallow).lerp(new THREE.Color('#9ec4db'), 0.45);

        HemiLight.color.set(Preset.HemiSky);
        HemiLight.groundColor.set(Preset.HemiGround);
        HemiLight.intensity = Preset.HemiIntensity;

        Scene.fog = new THREE.FogExp2(Preset.FogColor, Preset.FogDensity);
        if (Array.isArray(CabinMaterials))
        {
            for (const Mat of CabinMaterials) if (Mat) Mat.emissiveIntensity = Preset.CabinGlow;
        }
        else if (CabinMaterials)
        {
            CabinMaterials.emissiveIntensity = Preset.CabinGlow;
        }

        // Bake physically matched sky+ocean radiance cubemap for metallic/glass reflections
        const EnvScene = new THREE.Scene();
        const EnvDome = new THREE.Mesh(
            new THREE.SphereGeometry(60, 24, 16),
            new THREE.ShaderMaterial({
                vertexShader: SkyVertexShader,
                fragmentShader: SkyFragmentShader,
                uniforms: {
                    uSunDir: { value: SunDir.clone() },
                    uSkyZenith: { value: new THREE.Color(Preset.SkyZenith) },
                    uSkyHorizon: { value: new THREE.Color(Preset.SkyHorizon) },
                    uSunGlow: { value: new THREE.Color(Preset.SunGlow) },
                    uFogColor: { value: new THREE.Color(Preset.FogColor) },
                    uTime: { value: 0 }
                },
                side: THREE.BackSide
            })
        );
        const EnvOcean = new THREE.Mesh(
            new THREE.PlaneGeometry(120, 120),
            new THREE.MeshBasicMaterial({ color: Preset.WaterDeep, side: THREE.DoubleSide })
        );
        EnvOcean.rotation.x = -Math.PI * 0.5;
        EnvOcean.position.y = -1.5;
        EnvScene.add(EnvDome, EnvOcean);

        const NextTarget = Pmrem.fromScene(EnvScene, 0.04);
        if (CurrentRadianceTarget) CurrentRadianceTarget.dispose();
        CurrentRadianceTarget = NextTarget;
        Scene.environment = NextTarget.texture;
        Scene.environmentIntensity = 1.28;

        EnvDome.geometry.dispose();
        EnvDome.material.dispose();
        EnvOcean.geometry.dispose();
        EnvOcean.material.dispose();
    }

    function AdvanceOcean(ElapsedSeconds, SeaState, FocusPoint, ActiveWakeList)
    {
        SkyUniforms.uTime.value = ElapsedSeconds;
        OceanUniforms.uTime.value = ElapsedSeconds;
        OceanUniforms.uSeaState.value = SeaState;
        OceanUniforms.uCameraFocus.value.set(FocusPoint.x, 0, FocusPoint.z);
        SkyDome.position.set(FocusPoint.x, 0, FocusPoint.z);

        const Count = Math.min(4, ActiveWakeList.length);
        OceanUniforms.uWakeCount.value = Count;
        for (let I = 0; I < Count; I++)
        {
            const W = ActiveWakeList[I];
            OceanUniforms.uWakeVessels.value[I].set(W.X, W.Z, W.HalfLength, W.HalfBeam);
        }
    }

    function FitShadowFrustum(Radius)
    {
        SunLight.shadow.camera.left = -Radius;
        SunLight.shadow.camera.right = Radius;
        SunLight.shadow.camera.top = Radius * 0.85;
        SunLight.shadow.camera.bottom = -Radius * 0.85;
        SunLight.shadow.camera.updateProjectionMatrix();
    }

    return { ApplyAtmosphere, AdvanceOcean, FitShadowFrustum, OceanSurface, SkyDome, SunLight };
}
