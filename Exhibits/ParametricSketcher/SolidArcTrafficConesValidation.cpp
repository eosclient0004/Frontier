/*============================================================================================================================================
                                            SOLIDARCTRAFFICCONESVALIDATION.CPP
============================================================================================================================================*/
// 🧩 CPU, parameter-edit, TOML and .solidarc roundtrip validation for the ten editable cone prototypes

#include "Engine/Codecs/SolidArcContainerCodec.h"
#include "Engine/Workspaces/ParametricSketcher/Document/SketcherDocumentCodec.h"
#include "Engine/Workspaces/ParametricSketcher/Document/SketcherScene.h"
#include "Engine/Workspaces/ParametricSketcher/Document/SolidArcTrafficCones.h"
#include "Exhibits/ParametricSketcher/TrafficConePreviewRenderer.h"

#include <algorithm>
#include <array>
#include <cmath>
#include <cstdio>
#include <filesystem>
#include <fstream>
#include <string>
#include <vector>

namespace
{
using namespace Frontier;
using namespace Frontier::Codecs;
using namespace Frontier::GeometrySpace::Parametric;
using namespace Frontier::Workspaces::Sketcher;
constexpr double InchesPerMetre = 1.0 / 0.0254;

bool Verify(bool Condition, const std::string& Label)
{
    if (!Condition) std::fprintf(stderr, "[SolidArcTrafficConesValidation] FAILED: %s\n", Label.c_str());
    return Condition;
}

[[nodiscard]] std::string EscapeSvg(std::string_view Text)
{
    std::string Result;
    for (const char Ch : Text)
    {
        if (Ch == '&') Result += "&amp;";
        else if (Ch == '<') Result += "&lt;";
        else if (Ch == '>') Result += "&gt;";
        else Result += Ch;
    }
    return Result;
}

[[nodiscard]] double OuterRadiusAt(const SolidArcTrafficConeDescriptor& Cone, double Z)
{
    if (Z <= Cone.ShoulderHeightMetres)
    {
        const double Fraction = std::clamp(Z / Cone.ShoulderHeightMetres, 0.0, 1.0);
        return Cone.BodyBaseRadiusMetres + (Cone.ShoulderRadiusMetres - Cone.BodyBaseRadiusMetres) * Fraction;
    }
    const double Fraction = std::clamp((Z - Cone.ShoulderHeightMetres) /
                                       (Cone.HeightMetres - Cone.ShoulderHeightMetres), 0.0, 1.0);
    return Cone.ShoulderRadiusMetres + (Cone.TipRadiusMetres - Cone.ShoulderRadiusMetres) * Fraction;
}

struct SvgBand { double LowerZ{}; double UpperZ{}; bool Orange{}; };

[[nodiscard]] std::vector<SvgBand> BandsFor(const SolidArcTrafficConeDescriptor& Cone)
{
    std::vector<SvgBand> Bands;
    const auto Ordinal = Cone.Ordinal;
    if (Ordinal == SolidArcTrafficConeOrdinal::Reflective28Inch ||
        Ordinal == SolidArcTrafficConeOrdinal::Weighted28Inch ||
        Ordinal == SolidArcTrafficConeOrdinal::HeavyDuty36Inch)
    {
        const double UpperTop = Cone.HeightMetres - 3.5 * 0.0254;
        Bands.push_back({ UpperTop - 6.0 * 0.0254, UpperTop, false });
        const double LowerTop = UpperTop - 8.0 * 0.0254;
        Bands.push_back({ LowerTop - 4.0 * 0.0254, LowerTop, false });
    }
    else if (Ordinal == SolidArcTrafficConeOrdinal::HighConspicuity42Inch)
    {
        double Upper = Cone.HeightMetres - 4.0 * 0.0254;
        for (int Index = 0; Index < 4; ++Index)
        {
            Bands.push_back({ Upper - 5.0 * 0.0254, Upper, (Index % 2) == 0 });
            Upper -= 6.5 * 0.0254;
        }
    }
    return Bands;
}

bool WriteCatalogSvg(const std::filesystem::path& Path,
                     const std::array<SolidArcTrafficConeDescriptor, static_cast<std::size_t>(SolidArcTrafficConeOrdinal::Count)>& Cones)
{
    constexpr int CellWidth = 260;
    constexpr int CellHeight = 270;
    constexpr int Columns = 5;
    constexpr int Rows = 2;
    constexpr int FooterHeight = 18;
    constexpr double Scale = 165.0;
    std::ofstream Svg(Path, std::ios::binary);
    if (!Svg) return false;
    Svg << "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"" << CellWidth * Columns
        << "\" height=\"" << CellHeight * Rows + FooterHeight << "\" viewBox=\"0 0 " << CellWidth * Columns << ' '
        << CellHeight * Rows + FooterHeight << "\">\n"
        << "<rect width=\"100%\" height=\"100%\" fill=\"#181a1e\"/>\n"
        << "<style>text{font-family:Arial,sans-serif}.title{fill:#f3f4f6;font-size:13px;font-weight:600}.meta{fill:#aeb4bd;font-size:11px}.tile{fill:#22262c;stroke:#414750;stroke-width:1}</style>\n";

    for (std::size_t Index = 0u; Index < Cones.size(); ++Index)
    {
        const SolidArcTrafficConeDescriptor& Cone = Cones[Index];
        const int Column = static_cast<int>(Index % Columns);
        const int Row = static_cast<int>(Index / Columns);
        const double CellX = static_cast<double>(Column * CellWidth);
        const double CellY = static_cast<double>(Row * CellHeight);
        const double CentreX = CellX + 0.5 * CellWidth;
        const double GroundY = CellY + 226.0;
        const double FootHeight = std::max(3.0, Cone.BaseThicknessMetres * Scale);
        const double BaseTopY = GroundY - FootHeight;
        const double BaseHalf = 0.5 * Cone.BaseWidthMetres * Scale;
        const double FootBevel = std::min(BaseHalf * 0.07, std::max(1.2, FootHeight * 0.16));
        const double TipY = GroundY - Cone.HeightMetres * Scale;
        const double RimProjection = std::clamp(0.025 * Cone.TipRadiusMetres, 0.0008, 0.0025);
        const double RimHeight = std::clamp(0.005 * Cone.HeightMetres, 0.0015, 0.0035);
        const double RimShoulderY = GroundY - (Cone.HeightMetres - RimHeight) * Scale;
        const double FlangeHeight = std::clamp(0.26 * Cone.BaseThicknessMetres, 0.0035, 0.0100);
        const double FlangeLowerZ = Cone.BaseThicknessMetres + 0.0003;
        const double FlangeUpperZ = FlangeLowerZ + FlangeHeight;
        const double FlangeProjection = std::clamp(0.050 * Cone.BaseWidthMetres, 0.0120, 0.0320);
        const double FlangeInnerLower = std::max(Cone.TipRadiusMetres * 0.60,
            OuterRadiusAt(Cone, FlangeLowerZ) - 1.30 * Cone.ShellThicknessMetres);
        const double FlangeOuterLower = FlangeInnerLower + FlangeProjection;
        const double FlangeInnerUpper = std::max(Cone.TipRadiusMetres * 0.60,
            OuterRadiusAt(Cone, FlangeUpperZ) - 1.30 * Cone.ShellThicknessMetres);
        const double FlangeOuterUpper = FlangeInnerUpper + FlangeProjection;
        const double FlangeLowerY = GroundY - FlangeLowerZ * Scale;
        const double FlangeUpperY = GroundY - FlangeUpperZ * Scale;
        const std::string BaseColour = Cone.WeightedBaseCondition ? "#26292e" : "#ff741c";
        Svg << "<rect class=\"tile\" x=\"" << CellX + 5.0 << "\" y=\"" << CellY + 5.0
            << "\" width=\"" << CellWidth - 10 << "\" height=\"" << CellHeight - 10 << "\" rx=\"8\"/>\n"
            << "<text class=\"title\" x=\"" << CellX + 14.0 << "\" y=\"" << CellY + 25.0 << "\">"
            << EscapeSvg(Cone.Name) << "</text>\n"
            << "<text class=\"meta\" x=\"" << CellX + 14.0 << "\" y=\"" << CellY + 42.0 << "\">H "
            << Cone.HeightMetres * InchesPerMetre << " in · base " << Cone.BaseWidthMetres * InchesPerMetre << " in</text>\n"
            << "<path d=\"M " << CentreX - BaseHalf + FootBevel << ' ' << BaseTopY
            << " L " << CentreX + BaseHalf - FootBevel << ' ' << BaseTopY
            << " L " << CentreX + BaseHalf << ' ' << BaseTopY + FootBevel
            << " L " << CentreX + BaseHalf << ' ' << GroundY - FootBevel
            << " L " << CentreX + BaseHalf - FootBevel << ' ' << GroundY
            << " L " << CentreX - BaseHalf + FootBevel << ' ' << GroundY
            << " L " << CentreX - BaseHalf << ' ' << GroundY - FootBevel
            << " L " << CentreX - BaseHalf << ' ' << BaseTopY + FootBevel
            << " Z\" fill=\"" << BaseColour << "\" stroke=\"#111316\" stroke-width=\"1\"/>\n"
            << "<path d=\"M " << CentreX + Cone.BodyBaseRadiusMetres * Scale << ' ' << GroundY
            << " L " << CentreX + Cone.ShoulderRadiusMetres * Scale << ' ' << GroundY - Cone.ShoulderHeightMetres * Scale
            << " L " << CentreX + Cone.TipRadiusMetres * Scale << ' ' << RimShoulderY
            << " L " << CentreX + (Cone.TipRadiusMetres + RimProjection) * Scale << ' ' << TipY
            << " L " << CentreX - (Cone.TipRadiusMetres - Cone.ShellThicknessMetres) * Scale << ' ' << TipY
            << " L " << CentreX - (Cone.TipRadiusMetres - Cone.ShellThicknessMetres) * Scale << ' ' << RimShoulderY
            << " L " << CentreX - (Cone.ShoulderRadiusMetres - Cone.ShellThicknessMetres) * Scale << ' ' << GroundY - Cone.ShoulderHeightMetres * Scale
            << " L " << CentreX - (Cone.BodyBaseRadiusMetres - Cone.ShellThicknessMetres) * Scale << ' ' << GroundY
            << " Z\" fill=\"#ff741c\" stroke=\"#7a3519\" stroke-width=\"1.1\"/>\n"
            << "<path d=\"M " << CentreX - FlangeInnerLower * Scale << ' ' << FlangeLowerY
            << " L " << CentreX - FlangeOuterLower * Scale << ' ' << FlangeLowerY
            << " L " << CentreX - FlangeOuterUpper * Scale << ' ' << FlangeUpperY
            << " L " << CentreX - FlangeInnerUpper * Scale << ' ' << FlangeUpperY << " Z M "
            << CentreX + FlangeInnerLower * Scale << ' ' << FlangeLowerY
            << " L " << CentreX + FlangeOuterLower * Scale << ' ' << FlangeLowerY
            << " L " << CentreX + FlangeOuterUpper * Scale << ' ' << FlangeUpperY
            << " L " << CentreX + FlangeInnerUpper * Scale << ' ' << FlangeUpperY
            << " Z\" fill=\"#ff741c\" stroke=\"#7a3519\" stroke-width=\"1\"/>\n";
        for (const SvgBand& Band : BandsFor(Cone))
        {
            const double LowRadius = std::max(Cone.TipRadiusMetres * 0.60, OuterRadiusAt(Cone, Band.LowerZ) - 0.00035);
            const double HighRadius = std::max(Cone.TipRadiusMetres * 0.55, OuterRadiusAt(Cone, Band.UpperZ) - 0.00035);
            const double BandTop = GroundY - Band.UpperZ * Scale;
            const double BandBottom = GroundY - Band.LowerZ * Scale;
            Svg << "<path d=\"M " << CentreX - LowRadius * Scale << ' ' << BandBottom
                << " L " << CentreX - HighRadius * Scale << ' ' << BandTop
                << " L " << CentreX + HighRadius * Scale << ' ' << BandTop
                << " L " << CentreX + LowRadius * Scale << ' ' << BandBottom
                << " Z\" fill=\"" << (Band.Orange ? "#ff9a38" : "#f4f5ef")
                << "\" stroke=\"#7a3519\" stroke-width=\"0.8\"/>\n";
        }
        Svg << "<text class=\"meta\" x=\"" << CellX + 14.0 << "\" y=\"" << CellY + CellHeight - 14.0
            << "\">Schematic profile · full detail in CAD</text>\n";
    }
    Svg << "<text x=\"12\" y=\"" << CellHeight * Rows + 11
        << "\" fill=\"#98a1ac\" font-family=\"Arial,sans-serif\" font-size=\"9\">Side-elevation schematic only; native Boolean and chamfer details are in the .solidarc models and actual-mesh hero. Not a manufacturing drawing or compliance certificate.</text>\n</svg>\n";
    return Svg.good();
}

bool VerifyNativeConeDetail(const SketcherDocument& Document, const std::string& Identifier)
{
    const std::size_t DifferenceCount = static_cast<std::size_t>(std::count_if(
        Document.Tree.Steps.begin(), Document.Tree.Steps.end(), [](const FeatureStep& Step)
        {
            return Step.Kind == FeatureStepCategory::Combine && Step.Combination == FeatureCombination::Difference &&
                   !Step.Target.empty() && !Step.Tool.empty();
        }));
    const std::size_t UnionCount = static_cast<std::size_t>(std::count_if(
        Document.Tree.Steps.begin(), Document.Tree.Steps.end(), [](const FeatureStep& Step)
        {
            return Step.Kind == FeatureStepCategory::Combine && Step.Combination == FeatureCombination::Union &&
                   !Step.Target.empty() && !Step.Tool.empty();
        }));
    std::size_t ChamferCount = 0u;
    bool PersistentReferences = true;
    for (const FeatureStep& Step : Document.Tree.Steps)
    {
        if (Step.Kind != FeatureStepCategory::Blend || Step.Shape != BlendProfile::Chamfer) continue;
        ++ChamferCount;
        PersistentReferences = PersistentReferences && !Step.Target.empty() && !Step.References.empty() &&
            std::all_of(Step.References.begin(), Step.References.end(),
                        [](const ConnectivityReference& Reference)
                        {
                            return Reference.Kind == ReferenceCategory::Edge &&
                                   !Reference.Name.empty() && Reference.Signature.CapturedCondition;
                        });
    }
    return Verify(DifferenceCount >= 2u && UnionCount >= 1u && ChamferCount >= 3u && PersistentReferences,
                  std::string(Identifier) + " retains native Boolean bore/relief cuts, a shell/flange union and edge-referenced chamfers");
}

bool VerifyResearchedReflectorDimensions(const SolidArcTrafficConeDescriptor& Cone, const SketcherDocument& Document)
{
    const auto Parameter = [&](const std::string& Name) -> const FeatureParameter*
    {
        const auto Found = std::find_if(Document.Tree.Parameters.begin(), Document.Tree.Parameters.end(),
                                        [&](const FeatureParameter& Entry) { return Entry.Name == Name; });
        return Found == Document.Tree.Parameters.end() ? nullptr : &*Found;
    };
    const auto Near = [](double A, double B) { return std::abs(A - B) <= 1.0e-9; };
    const auto CheckBand = [&](std::size_t Index, double LowerZ, double Height)
    {
        const std::string Prefix = std::string(Cone.Identifier) + "_Band" + std::to_string(Index + 1u) + "_";
        const FeatureParameter* Lower = Parameter(Prefix + "LowerZ");
        const FeatureParameter* BandHeight = Parameter(Prefix + "Height");
        return Lower && BandHeight && Near(Lower->Value, LowerZ) && Near(BandHeight->Value, Height);
    };
    const auto CheckMatcap = [&](const std::string& Caption, const std::string& Expected)
    {
        const std::string ExpectedCaption = std::string(Cone.Name) + " · " + Caption;
        std::size_t Matches = 0u;
        bool AllCorrect = true;
        for (const auto& [BodyKey, BodyCaption] : Document.Captions)
        {
            if (BodyCaption != ExpectedCaption) continue;
            ++Matches;
            const auto Matcap = Document.Appearance.BodyMatcaps.find(BodyKey);
            AllCorrect = AllCorrect && Matcap != Document.Appearance.BodyMatcaps.end() && Matcap->second == Expected;
        }
        return Matches > 0u && AllCorrect;
    };

    if (Cone.Ordinal == SolidArcTrafficConeOrdinal::Reflective28Inch ||
        Cone.Ordinal == SolidArcTrafficConeOrdinal::Weighted28Inch ||
        Cone.Ordinal == SolidArcTrafficConeOrdinal::HeavyDuty36Inch)
    {
        return Verify(CheckBand(0u, Cone.HeightMetres - 9.5 * 0.0254, 6.0 * 0.0254) &&
                      CheckBand(1u, Cone.HeightMetres - 15.5 * 0.0254, 4.0 * 0.0254) &&
                      CheckMatcap("Upper 6-inch reflective band", "Ceramic") &&
                      CheckMatcap("Lower 4-inch reflective band", "Ceramic"),
                      std::string(Cone.Identifier) + " keeps the researched 6-inch / 4-inch reflector heights, 2-inch gap and white finish");
    }
    if (Cone.Ordinal == SolidArcTrafficConeOrdinal::HighConspicuity42Inch)
    {
        bool CorrectStripes = true;
        for (std::size_t Index = 0u; Index < 4u; ++Index)
        {
            const double LowerZ = Cone.HeightMetres - (9.0 + 6.5 * static_cast<double>(Index)) * 0.0254;
            const std::string Caption = (Index % 2u) == 0u ? "Orange reflective stripe" : "White reflective stripe";
            const std::string Matcap = (Index % 2u) == 0u ? "SafetyOrangePlastic" : "Ceramic";
            CorrectStripes = CorrectStripes && CheckBand(Index, LowerZ, 5.0 * 0.0254) && CheckMatcap(Caption, Matcap);
        }
        return Verify(CorrectStripes,
                      std::string(Cone.Identifier) + " keeps four alternating 5-inch stripes with 1.5-inch spaces and an orange top stripe");
    }
    const bool NoReflectors = std::none_of(Document.Tree.Parameters.begin(), Document.Tree.Parameters.end(),
        [&](const FeatureParameter& Entry) { return Entry.Name.starts_with(std::string(Cone.Identifier) + "_Band"); });
    return Verify(NoReflectors, std::string(Cone.Identifier) + " remains the intended unbanded variant");
}

bool ValidateModifierValuePromotion(const SketcherDocument& Source)
{
    SketcherDocument Probe = CloneSketcherDocument(Source);
    const auto FirstSolid = std::find_if(Probe.Summary.Bodies.begin(), Probe.Summary.Bodies.end(),
                                         [](const SketcherBodyFigures& Body) { return !Body.SheetCondition; });
    if (!Verify(FirstSolid != Probe.Summary.Bodies.end(), "modifier probe has a solid target")) return false;

    FeatureModifier Array{};
    Array.Kind = ModifierCategory::LinearArray;
    Array.Label = "ConeProbeArray#900";
    Array.Target = FirstSolid->Key;
    Array.Count = FeatureScalar{ 2.0 };
    Array.SecondaryCount = FeatureScalar{ 1.0 };
    Array.Distance = FeatureScalar{ 0.82 };
    Array.SecondaryDistance = FeatureScalar{ 0.30 };
    Array.Direction = { 1.0, 0.0, 0.0 };
    Array.SecondaryDirection = { 0.0, 1.0, 0.0 };
    const SketcherCommandOutcome Added = AddSketcherModifier(Probe, Array);
    if (!Verify(Added.AcceptedCondition, "add a linear modifier for variable-promotion proof")) return false;

    const SketcherCommandOutcome Saved = SaveModifierValueAsVariable(Probe, Array.Label, "Distance", "ConeArraySpacing");
    if (!Verify(Saved.AcceptedCondition, "promote modifier spacing to a named user variable")) return false;
    const auto Found = std::find_if(Probe.Tree.Modifiers.begin(), Probe.Tree.Modifiers.end(),
                                    [&](const FeatureModifier& Modifier) { return Modifier.Label == Array.Label; });
    if (!Verify(Found != Probe.Tree.Modifiers.end() && Found->Distance.Parameter == "ConeArraySpacing" &&
                std::abs(EvaluateFeatureValue(Probe.Tree, Found->Distance) - 0.82) < 1.0e-9,
                "saved modifier scalar is bound and preserves its value")) return false;

    const SketcherCommandOutcome Changed = AssignSketcherParameter(Probe, "ConeArraySpacing", 0.95);
    if (!Verify(Changed.AcceptedCondition && Probe.Summary.SoundCondition,
                "editing the promoted modifier variable regenerates a sound array")) return false;
    const FeatureModifier& Updated = *std::find_if(Probe.Tree.Modifiers.begin(), Probe.Tree.Modifiers.end(),
                                                    [&](const FeatureModifier& Modifier) { return Modifier.Label == Array.Label; });
    return Verify(std::abs(EvaluateFeatureValue(Probe.Tree, Updated.Distance) - 0.95) < 1.0e-9,
                  "promoted modifier variable remains live after parameter edit");
}
} // namespace

int main()
{
    const std::filesystem::path RepoRoot = FRONTIER_REPO_ROOT_DIR;
    const std::filesystem::path ContainerDir = RepoRoot / "Content/SolidArc/TrafficCones";
    const std::filesystem::path ImageDir = RepoRoot / "Exhibits/Images/SolidArcTrafficCones";
    std::filesystem::create_directories(ContainerDir);
    std::filesystem::create_directories(ImageDir);

    const auto& Cones = QuerySolidArcTrafficConeDescriptors();
    if (!Verify(Cones.size() == 10u, "catalogue contains exactly ten variants")) return 1;

    SolidArcCompileSettings Compile{};
    Compile.TessellationSagRatio = 1.8e-2;
    Compile.TargetMacroGridBudget = 96u;
    Compile.AuditSampleCount = 64u;
    Compile.BuildSpatialStructures = false;
    Compile.BakeSurfaceDistanceField = true;
    Compile.BakeVoxelVolume = false;

    std::vector<SketcherDocument> Documents;
    Documents.reserve(Cones.size());
    for (const SolidArcTrafficConeDescriptor& Cone : Cones)
    {
        std::string Diagnostic;
        SketcherDocument Document = ConstructSolidArcTrafficConeDocument(Cone.Ordinal, Diagnostic);
        if (!Verify(Diagnostic.empty(), std::string(Cone.Identifier) + " builds without refusal"))
        {
            std::fprintf(stderr, "  builder refusal: %s\n", Diagnostic.c_str());
            return 1;
        }
        if (!Verify(Document.Summary.PresentCondition && Document.Summary.SoundCondition &&
                    Document.Summary.Bodies.size() >= 2u && Document.Regeneration.Refused == 0,
                    std::string(Cone.Identifier) + " is a sound multi-body parametric model")) return 1;
        if (!Verify(Document.Tree.Parameters.size() >= 9u && !Document.Tree.Steps.empty(),
                    std::string(Cone.Identifier) + " exposes editable parameters and feature steps")) return 1;
        if (!Verify(Document.Dimensions.size() == 3u &&
                    std::count_if(Document.Dimensions.begin(), Document.Dimensions.end(),
                                  [](const SketcherDimension& Dimension) { return Dimension.Note == "H" && Dimension.VisibleCondition; }) == 1,
                    std::string(Cone.Identifier) + " has an associative overall-height dimension")) return 1;
        if (!VerifyNativeConeDetail(Document, std::string(Cone.Identifier))) return 1;
        if (!VerifyResearchedReflectorDimensions(Cone, Document)) return 1;

        SketcherDocument Edited = CloneSketcherDocument(Document);
        const double BeforeVolume = Edited.Summary.Volume;
        const SketcherCommandOutcome HeightEdit = AssignSketcherParameter(
            Edited, std::string(Cone.Identifier) + "_Height", Cone.HeightMetres * 1.04);
        if (!Verify(HeightEdit.AcceptedCondition && Edited.Summary.SoundCondition &&
                    std::abs(Edited.Summary.Volume - BeforeVolume) > 1.0e-8,
                    std::string(Cone.Identifier) + " height parameter changes a sound regenerated solid")) return 1;

        const std::string Toml = EncodeSketcherDocument(Document);
        const SketcherDocumentFile Parsed = DecodeSketcherDocument(Toml);
        if (!Verify(Parsed.Refusal.empty() && Parsed.Tree.Steps.size() == Document.Tree.Steps.size() &&
                    Parsed.Tree.Parameters.size() == Document.Tree.Parameters.size() &&
                    Parsed.Dimensions.size() == Document.Dimensions.size(),
                    std::string(Cone.Identifier) + " TOML roundtrips steps, parameters and dimensions")) return 1;

        const SketcherScene Scene = BuildSketcherScene(Document);
        if (!Verify(Scene.Refusal.empty() && !Scene.Corners.empty() && !Scene.Faces.empty(),
                    std::string(Cone.Identifier) + " creates CPU-tessellated geometry")) return 1;

        SolidArcFieldAuditMetrics Audit{};
        std::string EncodeDiagnostic;
        const std::filesystem::path Asset = ContainerDir / std::string(Cone.ContainerFilename);
        if (!Verify(SolidArcContainerEncoder::EncodeDocumentToFile(Document, Asset, Compile, {}, &Audit, EncodeDiagnostic) &&
                    Audit.SignAgreementPercent >= 95.0,
                    std::string(Cone.Identifier) + " encodes and passes the B-rep / SDF sign audit"))
        {
            std::fprintf(stderr, "  .solidarc encode refusal: %s; sign agreement %.2f%%\n",
                         EncodeDiagnostic.c_str(), Audit.SignAgreementPercent);
            return 1;
        }

        SolidArcRuntimeDocument Runtime{};
        std::string DecodeDiagnostic;
        if (!Verify(SolidArcContainerDecoder::DecodeFromFile(Asset, Runtime, DecodeDiagnostic) &&
                    Runtime.GeometryPresent && Runtime.CurvesPresent &&
                    !Runtime.Geometry.Network.Faces.empty() && !Runtime.Geometry.Network.Vertices.empty() &&
                    Runtime.Geometry.SurfaceSlots.size() == Document.Summary.Bodies.size(),
                    std::string(Cone.Identifier) + " runtime container roundtrips geometry and curves"))
        {
            std::fprintf(stderr, "  .solidarc decode refusal: %s\n", DecodeDiagnostic.c_str());
            return 1;
        }

        const std::size_t BooleanCount = static_cast<std::size_t>(std::count_if(
            Document.Tree.Steps.begin(), Document.Tree.Steps.end(),
            [](const FeatureStep& Step) { return Step.Kind == FeatureStepCategory::Combine; }));
        const std::size_t ChamferCount = static_cast<std::size_t>(std::count_if(
            Document.Tree.Steps.begin(), Document.Tree.Steps.end(),
            [](const FeatureStep& Step) { return Step.Kind == FeatureStepCategory::Blend && Step.Shape == BlendProfile::Chamfer; }));
        std::printf("[TrafficCones] %-23s | %4.0f in | %5.0f mm foot | %2zu bodies | %zu Booleans | %zu chamfers | sign %5.1f%% | %6.1f KiB\n",
                    Cone.Identifier.data(), Cone.HeightMetres * InchesPerMetre, Cone.BaseWidthMetres * 1000.0,
                    Document.Summary.Bodies.size(), BooleanCount, ChamferCount, Audit.SignAgreementPercent,
                    static_cast<double>(std::filesystem::file_size(Asset)) / 1024.0);
        std::fflush(stdout);
        Documents.push_back(std::move(Document));
    }

    if (!Verify(WriteCatalogSvg(ImageDir / "TrafficConeCatalogSheet.svg", Cones),
                "write the comparison silhouette sheet")) return 1;

    std::size_t ExpectedBodyCount = 0u;
    for (const SketcherDocument& Document : Documents) ExpectedBodyCount += Document.Summary.Bodies.size();
    std::string ComparisonDiagnostic;
    SketcherDocument Comparison = ConstructSolidArcTrafficConeComparisonDocument(ComparisonDiagnostic);
    if (!Verify(ComparisonDiagnostic.empty() && Comparison.Summary.SoundCondition && Comparison.Regeneration.Refused == 0 &&
                Comparison.Summary.Bodies.size() == ExpectedBodyCount && Comparison.Tree.Parameters.size() >= 90u,
                "comparison assembly preserves every independently selectable body from all ten variants"))
    {
        std::fprintf(stderr, "  comparison refusal: %s\n", ComparisonDiagnostic.c_str());
        return 1;
    }
    if (!VerifyNativeConeDetail(Comparison, "comparison assembly")) return 1;
    const std::size_t AssemblyBooleanCount = static_cast<std::size_t>(std::count_if(
        Comparison.Tree.Steps.begin(), Comparison.Tree.Steps.end(),
        [](const FeatureStep& Step) { return Step.Kind == FeatureStepCategory::Combine; }));
    const std::size_t AssemblyChamferCount = static_cast<std::size_t>(std::count_if(
        Comparison.Tree.Steps.begin(), Comparison.Tree.Steps.end(),
        [](const FeatureStep& Step) { return Step.Kind == FeatureStepCategory::Blend && Step.Shape == BlendProfile::Chamfer; }));
    if (!Verify(AssemblyBooleanCount == Cones.size() * 3u && AssemblyChamferCount == Cones.size() * 3u,
                "comparison tree preserves all three native Booleans and chamfers per cone")) return 1;
    const SketcherScene ComparisonScene = BuildSketcherScene(Comparison);
    if (!Verify(ComparisonScene.Refusal.empty() && !ComparisonScene.Corners.empty() &&
                ComparisonScene.Bodies.size() == ExpectedBodyCount,
                "comparison assembly creates a CPU scene with all separate bodies")) return 1;

    std::string PreviewDiagnostic;
    const std::filesystem::path HeroPath = ImageDir / "TrafficConeHero.png";
    if (!Verify(WriteSolidArcTrafficConeComparisonPng(ComparisonScene, Comparison, Cones,
                                                       HeroPath, PreviewDiagnostic),
                "rasterize the actual comparison CAD mesh into TrafficConeHero.png"))
    {
        std::fprintf(stderr, "  preview refusal: %s\n", PreviewDiagnostic.c_str());
        return 1;
    }

    const SketcherDocumentFile ParsedComparison = DecodeSketcherDocument(EncodeSketcherDocument(Comparison));
    if (!Verify(ParsedComparison.Refusal.empty() && ParsedComparison.Tree.Parameters.size() == Comparison.Tree.Parameters.size() &&
                ParsedComparison.Tree.Steps.size() == Comparison.Tree.Steps.size(),
                "comparison assembly TOML roundtrips its feature groups")) return 1;

    const std::filesystem::path ComparisonAsset = ContainerDir / "TrafficConeComparison.solidarc";
    std::string ComparisonEncodeDiagnostic;
    if (!Verify(SolidArcContainerEncoder::EncodeDocumentToFile(Comparison, ComparisonAsset, Compile, {}, nullptr,
                                                               ComparisonEncodeDiagnostic),
                "encode the combined comparison .solidarc"))
    {
        std::fprintf(stderr, "  comparison encode refusal: %s\n", ComparisonEncodeDiagnostic.c_str());
        return 1;
    }
    SolidArcRuntimeDocument ComparisonRuntime{};
    std::string ComparisonDecodeDiagnostic;
    if (!Verify(SolidArcContainerDecoder::DecodeFromFile(ComparisonAsset, ComparisonRuntime, ComparisonDecodeDiagnostic) &&
                ComparisonRuntime.GeometryPresent && ComparisonRuntime.CurvesPresent &&
                ComparisonRuntime.Geometry.SurfaceSlots.size() == ExpectedBodyCount,
                "comparison container roundtrips all cone bodies"))
    {
        std::fprintf(stderr, "  comparison decode refusal: %s\n", ComparisonDecodeDiagnostic.c_str());
        return 1;
    }

    if (!Verify(ValidateModifierValuePromotion(Documents[6]),
                "modifier scalar promotion produces a live named variable")) return 1;

    std::puts("[SolidArcTrafficConesValidation] ALL 10 DETAILED PROTOTYPES, 30 BOOLEAN STEPS, 30 CHAMFER STEPS AND THE 30-BODY CAD-MESH COMPARISON VALIDATED.");
    return 0;
}
