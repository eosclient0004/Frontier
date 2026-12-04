/*============================================================================================================================================
                                                            VESSELMATERIALS.JS
============================================================================================================================================*/
// 🧩 Realistic procedural PBR marine textures, mullioned bridge/promenade window bands, and anti-aliased multi-zone hull livery shaders.

import * as THREE from '../ParticleEditor/Vendor/three.esm.min.js';

function CreateSeededRandom(SeedStart)
{
    let Current = SeedStart >>> 0;
    return () =>
    {
        Current = (Math.imul(Current, 1664525) + 1013904223) >>> 0;
        return Current / 4294967296;
    };
}

function FinalizeTexture(Canvas, RepeatX, RepeatY, IsColor = true)
{
    const Tex = new THREE.CanvasTexture(Canvas);
    Tex.wrapS = THREE.RepeatWrapping;
    Tex.wrapT = THREE.RepeatWrapping;
    Tex.repeat.set(RepeatX, RepeatY);
    Tex.anisotropy = 8;
    Tex.colorSpace = IsColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    Tex.needsUpdate = true;
    return Tex;
}

//------------------------------------------------------------------------------------------------------------------------
//                                        SUBTLE WELDED STEEL HULL PLATING (ZERO BRICKS)
//------------------------------------------------------------------------------------------------------------------------

export function ConstructSteelHullTextures(BaseHex, Options = {})
{
    const Size = 512;
    const ColorCanvas = document.createElement('canvas');
    ColorCanvas.width = ColorCanvas.height = Size;
    const Ctx = ColorCanvas.getContext('2d');

    const BumpCanvas = document.createElement('canvas');
    BumpCanvas.width = BumpCanvas.height = Size;
    const BCtx = BumpCanvas.getContext('2d');

    const Rng = CreateSeededRandom(Options.Seed || 1936);
    const BaseColor = new THREE.Color(BaseHex);
    const R0 = Math.round(BaseColor.r * 255);
    const G0 = Math.round(BaseColor.g * 255);
    const B0 = Math.round(BaseColor.b * 255);

    Ctx.fillStyle = `rgb(${R0},${G0},${B0})`;
    Ctx.fillRect(0, 0, Size, Size);
    BCtx.fillStyle = 'rgb(128,128,128)';
    BCtx.fillRect(0, 0, Size, Size);

    // Long horizontal steel hull strakes with ultra-subtle weld seams (realistic maritime paint)
    const Strakes = Options.Strakes || 8;
    const StrakeH = Size / Strakes;
    for (let R = 0; R < Strakes; R++)
    {
        const Y = R * StrakeH;
        const Shift = Math.round((Rng() - 0.5) * 6);
        Ctx.fillStyle = `rgb(${Math.min(255, Math.max(0, R0 + Shift))},${Math.min(255, Math.max(0, G0 + Shift))},${Math.min(255, Math.max(0, B0 + Shift))})`;
        Ctx.fillRect(0, Y, Size, StrakeH);

        // Very faint horizontal weld seam
        Ctx.fillStyle = 'rgba(0,0,0,0.065)';
        Ctx.fillRect(0, Y, Size, 1.2);
        BCtx.fillStyle = 'rgb(112,112,112)';
        BCtx.fillRect(0, Y, Size, 1.5);

        // Soft vertical plate butt joints spaced widely (3 per tile)
        const ButtOffset = (R % 2) * (Size / 6);
        for (let C = 0; C < 3; C++)
        {
            const X = (C * (Size / 3) + ButtOffset) % Size;
            Ctx.fillStyle = 'rgba(0,0,0,0.045)';
            Ctx.fillRect(X, Y, 1.0, StrakeH);
            BCtx.fillStyle = 'rgb(118,118,118)';
            BCtx.fillRect(X, Y, 1.2, StrakeH);
        }

        // Subtle steel oil-canning wave bump
        const OilGrad = BCtx.createLinearGradient(0, Y, 0, Y + StrakeH);
        OilGrad.addColorStop(0.0, 'rgba(122,122,122,0.45)');
        OilGrad.addColorStop(0.5, 'rgba(135,135,135,0.45)');
        OilGrad.addColorStop(1.0, 'rgba(122,122,122,0.45)');
        BCtx.fillStyle = OilGrad;
        BCtx.fillRect(0, Y + 2, Size, StrakeH - 4);
    }

    // Subtle vertical salt mist & scupper rust weathering streaks
    const Weathering = Options.Weathering ?? 0.25;
    for (let S = 0; S < Math.round(55 * Weathering); S++)
    {
        const SX = Rng() * Size;
        const SY = Rng() * Size * 0.5;
        const Len = 60 + Rng() * 220;
        const W = 1.5 + Rng() * 4.5;
        const IsRust = Rng() < (Options.RustChance ?? 0.28);
        const Grad = Ctx.createLinearGradient(SX, SY, SX, SY + Len);
        if (IsRust)
        {
            Grad.addColorStop(0, `rgba(128,62,28,${0.14 * Weathering})`);
            Grad.addColorStop(1, 'rgba(128,62,28,0)');
        }
        else
        {
            Grad.addColorStop(0, `rgba(220,232,240,${0.09 * Weathering})`);
            Grad.addColorStop(1, 'rgba(220,232,240,0)');
        }
        Ctx.fillStyle = Grad;
        Ctx.fillRect(SX, SY, W, Len);
    }

    return {
        ColorMap: FinalizeTexture(ColorCanvas, Options.RepeatX || 4, Options.RepeatY || 1.5, true),
        BumpMap: FinalizeTexture(BumpCanvas, Options.RepeatX || 4, Options.RepeatY || 1.5, false)
    };
}

//------------------------------------------------------------------------------------------------------------------------
//                                  ANTI-ALIASED MULTI-ZONE HULL LIVERY SHADER MATERIAL
//------------------------------------------------------------------------------------------------------------------------

export function ConstructPaintedHullMaterial(Options)
{
    const Tex = Options.SteelTextures || ConstructSteelHullTextures('#ffffff', { Seed: Options.Seed || 111, Weathering: Options.Weathering ?? 0.25, RepeatX: Options.RepeatX || 5, RepeatY: Options.RepeatY || 1.6 });

    const Mat = new THREE.MeshStandardMaterial({
        map: Tex.ColorMap,
        bumpMap: Tex.BumpMap,
        bumpScale: Options.BumpScale ?? 0.032,
        roughness: Options.Roughness ?? 0.44,
        metalness: Options.Metalness ?? 0.22
    });

    const Uniforms = {
        uWaterlineY: { value: Options.WaterlineY ?? 0.15 },
        uBootTopH: { value: Options.BootTopH ?? 0.75 },
        uSheerStripeStart: { value: Options.SheerStripeStart ?? 2.0 }, // V fraction in [0..1]; >1 disables sheer band
        uMidBandMinV: { value: Options.MidBandMinV ?? 2.0 },
        uMidBandMaxV: { value: Options.MidBandMaxV ?? 2.0 },
        uLowerColor: { value: new THREE.Color(Options.LowerColor || '#74251e') },
        uBootColor: { value: new THREE.Color(Options.BootColor || '#1b222a') },
        uUpperColor: { value: new THREE.Color(Options.UpperColor || '#263442') },
        uSheerColor: { value: new THREE.Color(Options.SheerColor || '#e9eef2') },
        uMidBandColor: { value: new THREE.Color(Options.MidBandColor || '#a87d3c') }
    };

    Mat.userData.HullUniforms = Uniforms;
    Mat.onBeforeCompile = Shader =>
    {
        Object.assign(Shader.uniforms, Uniforms);
        Shader.vertexShader = Shader.vertexShader
            .replace(
                '#include <common>',
                `#include <common>
                varying float vHullLocalY;
                varying float vHullSheerV;`
            )
            .replace(
                '#include <begin_vertex>',
                `#include <begin_vertex>
                vHullLocalY = position.y;
                vHullSheerV = uv.y;`
            );

        Shader.fragmentShader = Shader.fragmentShader
            .replace(
                '#include <common>',
                `#include <common>
                uniform float uWaterlineY;
                uniform float uBootTopH;
                uniform float uSheerStripeStart;
                uniform float uMidBandMinV;
                uniform float uMidBandMaxV;
                uniform vec3 uLowerColor;
                uniform vec3 uBootColor;
                uniform vec3 uUpperColor;
                uniform vec3 uSheerColor;
                uniform vec3 uMidBandColor;
                varying float vHullLocalY;
                varying float vHullSheerV;`
            )
            .replace(
                '#include <map_fragment>',
                `#include <map_fragment>
                float EdgeY = max(0.035, fwidth(vHullLocalY) * 1.4);
                float EdgeV = max(0.004, fwidth(vHullSheerV) * 1.4);

                float AboveWater = smoothstep(uWaterlineY - EdgeY, uWaterlineY + EdgeY, vHullLocalY);
                float AboveBoot = smoothstep(uWaterlineY + uBootTopH - EdgeY, uWaterlineY + uBootTopH + EdgeY, vHullLocalY);

                vec3 PaintCol = mix(uLowerColor, uBootColor, AboveWater);
                PaintCol = mix(PaintCol, uUpperColor, AboveBoot);

                // Optional smooth gun-deck ochre band following exact hull sheer V coordinate
                if (uMidBandMinV < 1.5) {
                    float InMid = smoothstep(uMidBandMinV - EdgeV, uMidBandMinV + EdgeV, vHullSheerV)
                                * (1.0 - smoothstep(uMidBandMaxV - EdgeV, uMidBandMaxV + EdgeV, vHullSheerV));
                    PaintCol = mix(PaintCol, uMidBandColor, InMid * AboveBoot);
                }

                // Optional crisp upper sheer accent stripe following exact curved sheer line!
                if (uSheerStripeStart < 1.5) {
                    float InSheer = smoothstep(uSheerStripeStart - EdgeV, uSheerStripeStart + EdgeV, vHullSheerV);
                    PaintCol = mix(PaintCol, uSheerColor, InSheer * AboveBoot);
                }

                // Realistic dark wet sheen & marine salt edge right along the waterline
                float WetZone = 1.0 - smoothstep(uWaterlineY - 0.1, uWaterlineY + 0.95, vHullLocalY);
                PaintCol *= mix(1.0, 0.84, WetZone * 0.65);

                diffuseColor.rgb *= PaintCol;`
            )
            .replace(
                '#include <roughnessmap_fragment>',
                `#include <roughnessmap_fragment>
                float WetRoughZone = 1.0 - smoothstep(uWaterlineY - 0.1, uWaterlineY + 1.1, vHullLocalY);
                roughnessFactor = mix(roughnessFactor, 0.14, WetRoughZone * 0.75);`
            );
    };

    return Mat;
}

//------------------------------------------------------------------------------------------------------------------------
//                                  MULLIONED BRIDGE & PROMENADE WINDOW BAND TEXTURES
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

    const FrameHex = Options.FrameColor || '#dde4ea';
    const GlassTop = Options.GlassTop || '#132738';
    const GlassBot = Options.GlassBot || '#0c1824';
    const Columns = Options.Columns || 28;
    const PadY = Options.PadY ?? 26;
    const MullionW = Options.MullionW ?? 10;
    const WarmChance = Options.WarmChance ?? 0.65;
    const Rng = CreateSeededRandom(Options.Seed || 882);

    Ctx.fillStyle = FrameHex;
    Ctx.fillRect(0, 0, Width, Height);
    ECtx.fillStyle = '#000000';
    ECtx.fillRect(0, 0, Width, Height);

    const CellW = Width / Columns;
    const WinH = Height - PadY * 2;

    for (let C = 0; C < Columns; C++)
    {
        const X = C * CellW + MullionW * 0.5;
        const W = CellW - MullionW;
        if (W <= 2) continue;

        // Dark recessed window bezel
        Ctx.fillStyle = '#1b2229';
        Ctx.fillRect(X - 2, PadY - 2, W + 4, WinH + 4);

        const Grad = Ctx.createLinearGradient(0, PadY, 0, PadY + WinH);
        Grad.addColorStop(0, GlassTop);
        Grad.addColorStop(1, GlassBot);
        Ctx.fillStyle = Grad;
        Ctx.fillRect(X, PadY, W, WinH);

        // Subtle interior warm lamp glow in selected lit cabins/lounges
        if (Rng() < WarmChance)
        {
            const Glow = 0.45 + Rng() * 0.55;
            const EGrad = ECtx.createLinearGradient(0, PadY, 0, PadY + WinH);
            EGrad.addColorStop(0.0, `rgba(255,198,118,${Glow * 0.35})`);
            EGrad.addColorStop(0.65, `rgba(255,184,92,${Glow * 0.92})`);
            EGrad.addColorStop(1.0, `rgba(180,112,48,${Glow * 0.55})`);
            ECtx.fillStyle = EGrad;
            ECtx.fillRect(X + 1, PadY + 1, W - 2, WinH - 2);
        }
    }

    return {
        ColorMap: FinalizeTexture(ColorCanvas, Options.RepeatX || 4, 1, true),
        EmissiveMap: FinalizeTexture(EmissiveCanvas, Options.RepeatX || 4, 1, true)
    };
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

            const Shift = (Rng() - 0.5) * 24;
            const PR = Math.min(255, Math.max(0, Math.round(R0 + Shift)));
            const PG = Math.min(255, Math.max(0, Math.round(G0 + Shift * 0.85)));
            const PB = Math.min(255, Math.max(0, Math.round(B0 + Shift * 0.65)));

            Ctx.fillStyle = `rgb(${PR},${PG},${PB})`;
            const BV = 146 + Math.round((Rng() - 0.5) * 20);
            BCtx.fillStyle = `rgb(${BV},${BV},${BV})`;

            if (Horizontal)
            {
                Ctx.fillRect(S0, Offset + 1.2, Len, PlankW - 2.4);
                BCtx.fillRect(S0, Offset + 1.5, Len, PlankW - 3.0);
                Ctx.fillStyle = 'rgba(28,16,8,0.13)';
                for (let G = 0; G < 4; G++)
                {
                    Ctx.fillRect(S0, Offset + 2 + Rng() * (PlankW - 4.5), Len, 0.9);
                }
            }
            else
            {
                Ctx.fillRect(Offset + 1.2, S0, PlankW - 2.4, Len);
                BCtx.fillRect(Offset + 1.5, S0, PlankW - 3.0, Len);
                Ctx.fillStyle = 'rgba(28,16,8,0.13)';
                for (let G = 0; G < 4; G++)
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

    const Panels = 10;
    const PW = Size / Panels;
    for (let P = 0; P < Panels; P++)
    {
        const Shift = Math.round((Rng() - 0.5) * 9);
        Ctx.fillStyle = `rgb(${236 + Shift},${225 + Shift},${204 + Shift})`;
        Ctx.fillRect(P * PW + 1, 0, PW - 2, Size);

        Ctx.fillStyle = 'rgba(130,112,86,0.28)';
        Ctx.fillRect(P * PW, 0, 1.8, Size);
        BCtx.fillStyle = 'rgb(162,162,162)';
        BCtx.fillRect(P * PW, 0, 2.2, Size);
    }

    for (const ReefY of [Size * 0.28, Size * 0.54, Size * 0.78])
    {
        Ctx.fillStyle = 'rgba(154,138,110,0.28)';
        Ctx.fillRect(0, ReefY, Size, 4.5);
        BCtx.fillStyle = 'rgb(156,156,156)';
        BCtx.fillRect(0, ReefY, Size, 4.5);
    }

    return {
        ColorMap: FinalizeTexture(ColorCanvas, 1, 1, true),
        BumpMap: FinalizeTexture(BumpCanvas, 1, 1, false)
    };
}

//------------------------------------------------------------------------------------------------------------------------
//                                           HELIDECK & NAVAL FLIGHT DECK
//------------------------------------------------------------------------------------------------------------------------

export function ConstructHelideckTexture(Options = {})
{
    const Size = 512;
    const Canvas = document.createElement('canvas');
    Canvas.width = Canvas.height = Size;
    const Ctx = Canvas.getContext('2d');

    Ctx.fillStyle = Options.DeckColor || '#2f373f';
    Ctx.fillRect(0, 0, Size, Size);

    const Rng = CreateSeededRandom(Options.Seed || 2026);
    for (let I = 0; I < 2600; I++)
    {
        const X = Rng() * Size;
        const Y = Rng() * Size;
        const Shade = 38 + Math.round(Rng() * 34);
        Ctx.fillStyle = `rgb(${Shade},${Shade + 4},${Shade + 8})`;
        Ctx.fillRect(X, Y, 2, 2);
    }

    const CX = Size * 0.5;
    const CY = Size * 0.5;
    Ctx.strokeStyle = Options.RingColor || '#f2c138';
    Ctx.lineWidth = 14;
    Ctx.beginPath();
    Ctx.arc(CX, CY, Size * 0.41, 0, Math.PI * 2);
    Ctx.stroke();

    Ctx.strokeStyle = '#e7edf2';
    Ctx.lineWidth = 6;
    Ctx.beginPath();
    Ctx.arc(CX, CY, Size * 0.30, 0, Math.PI * 2);
    Ctx.stroke();

    Ctx.fillStyle = '#f2f6fa';
    Ctx.fillRect(CX - 54, CY - 76, 24, 152);
    Ctx.fillRect(CX + 30, CY - 76, 24, 152);
    Ctx.fillRect(CX - 34, CY - 13, 68, 26);

    if (Options.NavalLineup)
    {
        Ctx.fillStyle = '#f2c138';
        Ctx.fillRect(CX - 5, Size * 0.85, 10, Size * 0.15);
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
    const SubtleSteelBase = ConstructSteelHullTextures('#f5f7f9', { Seed: 101, Weathering: 0.24, RepeatX: 5, RepeatY: 1.5 });
    const HorizontalOakBase = ConstructPlankTextures({ Wood: '#e8e0d4', Caulk: '#584838' }, { Seed: 601, PlanksAcross: 18, Horizontal: true, RepeatX: 4, RepeatY: 1.2 });
    const WhiteSuperTex = ConstructSteelHullTextures('#eef2f6', { Seed: 401, Weathering: 0.12, RustChance: 0.05, RepeatX: 4, RepeatY: 1.4 });
    const StealthSuperTex = ConstructSteelHullTextures('#aab5bf', { Seed: 302, Weathering: 0.16, RustChance: 0.08, RepeatX: 4, RepeatY: 1.4 });
    const TeakDeck = ConstructPlankTextures({ Wood: '#a4835c', Caulk: '#271e17' }, { Seed: 501, PlanksAcross: 26 });
    const AgedOak = ConstructPlankTextures({ Wood: '#543822', Caulk: '#1d120a' }, { Seed: 605, PlanksAcross: 18, Horizontal: true });
    const SailCloth = ConstructSailclothTextures();
    const PolarHeli = ConstructHelideckTexture({ DeckColor: '#2d3f4a', RingColor: '#f3be36', Seed: 701 });
    const NavalHeli = ConstructHelideckTexture({ DeckColor: '#414a54', RingColor: '#eef3f8', NavalLineup: true, Seed: 702 });

    const LinerPromenadeWin = ConstructWindowBandTextures({ FrameColor: '#eef3f7', Columns: 42, MullionW: 8, PadY: 22, WarmChance: 0.72, RepeatX: 2, Seed: 810 });
    const PolarCabinWin = ConstructWindowBandTextures({ FrameColor: '#eef3f7', Columns: 24, MullionW: 16, PadY: 42, WarmChance: 0.62, RepeatX: 2, Seed: 820 });
    const BridgeMullionWin = ConstructWindowBandTextures({ FrameColor: '#1d2834', GlassTop: '#1c3e58', GlassBot: '#0f2030', Columns: 20, MullionW: 8, PadY: 10, WarmChance: 0.25, RepeatX: 2, Seed: 830 });

    const Materials = {
        // Anti-Aliased Multi-Zone Painted Hulls (ZERO stair-stepping!)
        FrigateHullPainted: ConstructPaintedHullMaterial({
            SteelTextures: HorizontalOakBase,
            WaterlineY: 0.45,
            BootTopH: 0.42,
            MidBandMinV: 0.68,
            MidBandMaxV: 0.85,
            LowerColor: '#486e5c',      // Oxidized bronze-green copper sheathing
            BootColor: '#1f1b17',       // Tarred oak waterline wale
            UpperColor: '#563922',      // Rich dark oiled oak hull strakes
            MidBandColor: '#b58844',    // Nelson-era warm ochre gun-deck band
            Roughness: 0.62,
            Metalness: 0.08,
            BumpScale: 0.065
        }),
        LinerHullPainted: ConstructPaintedHullMaterial({
            SteelTextures: SubtleSteelBase,
            WaterlineY: 0.20,
            BootTopH: 0.72,
            SheerStripeStart: 0.84,     // Crisp white sheer strake following curved bow sheer!
            LowerColor: '#882b22',      // Classic crimson anti-fouling
            BootColor: '#1d242c',       // Dark slate boot-top
            UpperColor: '#252e38',      // Riveted charcoal-navy liner hull
            SheerColor: '#f0f4f8',      // Crisp white upper sheer band
            Roughness: 0.36,
            Metalness: 0.26,
            BumpScale: 0.028
        }),
        PolarHullPainted: ConstructPaintedHullMaterial({
            SteelTextures: SubtleSteelBase,
            WaterlineY: 0.15,
            BootTopH: 1.55,             // High-visibility polar safety-orange ice-belt!
            SheerStripeStart: 0.83,     // Crisp curved white bow/sheer trim!
            LowerColor: '#7d2820',
            BootColor: '#d95526',
            UpperColor: '#1e578c',      // Rich authentic Nordic expedition marine blue
            SheerColor: '#f0f4f8',
            Roughness: 0.34,
            Metalness: 0.24,
            BumpScale: 0.025
        }),
        StealthHullPainted: ConstructPaintedHullMaterial({
            SteelTextures: SubtleSteelBase,
            WaterlineY: 0.15,
            BootTopH: 0.65,
            LowerColor: '#6f2924',
            BootColor: '#2b333c',
            UpperColor: '#8d9aa6',      // Authentic bright matte NATO Haze Grey!
            Roughness: 0.48,
            Metalness: 0.20,
            BumpScale: 0.022
        }),

        // Superstructure & Structural Coatings
        AntiFoulingRed: new THREE.MeshStandardMaterial({ color: '#822921', roughness: 0.56, metalness: 0.18 }),
        BootTopDark: new THREE.MeshStandardMaterial({ color: '#1b2026', roughness: 0.44, metalness: 0.28 }),
        WhiteSuperstructure: new THREE.MeshStandardMaterial({ map: WhiteSuperTex.ColorMap, bumpMap: WhiteSuperTex.BumpMap, bumpScale: 0.015, roughness: 0.36, metalness: 0.10 }),
        PolarBlueHull: new THREE.MeshStandardMaterial({ color: '#1e578c', roughness: 0.34, metalness: 0.24 }),
        StealthHullGrey: new THREE.MeshStandardMaterial({ color: '#8d9aa6', roughness: 0.48, metalness: 0.20 }),
        StealthSuperGrey: new THREE.MeshStandardMaterial({ map: StealthSuperTex.ColorMap, bumpMap: StealthSuperTex.BumpMap, bumpScale: 0.012, roughness: 0.45, metalness: 0.20 }),
        StealthFacetedGrey: new THREE.MeshStandardMaterial({ color: '#9eaab5', roughness: 0.42, metalness: 0.24, flatShading: true }),
        NonSkidDeckGrey: new THREE.MeshStandardMaterial({ color: '#454e58', roughness: 0.82, metalness: 0.10 }),

        // Historic Wooden Ship Materials
        FrigateOakHull: new THREE.MeshStandardMaterial({ map: AgedOak.ColorMap, bumpMap: AgedOak.BumpMap, bumpScale: 0.06, roughness: 0.70, metalness: 0.05 }),
        SparTimber: new THREE.MeshStandardMaterial({ color: '#987046', roughness: 0.64, metalness: 0.04 }),
        TarredRigging: new THREE.MeshStandardMaterial({ color: '#2b231c', roughness: 0.88, metalness: 0.02 }),
        EnsignCrimson: new THREE.MeshStandardMaterial({ color: '#b82520', roughness: 0.78, metalness: 0.0, side: THREE.DoubleSide }),
        CanvasSail: new THREE.MeshStandardMaterial({
            map: SailCloth.ColorMap,
            bumpMap: SailCloth.BumpMap,
            bumpScale: 0.035,
            roughness: 0.84,
            metalness: 0.0,
            side: THREE.DoubleSide
        }),

        // Decks & Hardware
        TeakDeck: new THREE.MeshStandardMaterial({ map: TeakDeck.ColorMap, bumpMap: TeakDeck.BumpMap, bumpScale: 0.038, roughness: 0.64, metalness: 0.05 }),
        FunnelCrimson: new THREE.MeshStandardMaterial({ color: '#b52a22', roughness: 0.36, metalness: 0.22 }),
        FunnelBlackCrown: new THREE.MeshStandardMaterial({ color: '#1b2027', roughness: 0.48, metalness: 0.34 }),
        SafetyOrange: new THREE.MeshStandardMaterial({ color: '#e05826', roughness: 0.36, metalness: 0.14 }),
        LabContainerYellow: new THREE.MeshStandardMaterial({ color: '#d89b28', roughness: 0.44, metalness: 0.18 }),
        NavalBrass: new THREE.MeshStandardMaterial({ color: '#d4ac54', roughness: 0.24, metalness: 0.88 }),
        BlackenedIron: new THREE.MeshStandardMaterial({ color: '#282d33', roughness: 0.44, metalness: 0.76 }),
        StainlessRail: new THREE.MeshStandardMaterial({ color: '#dde5ec', roughness: 0.26, metalness: 0.76 }),
        RadomeWhite: new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.26, metalness: 0.08 }),
        PhasedArrayPanel: new THREE.MeshStandardMaterial({ color: '#586470', roughness: 0.36, metalness: 0.48 }),

        // Realistic Mullioned Glazing & Illumination
        BridgeGlass: new THREE.MeshPhysicalMaterial({
            map: BridgeMullionWin.ColorMap,
            emissiveMap: BridgeMullionWin.EmissiveMap,
            emissive: '#f5b868',
            emissiveIntensity: 0.65,
            roughness: 0.08,
            metalness: 0.18,
            reflectivity: 0.96,
            clearcoat: 1.0,
            clearcoatRoughness: 0.06
        }),
        LinerPromenadeGlass: new THREE.MeshStandardMaterial({
            map: LinerPromenadeWin.ColorMap,
            emissiveMap: LinerPromenadeWin.EmissiveMap,
            emissive: '#ffbf70',
            emissiveIntensity: 1.1,
            roughness: 0.16,
            metalness: 0.15
        }),
        PolarCabinGlass: new THREE.MeshStandardMaterial({
            map: PolarCabinWin.ColorMap,
            emissiveMap: PolarCabinWin.EmissiveMap,
            emissive: '#ffbf70',
            emissiveIntensity: 0.95,
            roughness: 0.18,
            metalness: 0.14
        }),
        WarmCabinGlass: new THREE.MeshStandardMaterial({
            color: '#ffe0a3',
            emissive: '#f0aa4c',
            emissiveIntensity: 1.25,
            roughness: 0.18,
            metalness: 0.1
        }),
        NavGreen: new THREE.MeshStandardMaterial({ color: '#22ff88', emissive: '#14e070', emissiveIntensity: 2.2, roughness: 0.2 }),
        NavRed: new THREE.MeshStandardMaterial({ color: '#ff3b30', emissive: '#e0281e', emissiveIntensity: 2.2, roughness: 0.2 }),
        NavWhite: new THREE.MeshStandardMaterial({ color: '#fff4dc', emissive: '#ffe8b8', emissiveIntensity: 2.0, roughness: 0.2 }),

        // Helidecks
        PolarHelideck: new THREE.MeshStandardMaterial({ map: PolarHeli, roughness: 0.78, metalness: 0.08 }),
        NavalHelideck: new THREE.MeshStandardMaterial({ map: NavalHeli, roughness: 0.78, metalness: 0.08 })
    };

    Materials.CabinGlowMaterials = [Materials.WarmCabinGlass, Materials.LinerPromenadeGlass, Materials.PolarCabinGlass];
    return Materials;
}
