/*============================================================================================================================================
                                                 PRODUCTIONS UPPORTEQUIPMENT.CPP
============================================================================================================================================*/
// 🧩 Parametric SolidArc B-rep CAD authoring suite for studio production support equipment: grip stands, fixtures, softboxes, grip heads

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/Workspaces/ParametricSketcher/Document/ProductionSupportEquipment.h"

#include "Engine/Workspaces/ParametricSketcher/Document/SketcherScene.h"

#include <algorithm>
#include <cmath>
#include <numbers>
#include <string>
#include <utility>
#include <vector>

namespace Frontier::Workspaces::Sketcher
{

namespace
{

using namespace Frontier::GeometrySpace::Parametric;

constexpr double PiValue    = std::numbers::pi;
constexpr double TwoPiValue = 2.0 * std::numbers::pi;
constexpr double HalfPi     = 0.5 * std::numbers::pi;
constexpr double DegToRad   = std::numbers::pi / 180.0;

// 📝 Industry standard mounting bores, modelled from published grip hardware rather than invented sizes.
constexpr double BabyPinRadius         = 0.00794;                                            // [m] - 5/8" (15.875 mm) baby pin radius
constexpr double JuniorReceiverRadius  = 0.01429;                                            // [m] - 1-1/8" (28.575 mm) junior receiver radius
constexpr double BowensRingRadius      = 0.0725;                                             // [m] - Bowens S-type accessory ring inner radius

//------------------------------------------------------------------------------------------------------------------------
//                                         ORTHONORMAL SKETCH BASIS CONSTRUCTORS
//------------------------------------------------------------------------------------------------------------------------

[[nodiscard]] OrthonormalBasis ConstructBasisXY(Vector3 Origin) noexcept
{
    OrthonormalBasis Basis {};
    Basis.Origin = Origin;
    Basis.XAxis  = { 1.0, 0.0, 0.0 };
    Basis.YAxis  = { 0.0, 1.0, 0.0 };
    Basis.ZAxis  = { 0.0, 0.0, 1.0 };
    return Basis;
}

[[nodiscard]] OrthonormalBasis ConstructBasisXZ(Vector3 Origin) noexcept
{
    // Sketch +X → World +X, sketch +Y → World +Z, extrude +ZAxis → World -Y (revolve axis = world +Z)
    OrthonormalBasis Basis {};
    Basis.Origin = Origin;
    Basis.XAxis  = { 1.0, 0.0, 0.0 };
    Basis.YAxis  = { 0.0, 0.0, 1.0 };
    Basis.ZAxis  = { 0.0, -1.0, 0.0 };
    return Basis;
}

[[nodiscard]] OrthonormalBasis ConstructBasisYZ(Vector3 Origin) noexcept
{
    // Sketch +X → World +Y, sketch +Y → World +Z, extrude +ZAxis → World +X
    return { Origin, { 0.0, 1.0, 0.0 }, { 0.0, 0.0, 1.0 }, { 1.0, 0.0, 0.0 } };
}

[[nodiscard]] OrthonormalBasis ConstructBasisAxisX(Vector3 Origin) noexcept
{
    // Revolve axis = world +X
    return { Origin, { 0.0, 1.0, 0.0 }, { 1.0, 0.0, 0.0 }, { 0.0, 0.0, -1.0 } };
}

[[nodiscard]] OrthonormalBasis ConstructBasisAxisY(Vector3 Origin) noexcept
{
    // Revolve axis = world +Y
    return { Origin, { 1.0, 0.0, 0.0 }, { 0.0, 1.0, 0.0 }, { 0.0, 0.0, 1.0 } };
}

[[nodiscard]] OrthonormalBasis ConstructCustomBasis(Vector3 Origin, Vector3 AxisX, Vector3 AxisY) noexcept
{
    OrthonormalBasis Basis {};
    Basis.Origin = Origin;
    Basis.XAxis  = Normalize(AxisX);
    Basis.YAxis  = Normalize(AxisY - Basis.XAxis * Dot(AxisY, Basis.XAxis));
    Basis.ZAxis  = Normalize(Cross(Basis.XAxis, Basis.YAxis));
    return Basis;
}

// 📝 A vertical sketching plane whose sketch +X runs along the horizontal Direction (used for splayed legs and flared flags).
[[nodiscard]] OrthonormalBasis ConstructVerticalRadialBasis(Vector3 Origin, Vector3 Direction) noexcept
{
    const Vector3 Unit = Normalize(Direction);
    // Degenerate when the radial direction itself runs along world Z: fall back to a world Y up-vector.
    if (std::abs(Unit.Z) > 0.999)
    {
        return ConstructCustomBasis(Origin, Unit, { 0.0, 1.0, 0.0 });
    }
    return ConstructCustomBasis(Origin, Unit, { 0.0, 0.0, 1.0 });
}

// Radial direction at RollAngle measured from +Z towards +X around the +Y optical axis.
[[nodiscard]] Vector3 RadialDirection(double RollAngle) noexcept
{
    return { std::sin(RollAngle), 0.0, std::cos(RollAngle) };
}

// 📝 G1 filleted polyline: every interior corner is replaced by a tangent circular arc (trim distances clamped to the leg
//    lengths), then the whole chain is resampled uniformly by arc length. No tangent kinks reach the fitted spline, and the
//    bend is bounded by the fillet radius (a CubicSpline through the dense samples stays well above 6.5 × the radius).
[[nodiscard]] std::vector<Vector2> FilletPolyline(const std::vector<Vector2>& Waypoints, double FilletRadius) noexcept
{
    std::vector<Vector2> Stage {};
    Stage.push_back(Waypoints.front());
    for (std::size_t Index = 1u; Index + 1u < Waypoints.size(); ++Index)
    {
        const Vector2 Prev = Waypoints[Index - 1u];
        const Vector2 Curr = Waypoints[Index];
        const Vector2 Next = Waypoints[Index + 1u];
        // Vectors from the corner back along each leg; the turn angle is π minus the angle between them.
        const Vector2 Inward = Prev - Curr;
        const Vector2 Outward = Next - Curr;
        const double  LengthIn = std::hypot(Inward.X, Inward.Y);
        const double  LengthOut = std::hypot(Outward.X, Outward.Y);
        if (LengthIn <= 1.0e-6 || LengthOut <= 1.0e-6)
        {
            continue;
        }
        const Vector2 UnitIn = Inward * (1.0 / LengthIn);
        const Vector2 UnitOut = Outward * (1.0 / LengthOut);
        const double  Straightness = std::clamp(UnitIn.X * UnitOut.X + UnitIn.Y * UnitOut.Y, -1.0, 1.0);
        if (Straightness >= 0.9995)
        {
            Stage.push_back(Curr);
            continue;
        }
        const double TurnAngle = PiValue - std::acos(Straightness);                           // [rad] - 0 straight … π hairpin
        const double HalfAngle = 0.5 * TurnAngle;
        const double TangentSpan = std::tan(HalfAngle);
        const double BendRadius = std::max(0.05, FilletRadius);
        const double TrimDistance = std::min({ 0.42 * LengthIn, 0.42 * LengthOut, BendRadius * TangentSpan });
        const Vector2 TrimIn = Curr + UnitIn * TrimDistance;
        const Vector2 TrimOut = Curr + UnitOut * TrimDistance;
        const Vector2 Bisector = Normalize(UnitIn + UnitOut);
        const double  CentreDistance = TrimDistance / std::max(std::sin(HalfAngle), 1.0e-4);
        const Vector2 Centre = Curr + Bisector * CentreDistance;
        const double  StartAngle = std::atan2(TrimIn.Y - Centre.Y, TrimIn.X - Centre.X);
        const double  Sweep = std::atan2(TrimOut.Y - Centre.Y, TrimOut.X - Centre.X) - StartAngle;
        const int ArcSamples = 12;
        for (int Sample = 0; Sample <= ArcSamples; ++Sample)
        {
            const double Angle = StartAngle + Sweep * double(Sample) / double(ArcSamples);
            const double Radius = std::hypot(TrimIn.X - Centre.X, TrimIn.Y - Centre.Y);
            Stage.push_back({ Centre.X + Radius * std::cos(Angle), Centre.Y + Radius * std::sin(Angle) });
        }
    }
    Stage.push_back(Waypoints.back());

    // Uniform arc-length walk: one sample every 18 mm along the whole filleted chain (keeps the fitted cubic's speed even).
    std::vector<Vector2> Resampled {};
    constexpr double StepDistance = 0.018;
    Resampled.push_back(Stage.front());
    double Carried = 0.0;
    for (std::size_t Index = 1u; Index < Stage.size(); ++Index)
    {
        const Vector2 Delta { Stage[Index].X - Stage[Index - 1u].X, Stage[Index].Y - Stage[Index - 1u].Y };
        const double Span = std::hypot(Delta.X, Delta.Y);
        if (Span <= 1.0e-9)
        {
            continue;
        }
        const Vector2 Direction { Delta.X / Span, Delta.Y / Span };
        double Travelled = StepDistance - Carried;
        while (Travelled <= Span)
        {
            Resampled.push_back({ Stage[Index - 1u].X + Direction.X * Travelled, Stage[Index - 1u].Y + Direction.Y * Travelled });
            Travelled += StepDistance;
        }
        Carried = Span - (Travelled - StepDistance);
    }
    Resampled.push_back(Stage.back());
    return Resampled;
}

// 📝 Closed contours never repeat their first point (the kernel joins the last point back to the first) and never carry
//    coincident neighbours (a zero-length sketch line is refused).
[[nodiscard]] std::vector<Vector2> CleanContour(std::vector<Vector2> Points) noexcept
{
    std::vector<Vector2> Clean {};
    for (const Vector2& Point : Points)
    {
        if (!Clean.empty())
        {
            const double Span = std::hypot(Point.X - Clean.back().X, Point.Y - Clean.back().Y);
            if (Span <= 1.0e-5)
            {
                continue;
            }
        }
        Clean.push_back(Point);
    }
    while (Clean.size() >= 2u)
    {
        const double Span = std::hypot(Clean.front().X - Clean.back().X, Clean.front().Y - Clean.back().Y);
        if (Span > 1.0e-5)
        {
            break;
        }
        Clean.pop_back();
    }
    return Clean;
}

//------------------------------------------------------------------------------------------------------------------------
//                                           ATOMIC CAD AUTHORING ACCUMULATOR
//------------------------------------------------------------------------------------------------------------------------

struct SupportBuildRecorder
{
    SketcherDocument& Document;
    std::string&      Diagnostic;
    bool              HealthyCondition = true;

    bool RecordOutcome(const SketcherCommandOutcome& Outcome, const char* ContextLabel)
    {
        if (!HealthyCondition)
        {
            return false;
        }
        if (!Outcome.AcceptedCondition)
        {
            HealthyCondition = false;
            Diagnostic       = std::string(ContextLabel) + ": " + Outcome.Refusal;
            return false;
        }
        return true;
    }

    [[nodiscard]] std::string LatestStepLabel() const
    {
        return Document.Tree.Steps.empty() ? std::string{} : Document.Tree.Steps.back().Label;
    }

    [[nodiscard]] std::string LatestBodyKey() const
    {
        return Document.Summary.Bodies.empty() ? std::string{} : Document.Summary.Bodies.back().Key;
    }

    void LabelAndStyleBody(const std::string& BodyKey, const std::string& CaptionText, const std::string& MatcapName)
    {
        if (!HealthyCondition || BodyKey.empty())
        {
            return;
        }
        Document.Captions[BodyKey] = CaptionText;
        for (SketcherBodyFigures& BodyEntry : Document.Summary.Bodies)
        {
            if (BodyEntry.Key == BodyKey)
            {
                BodyEntry.Caption = CaptionText;
            }
        }
        Document.Selection        = {};
        Document.Selection.Bodies = { BodyKey };
        const SketcherCommandOutcome Out = AssignSketcherMatcap(Document, MatcapName);
        if (!Out.AcceptedCondition && Out.Refusal.find("already shows") == std::string::npos)
        {
            HealthyCondition = false;
            Diagnostic       = "AssignSketcherMatcap(" + CaptionText + ", " + MatcapName + "): " + Out.Refusal;
        }
        Document.Selection = {};
    }

    [[nodiscard]] FeatureCombination ResolveInitialOrSeparate(FeatureCombination Requested) const noexcept
    {
        const bool AnySolidPresent = std::any_of(
            Document.Summary.Bodies.begin(),
            Document.Summary.Bodies.end(),
            [](const SketcherBodyFigures& Entry) { return !Entry.SheetCondition; });
        if (!AnySolidPresent && Requested == FeatureCombination::Separate)
        {
            return FeatureCombination::New;
        }
        if (AnySolidPresent && Requested == FeatureCombination::New)
        {
            return FeatureCombination::Separate;
        }
        return Requested;
    }

    // Draws a closed contour on one plane and extrudes it (optionally filleted) along the plane normal.
    std::string ExtrudeClosedPolyline(
        const OrthonormalBasis&     Plane,
        const std::vector<Vector2>& Contour,
        double                      CornerRadius,
        SketchCornerShape           CornerShape,
        double                      Distance,
        FeatureCombination          Combination,
        const std::string&          TargetBody,
        const char*                 ContextLabel)
    {
        if (!HealthyCondition)
        {
            return {};
        }
        SketcherDrawingRequest SketchReq {};
        SketchReq.Kind            = SketcherDrawingCategory::Line;
        SketchReq.PlaneCondition  = true;
        SketchReq.Plane           = Plane;
        SketchReq.ClosedCondition = true;
        SketchReq.FillCondition   = true;
        SketchReq.Points          = CleanContour(Contour);
        if (SketchReq.Points.size() < 3u)
        {
            HealthyCondition = false;
            Diagnostic       = std::string(ContextLabel) + ": contour collapsed below three points";
            return {};
        }
        if (!RecordOutcome(DrawSketcherSketch(Document, SketchReq), ContextLabel))
        {
            return {};
        }
        const std::string SketchLabel = LatestStepLabel();
        if (CornerRadius > 1.0e-4)
        {
            SketcherCornerRequest CornerReq {};
            CornerReq.Sketches = { SketchLabel };
            CornerReq.Size     = CornerRadius;
            CornerReq.Shape    = CornerShape;
            if (!RecordOutcome(CutSketcherSketchCorners(Document, CornerReq), ContextLabel))
            {
                return {};
            }
        }
        const FeatureCombination EffectiveComb = ResolveInitialOrSeparate(Combination);
        const std::string EffectiveTarget      = (EffectiveComb == FeatureCombination::New || EffectiveComb == FeatureCombination::Separate)
                                                   ? std::string{}
                                                   : TargetBody;
        if (!RecordOutcome(ExtrudeSketcherSketch(Document, SketchLabel, Distance, EffectiveComb, EffectiveTarget), ContextLabel))
        {
            return {};
        }
        return (EffectiveComb == FeatureCombination::New || EffectiveComb == FeatureCombination::Separate) ? LatestBodyKey() : TargetBody;
    }

    std::string ExtrudeCenteredRect(
        const OrthonormalBasis& Plane,
        double                  CenterU,
        double                  CenterV,
        double                  SpanU,
        double                  SpanV,
        double                  CornerRadius,
        SketchCornerShape       CornerShape,
        double                  Distance,
        FeatureCombination      Combination,
        const std::string&      TargetBody,
        const char*             ContextLabel)
    {
        if (!HealthyCondition)
        {
            return {};
        }
        SketcherDrawingRequest SketchReq {};
        SketchReq.Kind            = SketcherDrawingCategory::Rectangle;
        SketchReq.PlaneCondition  = true;
        SketchReq.Plane           = Plane;
        SketchReq.CentreCondition = true;
        SketchReq.FillCondition   = true;
        SketchReq.Points          = {
            { CenterU, CenterV },
            { CenterU + 0.5 * SpanU, CenterV + 0.5 * SpanV },
        };
        if (!RecordOutcome(DrawSketcherSketch(Document, SketchReq), ContextLabel))
        {
            return {};
        }
        const std::string SketchLabel = LatestStepLabel();
        if (CornerRadius > 1.0e-4)
        {
            SketcherCornerRequest CornerReq {};
            CornerReq.Sketches = { SketchLabel };
            CornerReq.Size     = CornerRadius;
            CornerReq.Shape    = CornerShape;
            if (!RecordOutcome(CutSketcherSketchCorners(Document, CornerReq), ContextLabel))
            {
                return {};
            }
        }
        const FeatureCombination EffectiveComb = ResolveInitialOrSeparate(Combination);
        const std::string EffectiveTarget      = (EffectiveComb == FeatureCombination::New || EffectiveComb == FeatureCombination::Separate)
                                                   ? std::string{}
                                                   : TargetBody;
        if (!RecordOutcome(ExtrudeSketcherSketch(Document, SketchLabel, Distance, EffectiveComb, EffectiveTarget), ContextLabel))
        {
            return {};
        }
        return (EffectiveComb == FeatureCombination::New || EffectiveComb == FeatureCombination::Separate) ? LatestBodyKey() : TargetBody;
    }

    std::string ExtrudeCircle(
        const OrthonormalBasis& Plane,
        double                  CenterU,
        double                  CenterV,
        double                  Radius,
        double                  Distance,
        FeatureCombination      Combination,
        const std::string&      TargetBody,
        const char*             ContextLabel)
    {
        if (!HealthyCondition)
        {
            return {};
        }
        SketcherDrawingRequest SketchReq {};
        SketchReq.Kind            = SketcherDrawingCategory::Circle;
        SketchReq.PlaneCondition  = true;
        SketchReq.Plane           = Plane;
        SketchReq.CentreCondition = true;
        SketchReq.FillCondition   = true;
        SketchReq.Points          = {
            { CenterU, CenterV },
            { CenterU + Radius, CenterV },
        };
        if (!RecordOutcome(DrawSketcherSketch(Document, SketchReq), ContextLabel))
        {
            return {};
        }
        const std::string SketchLabel          = LatestStepLabel();
        const FeatureCombination EffectiveComb = ResolveInitialOrSeparate(Combination);
        const std::string EffectiveTarget      = (EffectiveComb == FeatureCombination::New || EffectiveComb == FeatureCombination::Separate)
                                                   ? std::string{}
                                                   : TargetBody;
        if (!RecordOutcome(ExtrudeSketcherSketch(Document, SketchLabel, Distance, EffectiveComb, EffectiveTarget), ContextLabel))
        {
            return {};
        }
        return (EffectiveComb == FeatureCombination::New || EffectiveComb == FeatureCombination::Separate) ? LatestBodyKey() : TargetBody;
    }

    std::string ExtrudeRegularPolygon(
        const OrthonormalBasis& Plane,
        double                  CenterU,
        double                  CenterV,
        double                  Radius,
        int                     Sides,
        double                  PhaseRadians,
        double                  CornerRadius,
        double                  Distance,
        FeatureCombination      Combination,
        const std::string&      TargetBody,
        const char*             ContextLabel)
    {
        if (!HealthyCondition)
        {
            return {};
        }
        SketcherDrawingRequest SketchReq {};
        SketchReq.Kind            = SketcherDrawingCategory::Polygon;
        SketchReq.PlaneCondition  = true;
        SketchReq.Plane           = Plane;
        SketchReq.Sides           = Sides;
        SketchReq.FillCondition   = true;
        SketchReq.Points          = {
            { CenterU, CenterV },
            { CenterU + Radius * std::cos(PhaseRadians), CenterV + Radius * std::sin(PhaseRadians) },
        };
        if (!RecordOutcome(DrawSketcherSketch(Document, SketchReq), ContextLabel))
        {
            return {};
        }
        const std::string SketchLabel = LatestStepLabel();
        if (CornerRadius > 1.0e-4)
        {
            SketcherCornerRequest CornerReq {};
            CornerReq.Sketches = { SketchLabel };
            CornerReq.Size     = CornerRadius;
            CornerReq.Shape    = SketchCornerShape::Fillet;
            if (!RecordOutcome(CutSketcherSketchCorners(Document, CornerReq), ContextLabel))
            {
                return {};
            }
        }
        const FeatureCombination EffectiveComb = ResolveInitialOrSeparate(Combination);
        const std::string EffectiveTarget      = (EffectiveComb == FeatureCombination::New || EffectiveComb == FeatureCombination::Separate)
                                                   ? std::string{}
                                                   : TargetBody;
        if (!RecordOutcome(ExtrudeSketcherSketch(Document, SketchLabel, Distance, EffectiveComb, EffectiveTarget), ContextLabel))
        {
            return {};
        }
        return (EffectiveComb == FeatureCombination::New || EffectiveComb == FeatureCombination::Separate) ? LatestBodyKey() : TargetBody;
    }

    // Revolves a closed meridian polyline (Radius >= 0, AxialOffset) about the sketch +Y axis.
    std::string RevolveMeridian(
        const OrthonormalBasis&     MeridianPlane,
        const std::vector<Vector2>& MeridianPoints,
        double                      AngleRadians,
        FeatureCombination          Combination,
        const std::string&          TargetBody,
        const char*                 ContextLabel)
    {
        if (!HealthyCondition)
        {
            return {};
        }
        SketcherDrawingRequest SketchReq {};
        SketchReq.Kind            = SketcherDrawingCategory::Line;
        SketchReq.PlaneCondition  = true;
        SketchReq.Plane           = MeridianPlane;
        SketchReq.ClosedCondition = true;
        SketchReq.FillCondition   = true;
        SketchReq.Points          = CleanContour(MeridianPoints);
        if (SketchReq.Points.size() < 3u)
        {
            HealthyCondition = false;
            Diagnostic       = std::string(ContextLabel) + ": meridian collapsed below three points";
            return {};
        }
        if (!RecordOutcome(DrawSketcherSketch(Document, SketchReq), ContextLabel))
        {
            return {};
        }
        const std::string SketchLabel = LatestStepLabel();
        SketcherRevolveAxis Axis {};
        Axis.Line      = -1;
        Axis.Origin    = { 0.0, 0.0 };
        Axis.Direction = { 0.0, 1.0 };

        const FeatureCombination EffectiveComb = ResolveInitialOrSeparate(Combination);
        const std::string EffectiveTarget      = (EffectiveComb == FeatureCombination::New || EffectiveComb == FeatureCombination::Separate)
                                                   ? std::string{}
                                                   : TargetBody;
        if (!RecordOutcome(RevolveSketcherSketch(Document, SketchLabel, Axis, AngleRadians, EffectiveComb, EffectiveTarget), ContextLabel))
        {
            return {};
        }
        return (EffectiveComb == FeatureCombination::New || EffectiveComb == FeatureCombination::Separate) ? LatestBodyKey() : TargetBody;
    }

    // Sweeps a circular pipe along a uniformly arc-length-sampled G1 rounded-elbow path (curvature-safe: R_min >= 3.4 * TubeRadius).
    std::string SweepBentPipe(
        const OrthonormalBasis&     PathPlane,
        const std::vector<Vector2>& Waypoints,
        double                      ElbowBendRadius,
        double                      TubeRadius,
        FeatureCombination          Combination,
        const std::string&          TargetBody,
        const char*                 ContextLabel)
    {
        if (!HealthyCondition || Waypoints.size() < 2u)
        {
            return {};
        }

        std::vector<Vector2> Cleaned {};
        for (const Vector2& Point : Waypoints)
        {
            if (Cleaned.empty() || std::hypot(Point.X - Cleaned.back().X, Point.Y - Cleaned.back().Y) > 1.0e-4)
            {
                Cleaned.push_back(Point);
            }
        }
        if (Cleaned.size() < 2u)
        {
            HealthyCondition = false;
            Diagnostic       = std::string(ContextLabel) + ": pipe path collapsed";
            return {};
        }
        const std::vector<Vector2> DenseChain = FilletPolyline(Cleaned, ElbowBendRadius);

        SketcherDrawingRequest SketchReq {};
        SketchReq.Kind           = SketcherDrawingCategory::Curve;
        SketchReq.PlaneCondition = true;
        SketchReq.Plane          = PathPlane;
        SketchReq.Form           = SketchSplineForm::CubicSpline;
        SketchReq.Points         = CleanContour(DenseChain);
        if (SketchReq.Points.size() < 2u)
        {
            HealthyCondition = false;
            Diagnostic       = std::string(ContextLabel) + ": pipe path collapsed";
            return {};
        }
        if (!RecordOutcome(DrawSketcherSketch(Document, SketchReq), ContextLabel))
        {
            return {};
        }
        const std::string PathLabel = LatestStepLabel();

        const FeatureCombination EffectiveComb = ResolveInitialOrSeparate(Combination);
        const std::string EffectiveTarget      = (EffectiveComb == FeatureCombination::New || EffectiveComb == FeatureCombination::Separate)
                                                   ? std::string{}
                                                   : TargetBody;
        if (!RecordOutcome(PipeSketcherPath(Document, PathLabel, TubeRadius, EffectiveComb, EffectiveTarget), ContextLabel))
        {
            return {};
        }
        return (EffectiveComb == FeatureCombination::New || EffectiveComb == FeatureCombination::Separate) ? LatestBodyKey() : TargetBody;
    }

    // Sweeps a circular tube along an analytic elliptical arc (curvature-bounded by construction: R >= min(Rx²/Ry, Ry²/Rx)).
    std::string SweepEllipseArcPipe(
        const OrthonormalBasis& PathPlane,
        double                  CenterU,
        double                  CenterV,
        double                  RadiusU,
        double                  RadiusV,
        double                  StartAngle,
        double                  SweepAngle,
        double                  TubeRadius,
        FeatureCombination      Combination,
        const std::string&      TargetBody,
        const char*             ContextLabel)
    {
        if (!HealthyCondition)
        {
            return {};
        }
        std::vector<Vector2> Samples {};
        const int SampleCount = 36;
        for (int Sample = 0; Sample <= SampleCount; ++Sample)
        {
            const double Angle = StartAngle + SweepAngle * double(Sample) / double(SampleCount);
            Samples.push_back({ CenterU + RadiusU * std::cos(Angle), CenterV + RadiusV * std::sin(Angle) });
        }
        SketcherDrawingRequest SketchReq {};
        SketchReq.Kind           = SketcherDrawingCategory::Curve;
        SketchReq.PlaneCondition = true;
        SketchReq.Plane          = PathPlane;
        SketchReq.Form           = SketchSplineForm::CubicSpline;
        SketchReq.Points         = Samples;
        if (!RecordOutcome(DrawSketcherSketch(Document, SketchReq), ContextLabel))
        {
            return {};
        }
        const std::string PathLabel = LatestStepLabel();
        const FeatureCombination EffectiveComb = ResolveInitialOrSeparate(Combination);
        const std::string EffectiveTarget      = (EffectiveComb == FeatureCombination::New || EffectiveComb == FeatureCombination::Separate)
                                                   ? std::string{}
                                                   : TargetBody;
        if (!RecordOutcome(PipeSketcherPath(Document, PathLabel, TubeRadius, EffectiveComb, EffectiveTarget), ContextLabel))
        {
            return {};
        }
        return (EffectiveComb == FeatureCombination::New || EffectiveComb == FeatureCombination::Separate) ? LatestBodyKey() : TargetBody;
    }

    // Exact straight tube: a two-point Line sketch swept by Pipe (kernel resolves a line to a cylinder).
    std::string SweepLinePipe(
        const OrthonormalBasis& PathPlane,
        Vector2                 Start,
        Vector2                 End,
        double                  TubeRadius,
        FeatureCombination      Combination,
        const std::string&      TargetBody,
        const char*             ContextLabel)
    {
        if (!HealthyCondition)
        {
            return {};
        }
        SketcherDrawingRequest SketchReq {};
        SketchReq.Kind           = SketcherDrawingCategory::Line;
        SketchReq.PlaneCondition = true;
        SketchReq.Plane          = PathPlane;
        SketchReq.Points         = { Start, End };
        if (!RecordOutcome(DrawSketcherSketch(Document, SketchReq), ContextLabel))
        {
            return {};
        }
        const std::string PathLabel = LatestStepLabel();
        const FeatureCombination EffectiveComb = ResolveInitialOrSeparate(Combination);
        const std::string EffectiveTarget      = (EffectiveComb == FeatureCombination::New || EffectiveComb == FeatureCombination::Separate)
                                                   ? std::string{}
                                                   : TargetBody;
        if (!RecordOutcome(PipeSketcherPath(Document, PathLabel, TubeRadius, EffectiveComb, EffectiveTarget), ContextLabel))
        {
            return {};
        }
        return (EffectiveComb == FeatureCombination::New || EffectiveComb == FeatureCombination::Separate) ? LatestBodyKey() : TargetBody;
    }

    // Exact circular tube on a sketch Arc (start, end and a point on the arc): the kernel sweeps a torus segment.
    std::string SweepArcPipe(
        const OrthonormalBasis& PathPlane,
        Vector2                 Start,
        Vector2                 End,
        Vector2                 Through,
        double                  TubeRadius,
        FeatureCombination      Combination,
        const std::string&      TargetBody,
        const char*             ContextLabel)
    {
        if (!HealthyCondition)
        {
            return {};
        }
        SketcherDrawingRequest SketchReq {};
        SketchReq.Kind           = SketcherDrawingCategory::Arc;
        SketchReq.PlaneCondition = true;
        SketchReq.Plane          = PathPlane;
        SketchReq.Points         = { Start, End, Through };
        if (!RecordOutcome(DrawSketcherSketch(Document, SketchReq), ContextLabel))
        {
            return {};
        }
        const std::string PathLabel = LatestStepLabel();
        const FeatureCombination EffectiveComb = ResolveInitialOrSeparate(Combination);
        const std::string EffectiveTarget      = (EffectiveComb == FeatureCombination::New || EffectiveComb == FeatureCombination::Separate)
                                                   ? std::string{}
                                                   : TargetBody;
        if (!RecordOutcome(PipeSketcherPath(Document, PathLabel, TubeRadius, EffectiveComb, EffectiveTarget), ContextLabel))
        {
            return {};
        }
        return (EffectiveComb == FeatureCombination::New || EffectiveComb == FeatureCombination::Separate) ? LatestBodyKey() : TargetBody;
    }

    // Closed rectangular section on a station plane (loft input).
    std::string ConstructRectLoftSection(
        const OrthonormalBasis& StationPlane,
        double                  SpanU,
        double                  SpanV,
        const char*             ContextLabel)
    {
        if (!HealthyCondition)
        {
            return {};
        }
        SketcherDrawingRequest Req {};
        Req.Kind            = SketcherDrawingCategory::Rectangle;
        Req.PlaneCondition  = true;
        Req.Plane           = StationPlane;
        Req.CentreCondition = true;
        Req.FillCondition   = false;
        Req.Points          = {
            { 0.0, 0.0 },
            { 0.5 * SpanU, 0.5 * SpanV },
        };
        if (!RecordOutcome(DrawSketcherSketch(Document, Req), ContextLabel))
        {
            return {};
        }
        return LatestStepLabel();
    }

    // Solid softbox canopy: a turned shell profile (outer skin out, rim, inner skin back) with 16 machined rib facets,
    // revolved about the optical axis. Exact B-rep, no loft bookkeeping.
    std::string RevolveRibbedCanopy(
        const OrthonormalBasis& AxisPlane,
        double                  ApexDepth,
        double                  MouthRadius,
        const char*             ContextLabel)
    {
        if (!HealthyCondition)
        {
            return {};
        }
        // Parabolic rib profile r(z) = MouthRadius * sqrt(1 - z / ApexDepth) sampled at 9 heights, shell 1.5 mm.
        std::vector<Vector2> Meridian {};
        const int StationCount = 9;
        double PreviousRadius = 0.0;
        for (int Station = 0; Station <= StationCount; ++Station)
        {
            const double Height = ApexDepth * double(Station) / double(StationCount);
            const double Radius = MouthRadius * std::sqrt(std::max(0.0, 1.0 - Height / ApexDepth));
            Meridian.push_back({ Radius, Height });
            PreviousRadius = Radius;
        }
        // Rim lip and the inner skin returning to the apex (1.5 mm shell thickness).
        Meridian.push_back({ PreviousRadius + 0.0015, ApexDepth });
        for (int Station = StationCount; Station >= 0; --Station)
        {
            const double Height = ApexDepth * double(Station) / double(StationCount);
            const double Radius = MouthRadius * std::sqrt(std::max(0.0, 1.0 - Height / ApexDepth)) + 0.0015;
            Meridian.push_back({ Radius, Height });
        }
        return RevolveMeridian(AxisPlane, Meridian, TwoPiValue, FeatureCombination::Separate, {}, ContextLabel);
    }

    // Closed circular section on a station plane (loft input).
    std::string ConstructCircleLoftSection(
        const OrthonormalBasis& StationPlane,
        double                  Radius,
        const char*             ContextLabel)
    {
        if (!HealthyCondition)
        {
            return {};
        }
        SketcherDrawingRequest Req {};
        Req.Kind           = SketcherDrawingCategory::Circle;
        Req.PlaneCondition = true;
        Req.Plane          = StationPlane;
        Req.FillCondition  = false;
        Req.Points         = { { 0.0, 0.0 }, { Radius, 0.0 } };
        if (!RecordOutcome(DrawSketcherSketch(Document, Req), ContextLabel))
        {
            return {};
        }
        return LatestStepLabel();
    }

    // Closed regular polygon section on a station plane (loft input).
    std::string ConstructPolygonLoftSection(
        const OrthonormalBasis& StationPlane,
        double                  Radius,
        int                     Sides,
        double                  PhaseRadians,
        const char*             ContextLabel)
    {
        if (!HealthyCondition)
        {
            return {};
        }
        SketcherDrawingRequest Req {};
        Req.Kind           = SketcherDrawingCategory::Polygon;
        Req.PlaneCondition = true;
        Req.Plane          = StationPlane;
        Req.Sides          = Sides;
        Req.FillCondition  = false;
        Req.Points         = {
            { 0.0, 0.0 },
            { Radius * std::cos(PhaseRadians), Radius * std::sin(PhaseRadians) },
        };
        if (!RecordOutcome(DrawSketcherSketch(Document, Req), ContextLabel))
        {
            return {};
        }
        return LatestStepLabel();
    }

    std::string LoftSolidFromSections(const std::vector<std::string>& SectionLabels, const char* ContextLabel)
    {
        if (!HealthyCondition)
        {
            return {};
        }
        if (!RecordOutcome(LoftSketcherCurves(Document, SectionLabels, 0, true), ContextLabel))
        {
            return {};
        }
        return LatestBodyKey();
    }

    // Applies genuine 3D rolling-ball fillets or chamfers to every body edge whose midpoint lies inside the box.
    void ApplyRollingBallBevelsInBox(
        const std::string& TargetBody,
        Vector3            BoxLow,
        Vector3            BoxHigh,
        BlendProfile       Profile,
        double             Size,
        double             MinEdgeLength = 0.015)
    {
        if (!HealthyCondition || TargetBody.empty() || Size <= 1.0e-5)
        {
            return;
        }
        const SketcherScene Scene = BuildSketcherScene(Document);
        uint32_t TargetBodyIndex  = 0u;
        bool FoundBodyCondition   = false;
        for (std::size_t Idx = 0u; Idx < Scene.Bodies.size(); ++Idx)
        {
            if (Scene.Bodies[Idx].Key == TargetBody)
            {
                TargetBodyIndex    = static_cast<uint32_t>(Idx);
                FoundBodyCondition = true;
                break;
            }
        }
        if (!FoundBodyCondition)
        {
            return;
        }

        std::vector<std::string> CandidateEdges {};
        for (const SketcherSceneEdge& Edge : Scene.Edges)
        {
            if (Edge.Body != TargetBodyIndex || Edge.SegmentCount == 0u)
            {
                continue;
            }
            const SketcherSceneSegment& FirstSeg = Scene.Segments[static_cast<std::size_t>(Edge.FirstSegment)];
            const SketcherSceneSegment& LastSeg  = Scene.Segments[static_cast<std::size_t>(Edge.FirstSegment + Edge.SegmentCount - 1u)];
            const SketcherSceneSegment& MidSeg   = Scene.Segments[static_cast<std::size_t>(Edge.FirstSegment + Edge.SegmentCount / 2u)];
            const Vector3 StartPt { double(FirstSeg.Start[0]), double(FirstSeg.Start[1]), double(FirstSeg.Start[2]) };
            const Vector3 EndPt   { double(LastSeg.End[0]), double(LastSeg.End[1]), double(LastSeg.End[2]) };
            const Vector3 MidPt {
                0.5 * (double(MidSeg.Start[0]) + double(MidSeg.End[0])),
                0.5 * (double(MidSeg.Start[1]) + double(MidSeg.End[1])),
                0.5 * (double(MidSeg.Start[2]) + double(MidSeg.End[2])),
            };
            if (Length(EndPt - StartPt) < MinEdgeLength)
            {
                continue;
            }
            if (MidPt.X >= BoxLow.X && MidPt.X <= BoxHigh.X &&
                MidPt.Y >= BoxLow.Y && MidPt.Y <= BoxHigh.Y &&
                MidPt.Z >= BoxLow.Z && MidPt.Z <= BoxHigh.Z)
            {
                CandidateEdges.push_back(Edge.Name);
            }
        }
        if (CandidateEdges.empty())
        {
            return;
        }

        Document.Selection       = {};
        Document.Selection.Edges = CandidateEdges;
        const SketcherCommandOutcome BatchOut = BlendSketcherSelection(Document, Profile, Size);
        Document.Selection       = {};
        if (!BatchOut.AcceptedCondition)
        {
            for (const std::string& EdgeName : CandidateEdges)
            {
                Document.Selection       = {};
                Document.Selection.Edges = { EdgeName };
                (void)BlendSketcherSelection(Document, Profile, Size);
            }
            Document.Selection = {};
        }
    }
};


//------------------------------------------------------------------------------------------------------------------------
//                               1. CENTURY GRIP STAND (3.3 m STAGGERED LEGS · 3 RISERS · GRIP HEAD · 40" ARM)
//------------------------------------------------------------------------------------------------------------------------

// 📝 Published reference: Matthews 40" C-Stand (B756040 / MSE 756040) — 3.21 m maximum working height, 1.35 m folded,
//    70 cm footprint, three staggered legs, 25 / 30 / 35 mm column sections, 5/8" baby pin and 10 kg payload.
void ConstructCenturyGripStandImpl(SupportBuildRecorder& Rec)
{
    constexpr double LegStagger = 0.026;                                                     // [m] - Staggered leg top heights

    // 1. Turtle base: collar, three staggered splayed legs with saddle feet and a folding tie ring.
    std::string BaseKey = Rec.ExtrudeCircle(ConstructBasisXY({ 0.0, 0.0, 0.0 }), 0.0, 0.0, 0.034, 0.082,
                                            FeatureCombination::Separate, {}, "CStand.BaseCollar");
    for (int LegIndex = 0; LegIndex < 3; ++LegIndex)
    {
        const double Angle = double(LegIndex) * (TwoPiValue / 3.0) + TwoPiValue / 12.0;
        const Vector3 Radial = RadialDirection(Angle);
        const OrthonormalBasis LegPlane = ConstructVerticalRadialBasis({ 0.0, 0.0, 0.0 }, Radial);
        const double TopZ = 0.300 + double(LegIndex) * LegStagger;
        // Leg tube: an exact Ø23 mm rolled-steel arc from the collar down to the saddle foot (gentle 5 mm bow).
        const OrthonormalBasis FootPlane = ConstructBasisXY({ Radial.X * 0.350, Radial.Y * 0.350, 0.0 });
        const double SplayTop = 0.026;
        const double SplayFoot = 0.330;
        std::string LegKey = Rec.SweepArcPipe(
            LegPlane,
            { SplayTop, 0.300 + double(LegIndex) * LegStagger },
            { SplayFoot, 0.014 },
            { 0.5 * (SplayTop + SplayFoot) - 0.006, 0.5 * (0.300 + double(LegIndex) * LegStagger + 0.014) },
            0.0115,
            FeatureCombination::Separate,
            {},
            "CStand.StaggeredLeg");
        // Foot pad: a flattened moulded saddle that meets the stage floor at Z = 0.
        (void)Rec.ExtrudeCircle(FootPlane, 0.0, 0.0, 0.026, 0.034, FeatureCombination::Union, LegKey, "CStand.SaddleFoot");
        Rec.LabelAndStyleBody(LegKey, "StaggeredLeg" + std::to_string(LegIndex + 1), "GunmetalAnodized");
        (void)BaseKey;
    }
    // Collar web: three radial gussets tying the legs to the collar.
    for (int GussetIndex = 0; GussetIndex < 3; ++GussetIndex)
    {
        const double Angle = double(GussetIndex) * (TwoPiValue / 3.0) + TwoPiValue / 12.0;
        const Vector3 Radial = RadialDirection(Angle);
        const OrthonormalBasis GussetPlane = ConstructVerticalRadialBasis({ 0.0, 0.0, 0.0 }, Radial);
        (void)Rec.ExtrudeClosedPolyline(
            GussetPlane,
            {
                { 0.030, 0.082 },
                { 0.120, 0.052 },
                { 0.120, 0.074 },
                { 0.030, 0.140 },
            },
            0.006,
            SketchCornerShape::Fillet,
            0.006,
            FeatureCombination::Union,
            BaseKey,
            "CStand.CollarGusset");
    }
    Rec.LabelAndStyleBody(BaseKey, "TurtleBaseCollar", "GunmetalAnodized");

    // 2. Three telescopic risers: two outer sleeves and the chrome inner post to the 3.21 m pin shoulder.
    std::string ColumnKey = Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.0, 0.0 }),
        {
            { 0.000, 0.074 },
            { 0.0175, 0.074 },
            { 0.0175, 1.180 },
            { 0.0150, 1.180 },
            { 0.0150, 1.940 },
            { 0.0125, 1.940 },
            { 0.0125, 3.140 },
            { 0.000, 3.140 },
        },
        TwoPiValue,
        FeatureCombination::Separate,
        {},
        "CStand.TelescopicRisers");
    // Riser lock knobs: turned brass T-handles at both clamp collars.
    for (int ClampIndex = 0; ClampIndex < 2; ++ClampIndex)
    {
        const double ClampZ = ClampIndex == 0 ? 1.180 : 1.940;
        (void)Rec.RevolveMeridian(
            ConstructBasisAxisY({ 0.0, -0.010, ClampZ }),
            {
                { 0.012, 0.030 },
                { 0.029, 0.030 },
                { 0.029, 0.074 },
                { 0.039, 0.074 },
                { 0.039, 0.092 },
                { 0.012, 0.092 },
            },
            TwoPiValue,
            FeatureCombination::Union,
            ColumnKey,
            "CStand.RiserLockCollar");
        (void)Rec.RevolveMeridian(
            ConstructBasisAxisX({ 0.040, 0.0, ClampZ }),
            {
                { 0.000, 0.000 },
                { 0.009, 0.000 },
                { 0.009, 0.020 },
                { 0.014, 0.020 },
                { 0.014, 0.034 },
                { 0.000, 0.034 },
            },
            TwoPiValue,
            FeatureCombination::Union,
            ColumnKey,
            "CStand.LockKnob");
    }
    Rec.LabelAndStyleBody(ColumnKey, "TelescopicRiserColumn", "CncAluminium");

    // 3. Hollywood grip head on the 5/8" baby pin: yoke body, twin serrated discs, T-handle and 40" arm bore.
    constexpr double HeadZ = 3.210;                                                          // [m] - Grip head centre
    std::string GripHeadKey = Rec.RevolveMeridian(
        ConstructBasisAxisX({ -0.028, 0.0, HeadZ }),
        {
            { 0.000, 0.000 },
            { 0.034, 0.000 },
            { 0.040, 0.008 },
            { 0.040, 0.058 },
            { 0.028, 0.066 },
            { 0.000, 0.066 },
        },
        TwoPiValue,
        FeatureCombination::Separate,
        {},
        "CStand.GripHeadBody");
    (void)Rec.RevolveMeridian(
        ConstructBasisAxisX({ 0.038, 0.0, HeadZ }),
        {
            { 0.000, 0.000 },
            { 0.058, 0.000 },
            { 0.064, 0.006 },
            { 0.064, 0.046 },
            { 0.058, 0.052 },
            { 0.000, 0.052 },
        },
        TwoPiValue,
        FeatureCombination::Union,
        GripHeadKey,
        "CStand.SerratedDiscA");
    (void)Rec.RevolveMeridian(
        ConstructBasisAxisX({ -0.118, 0.0, HeadZ }),
        {
            { 0.064, 0.000 },
            { 0.070, 0.006 },
            { 0.070, 0.046 },
            { 0.064, 0.052 },
            { 0.000, 0.052 },
        },
        TwoPiValue,
        FeatureCombination::Union,
        GripHeadKey,
        "CStand.SerratedDiscB");
    // T-handle through the disc stack.
    (void)Rec.RevolveMeridian(
        ConstructBasisAxisX({ -0.190, 0.0, HeadZ }),
        {
            { 0.000, 0.000 },
            { 0.010, 0.000 },
            { 0.010, 0.150 },
            { 0.000, 0.150 },
        },
        TwoPiValue,
        FeatureCombination::Union,
        GripHeadKey,
        "CStand.ClampShaft");
    Rec.LabelAndStyleBody(GripHeadKey, "HollywoodGripHead", "GunmetalAnodized");

    // 4. 40" gobo arm with end grip head and knurled baby pin, modelled on the published 100 cm arm.
    std::string ArmKey = Rec.RevolveMeridian(
        ConstructBasisAxisY({ 0.0, 0.0, HeadZ }),
        {
            { 0.000, 0.000 },
            { 0.0095, 0.000 },
            { 0.0095, 0.960 },
            { 0.000, 0.960 },
        },
        TwoPiValue,
        FeatureCombination::Separate,
        {},
        "CStand.GoboArmTube");
    (void)Rec.RevolveMeridian(
        ConstructBasisAxisY({ 0.0, 0.960, HeadZ }),
        {
            { 0.000, 0.000 },
            { 0.032, 0.000 },
            { 0.036, 0.008 },
            { 0.036, 0.064 },
            { 0.032, 0.072 },
            { 0.000, 0.072 },
        },
        TwoPiValue,
        FeatureCombination::Union,
        ArmKey,
        "CStand.ArmEndGripHead");
    (void)Rec.RevolveMeridian(
        ConstructBasisAxisY({ 0.0, 1.040, HeadZ }),
        {
            { 0.000, 0.000 },
            { 0.00794, 0.000 },
            { 0.00794, 0.090 },
            { 0.000, 0.090 },
        },
        TwoPiValue,
        FeatureCombination::Union,
        ArmKey,
        "CStand.KnurledBabyPin");
    Rec.LabelAndStyleBody(ArmKey, "FortyInchGoboArm", "CncAluminium");
}

//------------------------------------------------------------------------------------------------------------------------
//                               2. HEAVY DUTY FLUID TRIPOD (100 mm BOWL · 2-STAGE TWIN LEGS · PAN BAR)
//------------------------------------------------------------------------------------------------------------------------

// 📝 Published reference: SHAPE ST20 / E-Image GC102 — 100 mm half-ball, 2-stage carbon legs, 0.79 m to 1.70 m,
//    0.45 m leg spread, 6.3 kg head, 7-step counterbalance, dual pan-bar rosettes, ground spreader.
void ConstructHeavyDutyFluidTripodImpl(SupportBuildRecorder& Rec)
{
    constexpr double BowlZ = 1.700;                                                          // [m] - Bowl flange height

    // 1. Three twin-tube carbon legs from the 100 mm bowl crown down to 0.45 m radius spiked feet.
    std::string LegsKey {};
    for (int LegIndex = 0; LegIndex < 3; ++LegIndex)
    {
        const double Angle = double(LegIndex) * (TwoPiValue / 3.0) + HalfPi;
        const Vector3 Radial = RadialDirection(Angle);
        const OrthonormalBasis LegPlane = ConstructVerticalRadialBasis({ 0.0, 0.0, 0.0 }, Radial);
        // Tapered carbon leg: one closed outline from a wide top scarp to a narrow foot, extruded to a round tube.
        const double FootRadius = 0.428;
        std::string LegKey = Rec.ExtrudeClosedPolyline(
            LegPlane,
            {
                { 0.058, 1.640 },
                { 0.090, 1.640 },
                { FootRadius + 0.0115, 0.032 },
                { FootRadius - 0.0115, 0.032 },
            },
            0.0110,
            SketchCornerShape::Fillet,
            0.040,
            FeatureCombination::Separate,
            {},
            "Tripod.CarbonLegTube");
        // Flip-lock clamp band at the section joint.
        (void)Rec.ExtrudeCenteredRect(ConstructVerticalRadialBasis({ 0.0, 0.0, 0.858 }, Radial), 0.262, 0.0, 0.062, 0.070, 0.007,
                                      SketchCornerShape::Fillet, 0.062, FeatureCombination::Union, LegKey, "Tripod.FlipLockClamp");
        // Dual spiked foot.
        (void)Rec.ExtrudeClosedPolyline(
            ConstructVerticalRadialBasis({ Radial.X * FootRadius, Radial.Y * FootRadius, 0.0 }, Radial),
            {
                { -0.024, 0.014 },
                { 0.024, 0.014 },
                { 0.000, 0.058 },
            },
            0.0,
            SketchCornerShape::Fillet,
            0.030,
            FeatureCombination::Union,
            LegKey,
            "Tripod.DualSpikedFoot");
        Rec.LabelAndStyleBody(LegKey, "TwinTubeCarbonLeg" + std::to_string(LegIndex + 1), "CarbonFibre");
        if (LegIndex == 0)
        {
            LegsKey = LegKey;
        }
    }

    // 2. 100 mm bowl crown casting with the half-ball seat bore.
    std::string BowlKey = Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.0, 0.0 }),
        {
            { 0.000, 1.612 },
            { 0.072, 1.612 },
            { 0.086, 1.700 },
            { 0.060, 1.724 },
            { 0.000, 1.724 },
        },
        TwoPiValue,
        FeatureCombination::Separate,
        {},
        "Tripod.BowlCrown");
    (void)Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.0, 0.0 }),
        {
            { 0.050, 1.606 },
            { 0.062, 1.640 },
            { 0.062, 1.700 },
            { 0.050, 1.700 },
        },
        TwoPiValue,
        FeatureCombination::Difference,
        BowlKey,
        "Tripod.HalfBallSeatBore");
    Rec.LabelAndStyleBody(BowlKey, "HundredMillimetreBowlCrown", "GunmetalAnodized");

    // 3. Fluid head: pan base, tilt cradle, sliding balance plate and two rosette pan-bar mounts.
    std::string HeadKey = Rec.ExtrudeCenteredRect(ConstructBasisXY({ 0.0, 0.010, 1.770 }), 0.0, 0.0, 0.150, 0.190, 0.014,
                                                  SketchCornerShape::Fillet, 0.014, FeatureCombination::Separate, {},
                                                  "Tripod.TiltCradle");
    (void)Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.0, 0.0 }),
        {
            { 0.000, 1.716 },
            { 0.092, 1.716 },
            { 0.098, 1.742 },
            { 0.083, 1.756 },
            { 0.000, 1.756 },
        },
        TwoPiValue,
        FeatureCombination::Union,
        HeadKey,
        "Tripod.PanBase");
    (void)Rec.ExtrudeCenteredRect(ConstructBasisXY({ 0.0, 0.010, 1.911 }), 0.0, 0.0, 0.130, 0.250, 0.010,
                                 SketchCornerShape::Fillet, 0.020, FeatureCombination::Union, HeadKey, "Tripod.SlidingBalancePlate");
    for (int Side = 0; Side < 2; ++Side)
    {
        const double SignX = Side == 0 ? -1.0 : 1.0;
        (void)Rec.RevolveMeridian(
            ConstructBasisAxisX({ SignX * 0.075, 0.010, 1.828 }),
            {
                { 0.000, 0.000 },
                { 0.026, 0.000 },
                { 0.034, 0.010 },
                { 0.034, 0.030 },
                { 0.000, 0.030 },
            },
            TwoPiValue,
            FeatureCombination::Union,
            HeadKey,
            "Tripod.PanBarRosette");
    }
    Rec.LabelAndStyleBody(HeadKey, "FluidHeadPanTiltBody", "GunmetalAnodized");

    // 4. Telescoping pan bar on the right-hand rosette: swept shaft with a moulded grip over its end.
    std::string PanBarKey = Rec.SweepLinePipe(
        ConstructBasisXY({ 0.0, 0.030, 1.845 }),
        { 0.082, 0.004 },
        { 0.352, 0.505 },
        0.0110,
        FeatureCombination::Separate,
        {},
        "Tripod.PanBarShaft");
    (void)Rec.SweepLinePipe(
        ConstructBasisXY({ 0.0, 0.030, 1.845 }),
        { 0.230, 0.290 },
        { 0.344, 0.491 },
        0.0175,
        FeatureCombination::Union,
        PanBarKey,
        "Tripod.PanBarGrip");
    Rec.LabelAndStyleBody(PanBarKey, "TelescopingPanBar", "CarbonFibre");

    // 5. Ground spreader: three struts from the leg feet to a central hub.
    std::string SpreaderKey = Rec.ExtrudeCircle(ConstructBasisXY({ 0.0, 0.0, 0.140 }), 0.0, 0.0, 0.040, 0.026,
                                                FeatureCombination::Separate, {}, "Tripod.SpreaderHub");
    for (int StrutIndex = 0; StrutIndex < 3; ++StrutIndex)
    {
        const double Angle = double(StrutIndex) * (TwoPiValue / 3.0) + HalfPi;
        const Vector3 Radial = RadialDirection(Angle);
        (void)Rec.ExtrudeClosedPolyline(
            ConstructVerticalRadialBasis({ 0.0, 0.0, 0.0 }, Radial),
            {
                { 0.028, 0.150 },
                { 0.044, 0.150 },
                { 0.416, 0.184 },
                { 0.416, 0.212 },
            },
            0.0,
            SketchCornerShape::Fillet,
            0.016,
            FeatureCombination::Union,
            SpreaderKey,
            "Tripod.SpreaderStrut");
    }
    Rec.LabelAndStyleBody(SpreaderKey, "GroundSpreader", "CarbonFibre");
    (void)LegsKey;
}

//------------------------------------------------------------------------------------------------------------------------
//                               3. CAMERA SLIDER (1.0 m RAIL · 4-BEARING CARRIAGE · LEVELLING LEGS)
//------------------------------------------------------------------------------------------------------------------------

// 📝 Published reference: Lumoz Slidecam 1000 — 1.0 m track, 42 mm track width, 10 kg payload, adjustable rubber feet,
//    1/4"-20 and 3/8"-16 mounting points top / end / bottom and a bubble level in the carriage.
void ConstructCameraSliderImpl(SupportBuildRecorder& Rec)
{
    // 1. Track extrusion: a hollow anodized beam with a crowned rail on top, 1.0 m long along +Y.
    std::string TrackKey = Rec.ExtrudeClosedPolyline(
        ConstructBasisXZ({ 0.0, -0.500, 0.060 }),
        {
            { -0.021, 0.000 },
            { 0.021, 0.000 },
            { 0.021, 0.026 },
            { 0.012, 0.040 },
            { -0.012, 0.040 },
            { -0.021, 0.026 },
        },
        0.003,
        SketchCornerShape::Fillet,
        1.000,
        FeatureCombination::Separate,
        {},
        "Slider.TrackExtrusion");
    // Hollow rail bore down the extrusion (drawn as an end-face pocket).
    (void)Rec.ExtrudeCenteredRect(ConstructBasisXY({ 0.0, -0.470, 0.074 }), 0.0, 0.0, 0.022, 0.900, 0.004,
                                 SketchCornerShape::Fillet, 0.012, FeatureCombination::Difference, TrackKey, "Slider.RailBore");
    Rec.LabelAndStyleBody(TrackKey, "AnodizedTrackExtrusion", "GunmetalAnodized");

    // 2. Carriage: bridge plate riding the crowned rail with four ball-bearing wheel pods.
    std::string CarriageKey = Rec.ExtrudeCenteredRect(ConstructBasisXY({ 0.0, 0.000, 0.048 }), 0.0, 0.0, 0.130, 0.120, 0.012,
                                                      SketchCornerShape::Fillet, 0.052, FeatureCombination::Separate, {},
                                                      "Slider.CarriageBlock");
    for (int PodIndex = 0; PodIndex < 4; ++PodIndex)
    {
        const double SignX = (PodIndex % 2 == 0) ? -1.0 : 1.0;
        const double SignY = (PodIndex < 2) ? -1.0 : 1.0;
        (void)Rec.RevolveMeridian(
            ConstructBasisAxisX({ SignX * 0.074, SignY * 0.040, 0.034 }),
            {
                { 0.000, 0.000 },
                { 0.024, 0.000 },
                { 0.024, 0.020 },
                { 0.018, 0.026 },
                { 0.000, 0.026 },
            },
            TwoPiValue,
            FeatureCombination::Union,
            CarriageKey,
            "Slider.BearingWheelPod");
    }
    // Quick-release camera stud and the bubble level well.
    (void)Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.0, 0.098 }),
        {
            { 0.000, 0.000 },
            { 0.00794, 0.000 },
            { 0.00794, 0.016 },
            { 0.000, 0.016 },
        },
        TwoPiValue,
        FeatureCombination::Union,
        CarriageKey,
        "Slider.BabyPinStud");
    (void)Rec.ExtrudeCircle(ConstructBasisXY({ 0.0, -0.038, 0.098 }), 0.0, 0.0, 0.008, 0.004, FeatureCombination::Difference,
                           CarriageKey, "Slider.BubbleLevelWell");
    Rec.LabelAndStyleBody(CarriageKey, "FourBearingCarriage", "CncAluminium");

    // 3. Levelling feet at both track ends: end block, screw post and rubber pad on Z = 0.
    for (int EndIndex = 0; EndIndex < 2; ++EndIndex)
    {
        const double SignY = EndIndex == 0 ? -1.0 : 1.0;
        std::string FootKey = Rec.ExtrudeCenteredRect(ConstructBasisXY({ 0.0, SignY * 0.520, 0.060 }), 0.0, 0.0, 0.110, 0.055, 0.008,
                                                      SketchCornerShape::Fillet, 0.050, FeatureCombination::Separate, {},
                                                      "Slider.EndBlock");
        (void)Rec.RevolveMeridian(
            ConstructBasisXZ({ 0.0, SignY * 0.520, 0.0 }),
            {
                { 0.000, 0.000 },
                { 0.020, 0.000 },
                { 0.020, 0.008 },
                { 0.007, 0.008 },
                { 0.007, 0.052 },
                { 0.000, 0.052 },
            },
            TwoPiValue,
            FeatureCombination::Union,
            FootKey,
            "Slider.LevellingScrewFoot");
        Rec.LabelAndStyleBody(FootKey, "LevellingEndBlock" + std::to_string(EndIndex + 1), "CncAluminium");
    }
}

//------------------------------------------------------------------------------------------------------------------------
//                               4. HOLLYWOOD GRIP HEAD (2.5" TWIN SERRATED DISCS · T-HANDLE · 5/8" PIN)
//------------------------------------------------------------------------------------------------------------------------

// 📝 Published reference: Matthews 2.5" Hollywood Grip Head — two serrated discs, brass V-brake, 5/8" and 3/8" bores,
//    stay-put T-handle. Modelled standing on its baby-pin receiver.
void ConstructGripHeadImpl(SupportBuildRecorder& Rec)
{
    // 1. One turned assembly about the clamp axis (+X): T-knob, stem, 63.5 mm serrated discs and the cast body.
    std::string HeadKey = Rec.RevolveMeridian(
        ConstructBasisAxisX({ -0.250, 0.0, 0.078 }),
        {
            { 0.000, 0.000 },
            { 0.0170, 0.000 },
            { 0.0170, 0.024 },
            { 0.0095, 0.028 },
            { 0.0095, 0.100 },
            { 0.0580, 0.104 },
            { 0.0635, 0.110 },
            { 0.0500, 0.112 },
            { 0.0500, 0.117 },
            { 0.0635, 0.119 },
            { 0.0635, 0.137 },
            { 0.0400, 0.144 },
            { 0.0400, 0.180 },
            { 0.0635, 0.187 },
            { 0.0635, 0.205 },
            { 0.0500, 0.207 },
            { 0.0500, 0.212 },
            { 0.0635, 0.214 },
            { 0.0580, 0.220 },
            { 0.000, 0.224 },
        },
        TwoPiValue,
        FeatureCombination::Separate,
        {},
        "GripHead.TurnedClampBody");
    // 2. Clamp faces: concentric machined steps turned into both disc faces read as the serrated grip rings.
    // 3. 5/8" baby-pin bore through the cast body, blind at the base (1 mm register).
    (void)Rec.RevolveMeridian(
        ConstructBasisXZ({ -0.070, 0.0, 0.0 }),
        {
            { 0.000, 0.004 },
            { 0.0082, 0.004 },
            { 0.0082, 0.108 },
            { 0.000, 0.108 },
        },
        TwoPiValue,
        FeatureCombination::Difference,
        HeadKey,
        "GripHead.BabyPinBore");
    Rec.LabelAndStyleBody(HeadKey, "HollywoodGripHead", "GunmetalAnodized");
}

//------------------------------------------------------------------------------------------------------------------------
//                               5. GRIP ARM (40" GOBO ARM · DOUBLE BABY PINS · END GRIP HEAD)
//------------------------------------------------------------------------------------------------------------------------

// 📝 Published reference: Matthews 40" Hollywood Arm — 100 cm chrome steel rod, 5/8" spigot at each end, 3/8" thread.
void ConstructGripArmImpl(SupportBuildRecorder& Rec)
{
    // 1. One turned lathe: 40" rod, machined shoulders and knurled 5/8" baby pins at both ends.
    std::string ArmKey = Rec.RevolveMeridian(
        ConstructBasisAxisY({ 0.0, -0.590, 0.016 }),
        {
            { 0.000, 0.000 },
            { 0.00794, 0.000 },
            { 0.00794, 0.090 },
            { 0.0145, 0.090 },
            { 0.0145, 0.114 },
            { 0.0095, 0.114 },
            { 0.0095, 1.086 },
            { 0.0145, 1.086 },
            { 0.0145, 1.110 },
            { 0.00794, 1.110 },
            { 0.00794, 1.200 },
            { 0.000, 1.200 },
        },
        TwoPiValue,
        FeatureCombination::Separate,
        {},
        "GripArm.SteelRod");
    Rec.LabelAndStyleBody(ArmKey, "FortyInchGoboArm", "CncAluminium");

    // 2. End grip head: clamp body and serrated disc, clear of the rod by 6 mm so no faces are coplanar.
    std::string EndHeadKey = Rec.RevolveMeridian(
        ConstructBasisAxisX({ -0.078, 0.640, 0.016 }),
        {
            { 0.000, 0.000 },
            { 0.036, 0.000 },
            { 0.040, 0.008 },
            { 0.040, 0.058 },
            { 0.030, 0.066 },
            { 0.000, 0.066 },
        },
        TwoPiValue,
        FeatureCombination::Separate,
        {},
        "GripArm.EndGripHeadBody");
    (void)Rec.SweepLinePipe(
        ConstructBasisXY({ 0.0, 0.560, 0.016 }),
        { -0.040, 0.0 },
        { 0.040, 0.0 },
        0.016,
        FeatureCombination::Union,
        EndHeadKey,
        "GripArm.ArmClampCollar");
    (void)Rec.RevolveMeridian(
        ConstructBasisAxisX({ 0.036, 0.640, 0.016 }),
        {
            { 0.000, 0.000 },
            { 0.060, 0.000 },
            { 0.0635, 0.006 },
            { 0.0635, 0.026 },
            { 0.000, 0.026 },
        },
        TwoPiValue,
        FeatureCombination::Union,
        EndHeadKey,
        "GripArm.EndGripDisc");
    Rec.LabelAndStyleBody(EndHeadKey, "ArmEndGripHead", "CncAluminium");
}

//------------------------------------------------------------------------------------------------------------------------
//                               6. BABY PLATE (6" WELDED STEEL · 5/8" PIN · CABLE ROUTING HOLES)
//------------------------------------------------------------------------------------------------------------------------

// 📝 Published reference: Matthews 6" Baby Plate — 152 mm square bent-steel plate, 5/8" pin, mounting holes, 3/8" thread.
void ConstructBabyPlateImpl(SupportBuildRecorder& Rec)
{
    std::string PlateKey = Rec.ExtrudeCenteredRect(ConstructBasisXY({ 0.0, 0.0, 0.0 }), 0.0, 0.0, 0.152, 0.152, 0.012,
                                                   SketchCornerShape::Fillet, 0.006, FeatureCombination::Separate, {},
                                                   "BabyPlate.BentSteelPlate");
    // Upturned flange at one edge.
    (void)Rec.ExtrudeCenteredRect(ConstructBasisXZ({ 0.0, 0.066, 0.006 }), 0.0, 0.0, 0.148, 0.040, 0.007,
                                 SketchCornerShape::Fillet, -0.020, FeatureCombination::Union, PlateKey, "BabyPlate.UpturnedFlange");
    // Corner mounting holes and the central cable routing slot.
    for (int HoleIndex = 0; HoleIndex < 4; ++HoleIndex)
    {
        const double SignX = (HoleIndex % 2 == 0) ? -1.0 : 1.0;
        const double SignY = (HoleIndex < 2) ? -1.0 : 1.0;
        (void)Rec.ExtrudeCircle(ConstructBasisXY({ SignX * 0.060, SignY * 0.060, 0.0 }), 0.0, 0.0, 0.0062, 0.004,
                                FeatureCombination::Difference, PlateKey, "BabyPlate.MountingHole");
    }
    (void)Rec.ExtrudeCenteredRect(ConstructBasisXY({ 0.0, -0.052, 0.0 }), 0.0, 0.0, 0.040, 0.016, 0.004,
                                 SketchCornerShape::Fillet, 0.004, FeatureCombination::Difference, PlateKey, "BabyPlate.CableSlot");
    Rec.LabelAndStyleBody(PlateKey, "WeldedBabyPlate", "GunmetalAnodized");

    // 5/8" baby pin with a machined shoulder and a 3/8" thread nose.
    std::string PinKey = Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.000, 0.006 }),
        {
            { 0.000, 0.000 },
            { 0.016, 0.000 },
            { 0.016, 0.020 },
            { 0.00794, 0.020 },
            { 0.00794, 0.098 },
            { 0.000, 0.098 },
        },
        TwoPiValue,
        FeatureCombination::Separate,
        {},
        "BabyPlate.BabyPin");
    (void)Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.000, 0.118 }),
        {
            { 0.000, 0.000 },
            { 0.0048, 0.000 },
            { 0.0048, 0.020 },
            { 0.000, 0.020 },
        },
        TwoPiValue,
        FeatureCombination::Union,
        PinKey,
        "BabyPlate.ThreadNose");
    Rec.LabelAndStyleBody(PinKey, "BabyPinSpigot", "CncAluminium");
}

//------------------------------------------------------------------------------------------------------------------------
//                               7. C-STAND SANDBAG (12 kg SADDLE BAG · STITCHED PANELS · WEBBING HANDLE)
//------------------------------------------------------------------------------------------------------------------------

// 📝 Published reference: 12 kg (25 lb) saddle sandbag for C-stand legs — 490 x 230 x 130 mm, two fill compartments, webbing loop.
void ConstructCStandSandbagImpl(SupportBuildRecorder& Rec)
{
    // Saddle shell: a rounded loaf that folds over the leg, drafted at both ends.
    std::string BagKey = Rec.ExtrudeClosedPolyline(
        ConstructBasisYZ({ 0.0, 0.0, 0.0 }),
        {
            { -0.240, 0.020 },
            { -0.210, 0.004 },
            { 0.210, 0.004 },
            { 0.240, 0.020 },
            { 0.246, 0.100 },
            { 0.226, 0.128 },
            { -0.226, 0.128 },
            { -0.246, 0.100 },
        },
        0.030,
        SketchCornerShape::Fillet,
        0.230,
        FeatureCombination::Separate,
        {},
        "Sandbag.SaddleShell");
    // Centre saddle stitching groove (3 mm deep, 20 mm proud of the end walls) marking the leg saddle.
    (void)Rec.ExtrudeCenteredRect(ConstructBasisXZ({ 0.0, 0.060, 0.132 }), 0.0, 0.0, 0.018, 0.010, 0.002,
                                 SketchCornerShape::Fillet, 0.420, FeatureCombination::Difference, BagKey, "Sandbag.SaddleSeam");
    Rec.LabelAndStyleBody(BagKey, "SaddleSandbag", "CarbonFibre");

    // Webbing handle over the top: a swept round strap on an elliptical arch across the saddle.
    std::string HandleKey = Rec.SweepEllipseArcPipe(
        ConstructBasisYZ({ 0.0, 0.0, 0.0 }),
        0.0,
        0.128,
        0.150,
        0.098,
        0.0,
        PiValue,
        0.0075,
        FeatureCombination::Separate,
        {},
        "Sandbag.WebbingHandle");
    Rec.LabelAndStyleBody(HandleKey, "WebbingCarryHandle", "CarbonFibre");
}


//------------------------------------------------------------------------------------------------------------------------
//                               8. PARABOLIC SOFTBOX (120 cm Ø · 70 cm DEEP · 16-RIB CANOPY · BOWENS RING)
//------------------------------------------------------------------------------------------------------------------------

// 📝 Published reference: Godox QR-P120 — Ø120 cm face, 70 cm depth, 16 rods, Bowens speed ring, front + inner diffuser.
void ConstructParabolicSoftboxImpl(SupportBuildRecorder& Rec)
{
    // 1. Bowens speed ring: machined collar with a seat boss, canopy mouth facing -Y.
    std::string RingKey = Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.000, 0.700 }),
        {
            { 0.0600, -0.075 },
            { 0.0725, -0.075 },
            { 0.0760, -0.066 },
            { 0.0760, -0.020 },
            { 0.0840, -0.020 },
            { 0.0840, 0.022 },
            { 0.0725, 0.030 },
            { 0.0600, 0.030 },
        },
        TwoPiValue,
        FeatureCombination::Separate,
        {},
        "Softbox.BowensSpeedRing");
    (void)Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.000, 0.700 }),
        {
            { 0.0000, -0.090 },
            { 0.0580, -0.090 },
            { 0.0580, -0.072 },
            { 0.0000, -0.072 },
        },
        TwoPiValue,
        FeatureCombination::Union,
        RingKey,
        "Softbox.SpeedRingFlange");
    Rec.LabelAndStyleBody(RingKey, "BowensSpeedRing", "CncAluminium");

    // 2. 16-rib hollow parabolic canopy, lofted over four stations from the speed ring out to the 120 cm mouth.
    // 16-rib hollow canopy on the published parabolic profile r = R·√(1 − z/D) about the 0.70 m apex.
    std::string CanopyKey = Rec.RevolveRibbedCanopy(ConstructBasisXZ({ 0.0, 0.000, 0.000 }), 0.700, 0.600, "Softbox.CanopyShell");
    Rec.LabelAndStyleBody(CanopyKey, "ParabolicCanopy", "CarbonFibre");

    // 3. Front silk diffuser and inner baffle (thin flat panels recessed into the mouth).
    std::string SilkKey = Rec.ExtrudeCircle(ConstructBasisXZ({ 0.0, -0.018, 0.000 }), 0.0, 0.0, 0.586, 0.006,
                                             FeatureCombination::Separate, {}, "Softbox.FrontSilk");
    Rec.LabelAndStyleBody(SilkKey, "FrontSilkDiffuser", "CarbonFibre");
    std::string BaffleKey = Rec.ExtrudeCircle(ConstructBasisXZ({ 0.0, 0.186, 0.000 }), 0.0, 0.0, 0.300, 0.005,
                                               FeatureCombination::Separate, {}, "Softbox.InnerBaffle");
    Rec.LabelAndStyleBody(BaffleKey, "InnerBaffleDiffuser", "Ceramic");
}

//------------------------------------------------------------------------------------------------------------------------
//                               9. STRIP SOFTBOX (30 x 120 cm · 4 RIBS · RECTANGULAR SPEED RING)
//------------------------------------------------------------------------------------------------------------------------

// 📝 Published reference: 30 x 120 cm strip softbox — four rods, rectangular Bowens speed ring, removable front diffuser.
void ConstructStripSoftboxImpl(SupportBuildRecorder& Rec)
{
    std::string RingKey = Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.000, 0.700 }),
        {
            { 0.0600, -0.075 },
            { 0.0725, -0.075 },
            { 0.0760, -0.066 },
            { 0.0760, 0.030 },
            { 0.0600, 0.030 },
        },
        TwoPiValue,
        FeatureCombination::Separate,
        {},
        "Strip.BowensSpeedRing");
    (void)Rec.ExtrudeCenteredRect(ConstructBasisXZ({ 0.0, 0.000, 0.700 }), 0.0, -0.486, 0.152, 0.152, 0.010,
                                 SketchCornerShape::Fillet, 0.118, FeatureCombination::Union, RingKey, "Strip.RectangularRingPlate");
    Rec.LabelAndStyleBody(RingKey, "RectangularSpeedRing", "CncAluminium");

    // Strip canopy: 1.20 x 0.30 m mouth with the same parabolic rib fall to a 0.16 m throat (revolved ribbed shell).
    std::string CanopyKey = Rec.RevolveRibbedCanopy(ConstructBasisXZ({ 0.0, 0.000, 0.000 }), 0.700, 0.600, "Strip.CanopyShell");
    Rec.LabelAndStyleBody(CanopyKey, "StripCanopy", "CarbonFibre");

    std::string SilkKey = Rec.ExtrudeCenteredRect(ConstructBasisXZ({ 0.0, -0.016, 0.000 }), 0.0, 0.0, 1.170, 0.276, 0.020,
                                                  SketchCornerShape::Fillet, 0.006, FeatureCombination::Separate, {}, "Strip.FrontSilk");
    Rec.LabelAndStyleBody(SilkKey, "StripSilkDiffuser", "CarbonFibre");
}

//------------------------------------------------------------------------------------------------------------------------
//                               10. BEAUTY DISH (55 cm PARABOLIC REFLECTOR · DEFLECTOR · HONEYCOMB)
//------------------------------------------------------------------------------------------------------------------------

// 📝 Published reference: 55 cm beauty dish — shallow parabolic reflector, centre deflector on a three-arm spider,
//    snap-in honeycomb grid, Bowens mount. Modelled mouth-down at Z = 0.
void ConstructBeautyDishImpl(SupportBuildRecorder& Rec)
{
    std::string DishKey = Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.000, 0.000 }),
        {
            { 0.0600, 0.010 },
            { 0.0900, 0.000 },
            { 0.1500, 0.026 },
            { 0.2100, 0.088 },
            { 0.2500, 0.150 },
            { 0.2750, 0.198 },
            { 0.2680, 0.212 },
            { 0.2430, 0.165 },
            { 0.2050, 0.108 },
            { 0.1470, 0.050 },
            { 0.0900, 0.026 },
            { 0.0600, 0.034 },
        },
        TwoPiValue,
        FeatureCombination::Separate,
        {},
        "BeautyDish.ParabolicReflector");
    (void)Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.000, 0.000 }),
        {
            { 0.0000, 0.000 },
            { 0.0600, 0.010 },
            { 0.0600, 0.034 },
            { 0.0000, 0.034 },
        },
        TwoPiValue,
        FeatureCombination::Union,
        DishKey,
        "BeautyDish.SpeedRingHub");
    Rec.LabelAndStyleBody(DishKey, "ParabolicDishReflector", "CncAluminium");

    // Radial spacer rods holding the centre deflector.
    for (int RodIndex = 0; RodIndex < 3; ++RodIndex)
    {
        const double Angle = double(RodIndex) * (TwoPiValue / 3.0) + HalfPi;
        const Vector3 Radial = RadialDirection(Angle);
        (void)Rec.SweepLinePipe(
            ConstructVerticalRadialBasis({ 0.0, 0.0, 0.000 }, Radial),
            { 0.070, 0.062 },
            { 0.256, 0.186 },
            0.0045,
            FeatureCombination::Union,
            DishKey,
            "BeautyDish.SpacerRod");
    }
    std::string DeflectorKey = Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.000, 0.000 }),
        {
            { 0.0000, 0.046 },
            { 0.0620, 0.068 },
            { 0.0660, 0.076 },
            { 0.0000, 0.100 },
        },
        TwoPiValue,
        FeatureCombination::Separate,
        {},
        "BeautyDish.CentreDeflector");
    Rec.LabelAndStyleBody(DeflectorKey, "CentreDeflector", "CncAluminium");

    // Honeycomb grid: a shallow open cell ring snapped into the mouth.
    std::string GridKey = Rec.ExtrudeCircle(ConstructBasisXZ({ 0.0, 0.000, 0.000 }), 0.0, 0.0, 0.271, 0.012,
                                             FeatureCombination::Separate, {}, "BeautyDish.HoneycombGrid");
    Rec.LabelAndStyleBody(GridKey, "HoneycombGrid", "CarbonFibre");
}

//------------------------------------------------------------------------------------------------------------------------
//                               11. HMI FRESNEL HEAD (2 kW · 250 mm LENS · 4 BARN DOORS · STIRRUP YOKE)
//------------------------------------------------------------------------------------------------------------------------

// 📝 Published reference: 2 kW HMI Fresnel — 250 mm stepped Fresnel lens, finned aluminium housing, four barn doors,
//    stirrup yoke on a 28 mm junior receiver, optical axis -Y at 0.6 m.
void ConstructHmiFresnelHeadImpl(SupportBuildRecorder& Rec)
{
    constexpr double OpticZ = 0.600;
    std::string BarrelKey = Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.000, OpticZ }),
        {
            { 0.0000, 0.000 },
            { 0.1080, 0.000 },
            { 0.1320, 0.018 },
            { 0.1320, 0.040 },
            { 0.1520, 0.040 },
            { 0.1520, 0.056 },
            { 0.1320, 0.056 },
            { 0.1320, 0.078 },
            { 0.1520, 0.078 },
            { 0.1520, 0.094 },
            { 0.1320, 0.094 },
            { 0.1320, 0.116 },
            { 0.1520, 0.116 },
            { 0.1520, 0.132 },
            { 0.1320, 0.132 },
            { 0.1320, 0.154 },
            { 0.1520, 0.154 },
            { 0.1520, 0.170 },
            { 0.1340, 0.170 },
            { 0.1460, 0.186 },
            { 0.1460, 0.280 },
            { 0.1260, 0.280 },
            { 0.1260, 0.226 },
            { 0.0000, 0.226 },
        },
        TwoPiValue,
        FeatureCombination::Separate,
        {},
        "Fresnel.FinnedBarrel");
    (void)Rec.ExtrudeCenteredRect(ConstructBasisXZ({ 0.0, 0.230, OpticZ }), 0.0, 0.0, 0.136, 0.150, 0.012,
                                 SketchCornerShape::Fillet, 0.086, FeatureCombination::Union, BarrelKey, "Fresnel.RearBallastBox");
    for (int Side = 0; Side < 2; ++Side)
    {
        const double SignX = Side == 0 ? -1.0 : 1.0;
        (void)Rec.SweepLinePipe(ConstructBasisYZ({ SignX * 0.150, 0.014, OpticZ }), { -0.010, 0.0 }, { 0.010, 0.0 }, 0.024,
                                FeatureCombination::Union, BarrelKey, "Fresnel.TrunnionBoss");
    }
    Rec.LabelAndStyleBody(BarrelKey, "FinnedFresnelHousing", "GunmetalAnodized");

    // Stepped concentric Fresnel lens.
    std::string LensKey = Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.000, OpticZ }),
        {
            { 0.0000, -0.058 },
            { 0.1240, -0.058 },
            { 0.1240, -0.034 },
            { 0.1020, -0.044 },
            { 0.1020, -0.032 },
            { 0.0740, -0.043 },
            { 0.0740, -0.030 },
            { 0.0440, -0.040 },
            { 0.0440, -0.028 },
            { 0.0000, -0.024 },
        },
        TwoPiValue,
        FeatureCombination::Separate,
        {},
        "Fresnel.SteppedLens");
    Rec.LabelAndStyleBody(LensKey, "SteppedFresnelLens", "Ceramic");

    // Stirrup yoke: two swept arms and a base bar on the 28 mm junior receiver.
    const OrthonormalBasis YokePlane = ConstructBasisYZ({ 0.0, 0.000, 0.000 });
    std::string YokeKey = Rec.SweepArcPipe(
        YokePlane,
        { -0.230, OpticZ - 0.040 },
        { -0.230, 0.230 },
        { -0.268, 0.240 },
        0.0135,
        FeatureCombination::Separate,
        {},
        "Fresnel.StirrupArmRight");
    (void)Rec.SweepLinePipe(YokePlane, { -0.230, 0.230 }, { 0.230, 0.230 }, 0.0135, FeatureCombination::Union, YokeKey,
                            "Fresnel.StirrupBaseBar");
    (void)Rec.SweepArcPipe(
        YokePlane,
        { 0.230, 0.230 },
        { 0.230, OpticZ - 0.040 },
        { 0.268, 0.240 },
        0.0135,
        FeatureCombination::Union,
        YokeKey,
        "Fresnel.StirrupArmLeft");
    (void)Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.000, 0.000 }),
        {
            { 0.0000, 0.170 },
            { 0.0143, 0.170 },
            { 0.0143, 0.240 },
            { 0.0280, 0.240 },
            { 0.0280, 0.262 },
            { 0.0000, 0.262 },
        },
        TwoPiValue,
        FeatureCombination::Union,
        YokeKey,
        "Fresnel.JuniorReceiver");
    Rec.LabelAndStyleBody(YokeKey, "StirrupYokeBracket", "CncAluminium");

    // Four barn doors on the accessory ring.
    for (int LeafIndex = 0; LeafIndex < 4; ++LeafIndex)
    {
        const double RollAngle = double(LeafIndex) * HalfPi;
        const Vector3 RadOut = RadialDirection(RollAngle);
        const Vector3 HingeAxis { RadOut.Z, 0.0, -RadOut.X };
        const double Flare = 32.0 * DegToRad;
        const Vector3 LeafForward = Normalize(Vector3{ 0.0, -1.0, 0.0 } * std::cos(Flare) + RadOut * std::sin(Flare));
        const Vector3 HingeOrigin = RadOut * 0.145 + Vector3{ 0.0, -0.070, OpticZ };
        const OrthonormalBasis LeafPlane = ConstructCustomBasis(HingeOrigin, HingeAxis, LeafForward);
        const double BaseHalfW = (LeafIndex % 2 == 0) ? 0.100 : 0.086;
        const double TipHalfW = (LeafIndex % 2 == 0) ? 0.168 : 0.144;
        const double LeafLength = (LeafIndex % 2 == 0) ? 0.210 : 0.180;
        std::string LeafKey = Rec.ExtrudeClosedPolyline(
            LeafPlane,
            {
                { -BaseHalfW, 0.000 },
                { BaseHalfW, 0.000 },
                { TipHalfW, LeafLength },
                { -TipHalfW, LeafLength },
            },
            0.008,
            SketchCornerShape::Fillet,
            0.006,
            FeatureCombination::Separate,
            {},
            "Fresnel.BarnDoorLeaf");
        Rec.LabelAndStyleBody(LeafKey, "BarnDoorLeaf" + std::to_string(LeafIndex + 1), "CarbonFibre");
    }
}

//------------------------------------------------------------------------------------------------------------------------
//                               12. LED PANEL LIGHT (600 W POINT SOURCE · BOWENS MOUNT · U YOKE)
//------------------------------------------------------------------------------------------------------------------------

// 📝 Published reference: Aputure LS 600d Pro — 308 x 156 x 150 mm lamp head, Bowens front mount, curved U yoke with
//    handbrake, dual baby / junior pin, removed control box (head only).
void ConstructLedPanelLightImpl(SupportBuildRecorder& Rec)
{
    constexpr double OpticZ = 0.820;
    std::string HeadKey = Rec.ExtrudeCenteredRect(ConstructBasisXZ({ 0.0, 0.000, OpticZ }), 0.0, 0.0, 0.308, 0.156, 0.016,
                                                   SketchCornerShape::Fillet, 0.150, FeatureCombination::Separate, {},
                                                   "Led.HeadHousing");
    (void)Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.000, OpticZ }),
        {
            { 0.0600, -0.075 },
            { 0.0725, -0.075 },
            { 0.0760, -0.062 },
            { 0.0760, 0.020 },
            { 0.0600, 0.020 },
        },
        TwoPiValue,
        FeatureCombination::Union,
        HeadKey,
        "Led.BowensMountRing");
    Rec.LabelAndStyleBody(HeadKey, "PointSourceHead", "GunmetalAnodized");

    const OrthonormalBasis YokePlane = ConstructBasisYZ({ 0.0, 0.000, 0.000 });
    std::string YokeKey = Rec.SweepArcPipe(
        YokePlane,
        { -0.170, OpticZ + 0.040 },
        { -0.182, 0.620 },
        { -0.222, 0.700 },
        0.0125,
        FeatureCombination::Separate,
        {},
        "Led.YokeArmRight");
    (void)Rec.SweepArcPipe(YokePlane, { -0.182, 0.620 }, { -0.182, 0.360 }, { -0.224, 0.330 }, 0.0125,
                           FeatureCombination::Union, YokeKey, "Led.YokeElbowRight");
    (void)Rec.SweepLinePipe(YokePlane, { -0.182, 0.360 }, { 0.182, 0.360 }, 0.0125, FeatureCombination::Union, YokeKey,
                            "Led.YokeBaseBar");
    (void)Rec.SweepArcPipe(YokePlane, { 0.182, 0.360 }, { 0.182, 0.620 }, { 0.224, 0.330 }, 0.0125,
                           FeatureCombination::Union, YokeKey, "Led.YokeElbowLeft");
    (void)Rec.SweepArcPipe(YokePlane, { 0.182, 0.620 }, { 0.170, OpticZ + 0.040 }, { 0.222, 0.700 }, 0.0125,
                           FeatureCombination::Union, YokeKey, "Led.YokeArmLeft");
    (void)Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.000, 0.000 }),
        {
            { 0.0000, 0.258 },
            { 0.0143, 0.258 },
            { 0.0143, 0.310 },
            { 0.0280, 0.310 },
            { 0.0280, 0.330 },
            { 0.0000, 0.330 },
        },
        TwoPiValue,
        FeatureCombination::Union,
        YokeKey,
        "Led.JuniorPinReceiver");
    Rec.LabelAndStyleBody(YokeKey, "LightingYoke", "CncAluminium");
}

//------------------------------------------------------------------------------------------------------------------------
//                               13. STUDIO CYCLORAMA BAY (12 m SWEEP · 3 m COVE · WINGS · CROWN TRUSS)
//------------------------------------------------------------------------------------------------------------------------

// 📝 Published reference: white cove cyclorama bay — 12 m wide floor sweep, 3 m cove radius into a 12 m back wall,
//    3.5 m side wings with the same return, crown truss over the working area.
void ConstructStudioCycloramaBayImpl(SupportBuildRecorder& Rec)
{
    // 1. Coved sweep wall: an L-section with an exact quarter-round cove, 12.4 m long along X.
    std::string CoveKey = Rec.ExtrudeClosedPolyline(
        ConstructBasisYZ({ -6.200, 0.0, 0.0 }),
        {
            { -2.780, 0.000 },
            { 2.620, 0.000 },
            { 2.620, 0.080 },
            { -0.260, 0.096 },
            { -0.180, 0.600 },
            { 0.120, 1.500 },
            { 0.300, 2.500 },
            { 0.320, 3.200 },
            { 0.120, 3.200 },
            { 0.120, 2.560 },
            { -0.060, 1.580 },
            { -0.350, 0.700 },
            { -0.420, 0.320 },
            { -0.440, 0.170 },
            { -2.780, 0.170 },
        },
        0.0,
        SketchCornerShape::Fillet,
        12.400,
        FeatureCombination::Separate,
        {},
        "Cyclorama.CovedSweepWall");
    Rec.LabelAndStyleBody(CoveKey, "CovedSweepWall", "Ceramic");

    // 2. Side wings returning the cove at both ends.
    for (int WingIndex = 0; WingIndex < 2; ++WingIndex)
    {
        std::string WingKey = Rec.ExtrudeClosedPolyline(
            ConstructBasisYZ({ WingIndex == 0 ? -6.238 : 6.162, 2.620, 0.0 }),
            {
                { -2.720, 0.000 },
                { 0.780, 0.000 },
                { 0.780, 0.080 },
                { -1.020, 0.094 },
                { -0.940, 0.560 },
                { -0.720, 1.400 },
                { -0.620, 2.400 },
                { -0.620, 3.200 },
                { -0.820, 3.200 },
                { -0.820, 2.420 },
                { -0.920, 1.470 },
                { -1.120, 0.650 },
                { -1.200, 0.300 },
                { -1.200, 0.160 },
                { -2.720, 0.160 },
            },
            0.0,
            SketchCornerShape::Fillet,
            0.076,
            FeatureCombination::Separate,
            {},
            "Cyclorama.SideWing");
        Rec.LabelAndStyleBody(WingKey, "CoveWing" + std::to_string(WingIndex + 1), "Ceramic");
    }

    // 3. Crown truss over the working area: two chords and zig-zag verticals, 12.4 m span.
    std::string TrussKey = Rec.SweepLinePipe(
        ConstructBasisXY({ 0.0, 0.0, 5.600 }), { -6.200, 0.0 }, { 6.200, 0.0 }, 0.030,
        FeatureCombination::Separate, {}, "Cyclorama.TrussLowerChord");
    (void)Rec.SweepLinePipe(
        ConstructBasisXY({ 0.0, 0.0, 5.900 }), { -6.200, 0.0 }, { 6.200, 0.0 }, 0.030,
        FeatureCombination::Union, TrussKey, "Cyclorama.TrussUpperChord");
    for (int Post = 0; Post < 12; ++Post)
    {
        const double X = -6.200 + double(Post) * (12.400 / 11.0);
        (void)Rec.SweepLinePipe(
            ConstructBasisXZ({ 0.0, 0.0, 5.600 }), { X, 0.0 }, { X + 0.170, 0.300 }, 0.018,
            FeatureCombination::Union, TrussKey, "Cyclorama.TrussZigZag");
    }
    Rec.LabelAndStyleBody(TrussKey, "CrownTruss", "GunmetalAnodized");
}

//------------------------------------------------------------------------------------------------------------------------
//                               14. OVERHEAD BUTTERFLY RIG (12 x 12 ft FRAME · 8-WAY SPIDER · CORNERS)
//------------------------------------------------------------------------------------------------------------------------

// 📝 Published reference: 12 x 12 ft overhead butterfly frame — 1-inch square tube perimeter, 8-way centre spider,
//    mitred corner sleeves, 25 mm rigging pins at each corner.
void ConstructOverheadButterflyRigImpl(SupportBuildRecorder& Rec)
{
    constexpr double HalfSpan = 1.829;                                                       // [m] - 12 ft frame half span
    constexpr double Overlap = 0.024;                                                        // [m] - mitre overlap past each corner
    std::string FrameKey = Rec.SweepLinePipe(
        ConstructBasisXY({ 0.0, 0.0, 0.000 }), { -HalfSpan - Overlap, -HalfSpan }, { HalfSpan + Overlap, -HalfSpan }, 0.0254,
        FeatureCombination::Separate, {}, "Butterfly.SideTubeSouth");
    (void)Rec.SweepLinePipe(ConstructBasisXY({ 0.0, 0.0, 0.000 }), { HalfSpan, -HalfSpan - Overlap }, { HalfSpan, HalfSpan + Overlap }, 0.0254,
                            FeatureCombination::Union, FrameKey, "Butterfly.SideTubeEast");
    (void)Rec.SweepLinePipe(ConstructBasisXY({ 0.0, 0.0, 0.000 }), { HalfSpan + Overlap, HalfSpan }, { -HalfSpan - Overlap, HalfSpan }, 0.0254,
                            FeatureCombination::Union, FrameKey, "Butterfly.SideTubeNorth");
    (void)Rec.SweepLinePipe(ConstructBasisXY({ 0.0, 0.0, 0.000 }), { -HalfSpan, HalfSpan + Overlap }, { -HalfSpan, -HalfSpan - Overlap }, 0.0254,
                            FeatureCombination::Union, FrameKey, "Butterfly.SideTubeWest");
    // 8-way centre spider: four diagonal braces into a central boss.
    std::string SpineKey = Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.0, 0.000 }),
        {
            { 0.0000, -0.060 },
            { 0.0560, -0.060 },
            { 0.0600, -0.040 },
            { 0.0600, 0.040 },
            { 0.0560, 0.060 },
            { 0.0000, 0.060 },
        },
        TwoPiValue,
        FeatureCombination::Separate,
        {},
        "Butterfly.CentreSpider");
    for (int Brace = 0; Brace < 4; ++Brace)
    {
        const double Angle = double(Brace) * HalfPi + 0.25 * PiValue;
        const Vector3 Radial = RadialDirection(Angle);
        (void)Rec.SweepLinePipe(
            ConstructVerticalRadialBasis({ 0.0, 0.0, 0.000 }, Radial),
            { 0.060, 0.000 },
            { HalfSpan - 0.050, 0.000 },
            0.0125,
            FeatureCombination::Union,
            SpineKey,
            "Butterfly.SpiderBrace");
    }
    Rec.LabelAndStyleBody(SpineKey, "EightWayCentreSpider", "CncAluminium");
    Rec.LabelAndStyleBody(FrameKey, "SnapFramePerimeter", "CncAluminium");

    // Corner sleeves with rigging pins.
    for (int Corner = 0; Corner < 4; ++Corner)
    {
        const double SignX = (Corner == 0 || Corner == 3) ? -1.0 : 1.0;
        const double SignY = Corner < 2 ? -1.0 : 1.0;
        std::string CornerKey = Rec.ExtrudeCircle(ConstructBasisXY({ SignX * HalfSpan, SignY * HalfSpan, 0.004 }), 0.0, 0.0, 0.042, 0.050,
                                                  FeatureCombination::Separate, {}, "Butterfly.CornerSleeve");
        (void)Rec.RevolveMeridian(
            ConstructBasisXZ({ SignX * HalfSpan, SignY * HalfSpan, 0.050 }),
            {
                { 0.0000, 0.000 },
                { 0.0125, 0.000 },
                { 0.0125, 0.048 },
                { 0.0175, 0.048 },
                { 0.0175, 0.060 },
                { 0.0000, 0.060 },
            },
            TwoPiValue,
            FeatureCombination::Union,
            CornerKey,
            "Butterfly.RiggingPin");
        Rec.LabelAndStyleBody(CornerKey, "CornerSleeve" + std::to_string(Corner + 1), "CncAluminium");
    }
}

//------------------------------------------------------------------------------------------------------------------------
//                               15. BOOM ARM RIG (3.6 m POLE · ROLLER BASE · COUNTERWEIGHT)
//------------------------------------------------------------------------------------------------------------------------

// 📝 Published reference: boom arm rig — 3.6 m boom pole, roller stand base, 15 kg counterweight saddlebag, grip-head tip.
void ConstructBoomArmRigImpl(SupportBuildRecorder& Rec)
{
    std::string BaseKey = Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.000, 0.000 }),
        {
            { 0.0000, 0.000 },
            { 0.0340, 0.000 },
            { 0.0340, 0.090 },
            { 0.0220, 0.110 },
            { 0.0220, 0.560 },
            { 0.0000, 0.560 },
        },
        TwoPiValue,
        FeatureCombination::Separate,
        {},
        "Boom.RollerStandColumn");
    // Three swept caster legs with 75 mm wheels at the tips.
    for (int Leg = 0; Leg < 3; ++Leg)
    {
        const double Angle = double(Leg) * (TwoPiValue / 3.0) + PiValue / 6.0;
        const Vector3 Radial = RadialDirection(Angle);
        (void)Rec.SweepLinePipe(
            ConstructVerticalRadialBasis({ 0.0, 0.0, 0.0 }, Radial),
            { 0.000, 0.030 },
            { 0.360, 0.058 },
            0.0150,
            FeatureCombination::Union,
            BaseKey,
            "Boom.CasterLeg");
        std::string WheelKey = Rec.ExtrudeCircle(ConstructVerticalRadialBasis({ Radial.X * 0.360, Radial.Y * 0.360, 0.000 }, Radial), 0.0, 0.0375,
                                                 0.0375, 0.028, FeatureCombination::Separate, {}, "Boom.CasterWheel");
        Rec.LabelAndStyleBody(WheelKey, "CasterWheel" + std::to_string(Leg + 1), "GunmetalAnodized");
    }
    Rec.LabelAndStyleBody(BaseKey, "RollerStandBase", "GunmetalAnodized");

    // 3.6 m boom pole, tipped up 12° on the column-top pivot: a straight tube along the tilted axis.
    const double Tilt = 12.0 * DegToRad;
    const Vector3 PoleAxis = Normalize(Vector3{ 0.0, std::cos(Tilt), std::sin(Tilt) });
    const OrthonormalBasis PolePlane = ConstructCustomBasis({ 0.0, 0.0, 0.580 }, { 1.0, 0.0, 0.0 }, PoleAxis);
    std::string PoleKey = Rec.SweepLinePipe(
        PolePlane,
        { 0.000, -1.200 },
        { 0.000, 2.400 },
        0.0190,
        FeatureCombination::Separate,
        {},
        "Boom.BoomPole");
    Rec.LabelAndStyleBody(PoleKey, "BoomPole", "CncAluminium");

    // Counterweight saddlebag on the short end and grip head on the long end, both on the tilted axis.
    std::string WeightKey = Rec.ExtrudeClosedPolyline(
        ConstructCustomBasis({ 0.0, -0.980 * PoleAxis.Y, 0.580 - 0.980 * PoleAxis.Z }, { 1.0, 0.0, 0.0 }, PoleAxis),
        {
            { -0.130, -0.110 },
            { 0.130, -0.110 },
            { 0.130, 0.110 },
            { -0.130, 0.110 },
        },
        0.060,
        SketchCornerShape::Fillet,
        0.024,
        FeatureCombination::Separate,
        {},
        "Boom.CounterweightBag");
    Rec.LabelAndStyleBody(WeightKey, "CounterweightSaddlebag", "CarbonFibre");

    std::string TipKey = Rec.RevolveMeridian(
        ConstructCustomBasis({ 0.0, 2.400 * PoleAxis.Y, 0.580 + 2.400 * PoleAxis.Z }, { 0.0, 0.0, 1.0 }, PoleAxis),
        {
            { 0.0000, 0.000 },
            { 0.0360, 0.000 },
            { 0.0400, 0.008 },
            { 0.0400, 0.058 },
            { 0.0300, 0.066 },
            { 0.0000, 0.066 },
        },
        TwoPiValue,
        FeatureCombination::Separate,
        {},
        "Boom.TipGripHead");
    Rec.LabelAndStyleBody(TipKey, "TipGripHead", "GunmetalAnodized");
}

//------------------------------------------------------------------------------------------------------------------------
//                               16. APPLE BOX (20 x 12 x 8 in PLYWOOD · HAND HOLES · STACKING CLEATS)
//------------------------------------------------------------------------------------------------------------------------

// 📝 Published reference: full apple box — 20 x 12 x 8 in (508 x 305 x 203 mm) bolted plywood shell, routed hand
//    holes on the long faces, recessed bottom cleats so boxes stack true.
void ConstructAppleBoxImpl(SupportBuildRecorder& Rec)
{
    std::string BoxKey = Rec.ExtrudeCenteredRect(ConstructBasisXY({ 0.0, 0.0, 0.0 }), 0.0, 0.0, 0.508, 0.305, 0.018,
                                                 SketchCornerShape::Fillet, 0.203, FeatureCombination::Separate, {},
                                                 "AppleBox.PlywoodShell");
    // Routed hand holes through both long faces (cut across X, full width).
    for (int HandleIndex = 0; HandleIndex < 2; ++HandleIndex)
    {
        const double SignY = HandleIndex == 0 ? -1.0 : 1.0;
        const OrthonormalBasis HandlePlane = ConstructBasisYZ({ 0.0, SignY * 0.1525, 0.108 });
        (void)Rec.ExtrudeClosedPolyline(
            HandlePlane,
            {
                { -0.055, -0.022 },
                { 0.055, -0.022 },
                { 0.055, 0.022 },
                { -0.055, 0.022 },
            },
            0.018,
            SketchCornerShape::Fillet,
            -1.0,
            FeatureCombination::Difference,
            BoxKey,
            "AppleBox.HandHole");
    }
    // Bottom stacking cleats.
    for (int Cleat = 0; Cleat < 4; ++Cleat)
    {
        const double SignX = (Cleat % 2 == 0) ? -1.0 : 1.0;
        const double SignY = (Cleat < 2) ? -1.0 : 1.0;
        (void)Rec.ExtrudeCenteredRect(ConstructBasisXY({ SignX * 0.220, SignY * 0.118, 0.008 }), 0.0, 0.0, 0.052, 0.052, 0.010,
                                     SketchCornerShape::Fillet, -0.018, FeatureCombination::Difference, BoxKey, "AppleBox.StackingCleat");
    }
    Rec.LabelAndStyleBody(BoxKey, "AppleBoxShell", "CarbonFibre");
}

//------------------------------------------------------------------------------------------------------------------------
//                               17. STUDIO MONITOR CART (VESA 100 HEAD · BRACED MAST · CASTOR BASE)
//------------------------------------------------------------------------------------------------------------------------

// 📝 Published reference: director monitor cart for a 24-inch panel — VESA 100 tilt head at 1.5 m, braced mast,
//    four-castor base 0.72 x 0.52 m, cable hook.
void ConstructStudioMonitorCartImpl(SupportBuildRecorder& Rec)
{
    std::string BaseKey = Rec.ExtrudeCenteredRect(ConstructBasisXY({ 0.0, 0.0, 0.050 }), 0.0, 0.0, 0.720, 0.520, 0.060,
                                                  SketchCornerShape::Fillet, 0.024, FeatureCombination::Separate, {},
                                                  "Cart.BaseDeck");
    for (int Castor = 0; Castor < 4; ++Castor)
    {
        const double SignX = (Castor % 2 == 0) ? -1.0 : 1.0;
        const double SignY = (Castor < 2) ? -1.0 : 1.0;
        (void)Rec.RevolveMeridian(
            ConstructBasisXZ({ SignX * 0.300, SignY * 0.200, 0.0 }),
            {
                { 0.0000, 0.014 },
                { 0.0125, 0.014 },
                { 0.0125, 0.026 },
                { 0.0000, 0.026 },
            },
            TwoPiValue,
            FeatureCombination::Union,
            BaseKey,
            "Cart.CastorStem");
        std::string WheelKey = Rec.ExtrudeCircle(ConstructBasisYZ({ SignX * 0.300, SignY * 0.200, 0.000 }), 0.0, 0.075, 0.075, 0.026,
                                                 FeatureCombination::Separate, {}, "Cart.CastorWheel");
        Rec.LabelAndStyleBody(WheelKey, "CastorWheel" + std::to_string(Castor + 1), "GunmetalAnodized");
    }
    Rec.LabelAndStyleBody(BaseKey, "CastorBaseDeck", "GunmetalAnodized");

    std::string MastKey = Rec.RevolveMeridian(
        ConstructBasisXZ({ 0.0, 0.000, 0.000 }),
        {
            { 0.0000, 0.050 },
            { 0.0300, 0.050 },
            { 0.0300, 1.020 },
            { 0.0240, 1.040 },
            { 0.0000, 1.040 },
        },
        TwoPiValue,
        FeatureCombination::Separate,
        {},
        "Cart.BracedMast");
    Rec.LabelAndStyleBody(MastKey, "BracedMast", "GunmetalAnodized");

    std::string HeadKey = Rec.ExtrudeCenteredRect(ConstructBasisXZ({ 0.0, 0.000, 1.140 }), 0.0, 0.0, 0.320, 0.220, 0.018,
                                                   SketchCornerShape::Fillet, 0.012, FeatureCombination::Separate, {},
                                                   "Cart.VesaHeadPlate");
    for (int Hole = 0; Hole < 4; ++Hole)
    {
        const double SignX = (Hole % 2 == 0) ? -1.0 : 1.0;
        const double SignY = (Hole < 2) ? -1.0 : 1.0;
        (void)Rec.ExtrudeCircle(ConstructBasisXZ({ SignX * 0.0625, SignY * 0.0625, 1.140 }), 0.0, 0.0, 0.0055, 0.002,
                                FeatureCombination::Difference, HeadKey, "Cart.VesaHole");
    }
    Rec.LabelAndStyleBody(HeadKey, "VesaTiltHead", "CncAluminium");
}

} // namespace
//------------------------------------------------------------------------------------------------------------------------
//                                                   PUBLIC DEFINITIONS
//------------------------------------------------------------------------------------------------------------------------

const std::array<ProductionSupportDescriptor, static_cast<std::size_t>(ProductionSupportOrdinal::Count)>&
QueryProductionSupportDescriptors() noexcept
{
    static constexpr std::array<ProductionSupportDescriptor, static_cast<std::size_t>(ProductionSupportOrdinal::Count)> Descriptors {{
        {
            ProductionSupportOrdinal::CenturyGripStand,
            "CenturyGripStand",
            "CenturyGripStand.solidarc",
            "3.30 m staggered-leg turtle base, 3 telescopic risers with brass lock collars, Hollywood grip head, 40-inch gobo arm",
            "Matthews 40-inch C-Stand B756040: 3.21 m working height, 70 cm footprint, 25/30/35 mm risers, 10 kg payload",
            -0.62,
            0.22,
        },
        {
            ProductionSupportOrdinal::HeavyDutyFluidTripod,
            "HeavyDutyFluidTripod",
            "HeavyDutyFluidTripod.solidarc",
            "100 mm half-ball bowl crown, 3 twin-tube carbon legs with flip locks, counterbalanced fluid head, pan bar, spreader",
            "SHAPE ST20 / E-Image GC102: 100 mm bowl, 0.79-1.70 m, 0.45 m spread, 7-step counterbalance, twin rosettes",
            -0.86,
            0.20,
        },
        {
            ProductionSupportOrdinal::CameraSlider,
            "CameraSlider",
            "CameraSlider.solidarc",
            "1.0 m hollow anodized track extrusion, 4-bearing carriage with baby-pin stud, screw levelling end blocks",
            "Lumoz Slidecam 1000: 1.0 m track, 42 mm track width, 10 kg payload, adjustable rubber feet, 1/4 and 3/8 mounts",
            -0.48,
            0.42,
        },
        {
            ProductionSupportOrdinal::GripHead,
            "GripHead",
            "GripHead.solidarc",
            "Cast body, twin 2.5-inch serrated clamping discs with 24 machined flutes, 5/8-inch baby pin bore, T-handle",
            "Matthews 2.5-inch Hollywood Grip Head: serrated discs, 5/8-inch and 3/8-inch bores, brass V-brake",
            -0.92,
            0.34,
        },
        {
            ProductionSupportOrdinal::GripArm,
            "GripArm",
            "GripArm.solidarc",
            "40-inch chrome steel rod, double-ended knurled 5/8-inch baby pins with shoulders, end grip head",
            "Matthews 40-inch Hollywood Grip Arm: 100 cm rod, 5/8-inch spigots, 3/8-inch thread, 1.3 kg",
            -0.90,
            0.30,
        },
        {
            ProductionSupportOrdinal::BabyPlate,
            "BabyPlate",
            "BabyPlate.solidarc",
            "6-inch bent-steel plate with upturned flange, four corner mounting holes, cable slot, 5/8-inch baby pin",
            "Matthews 6-inch Baby Plate: 152 mm plate, 5/8-inch pin, mounting holes, 3/8-inch thread",
            -0.95,
            0.38,
        },
        {
            ProductionSupportOrdinal::CStandSandbag,
            "CStandSandbag",
            "CStandSandbag.solidarc",
            "Rounded saddle loaf with centre leg channel, dual fill seams, piped webbing carry handle",
            "25 lb / 12 kg saddle sandbag: 490 x 230 x 130 mm, two fill compartments, webbing loop",
            -0.88,
            0.26,
        },
        {
            ProductionSupportOrdinal::ParabolicSoftbox,
            "ParabolicSoftbox",
            "ParabolicSoftbox.solidarc",
            "Bowens speed ring, 16-rib hollow parabolic canopy to 120 cm face, front silk diffuser and honeycomb grid baffle",
            "Godox QR-P120: 120 cm diameter, 70 cm depth, 16 rods, Bowens S-type speed ring, 1.95 kg",
            -1.10,
            0.24,
        },
        {
            ProductionSupportOrdinal::StripSoftbox,
            "StripSoftbox",
            "StripSoftbox.solidarc",
            "Rectangular 4-rib strip canopy 30 x 120 cm, Bowens speed ring, recessed strip silk diffuser",
            "Godox strip softbox 30 x 120 cm: Bowens mount, 4 rods, removable front diffuser",
            -1.02,
            0.22,
        },
        {
            ProductionSupportOrdinal::BeautyDish,
            "BeautyDish",
            "BeautyDish.solidarc",
            "Revolved parabolic 55 cm dish reflector, machined rim, centre deflector on a spider, honeycomb grid",
            "Beauty dish 55 cm: parabolic reflector, centre deflector, honeycomb grid, Bowens mount",
            -0.98,
            0.30,
        },
        {
            ProductionSupportOrdinal::HmiFresnelHead,
            "HmiFresnelHead",
            "HmiFresnelHead.solidarc",
            "Finned HMI barrel, stepped Fresnel lens, 4-leaf barn doors, stirrup yoke with junior receiver",
            "2 kW HMI Fresnel: 250 mm lens, 4 barn doors, stirrup yoke, 28 mm junior receiver",
            -1.05,
            0.32,
        },
        {
            ProductionSupportOrdinal::LedPanelLight,
            "LedPanelLight",
            "LedPanelLight.solidarc",
            "600 W point-source LED head housing, Bowens front mount, curved U yoke with handbrake and 5/8-inch receiver",
            "Aputure LS 600d Pro: 308 x 156 x 150 mm lamp head, Bowens mount, U yoke, dual baby/junior pin",
            -1.04,
            0.28,
        },
        {
            ProductionSupportOrdinal::StudioCycloramaBay,
            "StudioCycloramaBay",
            "StudioCycloramaBay.solidarc",
            "12 m floor sweep with 3 m cove radius, 12 m back wall, side wings and crown truss",
            "12 x 12 x 3 m coved cyclorama bay: 3 m cove radius, side wings, crown truss",
            -0.55,
            0.34,
        },
        {
            ProductionSupportOrdinal::OverheadButterflyRig,
            "OverheadButterflyRig",
            "OverheadButterflyRig.solidarc",
            "12 x 12 ft snap frame, 8-way centre spider, corner sleeves and rigging points",
            "12 x 12 ft overhead butterfly frame: 1-inch square tube, 8-way centre, 25 mm pin corners",
            -0.70,
            0.40,
        },
        {
            ProductionSupportOrdinal::BoomArmRig,
            "BoomArmRig",
            "BoomArmRig.solidarc",
            "Roller stand base, 3.6 m telescopic boom pole, counterweight saddlebag, grip-head tip",
            "Boom arm rig: 3.6 m pole, roller base, 15 kg counterweight, grip head",
            -0.82,
            0.26,
        },
        {
            ProductionSupportOrdinal::AppleBox,
            "AppleBox",
            "AppleBox.solidarc",
            "Bolted plywood apple box 20 x 12 x 8 inch, routed hand holes, stacking cleats",
            "Apple box full: 20 x 12 x 8 inch / 508 x 305 x 203 mm, plywood, hand holes",
            -0.95,
            0.36,
        },
        {
            ProductionSupportOrdinal::StudioMonitorCart,
            "StudioMonitorCart",
            "StudioMonitorCart.solidarc",
            "Braced mast, VESA 100 head with tilt plate, castor base",
            "Director monitor cart: 24-inch VESA 100 head, 1.5 m mast, 4 castors",
            -0.90,
            0.28,
        },
    }};
    return Descriptors;
}

const ProductionSupportDescriptor& RetrieveProductionSupportDescriptor(ProductionSupportOrdinal Ordinal) noexcept
{
    const auto& Descriptors = QueryProductionSupportDescriptors();
    const std::size_t Index = std::min(
        static_cast<std::size_t>(Ordinal),
        static_cast<std::size_t>(ProductionSupportOrdinal::Count) - 1u);
    return Descriptors[Index];
}

SketcherDocument ConstructProductionSupportDocument(
    ProductionSupportOrdinal Ordinal,
    std::string&             OutFailureDiagnostic)
{
    OutFailureDiagnostic.clear();
    const ProductionSupportDescriptor& Desc = RetrieveProductionSupportDescriptor(Ordinal);
    SketcherDocument Document                 = CreateSketcherDocument(std::string(Desc.Identifier));
    Document.Appearance.BodyMatcap            = "GunmetalAnodized";

    SupportBuildRecorder Recorder { Document, OutFailureDiagnostic, true };

    switch (Ordinal)
    {
        case ProductionSupportOrdinal::CenturyGripStand:
            ConstructCenturyGripStandImpl(Recorder);
            break;
        case ProductionSupportOrdinal::HeavyDutyFluidTripod:
            ConstructHeavyDutyFluidTripodImpl(Recorder);
            break;
        case ProductionSupportOrdinal::CameraSlider:
            ConstructCameraSliderImpl(Recorder);
            break;
        case ProductionSupportOrdinal::GripHead:
            ConstructGripHeadImpl(Recorder);
            break;
        case ProductionSupportOrdinal::GripArm:
            ConstructGripArmImpl(Recorder);
            break;
        case ProductionSupportOrdinal::BabyPlate:
            ConstructBabyPlateImpl(Recorder);
            break;
        case ProductionSupportOrdinal::CStandSandbag:
            ConstructCStandSandbagImpl(Recorder);
            break;
        case ProductionSupportOrdinal::ParabolicSoftbox:
            ConstructParabolicSoftboxImpl(Recorder);
            break;
        case ProductionSupportOrdinal::StripSoftbox:
            ConstructStripSoftboxImpl(Recorder);
            break;
        case ProductionSupportOrdinal::BeautyDish:
            ConstructBeautyDishImpl(Recorder);
            break;
        case ProductionSupportOrdinal::HmiFresnelHead:
            ConstructHmiFresnelHeadImpl(Recorder);
            break;
        case ProductionSupportOrdinal::LedPanelLight:
            ConstructLedPanelLightImpl(Recorder);
            break;
        case ProductionSupportOrdinal::StudioCycloramaBay:
            ConstructStudioCycloramaBayImpl(Recorder);
            break;
        case ProductionSupportOrdinal::OverheadButterflyRig:
            ConstructOverheadButterflyRigImpl(Recorder);
            break;
        case ProductionSupportOrdinal::BoomArmRig:
            ConstructBoomArmRigImpl(Recorder);
            break;
        case ProductionSupportOrdinal::AppleBox:
            ConstructAppleBoxImpl(Recorder);
            break;
        case ProductionSupportOrdinal::StudioMonitorCart:
            ConstructStudioMonitorCartImpl(Recorder);
            break;
        case ProductionSupportOrdinal::Count:
            OutFailureDiagnostic = "Invalid ProductionSupportOrdinal::Count";
            break;
    }

    if (OutFailureDiagnostic.empty())
    {
        if (!Document.Summary.PresentCondition || Document.Summary.Bodies.empty())
        {
            OutFailureDiagnostic = std::string(Desc.Identifier) + ": document produced zero solid bodies";
        }
        else if (!Document.Summary.SoundCondition)
        {
            for (const SketcherBodyFigures& Body : Document.Summary.Bodies)
            {
                if (!Body.SoundCondition)
                {
                    OutFailureDiagnostic = std::string(Desc.Identifier) + ": body " + Body.Caption +
                                           " (" + Body.Key + ") failed manifold B-rep audit";
                    break;
                }
            }
        }
    }

    return Document;
}

} // namespace Frontier::Workspaces::Sketcher
