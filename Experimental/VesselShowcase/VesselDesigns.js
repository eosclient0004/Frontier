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

        // Broadside gunports + open lids + protruding blackened bronze cannons
        for (let G = 0; G < 10; G++)
        {
            const U = 0.16 + G * 0.068;
            const Pt = EvaluateHullPoint(HullSpec, U, 0.76, SideSign);
            const Frame = new THREE.BoxGeometry(0.24, 0.86, 0.86);
            AddPart(Root, Frame, Materials.BootTopDark, [Pt[0] + SideSign * 0.02, Pt[1], Pt[2]], [0, 0, 0]);
            const Lid = new THREE.BoxGeometry(0.08, 0.76, 0.82);
            AddPart(Root, Lid, Materials.FrigateOakHull, [Pt[0] + SideSign * 0.36, Pt[1] + 0.56, Pt[2]], [0, 0, SideSign * -0.95]);
            const Barrel = new THREE.CylinderGeometry(0.11, 0.16, 1.35, 10);
            AddPart(Root, Barrel, Materials.BlackenedIron, [Pt[0] + SideSign * 0.42, Pt[1] - 0.06, Pt[2]], [0, 0, SideSign * Math.PI * 0.5], [1, 1, 1], 'BroadsideCannon');
        }

        // Projecting chainwales (channels) for mast shrouds
        for (const ChanZ of [11.8, -2.2, -15.4])
        {
            const U = ClampScalar((ChanZ + 27) / 54, 0.08, 0.92);
            const Pt = EvaluateHullPoint(HullSpec, U, 0.90, SideSign);
            AddPart(Root, new THREE.BoxGeometry(1.15, 0.24, 4.8), Materials.FrigateOakHull, [Pt[0] + SideSign * 0.52, Pt[1], ChanZ]);
        }

        // Ornate quarter-galleries sweeping around stern corners
        const QPt = EvaluateHullPoint(HullSpec, 0.04, 0.86, SideSign);
        AddPart(Root, new THREE.CylinderGeometry(0.75, 0.55, 2.35, 12), Materials.FrigateOakHull, [QPt[0] + SideSign * 0.15, QPt[1] - 0.2, QPt[2] - 0.6]);
        AddPart(Root, new THREE.CylinderGeometry(0.78, 0.78, 0.95, 12), Materials.WarmCabinGlass, [QPt[0] + SideSign * 0.18, QPt[1] + 0.05, QPt[2] - 0.6]);
        AddPart(Root, new THREE.SphereGeometry(0.76, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), Materials.NavalBrass, [QPt[0] + SideSign * 0.15, QPt[1] + 0.96, QPt[2] - 0.6]);
    }

    // Ornate raked stern cabin gallery windows + golden taffrail + stern lantern
    const SternTop = EvaluateHullPoint(HullSpec, 0.0, 0.92, 1);
    const SternZ = SternTop[2] - 0.45;
    for (let W = -2; W <= 2; W++)
    {
        AddPart(Root, new THREE.BoxGeometry(1.05, 1.45, 0.18), Materials.WarmCabinGlass, [W * 1.32, SternTop[1] - 0.85, SternZ - 0.12], [-0.26, 0, 0]);
        AddPart(Root, new THREE.BoxGeometry(0.16, 1.62, 0.26), Materials.NavalBrass, [W * 1.32 - 0.58, SternTop[1] - 0.85, SternZ - 0.15], [-0.26, 0, 0]);
    }
    AddPart(Root, new THREE.BoxGeometry(7.2, 0.24, 0.34), Materials.NavalBrass, [0, SternTop[1] + 0.18, SternZ - 0.45], [-0.26, 0, 0]);
    AddPart(Root, new THREE.BoxGeometry(6.8, 0.22, 0.30), Materials.NavalBrass, [0, SternTop[1] - 1.72, SternZ + 0.06], [-0.26, 0, 0]);
    // Hanging brass stern lantern
    AddPart(Root, new THREE.CylinderGeometry(0.32, 0.22, 0.85, 6), Materials.WarmCabinGlass, [0, SternTop[1] + 1.25, SternZ - 1.05]);
    AddPart(Root, new THREE.ConeGeometry(0.42, 0.45, 6), Materials.NavalBrass, [0, SternTop[1] + 1.85, SternZ - 1.05]);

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

    // Long raked bowsprit + jibboom
    const BowspritBase = new THREE.Vector3(0, 5.4, 24.5);
    const BowspritMid = new THREE.Vector3(0, 8.6, 35.5);
    const BowspritTip = new THREE.Vector3(0, 12.1, 46.8);
    AddPart(Root, ConstructTaperedPathTube([BowspritBase, BowspritMid, BowspritTip], [0.46, 0.30, 0.13], 12), Materials.SparTimber, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'Bowsprit');

    // Deck furniture: gratings, capstan, ship's double wheel, stowed launch boat, cathead anchors
    for (const GrateZ of [5.5, -6.5])
    {
        AddPart(Root, new THREE.BoxGeometry(3.2, 0.36, 3.8), Materials.FrigateOakHull, [0, 4.35, GrateZ]);
        AddPart(Root, new THREE.BoxGeometry(2.7, 0.42, 3.3), Materials.BootTopDark, [0, 4.36, GrateZ]);
    }
    AddPart(Root, new THREE.CylinderGeometry(0.55, 0.72, 1.35, 12), Materials.FrigateOakHull, [0, 5.2, -9.5]);
    // Ship's double helm wheel on quarterdeck
    AddPart(Root, new THREE.TorusGeometry(0.72, 0.06, 8, 20), Materials.SparTimber, [0, 6.75, -18.2]);
    AddPart(Root, new THREE.TorusGeometry(0.72, 0.06, 8, 20), Materials.SparTimber, [0, 6.75, -18.75]);
    AddPart(Root, new THREE.BoxGeometry(0.65, 1.15, 0.85), Materials.FrigateOakHull, [0, 6.3, -17.3]);
    // Stowed wooden ship's launch on waist skids
    const LaunchGeo = ConstructLifeboatHull(8.2, 2.5, 1.1);
    const Launch = new THREE.Mesh(LaunchGeo, [Materials.FrigateOakHull, Materials.FrigateOakHull, Materials.SparTimber, Materials.SparTimber]);
    Launch.position.set(0, 5.25, 4.6);
    Root.add(Launch);

    // Cathead anchors
    AddAnchorOnBow(Root, Materials.BlackenedIron, 4.45, 5.05, 22.8, 1);
    AddAnchorOnBow(Root, Materials.BlackenedIron, -4.45, 5.05, 22.8, -1);

    // Helper for tapered sailing mast + fighting tops + yards + billowing square sails + shrouds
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

        // Fighting top platform & crosstrees
        const TopY = M.DeckY + M.Height * 0.44;
        const TopZ = M.Z + RakeDx * 0.44;
        AddPart(Root, new THREE.CylinderGeometry(M.BaseR * 5.2, M.BaseR * 4.4, 0.28, 12), Materials.FrigateOakHull, [0, TopY, TopZ]);
        const CrossY = M.DeckY + M.Height * 0.74;
        const CrossZ = M.Z + RakeDx * 0.74;
        AddPart(Root, new THREE.BoxGeometry(M.BaseR * 6.5, 0.16, 1.4), Materials.FrigateOakHull, [0, CrossY, CrossZ]);

        // Yards & curved billowing square sails
        const YardYaw = 0.24; // Braced slightly to catch a broad reach wind
        for (let YIdx = 0; YIdx < M.Yards.length; YIdx++)
        {
            const [RelY, YardSpan, SailH] = M.Yards[YIdx];
            const Frac = RelY / M.Height;
            const CenterY = M.DeckY + RelY;
            const CenterZ = M.Z + RakeDx * Frac + 0.55;

            const YardGroup = new THREE.Group();
            YardGroup.position.set(0, CenterY, CenterZ);
            YardGroup.rotation.y = YardYaw;

            // Tapered wooden yardarm
            const YardPts = [
                new THREE.Vector3(-YardSpan * 0.52, 0, 0),
                new THREE.Vector3(0, 0, 0),
                new THREE.Vector3(YardSpan * 0.52, 0, 0)
            ];
            AddPart(YardGroup, ConstructTaperedPathTube(YardPts, [0.11, 0.23 - YIdx * 0.04, 0.11], 8), Materials.SparTimber);

            // Double-curved billowing sail hanging beneath yard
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

        // Standing shrouds fanning from fighting top down to hull chainwales
        const UChan = ClampScalar((M.Z - 0.8 + 27) / 54, 0.08, 0.92);
        for (const SideSign of [-1, 1])
        {
            const AnchorPt = EvaluateHullPoint(HullSpec, UChan, 0.90, SideSign);
            for (let S = -2; S <= 2; S++)
            {
                const ShroudA = new THREE.Vector3(SideSign * M.BaseR * 1.1, TopY - 0.15, TopZ);
                const ShroudB = new THREE.Vector3(AnchorPt[0] + SideSign * 0.85, AnchorPt[1] + 0.1, M.Z - 0.8 + S * 0.95);
                AddPart(Root, ConstructTaperedPathTube([ShroudA, ShroudB], 0.045, 5), Materials.TarredRigging);
            }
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

    // Streaming crimson naval ensign at stern flagstaff & mainmast commissioning pennant
    const EnsignGeo = ConstructBillowingSail({ TopWidth: 5.4, BottomWidth: 5.2, Height: 3.1, BellyDepth: 0.75, ArchCut: 0.0, SegX: 12, SegY: 8 });
    AddPart(Root, EnsignGeo, Materials.EnsignCrimson, [0, 10.6, -29.2], [0, Math.PI * 0.5 + 0.18, 0], [1, 1, 1], 'SternEnsign');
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

    // Fine bow & stern railings
    for (const SideSign of [-1, 1])
    {
        const ForeRailPts = SampleSheerCurve(HullSpec, 0.72, 0.99, SideSign, 20, 1.02, 0.18);
        Root.add(ConstructFineRailing(ForeRailPts, { Height: 0.95, StanchionSpacing: 2.2, Material: Materials.StainlessRail }));
        const AftRailPts = SampleSheerCurve(HullSpec, 0.02, 0.24, SideSign, 16, 1.02, 0.18);
        Root.add(ConstructFineRailing(AftRailPts, { Height: 0.95, StanchionSpacing: 2.2, Material: Materials.StainlessRail }));

        // Two glowing rows of brass-rimmed hull portholes conforming to exact hull loft
        const PortRing = new THREE.TorusGeometry(0.28, 0.05, 6, 12);
        const PortGlass = new THREE.CircleGeometry(0.25, 10);
        for (const RowV of [0.70, 0.85])
        {
            for (let P = 0; P < 28; P++)
            {
                const U = 0.14 + P * 0.0255;
                const Pt = EvaluateHullPoint(HullSpec, U, RowV, SideSign);
                const PtFwd = EvaluateHullPoint(HullSpec, Math.min(1, U + 0.01), RowV, SideSign);
                const Yaw = Math.atan2(PtFwd[0] - Pt[0], PtFwd[2] - Pt[2]);
                const OutX = SideSign * 0.06;
                AddPart(Root, PortRing, Materials.NavalBrass, [Pt[0] + OutX, Pt[1], Pt[2]], [0, SideSign * Math.PI * 0.5 + Yaw, 0]);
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

    // Individually framed mullioned promenade windows along Tier 1
    const Tier1Windows = ConstructSweptDeckhouse([
        { Y: 9.15, CenterZ: -2.1, HalfLength: 43.12, HalfWidth: 9.22, ForeRound: 0.75, AftRound: 0.45, ForePinch: 0.74, AftPinch: 0.84, Segments: 56 },
        { Y: 10.75, CenterZ: -2.2, HalfLength: 42.92, HalfWidth: 9.14, ForeRound: 0.75, AftRound: 0.45, ForePinch: 0.73, AftPinch: 0.83, Segments: 56 }
    ]);
    AddPart(Root, Tier1Windows, Materials.LinerPromenadeGlass, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'PromenadeGlazing');

    // Tier 2 — Boat Deck House (stepped cleanly inward so lifeboats sit on teak promenade)
    const Tier2 = ConstructSweptDeckhouse([
        { Y: 11.4, CenterZ: -3.5, HalfLength: 36.5, HalfWidth: 7.35, ForeRound: 0.80, AftRound: 0.55, ForePinch: 0.72, AftPinch: 0.78, Segments: 52 },
        { Y: 14.5, CenterZ: -4.0, HalfLength: 35.8, HalfWidth: 7.15, ForeRound: 0.80, AftRound: 0.55, ForePinch: 0.70, AftPinch: 0.76, Segments: 52, RoofCamber: 0.16 }
    ]);
    AddPart(Root, Tier2, Materials.WhiteSuperstructure, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'BoatDeckTier');

    // Teak Boat Deck overhang & subtle mullions
    const BoatDeckFloor = ConstructSweptDeckhouse([
        { Y: 11.35, CenterZ: -2.3, HalfLength: 42.7, HalfWidth: 9.25, ForeRound: 0.75, AftRound: 0.45, ForePinch: 0.72, AftPinch: 0.82, Segments: 52 },
        { Y: 11.58, CenterZ: -2.3, HalfLength: 42.7, HalfWidth: 9.25, ForeRound: 0.75, AftRound: 0.45, ForePinch: 0.72, AftPinch: 0.82, Segments: 52, RoofCamber: 0.15 }
    ]);
    AddPart(Root, BoatDeckFloor, Materials.TeakDeck, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'BoatDeckTeak');

    // Tier 3 — Streamlined Swept Bridge & Sun Deck
    const Tier3 = ConstructSweptDeckhouse([
        { Y: 14.5, CenterZ: 4.5, HalfLength: 23.0, HalfWidth: 6.1, ForeRound: 0.82, AftRound: 0.48, ForePinch: 0.76, AftPinch: 0.80, Segments: 48 },
        { Y: 17.6, CenterZ: 3.8, HalfLength: 22.0, HalfWidth: 5.85, ForeRound: 0.82, AftRound: 0.48, ForePinch: 0.74, AftPinch: 0.78, Segments: 48, RoofCamber: 0.14 }
    ]);
    AddPart(Root, Tier3, Materials.WhiteSuperstructure, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'BridgeHouse');

    // Dark reflective curved bridge window strip + cantilevered rounded bridge wings
    const BridgeGlassStrip = ConstructSweptDeckhouse([
        { Y: 15.65, CenterZ: 4.6, HalfLength: 23.05, HalfWidth: 6.12, ForeRound: 0.82, AftRound: 0.48, ForePinch: 0.76, AftPinch: 0.80, Segments: 48 },
        { Y: 16.95, CenterZ: 4.3, HalfLength: 22.65, HalfWidth: 6.02, ForeRound: 0.82, AftRound: 0.48, ForePinch: 0.75, AftPinch: 0.79, Segments: 48 }
    ]);
    AddPart(Root, BridgeGlassStrip, Materials.BridgeGlass, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'BridgeGlazing');

    // Swept bridge wings extending to beam
    const BridgeWings = ConstructSweptDeckhouse([
        { Y: 14.8, CenterZ: 22.2, HalfLength: 2.4, HalfWidth: 11.4, ForeRound: 0.4, AftRound: 0.4, ForePinch: 0.85, AftPinch: 0.85, Segments: 36 },
        { Y: 16.4, CenterZ: 22.0, HalfLength: 2.3, HalfWidth: 11.2, ForeRound: 0.4, AftRound: 0.4, ForePinch: 0.85, AftPinch: 0.85, Segments: 36 }
    ]);
    AddPart(Root, BridgeWings, Materials.WhiteSuperstructure, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'BridgeWings');
    AddPart(Root, new THREE.SphereGeometry(0.24, 10, 8), Materials.NavGreen, [11.3, 16.2, 23.8]);
    AddPart(Root, new THREE.SphereGeometry(0.24, 10, 8), Materials.NavRed, [-11.3, 16.2, 23.8]);

    // Two Iconic Raked Elliptical Ocean Liner Funnels (angled 11 deg aft)
    for (const FunnelZ of [8.0, -14.5])
    {
        const FunnelGroup = new THREE.Group();
        FunnelGroup.position.set(0, 17.1, FunnelZ);
        FunnelGroup.rotation.x = -0.19; // Sweeping 11 deg aft rake

        // Lower crimson elliptical casing
        const LowerCasing = new THREE.CylinderGeometry(2.85, 3.25, 8.6, 28);
        LowerCasing.scale(0.68, 1.0, 1.28);
        AddPart(FunnelGroup, LowerCasing, Materials.FunnelCrimson, [0, 4.3, 0], [0, 0, 0], [1, 1, 1], 'LinerFunnelBody');

        // Crisp twin white livery stripes
        for (const StripeY of [5.8, 6.7])
        {
            const Band = new THREE.CylinderGeometry(2.94, 3.00, 0.34, 28);
            Band.scale(0.69, 1.0, 1.29);
            AddPart(FunnelGroup, Band, Materials.WhiteSuperstructure, [0, StripeY, 0]);
        }

        // Black cowl crown & recessed flue interior
        const Crown = new THREE.CylinderGeometry(2.74, 2.86, 2.3, 28);
        Crown.scale(0.68, 1.0, 1.28);
        AddPart(FunnelGroup, Crown, Materials.FunnelBlackCrown, [0, 9.75, 0], [0, 0, 0], [1, 1, 1], 'LinerFunnelCrown');

        // External brass steam whistle pipe along forward edge
        AddPart(FunnelGroup, new THREE.CylinderGeometry(0.11, 0.14, 9.4, 8), Materials.NavalBrass, [0, 4.8, 4.05]);
        Root.add(FunnelGroup);
    }

    // 14 Sculpted Double-Ended Lifeboats in Curved Welin Davits along Boat Deck
    const BoatGeo = ConstructLifeboatHull(8.0, 2.5, 1.15);
    for (const SideSign of [-1, 1])
    {
        for (let B = 0; B < 6; B++)
        {
            const BZ = 14.0 - B * 9.8;
            const BX = SideSign * 8.15;
            const Boat = new THREE.Mesh(BoatGeo, [
                Materials.AntiFoulingRed,
                Materials.AntiFoulingRed,
                Materials.WhiteSuperstructure,
                Materials.WhiteSuperstructure
            ]);
            Boat.position.set(BX, 13.55, BZ);
            Boat.name = 'LinerLifeboat';
            Root.add(Boat);

            // Pair of curved steel davit arms cradling each lifeboat
            for (const EndDz of [-3.4, 3.4])
            {
                const DavitPts = [
                    new THREE.Vector3(SideSign * 7.3, 11.6, BZ + EndDz),
                    new THREE.Vector3(SideSign * 7.5, 13.8, BZ + EndDz),
                    new THREE.Vector3(SideSign * 8.15, 14.7, BZ + EndDz),
                    new THREE.Vector3(SideSign * 8.25, 14.3, BZ + EndDz)
                ];
                AddPart(Root, ConstructTaperedPathTube(DavitPts, 0.09, 6), Materials.WhiteSuperstructure);
            }
        }
    }

    // Fore & Aft Raked Cargo Masts with Crow's Nest & Stowed Derrick Booms
    const LinerMasts = [
        { Z: 48.0, BaseY: 9.2, Height: 27.0, CrowsNest: true },
        { Z: -46.5, BaseY: 8.6, Height: 23.0, CrowsNest: false }
    ];
    for (const M of LinerMasts)
    {
        const TopZ = M.Z - Math.sin(0.12) * M.Height;
        const MastPts = [new THREE.Vector3(0, M.BaseY, M.Z), new THREE.Vector3(0, M.BaseY + M.Height, TopZ)];
        AddPart(Root, ConstructTaperedPathTube(MastPts, [0.46, 0.14], 12), Materials.SparTimber, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'LinerMast');
        AddPart(Root, new THREE.SphereGeometry(0.22, 8, 8), Materials.NavWhite, [0, M.BaseY + M.Height + 0.25, TopZ]);
        if (M.CrowsNest)
        {
            AddPart(Root, new THREE.CylinderGeometry(0.85, 0.72, 1.35, 14), Materials.WhiteSuperstructure, [0, M.BaseY + 13.5, M.Z - 1.6]);
        }
        // Twin angled cargo derrick booms
        for (const S of [-1, 1])
        {
            const BoomA = new THREE.Vector3(S * 0.55, M.BaseY + 3.2, M.Z);
            const BoomB = new THREE.Vector3(S * 3.1, M.BaseY + 11.2, M.Z + (M.Z > 0 ? 7.5 : -7.5));
            AddPart(Root, ConstructTaperedPathTube([BoomA, BoomB], [0.16, 0.09], 8), Materials.WhiteSuperstructure);
        }
    }

    // Curved V-shaped forecastle breakwater & twin bow anchors
    const BreakwaterPts = [
        new THREE.Vector3(-6.2, 10.1, 51.0),
        new THREE.Vector3(-2.6, 10.6, 54.4),
        new THREE.Vector3(0, 10.8, 55.5),
        new THREE.Vector3(2.6, 10.6, 54.4),
        new THREE.Vector3(6.2, 10.1, 51.0)
    ];
    AddPart(Root, ConstructTaperedPathTube(BreakwaterPts, 0.42, 8), Materials.WhiteSuperstructure);
    AddAnchorOnBow(Root, Materials.BlackenedIron, 3.65, 8.2, 69.2, 1);
    AddAnchorOnBow(Root, Materials.BlackenedIron, -3.65, 8.2, 69.2, -1);

    // Swept wire rigging stays between foremast, bridge, funnels & aft mast + Dorade ventilator cowls
    const LinerStays = [
        [new THREE.Vector3(0, 11.4, 72.0), new THREE.Vector3(0, 35.8, 44.8)],
        [new THREE.Vector3(0, 35.8, 44.8), new THREE.Vector3(0, 26.8, 9.6)],
        [new THREE.Vector3(0, 26.8, 9.6), new THREE.Vector3(0, 26.8, -12.9)],
        [new THREE.Vector3(0, 26.8, -12.9), new THREE.Vector3(0, 31.2, -49.2)],
        [new THREE.Vector3(0, 31.2, -49.2), new THREE.Vector3(0, 9.6, -72.0)]
    ];
    for (const [A, B] of LinerStays)
    {
        AddPart(Root, ConstructTaperedPathTube([A, B], 0.045, 5), Materials.TarredRigging);
    }
    for (const SideSign of [-1, 1])
    {
        for (const VentZ of [17.5, -2.5, -24.0])
        {
            AddPart(Root, new THREE.CylinderGeometry(0.32, 0.36, 1.55, 10), Materials.WhiteSuperstructure, [SideSign * 4.4, 15.3, VentZ]);
            AddPart(Root, new THREE.SphereGeometry(0.46, 12, 10), Materials.FunnelCrimson, [SideSign * 4.4, 16.2, VentZ + 0.12]);
        }
    }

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

    // Swept Modern Accommodation Superstructure (smooth rounded forward brow matching X-Bow curvature)
    const AccomTier1 = ConstructSweptDeckhouse([
        { Y: 7.4, CenterZ: 12.5, HalfLength: 23.0, HalfWidth: 8.6, ForeRound: 0.85, AftRound: 0.25, ForePinch: 0.66, AftPinch: 0.94, Segments: 52 },
        { Y: 11.4, CenterZ: 11.2, HalfLength: 21.8, HalfWidth: 8.2, ForeRound: 0.85, AftRound: 0.25, ForePinch: 0.64, AftPinch: 0.92, Segments: 52, RoofCamber: 0.15 }
    ]);
    AddPart(Root, AccomTier1, Materials.WhiteSuperstructure, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'PolarAccommodation');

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

    // Iconic 360-deg Reverse-Raked Panoramic Glass Bridge (flares OUTWARD toward roof to cut glare!)
    const BridgeGlass = ConstructSweptDeckhouse([
        { Y: 15.0, CenterZ: 15.5, HalfLength: 11.2, HalfWidth: 6.4, ForeRound: 0.85, AftRound: 0.45, ForePinch: 0.76, AftPinch: 0.82, Segments: 48 },
        { Y: 18.2, CenterZ: 16.4, HalfLength: 12.1, HalfWidth: 7.05, ForeRound: 0.85, AftRound: 0.45, ForePinch: 0.78, AftPinch: 0.84, Segments: 48 }
    ]);
    AddPart(Root, BridgeGlass, Materials.BridgeGlass, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'PanoramicBridgeGlass');

    // Swept aerodynamic bridge roof cap & sleek tapered bridge wing cantilevers (zero boxy overhangs)
    const BridgeRoof = ConstructSweptDeckhouse([
        { Y: 18.15, CenterZ: 16.4, HalfLength: 12.6, HalfWidth: 7.4, ForeRound: 0.85, AftRound: 0.45, ForePinch: 0.78, AftPinch: 0.84, Segments: 48 },
        { Y: 19.05, CenterZ: 16.0, HalfLength: 12.2, HalfWidth: 7.1, ForeRound: 0.85, AftRound: 0.45, ForePinch: 0.76, AftPinch: 0.82, Segments: 48, RoofCamber: 0.24 }
    ]);
    AddPart(Root, BridgeRoof, Materials.WhiteSuperstructure, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'BridgeRoofCap');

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

    // Sculpted Forward-Swept Integrated Sensor Mast + Cross-Yardarms + Twin White SATCOM Radomes + Rotating Radars
    const MastCurve = [
        new THREE.Vector3(0, 18.8, 12.5),
        new THREE.Vector3(0, 23.8, 14.5),
        new THREE.Vector3(0, 29.2, 16.2),
        new THREE.Vector3(0, 34.5, 16.6)
    ];
    AddPart(Root, ConstructTaperedPathTube(MastCurve, [1.35, 0.92, 0.48, 0.14], 14), Materials.WhiteSuperstructure, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'PolarRadarMast');
    AddPart(Root, ConstructTaperedPathTube([new THREE.Vector3(-4.2, 26.8, 15.6), new THREE.Vector3(4.2, 26.8, 15.6)], [0.09, 0.09], 8), Materials.WhiteSuperstructure);
    // Masthead beacon & twin radar scanners
    AddPart(Root, new THREE.SphereGeometry(0.24, 10, 8), Materials.NavWhite, [0, 34.8, 16.6]);
    const RadarScannerA = new THREE.Group();
    RadarScannerA.position.set(0, 28.6, 17.6);
    AddPart(RadarScannerA, new THREE.BoxGeometry(3.4, 0.24, 0.34), Materials.RadomeWhite);
    RadarScannerA.userData.SpinSpeed = 1.65;
    Root.add(RadarScannerA);
    const RadarScannerB = new THREE.Group();
    RadarScannerB.position.set(0, 25.4, 16.4);
    AddPart(RadarScannerB, new THREE.BoxGeometry(2.5, 0.22, 0.30), Materials.RadomeWhite);
    RadarScannerB.userData.SpinSpeed = -2.1;
    Root.add(RadarScannerB);

    // Twin SATCOM radome spheres on sculpted wing pods
    for (const SideSign of [-1, 1])
    {
        AddPart(Root, new THREE.CylinderGeometry(0.65, 0.82, 1.35, 16), Materials.WhiteSuperstructure, [SideSign * 3.4, 19.6, 12.2]);
        AddPart(Root, new THREE.SphereGeometry(1.45, 22, 16), Materials.RadomeWhite, [SideSign * 3.4, 21.1, 12.2], [0, 0, 0], [1, 1, 1], 'SatcomRadome');
        // Swept exhaust funnel uptakes flanking aft superstructure
        const Uptake = ConstructSweptDeckhouse([
            { Y: 11.4, CenterZ: -3.2, HalfLength: 3.4, HalfWidth: 1.45, ForeRound: 0.6, AftRound: 0.5, Segments: 24 },
            { Y: 19.4, CenterZ: -4.8, HalfLength: 2.5, HalfWidth: 1.12, ForeRound: 0.6, AftRound: 0.5, Segments: 24 }
        ]);
        AddPart(Root, Uptake, Materials.PolarBlueHull, [SideSign * 4.2, 0, 0], [0, 0, 0], [1, 1, 1], 'ExhaustUptake');
        AddPart(Root, new THREE.CylinderGeometry(0.65, 0.72, 1.4, 14), Materials.FunnelBlackCrown, [SideSign * 4.2, 19.9, -4.8]);
    }

    // Elevated Cantilevered Circular Forward Helideck (authentic polar research vessel hallmark!)
    const HeliRadius = 7.4;
    const HeliY = 13.6;
    const HeliZ = 33.8;
    const HeliPad = new THREE.CylinderGeometry(HeliRadius, HeliRadius * 0.98, 0.42, 32);
    AddPart(Root, HeliPad, [Materials.SafetyOrange, Materials.PolarHelideck, Materials.NonSkidDeckGrey], [0, HeliY, HeliZ], [0, 0, 0], [1, 1, 1], 'PolarHelideck');
    // Perimeter aviation safety net ring
    const SafetyNet = new THREE.TorusGeometry(HeliRadius + 0.55, 0.08, 6, 36);
    AddPart(Root, SafetyNet, Materials.StainlessRail, [0, HeliY + 0.25, HeliZ], [Math.PI * 0.5, 0, 0]);
    // Angled tubular support struts connecting helideck down to swept forecastle
    for (let S = 0; S < 6; S++)
    {
        const Ang = (S / 6) * Math.PI * 2 + 0.4;
        const TopP = new THREE.Vector3(Math.cos(Ang) * (HeliRadius * 0.76), HeliY - 0.15, HeliZ + Math.sin(Ang) * (HeliRadius * 0.76));
        const BotP = new THREE.Vector3(Math.cos(Ang) * (HeliRadius * 0.38), 9.6, HeliZ - 1.5 + Math.sin(Ang) * (HeliRadius * 0.45));
        AddPart(Root, ConstructTaperedPathTube([BotP, TopP], 0.22, 8), Materials.WhiteSuperstructure);
    }

    // Articulated Safety-Orange Knuckle-Boom Hydraulic Deck Crane (aft port working deck)
    AddPart(Root, new THREE.CylinderGeometry(0.95, 1.25, 3.8, 16), Materials.SafetyOrange, [-5.4, 6.8, -19.5]);
    const CranePts = [
        new THREE.Vector3(-5.4, 8.6, -19.5),
        new THREE.Vector3(-3.8, 13.6, -24.0),
        new THREE.Vector3(-2.4, 14.5, -26.2),
        new THREE.Vector3(-0.6, 11.2, -32.4)
    ];
    AddPart(Root, ConstructTaperedPathTube(CranePts, [0.52, 0.44, 0.36, 0.22], 10), Materials.SafetyOrange, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'HydraulicDeckCrane');

    // Massive Stern Oceanographic A-Frame Gantry straddling aft working transom
    const AFramePts = [
        new THREE.Vector3(-6.4, 5.0, -43.5),
        new THREE.Vector3(-5.4, 14.2, -46.8),
        new THREE.Vector3(0.0, 15.2, -47.4),
        new THREE.Vector3(5.4, 14.2, -46.8),
        new THREE.Vector3(6.4, 5.0, -43.5)
    ];
    AddPart(Root, ConstructTaperedPathTube(AFramePts, [0.46, 0.42, 0.38, 0.42, 0.46], 10), Materials.WhiteSuperstructure, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'SternAFrameGantry');

    // Scientific container lab modules, cable winches, white life-raft canisters & Fast Rescue RIBs
    AddPart(Root, new THREE.BoxGeometry(2.55, 2.55, 6.1), Materials.LabContainerYellow, [4.6, 6.25, -21.0], [0, 0, 0], [1, 1, 1], 'ScienceLabContainer');
    AddPart(Root, new THREE.BoxGeometry(2.55, 2.55, 6.1), Materials.SafetyOrange, [4.6, 6.25, -28.0], [0, 0, 0], [1, 1, 1], 'DivingLabContainer');
    AddPart(Root, new THREE.CylinderGeometry(1.15, 1.15, 3.2, 18), Materials.PolarBlueHull, [0, 6.1, -24.5], [0, 0, Math.PI * 0.5]);
    const RibGeo = ConstructLifeboatHull(6.8, 2.3, 0.95);
    for (const SideSign of [-1, 1])
    {
        const Rib = new THREE.Mesh(RibGeo, [Materials.SafetyOrange, Materials.SafetyOrange, Materials.SafetyOrange, Materials.SafetyOrange]);
        Rib.position.set(SideSign * 7.8, 9.4, -7.2);
        Root.add(Rib);
        for (const RaftZ of [-1.0, -3.2, -5.4])
        {
            AddPart(Root, new THREE.CylinderGeometry(0.42, 0.42, 1.35, 12), Materials.RadomeWhite, [SideSign * 8.1, 11.9, RaftZ], [Math.PI * 0.5, 0, 0]);
        }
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
            BowLow: { Pos: [28, 9.5, 76], Target: [0, 11, 20] },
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

    // Crisp NATO Flight Deck Marking Plane on aft helicopter deck
    const FlightPad = new THREE.PlaneGeometry(11.4, 21.5);
    AddPart(Root, FlightPad, Materials.NavalHelideck, [0, 4.72, -45.5], [-Math.PI * 0.5, 0, 0], [1, 1, 1], 'NavalFlightDeckMarkings');

    // Continuous Sloped Stealth Superstructure flowing seamlessly from tumblehome sheer
    const ForwardCitadel = ConstructSweptDeckhouse([
        { Y: 6.2, CenterZ: 5.5, HalfLength: 31.5, HalfWidth: 6.75, ForeRound: 0.18, AftRound: 0.12, ForePinch: 0.56, AftPinch: 0.92, FacetExponent: 3.4, Segments: 36 },
        { Y: 10.6, CenterZ: 4.5, HalfLength: 29.8, HalfWidth: 5.95, ForeRound: 0.18, AftRound: 0.12, ForePinch: 0.54, AftPinch: 0.90, FacetExponent: 3.4, Segments: 36, RoofCamber: 0.08 }
    ]);
    AddPart(Root, ForwardCitadel, Materials.StealthSuperGrey, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'StealthCitadel');

    // Sloped Bridge Tier with recessed anti-glare bridge windows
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

    // Aft Helicopter Hangar Structure tapering cleanly onto flight deck
    const Hangar = ConstructSweptDeckhouse([
        { Y: 4.65, CenterZ: -26.5, HalfLength: 10.5, HalfWidth: 6.2, ForeRound: 0.10, AftRound: 0.10, ForePinch: 0.96, AftPinch: 0.90, FacetExponent: 3.8, Segments: 32 },
        { Y: 10.4, CenterZ: -26.0, HalfLength: 10.0, HalfWidth: 5.35, ForeRound: 0.10, AftRound: 0.10, ForePinch: 0.96, AftPinch: 0.88, FacetExponent: 3.8, Segments: 32, RoofCamber: 0.06 }
    ]);
    AddPart(Root, Hangar, Materials.StealthSuperGrey, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'HelicopterHangar');
    // Recessed open hangar bay door facing flight deck
    AddPart(Root, new THREE.BoxGeometry(5.6, 4.4, 0.35), Materials.BootTopDark, [0, 6.95, -36.5]);

    // Authentic Angular 4-Sided Stealth Integrated Mast Tower (FREMM / Type 26 geometry — zero round wizard cone!)
    const MastBaseTower = new THREE.CylinderGeometry(2.55, 4.35, 7.6, 4);
    AddPart(Root, MastBaseTower, Materials.StealthFacetedGrey, [0, 17.6, 10.2], [0, Math.PI * 0.25, 0], [0.92, 1.0, 1.24], 'StealthRadarMastLower');
    const MastUpperTower = new THREE.CylinderGeometry(1.15, 2.45, 5.2, 4);
    AddPart(Root, MastUpperTower, Materials.StealthFacetedGrey, [0, 23.8, 10.2], [0, Math.PI * 0.25, 0], [0.90, 1.0, 1.15], 'StealthRadarMastUpper');
    // Sleek angled radar yardarm + masthead ESM spire & nav beacon
    AddPart(Root, ConstructTaperedPathTube([new THREE.Vector3(-4.4, 21.8, 10.2), new THREE.Vector3(4.4, 21.8, 10.2)], [0.09, 0.09], 8), Materials.StealthSuperGrey);
    AddPart(Root, new THREE.CylinderGeometry(0.07, 0.24, 4.4, 8), Materials.StealthSuperGrey, [0, 28.4, 10.2]);
    AddPart(Root, new THREE.SphereGeometry(0.20, 8, 8), Materials.NavWhite, [0, 30.7, 10.2]);

    // 4 Flush-Seated Active Phased-Array Radar Panels embedded cleanly on the 4 flat stealth faces
    const ArrayPanelFwd = new THREE.BoxGeometry(2.35, 2.35, 0.22);
    AddPart(Root, ArrayPanelFwd, Materials.PhasedArrayPanel, [0, 17.8, 13.78], [-0.28, 0, 0], [1, 1, 1], 'PhasedArrayFwd');
    AddPart(Root, ArrayPanelFwd, Materials.PhasedArrayPanel, [0, 17.8, 6.62], [0.28, 0, 0], [1, 1, 1], 'PhasedArrayAft');
    AddPart(Root, ArrayPanelFwd, Materials.PhasedArrayPanel, [2.72, 17.8, 10.2], [0, Math.PI * 0.5, 0.21], [1, 1, 1], 'PhasedArrayStbd');
    AddPart(Root, ArrayPanelFwd, Materials.PhasedArrayPanel, [-2.72, 17.8, 10.2], [0, -Math.PI * 0.5, -0.21], [1, 1, 1], 'PhasedArrayPort');

    // Electro-Optical / Infrared (EO/IR) sensor ball on bridge roof
    AddPart(Root, new THREE.CylinderGeometry(0.45, 0.55, 0.9, 10), Materials.StealthSuperGrey, [0, 14.4, 22.8]);
    AddPart(Root, new THREE.SphereGeometry(0.55, 14, 12), Materials.RadomeWhite, [0, 15.1, 22.8]);

    // Secondary aft stealth radar/exhaust tower + rotating air-search radar bar
    const AftMast = new THREE.CylinderGeometry(2.15, 3.55, 7.6, 4);
    AddPart(Root, AftMast, Materials.StealthFacetedGrey, [0, 14.1, -16.8], [0, Math.PI * 0.25, 0], [0.88, 1.0, 1.25], 'AftSensorTower');
    const NavalRadar = new THREE.Group();
    NavalRadar.position.set(0, 18.6, -16.8);
    AddPart(NavalRadar, new THREE.BoxGeometry(4.4, 0.72, 0.34), Materials.PhasedArrayPanel);
    NavalRadar.userData.SpinSpeed = 1.15;
    Root.add(NavalRadar);

    // Midships inclined NSM / Harpoon anti-ship missile canisters
    for (const SideSign of [-1, 1])
    {
        for (let K = 0; K < 2; K++)
        {
            AddPart(Root, new THREE.BoxGeometry(0.62, 0.62, 4.4), Materials.StealthHullGrey, [SideSign * (1.2 + K * 0.78), 11.6, -10.2], [0.58, SideSign * 0.55, 0]);
        }
    }

    // Twin SATCOM radomes & CIWS dome atop hangar
    AddPart(Root, new THREE.SphereGeometry(1.12, 20, 14), Materials.RadomeWhite, [0, 15.1, 2.2], [0, 0, 0], [1, 1, 1], 'FwdSatcomDome');
    AddPart(Root, new THREE.SphereGeometry(1.02, 20, 14), Materials.RadomeWhite, [0, 11.7, -28.8], [0, 0, 0], [1, 1.25, 1], 'AftCiwsDome');

    // Parked Maritime Naval Helicopter (streamlined fuselage + tailboom + folded rotor blades) on aft flight deck
    const HeliGroup = new THREE.Group();
    HeliGroup.position.set(0, 5.75, -45.2);
    const Fuselage = new THREE.SphereGeometry(1.0, 16, 12);
    Fuselage.scale(1.15, 1.05, 3.6);
    AddPart(HeliGroup, Fuselage, Materials.StealthSuperGrey, [0, 0.45, 0.6], [0, 0, 0], [1, 1, 1], 'NavalHeliFuselage');
    const Cockpit = new THREE.SphereGeometry(0.92, 14, 10);
    Cockpit.scale(1.05, 0.85, 1.5);
    AddPart(HeliGroup, Cockpit, Materials.BridgeGlass, [0, 0.62, 2.4]);
    AddPart(HeliGroup, ConstructTaperedPathTube([new THREE.Vector3(0, 0.6, -2.0), new THREE.Vector3(0, 0.85, -7.8)], [0.42, 0.16], 8), Materials.StealthSuperGrey);
    AddPart(HeliGroup, new THREE.BoxGeometry(0.18, 1.65, 1.1), Materials.StealthSuperGrey, [0, 1.6, -7.6], [-0.35, 0, 0]);
    for (const SideSign of [-1, 1])
    {
        AddPart(HeliGroup, new THREE.BoxGeometry(0.24, 0.06, 6.8), Materials.BootTopDark, [SideSign * 0.48, 1.82, -2.4], [0, SideSign * 0.06, 0]);
    }
    Root.add(HeliGroup);

    // Twin angled low-RCS exhaust funnels with recessed dark louver grilles
    for (const SideSign of [-1, 1])
    {
        const Funnel = ConstructSweptDeckhouse([
            { Y: 10.5, CenterZ: -4.2, HalfLength: 3.6, HalfWidth: 1.15, ForeRound: 0.16, AftRound: 0.16, FacetExponent: 3.8, Segments: 20 },
            { Y: 15.2, CenterZ: -5.4, HalfLength: 2.7, HalfWidth: 0.85, ForeRound: 0.16, AftRound: 0.16, FacetExponent: 3.8, Segments: 20 }
        ]);
        AddPart(Root, Funnel, Materials.StealthHullGrey, [SideSign * 2.55, 0, 0]);
        AddPart(Root, new THREE.BoxGeometry(1.1, 0.45, 3.6), Materials.FunnelBlackCrown, [SideSign * 2.55, 15.35, -5.4]);
    }

    // Faceted 57mm Stealth Main Naval Deck Gun Cupola + Tapered Barrel
    const Turret = ConstructSweptDeckhouse([
        { Y: 6.95, CenterZ: 45.2, HalfLength: 2.55, HalfWidth: 1.95, ForeRound: 0.10, AftRound: 0.12, ForePinch: 0.65, FacetExponent: 4.0, Segments: 16 },
        { Y: 8.95, CenterZ: 44.8, HalfLength: 1.85, HalfWidth: 1.35, ForeRound: 0.10, AftRound: 0.12, ForePinch: 0.60, FacetExponent: 4.0, Segments: 16 }
    ]);
    AddPart(Root, Turret, Materials.StealthSuperGrey, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'StealthMainGun');
    const GunBarrelPts = [new THREE.Vector3(0, 8.15, 46.8), new THREE.Vector3(0, 9.25, 51.8)];
    AddPart(Root, ConstructTaperedPathTube(GunBarrelPts, [0.16, 0.09], 10), Materials.BlackenedIron, [0, 0, 0], [0, 0, 0], [1, 1, 1], 'MainGunBarrel');

    // Flush 32-Cell VLS Missile Deck between turret & bridge
    AddPart(Root, new THREE.BoxGeometry(4.8, 0.42, 6.2), Materials.StealthHullGrey, [0, 6.95, 36.2]);
    for (let R = 0; R < 4; R++)
    {
        for (let C = 0; C < 4; C++)
        {
            AddPart(Root, new THREE.BoxGeometry(0.95, 0.48, 1.25), Materials.NonSkidDeckGrey, [-1.72 + C * 1.15, 6.98, 33.9 + R * 1.52]);
        }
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
            Hero: { Pos: [74, 22, 72], Target: [0, 9.5, 4] },
            BowLow: { Pos: [28, 7.8, 92], Target: [0, 9, 24] },
            Broadside: { Pos: [118, 19, 0], Target: [0, 10, 0] },
            Stern: { Pos: [-58, 18, -82], Target: [0, 8.5, -16] },
            Detail: { Pos: [24, 18, 36], Target: [0, 14, 10] }
        }
    };
}
