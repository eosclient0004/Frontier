/*============================================================================================================================================
                                                             VESSELDETAILS.JS
============================================================================================================================================*/
// 🧩 Ultra-detailed procedural maritime outfitting, deck machinery, tall-ship rigging, naval weapons, ROVs, and helicopter assemblies.

import * as THREE from '../ParticleEditor/Vendor/three.esm.min.js';
import { ConstructTaperedPathTube, EvaluateHullPoint } from './HullLoftBuilder.js';

function AddMesh(Parent, Geometry, Material, Pos = [0, 0, 0], Rot = [0, 0, 0], Scale = [1, 1, 1], Name = '')
{
    const M = new THREE.Mesh(Geometry, Material);
    M.position.set(Pos[0], Pos[1], Pos[2]);
    M.rotation.set(Rot[0], Rot[1], Rot[2]);
    M.scale.set(Scale[0], Scale[1], Scale[2]);
    if (Name) M.name = Name;
    Parent.add(M);
    return M;
}

//------------------------------------------------------------------------------------------------------------------------
//                                        SHARED MARITIME DECK HARDWARE & ACCESS
//------------------------------------------------------------------------------------------------------------------------

export function ConstructTwinBollard(Material, Scale = 1.0)
{
    const G = new THREE.Group();
    G.name = 'TwinBollard';
    AddMesh(G, new THREE.BoxGeometry(0.55, 0.12, 1.35), Material, [0, 0.06, 0]);
    for (const Z of [-0.36, 0.36])
    {
        AddMesh(G, new THREE.CylinderGeometry(0.15, 0.17, 0.62, 10), Material, [0, 0.38, Z]);
        AddMesh(G, new THREE.CylinderGeometry(0.20, 0.16, 0.09, 10), Material, [0, 0.70, Z]);
        AddMesh(G, new THREE.CylinderGeometry(0.05, 0.05, 0.56, 6), Material, [0, 0.52, Z], [0, 0, Math.PI * 0.5]);
    }
    G.scale.setScalar(Scale);
    return G;
}

export function ConstructLifebuoyRing(Materials, Scale = 1.0)
{
    const G = new THREE.Group();
    AddMesh(G, new THREE.TorusGeometry(0.38, 0.10, 8, 18), Materials.SafetyOrange);
    for (let I = 0; I < 4; I++)
    {
        const A = (I / 4) * Math.PI * 2;
        AddMesh(G, new THREE.BoxGeometry(0.22, 0.14, 0.22), Materials.RadomeWhite, [Math.cos(A) * 0.38, Math.sin(A) * 0.38, 0], [0, 0, A]);
    }
    G.scale.setScalar(Scale);
    return G;
}

export function ConstructCompanionwayStaircase(Length, Rise, Width, Materials, RailMat = null)
{
    const G = new THREE.Group();
    G.name = 'CompanionwayStaircase';
    const Metal = RailMat || Materials.WhiteSuperstructure;
    const Steps = Math.max(5, Math.round(Rise / 0.28));
    const SlopeLen = Math.hypot(Length, Rise);
    const Pitch = Math.atan2(Rise, Length);

    // Side stringer beams + side handrails
    for (const Side of [-1, 1])
    {
        const X = Side * Width * 0.5;
        AddMesh(G, new THREE.BoxGeometry(0.08, 0.22, SlopeLen), Metal, [X, Rise * 0.5, Length * 0.5], [-Pitch, 0, 0]);
        AddMesh(G, new THREE.CylinderGeometry(0.032, 0.032, SlopeLen, 6), Materials.StainlessRail, [X, Rise * 0.5 + 0.92, Length * 0.5], [Math.PI * 0.5 - Pitch, 0, 0]);
        AddMesh(G, new THREE.CylinderGeometry(0.022, 0.022, SlopeLen, 6), Materials.StainlessRail, [X, Rise * 0.5 + 0.48, Length * 0.5], [Math.PI * 0.5 - Pitch, 0, 0]);
        // Stanchion posts at bottom, middle, top
        for (const F of [0.05, 0.5, 0.95])
        {
            AddMesh(G, new THREE.CylinderGeometry(0.025, 0.025, 0.94, 6), Materials.StainlessRail, [X, Rise * F + 0.47, Length * F]);
        }
    }

    // Individual step treads
    const TreadGeo = new THREE.BoxGeometry(Width - 0.08, 0.05, Math.max(0.22, Length / Steps * 0.92));
    for (let I = 0; I < Steps; I++)
    {
        const F = (I + 0.5) / Steps;
        AddMesh(G, TreadGeo, Materials.NonSkidDeckGrey, [0, Rise * F, Length * F]);
    }
    return G;
}

export function ConstructCagedLadder(Height, Material)
{
    const G = new THREE.Group();
    G.name = 'CagedLadder';
    for (const Side of [-0.24, 0.24])
    {
        AddMesh(G, new THREE.CylinderGeometry(0.026, 0.026, Height, 6), Material, [Side, Height * 0.5, 0]);
    }
    const RungGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.48, 6);
    const Rungs = Math.floor(Height / 0.34);
    for (let I = 1; I <= Rungs; I++)
    {
        AddMesh(G, RungGeo, Material, [0, I * 0.34, 0], [0, 0, Math.PI * 0.5]);
    }
    // Safety hoop rings on upper half
    const HoopGeo = new THREE.TorusGeometry(0.38, 0.022, 5, 14, Math.PI * 1.25);
    for (let Y = Math.min(2.2, Height * 0.4); Y <= Height; Y += 1.05)
    {
        AddMesh(G, HoopGeo, Material, [0, Y, 0.30], [Math.PI * 0.5, 0, -Math.PI * 0.12]);
    }
    return G;
}

export function ConstructAnchorWindlass(Materials, Scale = 1.0)
{
    const G = new THREE.Group();
    G.name = 'AnchorWindlass';
    AddMesh(G, new THREE.BoxGeometry(3.4, 0.25, 1.8), Materials.BlackenedIron, [0, 0.12, 0]);
    // Central gearbox housing + side A-frames
    AddMesh(G, new THREE.BoxGeometry(0.85, 1.15, 1.1), Materials.BlackenedIron, [0, 0.72, 0]);
    for (const S of [-1, 1])
    {
        AddMesh(G, new THREE.BoxGeometry(0.24, 1.05, 1.2), Materials.BlackenedIron, [S * 1.35, 0.65, 0]);
        // Gypsy chain wheel + warping drum
        AddMesh(G, new THREE.CylinderGeometry(0.46, 0.46, 0.55, 14), Materials.BlackenedIron, [S * 0.85, 0.85, 0], [0, 0, Math.PI * 0.5]);
        AddMesh(G, new THREE.CylinderGeometry(0.32, 0.38, 0.52, 12), Materials.CableSteel, [S * 1.72, 0.85, 0], [0, 0, Math.PI * 0.5]);
        // Brass brake handwheel
        AddMesh(G, new THREE.TorusGeometry(0.28, 0.035, 6, 14), Materials.NavalBrass, [S * 0.55, 1.35, -0.35]);
        // Stud-link anchor chain leading forward into hawsepipe
        for (let L = 0; L < 14; L++)
        {
            const Z = 0.55 + L * 0.38;
            AddMesh(G, new THREE.TorusGeometry(0.11, 0.038, 5, 10), Materials.BlackenedIron, [S * 0.85, 0.14, Z], [L % 2 === 0 ? Math.PI * 0.5 : 0, 0, 0]);
        }
        // Deck hawsepipe bolster
        AddMesh(G, new THREE.TorusGeometry(0.32, 0.08, 8, 14), Materials.BlackenedIron, [S * 0.85, 0.08, 6.0], [Math.PI * 0.5, 0, 0]);
    }
    G.scale.setScalar(Scale);
    return G;
}

export function ConstructCargoWinch(Materials, Scale = 1.0)
{
    const G = new THREE.Group();
    G.name = 'CargoWinch';
    AddMesh(G, new THREE.BoxGeometry(2.2, 0.18, 1.4), Materials.BlackenedIron, [0, 0.09, 0]);
    AddMesh(G, new THREE.CylinderGeometry(0.42, 0.42, 1.15, 14), Materials.CableSteel, [0, 0.62, 0], [0, 0, Math.PI * 0.5]);
    for (const S of [-1, 1])
    {
        AddMesh(G, new THREE.CylinderGeometry(0.56, 0.56, 0.09, 14), Materials.BlackenedIron, [S * 0.60, 0.62, 0], [0, 0, Math.PI * 0.5]);
        AddMesh(G, new THREE.BoxGeometry(0.28, 0.85, 1.1), Materials.BlackenedIron, [S * 0.86, 0.52, 0]);
    }
    G.scale.setScalar(Scale);
    return G;
}

export function ConstructDoradeCowlVentilator(Materials, Scale = 1.0)
{
    const G = new THREE.Group();
    G.name = 'DoradeCowlVentilator';
    // Base Dorade deck box + flanged collar
    AddMesh(G, new THREE.BoxGeometry(0.82, 0.48, 0.96), Materials.WhiteSuperstructure, [0, 0.24, 0]);
    AddMesh(G, new THREE.CylinderGeometry(0.34, 0.38, 0.22, 12), Materials.NavalBrass, [0, 0.54, 0]);
    // True 90-degree curved horn tube flaring into crimson cowl mouth
    const HornPts = [
        new THREE.Vector3(0, 0.58, 0),
        new THREE.Vector3(0, 1.45, 0.02),
        new THREE.Vector3(0, 2.02, 0.24),
        new THREE.Vector3(0, 2.22, 0.72),
        new THREE.Vector3(0, 2.20, 1.05)
    ];
    AddMesh(G, ConstructTaperedPathTube(HornPts, [0.28, 0.30, 0.36, 0.52, 0.66], 12), Materials.WhiteSuperstructure);
    // Recessed crimson interior throat disc + lip rim
    AddMesh(G, new THREE.CircleGeometry(0.58, 14), Materials.FunnelCrimson, [0, 2.20, 1.04]);
    AddMesh(G, new THREE.TorusGeometry(0.62, 0.06, 6, 14), Materials.WhiteSuperstructure, [0, 2.20, 1.05]);
    G.scale.setScalar(Scale);
    return G;
}

export function ConstructBridgeWingTelegraph(Materials)
{
    const G = new THREE.Group();
    AddMesh(G, new THREE.CylinderGeometry(0.08, 0.16, 1.05, 10), Materials.NavalBrass, [0, 0.52, 0]);
    AddMesh(G, new THREE.CylinderGeometry(0.24, 0.24, 0.16, 14), Materials.NavalBrass, [0, 1.12, 0], [0, 0, Math.PI * 0.5]);
    AddMesh(G, new THREE.CylinderGeometry(0.19, 0.19, 0.18, 12), Materials.RadomeWhite, [0, 1.12, 0], [0, 0, Math.PI * 0.5]);
    // Telegraph throttle levers
    for (const S of [-1, 1])
    {
        AddMesh(G, new THREE.BoxGeometry(0.04, 0.34, 0.04), Materials.NavalBrass, [S * 0.14, 1.24, 0.08], [0.45, 0, 0]);
    }
    return G;
}

//------------------------------------------------------------------------------------------------------------------------
//                                  POLAR EXPEDITION EQUIPMENT (ROV, CRANE, LABS, WINCH)
//------------------------------------------------------------------------------------------------------------------------

export function ConstructCorrugatedLabContainer(Width, Height, Length, BodyMat, Materials)
{
    const G = new THREE.Group();
    G.name = 'CorrugatedLabContainer';
    AddMesh(G, new THREE.BoxGeometry(Width, Height, Length), BodyMat, [0, Height * 0.5, 0]);
    // Corner posts + top/bottom corner ISO twist-lock castings
    for (const SX of [-1, 1])
    {
        for (const SZ of [-1, 1])
        {
            AddMesh(G, new THREE.BoxGeometry(0.18, Height + 0.06, 0.18), Materials.BlackenedIron, [SX * (Width * 0.5 - 0.06), Height * 0.5, SZ * (Length * 0.5 - 0.06)]);
            AddMesh(G, new THREE.BoxGeometry(0.24, 0.22, 0.24), Materials.CableSteel, [SX * (Width * 0.5 - 0.05), 0.11, SZ * (Length * 0.5 - 0.05)]);
            AddMesh(G, new THREE.BoxGeometry(0.24, 0.22, 0.24), Materials.CableSteel, [SX * (Width * 0.5 - 0.05), Height - 0.08, SZ * (Length * 0.5 - 0.05)]);
        }
    }
    // Rear vertical door locking rods
    for (const LX of [-0.55, -0.22, 0.22, 0.55])
    {
        AddMesh(G, new THREE.CylinderGeometry(0.025, 0.025, Height - 0.28, 6), Materials.StainlessRail, [LX, Height * 0.5, -Length * 0.5 - 0.04]);
    }
    // Front roof-mounted marine HVAC chiller unit
    AddMesh(G, new THREE.BoxGeometry(1.15, 0.65, 0.45), Materials.RadomeWhite, [0, Height - 0.48, Length * 0.5 + 0.22]);
    AddMesh(G, new THREE.BoxGeometry(0.92, 0.44, 0.08), Materials.RadarLouver, [0, Height - 0.48, Length * 0.5 + 0.45]);
    return G;
}

export function ConstructKnuckleBoomCrane(Materials)
{
    const G = new THREE.Group();
    G.name = 'OffshoreKnuckleBoomCrane';

    // Bolted deck pedestal + slewing ring + turntable house
    AddMesh(G, new THREE.CylinderGeometry(1.42, 1.56, 0.35, 18), Materials.BlackenedIron, [0, 0.18, 0]);
    AddMesh(G, new THREE.CylinderGeometry(1.05, 1.32, 3.6, 18), Materials.SafetyOrange, [0, 2.05, 0]);
    AddMesh(G, new THREE.CylinderGeometry(1.25, 1.25, 0.38, 18), Materials.BlackenedIron, [0, 3.92, 0]);
    // Slewing machinery turret + glazed operator cab on starboard side
    AddMesh(G, new THREE.BoxGeometry(1.75, 1.85, 2.4), Materials.SafetyOrange, [0, 4.95, 0.2]);
    AddMesh(G, new THREE.BoxGeometry(1.15, 1.65, 1.55), Materials.WhiteSuperstructure, [1.45, 5.15, 0.45]);
    AddMesh(G, new THREE.BoxGeometry(1.18, 0.92, 1.25), Materials.BridgeGlass, [1.47, 5.38, 0.58]);
    // Side access ladder up pedestal
    const PedLadder = ConstructCagedLadder(3.7, Materials.StainlessRail);
    PedLadder.position.set(0, 0.2, 1.35);
    G.add(PedLadder);

    // Main lifting boom (angled up & aft) + gleaming twin chrome hydraulic luffing cylinders
    const MainBoomPts = [new THREE.Vector3(0, 5.4, -0.4), new THREE.Vector3(0, 10.6, -6.2)];
    AddMesh(G, ConstructTaperedPathTube(MainBoomPts, [0.58, 0.46], 10), Materials.SafetyOrange);
    for (const S of [-0.52, 0.52])
    {
        AddMesh(G, ConstructTaperedPathTube([new THREE.Vector3(S, 4.5, -1.0), new THREE.Vector3(S, 6.8, -3.2)], 0.16, 8), Materials.BlackenedIron);
        AddMesh(G, ConstructTaperedPathTube([new THREE.Vector3(S, 6.7, -3.1), new THREE.Vector3(S, 8.6, -4.5)], 0.10, 8), Materials.ChromePiston);
    }

    // Knuckle hinge pin + secondary hydraulic ram + folding telescopic jib
    AddMesh(G, new THREE.CylinderGeometry(0.44, 0.44, 1.25, 12), Materials.BlackenedIron, [0, 10.6, -6.2], [0, 0, Math.PI * 0.5]);
    const JibPts = [new THREE.Vector3(0, 10.6, -6.2), new THREE.Vector3(0, 9.2, -11.4), new THREE.Vector3(0, 7.6, -14.8)];
    AddMesh(G, ConstructTaperedPathTube(JibPts, [0.42, 0.34, 0.22], 10), Materials.SafetyOrange);
    AddMesh(G, ConstructTaperedPathTube([new THREE.Vector3(0, 9.6, -4.6), new THREE.Vector3(0, 10.7, -8.2)], 0.12, 8), Materials.ChromePiston);

    // Winch drum + hoisting wire fall + yellow/black crane hook block
    AddMesh(G, new THREE.CylinderGeometry(0.38, 0.38, 0.95, 12), Materials.CableSteel, [0, 6.2, -1.8], [0, 0, Math.PI * 0.5]);
    AddMesh(G, ConstructTaperedPathTube([new THREE.Vector3(0, 7.5, -14.8), new THREE.Vector3(0, 3.8, -14.8)], 0.045, 6), Materials.CableSteel);
    AddMesh(G, new THREE.BoxGeometry(0.52, 0.72, 0.32), Materials.SubmersibleYellow, [0, 3.45, -14.8]);
    AddMesh(G, new THREE.TorusGeometry(0.22, 0.055, 6, 12, Math.PI * 1.4), Materials.BlackenedIron, [0, 2.95, -14.8], [0, 0, Math.PI * 0.65]);

    return G;
}

export function ConstructDeepSeaRov(Materials)
{
    const G = new THREE.Group();
    G.name = 'DeepSeaWorkRov';

    // Syntactic yellow buoyancy foam upper pack with chamfered edges
    AddMesh(G, new THREE.BoxGeometry(2.15, 0.92, 3.15), Materials.SubmersibleYellow, [0, 1.58, 0]);
    AddMesh(G, new THREE.BoxGeometry(1.95, 0.24, 2.95), Materials.SubmersibleYellow, [0, 2.12, 0]);
    // Dark tubular aluminum open work-frame skid
    for (const SX of [-1.02, 1.02])
    {
        AddMesh(G, new THREE.CylinderGeometry(0.06, 0.06, 3.25, 6), Materials.BlackenedIron, [SX, 0.12, 0], [Math.PI * 0.5, 0, 0]);
        for (const SZ of [-1.45, 0, 1.45])
        {
            AddMesh(G, new THREE.CylinderGeometry(0.055, 0.055, 1.15, 6), Materials.BlackenedIron, [SX, 0.68, SZ]);
        }
    }
    // Central titanium electronics pressure pods + hydraulic pack
    AddMesh(G, new THREE.CylinderGeometry(0.32, 0.32, 2.2, 12), Materials.CableSteel, [0, 0.72, -0.15], [Math.PI * 0.5, 0, 0]);
    AddMesh(G, new THREE.CylinderGeometry(0.24, 0.24, 1.8, 12), Materials.ChromePiston, [0.55, 0.65, -0.2], [Math.PI * 0.5, 0, 0]);
    AddMesh(G, new THREE.CylinderGeometry(0.24, 0.24, 1.8, 12), Materials.ChromePiston, [-0.55, 0.65, -0.2], [Math.PI * 0.5, 0, 0]);

    // 4 Vectored thruster shrouds (2 aft + 2 vertical/lateral)
    for (const SX of [-0.72, 0.72])
    {
        AddMesh(G, new THREE.CylinderGeometry(0.28, 0.28, 0.42, 12, 1, true), Materials.BlackenedIron, [SX, 0.85, -1.62], [Math.PI * 0.5, 0, 0]);
        AddMesh(G, new THREE.CylinderGeometry(0.24, 0.24, 0.36, 12, 1, true), Materials.BlackenedIron, [SX, 1.85, -0.65]);
    }
    // Front camera hemisphere + twin glowing LED subsea floodlight bars + twin articulated 7-function robotic arms!
    AddMesh(G, new THREE.SphereGeometry(0.24, 12, 10), Materials.BridgeGlass, [0, 1.02, 1.56]);
    for (const SX of [-0.62, 0.62])
    {
        AddMesh(G, new THREE.BoxGeometry(0.38, 0.14, 0.16), Materials.NavWhite, [SX, 1.48, 1.62]);
        // Articulated titanium robotic manipulator arm
        const ArmPts = [
            new THREE.Vector3(SX * 1.15, 0.55, 1.25),
            new THREE.Vector3(SX * 1.32, 0.45, 2.05),
            new THREE.Vector3(SX * 0.75, 0.32, 2.68)
        ];
        AddMesh(G, ConstructTaperedPathTube(ArmPts, [0.09, 0.075, 0.055], 8), Materials.ChromePiston);
    }
    // Top tether lift bail
    AddMesh(G, new THREE.TorusGeometry(0.28, 0.045, 6, 12, Math.PI), Materials.SafetyOrange, [0, 2.22, 0]);
    return G;
}

export function ConstructArmoredCableWinch(Materials)
{
    const G = new THREE.Group();
    G.name = 'OceanographicTractionWinch';
    AddMesh(G, new THREE.BoxGeometry(4.4, 0.28, 3.0), Materials.PolarBlueHull, [0, 0.14, 0]);
    // Massive spooled armored fiber-optic drum with ribbed windings
    AddMesh(G, new THREE.CylinderGeometry(1.18, 1.18, 2.95, 22), Materials.CableSteel, [0, 1.48, 0], [0, 0, Math.PI * 0.5]);
    for (let R = -1.25; R <= 1.25; R += 0.22)
    {
        AddMesh(G, new THREE.TorusGeometry(1.19, 0.032, 5, 22), Materials.BlackenedIron, [R, 1.48, 0], [0, Math.PI * 0.5, 0]);
    }
    for (const S of [-1, 1])
    {
        AddMesh(G, new THREE.CylinderGeometry(1.52, 1.52, 0.14, 22), Materials.PolarBlueHull, [S * 1.55, 1.48, 0], [0, 0, Math.PI * 0.5]);
        AddMesh(G, new THREE.BoxGeometry(0.38, 1.85, 2.4), Materials.PolarBlueHull, [S * 1.88, 1.05, 0]);
        AddMesh(G, new THREE.CylinderGeometry(0.52, 0.52, 0.65, 14), Materials.SafetyOrange, [S * 2.25, 1.48, 0], [0, 0, Math.PI * 0.5]);
    }
    // Level-wind guide frame
    AddMesh(G, new THREE.BoxGeometry(3.4, 0.18, 0.22), Materials.SafetyOrange, [0, 2.35, -1.42]);
    return G;
}

export function ConstructEnclosedPolarLifeboat(Materials, SideSign = 1)
{
    const G = new THREE.Group();
    G.name = 'EnclosedPolarLifeboat';
    // Sculpted enclosed Arctic orange lifeboat hull + canopy dome
    const Hull = new THREE.SphereGeometry(1, 18, 12);
    Hull.scale(1.18, 0.92, 3.85);
    AddMesh(G, Hull, Materials.SafetyOrange, [0, 1.05, 0]);
    const Canopy = new THREE.SphereGeometry(0.92, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
    Canopy.scale(1.05, 0.78, 3.25);
    AddMesh(G, Canopy, Materials.SafetyOrange, [0, 1.42, 0]);
    // Coxswain steering bubble window
    AddMesh(G, new THREE.BoxGeometry(0.95, 0.42, 0.72), Materials.BridgeGlass, [0, 1.88, 1.45]);
    // Reflective SOLAS retro-tape strips
    for (const Z of [-1.8, 0, 1.8])
    {
        AddMesh(G, new THREE.BoxGeometry(2.38, 0.14, 0.26), Materials.RadomeWhite, [0, 1.22, Z]);
    }
    // Twin cantilevered steel gravity davits + falls
    for (const Z of [-2.4, 2.4])
    {
        const DavitPts = [
            new THREE.Vector3(-SideSign * 1.35, -1.2, Z),
            new THREE.Vector3(-SideSign * 1.1, 1.5, Z),
            new THREE.Vector3(SideSign * 0.15, 2.65, Z),
            new THREE.Vector3(SideSign * 0.15, 2.25, Z)
        ];
        AddMesh(G, ConstructTaperedPathTube(DavitPts, 0.11, 8), Materials.WhiteSuperstructure);
        AddMesh(G, new THREE.CylinderGeometry(0.025, 0.025, 0.85, 6), Materials.CableSteel, [0, 1.95, Z]);
    }
    return G;
}

export function ConstructHelideckPerimeterNetting(Radius, Materials)
{
    const G = new THREE.Group();
    G.name = 'HelideckPerimeterNetting';
    const RingOuter = Radius + 1.15;
    AddMesh(G, new THREE.TorusGeometry(RingOuter, 0.055, 6, 48), Materials.StainlessRail, [0, 0.12, 0], [Math.PI * 0.5, 0, 0]);
    AddMesh(G, new THREE.TorusGeometry(Radius + 0.58, 0.035, 5, 48), Materials.StainlessRail, [0, 0.06, 0], [Math.PI * 0.5, 0, 0]);
    // 24 radial net outrigger brackets + 16 glowing perimeter green aviation edge lights
    for (let I = 0; I < 24; I++)
    {
        const A = (I / 24) * Math.PI * 2;
        const P0 = new THREE.Vector3(Math.cos(A) * Radius, -0.04, Math.sin(A) * Radius);
        const P1 = new THREE.Vector3(Math.cos(A) * RingOuter, 0.12, Math.sin(A) * RingOuter);
        AddMesh(G, ConstructTaperedPathTube([P0, P1], 0.045, 5), Materials.StainlessRail);
        if (I % 2 === 0)
        {
            AddMesh(G, new THREE.CylinderGeometry(0.11, 0.13, 0.16, 8), Materials.NavGreen, [Math.cos(A) * (Radius - 0.18), 0.28, Math.sin(A) * (Radius - 0.18)]);
        }
    }
    // Twin port/starboard aviation foam fire-monitor turrets
    for (const Side of [-1, 1])
    {
        const MX = Side * (Radius + 0.55);
        AddMesh(G, new THREE.CylinderGeometry(0.58, 0.52, 0.18, 10), Materials.NonSkidDeckGrey, [MX, -0.1, -1.8]);
        AddMesh(G, new THREE.CylinderGeometry(0.12, 0.16, 0.95, 8), Materials.FunnelCrimson, [MX, 0.45, -1.8]);
        AddMesh(G, new THREE.CylinderGeometry(0.08, 0.12, 1.15, 8), Materials.FunnelCrimson, [MX - Side * 0.35, 0.92, -1.8], [0, 0, Side * 1.15]);
    }
    return G;
}

//------------------------------------------------------------------------------------------------------------------------
//                          MODERN STEALTH NAVAL COMBAT SYSTEMS & MARITIME ASW HELICOPTER
//------------------------------------------------------------------------------------------------------------------------

export function ConstructNavalStealthTurret(Materials)
{
    const G = new THREE.Group();
    G.name = 'StealthNavalGun57mm';

    // Painted deck danger-arc ring around barbette
    AddMesh(G, new THREE.RingGeometry(3.4, 3.68, 36), Materials.FunnelCrimson, [0, 0.06, 0], [-Math.PI * 0.5, 0, 0]);
    AddMesh(G, new THREE.CylinderGeometry(2.05, 2.25, 0.42, 16), Materials.NonSkidDeckGrey, [0, 0.21, 0]);

    // Angular low-RCS multi-faceted cupola (BAE Mk.110 / Leonardo 76mm Super Rapid Stealth)
    const LowerHull = new THREE.CylinderGeometry(1.95, 2.38, 1.25, 6);
    AddMesh(G, LowerHull, Materials.StealthFacetedGrey, [0, 0.98, 0], [0, Math.PI / 6, 0], [0.92, 1.0, 1.28]);
    const UpperHood = new THREE.CylinderGeometry(1.22, 1.92, 0.98, 6);
    AddMesh(G, UpperHood, Materials.StealthFacetedGrey, [0, 2.08, -0.18], [0, Math.PI / 6, 0], [0.88, 1.0, 1.22]);

    // Armored mantlet recess + stepped water-cooled barrel + slotted muzzle brake
    AddMesh(G, new THREE.BoxGeometry(0.86, 0.84, 0.95), Materials.BootTopDark, [0, 1.55, 2.15]);
    const Jacket = ConstructTaperedPathTube([new THREE.Vector3(0, 1.55, 2.1), new THREE.Vector3(0, 2.02, 4.35)], [0.22, 0.17], 10);
    AddMesh(G, Jacket, Materials.StealthSuperGrey);
    const Tube = ConstructTaperedPathTube([new THREE.Vector3(0, 2.02, 4.30), new THREE.Vector3(0, 2.75, 7.65)], [0.13, 0.095], 10);
    AddMesh(G, Tube, Materials.BlackenedIron);
    AddMesh(G, new THREE.CylinderGeometry(0.14, 0.13, 0.48, 10), Materials.BlackenedIron, [0, 2.79, 7.82], [1.35, 0, 0]);

    // Side maintenance hatch & optical backup sight on turret roof
    AddMesh(G, new THREE.BoxGeometry(0.12, 0.85, 0.95), Materials.StealthHullGrey, [1.85, 1.15, -0.35]);
    AddMesh(G, new THREE.BoxGeometry(0.42, 0.34, 0.52), Materials.PhasedArrayPanel, [-0.62, 2.72, 0.45]);
    return G;
}

export function ConstructMk41VlsDeck(Rows, Cols, Materials)
{
    const G = new THREE.Group();
    G.name = 'Mk41VlsLauncherDeck';
    const CellW = 0.84;
    const CellL = 0.96;
    const TotalW = Cols * CellW + 0.95;
    const TotalL = Rows * CellL + 0.95;

    // Raised armored steel VLS deck coaming
    AddMesh(G, new THREE.BoxGeometry(TotalW, 0.44, TotalL), Materials.StealthHullGrey, [0, 0.22, 0]);
    AddMesh(G, new THREE.BoxGeometry(TotalW - 0.36, 0.48, TotalL - 0.36), Materials.BootTopDark, [0, 0.24, 0]);

    const HatchGeo = new THREE.BoxGeometry(CellW - 0.14, 0.14, CellL - 0.16);
    const HingeGeo = new THREE.BoxGeometry(CellW - 0.26, 0.08, 0.09);
    for (let R = 0; R < Rows; R++)
    {
        for (let C = 0; C < Cols; C++)
        {
            const X = (C - (Cols - 1) * 0.5) * CellW + (C >= Cols * 0.5 ? 0.14 : -0.14);
            const Z = (R - (Rows - 1) * 0.5) * CellL;
            AddMesh(G, HatchGeo, Materials.StealthSuperGrey, [X, 0.52, Z]);
            AddMesh(G, HingeGeo, Materials.BlackenedIron, [X, 0.56, Z - CellL * 0.34]);
        }
    }
    // Central flame-exhaust plenum uptake hatches
    AddMesh(G, new THREE.BoxGeometry(0.24, 0.54, TotalL - 0.48), Materials.NonSkidDeckGrey, [0, 0.27, 0]);
    return G;
}

export function ConstructQuadMissileLauncher(Materials, SideSign = 1)
{
    const G = new THREE.Group();
    G.name = 'QuadAntiShipMissileBank';

    // Structural launch rack base frame + blast deflector shield
    AddMesh(G, new THREE.BoxGeometry(2.65, 0.22, 2.4), Materials.StealthHullGrey, [0, 0.11, 0]);
    AddMesh(G, new THREE.BoxGeometry(2.55, 1.35, 0.18), Materials.BootTopDark, [0, 0.72, -1.45], [-0.32, 0, 0]);

    // 4 inclined ribbed NSM / Harpoon missile canisters in a 2x2 or 4-abreast bank
    for (let I = 0; I < 4; I++)
    {
        const Row = Math.floor(I / 2);
        const Col = I % 2;
        const Tube = new THREE.Group();
        Tube.position.set((Col - 0.5) * 0.88, 1.05 + Row * 0.72, 0.15);
        Tube.rotation.x = -0.52;
        AddMesh(Tube, new THREE.BoxGeometry(0.64, 0.58, 4.45), Materials.StealthSuperGrey);
        // Reinforced structural collar bands + frangible nose/tail covers
        for (const BZ of [-1.6, -0.5, 0.6, 1.65])
        {
            AddMesh(Tube, new THREE.BoxGeometry(0.70, 0.64, 0.14), Materials.StealthHullGrey, [0, 0, BZ]);
        }
        AddMesh(Tube, new THREE.BoxGeometry(0.56, 0.50, 0.12), Materials.BootTopDark, [0, 0, 2.26]);
        AddMesh(Tube, new THREE.BoxGeometry(0.56, 0.50, 0.12), Materials.BootTopDark, [0, 0, -2.26]);
        G.add(Tube);
    }
    G.rotation.y = SideSign * 1.18;
    return G;
}

export function ConstructRemoteAutocannon(Materials, SideSign = 1)
{
    const G = new THREE.Group();
    G.name = 'RemoteAutocannon30mm';
    AddMesh(G, new THREE.CylinderGeometry(0.45, 0.56, 0.68, 10), Materials.StealthSuperGrey, [0, 0.34, 0]);
    AddMesh(G, new THREE.BoxGeometry(0.68, 0.54, 0.92), Materials.StealthFacetedGrey, [0, 0.94, 0]);
    // Ammunition drum + EO sensor sight pod + finned 30mm barrel
    AddMesh(G, new THREE.BoxGeometry(0.32, 0.44, 0.55), Materials.BlackenedIron, [SideSign * 0.46, 0.92, -0.05]);
    AddMesh(G, new THREE.BoxGeometry(0.28, 0.32, 0.38), Materials.PhasedArrayPanel, [-SideSign * 0.42, 1.04, 0.12]);
    AddMesh(G, new THREE.CylinderGeometry(0.055, 0.08, 2.35, 8), Materials.BlackenedIron, [0, 1.04, 1.48], [1.45, 0, 0]);
    G.rotation.y = SideSign * 0.72;
    return G;
}

export function ConstructRamCiwsLauncher(Materials)
{
    const G = new THREE.Group();
    G.name = 'RamCiws21CellLauncher';
    // Pedestal & slewing fork
    AddMesh(G, new THREE.CylinderGeometry(0.82, 1.05, 1.15, 12), Materials.StealthSuperGrey, [0, 0.58, 0]);
    AddMesh(G, new THREE.BoxGeometry(1.55, 0.85, 0.95), Materials.StealthHullGrey, [0, 1.45, 0]);
    // Tilted 21-cell rectangular RAM missile box pod + dark honeycomb launch face
    const Pod = new THREE.Group();
    Pod.position.set(0, 2.15, 0.1);
    Pod.rotation.x = -0.32;
    AddMesh(Pod, new THREE.BoxGeometry(1.75, 1.18, 3.15), Materials.StealthFacetedGrey);
    AddMesh(Pod, new THREE.BoxGeometry(1.58, 1.02, 0.12), Materials.BootTopDark, [0, 0, 1.56]);
    // Missile tube cap dots
    for (let R = -1; R <= 1; R++)
    {
        for (let C = -2; C <= 2; C++)
        {
            AddMesh(Pod, new THREE.CylinderGeometry(0.095, 0.095, 0.14, 8), Materials.RadomeWhite, [C * 0.28, R * 0.28, 1.60], [Math.PI * 0.5, 0, 0]);
        }
    }
    G.add(Pod);
    return G;
}

export function ConstructSrbocDecoyLauncher(Materials, SideSign = 1)
{
    const G = new THREE.Group();
    AddMesh(G, new THREE.BoxGeometry(0.85, 0.42, 0.85), Materials.StealthHullGrey, [0, 0.21, 0]);
    for (let R = 0; R < 2; R++)
    {
        for (let C = -1; C <= 1; C++)
        {
            AddMesh(G, new THREE.CylinderGeometry(0.075, 0.085, 1.25, 8), Materials.BlackenedIron, [C * 0.22, 0.88, (R - 0.5) * 0.26], [0.42 + R * 0.24, 0, SideSign * -0.22]);
        }
    }
    return G;
}

export function ConstructMaritimeHelicopter(Materials)
{
    const G = new THREE.Group();
    G.name = 'MaritimeAswHelicopter';

    // Faceted stealth NH90 / MH-60R main cabin fuselage
    const Cabin = new THREE.BoxGeometry(2.15, 1.58, 5.4);
    AddMesh(G, Cabin, Materials.HeliOliveGrey, [0, 1.38, 0.4]);
    // Tapered forward nose cone + sloped armored windshield glazing
    const Nose = new THREE.ConeGeometry(1.35, 2.85, 6);
    AddMesh(G, Nose, Materials.HeliOliveGrey, [0, 1.18, 4.25], [Math.PI * 0.52, Math.PI / 6, 0], [0.95, 1.0, 0.78]);
    AddMesh(G, new THREE.BoxGeometry(1.88, 0.72, 1.35), Materials.HeliCanopyGlass, [0, 1.72, 3.25], [0.48, 0, 0]);
    // Side cabin windows + recessed sliding doors + stubby landing gear sponsons
    for (const S of [-1, 1])
    {
        AddMesh(G, new THREE.BoxGeometry(0.12, 0.54, 2.2), Materials.HeliCanopyGlass, [S * 1.08, 1.52, 0.85]);
        AddMesh(G, new THREE.BoxGeometry(0.68, 0.56, 2.15), Materials.HeliOliveGrey, [S * 1.32, 0.85, -0.35]);
        // Main landing gear struts + rubber tires
        AddMesh(G, new THREE.CylinderGeometry(0.06, 0.06, 0.65, 6), Materials.ChromePiston, [S * 1.38, 0.42, -0.45]);
        AddMesh(G, new THREE.CylinderGeometry(0.32, 0.32, 0.22, 12), Materials.BootTopDark, [S * 1.38, 0.32, -0.45], [0, 0, Math.PI * 0.5]);
        // Twin top turbine engine nacelles & dark infrared-suppressed exhaust nozzles
        AddMesh(G, new THREE.CylinderGeometry(0.36, 0.42, 2.8, 10), Materials.HeliOliveGrey, [S * 0.62, 2.38, 0.35], [Math.PI * 0.5, 0, 0]);
        AddMesh(G, new THREE.CylinderGeometry(0.28, 0.32, 0.45, 10), Materials.BlackenedIron, [S * 0.62, 2.38, -1.12], [Math.PI * 0.5, 0, 0]);
    }
    // Nose wheel + chin EO/IR FLIR turret ball + ventral surface-search radome
    AddMesh(G, new THREE.CylinderGeometry(0.22, 0.22, 0.16, 10), Materials.BootTopDark, [0, 0.22, 3.85], [0, 0, Math.PI * 0.5]);
    AddMesh(G, new THREE.SphereGeometry(0.28, 12, 10), Materials.BlackenedIron, [0, 0.72, 4.95]);
    AddMesh(G, new THREE.CylinderGeometry(0.68, 0.56, 0.34, 14), Materials.StealthSuperGrey, [0, 0.52, 1.85]);

    // Tapered tailboom + swept vertical fin + horizontal stabilator + 4-blade tail rotor
    const TailPts = [new THREE.Vector3(0, 1.55, -2.1), new THREE.Vector3(0, 1.72, -5.6), new THREE.Vector3(0, 1.88, -8.8)];
    AddMesh(G, ConstructTaperedPathTube(TailPts, [0.68, 0.42, 0.22], 10), Materials.HeliOliveGrey);
    AddMesh(G, new THREE.BoxGeometry(0.22, 2.25, 1.32), Materials.HeliOliveGrey, [0, 2.75, -8.65], [-0.42, 0, 0]);
    AddMesh(G, new THREE.BoxGeometry(2.85, 0.14, 0.78), Materials.HeliOliveGrey, [0, 1.85, -7.85]);
    // 4-blade tail rotor
    for (let B = 0; B < 4; B++)
    {
        AddMesh(G, new THREE.BoxGeometry(0.06, 1.55, 0.18), Materials.BootTopDark, [0.24, 3.35, -8.85], [B * Math.PI * 0.5, 0, 0]);
    }

    // Detailed 4-blade main rotor mast + swashplate + 4 swept blades FOLDED neatly aft along tailboom!
    AddMesh(G, new THREE.CylinderGeometry(0.26, 0.36, 0.85, 12), Materials.BlackenedIron, [0, 2.62, 0.65]);
    AddMesh(G, new THREE.CylinderGeometry(0.54, 0.54, 0.18, 14), Materials.CableSteel, [0, 2.98, 0.65]);
    for (const [BX, BY, Yaw] of [[-0.58, 3.04, -0.05], [-0.22, 3.08, -0.02], [0.22, 3.08, 0.02], [0.58, 3.04, 0.05]])
    {
        AddMesh(G, new THREE.BoxGeometry(0.28, 0.055, 7.6), Materials.BootTopDark, [BX, BY, -3.1], [0, Yaw, 0]);
        // Yellow rotor tip warning stripe
        AddMesh(G, new THREE.BoxGeometry(0.29, 0.06, 0.45), Materials.SubmersibleYellow, [BX * 1.15, BY, -6.65], [0, Yaw, 0]);
    }
    return G;
}

//------------------------------------------------------------------------------------------------------------------------
//                           18TH-CENTURY TALL-SHIP RIGGING, CANNONS, BELFRY & DECK FITTINGS
//------------------------------------------------------------------------------------------------------------------------

export function ConstructNavalCarriageCannon(Materials, Scale = 1.0)
{
    const G = new THREE.Group();
    G.name = 'NavalCarriageCannon';
    // Stepped oak gun carriage cheeks painted Royal Navy gunport crimson
    for (const SX of [-0.26, 0.26])
    {
        AddMesh(G, new THREE.BoxGeometry(0.12, 0.42, 1.18), Materials.GunportCrimson, [SX, 0.34, 0]);
        AddMesh(G, new THREE.BoxGeometry(0.12, 0.22, 0.72), Materials.GunportCrimson, [SX, 0.56, 0.18]);
        // Wooden truck wheels
        for (const WZ of [-0.38, 0.38])
        {
            AddMesh(G, new THREE.CylinderGeometry(0.15, 0.15, 0.10, 10), Materials.FrigateOakHull, [SX * 1.25, 0.15, WZ], [0, 0, Math.PI * 0.5]);
        }
    }
    // Tapered blackened bronze cannon barrel with reinforcing rings + cascabel breech knob
    AddMesh(G, new THREE.CylinderGeometry(0.11, 0.18, 1.85, 12), Materials.BlackenedIron, [0, 0.62, 0.42], [Math.PI * 0.5, 0, 0]);
    for (const RZ of [-0.35, 0.15, 0.72, 1.28])
    {
        AddMesh(G, new THREE.TorusGeometry(0.145 - RZ * 0.025, 0.024, 6, 12), Materials.BlackenedIron, [0, 0.62, RZ]);
    }
    AddMesh(G, new THREE.SphereGeometry(0.11, 8, 8), Materials.BlackenedIron, [0, 0.62, -0.58]);
    G.scale.setScalar(Scale);
    return G;
}

export function ConstructShipBelfry(Materials)
{
    const G = new THREE.Group();
    G.name = 'ShipBelfry';
    for (const SX of [-0.42, 0.42])
    {
        AddMesh(G, new THREE.BoxGeometry(0.14, 1.55, 0.16), Materials.FrigateOakHull, [SX, 0.78, 0]);
    }
    // Curved carved canopy roof + turned brass ship's bell
    AddMesh(G, new THREE.BoxGeometry(1.18, 0.16, 0.65), Materials.FrigateOakHull, [0, 1.62, 0]);
    AddMesh(G, new THREE.BoxGeometry(0.95, 0.12, 0.52), Materials.NavalBrass, [0, 1.76, 0]);
    AddMesh(G, new THREE.CylinderGeometry(0.10, 0.28, 0.44, 12), Materials.NavalBrass, [0, 1.24, 0]);
    AddMesh(G, new THREE.SphereGeometry(0.08, 8, 8), Materials.NavalBrass, [0, 0.98, 0]);
    return G;
}

export function ConstructDoubleCapstan(Materials)
{
    const G = new THREE.Group();
    G.name = 'ShipCapstan';
    AddMesh(G, new THREE.CylinderGeometry(0.88, 0.94, 0.14, 14), Materials.BlackenedIron, [0, 0.07, 0]);
    AddMesh(G, new THREE.CylinderGeometry(0.46, 0.68, 1.15, 12), Materials.FrigateOakHull, [0, 0.68, 0]);
    AddMesh(G, new THREE.CylinderGeometry(0.76, 0.66, 0.36, 12), Materials.FrigateOakHull, [0, 1.38, 0]);
    AddMesh(G, new THREE.CylinderGeometry(0.78, 0.78, 0.06, 12), Materials.NavalBrass, [0, 1.58, 0]);
    // 6 protruding wooden capstan bars
    for (let I = 0; I < 6; I++)
    {
        const A = (I / 6) * Math.PI * 2;
        AddMesh(G, new THREE.BoxGeometry(0.08, 0.08, 2.2), Materials.SparTimber, [Math.sin(A) * 1.1, 1.38, Math.cos(A) * 1.1], [0, A, 0]);
    }
    return G;
}

export function ConstructSpokedHelmWheel(Materials)
{
    const G = new THREE.Group();
    G.name = 'SpokedHelmWheel';
    // Pedestal frame + compass binnacle box with glowing brass hood
    AddMesh(G, new THREE.BoxGeometry(0.45, 1.05, 0.95), Materials.FrigateOakHull, [0, 0.52, 0]);
    AddMesh(G, new THREE.BoxGeometry(0.68, 1.18, 0.72), Materials.FrigateOakHull, [0, 0.59, 1.15]);
    AddMesh(G, new THREE.SphereGeometry(0.28, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), Materials.NavalBrass, [0, 1.18, 1.15]);
    AddMesh(G, new THREE.SphereGeometry(0.14, 8, 8), Materials.WarmCabinGlass, [0, 1.24, 0.92]);

    // Twin spoked wheels with 8 turned handles each
    for (const WZ of [-0.52, 0.52])
    {
        AddMesh(G, new THREE.TorusGeometry(0.74, 0.055, 8, 20), Materials.SparTimber, [0, 1.08, WZ]);
        AddMesh(G, new THREE.CylinderGeometry(0.14, 0.14, 0.14, 10), Materials.NavalBrass, [0, 1.08, WZ], [Math.PI * 0.5, 0, 0]);
        for (let S = 0; S < 8; S++)
        {
            const A = (S / 8) * Math.PI * 2;
            AddMesh(G, new THREE.CylinderGeometry(0.025, 0.032, 1.88, 6), Materials.SparTimber, [0, 1.08, WZ], [0, 0, A]);
        }
    }
    return G;
}

export function ConstructShroudBankWithRatlines(TopPt, BotPts, Materials, RungCount = 16)
{
    const G = new THREE.Group();
    G.name = 'ShroudBankWithRatlines';

    // Standing shroud ropes + wooden deadeye pairs + iron chainplate straps
    for (let I = 0; I < BotPts.length; I++)
    {
        const TopOffset = TopPt.clone().add(new THREE.Vector3(0, 0, (I - (BotPts.length - 1) * 0.5) * 0.16));
        AddMesh(G, ConstructTaperedPathTube([TopOffset, BotPts[I]], 0.048, 5), Materials.TarredRigging);
        // Deadeye pulley blocks at chainwale
        AddMesh(G, new THREE.CylinderGeometry(0.16, 0.16, 0.10, 10), Materials.FrigateOakHull, [BotPts[I].x, BotPts[I].y + 0.58, BotPts[I].z], [0, 0, Math.PI * 0.5]);
        AddMesh(G, new THREE.CylinderGeometry(0.16, 0.16, 0.10, 10), Materials.FrigateOakHull, [BotPts[I].x, BotPts[I].y + 0.12, BotPts[I].z], [0, 0, Math.PI * 0.5]);
        // Iron chainplate strap bolted down hull side
        AddMesh(G, new THREE.BoxGeometry(0.06, 1.45, 0.10), Materials.BlackenedIron, [BotPts[I].x * 0.985, BotPts[I].y - 0.65, BotPts[I].z]);
    }

    // Horizontal rope ratline rungs spanning outer shrouds (creating iconic tall-ship ladder grid!)
    const FirstTop = TopPt.clone().add(new THREE.Vector3(0, 0, -(BotPts.length - 1) * 0.08));
    const LastTop = TopPt.clone().add(new THREE.Vector3(0, 0, (BotPts.length - 1) * 0.08));
    const FirstBot = BotPts[0];
    const LastBot = BotPts[BotPts.length - 1];

    for (let R = 1; R <= RungCount; R++)
    {
        const T = 0.08 + (R / (RungCount + 1)) * 0.84;
        const Left = FirstBot.clone().lerp(FirstTop, T);
        const Right = LastBot.clone().lerp(LastTop, T);
        AddMesh(G, ConstructTaperedPathTube([Left, Right], 0.022, 4), Materials.TarredRigging);
    }
    return G;
}

//------------------------------------------------------------------------------------------------------------------------
//                                      HULL-CONFORMING CURVED STENCIL DECAL PATCH
//------------------------------------------------------------------------------------------------------------------------

export function ConstructHullStencilPatch(HullSpec, UStart, UEnd, VMin, VMax, SideSign, Material)
{
    const SegU = 12;
    const SegV = 4;
    const Positions = [];
    const Uvs = [];
    const Indices = [];

    for (let IV = 0; IV <= SegV; IV++)
    {
        const TV = IV / SegV;
        const V = VMin + (VMax - VMin) * TV;
        for (let IU = 0; IU <= SegU; IU++)
        {
            const TU = IU / SegU;
            const U = UStart + (UEnd - UStart) * TU;
            const Pt = EvaluateHullPoint(HullSpec, U, V, SideSign);
            Positions.push(Pt[0] + SideSign * 0.09, Pt[1], Pt[2]);
            // Flip U horizontally on starboard side so text always reads left-to-right from outside!
            Uvs.push(SideSign > 0 ? (1.0 - TU) : TU, TV);
        }
    }

    const Stride = SegU + 1;
    for (let IV = 0; IV < SegV; IV++)
    {
        for (let IU = 0; IU < SegU; IU++)
        {
            const A = IV * Stride + IU;
            const B = A + 1;
            const C = A + Stride;
            const D = C + 1;
            if (SideSign > 0)
            {
                Indices.push(A, D, B, A, C, D);
            }
            else
            {
                Indices.push(A, B, D, A, D, C);
            }
        }
    }

    const Geo = new THREE.BufferGeometry();
    Geo.setAttribute('position', new THREE.Float32BufferAttribute(Positions, 3));
    Geo.setAttribute('uv', new THREE.Float32BufferAttribute(Uvs, 2));
    Geo.setIndex(Indices);
    Geo.computeVertexNormals();
    return new THREE.Mesh(Geo, Material);
}
