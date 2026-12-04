/*============================================================================================================================================
                                                            VESSELMATERIALS.JS
============================================================================================================================================*/
// 🧩 High-resolution offline procedural PBR maritime materials, salt/waterline weathering shaders, stencils, corrugated steel, and glazing.

import * as THREE from '../ParticleEditor/Vendor/three.esm.min.js';

function CreateSeededRandom(Seed)
{
    let State = Seed >>> 0;
    return () =>
    {
        State = (1664525 * State + 1013904223) >>> 0;
        return State / 4294967296;
    };
}

function FinalizeTexture(Canvas, RepeatX = 1, RepeatY = 1, IsColor = true)
{
    const Tex = new THREE.CanvasTexture(Canvas);
    Tex.wrapS = THREE.RepeatWrapping;
    Tex.wrapT = THREE.RepeatWrapping;
    Tex.repeat.set(RepeatX, RepeatY);
    if (IsColor) Tex.colorSpace = THREE.SRGBColorSpace;
    Tex.anisotropy = 8;
    Tex.needsUpdate = true;
    return Tex;
}

//------------------------------------------------------------------------------------------------------------------------
//                                  1024x1024 WELDED STEEL HULL PLATING + SALT & RUST WEATHERING
//------------------------------------------------------------------------------------------------------------------------

export function ConstructSteelHullTextures(BaseHex, Options = {})
{
    const Size = Options.Size || 1024;
    const ColorCanvas = document.createElement('canvas');
    ColorCanvas.width = ColorCanvas.height = Size;
    const Ctx = ColorCanvas.getContext('2d');

    const BumpCanvas = document.createElement('canvas');
    BumpCanvas.width = BumpCanvas.height = Size;
    const BCtx = BumpCanvas.getContext('2d');

    const RoughCanvas = document.createElement('canvas');
    RoughCanvas.width = RoughCanvas.height = Size;
    const RCtx = RoughCanvas.getContext('2d');

    const Rng = CreateSeededRandom(Options.Seed || 1337);
    const Base = new THREE.Color(BaseHex);
    const R0 = Math.round(Base.r * 255);
    const G0 = Math.round(Base.g * 255);
    const B0 = Math.round(Base.b * 255);

    Ctx.fillStyle = BaseHex;
    Ctx.fillRect(0, 0, Size, Size);
    BCtx.fillStyle = 'rgb(128,128,128)';
    BCtx.fillRect(0, 0, Size, Size);
    RCtx.fillStyle = 'rgb(142,142,142)';
    RCtx.fillRect(0, 0, Size, Size);

    const StrakeRows = Options.StrakeRows || 12;
    const RowH = Size / StrakeRows;
    const PlateCols = Options.PlateCols || 4;
    const ColW = Size / PlateCols;
    const Weathering = Options.Weathering ?? 0.28;
    const RustLevel = Options.RustLevel ?? 0.24;

    // 1. Welded hull plates with subtle oil-canning curvature & tonal variation
    for (let Row = 0; Row < StrakeRows; Row++)
    {
        const OffsetX = (Row % 2) * (ColW * 0.5);
        for (let Col = -1; Col <= PlateCols; Col++)
        {
            const X = Col * ColW + OffsetX;
            const Y = Row * RowH;
            const Delta = (Rng() - 0.5) * 14 * Weathering;
            const PR = Math.min(255, Math.max(0, Math.round(R0 + Delta)));
            const PG = Math.min(255, Math.max(0, Math.round(G0 + Delta)));
            const PB = Math.min(255, Math.max(0, Math.round(B0 + Delta)));

            // Subtle plate oil-canning gradient across vertical ribs
            const PlateGrad = Ctx.createLinearGradient(X, Y, X, Y + RowH);
            PlateGrad.addColorStop(0.0, `rgba(${Math.max(0, PR - 5)},${Math.max(0, PG - 5)},${Math.max(0, PB - 4)},0.92)`);
            PlateGrad.addColorStop(0.45, `rgb(${PR},${PG},${PB})`);
            PlateGrad.addColorStop(1.0, `rgba(${Math.min(255, PR + 4)},${Math.min(255, PG + 4)},${Math.min(255, PB + 5)},0.92)`);
            Ctx.fillStyle = PlateGrad;
            Ctx.fillRect(X + 1.5, Y + 1.5, ColW - 3, RowH - 3);

            // Oil-canning vertical frame ripples in bump map
            for (let Rib = 1; Rib <= 3; Rib++)
            {
                const RibX = X + (Rib / 4) * ColW;
                const RibGrad = BCtx.createLinearGradient(RibX - 18, Y, RibX + 18, Y);
                RibGrad.addColorStop(0.0, 'rgba(128,128,128,0)');
                RibGrad.addColorStop(0.5, 'rgba(146,146,146,0.34)');
                RibGrad.addColorStop(1.0, 'rgba(128,128,128,0)');
                BCtx.fillStyle = RibGrad;
                BCtx.fillRect(RibX - 18, Y + 2, 36, RowH - 4);
            }

            // Roughness micro-variation per plate
            const RV = Math.min(230, Math.max(85, Math.round(138 + (Rng() - 0.5) * 42 * Weathering)));
            RCtx.fillStyle = `rgb(${RV},${RV},${RV})`;
            RCtx.fillRect(X + 1.5, Y + 1.5, ColW - 3, RowH - 3);

            // Fine horizontal strake weld bead + vertical butt weld
            Ctx.fillStyle = 'rgba(0,0,0,0.09)';
            Ctx.fillRect(X, Y, ColW, 1.8);
            Ctx.fillStyle = 'rgba(255,255,255,0.05)';
            Ctx.fillRect(X, Y + 1.8, ColW, 1.2);
            Ctx.fillStyle = 'rgba(0,0,0,0.06)';
            Ctx.fillRect(X, Y, 1.5, RowH);

            BCtx.fillStyle = 'rgb(160,160,160)';
            BCtx.fillRect(X, Y, ColW, 2.4);
            BCtx.fillStyle = 'rgb(108,108,108)';
            BCtx.fillRect(X, Y + 2.4, ColW, 1.2);
            BCtx.fillStyle = 'rgb(148,148,148)';
            BCtx.fillRect(X, Y, 2.0, RowH);

            // Optional rivet row along plate seams (classic riveted steel)
            if (Options.Rivets)
            {
                BCtx.fillStyle = 'rgb(184,184,184)';
                for (let RX = X + 8; RX < X + ColW - 6; RX += 16)
                {
                    BCtx.beginPath();
                    BCtx.arc(RX, Y + 6, 1.6, 0, Math.PI * 2);
                    BCtx.fill();
                }
            }
        }
    }

    // 2. Vertical salt-spray streaks & subtle scupper rust weeping
    const StreakCount = Math.round(48 * Weathering);
    for (let I = 0; I < StreakCount; I++)
    {
        const SX = Rng() * Size;
        const SY = Rng() * Size * 0.78;
        const SW = 2.0 + Rng() * 5.5;
        const SH = 35 + Rng() * 140;
        const IsRust = Rng() < RustLevel;
        const Grad = Ctx.createLinearGradient(SX, SY, SX, SY + SH);
        if (IsRust)
        {
            Grad.addColorStop(0.0, `rgba(116,56,28,${0.16 * Weathering})`);
            Grad.addColorStop(0.45, `rgba(98,48,24,${0.09 * Weathering})`);
            Grad.addColorStop(1.0, 'rgba(98,48,24,0)');
        }
        else
        {
            Grad.addColorStop(0.0, `rgba(218,228,236,${0.12 * Weathering})`);
            Grad.addColorStop(0.6, `rgba(198,210,222,${0.06 * Weathering})`);
            Grad.addColorStop(1.0, 'rgba(198,210,222,0)');
        }
        Ctx.fillStyle = Grad;
        Ctx.fillRect(SX - SW * 0.5, SY, SW, SH);

        // Weathered streaks slightly raise surface roughness
        RCtx.fillStyle = `rgba(205,205,205,${0.22 * Weathering})`;
        RCtx.fillRect(SX - SW * 0.4, SY, SW * 0.8, SH * 0.8);
    }

    // 3. Micro surface speckle for crisp close-up texture fidelity
    for (let I = 0; I < 3800; I++)
    {
        const X = Rng() * Size;
        const Y = Rng() * Size;
        const Dark = Rng() < 0.5;
        Ctx.fillStyle = Dark ? 'rgba(0,0,0,0.032)' : 'rgba(255,255,255,0.028)';
        Ctx.fillRect(X, Y, 2, 2);
    }

    const RepX = Options.RepeatX || 4;
    const RepY = Options.RepeatY || 1.5;
    return {
        ColorMap: FinalizeTexture(ColorCanvas, RepX, RepY, true),
        BumpMap: FinalizeTexture(BumpCanvas, RepX, RepY, false),
        RoughnessMap: FinalizeTexture(RoughCanvas, RepX, RepY, false)
    };
}

//------------------------------------------------------------------------------------------------------------------------
//                          ANTI-ALIASED MULTI-ZONE PAINTED HULL SHADER + MARINE WATERLINE WEATHERING
//------------------------------------------------------------------------------------------------------------------------

export function ConstructPaintedHullMaterial(Config)
{
    const Mat = new THREE.MeshStandardMaterial({
        color: '#ffffff',
        map: Config.SteelTextures.ColorMap,
        bumpMap: Config.SteelTextures.BumpMap,
        bumpScale: Config.BumpScale ?? 0.045,
        roughnessMap: Config.SteelTextures.RoughnessMap || null,
        metalness: Config.Metalness ?? 0.24,
        roughness: Config.Roughness ?? 0.48
    });

    const Uniforms = {
        uWaterlineY: { value: Config.WaterlineY ?? 0.15 },
        uBootTopH: { value: Config.BootTopH ?? 0.75 },
        uUpperBandV: { value: Config.UpperBandV ?? 1.05 },
        uMidBandMinV: { value: Config.MidBandMinV ?? 2.0 },
        uMidBandMaxV: { value: Config.MidBandMaxV ?? 2.0 },
        uLowerColor: { value: new THREE.Color(Config.LowerColor || '#7a2520') },
        uBootColor: { value: new THREE.Color(Config.BootColor || '#14181e') },
        uMainColor: { value: new THREE.Color(Config.MainColor || '#26384a') },
        uMidBandColor: { value: new THREE.Color(Config.MidBandColor || '#d49d4a') },
        uUpperColor: { value: new THREE.Color(Config.UpperColor || '#eef2f5') },
        uPinStripeColor: { value: new THREE.Color(Config.PinStripeColor || '#eef2f5') },
        uHasPinStripe: { value: Config.HasPinStripe ? 1.0 : 0.0 },
        uFoulingStrength: { value: Config.FoulingStrength ?? 0.34 }
    };

    Mat.onBeforeCompile = Shader =>
    {
        Object.assign(Shader.uniforms, Uniforms);
        Shader.vertexShader = Shader.vertexShader
            .replace('#include <common>', `#include <common>\nvarying vec3 vHullLocalPos;\nvarying float vHullSheerV;`)
            .replace('#include <begin_vertex>', `#include <begin_vertex>\nvHullLocalPos = position;\nvHullSheerV = uv.y;`);

        Shader.fragmentShader = Shader.fragmentShader
            .replace('#include <common>', `#include <common>
                uniform float uWaterlineY;
                uniform float uBootTopH;
                uniform float uUpperBandV;
                uniform float uMidBandMinV;
                uniform float uMidBandMaxV;
                uniform vec3 uLowerColor;
                uniform vec3 uBootColor;
                uniform vec3 uMainColor;
                uniform vec3 uMidBandColor;
                uniform vec3 uUpperColor;
                uniform vec3 uPinStripeColor;
                uniform float uHasPinStripe;
                uniform float uFoulingStrength;
                varying vec3 vHullLocalPos;
                varying float vHullSheerV;

                float HullHash(vec2 P) {
                    return fract(sin(dot(P, vec2(127.1, 311.7))) * 43758.5453123);
                }
                float HullNoise(vec2 P) {
                    vec2 I = floor(P);
                    vec2 F = fract(P);
                    F = F * F * (3.0 - 2.0 * F);
                    return mix(
                        mix(HullHash(I), HullHash(I + vec2(1.0, 0.0)), F.x),
                        mix(HullHash(I + vec2(0.0, 1.0)), HullHash(I + vec2(1.0, 1.0)), F.x),
                        F.y
                    );
                }
            `)
            .replace('#include <map_fragment>', `
                #include <map_fragment>
                float Y = vHullLocalPos.y;
                float V = vHullSheerV;
                float Dy = max(fwidth(Y) * 1.35, 0.02);
                float Dv = max(fwidth(V) * 1.45, 0.0025);

                // Smooth horizontal waterline anti-fouling -> boot-top -> main hull
                vec3 Paint = uLowerColor;
                float BootMask = smoothstep(uWaterlineY - Dy, uWaterlineY + Dy, Y);
                Paint = mix(Paint, uBootColor, BootMask);

                float MainMask = smoothstep(uWaterlineY + uBootTopH - Dy, uWaterlineY + uBootTopH + Dy, Y);
                Paint = mix(Paint, uMainColor, MainMask);

                // Optional crisp sheer-following middle stripe (e.g., Nelson gun-deck ochre band)
                if (uMidBandMaxV > uMidBandMinV) {
                    float MidMask = smoothstep(uMidBandMinV - Dv, uMidBandMinV + Dv, V)
                                  * (1.0 - smoothstep(uMidBandMaxV - Dv, uMidBandMaxV + Dv, V));
                    Paint = mix(Paint, uMidBandColor, MidMask * MainMask);
                }

                // Optional curved sheer-following upper band (e.g., white sheer accent)
                if (uUpperBandV < 0.999) {
                    float UpperMask = smoothstep(uUpperBandV - Dv, uUpperBandV + Dv, V);
                    Paint = mix(Paint, uUpperColor, UpperMask * MainMask);
                    if (uHasPinStripe > 0.5) {
                        float PinMask = smoothstep(uUpperBandV - 0.022 - Dv, uUpperBandV - 0.022 + Dv, V)
                                      * (1.0 - smoothstep(uUpperBandV - 0.011 - Dv, uUpperBandV - 0.011 + Dv, V));
                        Paint = mix(Paint, uPinStripeColor, PinMask * MainMask);
                    }
                }

                // Realistic marine waterline tide-line, algae grime & subtle salt-crust variation
                float WaterDist = Y - uWaterlineY;
                float ScumNoise = HullNoise(vec2(vHullLocalPos.z * 0.42, Y * 1.8));
                float TideGrime = exp(-pow((WaterDist - 0.12) / 0.52, 2.0)) * (0.45 + 0.55 * ScumNoise) * uFoulingStrength;
                Paint = mix(Paint, vec3(0.08, 0.12, 0.09), TideGrime * 0.65);

                float SaltCrust = exp(-pow((WaterDist - 0.95) / 0.85, 2.0)) * smoothstep(0.45, 0.88, ScumNoise) * uFoulingStrength;
                Paint = mix(Paint, Paint * 1.14 + vec3(0.05, 0.06, 0.07), SaltCrust * 0.35);

                // Subtle vertical weathering streaks along hull flanks
                float Streak = HullNoise(vec2(vHullLocalPos.z * 1.35, Y * 0.18));
                Paint *= (0.94 + 0.11 * Streak);

                diffuseColor.rgb *= Paint;
            `)
            .replace('#include <roughnessmap_fragment>', `
                #include <roughnessmap_fragment>
                // Glossy wet sea-spray reflection near waterline
                float WetZone = 1.0 - smoothstep(uWaterlineY - 0.25, uWaterlineY + 2.35, vHullLocalPos.y);
                roughnessFactor = mix(roughnessFactor, 0.15, WetZone * 0.78);
            `);
    };

    Mat.customProgramCacheKey = () => `PaintedHullV2_${Config.CacheKey || 'Default'}`;
    return Mat;
}

//------------------------------------------------------------------------------------------------------------------------
//                                  PROCEDURAL WINDOW BAND & MULLION GLAZING TEXTURES
//------------------------------------------------------------------------------------------------------------------------

export function ConstructWindowBandTextures(Options = {})
{
    const Width = 1024;
    const Height = 256;
    const ColorCanvas = document.createElement('canvas');
    ColorCanvas.width = Width;
    ColorCanvas.height = Height;
    const Ctx = ColorCanvas.getContext('2d');

    const EmissiveCanvas = document.createElement('canvas');
    EmissiveCanvas.width = Width;
    EmissiveCanvas.height = Height;
    const ECtx = EmissiveCanvas.getContext('2d');

    const FrameHex = Options.FrameColor || '#e9eef2';
    const GlassTop = Options.GlassTop || '#163047';
    const GlassBot = Options.GlassBot || '#0c1c2b';
    const Columns = Options.Columns || 32;
    const PadY = Options.PadY ?? 26;
    const MullionW = Options.MullionW ?? 10;
    const WarmChance = Options.WarmChance ?? 0.65;
    const Rng = CreateSeededRandom(Options.Seed || 882);

    Ctx.fillStyle = FrameHex;
    Ctx.fillRect(0, 0, Width, Height);
    ECtx.fillStyle = '#000000';
    ECtx.fillRect(0, 0, Width, Height);

    // Subtle horizontal sill molding top and bottom
    Ctx.fillStyle = 'rgba(0,0,0,0.16)';
    Ctx.fillRect(0, PadY - 7, Width, 4);
    Ctx.fillRect(0, Height - PadY + 3, Width, 4);

    const CellW = Width / Columns;
    const WinH = Height - PadY * 2;

    for (let C = 0; C < Columns; C++)
    {
        const X = C * CellW + MullionW * 0.5;
        const W = CellW - MullionW;
        if (W <= 2) continue;

        Ctx.fillStyle = '#182028';
        Ctx.fillRect(X - 2.5, PadY - 2.5, W + 5, WinH + 5);

        const Grad = Ctx.createLinearGradient(0, PadY, 0, PadY + WinH);
        Grad.addColorStop(0.0, GlassTop);
        Grad.addColorStop(0.55, GlassBot);
        Grad.addColorStop(1.0, '#071019');
        Ctx.fillStyle = Grad;
        Ctx.fillRect(X, PadY, W, WinH);

        // Diagonal specular reflection glint across pane
        Ctx.fillStyle = 'rgba(180,218,245,0.11)';
        Ctx.beginPath();
        Ctx.moveTo(X + W * 0.1, PadY);
        Ctx.lineTo(X + W * 0.45, PadY);
        Ctx.lineTo(X + W * 0.22, PadY + WinH);
        Ctx.lineTo(X, PadY + WinH);
        Ctx.closePath();
        Ctx.fill();

        // Optional horizontal transom bar inside taller windows
        if (Options.TransomBar)
        {
            Ctx.fillStyle = FrameHex;
            Ctx.fillRect(X, PadY + WinH * 0.34, W, 4);
        }

        if (Rng() < WarmChance)
        {
            const Glow = 0.42 + Rng() * 0.58;
            const EGrad = ECtx.createLinearGradient(0, PadY, 0, PadY + WinH);
            EGrad.addColorStop(0.0, `rgba(255,204,126,${Glow * 0.32})`);
            EGrad.addColorStop(0.62, `rgba(255,186,96,${Glow * 0.94})`);
            EGrad.addColorStop(1.0, `rgba(176,108,44,${Glow * 0.58})`);
            ECtx.fillStyle = EGrad;
            ECtx.fillRect(X + 1.5, PadY + 1.5, W - 3, WinH - 3);
        }
    }

    return {
        ColorMap: FinalizeTexture(ColorCanvas, Options.RepeatX || 4, 1, true),
        EmissiveMap: FinalizeTexture(EmissiveCanvas, Options.RepeatX || 4, 1, true)
    };
}

//------------------------------------------------------------------------------------------------------------------------
//                             CORRUGATED STEEL, LOUVER GRILLE & SLATTED DECK GRATING TEXTURES
//------------------------------------------------------------------------------------------------------------------------

export function ConstructCorrugatedTextures(BaseHex, Seed = 901)
{
    const Size = 512;
    const ColorCanvas = document.createElement('canvas');
    ColorCanvas.width = ColorCanvas.height = Size;
    const Ctx = ColorCanvas.getContext('2d');

    const BumpCanvas = document.createElement('canvas');
    BumpCanvas.width = BumpCanvas.height = Size;
    const BCtx = BumpCanvas.getContext('2d');

    const Base = new THREE.Color(BaseHex);
    const R0 = Math.round(Base.r * 255);
    const G0 = Math.round(Base.g * 255);
    const B0 = Math.round(Base.b * 255);
    const Rng = CreateSeededRandom(Seed);

    const Ribs = 28;
    const RibW = Size / Ribs;
    for (let I = 0; I < Ribs; I++)
    {
        const X = I * RibW;
        const CGrad = Ctx.createLinearGradient(X, 0, X + RibW, 0);
        CGrad.addColorStop(0.0, `rgb(${Math.max(0, R0 - 26)},${Math.max(0, G0 - 26)},${Math.max(0, B0 - 24)})`);
        CGrad.addColorStop(0.32, `rgb(${Math.min(255, R0 + 14)},${Math.min(255, G0 + 14)},${Math.min(255, B0 + 12)})`);
        CGrad.addColorStop(0.68, `rgb(${R0},${G0},${B0})`);
        CGrad.addColorStop(1.0, `rgb(${Math.max(0, R0 - 28)},${Math.max(0, G0 - 28)},${Math.max(0, B0 - 26)})`);
        Ctx.fillStyle = CGrad;
        Ctx.fillRect(X, 0, RibW, Size);

        const BGrad = BCtx.createLinearGradient(X, 0, X + RibW, 0);
        BGrad.addColorStop(0.0, 'rgb(52,52,52)');
        BGrad.addColorStop(0.35, 'rgb(220,220,220)');
        BGrad.addColorStop(0.65, 'rgb(212,212,212)');
        BGrad.addColorStop(1.0, 'rgb(48,48,48)');
        BCtx.fillStyle = BGrad;
        BCtx.fillRect(X, 0, RibW, Size);
    }

    // Subtle salt wear near bottom rail
    const Wear = Ctx.createLinearGradient(0, Size * 0.72, 0, Size);
    Wear.addColorStop(0, 'rgba(70,48,32,0)');
    Wear.addColorStop(1, 'rgba(65,44,28,0.28)');
    Ctx.fillStyle = Wear;
    Ctx.fillRect(0, Size * 0.72, Size, Size * 0.28);
    for (let S = 0; S < 24; S++)
    {
        Ctx.fillStyle = 'rgba(105,52,28,0.16)';
        Ctx.fillRect(Rng() * Size, Rng() * Size * 0.85, 3, 28 + Rng() * 55);
    }

    return {
        ColorMap: FinalizeTexture(ColorCanvas, 1, 1, true),
        BumpMap: FinalizeTexture(BumpCanvas, 1, 1, false)
    };
}

export function ConstructLouverGrilleTextures(BaseHex = '#3a434c')
{
    const Size = 256;
    const ColorCanvas = document.createElement('canvas');
    ColorCanvas.width = ColorCanvas.height = Size;
    const Ctx = ColorCanvas.getContext('2d');

    const BumpCanvas = document.createElement('canvas');
    BumpCanvas.width = BumpCanvas.height = Size;
    const BCtx = BumpCanvas.getContext('2d');

    Ctx.fillStyle = '#0d1116';
    Ctx.fillRect(0, 0, Size, Size);
    BCtx.fillStyle = 'rgb(22,22,22)';
    BCtx.fillRect(0, 0, Size, Size);

    const Slats = 16;
    const SH = Size / Slats;
    for (let I = 0; I < Slats; I++)
    {
        Ctx.fillStyle = BaseHex;
        Ctx.fillRect(8, I * SH + 3, Size - 16, SH * 0.56);
        Ctx.fillStyle = 'rgba(255,255,255,0.12)';
        Ctx.fillRect(8, I * SH + 3, Size - 16, 2);

        BCtx.fillStyle = 'rgb(215,215,215)';
        BCtx.fillRect(8, I * SH + 3, Size - 16, SH * 0.56);
    }
    Ctx.strokeStyle = BaseHex;
    Ctx.lineWidth = 10;
    Ctx.strokeRect(5, 5, Size - 10, Size - 10);

    return {
        ColorMap: FinalizeTexture(ColorCanvas, 1, 1, true),
        BumpMap: FinalizeTexture(BumpCanvas, 1, 1, false)
    };
}

export function ConstructGratingTextures()
{
    const Size = 256;
    const ColorCanvas = document.createElement('canvas');
    ColorCanvas.width = ColorCanvas.height = Size;
    const Ctx = ColorCanvas.getContext('2d');

    const BumpCanvas = document.createElement('canvas');
    BumpCanvas.width = BumpCanvas.height = Size;
    const BCtx = BumpCanvas.getContext('2d');

    Ctx.fillStyle = '#0f0c09';
    Ctx.fillRect(0, 0, Size, Size);
    BCtx.fillStyle = 'rgb(16,16,16)';
    BCtx.fillRect(0, 0, Size, Size);

    const Cells = 12;
    const Step = Size / Cells;
    Ctx.fillStyle = '#7c5b3b';
    BCtx.fillStyle = 'rgb(210,210,210)';
    for (let I = 0; I <= Cells; I++)
    {
        Ctx.fillRect(I * Step - 3.5, 0, 7, Size);
        Ctx.fillRect(0, I * Step - 3.5, Size, 7);
        BCtx.fillRect(I * Step - 3.5, 0, 7, Size);
        BCtx.fillRect(0, I * Step - 3.5, Size, 7);
    }

    return {
        ColorMap: FinalizeTexture(ColorCanvas, 2, 2, true),
        BumpMap: FinalizeTexture(BumpCanvas, 2, 2, false)
    };
}

export function ConstructHullStencilMaterial(Text, Options = {})
{
    const Width = Options.Width || 512;
    const Height = Options.Height || 192;
    const Canvas = document.createElement('canvas');
    Canvas.width = Width;
    Canvas.height = Height;
    const Ctx = Canvas.getContext('2d');
    Ctx.clearRect(0, 0, Width, Height);

    const FontSize = Options.FontSize || 112;
    Ctx.font = `700 ${FontSize}px "Inter", "Arial", sans-serif`;
    Ctx.textAlign = 'center';
    Ctx.textBaseline = 'middle';

    if (Options.ShadowColor)
    {
        Ctx.fillStyle = Options.ShadowColor;
        Ctx.fillText(Text, Width * 0.5 + 4, Height * 0.5 + 4);
    }
    Ctx.fillStyle = Options.Color || '#edf2f7';
    Ctx.fillText(Text, Width * 0.5, Height * 0.5);

    const Tex = new THREE.CanvasTexture(Canvas);
    Tex.colorSpace = THREE.SRGBColorSpace;
    Tex.anisotropy = 8;
    Tex.needsUpdate = true;

    return new THREE.MeshStandardMaterial({
        map: Tex,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
        roughness: 0.62,
        metalness: 0.10
    });
}

function ConstructRedEnsignTexture()
{
    const W = 512;
    const H = 256;
    const Canvas = document.createElement('canvas');
    Canvas.width = W;
    Canvas.height = H;
    const Ctx = Canvas.getContext('2d');

    // Deep wool-bunting Royal Navy crimson field
    Ctx.fillStyle = '#a81c20';
    Ctx.fillRect(0, 0, W, H);

    // Historic 1795 King's Colours Union canton (top-left quarter)
    const CW = W * 0.44;
    const CH = H * 0.50;
    Ctx.fillStyle = '#122b5c';
    Ctx.fillRect(0, 0, CW, CH);

    // St Andrew's white diagonal saltire
    Ctx.strokeStyle = '#ece8de';
    Ctx.lineWidth = 22;
    Ctx.beginPath();
    Ctx.moveTo(0, 0);
    Ctx.lineTo(CW, CH);
    Ctx.moveTo(CW, 0);
    Ctx.lineTo(0, CH);
    Ctx.stroke();

    // St George's white fimbriation + crimson cross
    Ctx.fillStyle = '#ece8de';
    Ctx.fillRect(CW * 0.5 - 18, 0, 36, CH);
    Ctx.fillRect(0, CH * 0.5 - 18, CW, 36);
    Ctx.fillStyle = '#b42024';
    Ctx.fillRect(CW * 0.5 - 11, 0, 22, CH);
    Ctx.fillRect(0, CH * 0.5 - 11, CW, 22);

    // Subtle horizontal wool bunting weave
    Ctx.fillStyle = 'rgba(0,0,0,0.06)';
    for (let Y = 0; Y < H; Y += 6) Ctx.fillRect(0, Y, W, 1.5);

    const Tex = new THREE.CanvasTexture(Canvas);
    Tex.colorSpace = THREE.SRGBColorSpace;
    Tex.anisotropy = 8;
    Tex.needsUpdate = true;
    return Tex;
}

//------------------------------------------------------------------------------------------------------------------------
//                                              CAULKED TEAK & OAK PLANKING
//------------------------------------------------------------------------------------------------------------------------

export function ConstructPlankTextures(Palette, Options = {})
{
    const Size = 512;
    const ColorCanvas = document.createElement('canvas');
    ColorCanvas.width = ColorCanvas.height = Size;
    const Ctx = ColorCanvas.getContext('2d');

    const BumpCanvas = document.createElement('canvas');
    BumpCanvas.width = BumpCanvas.height = Size;
    const BCtx = BumpCanvas.getContext('2d');

    const Rng = CreateSeededRandom(Options.Seed || 1785);
    const PlanksAcross = Options.PlanksAcross || 24;
    const PlankW = Size / PlanksAcross;
    const Horizontal = Boolean(Options.Horizontal);

    Ctx.fillStyle = Palette.Caulk;
    Ctx.fillRect(0, 0, Size, Size);
    BCtx.fillStyle = 'rgb(42,42,42)';
    BCtx.fillRect(0, 0, Size, Size);

    const ToneBase = new THREE.Color(Palette.Wood);
    const R0 = ToneBase.r * 255;
    const G0 = ToneBase.g * 255;
    const B0 = ToneBase.b * 255;

    for (let P = 0; P < PlanksAcross; P++)
    {
        const Offset = P * PlankW;
        const Butt = Rng() * Size;
        for (let Seg = 0; Seg < 2; Seg++)
        {
            const S0 = Seg === 0 ? 0 : Butt;
            const Len = Seg === 0 ? Butt - 2 : Size - Butt - 1;
            if (Len <= 2) continue;

            const Shift = (Rng() - 0.5) * 26;
            const PR = Math.min(255, Math.max(0, Math.round(R0 + Shift)));
            const PG = Math.min(255, Math.max(0, Math.round(G0 + Shift * 0.85)));
            const PB = Math.min(255, Math.max(0, Math.round(B0 + Shift * 0.65)));

            Ctx.fillStyle = `rgb(${PR},${PG},${PB})`;
            const BV = 148 + Math.round((Rng() - 0.5) * 22);
            BCtx.fillStyle = `rgb(${BV},${BV},${BV})`;

            if (Horizontal)
            {
                Ctx.fillRect(S0, Offset + 1.2, Len, PlankW - 2.4);
                BCtx.fillRect(S0, Offset + 1.5, Len, PlankW - 3.0);
                // Treenail pegs at plank butt ends
                Ctx.fillStyle = 'rgba(22,12,6,0.38)';
                Ctx.fillRect(S0 + 3, Offset + 4, 2, 2);
                Ctx.fillRect(S0 + 3, Offset + PlankW - 6, 2, 2);
                Ctx.fillStyle = 'rgba(28,16,8,0.14)';
                for (let G = 0; G < 5; G++)
                {
                    Ctx.fillRect(S0, Offset + 2 + Rng() * (PlankW - 4.5), Len, 0.9);
                }
            }
            else
            {
                Ctx.fillRect(Offset + 1.2, S0, PlankW - 2.4, Len);
                BCtx.fillRect(Offset + 1.5, S0, PlankW - 3.0, Len);
                Ctx.fillStyle = 'rgba(28,16,8,0.14)';
                for (let G = 0; G < 5; G++)
                {
                    Ctx.fillRect(Offset + 2 + Rng() * (PlankW - 4.5), S0, 0.9, Len);
                }
            }
        }
    }

    return {
        ColorMap: FinalizeTexture(ColorCanvas, Options.RepeatX || 1, Options.RepeatY || 1, true),
        BumpMap: FinalizeTexture(BumpCanvas, Options.RepeatX || 1, Options.RepeatY || 1, false)
    };
}

//------------------------------------------------------------------------------------------------------------------------
//                                              STITCHED CANVAS SAILCLOTH
//------------------------------------------------------------------------------------------------------------------------

export function ConstructSailclothTextures()
{
    const Size = 512;
    const ColorCanvas = document.createElement('canvas');
    ColorCanvas.width = ColorCanvas.height = Size;
    const Ctx = ColorCanvas.getContext('2d');

    const BumpCanvas = document.createElement('canvas');
    BumpCanvas.width = BumpCanvas.height = Size;
    const BCtx = BumpCanvas.getContext('2d');

    const Rng = CreateSeededRandom(1798);
    Ctx.fillStyle = '#ece2cd';
    Ctx.fillRect(0, 0, Size, Size);
    BCtx.fillStyle = 'rgb(128,128,128)';
    BCtx.fillRect(0, 0, Size, Size);

    // Subtle flax weave texture
    const Panels = 12;
    const PW = Size / Panels;
    for (let P = 0; P < Panels; P++)
    {
        const Shift = Math.round((Rng() - 0.5) * 10);
        Ctx.fillStyle = `rgb(${236 + Shift},${225 + Shift},${204 + Shift})`;
        Ctx.fillRect(P * PW + 1, 0, PW - 2, Size);

        Ctx.fillStyle = 'rgba(122,104,78,0.34)';
        Ctx.fillRect(P * PW, 0, 2.0, Size);
        BCtx.fillStyle = 'rgb(168,168,168)';
        BCtx.fillRect(P * PW, 0, 2.4, Size);
    }

    // Reef bands & hanging reef-point tie knots
    for (const ReefY of [Size * 0.25, Size * 0.50, Size * 0.74])
    {
        Ctx.fillStyle = 'rgba(146,128,98,0.34)';
        Ctx.fillRect(0, ReefY, Size, 5.5);
        BCtx.fillStyle = 'rgb(164,164,164)';
        BCtx.fillRect(0, ReefY, Size, 5.5);

        Ctx.fillStyle = 'rgba(92,74,52,0.55)';
        for (let K = 16; K < Size; K += 26)
        {
            Ctx.fillRect(K, ReefY + 3, 2.2, 13);
            BCtx.fillRect(K, ReefY + 3, 2.4, 13);
        }
    }

    // Reinforced perimeter bolt-rope hem
    Ctx.strokeStyle = 'rgba(110,92,66,0.45)';
    Ctx.lineWidth = 8;
    Ctx.strokeRect(4, 4, Size - 8, Size - 8);

    return {
        ColorMap: FinalizeTexture(ColorCanvas, 1, 1, true),
        BumpMap: FinalizeTexture(BumpCanvas, 1, 1, false)
    };
}

//------------------------------------------------------------------------------------------------------------------------
//                                      1024x1024 CAP-437 / NATO HELIDECK TEXTURES
//------------------------------------------------------------------------------------------------------------------------

export function ConstructHelideckTexture(Options = {})
{
    const Size = 1024;
    const Canvas = document.createElement('canvas');
    Canvas.width = Canvas.height = Size;
    const Ctx = Canvas.getContext('2d');

    Ctx.fillStyle = Options.DeckColor || '#2d3740';
    Ctx.fillRect(0, 0, Size, Size);

    const Rng = CreateSeededRandom(Options.Seed || 2026);
    for (let I = 0; I < 8500; I++)
    {
        const X = Rng() * Size;
        const Y = Rng() * Size;
        const Shade = 36 + Math.round(Rng() * 34);
        Ctx.fillStyle = `rgb(${Shade},${Shade + 4},${Shade + 8})`;
        Ctx.fillRect(X, Y, 2.5, 2.5);
    }

    const CX = Size * 0.5;
    const CY = Size * 0.5;

    // Subtle tire scuff wear around touchdown zone
    const ScuffGrad = Ctx.createRadialGradient(CX, CY, Size * 0.08, CX, CY, Size * 0.34);
    ScuffGrad.addColorStop(0.0, 'rgba(18,22,26,0.34)');
    ScuffGrad.addColorStop(0.7, 'rgba(20,24,28,0.16)');
    ScuffGrad.addColorStop(1.0, 'rgba(20,24,28,0)');
    Ctx.fillStyle = ScuffGrad;
    Ctx.fillRect(0, 0, Size, Size);

    // Outer deck safety border ring
    Ctx.strokeStyle = '#d9e3ec';
    Ctx.lineWidth = 8;
    Ctx.beginPath();
    Ctx.arc(CX, CY, Size * 0.46, 0, Math.PI * 2);
    Ctx.stroke();

    // Yellow CAP-437 Touchdown / Positioning Marking (TD/PM) circle
    Ctx.strokeStyle = Options.RingColor || '#f2c138';
    Ctx.lineWidth = 26;
    Ctx.beginPath();
    Ctx.arc(CX, CY, Size * 0.38, 0, Math.PI * 2);
    Ctx.stroke();

    // Inner dashed tie-down ring
    Ctx.save();
    Ctx.setLineDash([18, 16]);
    Ctx.strokeStyle = '#e7edf2';
    Ctx.lineWidth = 8;
    Ctx.beginPath();
    Ctx.arc(CX, CY, Size * 0.27, 0, Math.PI * 2);
    Ctx.stroke();
    Ctx.restore();

    // Crisp white H
    Ctx.fillStyle = '#f2f6fa';
    Ctx.fillRect(CX - 92, CY - 134, 40, 268);
    Ctx.fillRect(CX + 52, CY - 134, 40, 268);
    Ctx.fillRect(CX - 56, CY - 22, 112, 44);

    // Weight & D-value stencils ("15t" / "16")
    Ctx.fillStyle = '#f2f6fa';
    Ctx.font = '700 44px "Arial", sans-serif';
    Ctx.textAlign = 'center';
    Ctx.textBaseline = 'middle';
    Ctx.fillText(Options.WeightLabel || '15t', CX, Size * 0.14);
    Ctx.fillText(Options.DLabel || '16', CX, Size * 0.86);

    if (Options.NavalLineup)
    {
        // NATO lineup center stripe + red/white stern danger chevrons
        Ctx.fillStyle = '#f2c138';
        Ctx.fillRect(CX - 10, Size * 0.72, 20, Size * 0.28);
        Ctx.fillStyle = '#e7edf2';
        Ctx.fillRect(Size * 0.08, Size * 0.06, Size * 0.84, 14);
        Ctx.fillStyle = '#c8342b';
        for (let X = Size * 0.08; X < Size * 0.88; X += 68)
        {
            Ctx.fillRect(X, Size * 0.94, 34, 18);
        }
    }

    const Tex = new THREE.CanvasTexture(Canvas);
    Tex.colorSpace = THREE.SRGBColorSpace;
    Tex.anisotropy = 8;
    Tex.needsUpdate = true;
    return Tex;
}

//------------------------------------------------------------------------------------------------------------------------
//                                           SHARED MATERIAL REPOSITORY
//------------------------------------------------------------------------------------------------------------------------

export function ConstructVesselMaterialSet()
{
    const SubtleSteelBase = ConstructSteelHullTextures('#f5f7f9', { Seed: 101, Weathering: 0.34, RustLevel: 0.22, RepeatX: 5, RepeatY: 1.5 });
    const RivetedSteelBase = ConstructSteelHullTextures('#f2f5f8', { Seed: 205, Weathering: 0.38, RustLevel: 0.28, Rivets: true, RepeatX: 6, RepeatY: 1.6 });
    const HorizontalOakBase = ConstructPlankTextures({ Wood: '#e8e0d4', Caulk: '#524030' }, { Seed: 601, PlanksAcross: 20, Horizontal: true, RepeatX: 4, RepeatY: 1.3 });
    const WhiteSuperTex = ConstructSteelHullTextures('#eef2f6', { Seed: 401, StrakeRows: 5, PlateCols: 3, Weathering: 0.16, RustLevel: 0.08, RepeatX: 3, RepeatY: 0.8 });
    const StealthSuperTex = ConstructSteelHullTextures('#adb8c2', { Seed: 302, StrakeRows: 4, PlateCols: 2, Weathering: 0.14, RustLevel: 0.06, RepeatX: 2.2, RepeatY: 0.55 });
    const TeakDeck = ConstructPlankTextures({ Wood: '#a4835c', Caulk: '#251c15' }, { Seed: 501, PlanksAcross: 28, RepeatX: 1, RepeatY: 1 });
    const AgedOak = ConstructPlankTextures({ Wood: '#563923', Caulk: '#1a1009' }, { Seed: 605, PlanksAcross: 18, Horizontal: true });
    const SailCloth = ConstructSailclothTextures();
    const PolarHeli = ConstructHelideckTexture({ DeckColor: '#2c3d48', RingColor: '#f3be36', WeightLabel: '14.5t', DLabel: '16', Seed: 701 });
    const NavalHeli = ConstructHelideckTexture({ DeckColor: '#3f4852', RingColor: '#eef3f8', WeightLabel: '12t', DLabel: '18', NavalLineup: true, Seed: 702 });

    const LinerPromenadeWin = ConstructWindowBandTextures({ FrameColor: '#edf2f6', Columns: 44, MullionW: 8, PadY: 20, WarmChance: 0.74, TransomBar: true, RepeatX: 2, Seed: 810 });
    const PolarCabinWin = ConstructWindowBandTextures({ FrameColor: '#edf2f6', Columns: 26, MullionW: 14, PadY: 38, WarmChance: 0.64, RepeatX: 2, Seed: 820 });
    const BridgeMullionWin = ConstructWindowBandTextures({ FrameColor: '#1b2632', GlassTop: '#1c3e58', GlassBot: '#0f2030', Columns: 22, MullionW: 8, PadY: 10, WarmChance: 0.28, RepeatX: 2, Seed: 830 });

    const CorrYellow = ConstructCorrugatedTextures('#dca328', 911);
    const CorrOrange = ConstructCorrugatedTextures('#d85024', 912);
    const CorrBlue = ConstructCorrugatedTextures('#1b5b96', 913);
    const LouverTex = ConstructLouverGrilleTextures('#4b5661');
    const GrateTex = ConstructGratingTextures();

    const Materials = {
        // Anti-Aliased Multi-Zone Painted Hulls with Waterline Weathering
        FrigateHullPainted: ConstructPaintedHullMaterial({
            SteelTextures: HorizontalOakBase,
            WaterlineY: 0.45,
            BootTopH: 0.42,
            MidBandMinV: 0.68,
            MidBandMaxV: 0.85,
            LowerColor: '#486e5c',
            BootColor: '#1c1814',
            MainColor: '#6b472b',
            MidBandColor: '#d9a44b',
            Metalness: 0.08,
            Roughness: 0.70,
            BumpScale: 0.075,
            FoulingStrength: 0.42,
            CacheKey: 'FrigateOak'
        }),
        LinerHullPainted: ConstructPaintedHullMaterial({
            SteelTextures: RivetedSteelBase,
            WaterlineY: 0.15,
            BootTopH: 0.85,
            UpperBandV: 0.855,
            HasPinStripe: true,
            PinStripeColor: '#e6be6c',
            LowerColor: '#8d2420',
            BootColor: '#9b2a25',
            MainColor: '#171d24',
            UpperColor: '#f1f4f7',
            Metalness: 0.24,
            Roughness: 0.44,
            BumpScale: 0.048,
            FoulingStrength: 0.36,
            CacheKey: 'LinerRiveted'
        }),
        PolarHullPainted: ConstructPaintedHullMaterial({
            SteelTextures: SubtleSteelBase,
            WaterlineY: 0.15,
            BootTopH: 1.75,
            UpperBandV: 0.77,
            LowerColor: '#7a221d',
            BootColor: '#d9481f',
            MainColor: '#0e4c8a',
            UpperColor: '#eef3f7',
            Metalness: 0.24,
            Roughness: 0.42,
            BumpScale: 0.038,
            FoulingStrength: 0.30,
            CacheKey: 'PolarCobalt'
        }),
        StealthHullPainted: ConstructPaintedHullMaterial({
            SteelTextures: SubtleSteelBase,
            WaterlineY: 0.15,
            BootTopH: 0.65,
            LowerColor: '#742522',
            BootColor: '#242b33',
            MainColor: '#99a6b3',
            Metalness: 0.20,
            Roughness: 0.56,
            BumpScale: 0.034,
            FoulingStrength: 0.28,
            CacheKey: 'StealthHazeGrey'
        }),

        // Structural Hull & Deckhouse Accents
        AntiFoulingRed: new THREE.MeshStandardMaterial({ color: '#862520', metalness: 0.14, roughness: 0.56 }),
        BootTopDark: new THREE.MeshStandardMaterial({ color: '#1b2128', metalness: 0.26, roughness: 0.48 }),
        WhiteSuperstructure: new THREE.MeshStandardMaterial({
            map: WhiteSuperTex.ColorMap,
            bumpMap: WhiteSuperTex.BumpMap,
            bumpScale: 0.025,
            roughnessMap: WhiteSuperTex.RoughnessMap,
            metalness: 0.12,
            roughness: 0.42
        }),
        PolarBlueHull: new THREE.MeshStandardMaterial({ color: '#0f4f8e', metalness: 0.22, roughness: 0.44 }),
        StealthHullGrey: new THREE.MeshStandardMaterial({
            map: StealthSuperTex.ColorMap,
            bumpMap: StealthSuperTex.BumpMap,
            bumpScale: 0.009,
            roughnessMap: StealthSuperTex.RoughnessMap,
            metalness: 0.20,
            roughness: 0.56
        }),
        StealthSuperGrey: new THREE.MeshStandardMaterial({
            map: StealthSuperTex.ColorMap,
            bumpMap: StealthSuperTex.BumpMap,
            bumpScale: 0.007,
            roughnessMap: StealthSuperTex.RoughnessMap,
            metalness: 0.18,
            roughness: 0.58
        }),
        StealthFacetedGrey: new THREE.MeshStandardMaterial({
            color: '#a3b0bc',
            metalness: 0.18,
            roughness: 0.56,
            flatShading: true
        }),
        FrigateOakHull: new THREE.MeshStandardMaterial({
            map: AgedOak.ColorMap,
            bumpMap: AgedOak.BumpMap,
            bumpScale: 0.068,
            metalness: 0.05,
            roughness: 0.72
        }),
        GunportCrimson: new THREE.MeshStandardMaterial({ color: '#7a201b', metalness: 0.06, roughness: 0.66 }),
        DeckGrating: new THREE.MeshStandardMaterial({
            map: GrateTex.ColorMap,
            bumpMap: GrateTex.BumpMap,
            bumpScale: 0.075,
            metalness: 0.05,
            roughness: 0.74
        }),

        // Decks & Surfaces
        TeakDeck: new THREE.MeshStandardMaterial({
            map: TeakDeck.ColorMap,
            bumpMap: TeakDeck.BumpMap,
            bumpScale: 0.048,
            metalness: 0.04,
            roughness: 0.64
        }),
        NonSkidDeckGrey: new THREE.MeshStandardMaterial({ color: '#39434d', metalness: 0.14, roughness: 0.80 }),
        PolarHelideck: new THREE.MeshStandardMaterial({ map: PolarHeli, metalness: 0.12, roughness: 0.70 }),
        NavalHelideck: new THREE.MeshStandardMaterial({ map: NavalHeli, metalness: 0.12, roughness: 0.72 }),

        // Superstructure Glazing & Warm Cabins
        BridgeGlass: new THREE.MeshStandardMaterial({
            map: BridgeMullionWin.ColorMap,
            emissive: new THREE.Color('#ffbd6b'),
            emissiveMap: BridgeMullionWin.EmissiveMap,
            emissiveIntensity: 0.42,
            metalness: 0.76,
            roughness: 0.14
        }),
        LinerPromenadeGlass: new THREE.MeshStandardMaterial({
            map: LinerPromenadeWin.ColorMap,
            emissive: new THREE.Color('#ffbf69'),
            emissiveMap: LinerPromenadeWin.EmissiveMap,
            emissiveIntensity: 1.05,
            metalness: 0.54,
            roughness: 0.22
        }),
        PolarCabinGlass: new THREE.MeshStandardMaterial({
            map: PolarCabinWin.ColorMap,
            emissive: new THREE.Color('#ffbf69'),
            emissiveMap: PolarCabinWin.EmissiveMap,
            emissiveIntensity: 0.90,
            metalness: 0.54,
            roughness: 0.22
        }),
        WarmCabinGlass: new THREE.MeshStandardMaterial({
            color: '#2c2219',
            emissive: new THREE.Color('#ffba66'),
            emissiveIntensity: 1.25,
            metalness: 0.35,
            roughness: 0.20
        }),

        // Signature Marine Hardware, Corrugated Labs, Louvers & Aircraft
        FunnelCrimson: new THREE.MeshStandardMaterial({ color: '#cb2d24', metalness: 0.18, roughness: 0.38 }),
        FunnelBlackCrown: new THREE.MeshStandardMaterial({ color: '#171b20', metalness: 0.36, roughness: 0.54 }),
        SafetyOrange: new THREE.MeshStandardMaterial({ color: '#e65822', metalness: 0.16, roughness: 0.38 }),
        LabContainerYellow: new THREE.MeshStandardMaterial({
            map: CorrYellow.ColorMap,
            bumpMap: CorrYellow.BumpMap,
            bumpScale: 0.065,
            metalness: 0.28,
            roughness: 0.48
        }),
        LabContainerOrange: new THREE.MeshStandardMaterial({
            map: CorrOrange.ColorMap,
            bumpMap: CorrOrange.BumpMap,
            bumpScale: 0.065,
            metalness: 0.28,
            roughness: 0.48
        }),
        LabContainerBlue: new THREE.MeshStandardMaterial({
            map: CorrBlue.ColorMap,
            bumpMap: CorrBlue.BumpMap,
            bumpScale: 0.065,
            metalness: 0.28,
            roughness: 0.48
        }),
        SubmersibleYellow: new THREE.MeshStandardMaterial({ color: '#f3be24', metalness: 0.24, roughness: 0.30 }),
        RadarLouver: new THREE.MeshStandardMaterial({
            map: LouverTex.ColorMap,
            bumpMap: LouverTex.BumpMap,
            bumpScale: 0.08,
            metalness: 0.32,
            roughness: 0.58
        }),
        WeatheredCanvas: new THREE.MeshStandardMaterial({ color: '#c8beaa', metalness: 0.02, roughness: 0.86 }),
        EnsignCrimson: new THREE.MeshStandardMaterial({ map: ConstructRedEnsignTexture(), metalness: 0.04, roughness: 0.74, side: THREE.DoubleSide }),
        RadomeWhite: new THREE.MeshStandardMaterial({ color: '#f2f5f8', metalness: 0.08, roughness: 0.26 }),
        PhasedArrayPanel: new THREE.MeshStandardMaterial({ color: '#3b444f', metalness: 0.44, roughness: 0.32 }),
        HeliOliveGrey: new THREE.MeshStandardMaterial({ color: '#5f6b75', metalness: 0.24, roughness: 0.44 }),
        HeliCanopyGlass: new THREE.MeshStandardMaterial({ color: '#112233', metalness: 0.86, roughness: 0.10 }),
        NavalBrass: new THREE.MeshStandardMaterial({ color: '#d4ab53', metalness: 0.88, roughness: 0.24 }),
        ChromePiston: new THREE.MeshStandardMaterial({ color: '#e6edf4', metalness: 0.96, roughness: 0.11 }),
        BlackenedIron: new THREE.MeshStandardMaterial({ color: '#242930', metalness: 0.76, roughness: 0.40 }),
        StainlessRail: new THREE.MeshStandardMaterial({ color: '#d5dee6', metalness: 0.86, roughness: 0.24 }),
        CableSteel: new THREE.MeshStandardMaterial({ color: '#56616c', metalness: 0.78, roughness: 0.36 }),
        SparTimber: new THREE.MeshStandardMaterial({ color: '#8f6438', metalness: 0.04, roughness: 0.62 }),
        TarredRigging: new THREE.MeshStandardMaterial({ color: '#1f1914', metalness: 0.05, roughness: 0.88 }),
        CanvasSail: new THREE.MeshStandardMaterial({
            map: SailCloth.ColorMap,
            bumpMap: SailCloth.BumpMap,
            bumpScale: 0.036,
            metalness: 0.02,
            roughness: 0.80,
            side: THREE.DoubleSide
        }),

        // Hull Stencil Decals
        StencilF114: ConstructHullStencilMaterial('F114', { Color: '#eef4fa', ShadowColor: 'rgba(18,24,30,0.45)', FontSize: 128 }),
        StencilBorealis: ConstructHullStencilMaterial('RV BOREALIS', { Color: '#f0f5fa', FontSize: 72, Width: 768 }),
        StencilMeridian: ConstructHullStencilMaterial('SS MERIDIAN', { Color: '#e8c46b', FontSize: 68, Width: 768 }),

        // Emissive Navigation & Aviation Deck Lights
        NavRed: new THREE.MeshStandardMaterial({ color: '#ff3030', emissive: '#ff2020', emissiveIntensity: 3.0 }),
        NavGreen: new THREE.MeshStandardMaterial({ color: '#20ee70', emissive: '#10d85c', emissiveIntensity: 3.0 }),
        NavWhite: new THREE.MeshStandardMaterial({ color: '#fff8e5', emissive: '#ffefc2', emissiveIntensity: 3.2 }),
        NavAmber: new THREE.MeshStandardMaterial({ color: '#ffbe38', emissive: '#ffaa18', emissiveIntensity: 2.8 })
    };

    Materials.CabinGlowMaterials = [
        Materials.WarmCabinGlass,
        Materials.LinerPromenadeGlass,
        Materials.PolarCabinGlass,
        Materials.BridgeGlass
    ];

    return Materials;
}
