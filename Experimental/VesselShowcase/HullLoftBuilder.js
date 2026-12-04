/*============================================================================================================================================
                                                            HULLLOFTBUILDER.JS
============================================================================================================================================*/
// 🧩 Naval-architecture smooth spline lofting, cambered decks, curved bulwarks, swept superstructures, sails, and OBJ export.
// Coordinate convention: Right-Handed Y-Up; +Z = Bow Forward, -Z = Stern Aft, +Y = Up, +X = Starboard, -X = Port.

import * as THREE from '../ParticleEditor/Vendor/three.esm.min.js';

//------------------------------------------------------------------------------------------------------------------------
//                                                    SPLINE INTERPOLATION
//------------------------------------------------------------------------------------------------------------------------

export function ClampScalar(X, Low, High)
{
    return X < Low ? Low : (X > High ? High : X);
}

export function SmoothStep(Edge0, Edge1, X)
{
    const T = ClampScalar((X - Edge0) / (Edge1 - Edge0), 0, 1);
    return T * T * (3 - 2 * T);
}

export function EvaluateSplineCurve(ControlPoints, U)
{
    const N = ControlPoints.length;
    if (N === 0) return 0;
    if (U <= ControlPoints[0][0]) return ControlPoints[0][1];
    if (U >= ControlPoints[N - 1][0]) return ControlPoints[N - 1][1];

    let Seg = 0;
    for (let Index = 0; Index < N - 1; Index++)
    {
        if (U >= ControlPoints[Index][0] && U <= ControlPoints[Index + 1][0])
        {
            Seg = Index;
            break;
        }
    }

    const P0 = ControlPoints[Math.max(0, Seg - 1)];
    const P1 = ControlPoints[Seg];
    const P2 = ControlPoints[Seg + 1];
    const P3 = ControlPoints[Math.min(N - 1, Seg + 2)];

    const Span = Math.max(1e-6, P2[0] - P1[0]);
    const T = (U - P1[0]) / Span;
    const T2 = T * T;
    const T3 = T2 * T;

    // Monotone-safe Catmull-Rom tangents scaled by interval width to prevent overshoot
    const M1 = (Seg === 0)
        ? (P2[1] - P1[1]) / Span
        : 0.5 * ((P2[1] - P1[1]) / Span + (P1[1] - P0[1]) / Math.max(1e-6, P1[0] - P0[0]));
    const M2 = (Seg === N - 2)
        ? (P2[1] - P1[1]) / Span
        : 0.5 * ((P3[1] - P2[1]) / Math.max(1e-6, P3[0] - P2[0]) + (P2[1] - P1[1]) / Span);

    const H00 = 2 * T3 - 3 * T2 + 1;
    const H10 = T3 - 2 * T2 + T;
    const H01 = -2 * T3 + 3 * T2;
    const H11 = T3 - T2;

    return H00 * P1[1] + H10 * Span * M1 + H01 * P2[1] + H11 * Span * M2;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                 STATION EVALUATION KERNEL
//------------------------------------------------------------------------------------------------------------------------

export function EvaluateHullPoint(Spec, U, V, SideSign)
{
    const HalfLength = Spec.Length * 0.5;
    const KeelY = EvaluateSplineCurve(Spec.KeelProfile, U);
    const SheerY = EvaluateSplineCurve(Spec.SheerProfile, U);
    const MaxHalfBeam = Math.max(0.0, EvaluateSplineCurve(Spec.BeamProfile, U));

    // Optional stem/stern longitudinal rake: shifts Z forward/aft as V rises from keel to sheer
    const StemRake = Spec.StemRake ? Spec.StemRake(U, V) : 0;
    const Z = -HalfLength + U * Spec.Length + StemRake;

    // Height progression with slight easing near bilge for natural fairing
    const HeightT = Spec.HeightLaw ? Spec.HeightLaw(U, V) : V;
    const Y = KeelY + (SheerY - KeelY) * HeightT;

    // Section fullness (bilge turn, flare, tumblehome, stealth chine)
    let SectionRatio;
    if (Spec.SectionLaw)
    {
        SectionRatio = Spec.SectionLaw(U, V, HeightT);
    }
    else
    {
        const Fullness = Spec.BilgeFullness ? EvaluateSplineCurve(Spec.BilgeFullness, U) : 0.42;
        const BaseCurve = Math.pow(ClampScalar(HeightT, 0, 1), Fullness);
        const Flare = Spec.BowFlare ? Spec.BowFlare(U, HeightT) : 0;
        const Tumblehome = Spec.Tumblehome ? Spec.Tumblehome(U, HeightT) : 0;
        SectionRatio = Math.max(0, BaseCurve + Flare - Tumblehome);
    }

    const X = SideSign * MaxHalfBeam * SectionRatio;
    return [X, Y, Z];
}

//------------------------------------------------------------------------------------------------------------------------
//                                               LOFTED NAVAL HULL GEOMETRY
//------------------------------------------------------------------------------------------------------------------------

export function ConstructLoftedHull(Spec)
{
    const StationsU = Spec.StationsU || 96;
    const StationsV = Spec.StationsV || 36;
    const WaterlineY = Spec.WaterlineY ?? 0.0;
    const BootTopHeight = Spec.BootTopHeight ?? 0.45;
    const StripeY = Spec.UpperStripeY ?? null;

    // Cosine-blended longitudinal clustering for ultra-smooth bow & stern curvature
    const UValues = new Float32Array(StationsU + 1);
    for (let I = 0; I <= StationsU; I++)
    {
        const Lin = I / StationsU;
        const Cos = 0.5 - 0.5 * Math.cos(Math.PI * Lin);
        UValues[I] = Lin * 0.45 + Cos * 0.55;
    }

    const VValues = new Float32Array(StationsV + 1);
    for (let J = 0; J <= StationsV; J++)
    {
        const Lin = J / StationsV;
        // Slight clustering near keel bilge and knuckle
        VValues[J] = Math.pow(Lin, 1.08);
    }

    // Build separate vertex/index arrays for Starboard (+1) and Port (-1) so normals remain crisp at the bow stem & keel
    const Positions = [];
    const UVs = [];
    const Colors = [];

    // Material groups: 0 = Underwater Anti-Fouling, 1 = Boot-Top Band, 2 = Topsides Hull, 3 = Transom/Accent
    const GroupIndices = [[], [], [], []];

    const LowerColor = new THREE.Color(Spec.LowerHullColor || '#6e231c');
    const BootColor = new THREE.Color(Spec.BootTopColor || '#1e242b');
    const UpperColor = new THREE.Color(Spec.UpperHullColor || '#26313c');
    const AccentColor = new THREE.Color(Spec.AccentStripeColor || '#e4e8ec');
    const TempColor = new THREE.Color();

    function AppendSide(SideSign)
    {
        const BaseVertex = Positions.length / 3;
        const Stride = StationsV + 1;

        for (let I = 0; I <= StationsU; I++)
        {
            const U = UValues[I];
            for (let J = 0; J <= StationsV; J++)
            {
                const V = VValues[J];
                const Pt = EvaluateHullPoint(Spec, U, V, SideSign);
                Positions.push(Pt[0], Pt[1], Pt[2]);
                UVs.push(U, V);

                // Vertex color tinting for subtle waterline weathering & boot-top sharpness
                if (Pt[1] < WaterlineY - 0.05)
                {
                    TempColor.copy(LowerColor);
                }
                else if (Pt[1] < WaterlineY + BootTopHeight)
                {
                    TempColor.copy(BootColor);
                }
                else if (StripeY !== null && Pt[1] > StripeY)
                {
                    TempColor.copy(AccentColor);
                }
                else
                {
                    TempColor.copy(UpperColor);
                }
                Colors.push(TempColor.r, TempColor.g, TempColor.b);
            }
        }

        for (let I = 0; I < StationsU; I++)
        {
            for (let J = 0; J < StationsV; J++)
            {
                const I00 = BaseVertex + I * Stride + J;
                const I01 = BaseVertex + I * Stride + (J + 1);
                const I10 = BaseVertex + (I + 1) * Stride + J;
                const I11 = BaseVertex + (I + 1) * Stride + (J + 1);

                const AvgY = 0.25 * (
                    Positions[I00 * 3 + 1] + Positions[I01 * 3 + 1] +
                    Positions[I10 * 3 + 1] + Positions[I11 * 3 + 1]
                );

                let Bucket = 2;
                if (AvgY < WaterlineY) Bucket = 0;
                else if (AvgY < WaterlineY + BootTopHeight) Bucket = 1;
                else if (StripeY !== null && AvgY > StripeY) Bucket = 3;

                const Target = GroupIndices[Bucket];
                if (SideSign > 0)
                {
                    Target.push(I00, I01, I10, I10, I01, I11);
                }
                else
                {
                    Target.push(I00, I10, I01, I10, I11, I01);
                }
            }
        }
    }

    AppendSide(1);
    AppendSide(-1);

    // Transom stern closure (at U = 0) if stern has non-zero beam
    const SternWidth = EvaluateSplineCurve(Spec.BeamProfile, 0);
    if (SternWidth > 0.05)
    {
        const TransomBase = Positions.length / 3;
        const TransomSub = StationsV;
        for (let J = 0; J <= TransomSub; J++)
        {
            const V = VValues[J];
            const PortPt = EvaluateHullPoint(Spec, 0, V, -1);
            const StbdPt = EvaluateHullPoint(Spec, 0, V, 1);

            // Slight outward stern curve for natural cruiser/transom appearance
            const CenterZ = PortPt[2] - (Spec.TransomCrown || 0.35) * Math.sin(Math.PI * 0.5);
            const MidPt = [0, 0.5 * (PortPt[1] + StbdPt[1]), CenterZ];

            Positions.push(PortPt[0], PortPt[1], PortPt[2]);
            UVs.push(0, V);
            Colors.push(UpperColor.r, UpperColor.g, UpperColor.b);

            Positions.push(MidPt[0], MidPt[1], MidPt[2]);
            UVs.push(0.5, V);
            Colors.push(UpperColor.r, UpperColor.g, UpperColor.b);

            Positions.push(StbdPt[0], StbdPt[1], StbdPt[2]);
            UVs.push(1, V);
            Colors.push(UpperColor.r, UpperColor.g, UpperColor.b);
        }

        for (let J = 0; J < TransomSub; J++)
        {
            const R0 = TransomBase + J * 3;
            const R1 = TransomBase + (J + 1) * 3;
            const AvgY = 0.5 * (Positions[(R0 + 1) * 3 + 1] + Positions[(R1 + 1) * 3 + 1]);
            const Bucket = AvgY < WaterlineY ? 0 : (AvgY < WaterlineY + BootTopHeight ? 1 : 2);
            const Target = GroupIndices[Bucket];
            // Facing -Z: (R1 - R0) x (Right - Left) = +Y x +X = -Z
            Target.push(R0, R1, R0 + 1, R0 + 1, R1, R1 + 1);
            Target.push(R0 + 1, R1 + 1, R0 + 2, R0 + 2, R1 + 1, R1 + 2);
        }
    }

    const Geometry = new THREE.BufferGeometry();
    Geometry.setAttribute('position', new THREE.Float32BufferAttribute(Positions, 3));
    Geometry.setAttribute('uv', new THREE.Float32BufferAttribute(UVs, 2));
    Geometry.setAttribute('color', new THREE.Float32BufferAttribute(Colors, 3));

    const MergedIndices = [];
    let Offset = 0;
    for (let G = 0; G < GroupIndices.length; G++)
    {
        const List = GroupIndices[G];
        for (let K = 0; K < List.length; K++) MergedIndices.push(List[K]);
        Geometry.addGroup(Offset, List.length, G);
        Offset += List.length;
    }

    Geometry.setIndex(MergedIndices);
    Geometry.computeVertexNormals();
    return Geometry;
}

//------------------------------------------------------------------------------------------------------------------------
//                                              CAMBERED DECK & BULWARK LOFT
//------------------------------------------------------------------------------------------------------------------------

export function ConstructCamberedDeck(Spec, Options = {})
{
    const StationsU = Spec.StationsU || 96;
    const AcrossSteps = Options.AcrossSteps || 12;
    const Camber = Options.Camber ?? 0.22;
    const UStart = Options.UStart ?? 0.0;
    const UEnd = Options.UEnd ?? 1.0;
    const YOffset = Options.YOffset ?? 0.0;
    const Inset = Options.Inset ?? 0.04;

    const Positions = [];
    const UVs = [];
    const Indices = [];

    for (let I = 0; I <= StationsU; I++)
    {
        const T = I / StationsU;
        const U = UStart + (UEnd - UStart) * T;
        const EdgeStbd = EvaluateHullPoint(Spec, U, 1.0, 1);
        const HalfB = Math.max(0.0, EdgeStbd[0] - Inset);
        const SheerY = EdgeStbd[1] + YOffset;
        const Z = EdgeStbd[2];

        for (let K = 0; K <= AcrossSteps; K++)
        {
            const S = -1 + 2 * (K / AcrossSteps);
            const X = S * HalfB;
            const Crown = Camber * (1 - S * S) * Math.min(1, HalfB / 3.0);
            Positions.push(X, SheerY + Crown, Z);
            UVs.push(X * (Options.UvScale || 0.22), Z * (Options.UvScale || 0.22));
        }
    }

    const Stride = AcrossSteps + 1;
    for (let I = 0; I < StationsU; I++)
    {
        for (let K = 0; K < AcrossSteps; K++)
        {
            const I00 = I * Stride + K;
            const I01 = I * Stride + (K + 1);
            const I10 = (I + 1) * Stride + K;
            const I11 = (I + 1) * Stride + (K + 1);
            // Facing +Y: (I10 - I00) x (I01 - I00) = +Z x +X = +Y
            Indices.push(I00, I10, I01, I10, I11, I01);
        }
    }

    const Geometry = new THREE.BufferGeometry();
    Geometry.setAttribute('position', new THREE.Float32BufferAttribute(Positions, 3));
    Geometry.setAttribute('uv', new THREE.Float32BufferAttribute(UVs, 2));
    Geometry.setIndex(Indices);
    Geometry.computeVertexNormals();
    return Geometry;
}

export function ConstructSheerBulwark(Spec, Options = {})
{
    const StationsU = Spec.StationsU || 96;
    const UStart = Options.UStart ?? 0.0;
    const UEnd = Options.UEnd ?? 1.0;
    const WallHeight = Options.Height ?? 1.15;
    const WallThickness = Options.Thickness ?? 0.22;
    const FlareAngle = Options.FlareAngle ?? 0.06;

    const Positions = [];
    const UVs = [];
    const Indices = [];

    function AppendBulwarkSide(SideSign)
    {
        const Base = Positions.length / 3;
        // 4 profile vertices per station: OuterBottom(0), OuterTop(1), InnerTop(2), InnerBottom(3)
        for (let I = 0; I <= StationsU; I++)
        {
            const T = I / StationsU;
            const U = UStart + (UEnd - UStart) * T;
            const Sheer = EvaluateHullPoint(Spec, U, 1.0, SideSign);
            const HeightScale = Options.HeightCurve ? Options.HeightCurve(U) : 1.0;
            const H = WallHeight * HeightScale;
            const FlareX = SideSign * H * FlareAngle;
            const InX = -SideSign * WallThickness;

            const OB = [Sheer[0], Sheer[1] - 0.08, Sheer[2]];
            const OT = [Sheer[0] + FlareX, Sheer[1] + H, Sheer[2]];
            const IT = [Sheer[0] + FlareX + InX, Sheer[1] + H, Sheer[2]];
            const IB = [Sheer[0] + InX, Sheer[1] - 0.05, Sheer[2]];

            const Ring = [OB, OT, IT, IB];
            for (let R = 0; R < 4; R++)
            {
                Positions.push(Ring[R][0], Ring[R][1], Ring[R][2]);
                UVs.push(U * 8, R / 3);
            }
        }

        for (let I = 0; I < StationsU; I++)
        {
            const A = Base + I * 4;
            const B = Base + (I + 1) * 4;
            for (let R = 0; R < 3; R++)
            {
                const A0 = A + R;
                const A1 = A + R + 1;
                const B0 = B + R;
                const B1 = B + R + 1;
                if (SideSign > 0)
                {
                    Indices.push(A0, A1, B0, B0, A1, B1);
                }
                else
                {
                    Indices.push(A0, B0, A1, B0, B1, A1);
                }
            }
        }
    }

    AppendBulwarkSide(1);
    AppendBulwarkSide(-1);

    const Geometry = new THREE.BufferGeometry();
    Geometry.setAttribute('position', new THREE.Float32BufferAttribute(Positions, 3));
    Geometry.setAttribute('uv', new THREE.Float32BufferAttribute(UVs, 2));
    Geometry.setIndex(Indices);
    Geometry.computeVertexNormals();
    return Geometry;
}

//------------------------------------------------------------------------------------------------------------------------
//                                           SWEPT CURVED SUPERSTRUCTURE LOFT
//------------------------------------------------------------------------------------------------------------------------

export function ConstructSweptDeckhouse(Layers)
{
    // Layers: array of { Y, CenterZ, HalfLength, HalfWidth, ForeCurve, AftCurve, CornerRadius, Segments }
    const Segments = Layers[0].Segments || 48;
    const Positions = [];
    const UVs = [];
    const Indices = [];

    function SampleClosedOutline(Layer)
    {
        const Points = [];
        const HL = Layer.HalfLength;
        const HW = Layer.HalfWidth;
        const ForeRound = Layer.ForeRound ?? 0.35;
        const AftRound = Layer.AftRound ?? 0.22;
        const ForePinch = Layer.ForePinch ?? 1.0;
        const AftPinch = Layer.AftPinch ?? 1.0;
        const FacetExp = Layer.FacetExponent ?? 2.0;

        for (let S = 0; S <= Segments; S++)
        {
            const Angle = (S / Segments) * Math.PI * 2;
            const C = Math.cos(Angle);
            const Sn = Math.sin(Angle);
            const SignC = C >= 0 ? 1 : -1;
            const SignS = Sn >= 0 ? 1 : -1;

            // Smooth superellipse planform with independent bow/stern taper & rounding
            const Roundness = Sn >= 0 ? ForeRound : AftRound;
            const Exp = FacetExp * (0.6 + 0.8 * (1 - Roundness));
            const LocalZ = SignS * Math.pow(Math.abs(Sn), 2 / Math.max(1.2, Exp)) * HL;
            const Taper = Sn >= 0
                ? (1 - (1 - ForePinch) * Math.pow(Math.max(0, Sn), 1.6))
                : (1 - (1 - AftPinch) * Math.pow(Math.max(0, -Sn), 1.6));
            const LocalX = SignC * Math.pow(Math.abs(C), 2 / Math.max(1.2, Exp)) * HW * Taper;

            Points.push([LocalX, Layer.Y, Layer.CenterZ + LocalZ]);
        }
        return Points;
    }

    const Rings = Layers.map(SampleClosedOutline);
    const Stride = Segments + 1;

    for (let L = 0; L < Rings.length; L++)
    {
        const Ring = Rings[L];
        for (let S = 0; S <= Segments; S++)
        {
            Positions.push(Ring[S][0], Ring[S][1], Ring[S][2]);
            UVs.push((S / Segments) * 4, L / Math.max(1, Rings.length - 1));
        }
    }

    for (let L = 0; L < Rings.length - 1; L++)
    {
        for (let S = 0; S < Segments; S++)
        {
            const I00 = L * Stride + S;
            const I01 = L * Stride + S + 1;
            const I10 = (L + 1) * Stride + S;
            const I11 = (L + 1) * Stride + S + 1;
            // Ring runs CCW in XZ (X=cos, Z=sin -> tangent at X=+1 is +Z, up is +Y, +Y x +Z = +X outward!)
            Indices.push(I00, I10, I01, I10, I11, I01);
        }
    }

    // Cap roof cleanly with separate flat-upward vertices so wall normals stay crisp
    const TopLayer = Layers[Layers.length - 1];
    const TopRing = Rings[Rings.length - 1];
    const RoofCenterIdx = Positions.length / 3;
    const RoofCamber = TopLayer.RoofCamber ?? 0.12;
    Positions.push(0, TopLayer.Y + RoofCamber, TopLayer.CenterZ);
    UVs.push(0.5, 0.5);
    const RoofRimBase = Positions.length / 3;
    for (let S = 0; S <= Segments; S++)
    {
        Positions.push(TopRing[S][0], TopRing[S][1], TopRing[S][2]);
        UVs.push(0.5 + TopRing[S][0] / Math.max(1, TopLayer.HalfWidth * 2), 0.5 + (TopRing[S][2] - TopLayer.CenterZ) / Math.max(1, TopLayer.HalfLength * 2));
    }
    for (let S = 0; S < Segments; S++)
    {
        // Facing +Y
        Indices.push(RoofCenterIdx, RoofRimBase + S + 1, RoofRimBase + S);
    }

    const Geometry = new THREE.BufferGeometry();
    Geometry.setAttribute('position', new THREE.Float32BufferAttribute(Positions, 3));
    Geometry.setAttribute('uv', new THREE.Float32BufferAttribute(UVs, 2));
    Geometry.setIndex(Indices);
    Geometry.computeVertexNormals();
    return Geometry;
}

//------------------------------------------------------------------------------------------------------------------------
//                                           TAPERED CURVED PIPE / SPAR SWEEP
//------------------------------------------------------------------------------------------------------------------------

export function ConstructTaperedPathTube(Points, Radii, RadialSegments = 14)
{
    const Count = Points.length;
    const Positions = [];
    const UVs = [];
    const Indices = [];

    const Tangents = [];
    for (let I = 0; I < Count; I++)
    {
        const Prev = Points[Math.max(0, I - 1)];
        const Next = Points[Math.min(Count - 1, I + 1)];
        const Tan = new THREE.Vector3().subVectors(Next, Prev).normalize();
        if (Tan.lengthSq() < 1e-6) Tan.set(0, 1, 0);
        Tangents.push(Tan);
    }

    // Parallel transport frame to prevent twisting along curved davits/cranes/bowsprits
    let RefUp = Math.abs(Tangents[0].y) > 0.92 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    let Normal = new THREE.Vector3().crossVectors(Tangents[0], RefUp).normalize();
    let Binormal = new THREE.Vector3().crossVectors(Tangents[0], Normal).normalize();

    const Stride = RadialSegments + 1;
    let ArcLen = 0;

    for (let I = 0; I < Count; I++)
    {
        if (I > 0)
        {
            ArcLen += Points[I].distanceTo(Points[I - 1]);
            const Axis = new THREE.Vector3().crossVectors(Tangents[I - 1], Tangents[I]);
            const AxisLen = Axis.length();
            if (AxisLen > 1e-5)
            {
                Axis.divideScalar(AxisLen);
                const Angle = Math.acos(ClampScalar(Tangents[I - 1].dot(Tangents[I]), -1, 1));
                Normal.applyAxisAngle(Axis, Angle).normalize();
            }
            Binormal.crossVectors(Tangents[I], Normal).normalize();
        }

        const R = Array.isArray(Radii) ? Radii[I] : Radii;
        for (let S = 0; S <= RadialSegments; S++)
        {
            const Theta = (S / RadialSegments) * Math.PI * 2;
            const C = Math.cos(Theta);
            const Sn = Math.sin(Theta);
            const X = Points[I].x + R * (C * Normal.x + Sn * Binormal.x);
            const Y = Points[I].y + R * (C * Normal.y + Sn * Binormal.y);
            const Z = Points[I].z + R * (C * Normal.z + Sn * Binormal.z);
            Positions.push(X, Y, Z);
            UVs.push(S / RadialSegments, ArcLen * 0.25);
        }
    }

    for (let I = 0; I < Count - 1; I++)
    {
        for (let S = 0; S < RadialSegments; S++)
        {
            const I00 = I * Stride + S;
            const I01 = I * Stride + S + 1;
            const I10 = (I + 1) * Stride + S;
            const I11 = (I + 1) * Stride + S + 1;
            Indices.push(I00, I01, I10, I10, I01, I11);
        }
    }

    const Geometry = new THREE.BufferGeometry();
    Geometry.setAttribute('position', new THREE.Float32BufferAttribute(Positions, 3));
    Geometry.setAttribute('uv', new THREE.Float32BufferAttribute(UVs, 2));
    Geometry.setIndex(Indices);
    Geometry.computeVertexNormals();
    return Geometry;
}

//------------------------------------------------------------------------------------------------------------------------
//                                           BILLOWING CURVED SAIL LOFT
//------------------------------------------------------------------------------------------------------------------------

export function ConstructBillowingSail(Options)
{
    const TopWidth = Options.TopWidth;
    const BottomWidth = Options.BottomWidth;
    const Height = Options.Height;
    const BellyDepth = Options.BellyDepth ?? Height * 0.22;
    const SegX = Options.SegX || 20;
    const SegY = Options.SegY || 16;
    const ArchCut = Options.ArchCut ?? Height * 0.08;

    const Positions = [];
    const UVs = [];
    const Indices = [];

    for (let J = 0; J <= SegY; J++)
    {
        const V = J / SegY; // 0 = foot (bottom), 1 = head (yard top)
        const Width = BottomWidth + (TopWidth - BottomWidth) * V;
        const VerticalBelly = Math.sin(Math.PI * Math.pow(V, 0.85));

        for (let I = 0; I <= SegX; I++)
        {
            const U = I / SegX;
            const S = -1 + 2 * U;
            const HorizBelly = Math.cos(S * Math.PI * 0.5);
            const ClothRipple = 0.03 * BellyDepth * Math.sin(U * Math.PI * 9) * VerticalBelly;
            const Z = BellyDepth * VerticalBelly * Math.pow(Math.max(0, HorizBelly), 0.72) + ClothRipple;
            const FootArch = (1 - V) * ArchCut * (1 - S * S);
            const X = S * Width * 0.5;
            const Y = V * Height + FootArch;

            Positions.push(X, Y, Z);
            UVs.push(U, V);
        }
    }

    const Stride = SegX + 1;
    for (let J = 0; J < SegY; J++)
    {
        for (let I = 0; I < SegX; I++)
        {
            const I00 = J * Stride + I;
            const I01 = J * Stride + I + 1;
            const I10 = (J + 1) * Stride + I;
            const I11 = (J + 1) * Stride + I + 1;
            Indices.push(I00, I01, I10, I10, I01, I11);
        }
    }

    const Geometry = new THREE.BufferGeometry();
    Geometry.setAttribute('position', new THREE.Float32BufferAttribute(Positions, 3));
    Geometry.setAttribute('uv', new THREE.Float32BufferAttribute(UVs, 2));
    Geometry.setIndex(Indices);
    Geometry.computeVertexNormals();
    return Geometry;
}

export function ConstructTriangularSail(A, B, C, BellyVector, Steps = 14)
{
    // A = tack (bottom forward), B = head (top), C = clew (bottom aft)
    const Positions = [];
    const UVs = [];
    const Indices = [];

    for (let J = 0; J <= Steps; J++)
    {
        const V = J / Steps;
        for (let I = 0; I <= Steps - J; I++)
        {
            const U = I / Steps;
            const W = Math.max(0, 1 - U - V);
            const Billow = 27 * U * V * W; // Peaks at 1.0 in triangle interior, zero along all three bolt-ropes
            const X = W * A.x + U * B.x + V * C.x + BellyVector.x * Billow;
            const Y = W * A.y + U * B.y + V * C.y + BellyVector.y * Billow;
            const Z = W * A.z + U * B.z + V * C.z + BellyVector.z * Billow;
            Positions.push(X, Y, Z);
            UVs.push(U + 0.5 * V, V);
        }
    }

    // Index triangular grid
    const RowOffsets = [];
    let Running = 0;
    for (let J = 0; J <= Steps; J++)
    {
        RowOffsets.push(Running);
        Running += (Steps - J + 1);
    }

    for (let J = 0; J < Steps; J++)
    {
        const RowLen = Steps - J;
        for (let I = 0; I < RowLen; I++)
        {
            const P0 = RowOffsets[J] + I;
            const P1 = RowOffsets[J] + I + 1;
            const P2 = RowOffsets[J + 1] + I;
            Indices.push(P0, P1, P2);
            if (I < RowLen - 1)
            {
                const P3 = RowOffsets[J + 1] + I + 1;
                Indices.push(P1, P3, P2);
            }
        }
    }

    const Geometry = new THREE.BufferGeometry();
    Geometry.setAttribute('position', new THREE.Float32BufferAttribute(Positions, 3));
    Geometry.setAttribute('uv', new THREE.Float32BufferAttribute(UVs, 2));
    Geometry.setIndex(Indices);
    Geometry.computeVertexNormals();
    return Geometry;
}

//------------------------------------------------------------------------------------------------------------------------
//                                           DOUBLE-ENDED LIFEBOAT & RAILING
//------------------------------------------------------------------------------------------------------------------------

export function ConstructLifeboatHull(Length = 8.4, Beam = 2.6, Depth = 1.15)
{
    const BoatSpec = {
        Length,
        StationsU: 24,
        StationsV: 12,
        WaterlineY: -Depth * 0.5,
        BootTopHeight: 0.12,
        KeelProfile: [[0, -Depth * 0.4], [0.15, -Depth], [0.5, -Depth], [0.85, -Depth], [1, -Depth * 0.4]],
        SheerProfile: [[0, 0.22], [0.2, 0.04], [0.5, 0.0], [0.8, 0.04], [1, 0.22]],
        BeamProfile: [[0, 0.0], [0.12, Beam * 0.34], [0.35, Beam * 0.49], [0.5, Beam * 0.5], [0.65, Beam * 0.49], [0.88, Beam * 0.34], [1, 0.0]],
        BilgeFullness: [[0, 0.65], [0.5, 0.42], [1, 0.65]],
        LowerHullColor: '#d95732',
        BootTopColor: '#d95732',
        UpperHullColor: '#eef2f5'
    };
    return ConstructLoftedHull(BoatSpec);
}

export function ConstructFineRailing(CurvePoints, Options = {})
{
    const Height = Options.Height ?? 1.05;
    const RailLevels = Options.RailLevels || [0.36, 0.70, 1.05];
    const StanchionSpacing = Options.StanchionSpacing ?? 1.9;
    const Radius = Options.Radius ?? 0.028;

    const Group = new THREE.Group();
    const RailMaterial = Options.Material;
    if (CurvePoints.length < 2) return Group;

    // Continuous horizontal rails swept along the deck boundary
    for (const Level of RailLevels)
    {
        const OffsetPts = CurvePoints.map(Pt => new THREE.Vector3(Pt.x, Pt.y + Level, Pt.z));
        const RailGeo = ConstructTaperedPathTube(OffsetPts, Radius, 6);
        const RailPart = new THREE.Mesh(RailGeo, RailMaterial);
        Group.add(RailPart);
    }

    // Stanchion posts distributed by arc length
    const PostGeo = new THREE.CylinderGeometry(Radius * 1.05, Radius * 1.15, Height, 6);
    const PostMatrices = [];
    let Accum = 0;
    const TempObj = new THREE.Object3D();

    for (let I = 0; I < CurvePoints.length; I++)
    {
        if (I > 0) Accum += CurvePoints[I].distanceTo(CurvePoints[I - 1]);
        if (I === 0 || I === CurvePoints.length - 1 || Accum >= StanchionSpacing)
        {
            Accum = 0;
            TempObj.position.set(CurvePoints[I].x, CurvePoints[I].y + Height * 0.5, CurvePoints[I].z);
            TempObj.rotation.set(0, 0, 0);
            TempObj.scale.set(1, 1, 1);
            TempObj.updateMatrix();
            PostMatrices.push(TempObj.matrix.clone());
        }
    }

    if (PostMatrices.length > 0)
    {
        const Instanced = new THREE.InstancedMesh(PostGeo, RailMaterial, PostMatrices.length);
        for (let I = 0; I < PostMatrices.length; I++) Instanced.setMatrixAt(I, PostMatrices[I]);
        Instanced.instanceMatrix.needsUpdate = true;
        Group.add(Instanced);
    }

    return Group;
}

//------------------------------------------------------------------------------------------------------------------------
//                                           FRONTIER WAVEFRONT .OBJ EXPORTER
//------------------------------------------------------------------------------------------------------------------------

export function SerializeVesselToObj(RootGroup, VesselTitle)
{
    RootGroup.updateMatrixWorld(true);
    const Lines = [
        `# Frontier Maritime Vessel Export: ${VesselTitle}`,
        '# Coordinate System: Right-Handed Y-Up (SI Meters) — Direct Frontier GeometryInterchange Import',
        `o ${VesselTitle.replace(/[^A-Za-z0-9_]/g, '_')}`
    ];

    let VertexOffset = 1;
    const WorldVertex = new THREE.Vector3();
    const InstanceMatrix = new THREE.Matrix4();
    const CombinedMatrix = new THREE.Matrix4();

    function AppendGeometry(Geo, Matrix, PartName)
    {
        const Pos = Geo.attributes.position;
        if (!Pos) return;
        Lines.push(`g ${PartName}`);

        const Count = Pos.count;
        for (let I = 0; I < Count; I++)
        {
            WorldVertex.fromBufferAttribute(Pos, I).applyMatrix4(Matrix);
            Lines.push(`v ${WorldVertex.x.toFixed(4)} ${WorldVertex.y.toFixed(4)} ${WorldVertex.z.toFixed(4)}`);
        }

        const Index = Geo.index;
        if (Index)
        {
            for (let I = 0; I < Index.count; I += 3)
            {
                const A = Index.getX(I) + VertexOffset;
                const B = Index.getX(I + 1) + VertexOffset;
                const C = Index.getX(I + 2) + VertexOffset;
                Lines.push(`f ${A} ${B} ${C}`);
            }
        }
        else
        {
            for (let I = 0; I < Count; I += 3)
            {
                const A = I + VertexOffset;
                Lines.push(`f ${A} ${A + 1} ${A + 2}`);
            }
        }
        VertexOffset += Count;
    }

    let PartIndex = 0;
    RootGroup.traverse(Item =>
    {
        if (!Item.isMesh || !Item.visible) return;
        const BaseName = (Item.name || `VesselPart_${PartIndex++}`).replace(/[^A-Za-z0-9_]/g, '_');
        if (Item.isInstancedMesh)
        {
            for (let M = 0; M < Item.count; M++)
            {
                Item.getMatrixAt(M, InstanceMatrix);
                CombinedMatrix.multiplyMatrices(Item.matrixWorld, InstanceMatrix);
                AppendGeometry(Item.geometry, CombinedMatrix, `${BaseName}_${M}`);
            }
        }
        else
        {
            AppendGeometry(Item.geometry, Item.matrixWorld, BaseName);
        }
    });

    return Lines.join('\n');
}
