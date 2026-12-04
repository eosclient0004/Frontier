/*============================================================================================================================================
                                                            VESSELDESIGNS.JS
============================================================================================================================================*/
// 🧩 Four distinct, non-blocky naval-architect vessel designs built from lofted spline hull lines and precision marine outfitting.

import * as THREE from '../ParticleEditor/Vendor/three.esm.min.js';
import {
    ClampScalar,
    SmoothStep,
    EvaluateHullPoint,
    ConstructLoftedHull,
    ConstructCamberedDeck,
    ConstructSheerBulwark,
    ConstructSweptDeckhouse,
    ConstructTaperedPathTube,
    ConstructBillowingSail,
    ConstructTriangularSail,
    ConstructLifeboatHull,
    ConstructFineRailing
} from './HullLoftBuilder.js';
import {
    ConstructTwinBollard,
    ConstructLifebuoyRing,
    ConstructCompanionwayStaircase,
    ConstructCagedLadder,
    ConstructAnchorWindlass,
    ConstructCargoWinch,
    ConstructDoradeCowlVentilator,
    ConstructBridgeWingTelegraph,
    ConstructCorrugatedLabContainer,
    ConstructKnuckleBoomCrane,
    ConstructDeepSeaRov,
    ConstructArmoredCableWinch,
    ConstructEnclosedPolarLifeboat,
    ConstructHelideckPerimeterNetting,
    ConstructNavalStealthTurret,
    ConstructMk41VlsDeck,
    ConstructQuadMissileLauncher,
    ConstructRemoteAutocannon,
    ConstructRamCiwsLauncher,
    ConstructSrbocDecoyLauncher,
    ConstructMaritimeHelicopter,
    ConstructNavalCarriageCannon,
    ConstructShipBelfry,
    ConstructDoubleCapstan,
    ConstructSpokedHelmWheel,
    ConstructShroudBankWithRatlines,
    ConstructHullStencilPatch
} from './VesselDetails.js';

function EnableShadows(Root)
{
    Root.traverse(Part =>
    {
        if (Part.isMesh)
        {
            Part.castShadow = true;
            Part.receiveShadow = true;
        }
    });
}

function AddPart(Parent, Geometry, Material, Pos = [0, 0, 0], Rot = [0, 0, 0], Scale = [1, 1, 1], Name = '')
{
    const Part = new THREE.Mesh(Geometry, Material);
    Part.position.set(Pos[0], Pos[1], Pos[2]);
    Part.rotation.set(Rot[0], Rot[1], Rot[2]);
    Part.scale.set(Scale[0], Scale[1], Scale[2]);
    if (Name) Part.name = Name;
    Parent.add(Part);
    return Part;
}

function SampleSheerCurve(Spec, UStart, UEnd, SideSign, Steps, YOffset = 0, Inset = 0.25)
{
    const Points = [];
    for (let I = 0; I <= Steps; I++)
    {
        const U = UStart + (UEnd - UStart) * (I / Steps);
        const Pt = EvaluateHullPoint(Spec, U, 1.0, SideSign);
        const X = SideSign * Math.max(0.05, Math.abs(Pt[0]) - Inset);
        Points.push(new THREE.Vector3(X, Pt[1] + YOffset, Pt[2]));
    }
    return Points;
}

function AddBulbousBow(Parent, Material, CenterZ, YPos, RadiusX, RadiusY, LengthZ)
{
    const Geo = new THREE.SphereGeometry(1, 24, 18);
    Geo.scale(RadiusX, RadiusY, LengthZ);
    AddPart(Parent, Geo, Material, [0, YPos, CenterZ], [0, 0, 0], [1, 1, 1], 'BulbousBow');
}

function AddAnchorOnBow(Parent, Material, X, Y, Z, SideSign)
{
    const Anchor = new THREE.Group();
    const Shank = new THREE.CylinderGeometry(0.11, 0.14, 2.2, 8);
    AddPart(Anchor, Shank, Material, [0, -0.9, 0]);
    const Crown = new THREE.BoxGeometry(0.95, 0.34, 0.42);
    AddPart(Anchor, Crown, Material, [0, -1.95, 0]);
    const Fluke = new THREE.ConeGeometry(0.28, 1.05, 4);
    AddPart(Anchor, Fluke, Material, [-0.46, -1.52, 0], [0, 0, 0.45]);
    AddPart(Anchor, Fluke, Material, [0.46, -1.52, 0], [0, 0, -0.45]);
    Anchor.position.set(X, Y, Z);
    Anchor.rotation.y = SideSign * 1.18;
    Anchor.rotation.x = 0.22;
    Parent.add(Anchor);
}

//------------------------------------------------------------------------------------------------------------------------
//                                  VESSEL 1: HMS SOVEREIGN — 18TH-CENTURY FRIGATE (54 m)
//------------------------------------------------------------------------------------------------------------------------

export function ConstructAgeOfSailFrigate(Materials)
{
    const Root = new THREE.Group();
    Root.name = 'HMS_Sovereign_Frigate';

    const HullSpec = {
        Length: 54.0,
        StationsU: 88,
        StationsV: 34,
        WaterlineY: 0.45,
        BootTopHeight: 0.48,
        UpperStripeY: 2.35,
        TransomCrown: 0.45,
        UvScaleU: 5.5,
        UvScaleV: 1.8,
        KeelProfile: [
            [0.0, -3.5], [0.06, -4.3], [0.22, -4.55], [0.5, -4.6], [0.80, -4.4], [0.93, -3.4], [1.0, -0.9]
        ],
        SheerProfile: [
            [0.0, 7.25], [0.16, 6.45], [0.35, 5.15], [0.55, 4.75], [0.78, 5.15], [0.92, 5.85], [1.0, 6.45]
        ],
        BeamProfile: [
            [0.0, 4.15], [0.08, 5.25], [0.24, 6.45], [0.50, 6.85], [0.74, 6.55], [0.88, 5.15], [0.96, 2.45], [1.0, 0.05]
        ],
        StemRake: (U, V) =>
        {
            const BowCurve = SmoothStep(0.84, 1.0, U) * Math.pow(V, 1.35) * 4.4;
            const SternRake = (1 - SmoothStep(0.0, 0.14, U)) * V * (-2.3);
            return BowCurve + SternRake;
        },
        SectionLaw: (U, V, H) =>
        {
            const Bilge = Math.pow(Math.sin(Math.min(1, H) * Math.PI * 0.58), 0.72);
            // Authentic 18th-century inward tumblehome above waterline
            const TumbleWeight = SmoothStep(0.05, 0.25, U) * (1 - SmoothStep(0.76, 0.94, U));
            const Tumblehome = TumbleWeight * Math.pow(Math.max(0, H - 0.52) / 0.48, 1.65) * 0.21;
            const BowFlare = SmoothStep(0.82, 0.98, U) * Math.pow(Math.max(0, H - 0.55), 1.4) * 0.14;
            return Math.max(0.02, Bilge - Tumblehome + BowFlare);
        }
    };

    const HullGeo = ConstructLoftedHull(HullSpec);
    const HullParts = new THREE.Mesh(HullGeo, Materials.FrigateHullPainted);
    HullParts.name = 'FrigateLoftedHull';
    Root.add(HullParts);

    // Cambered planked main deck + raised quarterdeck & forecastle
    AddPart(Root, ConstructCamberedDeck(HullSpec, { Camber: 0.34, YOffset: -0.78, Inset: 0.28, UvScale: 0.26 }), Materials.TeakDeck, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'MainDeck');
    AddPart(Root, ConstructCamberedDeck(HullSpec, { Camber: 0.26, UStart: 0.0, UEnd: 0.33, YOffset: 0.02, Inset: 0.18, UvScale: 0.26 }), Materials.TeakDeck, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'QuarterDeck');
    AddPart(Root, ConstructCamberedDeck(HullSpec, { Camber: 0.24, UStart: 0.77, UEnd: 0.99, YOffset: -0.08, Inset: 0.22, UvScale: 0.26 }), Materials.TeakDeck, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'ForecastleDeck');

    // Heavy wooden sheer bulwarks + carved curved oak wales along hull broadside
    AddPart(Root, ConstructSheerBulwark(HullSpec, { Height: 0.85, Thickness: 0.32, FlareAngle: -0.08 }), Materials.FrigateOakHull, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'SheerBulwark');
    for (const SideSign of [-1, 1])
    {
        for (const WaleV of [0.58, 0.78, 0.98])
        {
            const WalePts = [];
            for (let I = 0; I <= 44; I++)
            {
                const U = I / 44;
                const Pt = EvaluateHullPoint(HullSpec, U, WaleV, SideSign);
                WalePts.push(new THREE.Vector3(Pt[0] + SideSign * 0.10, Pt[1], Pt[2]));
            }
            AddPart(Root, ConstructTaperedPathTube(WalePts, WaleV > 0.9 ? 0.14 : 0.18, 8), Materials.BootTopDark, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'HullWale');
        }

        // Broadside gunports + crimson inner frames + open oak lids with lanyards + multi-ring cannons
        for (let G = 0; G < 10; G++)
        {
            const U = 0.16 + G * 0.068;
            const Pt = EvaluateHullPoint(HullSpec, U, 0.76, SideSign);
            AddPart(Root, new THREE.BoxGeometry(0.24, 0.90, 0.90), Materials.GunportCrimson, [Pt[0] + SideSign * 0.02, Pt[1], Pt[2]]);
            AddPart(Root, new THREE.BoxGeometry(0.18, 0.70, 0.70), Materials.BootTopDark, [Pt[0] + SideSign * 0.07, Pt[1], Pt[2]]);
            AddPart(Root, new THREE.BoxGeometry(0.09, 0.78, 0.84), Materials.FrigateOakHull, [Pt[0] + SideSign * 0.38, Pt[1] + 0.56, Pt[2]], [0, 0, SideSign * -0.95]);
            // Gunport lid lift lanyard ropes
            AddPart(Root, ConstructTaperedPathTube([
                new THREE.Vector3(Pt[0] + SideSign * 0.62, Pt[1] + 0.72, Pt[2] - 0.24),
                new THREE.Vector3(Pt[0] + SideSign * 0.10, Pt[1] + 1.12, Pt[2] - 0.24)
            ], 0.02, 4), Materials.TarredRigging);
            const Barrel = new THREE.CylinderGeometry(0.11, 0.17, 1.45, 10);
            AddPart(Root, Barrel, Materials.BlackenedIron, [Pt[0] + SideSign * 0.48, Pt[1] - 0.05, Pt[2]], [0, 0, SideSign * Math.PI * 0.5], [1, 1, 1], 'BroadsideCannon');
            AddPart(Root, new THREE.TorusGeometry(0.13, 0.025, 6, 10), Materials.BlackenedIron, [Pt[0] + SideSign * 1.12, Pt[1] - 0.05, Pt[2]], [0, Math.PI * 0.5, 0]);
        }

        // Upper-deck full 3D wooden carriage guns on quarterdeck & waist
        for (const GunZ of [-8.0, -11.4, -14.8, 16.5])
        {
            const U = ClampScalar((GunZ + 27) / 54, 0.08, 0.92);
            const Pt = EvaluateHullPoint(HullSpec, U, 0.96, SideSign);
            const CarGun = ConstructNavalCarriageCannon(Materials, 0.92);
            CarGun.position.set(Pt[0] - SideSign * 1.18, GunZ < 0 ? 5.65 : 5.32, GunZ);
            CarGun.rotation.y = SideSign * Math.PI * 0.5;
            Root.add(CarGun);
        }

        // External hull oak boarding cleats midships
        for (let S = 0; S < 7; S++)
        {
            const VStep = 0.54 + S * 0.068;
            const SPt = EvaluateHullPoint(HullSpec, 0.44, VStep, SideSign);
            AddPart(Root, new THREE.BoxGeometry(0.18, 0.09, 0.72), Materials.FrigateOakHull, [SPt[0] + SideSign * 0.12, SPt[1], SPt[2]]);
        }

        // Projecting chainwales (channels) for mast shrouds + cathead oak beam at bow
        for (const ChanZ of [11.8, -2.2, -15.4])
        {
            const U = ClampScalar((ChanZ + 27) / 54, 0.08, 0.92);
            const Pt = EvaluateHullPoint(HullSpec, U, 0.90, SideSign);
            AddPart(Root, new THREE.BoxGeometry(1.22, 0.24, 5.1), Materials.FrigateOakHull, [Pt[0] + SideSign * 0.56, Pt[1], ChanZ]);
        }
        // Projecting oak cathead timber & tarred anchor hawser
        AddPart(Root, new THREE.BoxGeometry(2.4, 0.34, 0.38), Materials.FrigateOakHull, [SideSign * 3.85, 6.22, 22.8], [0, SideSign * -0.25, SideSign * 0.14]);
        AddPart(Root, ConstructTaperedPathTube([
            new THREE.Vector3(SideSign * 4.45, 5.1, 22.8),
            new THREE.Vector3(SideSign * 3.15, 5.5, 25.4),
            new THREE.Vector3(SideSign * 1.65, 5.8, 26.5)
        ], 0.09, 6), Materials.TarredRigging);

        // Ornate quarter-galleries sweeping around stern corners
        const QPt = EvaluateHullPoint(HullSpec, 0.04, 0.86, SideSign);
        AddPart(Root, new THREE.CylinderGeometry(0.76, 0.56, 2.45, 12), Materials.FrigateOakHull, [QPt[0] + SideSign * 0.15, QPt[1] - 0.2, QPt[2] - 0.6]);
        AddPart(Root, new THREE.CylinderGeometry(0.79, 0.79, 0.95, 12), Materials.WarmCabinGlass, [QPt[0] + SideSign * 0.18, QPt[1] + 0.05, QPt[2] - 0.6]);
        AddPart(Root, new THREE.TorusGeometry(0.80, 0.06, 6, 14), Materials.NavalBrass, [QPt[0] + SideSign * 0.18, QPt[1] + 0.56, QPt[2] - 0.6], [Math.PI * 0.5, 0, 0]);
        AddPart(Root, new THREE.TorusGeometry(0.80, 0.06, 6, 14), Materials.NavalBrass, [QPt[0] + SideSign * 0.18, QPt[1] - 0.48, QPt[2] - 0.6], [Math.PI * 0.5, 0, 0]);
        AddPart(Root, new THREE.SphereGeometry(0.78, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), Materials.NavalBrass, [QPt[0] + SideSign * 0.15, QPt[1] + 0.98, QPt[2] - 0.6]);
    }

    // Ornate raked stern cabin gallery windows + golden taffrail + 3 hexagonal brass stern lanterns + rudder blade
    const SternTop = EvaluateHullPoint(HullSpec, 0.0, 0.92, 1);
    const SternZ = SternTop[2] - 0.45;
    for (let W = -2; W <= 2; W++)
    {
        AddPart(Root, new THREE.BoxGeometry(1.05, 1.48, 0.18), Materials.WarmCabinGlass, [W * 1.32, SternTop[1] - 0.85, SternZ - 0.12], [-0.26, 0, 0]);
        AddPart(Root, new THREE.BoxGeometry(0.16, 1.66, 0.28), Materials.NavalBrass, [W * 1.32 - 0.58, SternTop[1] - 0.85, SternZ - 0.15], [-0.26, 0, 0]);
        // Horizontal window sash mullion bars
        AddPart(Root, new THREE.BoxGeometry(1.08, 0.06, 0.22), Materials.NavalBrass, [W * 1.32, SternTop[1] - 0.85, SternZ - 0.14], [-0.26, 0, 0]);
    }
    AddPart(Root, new THREE.BoxGeometry(0.16, 1.66, 0.28), Materials.NavalBrass, [2 * 1.32 + 0.58, SternTop[1] - 0.85, SternZ - 0.15], [-0.26, 0, 0]);
    AddPart(Root, new THREE.BoxGeometry(7.3, 0.26, 0.36), Materials.NavalBrass, [0, SternTop[1] + 0.20, SternZ - 0.46], [-0.26, 0, 0]);
    AddPart(Root, new THREE.BoxGeometry(6.9, 0.24, 0.32), Materials.NavalBrass, [0, SternTop[1] - 1.72, SternZ + 0.06], [-0.26, 0, 0]);
    // 3 Ornate Hexagonal Poop Lanterns on gilded brackets across taffrail
    for (const [LX, LY, LScale] of [[-2.35, 0.98, 0.82], [0, 1.32, 1.05], [2.35, 0.98, 0.82]])
    {
        AddPart(Root, new THREE.CylinderGeometry(0.32 * LScale, 0.22 * LScale, 0.86 * LScale, 6), Materials.WarmCabinGlass, [LX, SternTop[1] + LY, SternZ - 1.02]);
        AddPart(Root, new THREE.ConeGeometry(0.42 * LScale, 0.46 * LScale, 6), Materials.NavalBrass, [LX, SternTop[1] + LY + 0.62 * LScale, SternZ - 1.02]);
        AddPart(Root, new THREE.ConeGeometry(0.24 * LScale, 0.28 * LScale, 6), Materials.NavalBrass, [LX, SternTop[1] + LY - 0.55 * LScale, SternZ - 1.02], [Math.PI, 0, 0]);
    }
    // Carved oak rudder blade with iron pintle straps
    AddPart(Root, new THREE.BoxGeometry(0.48, 6.4, 1.85), Materials.FrigateOakHull, [0, -0.4, -27.2]);
    for (const RY of [-2.2, -0.6, 1.0, 2.2])
    {
        AddPart(Root, new THREE.BoxGeometry(0.56, 0.14, 2.05), Materials.BlackenedIron, [0, RY, -26.8]);
    }

    // Sweeping beakhead, gilded trailboards & sculpted carved figurehead scroll
    const BeakPts = [
        new THREE.Vector3(0, 2.2, 26.8),
        new THREE.Vector3(0, 4.1, 29.8),
        new THREE.Vector3(0, 5.7, 32.8),
        new THREE.Vector3(0, 6.7, 34.4)
    ];
    AddPart(Root, ConstructTaperedPathTube(BeakPts, [0.55, 0.42, 0.30, 0.16], 10), Materials.FrigateOakHull, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'BeakheadKnee');
    for (const SideSign of [-1, 1])
    {
        const RailPts = [
            new THREE.Vector3(SideSign * 1.45, 5.4, 27.6),
            new THREE.Vector3(SideSign * 0.85, 5.8, 30.8),
            new THREE.Vector3(SideSign * 0.28, 6.45, 33.8)
        ];
        AddPart(Root, ConstructTaperedPathTube(RailPts, [0.15, 0.12, 0.08], 8), Materials.NavalBrass, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'GildedTrailboard');
    }
    const FigurePts = [
        new THREE.Vector3(0, 5.9, 33.4),
        new THREE.Vector3(0, 6.7, 34.6),
        new THREE.Vector3(0, 7.5, 35.1),
        new THREE.Vector3(0, 7.8, 34.5)
    ];
    AddPart(Root, ConstructTaperedPathTube(FigurePts, [0.22, 0.36, 0.28, 0.14], 10), Materials.NavalBrass, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'CarvedFigurehead');

    // Long raked bowsprit + jibboom + martingale dolphin-striker spar & bobstays!
    const BowspritBase = new THREE.Vector3(0, 5.4, 24.5);
    const BowspritMid = new THREE.Vector3(0, 8.6, 35.5);
    const BowspritTip = new THREE.Vector3(0, 12.1, 46.8);
    AddPart(Root, ConstructTaperedPathTube([BowspritBase, BowspritMid, BowspritTip], [0.46, 0.30, 0.13], 12), Materials.SparTimber, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'Bowsprit');
    const DolphinTip = new THREE.Vector3(0, 5.4, 36.2);
    AddPart(Root, ConstructTaperedPathTube([BowspritMid, DolphinTip], [0.14, 0.07], 8), Materials.SparTimber, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'MartingaleDolphinStriker');
    AddPart(Root, ConstructTaperedPathTube([new THREE.Vector3(0, 2.5, 27.6), BowspritMid], 0.06, 5), Materials.TarredRigging);
    AddPart(Root, ConstructTaperedPathTube([new THREE.Vector3(0, 3.3, 29.2), DolphinTip], 0.05, 5), Materials.TarredRigging);
    AddPart(Root, ConstructTaperedPathTube([DolphinTip, BowspritTip], 0.045, 5), Materials.TarredRigging);

    // Ultra-detailed deck furniture: slatted oak cargo gratings, double capstan with bars, carved belfry, spoked helm wheel + binnacle, coils & nested launches!
    for (const GrateZ of [5.5, -6.2])
    {
        AddPart(Root, new THREE.BoxGeometry(3.35, 0.38, 3.95), Materials.FrigateOakHull, [0, 4.35, GrateZ]);
        AddPart(Root, new THREE.BoxGeometry(2.85, 0.44, 3.45), Materials.DeckGrating, [0, 4.38, GrateZ]);
    }
    const Capstan = ConstructDoubleCapstan(Materials);
    Capstan.position.set(0, 5.28, -9.8);
    Root.add(Capstan);

    const Belfry = ConstructShipBelfry(Materials);
    Belfry.position.set(0, 5.38, 15.8);
    Root.add(Belfry);

    const HelmWheel = ConstructSpokedHelmWheel(Materials);
    HelmWheel.position.set(0, 5.75, -18.4);
    Root.add(HelmWheel);

    // Coiled hemp rope stacks along waist deck
    for (const [RX, RZ] of [[-2.8, 9.2], [2.8, 9.2], [-3.2, -3.6], [3.2, -3.6]])
    {
        for (let C = 0; C < 3; C++)
        {
            AddPart(Root, new THREE.TorusGeometry(0.42 - C * 0.08, 0.065, 6, 14), Materials.WeatheredCanvas, [RX, 4.46 + C * 0.09, RZ], [Math.PI * 0.5, 0, 0]);
        }
    }

    // Two nested clinker-built ship's boats resting on oak waist skid beams
    for (const SkidZ of [2.2, 6.8])
    {
        AddPart(Root, new THREE.BoxGeometry(3.8, 0.24, 0.28), Materials.FrigateOakHull, [0, 4.82, SkidZ]);
    }
    const LaunchGeo = ConstructLifeboatHull(8.4, 2.55, 1.15);
    const Launch = new THREE.Mesh(LaunchGeo, [Materials.FrigateOakHull, Materials.FrigateOakHull, Materials.SparTimber, Materials.SparTimber]);
    Launch.position.set(0, 5.35, 4.5);
    Root.add(Launch);
    const CutterGeo = ConstructLifeboatHull(5.6, 1.72, 0.78);
    const Cutter = new THREE.Mesh(CutterGeo, [Materials.WhiteSuperstructure, Materials.WhiteSuperstructure, Materials.SparTimber, Materials.SparTimber]);
    Cutter.position.set(0, 5.82, 4.5);
    Root.add(Cutter);

    // Quarterdeck teak companionway stairs down to waist
    for (const SideSign of [-1, 1])
    {
        const QStair = ConstructCompanionwayStaircase(2.4, 1.25, 0.95, Materials, Materials.FrigateOakHull);
        QStair.position.set(SideSign * 3.6, 4.35, -7.2);
        QStair.rotation.y = Math.PI;
        Root.add(QStair);
    }

    // Cathead anchors
    AddAnchorOnBow(Root, Materials.BlackenedIron, 4.45, 5.05, 22.8, 1);
    AddAnchorOnBow(Root, Materials.BlackenedIron, -4.45, 5.05, 22.8, -1);

    // Helper for tapered sailing mast + fighting tops + yards + billowing square sails + FULL RATLINE SHROUDS
    const MastSpecs = [
        { Name: 'Foremast', Z: 12.6, DeckY: 4.9, Height: 34.0, BaseR: 0.46, Yards: [[12.5, 18.0, 9.6], [22.2, 14.2, 8.2], [29.8, 10.0, 6.0]] },
        { Name: 'Mainmast', Z: -1.4, DeckY: 4.5, Height: 39.5, BaseR: 0.54, Yards: [[13.5, 21.6, 10.8], [24.6, 16.8, 9.4], [33.6, 11.8, 6.8]] },
        { Name: 'Mizzenmast', Z: -14.8, DeckY: 5.9, Height: 28.0, BaseR: 0.38, Yards: [[12.2, 13.0, 7.2], [19.8, 9.4, 5.6]] }
    ];

    const MastTops = [];
    for (const M of MastSpecs)
    {
        const RakeDx = -Math.sin(0.055) * M.Height;
        const BasePos = new THREE.Vector3(0, M.DeckY, M.Z);
        const MidPos = new THREE.Vector3(0, M.DeckY + M.Height * 0.52, M.Z + RakeDx * 0.52);
        const TopPos = new THREE.Vector3(0, M.DeckY + M.Height, M.Z + RakeDx);
        MastTops.push({ BasePos, MidPos, TopPos, Spec: M });

        AddPart(Root, ConstructTaperedPathTube([BasePos, MidPos, TopPos], [M.BaseR, M.BaseR * 0.62, M.BaseR * 0.24], 12), Materials.SparTimber, [0, 0, 0], [0, 0, 0], [1, 1, 1], M.Name);
        // Iron mast hoop bands along lower mast
        for (let H = 2.0; H < M.Height * 0.42; H += 2.2)
        {
            const F = H / M.Height;
            AddPart(Root, new THREE.TorusGeometry(M.BaseR * (1 - F * 0.42) + 0.03, 0.03, 5, 12), Materials.BlackenedIron, [0, M.DeckY + H, M.Z + RakeDx * F], [Math.PI * 0.5, 0, 0]);
        }

        // Fighting top platform with perimeter rim + crosstrees + topgallant cap
        const TopY = M.DeckY + M.Height * 0.44;
        const TopZ = M.Z + RakeDx * 0.44;
        AddPart(Root, new THREE.CylinderGeometry(M.BaseR * 5.2, M.BaseR * 4.4, 0.28, 12), Materials.FrigateOakHull, [0, TopY, TopZ]);
        AddPart(Root, new THREE.TorusGeometry(M.BaseR * 5.1, 0.08, 6, 16), Materials.FrigateOakHull, [0, TopY + 0.28, TopZ], [Math.PI * 0.5, 0, 0]);
        const CrossY = M.DeckY + M.Height * 0.74;
        const CrossZ = M.Z + RakeDx * 0.74;
        AddPart(Root, new THREE.BoxGeometry(M.BaseR * 6.8, 0.16, 1.45), Materials.FrigateOakHull, [0, CrossY, CrossZ]);
        AddPart(Root, new THREE.BoxGeometry(M.BaseR * 5.4, 0.12, 0.95), Materials.FrigateOakHull, [0, CrossY, CrossZ + 0.75]);

        // Yards & curved billowing square sails + yardarm lifts & footropes
        const YardYaw = 0.24;
        for (let YIdx = 0; YIdx < M.Yards.length; YIdx++)
        {
            const [RelY, YardSpan, SailH] = M.Yards[YIdx];
            const Frac = RelY / M.Height;
            const CenterY = M.DeckY + RelY;
            const CenterZ = M.Z + RakeDx * Frac + 0.55;

            const YardGroup = new THREE.Group();
            YardGroup.position.set(0, CenterY, CenterZ);
            YardGroup.rotation.y = YardYaw;

            const YardPts = [
                new THREE.Vector3(-YardSpan * 0.52, 0, 0),
                new THREE.Vector3(0, 0, 0),
                new THREE.Vector3(YardSpan * 0.52, 0, 0)
            ];
            AddPart(YardGroup, ConstructTaperedPathTube(YardPts, [0.11, 0.23 - YIdx * 0.04, 0.11], 8), Materials.SparTimber);
            // Footropes sagging beneath yardarm + lift ropes to mast above
            const FootPts = [
                new THREE.Vector3(-YardSpan * 0.46, -0.08, -0.15),
                new THREE.Vector3(0, -0.92, -0.32),
                new THREE.Vector3(YardSpan * 0.46, -0.08, -0.15)
            ];
            AddPart(YardGroup, ConstructTaperedPathTube(FootPts, 0.025, 4), Materials.TarredRigging);
            for (const EndS of [-1, 1])
            {
                AddPart(YardGroup, ConstructTaperedPathTube([
                    new THREE.Vector3(EndS * YardSpan * 0.48, 0.08, 0),
                    new THREE.Vector3(0, Math.min(7.5, SailH * 0.72), -0.52)
                ], 0.026, 4), Materials.TarredRigging);
            }

            const SailGeo = ConstructBillowingSail({
                TopWidth: YardSpan * 0.94,
                BottomWidth: YardSpan * (YIdx === 0 ? 1.04 : 1.08),
                Height: SailH,
                BellyDepth: SailH * 0.25,
                ArchCut: YIdx === 0 ? SailH * 0.14 : SailH * 0.06
            });
            const Sail = new THREE.Mesh(SailGeo, Materials.CanvasSail);
            Sail.position.set(0, -SailH, 0.05);
            Sail.name = `${M.Name}_Sail_${YIdx}`;
            YardGroup.add(Sail);

            Root.add(YardGroup);
        }

        // Standing lower shrouds WITH full horizontal ratline rope ladders + deadeyes + chainplates!
        const UChan = ClampScalar((M.Z - 0.8 + 27) / 54, 0.08, 0.92);
        for (const SideSign of [-1, 1])
        {
            const AnchorPt = EvaluateHullPoint(HullSpec, UChan, 0.90, SideSign);
            const LowerBotPts = [];
            for (let S = -2; S <= 2; S++)
            {
                LowerBotPts.push(new THREE.Vector3(AnchorPt[0] + SideSign * 0.88, AnchorPt[1] + 0.12, M.Z - 0.8 + S * 1.02));
            }
            const LowerTop = new THREE.Vector3(SideSign * M.BaseR * 1.15, TopY - 0.18, TopZ);
            Root.add(ConstructShroudBankWithRatlines(LowerTop, LowerBotPts, Materials, 15));

            // Upper topmast shrouds + ratlines from fighting top rim to crosstrees!
            const UpperBotPts = [];
            for (let S = -1; S <= 1; S++)
            {
                UpperBotPts.push(new THREE.Vector3(SideSign * M.BaseR * 4.5, TopY + 0.18, TopZ + S * 0.92));
            }
            const UpperTop = new THREE.Vector3(SideSign * M.BaseR * 0.75, CrossY - 0.1, CrossZ);
            Root.add(ConstructShroudBankWithRatlines(UpperTop, UpperBotPts, Materials, 10));
        }
    }

    // Triangular jib & staysails running forward from Foremast to Bowsprit
    const Fore = MastTops[0];
    const JibConfigs = [
        [new THREE.Vector3(0, 8.9, 36.2), new THREE.Vector3(0, 26.5, 11.9), new THREE.Vector3(0, 10.6, 22.8), new THREE.Vector3(1.9, 0.2, 0.7)],
        [new THREE.Vector3(0, 10.6, 41.8), new THREE.Vector3(0, 32.8, 11.4), new THREE.Vector3(0, 12.2, 26.2), new THREE.Vector3(2.2, 0.2, 0.8)],
        [new THREE.Vector3(0, 12.0, 46.4), new THREE.Vector3(0, 37.2, 10.9), new THREE.Vector3(0, 14.2, 31.0), new THREE.Vector3(1.8, 0.2, 0.7)]
    ];
    for (const [Tack, Head, Clew, Belly] of JibConfigs)
    {
        AddPart(Root, ConstructTriangularSail(Tack, Head, Clew, Belly, 14), Materials.CanvasSail, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'JibSail');
        AddPart(Root, ConstructTaperedPathTube([Tack, Head], 0.055, 5), Materials.TarredRigging);
    }

    // Aft spanker gaff sail on Mizzenmast
    const Miz = MastTops[2];
    const SpankerA = new THREE.Vector3(0, 8.5, -15.4);
    const SpankerB = new THREE.Vector3(0, 22.8, -16.2);
    const SpankerC = new THREE.Vector3(0.8, 9.6, -28.8);
    AddPart(Root, ConstructTriangularSail(SpankerA, SpankerB, SpankerC, new THREE.Vector3(1.9, 0.2, 0.3), 14), Materials.CanvasSail, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'SpankerSail');
    AddPart(Root, ConstructTaperedPathTube([SpankerA, SpankerC], [0.18, 0.12], 8), Materials.SparTimber);

    // Forestays & backstays linking masts longitudinally
    const Stays = [
        [BowspritMid, new THREE.Vector3(0, 20.8, 12.2)],
        [BowspritTip, Fore.TopPos],
        [new THREE.Vector3(0, 9.2, 12.4), MastTops[1].MidPos],
        [Fore.MidPos, MastTops[1].TopPos],
        [new THREE.Vector3(0, 9.8, -1.5), Miz.MidPos],
        [MastTops[1].MidPos, Miz.TopPos],
        [Miz.TopPos, new THREE.Vector3(0, 7.6, -26.8)]
    ];
    for (const [A, B] of Stays)
    {
        AddPart(Root, ConstructTaperedPathTube([A, B], 0.055, 5), Materials.TarredRigging);
    }

    // Streaming Royal Navy Red Ensign on raked wooden stern flagstaff & mainmast commissioning pennant
    AddPart(Root, ConstructTaperedPathTube([new THREE.Vector3(0, 7.1, -26.5), new THREE.Vector3(0, 13.8, -29.2)], [0.11, 0.05], 8), Materials.SparTimber, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'SternEnsignStaff');
    const EnsignGeo = ConstructBillowingSail({ TopWidth: 4.8, BottomWidth: 4.6, Height: 2.65, BellyDepth: 0.65, ArchCut: 0.0, SegX: 12, SegY: 8 });
    AddPart(Root, EnsignGeo, Materials.EnsignCrimson, [0, 11.1, -31.1], [0, Math.PI * 0.5 + 0.14, 0], [1, 1, 1], 'SternEnsign');
    const PennantGeo = ConstructTriangularSail(
        new THREE.Vector3(0, 43.4, -3.5),
        new THREE.Vector3(0, 44.1, -3.5),
        new THREE.Vector3(2.2, 43.3, -14.5),
        new THREE.Vector3(0.6, 0.1, 0),
        10
    );
    AddPart(Root, PennantGeo, Materials.EnsignCrimson, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'CommissioningPennant');

    EnableShadows(Root);
    return {
        Root,
        Key: 'Frigate',
        Name: 'HMS Sovereign',
        ClassLabel: '18th-Century Three-Masted Frigate',
        Era: 'Historic Age of Sail (c. 1795)',
        Length: 54,
        Beam: 13.7,
        Draft: 4.6,
        Summary: 'Copper-sheathed tumblehome oak hull, rising sheer, sculpted gilded beakhead, 20 broadside cannons, ornate stern cabin gallery, crimson ensign, and full wind-bellied square & jib sail plan.',
        CameraRig: {
            Hero: { Pos: [66, 25, 58], Target: [0, 15.5, 4] },
            BowLow: { Pos: [34, 10.5, 70], Target: [0, 15, 10] },
            Broadside: { Pos: [82, 22, 4], Target: [0, 16, 4] },
            Stern: { Pos: [-46, 19, -54], Target: [0, 14, -4] },
            Detail: { Pos: [20, 12, -26], Target: [0, 8, -18] }
        }
    };
}

//------------------------------------------------------------------------------------------------------------------------
//                              VESSEL 2: SS MERIDIAN — 1930s TRANSATLANTIC OCEAN LINER (148 m)
//------------------------------------------------------------------------------------------------------------------------

export function ConstructOceanLiner(Materials)
{
    const Root = new THREE.Group();
    Root.name = 'SS_Meridian_OceanLiner';

    const HullSpec = {
        Length: 148.0,
        StationsU: 108,
        StationsV: 36,
        WaterlineY: 0.15,
        BootTopHeight: 0.85,
        UpperStripeY: 7.45,
        TransomCrown: 1.65,
        UvScaleU: 10.0,
        UvScaleV: 2.0,
        KeelProfile: [
            [0.0, -3.2], [0.07, -6.8], [0.18, -7.8], [0.5, -7.9], [0.85, -7.6], [0.95, -5.8], [1.0, -1.8]
        ],
        SheerProfile: [
            [0.0, 9.2], [0.16, 8.6], [0.45, 8.15], [0.74, 8.75], [0.90, 10.2], [1.0, 11.4]
        ],
        BeamProfile: [
            [0.0, 0.12], [0.06, 4.9], [0.18, 8.6], [0.38, 10.2], [0.62, 10.2], [0.80, 8.2], [0.92, 4.1], [1.0, 0.04]
        ],
        StemRake: (U, V) =>
        {
            const ClipperBow = SmoothStep(0.84, 1.0, U) * Math.pow(V, 1.25) * 7.8;
            const CruiserStern = (1 - SmoothStep(0.0, 0.14, U)) * Math.pow(V, 1.1) * (-3.8);
            return ClipperBow + CruiserStern;
        },
        SectionLaw: (U, V, H) =>
        {
            const Fullness = 0.34 + 0.38 * (1 - Math.sin(U * Math.PI));
            const Bilge = Math.pow(ClampScalar(H, 0, 1), Fullness);
            // Graceful Atlantic clipper bow flare
            const BowFlare = SmoothStep(0.76, 0.99, U) * Math.pow(Math.max(0, H - 0.35), 1.45) * 0.34;
            const SternTuck = (1 - SmoothStep(0.0, 0.18, U)) * Math.pow(Math.max(0, 0.55 - H), 1.4) * 0.25;
            return ClampScalar(Bilge + BowFlare - SternTuck, 0.01, 1.28);
        }
    };

    const HullGeo = ConstructLoftedHull(HullSpec);
    const HullMesh = new THREE.Mesh(HullGeo, Materials.LinerHullPainted);
    HullMesh.name = 'LinerLoftedHull';
    Root.add(HullMesh);

    // Subtle forefoot bulbous fairing
    AddBulbousBow(Root, Materials.AntiFoulingRed, 72.2, -5.2, 1.25, 1.85, 3.8);

    // Teak weather decks (forecastle, midships promenade base, cruiser stern poop)
    AddPart(Root, ConstructCamberedDeck(HullSpec, { Camber: 0.35, YOffset: -0.05, Inset: 0.22, UvScale: 0.18 }), Materials.TeakDeck, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'MainTeakDeck');
    AddPart(Root, ConstructSheerBulwark(HullSpec, { Height: 1.05, Thickness: 0.24, FlareAngle: 0.08 }), Materials.WhiteSuperstructure, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'LinerBulwark');

    // Fine bow & stern railings + gold bow nameplates + 3 staggered rows of glowing brass-rimmed portholes
    for (const SideSign of [-1, 1])
    {
        Root.add(ConstructHullStencilPatch(HullSpec, 0.84, 0.94, 0.70, 0.82, SideSign, Materials.StencilMeridian));

        const ForeRailPts = SampleSheerCurve(HullSpec, 0.72, 0.99, SideSign, 20, 1.02, 0.18);
        Root.add(ConstructFineRailing(ForeRailPts, { Height: 0.95, StanchionSpacing: 2.2, Material: Materials.StainlessRail }));
        const AftRailPts = SampleSheerCurve(HullSpec, 0.02, 0.24, SideSign, 16, 1.02, 0.18);
        Root.add(ConstructFineRailing(AftRailPts, { Height: 0.95, StanchionSpacing: 2.2, Material: Materials.StainlessRail }));

        // Three rows of brass-rimmed hull portholes conforming cleanly to the lofted steel hull
        const PortRing = new THREE.TorusGeometry(0.26, 0.05, 6, 12);
        const PortGlass = new THREE.CircleGeometry(0.23, 10);
        for (const [RowV, Count, U0, Step] of [[0.62, 30, 0.15, 0.0235], [0.74, 34, 0.12, 0.0225], [0.89, 28, 0.14, 0.0255]])
        {
            for (let P = 0; P < Count; P++)
            {
                const U = U0 + P * Step;
                const Pt = EvaluateHullPoint(HullSpec, U, RowV, SideSign);
                const PtFwd = EvaluateHullPoint(HullSpec, Math.min(1, U + 0.01), RowV, SideSign);
                const Yaw = Math.atan2(PtFwd[0] - Pt[0], PtFwd[2] - Pt[2]);
                AddPart(Root, PortRing, Materials.NavalBrass, [Pt[0] + SideSign * 0.06, Pt[1], Pt[2]], [0, SideSign * Math.PI * 0.5 + Yaw, 0]);
                AddPart(Root, PortGlass, Materials.WarmCabinGlass, [Pt[0] + SideSign * 0.04, Pt[1], Pt[2]], [0, SideSign * Math.PI * 0.5 + Yaw, 0]);
            }
        }
    }

    // Stepped Streamlined Art-Deco Promenade Superstructure (Tier 1 -> Tier 2 -> Tier 3 Bridge)
    const Tier1 = ConstructSweptDeckhouse([
        { Y: 8.1, CenterZ: -2.0, HalfLength: 43.0, HalfWidth: 9.2, ForeRound: 0.75, AftRound: 0.45, ForePinch: 0.74, AftPinch: 0.84, Segments: 56 },
        { Y: 11.4, CenterZ: -2.3, HalfLength: 42.5, HalfWidth: 9.0, ForeRound: 0.75, AftRound: 0.45, ForePinch: 0.72, AftPinch: 0.82, Segments: 56, RoofCamber: 0.18 }
    ]);
    AddPart(Root, Tier1, Materials.WhiteSuperstructure, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'PromenadeTier');

    // Individually framed mullioned promenade windows + 3D external colonnade stanchion ribs along Tier 1
    const Tier1Windows = ConstructSweptDeckhouse([
        { Y: 9.15, CenterZ: -2.1, HalfLength: 43.12, HalfWidth: 9.22, ForeRound: 0.75, AftRound: 0.45, ForePinch: 0.74, AftPinch: 0.84, Segments: 56 },
        { Y: 10.75, CenterZ: -2.2, HalfLength: 42.92, HalfWidth: 9.14, ForeRound: 0.75, AftRound: 0.45, ForePinch: 0.73, AftPinch: 0.83, Segments: 56 }
    ]);
    AddPart(Root, Tier1Windows, Materials.LinerPromenadeGlass, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'PromenadeGlazing');
    for (const SideSign of [-1, 1])
    {
        for (let Z = -34; Z <= 28; Z += 3.2)
        {
            AddPart(Root, new THREE.BoxGeometry(0.14, 1.75, 0.16), Materials.WhiteSuperstructure, [SideSign * 9.24, 9.95, Z]);
        }
        // Boat deck promenade safety rail & mounted lifebuoys
        const BoatDeckRailPts = [
            new THREE.Vector3(SideSign * 9.05, 11.62, 31.0),
            new THREE.Vector3(SideSign * 9.05, 11.62, -38.0)
        ];
        Root.add(ConstructFineRailing(BoatDeckRailPts, { Height: 0.92, StanchionSpacing: 2.8, Material: Materials.StainlessRail }));
        for (const LZ of [24.0, 2.0, -18.0, -34.0])
        {
            const Buoy = ConstructLifebuoyRing(Materials, 0.95);
            Buoy.position.set(SideSign * 9.14, 12.15, LZ);
            Buoy.rotation.y = Math.PI * 0.5;
            Root.add(Buoy);
        }
    }

    // Tier 2 — Boat Deck House (stepped cleanly inward so lifeboats sit on teak promenade)
    const Tier2 = ConstructSweptDeckhouse([
        { Y: 11.4, CenterZ: -3.5, HalfLength: 36.5, HalfWidth: 7.35, ForeRound: 0.80, AftRound: 0.55, ForePinch: 0.72, AftPinch: 0.78, Segments: 52 },
        { Y: 14.5, CenterZ: -4.0, HalfLength: 35.8, HalfWidth: 7.15, ForeRound: 0.80, AftRound: 0.55, ForePinch: 0.70, AftPinch: 0.76, Segments: 52, RoofCamber: 0.16 }
    ]);
    AddPart(Root, Tier2, Materials.WhiteSuperstructure, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'BoatDeckTier');

    // Second-tier cabin promenade windows along Boat Deck house
    const Tier2Windows = ConstructSweptDeckhouse([
        { Y: 12.35, CenterZ: -3.6, HalfLength: 36.4, HalfWidth: 7.36, ForeRound: 0.80, AftRound: 0.55, ForePinch: 0.72, AftPinch: 0.78, Segments: 52 },
        { Y: 13.55, CenterZ: -3.8, HalfLength: 36.1, HalfWidth: 7.28, ForeRound: 0.80, AftRound: 0.55, ForePinch: 0.71, AftPinch: 0.77, Segments: 52 }
    ]);
    AddPart(Root, Tier2Windows, Materials.LinerPromenadeGlass, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'BoatDeckGlazing');

    // Teak Boat Deck overhang
    const BoatDeckFloor = ConstructSweptDeckhouse([
        { Y: 11.35, CenterZ: -2.3, HalfLength: 42.7, HalfWidth: 9.25, ForeRound: 0.75, AftRound: 0.45, ForePinch: 0.72, AftPinch: 0.82, Segments: 52 },
        { Y: 11.58, CenterZ: -2.3, HalfLength: 42.7, HalfWidth: 9.25, ForeRound: 0.75, AftRound: 0.45, ForePinch: 0.72, AftPinch: 0.82, Segments: 52, RoofCamber: 0.15 }
    ]);
    AddPart(Root, BoatDeckFloor, Materials.TeakDeck, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'BoatDeckTeak');

    // Exterior companionway staircases connecting forecastle -> promenade -> boat deck -> sun deck
    for (const SideSign of [-1, 1])
    {
        const ForeStair = ConstructCompanionwayStaircase(3.8, 3.0, 1.15, Materials);
        ForeStair.position.set(SideSign * 5.2, 8.6, 37.5);
        ForeStair.rotation.y = Math.PI;
        Root.add(ForeStair);

        const MidStair = ConstructCompanionwayStaircase(3.4, 2.9, 1.05, Materials);
        MidStair.position.set(SideSign * 5.2, 11.6, 33.6);
        MidStair.rotation.y = Math.PI;
        Root.add(MidStair);

        const AftStair = ConstructCompanionwayStaircase(3.8, 3.0, 1.1, Materials);
        AftStair.position.set(SideSign * 4.8, 8.5, -45.2);
        Root.add(AftStair);
    }

    // Tier 3 — Streamlined Swept Bridge & Sun Deck
    const Tier3 = ConstructSweptDeckhouse([
        { Y: 14.5, CenterZ: 4.5, HalfLength: 23.0, HalfWidth: 6.1, ForeRound: 0.82, AftRound: 0.48, ForePinch: 0.76, AftPinch: 0.80, Segments: 48 },
        { Y: 17.6, CenterZ: 3.8, HalfLength: 22.0, HalfWidth: 5.85, ForeRound: 0.82, AftRound: 0.48, ForePinch: 0.74, AftPinch: 0.78, Segments: 48, RoofCamber: 0.14 }
    ]);
    AddPart(Root, Tier3, Materials.WhiteSuperstructure, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'BridgeHouse');

    // Dark reflective curved bridge window strip + overhanging sun-visor brow + cantilevered rounded bridge wings
    const BridgeGlassStrip = ConstructSweptDeckhouse([
        { Y: 15.65, CenterZ: 4.6, HalfLength: 23.05, HalfWidth: 6.12, ForeRound: 0.82, AftRound: 0.48, ForePinch: 0.76, AftPinch: 0.80, Segments: 48 },
        { Y: 16.95, CenterZ: 4.3, HalfLength: 22.65, HalfWidth: 6.02, ForeRound: 0.82, AftRound: 0.48, ForePinch: 0.75, AftPinch: 0.79, Segments: 48 }
    ]);
    AddPart(Root, BridgeGlassStrip, Materials.BridgeGlass, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'BridgeGlazing');

    // Swept bridge wings extending to beam + brass engine-order telegraphs & wing searchlights!
    const BridgeWings = ConstructSweptDeckhouse([
        { Y: 14.8, CenterZ: 22.2, HalfLength: 2.4, HalfWidth: 11.4, ForeRound: 0.4, AftRound: 0.4, ForePinch: 0.85, AftPinch: 0.85, Segments: 36 },
        { Y: 16.4, CenterZ: 22.0, HalfLength: 2.3, HalfWidth: 11.2, ForeRound: 0.4, AftRound: 0.4, ForePinch: 0.85, AftPinch: 0.85, Segments: 36 }
    ]);
    AddPart(Root, BridgeWings, Materials.WhiteSuperstructure, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'BridgeWings');
    for (const SideSign of [-1, 1])
    {
        const Telegraph = ConstructBridgeWingTelegraph(Materials);
        Telegraph.position.set(SideSign * 10.1, 16.4, 22.3);
        Root.add(Telegraph);
        // Brass bridge wing searchlight drum
        AddPart(Root, new THREE.CylinderGeometry(0.24, 0.24, 0.55, 12), Materials.NavalBrass, [SideSign * 10.6, 17.0, 23.4], [Math.PI * 0.45, 0, 0]);
    }
    AddPart(Root, new THREE.SphereGeometry(0.24, 10, 8), Materials.NavGreen, [11.3, 16.2, 23.8]);
    AddPart(Root, new THREE.SphereGeometry(0.24, 10, 8), Materials.NavRed, [-11.3, 16.2, 23.8]);
    // Compass platform binnacle & brass direction-finder loop atop bridge roof
    AddPart(Root, new THREE.CylinderGeometry(0.26, 0.34, 1.35, 12), Materials.NavalBrass, [0, 18.2, 21.5]);
    AddPart(Root, new THREE.TorusGeometry(0.65, 0.04, 6, 16), Materials.NavalBrass, [0, 19.35, 18.2]);
    AddPart(Root, new THREE.TorusGeometry(0.65, 0.04, 6, 16), Materials.NavalBrass, [0, 19.35, 18.2], [0, Math.PI * 0.5, 0]);

    // Two Iconic Raked Elliptical Ocean Liner Funnels (angled 11 deg aft) + steam whistles, ladders, internal flues & guy-wires!
    for (const FunnelZ of [8.0, -14.5])
    {
        const FunnelGroup = new THREE.Group();
        FunnelGroup.position.set(0, 17.1, FunnelZ);
        FunnelGroup.rotation.x = -0.19;

        const LowerCasing = new THREE.CylinderGeometry(2.85, 3.25, 8.6, 32);
        LowerCasing.scale(0.68, 1.0, 1.28);
        AddPart(FunnelGroup, LowerCasing, Materials.FunnelCrimson, [0, 4.3, 0], [0, 0, 0], [1, 1, 1], 'LinerFunnelBody');

        for (const StripeY of [5.8, 6.7])
        {
            const Band = new THREE.CylinderGeometry(2.94, 3.00, 0.34, 32);
            Band.scale(0.69, 1.0, 1.29);
            AddPart(FunnelGroup, Band, Materials.WhiteSuperstructure, [0, StripeY, 0]);
        }

        const Crown = new THREE.CylinderGeometry(2.74, 2.86, 2.3, 32);
        Crown.scale(0.68, 1.0, 1.28);
        AddPart(FunnelGroup, Crown, Materials.FunnelBlackCrown, [0, 9.75, 0], [0, 0, 0], [1, 1, 1], 'LinerFunnelCrown');

        // Internal dark uptake exhaust flue pipes protruding subtly from funnel top
        for (const FZ of [-1.25, 0, 1.25])
        {
            AddPart(FunnelGroup, new THREE.CylinderGeometry(0.42, 0.45, 0.95, 12), Materials.BlackenedIron, [0, 10.95, FZ]);
        }

        // Triple brass organ-pipe steam whistles along forward casing + aft vertical maintenance ladder
        AddPart(FunnelGroup, new THREE.CylinderGeometry(0.11, 0.14, 9.4, 8), Materials.NavalBrass, [0, 4.8, 4.05]);
        AddPart(FunnelGroup, new THREE.CylinderGeometry(0.08, 0.10, 8.2, 8), Materials.NavalBrass, [0.26, 4.4, 3.98]);
        AddPart(FunnelGroup, new THREE.CylinderGeometry(0.08, 0.10, 8.2, 8), Materials.NavalBrass, [-0.26, 4.4, 3.98]);
        const FunnelLadder = ConstructCagedLadder(9.6, Materials.BlackenedIron);
        FunnelLadder.position.set(0, 0.4, -4.05);
        FunnelLadder.rotation.y = Math.PI;
        FunnelGroup.add(FunnelLadder);

        Root.add(FunnelGroup);

        // Diagonal steel funnel guy-wires anchored to sun deck padeyes
        for (const SideSign of [-1, 1])
        {
            for (const Dz of [-3.6, 3.6])
            {
                AddPart(Root, ConstructTaperedPathTube([
                    new THREE.Vector3(SideSign * 1.9, 25.4, FunnelZ - 1.55),
                    new THREE.Vector3(SideSign * 5.8, 17.5, FunnelZ + Dz)
                ], 0.032, 4), Materials.TarredRigging);
            }
        }
    }

    // 16 Sculpted Double-Ended Lifeboats with Canvas Covers & Trussed Welin Quadrant Davits along Boat Deck!
    const BoatGeo = ConstructLifeboatHull(7.8, 2.45, 1.12);
    for (const SideSign of [-1, 1])
    {
        for (let B = 0; B < 7; B++)
        {
            const BZ = 17.5 - B * 8.6;
            const BX = SideSign * 8.18;
            const Boat = new THREE.Mesh(BoatGeo, [
                Materials.AntiFoulingRed,
                Materials.AntiFoulingRed,
                Materials.WhiteSuperstructure,
                Materials.WeatheredCanvas
            ]);
            Boat.position.set(BX, 13.55, BZ);
            Boat.name = 'LinerLifeboat';
            Root.add(Boat);

            // Curved steel quadrant davit arms + vertical wire falls + deck winch base
            for (const EndDz of [-3.2, 3.2])
            {
                const DavitPts = [
                    new THREE.Vector3(SideSign * 7.25, 11.6, BZ + EndDz),
                    new THREE.Vector3(SideSign * 7.45, 13.85, BZ + EndDz),
                    new THREE.Vector3(SideSign * 8.18, 14.82, BZ + EndDz),
                    new THREE.Vector3(SideSign * 8.28, 14.42, BZ + EndDz)
                ];
                AddPart(Root, ConstructTaperedPathTube(DavitPts, 0.095, 6), Materials.WhiteSuperstructure);
                AddPart(Root, new THREE.CylinderGeometry(0.024, 0.024, 0.95, 5), Materials.CableSteel, [SideSign * 8.22, 13.95, BZ + EndDz]);
            }
        }
    }

    // Fore & Aft Raked Cargo Masts with Crow's Nest, Rigged Derrick Booms, Topping Lifts & Steam Cargo Winches!
    const LinerMasts = [
        { Z: 48.0, BaseY: 9.2, Height: 27.5, CrowsNest: true },
        { Z: -46.5, BaseY: 8.6, Height: 23.5, CrowsNest: false }
    ];
    for (const M of LinerMasts)
    {
        const TopZ = M.Z - Math.sin(0.12) * M.Height;
        const MastPts = [new THREE.Vector3(0, M.BaseY, M.Z), new THREE.Vector3(0, M.BaseY + M.Height, TopZ)];
        AddPart(Root, ConstructTaperedPathTube(MastPts, [0.48, 0.14], 12), Materials.SparTimber, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'LinerMast');
        AddPart(Root, new THREE.SphereGeometry(0.22, 8, 8), Materials.NavWhite, [0, M.BaseY + M.Height + 0.25, TopZ]);
        // Signal yardarm cross-spar
        AddPart(Root, ConstructTaperedPathTube([
            new THREE.Vector3(-4.2, M.BaseY + M.Height * 0.68, M.Z - Math.sin(0.12) * M.Height * 0.68),
            new THREE.Vector3(4.2, M.BaseY + M.Height * 0.68, M.Z - Math.sin(0.12) * M.Height * 0.68)
        ], 0.08, 6), Materials.SparTimber);
        if (M.CrowsNest)
        {
            AddPart(Root, new THREE.CylinderGeometry(0.88, 0.72, 1.38, 14), Materials.WhiteSuperstructure, [0, M.BaseY + 13.5, M.Z - 1.6]);
            AddPart(Root, new THREE.TorusGeometry(0.88, 0.05, 6, 14), Materials.NavalBrass, [0, M.BaseY + 14.22, M.Z - 1.6], [Math.PI * 0.5, 0, 0]);
        }
        // Twin rigged cargo derrick booms + topping-lift cables + deck steam cargo winches!
        for (const S of [-1, 1])
        {
            const BoomA = new THREE.Vector3(S * 0.55, M.BaseY + 3.2, M.Z);
            const BoomB = new THREE.Vector3(S * 3.1, M.BaseY + 11.4, M.Z + (M.Z > 0 ? 7.8 : -7.8));
            const TopAnchor = new THREE.Vector3(0, M.BaseY + M.Height * 0.72, M.Z - Math.sin(0.12) * M.Height * 0.72);
            AddPart(Root, ConstructTaperedPathTube([BoomA, BoomB], [0.16, 0.09], 8), Materials.WhiteSuperstructure);
            AddPart(Root, ConstructTaperedPathTube([TopAnchor, BoomB], 0.032, 4), Materials.CableSteel);
            const Winch = ConstructCargoWinch(Materials, 0.9);
            Winch.position.set(S * 2.1, M.BaseY - 0.15, M.Z + (M.Z > 0 ? 2.6 : -2.6));
            Root.add(Winch);
        }
    }

    // Forecastle ultra-detail: V-breakwater with stiffener knees, anchor windlass + chains, canvas cargo hatches & mooring bollards!
    const BreakwaterPts = [
        new THREE.Vector3(-6.2, 10.1, 51.0),
        new THREE.Vector3(-2.6, 10.6, 54.4),
        new THREE.Vector3(0, 10.8, 55.5),
        new THREE.Vector3(2.6, 10.6, 54.4),
        new THREE.Vector3(6.2, 10.1, 51.0)
    ];
    AddPart(Root, ConstructTaperedPathTube(BreakwaterPts, 0.42, 8), Materials.WhiteSuperstructure);
    const Windlass = ConstructAnchorWindlass(Materials, 1.05);
    Windlass.position.set(0, 9.65, 58.2);
    Root.add(Windlass);

    // Forward & Aft canvas-covered cargo hatches with steel coaming & timber strongbacks
    for (const [HZ, HY, HW, HL] of [[44.2, 8.95, 5.4, 6.2], [-53.8, 8.68, 4.8, 5.4]])
    {
        AddPart(Root, new THREE.BoxGeometry(HW, 0.85, HL), Materials.WhiteSuperstructure, [0, HY + 0.42, HZ]);
        AddPart(Root, new THREE.BoxGeometry(HW - 0.35, 0.24, HL - 0.35), Materials.WeatheredCanvas, [0, HY + 0.92, HZ]);
        for (let B = -2; B <= 2; B++)
        {
            AddPart(Root, new THREE.BoxGeometry(HW - 0.25, 0.08, 0.12), Materials.SparTimber, [0, HY + 1.06, HZ + B * (HL * 0.19)]);
        }
    }
    // Forecastle & poop mooring bollards
    for (const SideSign of [-1, 1])
    {
        for (const [BZ, BX, BY] of [[61.5, 4.4, 9.8], [55.0, 6.2, 9.4], [-59.0, 5.2, 8.7], [-66.5, 3.2, 9.0]])
        {
            const Bol = ConstructTwinBollard(Materials.BlackenedIron, 1.05);
            Bol.position.set(SideSign * BX, BY, BZ);
            Root.add(Bol);
        }
    }
    AddAnchorOnBow(Root, Materials.BlackenedIron, 3.65, 8.2, 69.2, 1);
    AddAnchorOnBow(Root, Materials.BlackenedIron, -3.65, 8.2, 69.2, -1);

    // Swept wire rigging stays & 12 true 90-degree curved gooseneck Dorade cowl ventilators + stern flagstaff!
    const LinerStays = [
        [new THREE.Vector3(0, 11.4, 72.0), new THREE.Vector3(0, 36.2, 44.8)],
        [new THREE.Vector3(0, 36.2, 44.8), new THREE.Vector3(0, 26.8, 9.6)],
        [new THREE.Vector3(0, 26.8, 9.6), new THREE.Vector3(0, 26.8, -12.9)],
        [new THREE.Vector3(0, 26.8, -12.9), new THREE.Vector3(0, 31.6, -49.2)],
        [new THREE.Vector3(0, 31.6, -49.2), new THREE.Vector3(0, 9.6, -72.0)]
    ];
    for (const [A, B] of LinerStays)
    {
        AddPart(Root, ConstructTaperedPathTube([A, B], 0.045, 5), Materials.TarredRigging);
    }
    for (const SideSign of [-1, 1])
    {
        for (const [VentX, VentY, VentZ, VScale] of [
            [4.5, 17.6, 15.8, 0.92], [4.6, 17.6, -2.5, 1.08], [4.4, 14.5, -24.5, 0.96],
            [5.8, 14.5, -31.5, 0.85], [5.2, 11.6, -39.5, 0.88], [3.6, 9.1, 41.2, 0.82]
        ])
        {
            const Cowl = ConstructDoradeCowlVentilator(Materials, VScale);
            Cowl.position.set(SideSign * VentX, VentY, VentZ);
            Cowl.rotation.y = SideSign * 0.22;
            Root.add(Cowl);
        }
    }
    // Stern docking bridge & ensign staff with streaming crimson pennant
    AddPart(Root, new THREE.CylinderGeometry(0.08, 0.12, 7.2, 8), Materials.SparTimber, [0, 12.6, -72.8], [-0.22, 0, 0]);
    AddPart(Root, ConstructBillowingSail({ TopWidth: 4.2, BottomWidth: 4.0, Height: 2.3, BellyDepth: 0.55, ArchCut: 0, SegX: 10, SegY: 6 }), Materials.EnsignCrimson, [0, 13.6, -75.2], [0, Math.PI * 0.5 + 0.14, 0]);

    EnableShadows(Root);
    return {
        Root,
        Key: 'OceanLiner',
        Name: 'SS Meridian',
        ClassLabel: '1930s Transatlantic Ocean Liner',
        Era: 'Golden Age of Steam (c. 1936)',
        Length: 148,
        Beam: 20.4,
        Draft: 7.9,
        Summary: 'Knife-edge raked clipper stem with flared bow, smooth painted riveted steel hull, mullioned promenade windows, glowing brass portholes, 12 lifeboats on Welin davits, and twin raked elliptical funnels.',
        CameraRig: {
            Hero: { Pos: [116, 30, 102], Target: [0, 12, 2] },
            BowLow: { Pos: [44, 11, 126], Target: [0, 11, 28] },
            Broadside: { Pos: [162, 24, 0], Target: [0, 12, 0] },
            Stern: { Pos: [-84, 25, -110], Target: [0, 12, -12] },
            Detail: { Pos: [36, 22, 42], Target: [0, 15, 8] }
        }
    };
}

//------------------------------------------------------------------------------------------------------------------------
//                           VESSEL 3: RV BOREALIS — MODERN POLAR RESEARCH VESSEL (94 m)
//------------------------------------------------------------------------------------------------------------------------

export function ConstructPolarResearchVessel(Materials)
{
    const Root = new THREE.Group();
    Root.name = 'RV_Borealis_PolarVessel';

    const HullSpec = {
        Length: 94.0,
        StationsU: 98,
        StationsV: 36,
        WaterlineY: 0.2,
        BootTopHeight: 1.55, // High-visibility safety-orange polar ice-belt!
        UpperStripeY: 7.2,
        TransomCrown: 0.8,
        UvScaleU: 7.5,
        UvScaleV: 1.8,
        KeelProfile: [
            [0.0, -3.4], [0.10, -5.6], [0.35, -6.0], [0.76, -5.9], [0.91, -4.5], [0.97, -2.0], [1.0, 0.2]
        ],
        SheerProfile: [
            [0.0, 4.9], [0.32, 4.95], [0.56, 7.6], [0.78, 8.9], [0.92, 10.6], [1.0, 11.2]
        ],
        BeamProfile: [
            [0.0, 8.2], [0.16, 9.4], [0.46, 9.6], [0.72, 9.1], [0.88, 6.2], [0.96, 2.5], [1.0, 0.04]
        ],
        // Iconic Ulstein X-Bow inverted wave-piercing bow profile: swells forward at mid-height, curves smoothly aft at crown!
        StemRake: (U, V) =>
        {
            const BowZone = SmoothStep(0.76, 1.0, U);
            const InvertedBelly = Math.sin(V * Math.PI * 0.92) * 4.8 - Math.pow(V, 2.4) * 3.1;
            return BowZone * InvertedBelly;
        },
        SectionLaw: (U, V, H) =>
        {
            const AftBox = 0.28 + 0.34 * SmoothStep(0.65, 1.0, U);
            const Base = Math.pow(ClampScalar(H, 0, 1), AftBox);
            // Smooth tumblehome inward sweep along inverted X-Bow upper cheeks (zero blocky edges!)
            const BowTumble = SmoothStep(0.68, 0.98, U) * Math.pow(Math.max(0, H - 0.42) / 0.58, 1.7) * 0.26;
            return ClampScalar(Base - BowTumble, 0.01, 1.05);
        }
    };

    const HullGeo = ConstructLoftedHull(HullSpec);
    const HullMesh = new THREE.Mesh(HullGeo, Materials.PolarHullPainted);
    HullMesh.name = 'PolarLoftedHull';
    Root.add(HullMesh);

    // Aft working teak oceanographic deck + enclosed forward forecastle deck
    AddPart(Root, ConstructCamberedDeck(HullSpec, { Camber: 0.16, UStart: 0.0, UEnd: 0.42, YOffset: 0.0, Inset: 0.15, UvScale: 0.24 }), Materials.TeakDeck, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'AftWorkingDeck');
    AddPart(Root, ConstructCamberedDeck(HullSpec, { Camber: 0.28, UStart: 0.40, UEnd: 1.0, YOffset: -0.04, Inset: 0.15, UvScale: 0.20 }), Materials.NonSkidDeckGrey, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'ForecastleDeck');
    AddPart(Root, ConstructSheerBulwark(HullSpec, { Height: 1.15, Thickness: 0.26, UStart: 0.0, UEnd: 0.45 }), Materials.PolarBlueHull, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'WorkingDeckBulwark');

    // Hull nameplates ("RV BOREALIS"), bow-thruster intake rings & recessed stainless bow anchors
    for (const SideSign of [-1, 1])
    {
        Root.add(ConstructHullStencilPatch(HullSpec, 0.72, 0.87, 0.56, 0.70, SideSign, Materials.StencilBorealis));
        // Circular bow-thruster intake grille near forefoot
        const ThrusterPt = EvaluateHullPoint(HullSpec, 0.86, 0.24, SideSign);
        AddPart(Root, new THREE.CylinderGeometry(0.68, 0.68, 0.25, 16), Materials.BootTopDark, [ThrusterPt[0] - SideSign * 0.05, ThrusterPt[1], ThrusterPt[2]], [0, 0, Math.PI * 0.5]);
        AddPart(Root, new THREE.TorusGeometry(0.70, 0.07, 6, 16), Materials.RadomeWhite, [ThrusterPt[0] + SideSign * 0.04, ThrusterPt[1], ThrusterPt[2]], [0, Math.PI * 0.5, 0]);
        AddAnchorOnBow(Root, Materials.CableSteel, SideSign * 4.55, 6.2, 39.2, SideSign);
    }

    // Swept Modern Accommodation Superstructure (smooth rounded forward brow matching X-Bow curvature)
    const AccomTier1 = ConstructSweptDeckhouse([
        { Y: 7.4, CenterZ: 12.5, HalfLength: 23.0, HalfWidth: 8.6, ForeRound: 0.85, AftRound: 0.25, ForePinch: 0.66, AftPinch: 0.94, Segments: 52 },
        { Y: 11.4, CenterZ: 11.2, HalfLength: 21.8, HalfWidth: 8.2, ForeRound: 0.85, AftRound: 0.25, ForePinch: 0.64, AftPinch: 0.92, Segments: 52, RoofCamber: 0.15 }
    ]);
    AddPart(Root, AccomTier1, Materials.WhiteSuperstructure, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'PolarAccommodation');

    // Lower deck laboratory & crew cabin mullioned windows on Tier 1
    const LowerCabinStrip = ConstructSweptDeckhouse([
        { Y: 8.95, CenterZ: 12.0, HalfLength: 22.65, HalfWidth: 8.48, ForeRound: 0.85, AftRound: 0.25, ForePinch: 0.65, AftPinch: 0.93, Segments: 52 },
        { Y: 10.15, CenterZ: 11.6, HalfLength: 22.25, HalfWidth: 8.36, ForeRound: 0.85, AftRound: 0.25, ForePinch: 0.65, AftPinch: 0.92, Segments: 52 }
    ]);
    AddPart(Root, LowerCabinStrip, Materials.PolarCabinGlass, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'PolarLowerCabinWindows');

    const AccomTier2 = ConstructSweptDeckhouse([
        { Y: 11.4, CenterZ: 12.8, HalfLength: 17.5, HalfWidth: 7.5, ForeRound: 0.88, AftRound: 0.30, ForePinch: 0.70, AftPinch: 0.88, Segments: 48 },
        { Y: 15.0, CenterZ: 11.6, HalfLength: 16.2, HalfWidth: 7.1, ForeRound: 0.88, AftRound: 0.30, ForePinch: 0.68, AftPinch: 0.86, Segments: 48, RoofCamber: 0.14 }
    ]);
    AddPart(Root, AccomTier2, Materials.WhiteSuperstructure, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'PolarUpperDeckhouse');

    // Individually framed mullioned cabin windows on accommodation
    const CabinStrip = ConstructSweptDeckhouse([
        { Y: 12.25, CenterZ: 12.6, HalfLength: 17.42, HalfWidth: 7.49, ForeRound: 0.88, AftRound: 0.30, ForePinch: 0.70, AftPinch: 0.88, Segments: 48 },
        { Y: 13.75, CenterZ: 12.2, HalfLength: 17.02, HalfWidth: 7.37, ForeRound: 0.88, AftRound: 0.30, ForePinch: 0.69, AftPinch: 0.87, Segments: 48 }
    ]);
    AddPart(Root, CabinStrip, Materials.PolarCabinGlass, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'PolarCabinWindows');

    // Exterior companionway staircases connecting working deck -> Tier 1 -> Tier 2 -> Bridge -> Helideck!
    for (const SideSign of [-1, 1])
    {
        const AftStair = ConstructCompanionwayStaircase(3.8, 3.6, 1.05, Materials);
        AftStair.position.set(SideSign * 6.4, 5.05, -13.2);
        Root.add(AftStair);

        const UpperStair = ConstructCompanionwayStaircase(3.6, 3.4, 0.95, Materials);
        UpperStair.position.set(SideSign * 6.8, 11.55, -5.2);
        Root.add(UpperStair);
    }

    // Iconic 360-deg Reverse-Raked Panoramic Glass Bridge (flares OUTWARD toward roof to cut glare!)
    const BridgeGlass = ConstructSweptDeckhouse([
        { Y: 15.0, CenterZ: 15.5, HalfLength: 11.2, HalfWidth: 6.4, ForeRound: 0.85, AftRound: 0.45, ForePinch: 0.76, AftPinch: 0.82, Segments: 48 },
        { Y: 18.2, CenterZ: 16.4, HalfLength: 12.1, HalfWidth: 7.05, ForeRound: 0.85, AftRound: 0.45, ForePinch: 0.78, AftPinch: 0.84, Segments: 48 }
    ]);
    AddPart(Root, BridgeGlass, Materials.BridgeGlass, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'PanoramicBridgeGlass');

    // Swept aerodynamic bridge roof cap & sleek tapered bridge wing cantilevers (zero boxy overhangs)
    const BridgeRoof = ConstructSweptDeckhouse([
        { Y: 18.15, CenterZ: 16.4, HalfLength: 12.85, HalfWidth: 7.55, ForeRound: 0.85, AftRound: 0.45, ForePinch: 0.78, AftPinch: 0.84, Segments: 48 },
        { Y: 19.05, CenterZ: 16.0, HalfLength: 12.2, HalfWidth: 7.1, ForeRound: 0.85, AftRound: 0.45, ForePinch: 0.76, AftPinch: 0.82, Segments: 48, RoofCamber: 0.24 }
    ]);
    AddPart(Root, BridgeRoof, Materials.WhiteSuperstructure, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'BridgeRoofCap');

    // Bridge roof safety railings & twin Arctic xenon ice-searchlights
    for (const SideSign of [-1, 1])
    {
        AddPart(Root, new THREE.CylinderGeometry(0.28, 0.28, 0.65, 12), Materials.RadomeWhite, [SideSign * 3.8, 19.55, 25.4], [Math.PI * 0.48, 0, 0]);
        AddPart(Root, new THREE.CircleGeometry(0.24, 12), Materials.NavWhite, [SideSign * 3.8, 19.55, 25.74]);
    }

    const PolarWings = ConstructSweptDeckhouse([
        { Y: 15.05, CenterZ: 19.2, HalfLength: 1.95, HalfWidth: 9.2, ForeRound: 0.82, AftRound: 0.72, ForePinch: 0.80, AftPinch: 0.76, Segments: 40 },
        { Y: 16.35, CenterZ: 19.5, HalfLength: 2.15, HalfWidth: 10.6, ForeRound: 0.85, AftRound: 0.75, ForePinch: 0.82, AftPinch: 0.78, Segments: 40 },
        { Y: 17.55, CenterZ: 19.4, HalfLength: 1.85, HalfWidth: 10.2, ForeRound: 0.85, AftRound: 0.75, ForePinch: 0.80, AftPinch: 0.76, Segments: 40 }
    ]);
    AddPart(Root, PolarWings, Materials.WhiteSuperstructure, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'PolarBridgeWings');
    const PolarWingGlass = ConstructSweptDeckhouse([
        { Y: 15.85, CenterZ: 19.5, HalfLength: 2.14, HalfWidth: 10.55, ForeRound: 0.85, AftRound: 0.75, ForePinch: 0.82, AftPinch: 0.78, Segments: 40 },
        { Y: 17.15, CenterZ: 19.45, HalfLength: 2.04, HalfWidth: 10.45, ForeRound: 0.85, AftRound: 0.75, ForePinch: 0.81, AftPinch: 0.77, Segments: 40 }
    ]);
    AddPart(Root, PolarWingGlass, Materials.BridgeGlass, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'PolarWingGlass');
    AddPart(Root, new THREE.SphereGeometry(0.24, 10, 8), Materials.NavGreen, [10.65, 16.9, 20.6]);
    AddPart(Root, new THREE.SphereGeometry(0.24, 10, 8), Materials.NavRed, [-10.65, 16.9, 20.6]);

    // Sculpted Forward-Swept Integrated Sensor Mast + Caged Ladder + Yardarms + Weather Sensors + Rotating Radars!
    const MastCurve = [
        new THREE.Vector3(0, 18.8, 12.5),
        new THREE.Vector3(0, 23.8, 14.5),
        new THREE.Vector3(0, 29.2, 16.2),
        new THREE.Vector3(0, 35.2, 16.7)
    ];
    AddPart(Root, ConstructTaperedPathTube(MastCurve, [1.38, 0.92, 0.48, 0.14], 14), Materials.WhiteSuperstructure, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'PolarRadarMast');
    // Secondary mast service platform + dual yardarms + VHF whip antennas
    AddPart(Root, new THREE.BoxGeometry(2.6, 0.18, 2.2), Materials.NonSkidDeckGrey, [0, 25.0, 15.2]);
    AddPart(Root, ConstructTaperedPathTube([new THREE.Vector3(-4.6, 26.8, 15.6), new THREE.Vector3(4.6, 26.8, 15.6)], [0.09, 0.09], 8), Materials.WhiteSuperstructure);
    AddPart(Root, ConstructTaperedPathTube([new THREE.Vector3(-2.8, 30.8, 16.4), new THREE.Vector3(2.8, 30.8, 16.4)], [0.07, 0.07], 8), Materials.WhiteSuperstructure);
    for (const WX of [-4.2, -2.5, 2.5, 4.2])
    {
        AddPart(Root, new THREE.CylinderGeometry(0.02, 0.035, 3.6, 6), Materials.StainlessRail, [WX, 28.6, 15.6]);
    }
    const MastLadder = ConstructCagedLadder(11.5, Materials.StainlessRail);
    MastLadder.position.set(0, 19.0, 11.4);
    MastLadder.rotation.x = 0.22;
    Root.add(MastLadder);

    // Masthead beacon & twin rotating radar scanners
    AddPart(Root, new THREE.SphereGeometry(0.24, 10, 8), Materials.NavWhite, [0, 35.5, 16.7]);
    const RadarScannerA = new THREE.Group();
    RadarScannerA.position.set(0, 28.6, 17.6);
    AddPart(RadarScannerA, new THREE.CylinderGeometry(0.26, 0.34, 0.55, 10), Materials.WhiteSuperstructure, [0, -0.35, 0]);
    AddPart(RadarScannerA, new THREE.BoxGeometry(3.6, 0.26, 0.36), Materials.RadomeWhite);
    RadarScannerA.userData.SpinSpeed = 1.65;
    Root.add(RadarScannerA);
    const RadarScannerB = new THREE.Group();
    RadarScannerB.position.set(0, 25.4, 16.8);
    AddPart(RadarScannerB, new THREE.CylinderGeometry(0.22, 0.28, 0.48, 10), Materials.WhiteSuperstructure, [0, -0.3, 0]);
    AddPart(RadarScannerB, new THREE.BoxGeometry(2.6, 0.22, 0.32), Materials.RadomeWhite);
    RadarScannerB.userData.SpinSpeed = -2.1;
    Root.add(RadarScannerB);

    // Twin SATCOM radomes on flanged pedestals + Twin Exhaust Funnels with slatted louvers & stainless exhaust pipes!
    for (const SideSign of [-1, 1])
    {
        AddPart(Root, new THREE.CylinderGeometry(0.75, 0.92, 1.38, 16), Materials.WhiteSuperstructure, [SideSign * 3.4, 19.6, 12.2]);
        AddPart(Root, new THREE.TorusGeometry(0.95, 0.06, 6, 16), Materials.BlackenedIron, [SideSign * 3.4, 19.02, 12.2], [Math.PI * 0.5, 0, 0]);
        AddPart(Root, new THREE.SphereGeometry(1.48, 24, 16), Materials.RadomeWhite, [SideSign * 3.4, 21.1, 12.2], [0, 0, 0], [1, 1, 1], 'SatcomRadome');

        // Swept exhaust funnel uptakes flanking aft superstructure
        const Uptake = ConstructSweptDeckhouse([
            { Y: 11.4, CenterZ: -3.2, HalfLength: 3.4, HalfWidth: 1.45, ForeRound: 0.6, AftRound: 0.5, Segments: 24 },
            { Y: 19.4, CenterZ: -4.8, HalfLength: 2.5, HalfWidth: 1.12, ForeRound: 0.6, AftRound: 0.5, Segments: 24 }
        ]);
        AddPart(Root, Uptake, Materials.PolarBlueHull, [SideSign * 4.2, 0, 0], [0, 0, 0], [1, 1, 1], 'ExhaustUptake');
        // Slatted intake louver grille panel + twin protruding stainless exhaust pipes
        AddPart(Root, new THREE.BoxGeometry(0.14, 2.4, 2.2), Materials.RadarLouver, [SideSign * 5.42, 16.4, -4.2]);
        for (const PipeZ of [-4.2, -5.4])
        {
            AddPart(Root, new THREE.CylinderGeometry(0.32, 0.36, 1.85, 14), Materials.StainlessRail, [SideSign * 4.2, 20.1, PipeZ]);
            AddPart(Root, new THREE.CylinderGeometry(0.25, 0.25, 0.22, 12), Materials.FunnelBlackCrown, [SideSign * 4.2, 21.02, PipeZ]);
        }
    }

    // Elevated Cantilevered Circular Forward Helideck with Cross-Braced Truss + Perimeter Netting + Edge Lights + Fire Monitors!
    const HeliRadius = 7.4;
    const HeliY = 13.6;
    const HeliZ = 33.8;
    const HeliPad = new THREE.CylinderGeometry(HeliRadius, HeliRadius * 0.98, 0.42, 36);
    AddPart(Root, HeliPad, [Materials.SafetyOrange, Materials.PolarHelideck, Materials.NonSkidDeckGrey], [0, HeliY, HeliZ], [0, 0, 0], [1, 1, 1], 'PolarHelideck');
    const HeliNet = ConstructHelideckPerimeterNetting(HeliRadius, Materials);
    HeliNet.position.set(0, HeliY + 0.12, HeliZ);
    Root.add(HeliNet);

    // Cross-braced tubular steel under-deck truss + diagonal bracing
    const TopRingPts = [];
    const BotRingPts = [];
    for (let S = 0; S < 8; S++)
    {
        const Ang = (S / 8) * Math.PI * 2 + 0.2;
        const TopP = new THREE.Vector3(Math.cos(Ang) * (HeliRadius * 0.80), HeliY - 0.18, HeliZ + Math.sin(Ang) * (HeliRadius * 0.80));
        const BotP = new THREE.Vector3(Math.cos(Ang) * (HeliRadius * 0.40), 9.6, HeliZ - 1.4 + Math.sin(Ang) * (HeliRadius * 0.46));
        TopRingPts.push(TopP);
        BotRingPts.push(BotP);
        AddPart(Root, ConstructTaperedPathTube([BotP, TopP], 0.20, 8), Materials.WhiteSuperstructure);
    }
    for (let S = 0; S < 8; S++)
    {
        const Next = (S + 1) % 8;
        AddPart(Root, ConstructTaperedPathTube([BotRingPts[S], TopRingPts[Next]], 0.09, 6), Materials.WhiteSuperstructure);
    }
    // Helideck steel access stair from bridge deck brow
    const HeliStair = ConstructCompanionwayStaircase(3.4, 2.2, 0.95, Materials);
    HeliStair.position.set(0, 11.4, 23.2);
    Root.add(HeliStair);

    // ULTRA-DETAILED AFT SCIENCE DECK: Knuckle-Boom Crane + Deep-Sea ROV + Hydraulic A-Frame + Armored Winch + Corrugated Labs!
    const OffshoreCrane = ConstructKnuckleBoomCrane(Materials);
    OffshoreCrane.position.set(-5.6, 5.05, -18.5);
    OffshoreCrane.rotation.y = 0.26;
    Root.add(OffshoreCrane);

    // Massive Stern Oceanographic A-Frame Gantry with twin chrome hydraulic tilt pistons + overhead recovery block!
    const AFramePts = [
        new THREE.Vector3(-6.4, 5.0, -43.5),
        new THREE.Vector3(-5.4, 14.2, -46.8),
        new THREE.Vector3(0.0, 15.2, -47.4),
        new THREE.Vector3(5.4, 14.2, -46.8),
        new THREE.Vector3(6.4, 5.0, -43.5)
    ];
    AddPart(Root, ConstructTaperedPathTube(AFramePts, [0.48, 0.44, 0.40, 0.44, 0.48], 10), Materials.WhiteSuperstructure, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'SternAFrameGantry');
    for (const SideSign of [-1, 1])
    {
        // Hydraulic pivot ram cylinders tilting the A-frame
        AddPart(Root, ConstructTaperedPathTube([
            new THREE.Vector3(SideSign * 6.4, 5.4, -39.2),
            new THREE.Vector3(SideSign * 6.0, 8.6, -42.4)
        ], 0.22, 8), Materials.SafetyOrange);
        AddPart(Root, ConstructTaperedPathTube([
            new THREE.Vector3(SideSign * 6.0, 8.6, -42.4),
            new THREE.Vector3(SideSign * 5.8, 10.6, -45.2)
        ], 0.13, 8), Materials.ChromePiston);
    }
    // Overhead sheave block & armored fiber-optic tether cable running from traction winch to ROV!
    AddPart(Root, new THREE.CylinderGeometry(0.55, 0.55, 0.32, 14), Materials.SafetyOrange, [0, 14.55, -47.2], [0, 0, Math.PI * 0.5]);
    AddPart(Root, ConstructTaperedPathTube([
        new THREE.Vector3(0, 7.2, -26.0),
        new THREE.Vector3(0, 14.55, -47.2),
        new THREE.Vector3(0, 7.25, -40.2)
    ], 0.055, 6), Materials.CableSteel);

    // High-detail yellow/black Deep-Sea Work-Class ROV Submersible staged right beneath the A-frame!
    const Rov = ConstructDeepSeaRov(Materials);
    Rov.position.set(0, 5.08, -40.2);
    Rov.rotation.y = Math.PI;
    Root.add(Rov);

    // Massive armored-cable traction winch centered on aft working deck
    const TractionWinch = ConstructArmoredCableWinch(Materials);
    TractionWinch.position.set(0, 5.05, -26.0);
    Root.add(TractionWinch);

    // 3 Corrugated ISO 20-ft Polar Science Lab Containers (Yellow, Orange, Blue) stacked/staged on starboard working deck
    const Lab1 = ConstructCorrugatedLabContainer(2.55, 2.60, 6.1, Materials.LabContainerYellow, Materials);
    Lab1.position.set(5.2, 5.05, -19.5);
    Root.add(Lab1);
    const Lab2 = ConstructCorrugatedLabContainer(2.55, 2.60, 6.1, Materials.LabContainerOrange, Materials);
    Lab2.position.set(5.2, 5.05, -26.6);
    Root.add(Lab2);
    const Lab3 = ConstructCorrugatedLabContainer(2.55, 2.60, 6.1, Materials.LabContainerBlue, Materials);
    Lab3.position.set(5.2, 5.05, -33.7);
    Root.add(Lab3);

    // Twin enclosed bright-orange Arctic survival lifeboats in gravity davits + SOLAS life-rafts + bollards + floodlights!
    for (const SideSign of [-1, 1])
    {
        const PolarBoat = ConstructEnclosedPolarLifeboat(Materials, SideSign);
        PolarBoat.position.set(SideSign * 8.15, 9.5, -7.2);
        Root.add(PolarBoat);

        for (const RaftZ of [-0.5, -2.5, -4.5])
        {
            AddPart(Root, new THREE.CylinderGeometry(0.42, 0.42, 1.38, 12), Materials.RadomeWhite, [SideSign * 8.15, 11.95, RaftZ], [Math.PI * 0.5, 0, 0]);
            AddPart(Root, new THREE.BoxGeometry(0.82, 0.25, 1.12), Materials.BlackenedIron, [SideSign * 8.15, 11.55, RaftZ]);
        }
        // Working deck mooring bollards & lifebuoys
        for (const BZ of [-16.0, -32.0, -42.5])
        {
            const Bol = ConstructTwinBollard(Materials.BlackenedIron, 0.95);
            Bol.position.set(SideSign * 8.2, 5.05, BZ);
            Root.add(Bol);
        }
        const Buoy = ConstructLifebuoyRing(Materials, 0.9);
        Buoy.position.set(SideSign * 8.45, 6.45, -24.0);
        Buoy.rotation.y = Math.PI * 0.5;
        Root.add(Buoy);

        // Fine deck railings along aft working deck
        const AftRails = SampleSheerCurve(HullSpec, 0.02, 0.40, SideSign, 16, 1.12, 0.20);
        Root.add(ConstructFineRailing(AftRails, { Height: 0.95, StanchionSpacing: 2.0, Material: Materials.StainlessRail }));
    }

    EnableShadows(Root);
    return {
        Root,
        Key: 'PolarVessel',
        Name: 'RV Borealis',
        ClassLabel: 'Modern Polar Research & Expedition Vessel',
        Era: 'Contemporary Ocean Science (2026)',
        Length: 94,
        Beam: 19.2,
        Draft: 6.0,
        Summary: 'Sculpted inverted X-Bow ice-class hull, 360-degree reverse-raked glass bridge, cantilevered forward helideck, dual SATCOM radomes, rotating radars, knuckle-boom crane, and stern oceanographic A-frame.',
        CameraRig: {
            Hero: { Pos: [64, 24, 62], Target: [0, 11, 4] },
            BowLow: { Pos: [32, 11.2, 84], Target: [0, 12.5, 16] },
            Broadside: { Pos: [98, 20, 0], Target: [0, 11, 0] },
            Stern: { Pos: [-54, 19, -68], Target: [0, 10, -14] },
            Detail: { Pos: [22, 19, 44], Target: [0, 14, 18] }
        }
    };
}

//------------------------------------------------------------------------------------------------------------------------
//                           VESSEL 4: F-114 PEREGRINE — MODERN STEALTH FRIGATE (118 m)
//------------------------------------------------------------------------------------------------------------------------

export function ConstructStealthFrigate(Materials)
{
    const Root = new THREE.Group();
    Root.name = 'F114_Peregrine_StealthFrigate';

    const HullSpec = {
        Length: 118.0,
        StationsU: 100,
        StationsV: 34,
        WaterlineY: 0.15,
        BootTopHeight: 0.65,
        UpperStripeY: null,
        TransomCrown: 0.35,
        UvScaleU: 8.5,
        UvScaleV: 1.6,
        KeelProfile: [
            [0.0, -2.4], [0.12, -4.7], [0.45, -5.0], [0.82, -4.8], [0.93, -3.5], [1.0, -0.8]
        ],
        SheerProfile: [
            [0.0, 4.6], [0.24, 4.65], [0.34, 6.2], [0.72, 6.5], [0.90, 7.3], [1.0, 8.2]
        ],
        BeamProfile: [
            [0.0, 5.9], [0.14, 7.2], [0.42, 7.9], [0.64, 7.6], [0.82, 5.2], [0.94, 1.9], [1.0, 0.03]
        ],
        // Razor-sharp wave-piercing naval stem rake
        StemRake: (U, V) => SmoothStep(0.80, 1.0, U) * Math.pow(V, 1.1) * 6.8,
        // Authentic stealth naval cross-section: lower hull flares out to crisp knuckle chine at H=0.52, then inward tumblehome!
        SectionLaw: (U, V, H) =>
        {
            const KnuckleH = 0.50;
            const FlareFactor = 0.42 + 0.34 * SmoothStep(0.65, 1.0, U);
            if (H <= KnuckleH)
            {
                return Math.pow(ClampScalar(H / KnuckleH, 0, 1), FlareFactor);
            }
            const Above = (H - KnuckleH) / (1 - KnuckleH);
            const TumbleSlope = 0.16 * (1 - 0.55 * SmoothStep(0.82, 1.0, U));
            return Math.max(0.02, 1.0 - Above * TumbleSlope);
        }
    };

    const HullGeo = ConstructLoftedHull(HullSpec);
    const HullMesh = new THREE.Mesh(HullGeo, Materials.StealthHullPainted);
    HullMesh.name = 'StealthLoftedHull';
    Root.add(HullMesh);

    // Hydrodynamic underwater sonar dome at forefoot
    AddBulbousBow(Root, Materials.AntiFoulingRed, 57.5, -3.4, 1.15, 1.35, 4.4);

    // Dark anti-skid weather deck & aft flight deck
    AddPart(Root, ConstructCamberedDeck(HullSpec, { Camber: 0.14, UStart: 0.0, UEnd: 0.26, YOffset: 0.0, Inset: 0.12, UvScale: 0.18 }), Materials.NonSkidDeckGrey, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'AftFlightDeckBase');
    AddPart(Root, ConstructCamberedDeck(HullSpec, { Camber: 0.18, UStart: 0.25, UEnd: 1.0, YOffset: -0.02, Inset: 0.12, UvScale: 0.18 }), Materials.NonSkidDeckGrey, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'StealthWeatherDeck');

    // Hull pennant number ("F114") flush along bow flanks + recessed midships stealth boat-bay louver shutters & bow anchors
    for (const SideSign of [-1, 1])
    {
        Root.add(ConstructHullStencilPatch(HullSpec, 0.77, 0.88, 0.56, 0.88, SideSign, Materials.StencilF114));
        // Midships radar-deflecting slatted louver shutter over RHIB interceptor alcove
        AddPart(Root, new THREE.BoxGeometry(0.18, 2.35, 7.6), Materials.RadarLouver, [SideSign * 6.42, 8.2, -7.2]);
        // Recessed waterline gas-turbine exhaust cooling vents
        for (const VZ of [-10.0, -13.5, -17.0])
        {
            AddPart(Root, new THREE.BoxGeometry(0.16, 0.55, 1.35), Materials.BootTopDark, [SideSign * 7.62, 2.15, VZ]);
        }
        AddAnchorOnBow(Root, Materials.StealthHullGrey, SideSign * 2.95, 5.2, 52.8, SideSign);
    }

    // Crisp NATO Flight Deck Marking Plane + Beartrap haul-down recovery rail + angled flight-deck safety netting!
    const FlightPad = new THREE.PlaneGeometry(11.6, 21.8);
    AddPart(Root, FlightPad, Materials.NavalHelideck, [0, 4.72, -45.5], [-Math.PI * 0.5, 0, 0], [1, 1, 1], 'NavalFlightDeckMarkings');
    // Beartrap helicopter haul-down recovery track slot + aft optical glide-slope indicator
    AddPart(Root, new THREE.BoxGeometry(0.45, 0.08, 16.5), Materials.BlackenedIron, [0, 4.76, -42.5]);
    AddPart(Root, new THREE.BoxGeometry(1.15, 1.25, 0.45), Materials.StealthSuperGrey, [-4.8, 5.35, -37.2]);
    AddPart(Root, new THREE.BoxGeometry(0.85, 0.25, 0.12), Materials.NavAmber, [-4.8, 5.65, -37.46]);
    for (const SideSign of [-1, 1])
    {
        // Fold-down perimeter flight-deck safety net frames
        const NetPts = SampleSheerCurve(HullSpec, 0.01, 0.24, SideSign, 10, 0.08, 0.02);
        for (let I = 0; I < NetPts.length; I++)
        {
            const P0 = NetPts[I];
            const P1 = new THREE.Vector3(P0.x + SideSign * 1.15, P0.y + 0.18, P0.z);
            AddPart(Root, ConstructTaperedPathTube([P0, P1], 0.04, 5), Materials.StainlessRail);
        }
        const OuterNetPts = NetPts.map(P => new THREE.Vector3(P.x + SideSign * 1.15, P.y + 0.18, P.z));
        AddPart(Root, ConstructTaperedPathTube(OuterNetPts, 0.05, 5), Materials.StainlessRail);
    }

    // Continuous Sloped Stealth Superstructure flowing seamlessly from tumblehome sheer
    const ForwardCitadel = ConstructSweptDeckhouse([
        { Y: 6.2, CenterZ: 5.5, HalfLength: 31.5, HalfWidth: 6.75, ForeRound: 0.18, AftRound: 0.12, ForePinch: 0.56, AftPinch: 0.92, FacetExponent: 3.4, Segments: 36 },
        { Y: 10.6, CenterZ: 4.5, HalfLength: 29.8, HalfWidth: 5.95, ForeRound: 0.18, AftRound: 0.12, ForePinch: 0.54, AftPinch: 0.90, FacetExponent: 3.4, Segments: 36, RoofCamber: 0.08 }
    ]);
    AddPart(Root, ForwardCitadel, Materials.StealthSuperGrey, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'StealthCitadel');

    // Sloped Bridge Tier with recessed anti-glare bridge windows & angled exterior stealth mullions
    const BridgeBlock = ConstructSweptDeckhouse([
        { Y: 10.5, CenterZ: 13.5, HalfLength: 14.2, HalfWidth: 5.45, ForeRound: 0.22, AftRound: 0.15, ForePinch: 0.62, AftPinch: 0.88, FacetExponent: 3.6, Segments: 32 },
        { Y: 14.0, CenterZ: 12.6, HalfLength: 12.8, HalfWidth: 4.65, ForeRound: 0.22, AftRound: 0.15, ForePinch: 0.60, AftPinch: 0.86, FacetExponent: 3.6, Segments: 32, RoofCamber: 0.06 }
    ]);
    AddPart(Root, BridgeBlock, Materials.StealthSuperGrey, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'StealthBridge');

    const StealthBridgeWindows = ConstructSweptDeckhouse([
        { Y: 11.75, CenterZ: 14.0, HalfLength: 13.75, HalfWidth: 5.20, ForeRound: 0.22, AftRound: 0.15, ForePinch: 0.62, AftPinch: 0.88, FacetExponent: 3.6, Segments: 32 },
        { Y: 12.95, CenterZ: 13.5, HalfLength: 13.35, HalfWidth: 4.95, ForeRound: 0.22, AftRound: 0.15, ForePinch: 0.61, AftPinch: 0.87, FacetExponent: 3.6, Segments: 32 }
    ]);
    AddPart(Root, StealthBridgeWindows, Materials.BridgeGlass, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'StealthBridgeGlass');

    // Aft Helicopter Hangar Structure + recessed warm-lit open hangar bay + glazed LSO control booth!
    const Hangar = ConstructSweptDeckhouse([
        { Y: 4.65, CenterZ: -26.5, HalfLength: 10.5, HalfWidth: 6.2, ForeRound: 0.10, AftRound: 0.10, ForePinch: 0.96, AftPinch: 0.90, FacetExponent: 3.8, Segments: 32 },
        { Y: 10.4, CenterZ: -26.0, HalfLength: 10.0, HalfWidth: 5.35, ForeRound: 0.10, AftRound: 0.10, ForePinch: 0.96, AftPinch: 0.88, FacetExponent: 3.8, Segments: 32, RoofCamber: 0.06 }
    ]);
    AddPart(Root, Hangar, Materials.StealthSuperGrey, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'HelicopterHangar');
    // Recessed open hangar bay door with overhead steel lintel, gantry rail & warm red/amber interior glow
    AddPart(Root, new THREE.BoxGeometry(5.8, 4.6, 0.35), Materials.BootTopDark, [0, 7.05, -36.5]);
    AddPart(Root, new THREE.BoxGeometry(5.2, 0.28, 0.45), Materials.WarmCabinGlass, [0, 9.05, -36.52]);
    // Starboard glazed Flight-Deck LSO (Landing Safety Officer) control booth overlooking flight deck
    AddPart(Root, new THREE.BoxGeometry(1.75, 1.85, 2.2), Materials.StealthSuperGrey, [4.65, 8.95, -35.8]);
    AddPart(Root, new THREE.BoxGeometry(1.45, 0.85, 1.75), Materials.BridgeGlass, [4.65, 9.25, -36.1]);
    // Aft hangar deck access staircase
    const HangarStair = ConstructCompanionwayStaircase(3.8, 5.4, 0.92, Materials, Materials.StealthSuperGrey);
    HangarStair.position.set(-5.6, 4.75, -35.8);
    Root.add(HangarStair);

    // Authentic Angular 4-Sided Stealth Integrated Mast Tower (FREMM / Type 26 / Mogami class!)
    const MastBaseTower = new THREE.CylinderGeometry(2.55, 4.35, 7.6, 4);
    AddPart(Root, MastBaseTower, Materials.StealthFacetedGrey, [0, 17.6, 10.2], [0, Math.PI * 0.25, 0], [0.92, 1.0, 1.24], 'StealthRadarMastLower');
    const MastUpperTower = new THREE.CylinderGeometry(1.15, 2.45, 5.2, 4);
    AddPart(Root, MastUpperTower, Materials.StealthFacetedGrey, [0, 23.8, 10.2], [0, Math.PI * 0.25, 0], [0.90, 1.0, 1.15], 'StealthRadarMastUpper');
    // Tiered cylindrical EW/ECM radome collar + masthead TACAN spire + whip antenna farm + spinning nav radar
    AddPart(Root, new THREE.CylinderGeometry(0.95, 1.08, 1.65, 16), Materials.StealthSuperGrey, [0, 27.1, 10.2]);
    AddPart(Root, new THREE.CylinderGeometry(0.45, 0.55, 1.25, 12), Materials.RadomeWhite, [0, 28.5, 10.2]);
    AddPart(Root, ConstructTaperedPathTube([new THREE.Vector3(-4.6, 21.8, 10.2), new THREE.Vector3(4.6, 21.8, 10.2)], [0.09, 0.09], 8), Materials.StealthSuperGrey);
    for (const WX of [-4.2, -2.8, 2.8, 4.2])
    {
        AddPart(Root, new THREE.CylinderGeometry(0.02, 0.035, 4.2, 6), Materials.StainlessRail, [WX, 23.9, 10.2]);
    }
    AddPart(Root, new THREE.CylinderGeometry(0.06, 0.22, 3.8, 8), Materials.StealthSuperGrey, [0, 30.8, 10.2]);
    AddPart(Root, new THREE.SphereGeometry(0.20, 8, 8), Materials.NavWhite, [0, 32.8, 10.2]);

    // Spinning X-band navigation radar bar mounted on forward stealth bracket
    const NavRadar = new THREE.Group();
    NavRadar.position.set(0, 22.8, 12.6);
    AddPart(NavRadar, new THREE.BoxGeometry(2.6, 0.22, 0.28), Materials.RadomeWhite);
    NavRadar.userData.SpinSpeed = 2.2;
    Root.add(NavRadar);

    // 4 Beveled Recessed Active Phased-Array S-Band Panels + 4 Upper X-Band Fire-Control Panels!
    const ArrayBevel = new THREE.BoxGeometry(2.68, 2.68, 0.14);
    const ArrayPanelFwd = new THREE.BoxGeometry(2.35, 2.35, 0.22);
    const UpperXBand = new THREE.BoxGeometry(1.25, 1.25, 0.16);
    for (const [X, Z, Rot, DX, DZ] of [
        [0, 13.78, [-0.28, 0, 0], 0, 12.15],
        [0, 6.62, [0.28, 0, 0], 0, 8.25],
        [2.72, 10.2, [0, Math.PI * 0.5, 0.21], 1.75, 10.2],
        [-2.72, 10.2, [0, -Math.PI * 0.5, -0.21], -1.75, 10.2]
    ])
    {
        AddPart(Root, ArrayBevel, Materials.BootTopDark, [X, 17.8, Z], Rot);
        AddPart(Root, ArrayPanelFwd, Materials.PhasedArrayPanel, [X, 17.8, Z], Rot, [1, 1, 1], 'PhasedArrayPanel');
        AddPart(Root, UpperXBand, Materials.PhasedArrayPanel, [DX, 23.4, DZ], Rot, [1, 1, 1], 'XBandRadarPanel');
    }

    // Electro-Optical / Infrared (EO/IR) stabilized sensor turret on bridge roof
    AddPart(Root, new THREE.CylinderGeometry(0.42, 0.54, 0.95, 10), Materials.StealthSuperGrey, [0, 14.45, 22.8]);
    AddPart(Root, new THREE.SphereGeometry(0.56, 16, 12), Materials.RadomeWhite, [0, 15.18, 22.8]);
    AddPart(Root, new THREE.CylinderGeometry(0.18, 0.18, 0.18, 10), Materials.BootTopDark, [0, 15.18, 23.32], [Math.PI * 0.5, 0, 0]);

    // Secondary aft stealth radar/exhaust tower + rotating long-range 3D air-search radar bar!
    const AftMast = new THREE.CylinderGeometry(2.15, 3.55, 7.6, 4);
    AddPart(Root, AftMast, Materials.StealthFacetedGrey, [0, 14.1, -16.8], [0, Math.PI * 0.25, 0], [0.88, 1.0, 1.25], 'AftSensorTower');
    const NavalRadar = new THREE.Group();
    NavalRadar.position.set(0, 18.6, -16.8);
    AddPart(NavalRadar, new THREE.CylinderGeometry(0.45, 0.58, 0.85, 10), Materials.StealthSuperGrey, [0, -0.45, 0]);
    AddPart(NavalRadar, new THREE.BoxGeometry(4.6, 0.78, 0.36), Materials.PhasedArrayPanel);
    NavalRadar.userData.SpinSpeed = 1.15;
    Root.add(NavalRadar);

    // Full Modern Naval Combat Suite: 2x Quad Anti-Ship Missile Banks, 2x 30mm Remote Autocannons, 2x SRBOC Decoys, Mk.49 RAM CIWS!
    for (const SideSign of [-1, 1])
    {
        const MissileBank = ConstructQuadMissileLauncher(Materials, SideSign);
        MissileBank.position.set(SideSign * 2.15, 10.65, -10.4);
        Root.add(MissileBank);

        const Autocannon = ConstructRemoteAutocannon(Materials, SideSign);
        Autocannon.position.set(SideSign * 4.75, 10.65, -0.8);
        Root.add(Autocannon);

        const Decoy = ConstructSrbocDecoyLauncher(Materials, SideSign);
        Decoy.position.set(SideSign * 4.75, 10.65, 22.8);
        Root.add(Decoy);
    }

    // Mk.49 RAM 21-cell Rolling Airframe Missile CIWS launcher atop aft helicopter hangar + forward SATCOM radomes!
    const RamCiws = ConstructRamCiwsLauncher(Materials);
    RamCiws.position.set(0, 10.45, -31.5);
    RamCiws.rotation.y = Math.PI;
    Root.add(RamCiws);

    AddPart(Root, new THREE.CylinderGeometry(0.55, 0.68, 0.85, 14), Materials.StealthSuperGrey, [0, 14.3, 2.2]);
    AddPart(Root, new THREE.SphereGeometry(1.14, 22, 16), Materials.RadomeWhite, [0, 15.4, 2.2], [0, 0, 0], [1, 1, 1], 'FwdSatcomDome');
    AddPart(Root, new THREE.SphereGeometry(0.92, 20, 14), Materials.RadomeWhite, [0, 11.4, -23.4], [0, 0, 0], [1, 1, 1], 'AftSatcomDome');

    // Museum-Grade Parked Maritime ASW Helicopter (NH90 / MH-60R with folded 4-blade rotor!) on aft flight deck
    const MaritimeHeli = ConstructMaritimeHelicopter(Materials);
    MaritimeHeli.position.set(0, 4.74, -45.5);
    Root.add(MaritimeHeli);

    // Twin angled low-RCS exhaust funnels with recessed dark slatted RadarLouver intake grilles
    for (const SideSign of [-1, 1])
    {
        const Funnel = ConstructSweptDeckhouse([
            { Y: 10.5, CenterZ: -4.2, HalfLength: 3.6, HalfWidth: 1.15, ForeRound: 0.16, AftRound: 0.16, FacetExponent: 3.8, Segments: 20 },
            { Y: 15.2, CenterZ: -5.4, HalfLength: 2.7, HalfWidth: 0.85, ForeRound: 0.16, AftRound: 0.16, FacetExponent: 3.8, Segments: 20 }
        ]);
        AddPart(Root, Funnel, Materials.StealthHullGrey, [SideSign * 2.55, 0, 0]);
        AddPart(Root, new THREE.BoxGeometry(1.15, 0.45, 3.65), Materials.FunnelBlackCrown, [SideSign * 2.55, 15.35, -5.4]);
        AddPart(Root, new THREE.BoxGeometry(0.14, 2.1, 2.4), Materials.RadarLouver, [SideSign * 3.56, 12.8, -4.8]);
    }

    // Ultra-Detailed 57mm Faceted Stealth Naval Main Gun Turret + 32-Cell Mk.41 VLS Missile Deck + Forecastle Mooring Gear!
    const StealthGun = ConstructNavalStealthTurret(Materials);
    StealthGun.position.set(0, 6.82, 45.2);
    Root.add(StealthGun);

    const VlsDeck = ConstructMk41VlsDeck(4, 8, Materials);
    VlsDeck.position.set(0, 6.68, 34.8);
    Root.add(VlsDeck);

    // Forecastle stealth breakwater + anchor capstans + twin bollards
    AddPart(Root, new THREE.BoxGeometry(4.4, 0.72, 0.24), Materials.StealthSuperGrey, [-1.8, 7.2, 51.2], [0.22, -0.34, 0]);
    AddPart(Root, new THREE.BoxGeometry(4.4, 0.72, 0.24), Materials.StealthSuperGrey, [1.8, 7.2, 51.2], [0.22, 0.34, 0]);
    for (const SideSign of [-1, 1])
    {
        AddPart(Root, new THREE.CylinderGeometry(0.45, 0.55, 0.78, 12), Materials.BlackenedIron, [SideSign * 1.45, 7.35, 53.6]);
        const Bol = ConstructTwinBollard(Materials.BlackenedIron, 0.88);
        Bol.position.set(SideSign * 2.8, 7.12, 50.2);
        Root.add(Bol);
    }

    // Low-profile bow safety rail & navigation lights
    for (const SideSign of [-1, 1])
    {
        const BowRails = SampleSheerCurve(HullSpec, 0.68, 0.98, SideSign, 16, 0.04, 0.18);
        Root.add(ConstructFineRailing(BowRails, { Height: 0.92, StanchionSpacing: 2.4, Material: Materials.StealthSuperGrey }));
    }
    AddPart(Root, new THREE.SphereGeometry(0.20, 8, 8), Materials.NavGreen, [4.8, 13.8, 18.2]);
    AddPart(Root, new THREE.SphereGeometry(0.20, 8, 8), Materials.NavRed, [-4.8, 13.8, 18.2]);

    EnableShadows(Root);
    return {
        Root,
        Key: 'StealthFrigate',
        Name: 'F-114 Peregrine',
        ClassLabel: 'Modern Stealth Naval Frigate',
        Era: 'Contemporary Naval Defence (2026)',
        Length: 118,
        Beam: 15.8,
        Draft: 5.0,
        Summary: 'Wave-piercing raked bow with sonar bulb, continuous stealth knuckle chine & tumblehome hull, enclosed pyramid phased-array mast, 57mm stealth deck gun, 32-cell VLS, and aft NATO helicopter flight deck.',
        CameraRig: {
            Hero: { Pos: [84, 24, 80], Target: [0, 9.5, 4] },
            BowLow: { Pos: [28, 7.8, 92], Target: [0, 9, 24] },
            Broadside: { Pos: [118, 19, 0], Target: [0, 10, 0] },
            Stern: { Pos: [-58, 18, -82], Target: [0, 8.5, -16] },
            Detail: { Pos: [24, 18, 36], Target: [0, 14, 10] }
        }
    };
}
