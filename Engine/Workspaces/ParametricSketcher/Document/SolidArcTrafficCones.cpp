/*============================================================================================================================================
                                                  SOLIDARCTRAFFICCONES.CPP
============================================================================================================================================*/
// 🧩 FeatureTree-driven cones: clipped feet, mounting bores, relieved bases, rolled shell mouths, retaining flanges, reflectors and chamfers

#include "Engine/Workspaces/ParametricSketcher/Document/SolidArcTrafficCones.h"

#include "Engine/GeometrySpace/Parametric/Sketch/SketchSolver.h"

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
constexpr double InchMetres = 0.0254;
constexpr double FullTurn = 2.0 * std::numbers::pi;

struct BandRecipe
{
    std::string Caption{};
    double LowerZ{};
    double UpperZ{};
    std::string Matcap{};
};

struct ConeBodyKeys
{
    std::string Base{};
    std::string Shell{};
    std::vector<std::string> Bands{};
};

[[nodiscard]] OrthonormalBasis BasisXY(Vector3 Origin) noexcept
{
    OrthonormalBasis Basis{};
    Basis.Origin = Origin;
    Basis.XAxis = { 1.0, 0.0, 0.0 };
    Basis.YAxis = { 0.0, 1.0, 0.0 };
    Basis.ZAxis = { 0.0, 0.0, 1.0 };
    return Basis;
}

[[nodiscard]] OrthonormalBasis BasisXZ(Vector3 Origin) noexcept
{
    OrthonormalBasis Basis{};
    Basis.Origin = Origin;
    Basis.XAxis = { 1.0, 0.0, 0.0 };
    Basis.YAxis = { 0.0, 0.0, 1.0 };
    Basis.ZAxis = { 0.0, -1.0, 0.0 };
    return Basis;
}

[[nodiscard]] std::string ParameterName(const std::string& Prefix, const char* Suffix)
{
    return Prefix + "_" + Suffix;
}

void AddParameter(SketcherDocument& Document, const std::string& Name, double Value,
                  double Low, double High, const std::string& Description)
{
    if (Low > High) std::swap(Low, High);
    if (High - Low < 1.0e-8) High = Low + 1.0e-6;
    Document.Tree.Parameters.push_back({ Name, Value, Low, High, Description });
}

int AddConstraint(SketchModel& Sketch, SketchConstraintCategory Kind, int First, int Second,
                  double Value, const std::string& Label, const std::string& Parameter = {})
{
    const int Index = AppendSketchConstraint(Sketch, Kind, First, Second, -1, Value, Label);
    if (!Parameter.empty()) Sketch.Constraints[static_cast<std::size_t>(Index)].Parameter = Parameter;
    return Index;
}

[[nodiscard]] std::string NextStepLabel(const SketcherDocument& Document, const char* Stem)
{
    return std::string(Stem) + "#" + std::to_string(Document.Tree.Steps.size() + 1u);
}

[[nodiscard]] std::string AddSketchStep(SketcherDocument& Document, SketchModel Sketch,
                                        const OrthonormalBasis& Plane, const std::string& Caption,
                                        FeatureScalar Elevation = {})
{
    FeatureStep Step{};
    Step.Kind = FeatureStepCategory::Sketch;
    Step.Label = NextStepLabel(Document, "Sketch");
    Step.Sketch = std::move(Sketch);
    Step.Plane = Plane;
    Step.Elevation = std::move(Elevation);
    Step.FillCondition = true;
    const std::string Label = Step.Label;
    Document.Captions[Label] = Caption;
    Document.Tree.Steps.push_back(std::move(Step));
    return Label;
}

[[nodiscard]] std::string AddExtrudeStep(SketcherDocument& Document, const std::string& Profile,
                                         FeatureScalar Extent, const std::string& Caption,
                                         FeatureCombination Combination = FeatureCombination::Separate,
                                         FeatureScalar Start = {})
{
    FeatureStep Step{};
    Step.Kind = FeatureStepCategory::Extrude;
    Step.Label = NextStepLabel(Document, "Extrude");
    Step.Profile = Profile;
    Step.Extent = std::move(Extent);
    Step.Start = std::move(Start);
    // Keep tool bodies independent until an explicit native Combine step consumes them.
    Step.Combination = Combination;
    const std::string Label = Step.Label;
    Document.Captions[Label] = Caption;
    Document.Tree.Steps.push_back(std::move(Step));
    return Label;
}

[[nodiscard]] std::string AddCombineStep(SketcherDocument& Document, const std::string& Target,
                                         const std::string& Tool, FeatureCombination Operation,
                                         const std::string& Caption)
{
    FeatureStep Step{};
    Step.Kind = FeatureStepCategory::Combine;
    Step.Label = NextStepLabel(Document, "Combine");
    Step.Target = Target;
    Step.Tool = Tool;
    Step.Combination = Operation;
    const std::string Label = Step.Label;
    Document.Captions[Label] = Caption;
    Document.Tree.Steps.push_back(std::move(Step));
    return Label;
}

[[nodiscard]] std::string AddRevolveStep(SketcherDocument& Document, const std::string& Profile,
                                         const std::string& Caption)
{
    FeatureStep Step{};
    Step.Kind = FeatureStepCategory::Revolve;
    Step.Label = NextStepLabel(Document, "Revolve");
    Step.Profile = Profile;
    Step.Combination = FeatureCombination::Separate;
    Step.AxisIdentifier = -1;
    Step.AxisOrigin = { 0.0, 0.0 };
    Step.AxisDirection = { 0.0, 1.0 };
    Step.Angle = FeatureScalar{ FullTurn };
    const std::string Label = Step.Label;
    Document.Captions[Label] = Caption;
    Document.Tree.Steps.push_back(std::move(Step));
    return Label;
}

[[nodiscard]] SketchModel MakeBaseFootprint(double Width, double Depth, const std::string& Prefix)
{
    SketchModel Sketch{};
    const double Clip = 0.065 * std::min(Width, Depth);
    const int P0 = AppendSketchPoint(Sketch, { -0.5 * Width + Clip, -0.5 * Depth });
    const int P1 = AppendSketchPoint(Sketch, { +0.5 * Width - Clip, -0.5 * Depth });
    const int P2 = AppendSketchPoint(Sketch, { +0.5 * Width, -0.5 * Depth + Clip });
    const int P3 = AppendSketchPoint(Sketch, { +0.5 * Width, +0.5 * Depth - Clip });
    const int P4 = AppendSketchPoint(Sketch, { +0.5 * Width - Clip, +0.5 * Depth });
    const int P5 = AppendSketchPoint(Sketch, { -0.5 * Width + Clip, +0.5 * Depth });
    const int P6 = AppendSketchPoint(Sketch, { -0.5 * Width, +0.5 * Depth - Clip });
    const int P7 = AppendSketchPoint(Sketch, { -0.5 * Width, -0.5 * Depth + Clip });
    const int Centre = AppendSketchPoint(Sketch, { 0.0, 0.0 });
    const int Edge0 = AppendSketchLine(Sketch, P0, P1, 1);
    const int Edge1 = AppendSketchLine(Sketch, P1, P2, 2);
    const int Edge2 = AppendSketchLine(Sketch, P2, P3, 3);
    const int Edge3 = AppendSketchLine(Sketch, P3, P4, 4);
    const int Edge4 = AppendSketchLine(Sketch, P4, P5, 5);
    const int Edge5 = AppendSketchLine(Sketch, P5, P6, 6);
    const int Edge6 = AppendSketchLine(Sketch, P6, P7, 7);
    const int Edge7 = AppendSketchLine(Sketch, P7, P0, 8);
    const int DiagonalA = AppendSketchLine(Sketch, P0, P4, 9, true);
    const int DiagonalB = AppendSketchLine(Sketch, P2, P6, 10, true);

    (void)AppendSketchConstraint(Sketch, SketchConstraintCategory::Fixed, Centre, -1, -1, 0.0, "Footprint centre", 0.0);
    (void)AppendSketchConstraint(Sketch, SketchConstraintCategory::Horizontal, Edge0);
    (void)AppendSketchConstraint(Sketch, SketchConstraintCategory::Horizontal, Edge4);
    (void)AppendSketchConstraint(Sketch, SketchConstraintCategory::Vertical, Edge2);
    (void)AppendSketchConstraint(Sketch, SketchConstraintCategory::Vertical, Edge6);
    (void)AppendSketchConstraint(Sketch, SketchConstraintCategory::EqualLength, Edge0, Edge4, -1, 0.0, "Equal straight runs");
    (void)AppendSketchConstraint(Sketch, SketchConstraintCategory::EqualLength, Edge2, Edge6, -1, 0.0, "Equal side runs");
    for (const int Diagonal : { Edge3, Edge5, Edge7 })
        (void)AppendSketchConstraint(Sketch, SketchConstraintCategory::EqualLength, Edge1, Diagonal, -1, 0.0, "Equal clipped corners");
    (void)AddConstraint(Sketch, SketchConstraintCategory::HorizontalDistance, P6, P2,
                        Width, "Base width", ParameterName(Prefix, "BaseWidth"));
    (void)AddConstraint(Sketch, SketchConstraintCategory::VerticalDistance, P0, P4,
                        Depth, "Base depth", ParameterName(Prefix, "BaseDepth"));
    (void)AddConstraint(Sketch, SketchConstraintCategory::Length, Edge1, -1,
                        std::sqrt(2.0) * Clip, "Corner clip diagonal", ParameterName(Prefix, "BaseCornerDiagonal"));
    (void)AppendSketchConstraint(Sketch, SketchConstraintCategory::Midpoint, Centre, DiagonalA, -1, 0.0, "Footprint centreline A");
    (void)AppendSketchConstraint(Sketch, SketchConstraintCategory::Midpoint, Centre, DiagonalB, -1, 0.0, "Footprint centreline B");
    return Sketch;
}

[[nodiscard]] SketchModel MakeConeMeridian(double BaseRadius, double ShoulderRadius, double ShoulderHeight,
                                           double TipRadius, double Height, double ShellThickness,
                                           double RimProjection, double RimHeight, const std::string& Prefix)
{
    SketchModel Sketch{};
    const int AxisOrigin = AppendSketchPoint(Sketch, { 0.0, 0.0 });
    const int BaseOuter = AppendSketchPoint(Sketch, { BaseRadius, 0.0 });
    const int ShoulderOuter = AppendSketchPoint(Sketch, { ShoulderRadius, ShoulderHeight });
    const int TipOuter = AppendSketchPoint(Sketch, { TipRadius, Height - RimHeight });
    const int RimOuter = AppendSketchPoint(Sketch, { TipRadius + RimProjection, Height });
    const int RimInner = AppendSketchPoint(Sketch, { TipRadius - ShellThickness, Height });
    const int TipInner = AppendSketchPoint(Sketch, { TipRadius - ShellThickness, Height - RimHeight });
    const int ShoulderInner = AppendSketchPoint(Sketch, { ShoulderRadius - ShellThickness, ShoulderHeight });
    const int BaseInner = AppendSketchPoint(Sketch, { BaseRadius - ShellThickness, 0.0 });

    (void)AppendSketchLine(Sketch, BaseOuter, ShoulderOuter, 1);
    (void)AppendSketchLine(Sketch, ShoulderOuter, TipOuter, 2);
    (void)AppendSketchLine(Sketch, TipOuter, RimOuter, 3);
    const int RimTop = AppendSketchLine(Sketch, RimOuter, RimInner, 4);
    const int InnerLip = AppendSketchLine(Sketch, RimInner, TipInner, 5);
    (void)AppendSketchLine(Sketch, TipInner, ShoulderInner, 6);
    (void)AppendSketchLine(Sketch, ShoulderInner, BaseInner, 7);
    (void)AppendSketchLine(Sketch, BaseInner, BaseOuter, 8);

    (void)AppendSketchConstraint(Sketch, SketchConstraintCategory::Fixed, AxisOrigin, -1, -1, 0.0, "Revolve axis", 0.0);
    (void)AddConstraint(Sketch, SketchConstraintCategory::HorizontalDistance, AxisOrigin, BaseOuter,
                        BaseRadius, "Body foot radius", ParameterName(Prefix, "BodyBaseRadius"));
    (void)AddConstraint(Sketch, SketchConstraintCategory::VerticalDistance, AxisOrigin, BaseOuter, 0.0, "Base datum");
    (void)AddConstraint(Sketch, SketchConstraintCategory::HorizontalDistance, AxisOrigin, ShoulderOuter,
                        ShoulderRadius, "Shoulder radius", ParameterName(Prefix, "ShoulderRadius"));
    (void)AddConstraint(Sketch, SketchConstraintCategory::VerticalDistance, AxisOrigin, ShoulderOuter,
                        ShoulderHeight, "Shoulder height", ParameterName(Prefix, "ShoulderHeight"));
    (void)AddConstraint(Sketch, SketchConstraintCategory::HorizontalDistance, AxisOrigin, TipOuter,
                        TipRadius, "Tip radius at lip shoulder", ParameterName(Prefix, "TipRadius"));
    (void)AddConstraint(Sketch, SketchConstraintCategory::HorizontalDistance, TipOuter, RimOuter,
                        RimProjection, "Tip rim overhang", ParameterName(Prefix, "TipRimProjection"));
    (void)AddConstraint(Sketch, SketchConstraintCategory::VerticalDistance, TipOuter, RimOuter,
                        RimHeight, "Moulded top lip height", ParameterName(Prefix, "TipRimHeight"));
    (void)AddConstraint(Sketch, SketchConstraintCategory::VerticalDistance, AxisOrigin, RimOuter,
                        Height, "Cone height", ParameterName(Prefix, "Height"));
    (void)AppendSketchConstraint(Sketch, SketchConstraintCategory::Horizontal, RimTop);
    (void)AppendSketchConstraint(Sketch, SketchConstraintCategory::Vertical, InnerLip);
    (void)AddConstraint(Sketch, SketchConstraintCategory::HorizontalDistance, TipInner, TipOuter,
                        ShellThickness, "Wall at tip", ParameterName(Prefix, "ShellThickness"));
    (void)AddConstraint(Sketch, SketchConstraintCategory::VerticalDistance, TipInner, TipOuter, 0.0, "Tip wall alignment");
    (void)AddConstraint(Sketch, SketchConstraintCategory::HorizontalDistance, ShoulderInner, ShoulderOuter,
                        ShellThickness, "Wall at shoulder", ParameterName(Prefix, "ShellThickness"));
    (void)AddConstraint(Sketch, SketchConstraintCategory::VerticalDistance, ShoulderInner, ShoulderOuter, 0.0, "Shoulder wall");
    (void)AddConstraint(Sketch, SketchConstraintCategory::HorizontalDistance, BaseInner, BaseOuter,
                        ShellThickness, "Wall at foot", ParameterName(Prefix, "ShellThickness"));
    (void)AddConstraint(Sketch, SketchConstraintCategory::VerticalDistance, BaseInner, BaseOuter, 0.0, "Foot wall");
    return Sketch;
}

[[nodiscard]] SketchModel MakeReflectorRing(double LowerRadius, double LowerZ, double RadiusDelta,
                                            double Height, double Thickness, const std::string& Prefix)
{
    SketchModel Sketch{};
    const int AxisOrigin = AppendSketchPoint(Sketch, { 0.0, 0.0 });
    const int InnerLower = AppendSketchPoint(Sketch, { LowerRadius, LowerZ });
    const int OuterLower = AppendSketchPoint(Sketch, { LowerRadius + Thickness, LowerZ });
    const int OuterUpper = AppendSketchPoint(Sketch, { LowerRadius + Thickness + RadiusDelta, LowerZ + Height });
    const int InnerUpper = AppendSketchPoint(Sketch, { LowerRadius + RadiusDelta, LowerZ + Height });
    (void)AppendSketchLine(Sketch, InnerLower, OuterLower, 1);
    (void)AppendSketchLine(Sketch, OuterLower, OuterUpper, 2);
    (void)AppendSketchLine(Sketch, OuterUpper, InnerUpper, 3);
    (void)AppendSketchLine(Sketch, InnerUpper, InnerLower, 4);

    (void)AppendSketchConstraint(Sketch, SketchConstraintCategory::Fixed, AxisOrigin, -1, -1, 0.0, "Revolve axis", 0.0);
    (void)AddConstraint(Sketch, SketchConstraintCategory::HorizontalDistance, AxisOrigin, InnerLower,
                        LowerRadius, "Inner radius at lower edge", ParameterName(Prefix, "LowerRadius"));
    (void)AddConstraint(Sketch, SketchConstraintCategory::VerticalDistance, AxisOrigin, InnerLower,
                        LowerZ, "Band lower height", ParameterName(Prefix, "LowerZ"));
    (void)AddConstraint(Sketch, SketchConstraintCategory::HorizontalDistance, InnerLower, OuterLower,
                        Thickness, "Band radial thickness", ParameterName(Prefix, "Thickness"));
    (void)AddConstraint(Sketch, SketchConstraintCategory::VerticalDistance, InnerLower, OuterLower, 0.0, "Band lower edge");
    (void)AddConstraint(Sketch, SketchConstraintCategory::HorizontalDistance, OuterLower, OuterUpper,
                        RadiusDelta, "Cone taper through band", ParameterName(Prefix, "RadiusDelta"));
    (void)AddConstraint(Sketch, SketchConstraintCategory::VerticalDistance, OuterLower, OuterUpper,
                        Height, "Band height", ParameterName(Prefix, "Height"));
    (void)AddConstraint(Sketch, SketchConstraintCategory::HorizontalDistance, InnerUpper, OuterUpper,
                        Thickness, "Band radial thickness", ParameterName(Prefix, "Thickness"));
    (void)AddConstraint(Sketch, SketchConstraintCategory::VerticalDistance, InnerUpper, OuterUpper, 0.0, "Band upper edge");
    return Sketch;
}

[[nodiscard]] SketchModel MakeSocketProfile(double Radius, const std::string& Prefix)
{
    SketchModel Sketch{};
    const int Centre = AppendSketchPoint(Sketch, { 0.0, 0.0 });
    const int Circle = AppendSketchCircle(Sketch, Centre, Radius, 1);
    (void)AppendSketchConstraint(Sketch, SketchConstraintCategory::Fixed, Centre, -1, -1, 0.0, "Socket axis", 0.0);
    (void)AddConstraint(Sketch, SketchConstraintCategory::Radius, Circle, -1,
                        Radius, "Shell mounting bore radius", ParameterName(Prefix, "SocketRadius"));
    return Sketch;
}

[[nodiscard]] SketchModel MakeUndersideGrooveMeridian(double InnerRadius, double Width, double Depth,
                                                       const std::string& Prefix)
{
    constexpr double CutThrough = 0.0010;
    SketchModel Sketch{};
    const int AxisOrigin = AppendSketchPoint(Sketch, { 0.0, 0.0 });
    const int InnerLower = AppendSketchPoint(Sketch, { InnerRadius, -CutThrough });
    const int OuterLower = AppendSketchPoint(Sketch, { InnerRadius + Width, -CutThrough });
    const int OuterUpper = AppendSketchPoint(Sketch, { InnerRadius + Width, Depth });
    const int InnerUpper = AppendSketchPoint(Sketch, { InnerRadius, Depth });
    const int Lower = AppendSketchLine(Sketch, InnerLower, OuterLower, 1);
    const int OuterWall = AppendSketchLine(Sketch, OuterLower, OuterUpper, 2);
    const int Upper = AppendSketchLine(Sketch, OuterUpper, InnerUpper, 3);
    const int InnerWall = AppendSketchLine(Sketch, InnerUpper, InnerLower, 4);
    (void)AppendSketchConstraint(Sketch, SketchConstraintCategory::Fixed, AxisOrigin, -1, -1, 0.0, "Revolve axis", 0.0);
    (void)AppendSketchConstraint(Sketch, SketchConstraintCategory::Horizontal, Lower);
    (void)AppendSketchConstraint(Sketch, SketchConstraintCategory::Vertical, OuterWall);
    (void)AppendSketchConstraint(Sketch, SketchConstraintCategory::Horizontal, Upper);
    (void)AppendSketchConstraint(Sketch, SketchConstraintCategory::Vertical, InnerWall);
    (void)AddConstraint(Sketch, SketchConstraintCategory::HorizontalDistance, AxisOrigin, InnerLower,
                        InnerRadius, "Groove inner radius", ParameterName(Prefix, "GrooveInnerRadius"));
    (void)AddConstraint(Sketch, SketchConstraintCategory::VerticalDistance, AxisOrigin, InnerLower,
                        -CutThrough, "Underside entry");
    (void)AddConstraint(Sketch, SketchConstraintCategory::HorizontalDistance, InnerLower, OuterLower,
                        Width, "Anti-slip groove width", ParameterName(Prefix, "GrooveWidth"));
    (void)AddConstraint(Sketch, SketchConstraintCategory::VerticalDistance, OuterLower, OuterUpper,
                        Depth + CutThrough, "Anti-slip groove depth", ParameterName(Prefix, "GrooveDepth"));
    return Sketch;
}

[[nodiscard]] double ConeOuterRadiusAt(const SolidArcTrafficConeDescriptor& Cone, double Z) noexcept
{
    if (Z <= Cone.ShoulderHeightMetres)
    {
        const double Fraction = std::clamp(Z / Cone.ShoulderHeightMetres, 0.0, 1.0);
        return Cone.BodyBaseRadiusMetres + (Cone.ShoulderRadiusMetres - Cone.BodyBaseRadiusMetres) * Fraction;
    }
    const double Span = Cone.HeightMetres - Cone.ShoulderHeightMetres;
    const double Fraction = std::clamp((Z - Cone.ShoulderHeightMetres) / Span, 0.0, 1.0);
    return Cone.ShoulderRadiusMetres + (Cone.TipRadiusMetres - Cone.ShoulderRadiusMetres) * Fraction;
}

[[nodiscard]] std::vector<BandRecipe> MakeBandRecipes(const SolidArcTrafficConeDescriptor& Cone)
{
    std::vector<BandRecipe> Bands;
    if (Cone.Ordinal == SolidArcTrafficConeOrdinal::Reflective28Inch ||
        Cone.Ordinal == SolidArcTrafficConeOrdinal::Weighted28Inch ||
        Cone.Ordinal == SolidArcTrafficConeOrdinal::HeavyDuty36Inch)
    {
        const double UpperTop = Cone.HeightMetres - 3.5 * InchMetres;
        Bands.push_back({ "Upper 6-inch reflective band", UpperTop - 6.0 * InchMetres, UpperTop, "Ceramic" });
        const double LowerTop = UpperTop - 6.0 * InchMetres - 2.0 * InchMetres;
        Bands.push_back({ "Lower 4-inch reflective band", LowerTop - 4.0 * InchMetres, LowerTop, "Ceramic" });
    }
    else if (Cone.Ordinal == SolidArcTrafficConeOrdinal::HighConspicuity42Inch)
    {
        double Upper = Cone.HeightMetres - 4.0 * InchMetres;
        for (int Index = 0; Index < 4; ++Index)
        {
            const bool Orange = (Index % 2) == 0;
            Bands.push_back({ Orange ? "Orange reflective stripe" : "White reflective stripe",
                              Upper - 5.0 * InchMetres, Upper,
                              Orange ? "SafetyOrangePlastic" : "Ceramic" });
            Upper -= 6.5 * InchMetres;
        }
    }
    return Bands;
}

[[nodiscard]] std::string AddOneBand(SketcherDocument& Document, const SolidArcTrafficConeDescriptor& Cone,
                                     const std::string& Prefix, Vector3 Centre,
                                     const BandRecipe& Band, std::size_t BandIndex)
{
    const std::string BandPrefix = Prefix + "_Band" + std::to_string(BandIndex + 1u);
    const double LowerRadius = std::max(Cone.TipRadiusMetres * 0.60,
                                        ConeOuterRadiusAt(Cone, Band.LowerZ) - 0.00035);
    const double RadiusDelta = ConeOuterRadiusAt(Cone, Band.UpperZ) - ConeOuterRadiusAt(Cone, Band.LowerZ);
    const double BandHeight = Band.UpperZ - Band.LowerZ;
    constexpr double BandThickness = 0.0030;
    AddParameter(Document, ParameterName(BandPrefix, "LowerRadius"), LowerRadius,
                 LowerRadius * 0.80, LowerRadius * 1.20, "Reflector inner radius at the lower edge (m)");
    AddParameter(Document, ParameterName(BandPrefix, "LowerZ"), Band.LowerZ,
                 std::max(0.01, Band.LowerZ - 0.06), Band.LowerZ + 0.06, "Reflector position from the ground datum (m)");
    AddParameter(Document, ParameterName(BandPrefix, "RadiusDelta"), RadiusDelta,
                 RadiusDelta * 1.35, RadiusDelta * 0.65, "Cone taper through this reflector (m)");
    AddParameter(Document, ParameterName(BandPrefix, "Height"), BandHeight,
                 BandHeight * 0.65, BandHeight * 1.35, "Reflector height (m)");
    AddParameter(Document, ParameterName(BandPrefix, "Thickness"), BandThickness,
                 0.0010, 0.0080, "Radial reflector overlay thickness (m)");

    const std::string SketchKey = AddSketchStep(
        Document, MakeReflectorRing(LowerRadius, Band.LowerZ, RadiusDelta, BandHeight, BandThickness, BandPrefix),
        BasisXZ(Centre), std::string(Cone.Name) + " · " + Band.Caption + " profile");
    const std::string BodyKey = AddRevolveStep(Document, SketchKey, std::string(Cone.Name) + " · " + Band.Caption);
    Document.Appearance.BodyMatcaps[BodyKey] = Band.Matcap;
    return BodyKey;
}

[[nodiscard]] const RegeneratedBody* FindRegeneratedBodyForCone(const SketcherDocument& Document, const std::string& Key)
{
    const auto Found = std::find_if(Document.Regeneration.Bodies.begin(), Document.Regeneration.Bodies.end(),
                                    [&](const RegeneratedBody& Body) { return Body.Key == Key; });
    return Found == Document.Regeneration.Bodies.end() ? nullptr : &*Found;
}

[[nodiscard]] std::vector<ConnectivityReference> FindStraightEdgesAtZ(const SketcherDocument& Document,
                                                                       const std::string& BodyKey, double Z,
                                                                       double Tolerance)
{
    std::vector<ConnectivityReference> Edges;
    if (!Document.Partition) return Edges;
    const RegeneratedBody* Body = FindRegeneratedBodyForCone(Document, BodyKey);
    if (!Body) return Edges;
    for (const auto& [Slot, Name] : Body->Naming.Edges)
    {
        const EdgeProfile& Edge = Document.Partition->Edges.Resolve(Document.Partition->Edges.TokenAt(Slot));
        if (!Edge.Start.PresentCondition() || !Edge.End.PresentCondition() || !Edge.Curve.PresentCondition()) continue;
        const Vector3 Start = Document.Partition->Vertices.Resolve(Edge.Start).Position;
        const Vector3 End = Document.Partition->Vertices.Resolve(Edge.End).Position;
        if (std::abs(Start.Z - Z) > Tolerance || std::abs(End.Z - Z) > Tolerance) continue;
        if (!std::holds_alternative<StraightLine>(Document.Partition->Curves.Resolve(Edge.Curve))) continue;
        Edges.push_back({ ReferenceCategory::Edge, Name, {} });
    }
    return Edges;
}

[[nodiscard]] std::vector<ConnectivityReference> FindCircularEdgesAtZ(const SketcherDocument& Document,
                                                                       const std::string& BodyKey, Vector3 Centre,
                                                                       double Z, double ExpectedRadius = 0.0)
{
    std::vector<ConnectivityReference> Edges;
    if (!Document.Partition) return Edges;
    const RegeneratedBody* Body = FindRegeneratedBodyForCone(Document, BodyKey);
    if (!Body) return Edges;
    const double RadiusTolerance = std::max(2.0e-5, ExpectedRadius * 0.025);
    constexpr double PositionTolerance = 2.0e-5;
    for (const auto& [Slot, Name] : Body->Naming.Edges)
    {
        const EdgeProfile& Edge = Document.Partition->Edges.Resolve(Document.Partition->Edges.TokenAt(Slot));
        if (!Edge.Curve.PresentCondition()) continue;
        const CurveGeometry& Curve = Document.Partition->Curves.Resolve(Edge.Curve);
        const std::optional<ConicForm> Form = ResolveConicForm(Curve);
        if (!Form || std::abs(std::abs(Form->Normal.Z) - 1.0) > 1.0e-5 ||
            std::abs(Form->Centre.X - Centre.X) > PositionTolerance ||
            std::abs(Form->Centre.Y - Centre.Y) > PositionTolerance ||
            std::abs(Form->Centre.Z - Z) > PositionTolerance) continue;
        if (ExpectedRadius > 0.0)
        {
            const double RadiusA = std::sqrt(Dot(Form->CosineAxis, Form->CosineAxis));
            const double RadiusB = std::sqrt(Dot(Form->SineAxis, Form->SineAxis));
            if (std::abs(RadiusA - ExpectedRadius) > RadiusTolerance ||
                std::abs(RadiusB - ExpectedRadius) > RadiusTolerance) continue;
        }
        Edges.push_back({ ReferenceCategory::Edge, Name, {} });
    }
    return Edges;
}

[[nodiscard]] bool CheckConeRegeneration(const SketcherDocument& Document, std::string& Diagnostic)
{
    if (Document.Regeneration.Refused == 0) return true;
    for (const FeatureStepReport& Report : Document.Regeneration.Steps)
        if (Report.Status == FeatureStepStatus::Refused)
        {
            Diagnostic = Report.Label + ": " + Report.Refusal;
            return false;
        }
    Diagnostic = "a cone FeatureTree step was refused";
    return false;
}

[[nodiscard]] bool AddConeChamfer(SketcherDocument& Document, const std::string& Target,
                                  std::vector<ConnectivityReference> Edges, const std::string& SizeParameter,
                                  double Size, const std::string& Caption, std::string& Diagnostic)
{
    if (Edges.empty())
    {
        Diagnostic = Caption + ": no persistent edge references matched the intended chamfer region";
        return false;
    }
    AddParameter(Document, SizeParameter, Size, std::max(0.00025, Size * 0.60), Size * 1.40,
                 "Editable CAD chamfer setback (m)");
    FeatureStep Step{};
    Step.Kind = FeatureStepCategory::Blend;
    Step.Label = NextStepLabel(Document, "Blend");
    Step.Target = Target;
    Step.Shape = BlendProfile::Chamfer;
    Step.Size = ParameterValue(SizeParameter);
    Step.References = std::move(Edges);
    const std::string Label = Step.Label;
    Document.Captions[Label] = Caption;
    Document.Tree.Steps.push_back(std::move(Step));
    return true;
}

[[nodiscard]] bool AppendCone(SketcherDocument& Document, const SolidArcTrafficConeDescriptor& Cone,
                               const std::string& Prefix, Vector3 Centre, ConeBodyKeys& OutKeys,
                               std::string& Diagnostic)
{
    const double BaseClip = 0.065 * std::min(Cone.BaseWidthMetres, Cone.BaseDepthMetres);
    const double RimProjection = std::clamp(0.025 * Cone.TipRadiusMetres, 0.0008, 0.0025);
    const double RimHeight = std::clamp(0.005 * Cone.HeightMetres, 0.0015, 0.0035);
    const double SocketRadius = Cone.BodyBaseRadiusMetres + std::max(0.0005, Cone.ShellThicknessMetres * 0.18);
    const double FlangeLowerZ = Cone.BaseThicknessMetres + 0.0003;
    const double FlangeHeight = std::clamp(0.26 * Cone.BaseThicknessMetres, 0.0035, 0.0100);
    const double FlangeUpperZ = FlangeLowerZ + FlangeHeight;
    const double FlangeProjection = std::clamp(0.050 * Cone.BaseWidthMetres, 0.0120, 0.0320);
    const double FlangeInnerLower = std::max(Cone.TipRadiusMetres * 0.60,
        ConeOuterRadiusAt(Cone, FlangeLowerZ) - 1.30 * Cone.ShellThicknessMetres);
    const double FlangeInnerUpper = std::max(Cone.TipRadiusMetres * 0.60,
        ConeOuterRadiusAt(Cone, FlangeUpperZ) - 1.30 * Cone.ShellThicknessMetres);
    const double FlangeRadiusDelta = FlangeInnerUpper - FlangeInnerLower;
    const double GrooveInnerRadius = std::max(Cone.TipRadiusMetres * 0.60, SocketRadius - 0.0010);
    const double GrooveWidth = FlangeProjection + 0.0030;
    const double GrooveDepth = std::min(0.45 * Cone.BaseThicknessMetres, FlangeHeight + 0.0005);

    AddParameter(Document, ParameterName(Prefix, "Height"), Cone.HeightMetres,
                 Cone.HeightMetres * 0.80, Cone.HeightMetres * 1.25, "Overall height above the ground datum (m)");
    AddParameter(Document, ParameterName(Prefix, "BaseWidth"), Cone.BaseWidthMetres,
                 Cone.BaseWidthMetres * 0.75, Cone.BaseWidthMetres * 1.30, "Square base width (m)");
    AddParameter(Document, ParameterName(Prefix, "BaseDepth"), Cone.BaseDepthMetres,
                 Cone.BaseDepthMetres * 0.75, Cone.BaseDepthMetres * 1.30, "Square base depth (m)");
    AddParameter(Document, ParameterName(Prefix, "BaseThickness"), Cone.BaseThicknessMetres,
                 Cone.BaseThicknessMetres * 0.65, Cone.BaseThicknessMetres * 1.60, "Moulded base thickness (m)");
    AddParameter(Document, ParameterName(Prefix, "BaseCornerDiagonal"), std::sqrt(2.0) * BaseClip,
                 0.80 * std::sqrt(2.0) * BaseClip, 1.20 * std::sqrt(2.0) * BaseClip,
                 "Clipped footprint corner diagonal (m)");
    AddParameter(Document, ParameterName(Prefix, "BodyBaseRadius"), Cone.BodyBaseRadiusMetres,
                 Cone.BodyBaseRadiusMetres * 0.85, Cone.BodyBaseRadiusMetres * 1.15, "Shell radius at the base (m)");
    AddParameter(Document, ParameterName(Prefix, "ShoulderRadius"), Cone.ShoulderRadiusMetres,
                 Cone.ShoulderRadiusMetres * 0.82, Cone.ShoulderRadiusMetres * 1.18, "Outer radius at the shoulder (m)");
    AddParameter(Document, ParameterName(Prefix, "ShoulderHeight"), Cone.ShoulderHeightMetres,
                 Cone.ShoulderHeightMetres * 0.70, Cone.ShoulderHeightMetres * 1.45, "Height of the shoulder break (m)");
    AddParameter(Document, ParameterName(Prefix, "TipRadius"), Cone.TipRadiusMetres,
                 Cone.TipRadiusMetres * 0.70, Cone.TipRadiusMetres * 1.35, "Outside radius at the open tip (m)");
    AddParameter(Document, ParameterName(Prefix, "ShellThickness"), Cone.ShellThicknessMetres,
                 Cone.ShellThicknessMetres * 0.70, Cone.ShellThicknessMetres * 1.30, "Nominal plastic wall thickness (m)");
    AddParameter(Document, ParameterName(Prefix, "TipRimProjection"), RimProjection,
                 RimProjection * 0.70, RimProjection * 1.30, "Moulded mouth lip overhang (m)");
    AddParameter(Document, ParameterName(Prefix, "TipRimHeight"), RimHeight,
                 RimHeight * 0.70, RimHeight * 1.30, "Moulded mouth lip height (m)");
    AddParameter(Document, ParameterName(Prefix, "SocketRadius"), SocketRadius,
                 SocketRadius * 0.90, SocketRadius * 1.12, "Mounting aperture radius through the base (m)");
    AddParameter(Document, ParameterName(Prefix, "GrooveInnerRadius"), GrooveInnerRadius,
                 GrooveInnerRadius * 0.90, GrooveInnerRadius * 1.10, "Anti-slip underside relief inner radius (m)");
    AddParameter(Document, ParameterName(Prefix, "GrooveWidth"), GrooveWidth,
                 GrooveWidth * 0.70, GrooveWidth * 1.30, "Anti-slip underside relief radial width (m)");
    AddParameter(Document, ParameterName(Prefix, "GrooveDepth"), GrooveDepth + 0.0010,
                 std::max(0.0015, GrooveDepth * 0.70), (GrooveDepth + 0.0010) * 1.30,
                 "Anti-slip underside relief depth including entry allowance (m)");

    const std::string FlangePrefix = Prefix + "_Flange";
    AddParameter(Document, ParameterName(FlangePrefix, "LowerRadius"), FlangeInnerLower,
                 FlangeInnerLower * 0.80, FlangeInnerLower * 1.20, "Retaining flange inner radius (m)");
    AddParameter(Document, ParameterName(FlangePrefix, "LowerZ"), FlangeLowerZ,
                 FlangeLowerZ * 0.80, FlangeLowerZ * 1.20, "Retaining flange elevation above datum (m)");
    AddParameter(Document, ParameterName(FlangePrefix, "RadiusDelta"), FlangeRadiusDelta,
                 FlangeRadiusDelta * 1.35, FlangeRadiusDelta * 0.65, "Retaining flange taper (m)");
    AddParameter(Document, ParameterName(FlangePrefix, "Height"), FlangeHeight,
                 FlangeHeight * 0.65, FlangeHeight * 1.35, "Retaining flange height (m)");
    AddParameter(Document, ParameterName(FlangePrefix, "Thickness"), FlangeProjection,
                 FlangeProjection * 0.70, FlangeProjection * 1.30, "Retaining flange radial projection (m)");

    SketchModel BaseSketch = MakeBaseFootprint(Cone.BaseWidthMetres, Cone.BaseDepthMetres, Prefix);
    const std::string BaseSketchKey = AddSketchStep(Document, std::move(BaseSketch), BasisXY(Centre),
                                                     std::string(Cone.Name) + " · clipped base footprint");
    OutKeys.Base = AddExtrudeStep(Document, BaseSketchKey, ParameterValue(ParameterName(Prefix, "BaseThickness")),
                                  std::string(Cone.Name) + " · moulded chamfer-foot base");
    Document.Appearance.BodyMatcaps[OutKeys.Base] = Cone.WeightedBaseCondition ? "GlossBlackPlastic" : "SafetyOrangePlastic";

    SketchModel SocketSketch = MakeSocketProfile(SocketRadius, Prefix);
    const std::string SocketSketchKey = AddSketchStep(Document, std::move(SocketSketch), BasisXY(Centre),
                                                        std::string(Cone.Name) + " · mounting bore profile");
    const FeatureScalar SocketDepth{ 0.0, ParameterName(Prefix, "BaseThickness"), 1.0, 0.0020, {}, 0.0 };
    const std::string SocketTool = AddExtrudeStep(Document, SocketSketchKey, SocketDepth,
        std::string(Cone.Name) + " · through-bore cutter", FeatureCombination::Separate, FeatureScalar{ -0.0010 });
    (void)AddCombineStep(Document, OutKeys.Base, SocketTool, FeatureCombination::Difference,
                         std::string(Cone.Name) + " · shell mounting bore");

    SketchModel GrooveSketch = MakeUndersideGrooveMeridian(GrooveInnerRadius, GrooveWidth, GrooveDepth, Prefix);
    const std::string GrooveSketchKey = AddSketchStep(Document, std::move(GrooveSketch), BasisXZ(Centre),
                                                        std::string(Cone.Name) + " · underside relief profile");
    const std::string GrooveTool = AddRevolveStep(Document, GrooveSketchKey,
        std::string(Cone.Name) + " · underside anti-slip relief cutter");
    (void)AddCombineStep(Document, OutKeys.Base, GrooveTool, FeatureCombination::Difference,
                         std::string(Cone.Name) + " · underside anti-slip relief");

    SketchModel ShellSketch = MakeConeMeridian(Cone.BodyBaseRadiusMetres, Cone.ShoulderRadiusMetres,
                                               Cone.ShoulderHeightMetres, Cone.TipRadiusMetres,
                                               Cone.HeightMetres, Cone.ShellThicknessMetres,
                                               RimProjection, RimHeight, Prefix);
    const std::string ShellSketchKey = AddSketchStep(Document, std::move(ShellSketch), BasisXZ(Centre),
                                                      std::string(Cone.Name) + " · hollow meridian with rolled mouth");
    OutKeys.Shell = AddRevolveStep(Document, ShellSketchKey, std::string(Cone.Name) + " · open-mouth plastic shell");
    Document.Appearance.BodyMatcaps[OutKeys.Shell] = "SafetyOrangePlastic";

    SketchModel FlangeSketch = MakeReflectorRing(FlangeInnerLower, FlangeLowerZ, FlangeRadiusDelta,
                                                  FlangeHeight, FlangeProjection, FlangePrefix);
    const std::string FlangeSketchKey = AddSketchStep(Document, std::move(FlangeSketch), BasisXZ(Centre),
                                                        std::string(Cone.Name) + " · retaining flange profile");
    const std::string FlangeTool = AddRevolveStep(Document, FlangeSketchKey,
        std::string(Cone.Name) + " · retaining flange");
    (void)AddCombineStep(Document, OutKeys.Shell, FlangeTool, FeatureCombination::Union,
                         std::string(Cone.Name) + " · shell/flange union");

    const std::vector<BandRecipe> Bands = MakeBandRecipes(Cone);
    for (std::size_t Index = 0u; Index < Bands.size(); ++Index)
        OutKeys.Bands.push_back(AddOneBand(Document, Cone, Prefix, Centre, Bands[Index], Index));

    RegenerateSketcherDocument(Document, true);
    if (!CheckConeRegeneration(Document, Diagnostic)) return false;

    const double TopChamfer = std::clamp(0.16 * Cone.BaseThicknessMetres, 0.0012, 0.0035);
    const double BottomChamfer = std::clamp(0.11 * Cone.BaseThicknessMetres, 0.0010, 0.0028);
    const double RimChamfer = std::clamp(0.12 * Cone.ShellThicknessMetres, 0.00025, 0.0008);
    if (!AddConeChamfer(Document, OutKeys.Base,
                        FindStraightEdgesAtZ(Document, OutKeys.Base, Cone.BaseThicknessMetres, 2.0e-5),
                        ParameterName(Prefix, "BaseTopChamfer"), TopChamfer,
                        std::string(Cone.Name) + " · softened base upper edge", Diagnostic)) return false;
    if (!AddConeChamfer(Document, OutKeys.Base,
                        FindStraightEdgesAtZ(Document, OutKeys.Base, 0.0, 2.0e-5),
                        ParameterName(Prefix, "BaseBottomChamfer"), BottomChamfer,
                        std::string(Cone.Name) + " · softened base lower edge", Diagnostic)) return false;
    if (!AddConeChamfer(Document, OutKeys.Shell,
                        FindCircularEdgesAtZ(Document, OutKeys.Shell, Centre, Cone.HeightMetres),
                        ParameterName(Prefix, "TipRimChamfer"), RimChamfer,
                        std::string(Cone.Name) + " · softened open-mouth rim", Diagnostic)) return false;

    RegenerateSketcherDocument(Document, true);
    return CheckConeRegeneration(Document, Diagnostic);
}

[[nodiscard]] bool VerifyGeneratedCone(const SketcherDocument& Document, std::string& Diagnostic)
{
    if (Document.Regeneration.Refused != 0)
    {
        for (const FeatureStepReport& Report : Document.Regeneration.Steps)
            if (Report.Status == FeatureStepStatus::Refused)
            {
                Diagnostic = Report.Label + ": " + Report.Refusal;
                return false;
            }
        Diagnostic = "one or more FeatureTree steps were refused";
        return false;
    }
    if (!Document.Summary.PresentCondition || !Document.Summary.SoundCondition || Document.Summary.Bodies.empty())
    {
        Diagnostic = "the regenerated cone is empty or failed its B-rep soundness audit";
        return false;
    }
    for (const SketcherBodyFigures& Body : Document.Summary.Bodies)
        if (!Body.SoundCondition || Body.SheetCondition)
        {
            Diagnostic = Body.Caption + ": expected a sound, closed solid body";
            return false;
        }
    return true;
}

[[nodiscard]] bool AddAssociativeHeightDimension(SketcherDocument& Document, const std::string& ShellKey,
                                                 double Offset, std::string& Diagnostic)
{
    Document.Selection = {};
    Document.Selection.Bodies = { ShellKey };
    const SketcherCommandOutcome Outcome = AddSketcherDimensionFromSelection(
        Document, SketcherDimensionCategory::Linear, Offset);
    Document.Selection = {};
    if (!Outcome.AcceptedCondition)
    {
        Diagnostic = "height dimension: " + Outcome.Refusal;
        return false;
    }
    for (SketcherDimension& Dimension : Document.Dimensions)
        if (Dimension.FirstKind == SketcherSelectionCategory::Body && Dimension.FirstName == ShellKey)
            Dimension.VisibleCondition = Dimension.Note == "H";
    RefreshSketcherDimensions(Document);
    return true;
}

} // namespace

const std::array<SolidArcTrafficConeDescriptor, static_cast<std::size_t>(SolidArcTrafficConeOrdinal::Count)>&
QuerySolidArcTrafficConeDescriptors() noexcept
{
    static constexpr std::array<SolidArcTrafficConeDescriptor, static_cast<std::size_t>(SolidArcTrafficConeOrdinal::Count)> Descriptors{{
        { SolidArcTrafficConeOrdinal::SportMarker9Inch, "SportMarker9Inch", "Sport marker cone · 9 in", "SportMarker9Inch.solidarc", "Sports marker", "Compact flat-foot field marker", 9.0 * InchMetres, 6.5 * InchMetres, 6.5 * InchMetres, 0.0127, 0.05334, 0.04572, 0.0254, 0.00762, 0.0015, false },
        { SolidArcTrafficConeOrdinal::SportMarker12Inch, "SportMarker12Inch", "Sport marker cone · 12 in", "SportMarker12Inch.solidarc", "Sports marker", "Mid-height field / agility marker", 12.0 * InchMetres, 8.0 * InchMetres, 8.0 * InchMetres, 0.0152, 0.06731, 0.05715, 0.0330, 0.00953, 0.0017, false },
        { SolidArcTrafficConeOrdinal::SportMarker15Inch, "SportMarker15Inch", "Sport marker cone · 15 in", "SportMarker15Inch.solidarc", "Sports marker", "Tall training / boundary marker", 15.0 * InchMetres, 9.5 * InchMetres, 9.5 * InchMetres, 0.0178, 0.08255, 0.06985, 0.0406, 0.01143, 0.0020, false },
        { SolidArcTrafficConeOrdinal::LowSpeed18Inch, "LowSpeed18Inch", "Daytime low-speed cone · 18 in", "LowSpeed18Inch.solidarc", "Daytime traffic", "Short cone with broad moulded foot", 18.0 * InchMetres, 10.5 * InchMetres, 10.5 * InchMetres, 0.0254, 0.09525, 0.08255, 0.0508, 0.01270, 0.0025, false },
        { SolidArcTrafficConeOrdinal::Slim28Inch, "Slim28Inch", "Slim traffic cone · 28 in", "Slim28Inch.solidarc", "Traffic · slim profile", "Narrow lower shell on a 14-inch foot", 28.0 * InchMetres, 14.0 * InchMetres, 14.0 * InchMetres, 0.0381, 0.11430, 0.10414, 0.0762, 0.02300, 0.0030, false },
        { SolidArcTrafficConeOrdinal::Economy28Inch, "Economy28Inch", "Economy traffic cone · 28 in", "Economy28Inch.solidarc", "Traffic · solid orange", "Broader lower shell proportion", 28.0 * InchMetres, 14.0 * InchMetres, 14.0 * InchMetres, 0.0406, 0.13335, 0.12192, 0.0889, 0.02540, 0.0032, false },
        { SolidArcTrafficConeOrdinal::Reflective28Inch, "Reflective28Inch", "Reflective cone · 28 in", "Reflective28Inch.solidarc", "Traffic · reflector bands", "Two white reflector bands", 28.0 * InchMetres, 14.5 * InchMetres, 14.5 * InchMetres, 0.0445, 0.13335, 0.12446, 0.0889, 0.02540, 0.0035, false },
        { SolidArcTrafficConeOrdinal::Weighted28Inch, "Weighted28Inch", "Weighted-base cone · 28 in", "Weighted28Inch.solidarc", "Traffic · weighted foot", "Black polymer foot with two white bands", 28.0 * InchMetres, 15.75 * InchMetres, 15.75 * InchMetres, 0.0508, 0.13843, 0.12827, 0.1016, 0.02540, 0.0040, true },
        { SolidArcTrafficConeOrdinal::HeavyDuty36Inch, "HeavyDuty36Inch", "Heavy-duty cone · 36 in", "HeavyDuty36Inch.solidarc", "Traffic · tall reflector layout", "Large square foot and two white reflector bands", 36.0 * InchMetres, 15.75 * InchMetres, 15.75 * InchMetres, 0.0508, 0.14605, 0.13589, 0.1270, 0.02794, 0.0040, false },
        { SolidArcTrafficConeOrdinal::HighConspicuity42Inch, "HighConspicuity42Inch", "Tall striped cone · 42 in", "HighConspicuity42Inch.solidarc", "Traffic · extra-tall stripe layout", "Alternating orange and white reflective stripes", 42.0 * InchMetres, 20.0 * InchMetres, 20.0 * InchMetres, 0.0635, 0.17780, 0.16510, 0.1524, 0.03810, 0.0045, false },
    }};
    return Descriptors;
}

const SolidArcTrafficConeDescriptor& RetrieveSolidArcTrafficConeDescriptor(SolidArcTrafficConeOrdinal Ordinal) noexcept
{
    const auto& Descriptors = QuerySolidArcTrafficConeDescriptors();
    const std::size_t Index = std::min<std::size_t>(static_cast<std::size_t>(Ordinal), Descriptors.size() - 1u);
    return Descriptors[Index];
}

SketcherDocument ConstructSolidArcTrafficConeDocument(SolidArcTrafficConeOrdinal Ordinal, std::string& OutFailureDiagnostic)
{
    OutFailureDiagnostic.clear();
    const SolidArcTrafficConeDescriptor& Cone = RetrieveSolidArcTrafficConeDescriptor(Ordinal);
    SketcherDocument Document = CreateSketcherDocument(std::string(Cone.Name));
    Document.Tree.Name = std::string(Cone.Identifier);
    Document.Tree.Description = std::string(Cone.ProductClass) + " · " + std::string(Cone.DesignNote) +
        ". Parametric FeatureTree with editable footprint, shell and reflector profiles. Reference geometry only: editable design assumptions, not a manufacturing specification or FHWA/MUTCD compliance claim.";
    Document.Appearance.BodyMatcap = "SafetyOrangePlastic";

    ConeBodyKeys Keys{};
    if (!AppendCone(Document, Cone, std::string(Cone.Identifier), { 0.0, 0.0, 0.0 }, Keys, OutFailureDiagnostic))
        return Document;
    RegenerateSketcherDocument(Document, true);
    if (!VerifyGeneratedCone(Document, OutFailureDiagnostic)) return Document;
    if (!AddAssociativeHeightDimension(Document, Keys.Shell, std::max(0.04, Cone.BaseWidthMetres * 0.16), OutFailureDiagnostic))
        return Document;
    return Document;
}

SketcherDocument ConstructSolidArcTrafficConeComparisonDocument(std::string& OutFailureDiagnostic)
{
    OutFailureDiagnostic.clear();
    SketcherDocument Document = CreateSketcherDocument("Plastic Cone Comparison");
    Document.Tree.Name = "TrafficConeComparison";
    Document.Tree.Description = "Ten independent, editable cone prototypes in a two-row comparison, each with native mounting-bore and underside-relief cuts, a retaining-flange union, persistent-edge chamfers, hollow rolled-mouth shell and separate reflector bodies where applicable. Reference geometry only: design assumptions, not manufacturing specifications or FHWA/MUTCD compliance claims.";
    Document.Appearance.BodyMatcap = "SafetyOrangePlastic";

    const auto& Cones = QuerySolidArcTrafficConeDescriptors();
    constexpr double CellSpacing = 0.92;
    constexpr double RowSpacing = 2.15;
    for (std::size_t Index = 0u; Index < Cones.size(); ++Index)
    {
        const std::size_t Column = Index % 5u;
        const std::size_t Row = Index / 5u;
        const double X = (static_cast<double>(Column) - 2.0) * CellSpacing;
        const double Y = (0.5 - static_cast<double>(Row)) * RowSpacing;
        ConeBodyKeys Keys{};
        if (!AppendCone(Document, Cones[Index], std::string(Cones[Index].Identifier), { X, Y, 0.0 }, Keys,
                        OutFailureDiagnostic)) return Document;
    }
    RegenerateSketcherDocument(Document, true);
    if (!VerifyGeneratedCone(Document, OutFailureDiagnostic)) return Document;
    return Document;
}

} // namespace Frontier::Workspaces::Sketcher
