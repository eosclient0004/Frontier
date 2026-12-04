/*============================================================================================================================================
                                                  AUTOSPACEEDITORSCENEADAPTER.CPP
============================================================================================================================================*/
// 🧩 Frontier Editor & ProjectBrowser integration adapter populating AutoSpace's 3 Studio Lobbies inside Frontier Editor

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Source/Editor/AutoSpaceEditorSceneAdapter.h"

#include "Engine/Configuration/BuildConfiguration.h"

#if FRONTIER_PROFILE_EDITOR

#include "Engine/Components/Controls/InspectorSectionPrimitives.h"
#include "Engine/Lifecycle/ProjectEditorSceneRegistry.h"
#include "Engine/Mathematics/AxisCoordinates.h"
#include "Engine/Serialization/Container/TextFormatPrimitives.h"
#include "Source/Gameplay/LobbyLifecycle.h"
#include "Source/Serialization/AutoSpaceSpaceResourceArchive.h"

#include <algorithm>
#include <cctype>
#include <chrono>
#include <cmath>
#include <cstdio>
#include <limits>
#include <memory>
#include <string>
#include <utility>
#include <vector>

namespace AutoSpace
{

namespace
{

inline constexpr std::string_view IndustrialStaircaseStableId = "prop-industrial-staircase";
inline constexpr std::string_view IndustrialStaircaseDomainTag = "autospace:industrial-staircase";

struct IndustrialStaircaseEditorState
{
    IndustrialStaircaseParams Parameters             {};
    IndustrialStaircaseParams LastGeneratedParameters {};
    StudioMaterialPalette     MaterialPalette        {};
    std::filesystem::path     ParameterFilePath      {};
    uint32_t                  ActiveScalarDragId     = 0u;
    bool                      PendingGeometryRebuild = false;
    bool                      PendingParameterSave   = false;
    std::chrono::steady_clock::time_point LastGeometryRebuild {};
    std::chrono::steady_clock::time_point LastParameterSave   {};
    std::string               Diagnostic             {};
};

IndustrialStaircaseEditorState IndustrialStaircaseState {};

[[nodiscard]] std::string BuildIndustrialStaircaseSubtitle(const IndustrialStaircaseParams& Params)
{
    char Buffer[192] {};
    std::snprintf(
        Buffer,
        sizeof(Buffer),
        "SolidArc TOML · %u repeated treads · %.2f m run · guardrails %s",
        Params.StepCount,
        Params.TreadDepthMeters * static_cast<float>(Params.StepCount),
        Params.RailingsEnabled ? "on" : "off");
    return Buffer;
}

void InitializeIndustrialStaircaseEditorState(
    const std::filesystem::path& ProjectRoot,
    const StudioMaterialPalette& Palette)
{
    IndustrialStaircaseState = {};
    IndustrialStaircaseState.MaterialPalette   = Palette;
    IndustrialStaircaseState.ParameterFilePath = ProjectRoot / "Content" / "Props" / "IndustrialStaircase.toml";
    IndustrialStaircaseState.Parameters        = {};

    std::string LoadDiagnostic {};
    if (LoadIndustrialStaircaseParamsFromToml(
            IndustrialStaircaseState.ParameterFilePath,
            IndustrialStaircaseState.Parameters,
            LoadDiagnostic))
    {
        IndustrialStaircaseState.Diagnostic.clear();
    }
    else
    {
        IndustrialStaircaseState.Diagnostic = LoadDiagnostic;
    }
    IndustrialStaircaseState.Parameters.ClampToSafeBounds();
    IndustrialStaircaseState.LastGeneratedParameters = IndustrialStaircaseState.Parameters;
}

[[nodiscard]] StudioMaterialPalette ResolveIndustrialStaircasePalette(
    const Frontier::MaterialSpace::CompactMaterialRegister& Materials)
{
    StudioMaterialPalette Palette {};
    const auto FindSlot = [&](std::string_view Name) -> uint16_t
    {
        for (uint32_t Slot = 1u; Slot < Materials.QuerySlotCount(); ++Slot)
        {
            if (Materials.InspectAuthoredMaterial(static_cast<uint16_t>(Slot)).MaterialName == Name)
            {
                return static_cast<uint16_t>(Slot);
            }
        }
        return (Materials.QuerySlotCount() > 1u) ? 1u : 0u;
    };
    Palette.Slots[static_cast<std::size_t>(StudioMaterialCode::DarkMetal)]   = FindSlot("StudioDarkMetal");
    Palette.Slots[static_cast<std::size_t>(StudioMaterialCode::FanHousing)] = FindSlot("StudioFanHousing");
    Palette.Slots[static_cast<std::size_t>(StudioMaterialCode::SafetyYellow)] = FindSlot("StudioSafetyYellow");
    Palette.Slots[static_cast<std::size_t>(StudioMaterialCode::ChromeMetal)] = FindSlot("StudioChromeMetal");
    return Palette;
}

[[nodiscard]] bool MatchesAutoSpaceProjectFile(const std::filesystem::path& ProjectSpacePath)
{
    if (ProjectSpacePath.empty())
    {
        return false;
    }
    const std::string SuffixLower = Frontier::Serialization::LowercaseAscii(ProjectSpacePath.extension().string());
    const std::string StemLower   = Frontier::Serialization::LowercaseAscii(ProjectSpacePath.stem().string());
    return SuffixLower == ".projectspace" && StemLower == "autospace";
}

[[nodiscard]] StudioLobbyId ResolveLobbyFromVariant(uint32_t VariantIndex) noexcept
{
    switch (VariantIndex % 4u)
    {
        case 1u:  return StudioLobbyId::StudioLobby2ForestStage;
        case 2u:  return StudioLobbyId::StudioLobby3RacingGarage;
        case 3u:  return StudioLobbyId::StudioLobby4TrainingGround;
        case 0u:
        default:  return StudioLobbyId::StudioLobby1Cyclorama;
    }
}

[[nodiscard]] float ResolveLobbyExposureGain(StudioLobbyId LobbyId) noexcept
{
    switch (LobbyId)
    {
        case StudioLobbyId::StudioLobby2ForestStage:    return 1.22f;
        case StudioLobbyId::StudioLobby3RacingGarage:   return 1.20f;
        case StudioLobbyId::StudioLobby4TrainingGround: return 1.05f;
        case StudioLobbyId::StudioLobby1Cyclorama:
        default:                                        return 1.18f;
    }
}

void PopulateIndustrialStaircaseSmoothTriangles(
    const Frontier::SpatialAcceleration::ClusterPyramid& Pyramid,
    std::vector<Frontier::GeometricRaster::CachedLocalSmoothTriangle>& OutTriangles)
{
    using namespace Frontier::GeometricRaster;
    using namespace Frontier::Mathematics;

    OutTriangles.clear();
    for (const auto& Cluster : Pyramid.Clusters)
    {
        if (Cluster.HierarchyLevel != 0u)
        {
            continue;
        }
        for (uint32_t TriOrdinal = 0u; TriOrdinal < Cluster.TriangleCount; ++TriOrdinal)
        {
            const std::size_t TriIndex = static_cast<std::size_t>(Cluster.TriangleStartOffset) + TriOrdinal;
            if (TriIndex >= Pyramid.Triangles.size())
            {
                continue;
            }
            const auto& Tri = Pyramid.Triangles[TriIndex];
            if (Tri.VertexIndex0 >= Pyramid.Positions.size() ||
                Tri.VertexIndex1 >= Pyramid.Positions.size() ||
                Tri.VertexIndex2 >= Pyramid.Positions.size())
            {
                continue;
            }

            const Axis3D P0 = Pyramid.Positions[Tri.VertexIndex0];
            const Axis3D P1 = Pyramid.Positions[Tri.VertexIndex1];
            const Axis3D P2 = Pyramid.Positions[Tri.VertexIndex2];
            const Axis3D CrossN = EvaluateCross(P1 - P0, P2 - P0);
            if (EvaluateLengthSquared(CrossN) <= 1.0e-12f)
            {
                continue;
            }
            const Axis3D FlatN = NormalizeAxis(CrossN, { 0.0f, 0.0f, 1.0f });
            CachedLocalSmoothTriangle Cached {};
            Cached.Corner0 = P0;
            Cached.Corner1 = P1;
            Cached.Corner2 = P2;
            Cached.Normal0 = (Tri.PackedNormal0 != 0u)
                ? NormalizeAxis(Frontier::SpatialAcceleration::UnpackClusterOctahedralUnitVector(Tri.PackedNormal0), FlatN)
                : FlatN;
            Cached.Normal1 = (Tri.PackedNormal1 != 0u)
                ? NormalizeAxis(Frontier::SpatialAcceleration::UnpackClusterOctahedralUnitVector(Tri.PackedNormal1), FlatN)
                : FlatN;
            Cached.Normal2 = (Tri.PackedNormal2 != 0u)
                ? NormalizeAxis(Frontier::SpatialAcceleration::UnpackClusterOctahedralUnitVector(Tri.PackedNormal2), FlatN)
                : FlatN;
            Cached.MaterialSlotOverride = (Tri.MaterialOrdinal != 0u)
                ? Tri.MaterialOrdinal
                : static_cast<uint16_t>(0xFFFFu);
            OutTriangles.push_back(Cached);
        }
    }
}

[[nodiscard]] bool RebuildIndustrialStaircaseAsset(
    Frontier::GeometricRaster::ShowcaseWorldSceneBundle& Bundle,
    const IndustrialStaircaseParams&                    PreviousParams,
    const IndustrialStaircaseParams&                    NextParams,
    const StudioMaterialPalette&                        Palette,
    Frontier::OutlinerRecordEntry*                      OptionalOutlinerEntry,
    bool                                                PreserveBaseElevation)
{
    using namespace Frontier::GeometricRaster;
    using namespace Frontier::Mathematics;
    using namespace Frontier::SpatialAcceleration;

    auto NewAsset = std::make_unique<ShowcaseGeometryAsset>();
    StudioBuiltMesh Built = BuildIndustrialStaircaseSurface(NextParams, Palette);
    NewAsset->Network = std::move(Built.Network);
    ClusterLodBakeConfiguration BakeConfiguration {};
    BakeConfiguration.MaximumLevels             = 4u;
    BakeConfiguration.LockMaterialBoundaries    = true;
    BakeConfiguration.AuthoredFaceCornerNormals = std::move(Built.AuthoredCornerNormals);
    if (NewAsset->Network.Faces.empty() ||
        !NewAsset->Pyramid.BuildFromPolygonNetwork(NewAsset->Network, BakeConfiguration))
    {
        return false;
    }
    NewAsset->Pyramid.AnalyticalCapsules = std::move(Built.LocalAnalyticalCapsules);

    Axis3D MinLocal {
        std::numeric_limits<float>::max(),
        std::numeric_limits<float>::max(),
        std::numeric_limits<float>::max()
    };
    Axis3D MaxLocal {
        std::numeric_limits<float>::lowest(),
        std::numeric_limits<float>::lowest(),
        std::numeric_limits<float>::lowest()
    };
    for (const Axis3D& Position : NewAsset->Pyramid.Positions)
    {
        MinLocal.X = std::min(MinLocal.X, Position.X);
        MinLocal.Y = std::min(MinLocal.Y, Position.Y);
        MinLocal.Z = std::min(MinLocal.Z, Position.Z);
        MaxLocal.X = std::max(MaxLocal.X, Position.X);
        MaxLocal.Y = std::max(MaxLocal.Y, Position.Y);
        MaxLocal.Z = std::max(MaxLocal.Z, Position.Z);
    }
    if (NewAsset->Pyramid.Positions.empty())
    {
        return false;
    }
    const Scalar3D Extents {
        std::max(0.05f, MaxLocal.X - MinLocal.X),
        std::max(0.05f, MaxLocal.Y - MinLocal.Y),
        std::max(0.05f, MaxLocal.Z - MinLocal.Z)
    };

    const auto ExistingObject = std::find_if(
        Bundle.Objects.begin(),
        Bundle.Objects.end(),
        [](const ShowcaseWorldAssetEntry& Object) { return Object.StableIdentifier == IndustrialStaircaseStableId; });
    const bool HasObject = ExistingObject != Bundle.Objects.end();
    const std::size_t ObjectIndex = HasObject
        ? static_cast<std::size_t>(std::distance(Bundle.Objects.begin(), ExistingObject))
        : Bundle.Objects.size();
    if (!HasObject)
    {
        Bundle.Objects.emplace_back();
    }
    ShowcaseWorldAssetEntry& Object = Bundle.Objects[ObjectIndex];

    uint32_t InstanceIndex = Object.ClusterInstanceIndex;
    if (!HasObject || InstanceIndex >= Bundle.Scene.ClusterInstances.size())
    {
        InstanceIndex = static_cast<uint32_t>(Bundle.Scene.ClusterInstances.size());
        Bundle.Scene.ClusterInstances.emplace_back();
    }
    RigidClusterInstance& Instance = Bundle.Scene.ClusterInstances[InstanceIndex];

    Axis3D WorldPosition = HasObject ? Object.CenterWorld : Axis3D{ -7.5f, 3.0f, NextParams.OverallHeightMeters * 0.5f };
    if (OptionalOutlinerEntry != nullptr)
    {
        WorldPosition = { OptionalOutlinerEntry->PositionX, OptionalOutlinerEntry->PositionY, OptionalOutlinerEntry->PositionZ };
    }
    if (PreserveBaseElevation && HasObject)
    {
        const float BaseZ = WorldPosition.Z - PreviousParams.OverallHeightMeters * 0.5f;
        WorldPosition.Z   = BaseZ + NextParams.OverallHeightMeters * 0.5f;
    }
    else
    {
        WorldPosition.Z = NextParams.OverallHeightMeters * 0.5f;
    }

    std::size_t DynamicAssetIndex = Bundle.DynamicGeometryAssets.size();
    if (HasObject && Instance.PyramidAsset != nullptr)
    {
        for (std::size_t Idx = 0u; Idx < Bundle.DynamicGeometryAssets.size(); ++Idx)
        {
            if (Bundle.DynamicGeometryAssets[Idx] && &Bundle.DynamicGeometryAssets[Idx]->Pyramid == Instance.PyramidAsset)
            {
                DynamicAssetIndex = Idx;
                break;
            }
        }
    }
    if (DynamicAssetIndex < Bundle.DynamicGeometryAssets.size())
    {
        Bundle.DynamicGeometryAssets[DynamicAssetIndex] = std::move(NewAsset);
    }
    else
    {
        Bundle.DynamicGeometryAssets.push_back(std::move(NewAsset));
        DynamicAssetIndex = Bundle.DynamicGeometryAssets.size() - 1u;
    }
    ShowcaseGeometryAsset& OwnedAsset = *Bundle.DynamicGeometryAssets[DynamicAssetIndex];

    uint16_t MaterialSlot = Palette.Resolve(StudioMaterialCode::DarkMetal);
    if (MaterialSlot >= Bundle.Scene.MaterialRegister.QuerySlotCount())
    {
        MaterialSlot = 0u;
    }
    Instance.PyramidAsset        = &OwnedAsset.Pyramid;
    Instance.PreviousTranslation = Instance.WorldTranslation;
    Instance.WorldTranslation    = WorldPosition;
    if (!HasObject)
    {
        Instance.UniformScale     = 1.0f;
        Instance.NonUniformScale = { 1.0f, 1.0f, 1.0f };
    }
    if (OptionalOutlinerEntry != nullptr)
    {
        Instance.RotationXDegrees = OptionalOutlinerEntry->RotationX;
        Instance.RotationYDegrees = OptionalOutlinerEntry->RotationY;
        Instance.RotationZDegrees = OptionalOutlinerEntry->RotationZ;
    }
    Instance.LocalHalfExtents    = { Extents.X * 0.5f, Extents.Y * 0.5f, Extents.Z * 0.5f };
    Instance.MaterialSlot        = MaterialSlot;
    Instance.CastShadows         = true;
    Instance.VisibilityEnabled   = true;
    Instance.TransparentGlass    = false;

    Object.Title                = "Industrial Staircase · Modular";
    Object.StableIdentifier     = std::string(IndustrialStaircaseStableId);
    Object.DomainTag            = std::string(IndustrialStaircaseDomainTag);
    Object.Subtitle             = BuildIndustrialStaircaseSubtitle(NextParams);
    Object.AuthorNotes          =
        "TOML authoring: Projects/AutoSpace/Content/Props/IndustrialStaircase.toml. "
        "The shared StepCount and TreadDepth regenerate every repeated tread; authored corner normals feed cluster LODs "
        "and the surfel/ray scene acceleration tree.";
    Object.CenterWorld          = WorldPosition;
    Object.DimensionsMeters     = Extents;
    Object.AuthoredDimensions   = Extents;
    Object.RotationXDegrees     = Instance.RotationXDegrees;
    Object.RotationYDegrees     = Instance.RotationYDegrees;
    Object.RotationZDegrees     = Instance.RotationZDegrees;
    Object.MaterialSlot         = MaterialSlot;
    Object.MaterialTitle        = Bundle.Scene.MaterialRegister.InspectAuthoredMaterial(MaterialSlot).MaterialName;
    Object.ClusterInstanceIndex = InstanceIndex;
    Object.GlassShell           = false;
    Object.SphericalPrimitive   = false;
    Object.DedicatedMaterial    = false;
    Object.SlotToken            = OptionalOutlinerEntry != nullptr ? OptionalOutlinerEntry->Token : Object.SlotToken;
    PopulateIndustrialStaircaseSmoothTriangles(OwnedAsset.Pyramid, Object.LocalSmoothTriangles);

    if (OptionalOutlinerEntry != nullptr)
    {
        OptionalOutlinerEntry->CategoryLabel = "SolidArc · Parametric Prop";
        OptionalOutlinerEntry->DomainTag     = std::string(IndustrialStaircaseDomainTag);
        OptionalOutlinerEntry->Subtitle      = Object.Subtitle;
        OptionalOutlinerEntry->AuthorNotes   = Object.AuthorNotes;
        OptionalOutlinerEntry->PositionX     = WorldPosition.X;
        OptionalOutlinerEntry->PositionY     = WorldPosition.Y;
        OptionalOutlinerEntry->PositionZ     = WorldPosition.Z;
        OptionalOutlinerEntry->RotationX     = Instance.RotationXDegrees;
        OptionalOutlinerEntry->RotationY     = Instance.RotationYDegrees;
        OptionalOutlinerEntry->RotationZ     = Instance.RotationZDegrees;
        OptionalOutlinerEntry->ScaleX        = Extents.X;
        OptionalOutlinerEntry->ScaleY        = Extents.Y;
        OptionalOutlinerEntry->ScaleZ        = Extents.Z;
    }
    RebuildShowcaseSceneAcceleration(Bundle);
    return true;
}

[[nodiscard]] bool SameIndustrialStaircaseParameters(
    const IndustrialStaircaseParams& A,
    const IndustrialStaircaseParams& B) noexcept
{
    constexpr float Epsilon = 1.0e-5f;
    return A.StepCount == B.StepCount &&
           A.RailingsEnabled == B.RailingsEnabled &&
           std::fabs(A.OverallHeightMeters - B.OverallHeightMeters) <= Epsilon &&
           std::fabs(A.WidthMeters - B.WidthMeters) <= Epsilon &&
           std::fabs(A.TreadDepthMeters - B.TreadDepthMeters) <= Epsilon &&
           std::fabs(A.TreadThicknessMeters - B.TreadThicknessMeters) <= Epsilon &&
           std::fabs(A.RailHeightMeters - B.RailHeightMeters) <= Epsilon;
}

void DrawIndustrialStaircasePreview(
    Frontier::PixelSpace&                 Surface,
    Frontier::Rectangle2D                 Bounds,
    const IndustrialStaircaseParams&      Params)
{
    using namespace Frontier;
    const ColorRgba PreviewFill { 17u, 19u, 22u, 255u };
    const ColorRgba PreviewEdge { 51u, 57u, 64u, 255u };
    const ColorRgba Steel       { 178u, 188u, 198u, 255u };
    const ColorRgba DarkSteel   { 92u, 104u, 116u, 255u };
    const ColorRgba Safety      { 239u, 184u, 57u, 255u };

    Surface.FillRectangle(Bounds, PreviewFill, 12.0f);
    Surface.StrokeRectangle(Bounds, PreviewEdge, 12.0f, 1.0f);

    const float Run = Params.TreadDepthMeters * static_cast<float>(Params.StepCount);
    char Caption[128] {};
    std::snprintf(
        Caption,
        sizeof(Caption),
        "%u TREADS  ·  %.2f m RISE  ·  %.2f m RUN",
        Params.StepCount,
        Params.OverallHeightMeters,
        Run);
    WorkspaceAppearance::ConstructTruncatedText(
        Surface,
        FontWeightClass::Medium,
        { Bounds.X + 12.0f, Bounds.Y + 10.0f },
        Bounds.Width - 24.0f,
        9.0f,
        ColorRgba{ 168u, 177u, 188u, 255u },
        Caption);

    const float StairRun = std::max(0.1f, Run + 0.25f);
    const float StairRise = std::max(0.1f, Params.OverallHeightMeters + Params.RailHeightMeters + 0.25f);
    const float PxPerMeter = std::max(
        1.0f,
        std::min((Bounds.Width - 36.0f) / StairRun, (Bounds.Height - 43.0f) / StairRise));
    const float OriginX = Bounds.X + 18.0f + 0.10f * PxPerMeter;
    const float BaselineY = Bounds.Bottom() - 14.0f;
    const float RisePx = Params.OverallHeightMeters / static_cast<float>(Params.StepCount) * PxPerMeter;
    const float GoingPx = Params.TreadDepthMeters * PxPerMeter;
    const float TreadPx = std::clamp(Params.TreadThicknessMeters * PxPerMeter, 2.0f, 5.0f);
    const float EndX = OriginX + Run * PxPerMeter;

    Surface.StrokeLine(
        { OriginX - 6.0f, BaselineY + 2.0f },
        { std::min(Bounds.Right() - 12.0f, EndX + 7.0f), BaselineY + 2.0f },
        DarkSteel,
        1.0f);
    Surface.StrokeLine(
        { OriginX, BaselineY - 2.0f },
        { EndX, BaselineY - Params.OverallHeightMeters * PxPerMeter + 3.0f },
        DarkSteel,
        3.0f);

    for (uint32_t Step = 0u; Step < Params.StepCount; ++Step)
    {
        const float X = OriginX + static_cast<float>(Step) * GoingPx;
        const float TopY = BaselineY - static_cast<float>(Step + 1u) * RisePx;
        const float PlateWidth = std::max(3.0f, GoingPx * 0.90f);
        Surface.FillRectangle({ X, TopY, PlateWidth, TreadPx }, Steel, 1.5f);
        Surface.FillRectangle({ X + std::max(0.0f, PlateWidth - 3.0f), TopY - 0.5f, 2.0f, TreadPx + 1.0f }, Safety, 0.8f);
        Surface.FillRectangle({ X + PlateWidth * 0.35f, TopY + TreadPx + 1.0f, 2.0f, 2.0f }, DarkSteel, 0.6f);
        Surface.FillRectangle({ X + PlateWidth * 0.62f, TopY + TreadPx + 1.0f, 2.0f, 2.0f }, DarkSteel, 0.6f);
    }

    if (Params.RailingsEnabled)
    {
        const float RailXStart = OriginX - 4.0f;
        const float RailXEnd = EndX + 4.0f;
        const float RailYStart = BaselineY - Params.RailHeightMeters * PxPerMeter;
        const float RailYEnd = BaselineY - (Params.OverallHeightMeters + Params.RailHeightMeters) * PxPerMeter;
        Surface.StrokeLine({ RailXStart, RailYStart }, { RailXEnd, RailYEnd }, Steel, 2.8f);
        Surface.StrokeLine(
            { RailXStart + 1.0f, RailYStart + Params.RailHeightMeters * PxPerMeter * 0.47f },
            { RailXEnd - 1.0f, RailYEnd + Params.RailHeightMeters * PxPerMeter * 0.47f },
            DarkSteel,
            1.7f);

        const uint32_t PostStride = std::max(1u, Params.StepCount / 6u);
        for (uint32_t Step = 0u; Step <= Params.StepCount; Step += PostStride)
        {
            const float Fraction = static_cast<float>(Step) / static_cast<float>(Params.StepCount);
            const float X = OriginX + Fraction * Run * PxPerMeter;
            const float DeckY = BaselineY - Fraction * Params.OverallHeightMeters * PxPerMeter;
            const float HandY = DeckY - Params.RailHeightMeters * PxPerMeter;
            Surface.StrokeLine({ X, DeckY }, { X, HandY }, Steel, 1.7f);
        }
    }
}

[[nodiscard]] float RenderIndustrialStaircaseInspector(
    Frontier::PixelSpace&                                  Surface,
    Frontier::Rectangle2D                                  ScrollViewport,
    float                                                  LeftX,
    float                                                  TopY,
    float                                                  InnerWidth,
    Frontier::OutlinerRecordEntry&                         Entry,
    const Frontier::PaneInputReading&                      Input,
    Frontier::GeometricRaster::ShowcaseWorldSceneBundle&   Bundle,
    bool&                                                  OutGeometryMutated)
{
    using namespace Frontier;
    using namespace Frontier::InspectorPrimitives;
    using namespace std::chrono_literals;

    OutGeometryMutated = false;
    if (Entry.DomainTag != IndustrialStaircaseDomainTag)
    {
        return 0.0f;
    }

    IndustrialStaircaseEditorState& State = IndustrialStaircaseState;
    if (State.ParameterFilePath.empty())
    {
        State.Parameters = {};
        State.LastGeneratedParameters = State.Parameters;
        State.ParameterFilePath = std::filesystem::current_path() / "Projects" / "AutoSpace" / "Content" / "Props" / "IndustrialStaircase.toml";
    }

    const auto Now = std::chrono::steady_clock::now();
    const IndustrialStaircaseParams BeforeEdit = State.Parameters;
    bool ForceSave = false;

    const float CardTop = TopY + 10.0f;
    const float CardHeight = 792.0f;
    const Rectangle2D CardBounds { LeftX, CardTop, InnerWidth, CardHeight };
    ConstructSectionSurface(Surface, CardBounds, "SolidArc parameter set", "LIVE REBUILD");

    const float PadX = InspectorMetrics::SectionPadX;
    const float BodyX = LeftX + PadX;
    const float BodyW = std::max(88.0f, InnerWidth - PadX * 2.0f);
    const Rectangle2D PreviewBounds { BodyX, CardTop + 52.0f, BodyW, 106.0f };
    DrawIndustrialStaircasePreview(Surface, PreviewBounds, State.Parameters);

    bool AnyControlChanged = false;
    float FieldY = PreviewBounds.Bottom() + 13.0f;
    FieldY = ConstructScalarFieldRow(
        Surface, BodyX, FieldY, BodyW, 93501u, "Overall rise", "m", "%.2f", 1.20f, 6.00f,
        State.Parameters.OverallHeightMeters, State.ActiveScalarDragId, Input, AnyControlChanged);
    FieldY = ConstructScalarFieldRow(
        Surface, BodyX, FieldY, BodyW, 93502u, "Clear width", "m", "%.2f", 0.75f, 2.80f,
        State.Parameters.WidthMeters, State.ActiveScalarDragId, Input, AnyControlChanged);

    float StepCountValue = static_cast<float>(State.Parameters.StepCount);
    bool StepCountControlChanged = false;
    FieldY = ConstructScalarFieldRow(
        Surface, BodyX, FieldY, BodyW, 93503u, "Shared tread count", "steps", "%.0f", 6.0f, 28.0f,
        StepCountValue, State.ActiveScalarDragId, Input, StepCountControlChanged);
    if (StepCountControlChanged)
    {
        State.Parameters.StepCount = static_cast<uint32_t>(std::lround(StepCountValue));
        AnyControlChanged = true;
    }

    FieldY = ConstructScalarFieldRow(
        Surface, BodyX, FieldY, BodyW, 93504u, "Tread going", "m", "%.2f", 0.18f, 0.36f,
        State.Parameters.TreadDepthMeters, State.ActiveScalarDragId, Input, AnyControlChanged);
    FieldY = ConstructScalarFieldRow(
        Surface, BodyX, FieldY, BodyW, 93505u, "Plate thickness", "m", "%.3f", 0.035f, 0.100f,
        State.Parameters.TreadThicknessMeters, State.ActiveScalarDragId, Input, AnyControlChanged);
    FieldY = ConstructScalarFieldRow(
        Surface, BodyX, FieldY, BodyW, 93506u, "Handrail height", "m", "%.2f", 0.65f, 1.25f,
        State.Parameters.RailHeightMeters, State.ActiveScalarDragId, Input, AnyControlChanged);

    FieldY += 2.0f;
    bool RailingChanged = false;
    FieldY = ConstructToggleFieldRow(
        Surface, BodyX, FieldY, BodyW, "Mirrored guardrails", State.Parameters.RailingsEnabled, Input, RailingChanged);
    AnyControlChanged = AnyControlChanged || RailingChanged;

    State.Parameters.ClampToSafeBounds();
    const bool ParametersChanged = !SameIndustrialStaircaseParameters(BeforeEdit, State.Parameters);

    const float Run = State.Parameters.TreadDepthMeters * static_cast<float>(State.Parameters.StepCount);
    char DerivedLine[192] {};
    std::snprintf(
        DerivedLine,
        sizeof(DerivedLine),
        "Run %.2f m  ·  Rise / step %.3f m  ·  Width %.2f m",
        Run,
        State.Parameters.OverallHeightMeters / static_cast<float>(State.Parameters.StepCount),
        State.Parameters.WidthMeters);
    WorkspaceAppearance::ConstructTruncatedText(
        Surface, FontWeightClass::Medium, { BodyX, FieldY + 2.0f }, BodyW, 9.5f,
        ColorRgba{ 189u, 197u, 207u, 255u }, DerivedLine);
    WorkspaceAppearance::ConstructTruncatedText(
        Surface, FontWeightClass::Regular, { BodyX, FieldY + 20.0f }, BodyW, 9.0f,
        InspectorMetrics::DimInk, "One shared count regenerates every tread, nosing, grip bar and bracket.");

    const float ButtonY = FieldY + 41.0f;
    const float ButtonGap = 8.0f;
    const float ButtonW = std::max(40.0f, (BodyW - ButtonGap) * 0.5f);
    const Rectangle2D ResetButton { BodyX, ButtonY, ButtonW, 30.0f };
    const Rectangle2D SaveButton { BodyX + ButtonW + ButtonGap, ButtonY, ButtonW, 30.0f };
    RegisterInteractiveRect(ResetButton);
    RegisterInteractiveRect(SaveButton);
    const bool ResetClicked = ConstructSectionActionButton(Surface, ResetButton.X, ButtonY, ButtonW, "Reset defaults", Input);
    const bool SaveClicked = ConstructSectionActionButton(Surface, SaveButton.X, ButtonY, ButtonW, "Save TOML now", Input, true);
    if (ResetClicked)
    {
        State.Parameters = {};
    }
    if (SaveClicked)
    {
        ForceSave = true;
    }

    if (ParametersChanged || ResetClicked)
    {
        State.Parameters.ClampToSafeBounds();
        State.PendingGeometryRebuild = true;
        State.PendingParameterSave = true;
        State.LastParameterSave = Now;
        State.Diagnostic.clear();
    }
    if (ForceSave)
    {
        State.PendingParameterSave = true;
        State.LastParameterSave = Now - 1s;
    }

    const bool IsDragging = State.ActiveScalarDragId != 0u;
    const bool RebuildDue = State.PendingGeometryRebuild &&
        (!IsDragging || Now - State.LastGeometryRebuild >= 70ms);
    if (RebuildDue)
    {
        if (RebuildIndustrialStaircaseAsset(
                Bundle,
                State.LastGeneratedParameters,
                State.Parameters,
                State.MaterialPalette,
                &Entry,
                true))
        {
            State.LastGeneratedParameters = State.Parameters;
            State.PendingGeometryRebuild = false;
            State.LastGeometryRebuild = Now;
            OutGeometryMutated = true;
            State.Diagnostic = "Live mesh and scene acceleration rebuilt.";
        }
        else
        {
            State.PendingGeometryRebuild = false;
            State.Diagnostic = "Staircase mesh rebuild failed; the previous geometry is still active.";
        }
    }

    if (State.PendingParameterSave && !IsDragging && (ForceSave || Now - State.LastParameterSave >= 400ms))
    {
        std::string SaveDiagnostic {};
        if (SaveIndustrialStaircaseParamsToToml(State.ParameterFilePath, State.Parameters, SaveDiagnostic))
        {
            State.PendingParameterSave = false;
            State.Diagnostic = "Saved named parameters to IndustrialStaircase.toml.";
        }
        else
        {
            State.PendingParameterSave = false;
            State.Diagnostic = SaveDiagnostic;
        }
    }

    const ColorRgba StatusInk = State.Diagnostic.find("failed") != std::string::npos ||
                                State.Diagnostic.find("Unable") != std::string::npos
        ? ColorRgba{ 238u, 139u, 120u, 255u }
        : ColorRgba{ 127u, 194u, 151u, 255u };
    WorkspaceAppearance::ConstructTruncatedText(
        Surface,
        FontWeightClass::Regular,
        { BodyX, ButtonY + 41.0f },
        BodyW,
        9.0f,
        StatusInk,
        State.PendingGeometryRebuild ? "Rebuilding shared tread array…" :
            (State.PendingParameterSave ? "Autosaving named parameters…" :
                (State.Diagnostic.empty() ? "Persistent authoring file · IndustrialStaircase.toml" : State.Diagnostic)));

    (void)AnyControlChanged;
    (void)ScrollViewport;
    return CardBounds.Bottom() + InspectorMetrics::SectionGap - TopY;
}

[[nodiscard]] bool QueryAutoSpaceBrowserDescriptor(
    const std::filesystem::path&                  ProjectSpacePath,
    const std::filesystem::path&                  RepositoryRoot,
    Frontier::Lifecycle::ProjectBrowserDisplayDescriptor& OutDescriptor)
{
    OutDescriptor.SummaryCaption = "Automotive Showcase · 4 Lobbies · Game & Editor";
    OutDescriptor.Description =
        "AutoSpace interactive automotive project with 4 selectable lobbies (Cyclorama, Forest Soundstage, "
        "Racing Garage, Training Ground), Jolt vehicle physics, live Eulerian tire smoke, studio lighting, and Game Mode.";
    OutDescriptor.ViewTitles = {
        "Lobby 1 · Cyclorama",
        "Lobby 2 · Forest Soundstage",
        "Lobby 3 · Racing Garage",
        "Lobby 4 · Training Ground",
    };

    const std::filesystem::path ProjectRoot    = ProjectSpacePath.has_parent_path() ? ProjectSpacePath.parent_path() : (RepositoryRoot / "Projects" / "AutoSpace");
    const std::filesystem::path ScreenshotsDir = ProjectRoot / "Saved" / "Screenshots";
    const std::filesystem::path ExhibitsDir    = RepositoryRoot / "Exhibits" / "Images" / "AutoSpace";
    const std::array<std::filesystem::path, 4> FallbackThumbs = {{
        ExhibitsDir / "studio-lobby-Hero34-VulkanGi.png",
        ExhibitsDir / "studio-lobby-2-Hero34-VulkanGi.png",
        ExhibitsDir / "studio-lobby-3-Hero34-VulkanGi.png",
        {},
    }};

    OutDescriptor.ViewThumbnailPaths.resize(4u);
    std::error_code ExistEc {};
    for (std::size_t Idx = 0u; Idx < 4u; ++Idx)
    {
        const std::filesystem::path RuntimeShot = ScreenshotsDir / ("Level_" + std::to_string(Idx) + ".png");
        if (std::filesystem::exists(RuntimeShot, ExistEc) && !ExistEc)
        {
            OutDescriptor.ViewThumbnailPaths[Idx] = RuntimeShot;
        }
        else if (!FallbackThumbs[Idx].empty() && std::filesystem::exists(FallbackThumbs[Idx], ExistEc) && !ExistEc)
        {
            OutDescriptor.ViewThumbnailPaths[Idx] = FallbackThumbs[Idx];
        }
        else
        {
            OutDescriptor.ViewThumbnailPaths[Idx] = RuntimeShot;
        }
    }
    return true;
}

[[nodiscard]] bool ConstructAutoSpaceEditorScene(
    const Frontier::Lifecycle::ProjectEditorSceneRequest& Request,
    Frontier::GeometricRaster::ShowcaseWorldSceneBundle&  OutBundle,
    Frontier::Lifecycle::ProjectEditorSceneResult&        OutResult,
    std::string&                                          OutDiagnostic)
{
    using namespace Frontier::GeometricRaster;
    using namespace Frontier::Mathematics;
    using namespace Frontier::SpatialAcceleration;

    const StudioLobbyId SelectedLobby = ResolveLobbyFromVariant(Request.SceneVariantIndex);
    const std::string   LobbyLabel(LobbyPolicyEngine::QueryLabel(SelectedLobby));

    // Phase 4: Prefer native disk-backed .WorldSpace / .MaterialSpace / .GeometrySpace (with embedded signed SDF)
    // / .PhotometrySpace assets when present under Projects/AutoSpace/Content/, falling back cleanly to procedural build.
    const std::filesystem::path ProjectRoot = Request.ProjectSpacePath.empty()
        ? (Request.RepositoryRoot / "Projects" / "AutoSpace")
        : Request.ProjectSpacePath.parent_path();
    if (SelectedLobby != StudioLobbyId::StudioLobby1Cyclorama)
    {
        IndustrialStaircaseState = {};
    }
    const std::filesystem::path LobbyWorldPath =
        AutoSpaceSpaceResourceArchive::ResolveLobbyWorldPath(ProjectRoot, SelectedLobby);
    std::error_code DiskCheckEc {};
    if (std::filesystem::exists(LobbyWorldPath, DiskCheckEc))
    {
        std::vector<LobbyLoadedCameraPreset> DiskExtraCameras;
        LobbyArchiveSummary                  DiskSummary {};
        std::string                          DiskDiag {};
        const bool DiskLoaded = AutoSpaceSpaceResourceArchive::LoadLobbyFromDisk(
            ProjectRoot,
            SelectedLobby,
            Request.ViewportWidthPx,
            Request.ViewportHeightPx,
            OutBundle,
            DiskExtraCameras,
            DiskSummary,
            DiskDiag);
        if (DiskLoaded)
        {
            bool DiskPropReady = true;
            if (SelectedLobby == StudioLobbyId::StudioLobby1Cyclorama)
            {
                IndustrialStaircaseState.MaterialPalette =
                    ResolveIndustrialStaircasePalette(OutBundle.Scene.MaterialRegister);
                InitializeIndustrialStaircaseEditorState(ProjectRoot, IndustrialStaircaseState.MaterialPalette);
                DiskPropReady = RebuildIndustrialStaircaseAsset(
                    OutBundle,
                    IndustrialStaircaseState.Parameters,
                    IndustrialStaircaseState.Parameters,
                    IndustrialStaircaseState.MaterialPalette,
                    nullptr,
                    false);
                if (DiskPropReady)
                {
                    IndustrialStaircaseState.LastGeneratedParameters = IndustrialStaircaseState.Parameters;
                }
                else
                {
                    std::fprintf(stderr, "[AutoSpaceEditor] Disk lobby loaded, but staircase rebuild failed; using procedural lobby.\n");
                }
            }
            if (DiskPropReady)
            {
                OutResult.SceneFolderTitle         = "AutoSpace · " + LobbyLabel;
                OutResult.SceneFolderSubtitle      = "Disk-backed .WorldSpace · Native Space Resources";
                OutResult.ActiveVariantTitle       = LobbyLabel;
                OutResult.PreferredLightingMode    = UnifiedLightingMode::ExactReference;
                OutResult.PreferredExposureGain    = ResolveLobbyExposureGain(SelectedLobby);
                OutResult.DisableStaticClipmapBake = true;
                OutResult.ExtraCameras.clear();
                for (const auto& CamPreset : DiskExtraCameras)
                {
                    Frontier::Lifecycle::ProjectSceneCameraEntry ExtraCam {};
                    ExtraCam.Title    = CamPreset.Label.empty() ? "Camera Preset" : CamPreset.Label;
                    ExtraCam.Subtitle = "AutoSpace Camera Preset (.WorldSpace)";
                    ExtraCam.Camera   = CamPreset.Camera;
                    OutResult.ExtraCameras.push_back(std::move(ExtraCam));
                }
                OutDiagnostic.clear();
                return true;
            }
            OutBundle = {};
        }
        else if (!DiskDiag.empty())
        {
            std::fprintf(stderr, "[AutoSpaceEditor] Disk lobby load failed, using procedural lobby: %s\n", DiskDiag.c_str());
        }
    }

    LobbyPolicy Policy = LobbyPolicyEngine::BuildDefault(SelectedLobby);
    Policy.EnableHeroVehiclePhysics   = false;
    Policy.EnableEngineParticles      = false;

    LobbyLifecycle LobbyBuilder {};
    if (!LobbyBuilder.InitializeAndBuild(Request.RepositoryRoot, Policy, OutDiagnostic))
    {
        return false;
    }

    OutBundle = {};

    const auto& SrcScene      = LobbyBuilder.InspectWorldScene();
    const auto& SrcGeometries = LobbyBuilder.InspectGeometryAssets();

    OutBundle.Scene.MaterialRegister     = SrcScene.MaterialRegister;
    if (SelectedLobby == StudioLobbyId::StudioLobby1Cyclorama)
    {
        const StudioMaterialPalette StaircasePalette =
            ResolveIndustrialStaircasePalette(OutBundle.Scene.MaterialRegister);
        InitializeIndustrialStaircaseEditorState(ProjectRoot, StaircasePalette);
        IndustrialStaircaseState.Parameters = LobbyBuilder.InspectIndustrialStaircaseParams();
        IndustrialStaircaseState.LastGeneratedParameters = IndustrialStaircaseState.Parameters;
    }
    OutBundle.Scene.AreaLights           = SrcScene.AreaLights;
    OutBundle.Scene.PhotometricRadiators = SrcScene.PhotometricRadiators;
    OutBundle.Scene.PhotometricProfiles  = SrcScene.PhotometricProfiles;
    OutBundle.Scene.Atmosphere           = SrcScene.Atmosphere;
    OutBundle.Scene.Sun                  = SrcScene.Sun;
    OutBundle.Scene.SkyRadiance          = SrcScene.SkyRadiance;
    OutBundle.Scene.Portals              = SrcScene.Portals;

    const std::size_t InstanceCount = std::min(SrcGeometries.size(), SrcScene.ClusterInstances.size());
    OutBundle.DynamicGeometryAssets.reserve(InstanceCount);
    OutBundle.Scene.ClusterInstances.reserve(InstanceCount);
    OutBundle.Objects.reserve(InstanceCount);

    for (std::size_t Idx = 0u; Idx < InstanceCount; ++Idx)
    {
        const auto& SrcGeometry = SrcGeometries[Idx];
        if (!SrcGeometry)
        {
            continue;
        }

        auto DynGeometry     = std::make_unique<ShowcaseGeometryAsset>();
        DynGeometry->Network = SrcGeometry->Network;
        DynGeometry->Pyramid = SrcGeometry->Pyramid;

        Axis3D MinLocal {
            std::numeric_limits<float>::max(),
            std::numeric_limits<float>::max(),
            std::numeric_limits<float>::max()
        };
        Axis3D MaxLocal {
            std::numeric_limits<float>::lowest(),
            std::numeric_limits<float>::lowest(),
            std::numeric_limits<float>::lowest()
        };
        for (const Axis3D& Pos : DynGeometry->Pyramid.Positions)
        {
            MinLocal.X = std::min(MinLocal.X, Pos.X);
            MinLocal.Y = std::min(MinLocal.Y, Pos.Y);
            MinLocal.Z = std::min(MinLocal.Z, Pos.Z);
            MaxLocal.X = std::max(MaxLocal.X, Pos.X);
            MaxLocal.Y = std::max(MaxLocal.Y, Pos.Y);
            MaxLocal.Z = std::max(MaxLocal.Z, Pos.Z);
        }
        if (DynGeometry->Pyramid.Positions.empty())
        {
            MinLocal = { -0.5f, -0.5f, -0.5f };
            MaxLocal = {  0.5f,  0.5f,  0.5f };
        }

        RigidClusterInstance Inst = SrcScene.ClusterInstances[Idx];
        Inst.PyramidAsset         = &DynGeometry->Pyramid;
        const Scalar3D Extents {
            std::max(0.05f, (MaxLocal.X - MinLocal.X) * Inst.UniformScale),
            std::max(0.05f, (MaxLocal.Y - MinLocal.Y) * Inst.UniformScale),
            std::max(0.05f, (MaxLocal.Z - MinLocal.Z) * Inst.UniformScale)
        };
        Inst.LocalHalfExtents = { Extents.X * 0.5f, Extents.Y * 0.5f, Extents.Z * 0.5f };

        const uint32_t ClusterIdx = static_cast<uint32_t>(OutBundle.Scene.ClusterInstances.size());
        OutBundle.Scene.ClusterInstances.push_back(Inst);

        ShowcaseWorldAssetEntry ObjEntry {};
        ObjEntry.Title                  = SrcGeometry->DisplayTitle.empty() ? SrcGeometry->StableId : SrcGeometry->DisplayTitle;
        ObjEntry.StableIdentifier       = SrcGeometry->StableId;
        if (SrcGeometry->StableId == IndustrialStaircaseStableId)
        {
            ObjEntry.DomainTag = std::string(IndustrialStaircaseDomainTag);
        }
        ObjEntry.ParentStableIdentifier = SrcGeometry->ParentStableId;
        ObjEntry.Subtitle               = SrcGeometry->Subtitle.empty() ? "AutoSpace Lobby Geometry" : SrcGeometry->Subtitle;
        ObjEntry.AuthorNotes            = "Constructed by AutoSpace LobbyLifecycle inside MainWorld.WorldSpace.";
        ObjEntry.CenterWorld            = Inst.WorldTranslation;
        ObjEntry.DimensionsMeters       = Extents;
        ObjEntry.AuthoredDimensions     = Extents;
        ObjEntry.RotationXDegrees       = Inst.RotationXDegrees;
        ObjEntry.RotationYDegrees       = Inst.RotationYDegrees;
        ObjEntry.RotationZDegrees       = Inst.RotationZDegrees;
        ObjEntry.MaterialSlot           = Inst.MaterialSlot;
        ObjEntry.ClusterInstanceIndex = ClusterIdx;
        ObjEntry.MaterialTitle        =
            OutBundle.Scene.MaterialRegister.InspectAuthoredMaterial(Inst.MaterialSlot).MaterialName;

        for (const auto& Cluster : DynGeometry->Pyramid.Clusters)
        {
            if (Cluster.HierarchyLevel != 0u)
            {
                continue;
            }
            for (uint32_t TriOrd = 0u; TriOrd < Cluster.TriangleCount; ++TriOrd)
            {
                const auto& Tri = DynGeometry->Pyramid.Triangles[Cluster.TriangleStartOffset + TriOrd];
                const Axis3D P0 = DynGeometry->Pyramid.Positions[Tri.VertexIndex0];
                const Axis3D P1 = DynGeometry->Pyramid.Positions[Tri.VertexIndex1];
                const Axis3D P2 = DynGeometry->Pyramid.Positions[Tri.VertexIndex2];
                const Axis3D CrossN = EvaluateCross(P1 - P0, P2 - P0);
                if (EvaluateLengthSquared(CrossN) <= 1.0e-12f)
                {
                    continue;
                }
                const Axis3D FlatN = NormalizeAxis(CrossN, { 0.0f, 0.0f, 1.0f });
                CachedLocalSmoothTriangle Cached {};
                Cached.Corner0 = P0;
                Cached.Corner1 = P1;
                Cached.Corner2 = P2;
                Cached.Normal0 = (Tri.PackedNormal0 != 0u)
                    ? NormalizeAxis(UnpackClusterOctahedralUnitVector(Tri.PackedNormal0), FlatN)
                    : FlatN;
                Cached.Normal1 = (Tri.PackedNormal1 != 0u)
                    ? NormalizeAxis(UnpackClusterOctahedralUnitVector(Tri.PackedNormal1), FlatN)
                    : FlatN;
                Cached.Normal2 = (Tri.PackedNormal2 != 0u)
                    ? NormalizeAxis(UnpackClusterOctahedralUnitVector(Tri.PackedNormal2), FlatN)
                    : FlatN;
                Cached.MaterialSlotOverride = (Tri.MaterialOrdinal != 0u)
                    ? static_cast<uint16_t>(Tri.MaterialOrdinal)
                    : static_cast<uint16_t>(0xFFFFu);
                ObjEntry.LocalSmoothTriangles.push_back(Cached);
            }
        }

        OutBundle.Objects.push_back(std::move(ObjEntry));
        OutBundle.DynamicGeometryAssets.push_back(std::move(DynGeometry));
    }

    OutBundle.Scene.SceneTree = SrcScene.SceneTree;
    if (SelectedLobby == StudioLobbyId::StudioLobby1Cyclorama)
    {
        if (!RebuildIndustrialStaircaseAsset(
                OutBundle,
                IndustrialStaircaseState.Parameters,
                IndustrialStaircaseState.Parameters,
                IndustrialStaircaseState.MaterialPalette,
                nullptr,
                false))
        {
            LobbyBuilder.Shutdown();
            OutDiagnostic = "Unable to build the parameterized industrial staircase for Lobby 1.";
            return false;
        }
        IndustrialStaircaseState.LastGeneratedParameters = IndustrialStaircaseState.Parameters;
    }

    const auto& Presets = LobbyBuilder.InspectCameraPresets();
    if (!Presets.empty())
    {
        OutBundle.EditorCamera                  = Presets.front().Camera;
        OutBundle.EditorCamera.ViewportWidthPx  = Request.ViewportWidthPx;
        OutBundle.EditorCamera.ViewportHeightPx = Request.ViewportHeightPx;
    }

    OutResult.SceneFolderTitle         = "AutoSpace · " + LobbyLabel;
    OutResult.SceneFolderSubtitle      = "MainWorld · Single-level Lobby Scene";
    OutResult.ActiveVariantTitle       = LobbyLabel;
    OutResult.PreferredLightingMode    = UnifiedLightingMode::ExactReference;
    OutResult.PreferredExposureGain    = ResolveLobbyExposureGain(SelectedLobby);
    OutResult.DisableStaticClipmapBake = true;

    for (std::size_t CamIdx = 1u; CamIdx < Presets.size(); ++CamIdx)
    {
        Frontier::Lifecycle::ProjectSceneCameraEntry ExtraCam {};
        ExtraCam.Title    = Presets[CamIdx].Label.empty()
            ? ("Camera Preset " + std::to_string(CamIdx + 1u))
            : Presets[CamIdx].Label;
        ExtraCam.Subtitle = "AutoSpace Camera Preset";
        ExtraCam.Camera   = Presets[CamIdx].Camera;
        OutResult.ExtraCameras.push_back(std::move(ExtraCam));
    }

    LobbyBuilder.Shutdown();
    OutDiagnostic.clear();
    return true;
}

[[nodiscard]] bool TickAutoSpaceEditorScene(
    uint32_t                                             SceneVariantIndex,
    double                                               ElapsedSeconds,
    Frontier::GeometricRaster::ShowcaseWorldSceneBundle& InOutBundle,
    bool&                                                OutMaterialsMutated)
{
    OutMaterialsMutated = false;
    bool OrbUpdated     = false;

    Frontier::Mathematics::Axis3D    OrbPos {};
    Frontier::Mathematics::LinearRGB OrbRgb {};
    float                            OrbNits = 26000.0f;
    EvaluateDynamicEmissiveOrbState(SceneVariantIndex, ElapsedSeconds, OrbPos, OrbRgb, OrbNits);

    for (std::size_t Idx = 0u; Idx < InOutBundle.Objects.size(); ++Idx)
    {
        auto& Obj = InOutBundle.Objects[Idx];
        if (Obj.Title == "Dynamic Emissive Orb")
        {
            Obj.CenterWorld = OrbPos;
            const std::size_t CIdx = Obj.ClusterInstanceIndex;
            if (CIdx < InOutBundle.Scene.ClusterInstances.size())
            {
                auto& Inst               = InOutBundle.Scene.ClusterInstances[CIdx];
                Inst.PreviousTranslation = Inst.WorldTranslation;
                Inst.WorldTranslation    = OrbPos;
                Inst.AnalyticalShapeCode = 2u;
                Inst.CastShadows         = true;
                OrbUpdated               = true;
            }
            break;
        }
    }

    const uint32_t SlotCount = InOutBundle.Scene.MaterialRegister.QuerySlotCount();
    for (uint32_t Slot = 1u; Slot < SlotCount; ++Slot)
    {
        const auto& Existing = InOutBundle.Scene.MaterialRegister.InspectAuthoredMaterial(static_cast<uint16_t>(Slot));
        if (Existing.MaterialName == "DynamicEmissiveOrb")
        {
            Frontier::MaterialSpace::SurfaceMaterial Updated = Existing;
            Updated.Diffuse.BaseColor                        = OrbRgb;
            Updated.PorosityLight.EmissionTint               = OrbRgb;
            Updated.PorosityLight.EmissionLuminanceNits      = OrbNits;
            Updated.PorosityLight.BlackbodyTemperatureKelvin = 0.0f;
            if (InOutBundle.Scene.MaterialRegister.UpdateMaterialSlot(static_cast<uint16_t>(Slot), Updated))
            {
                OutMaterialsMutated = true;
                OrbUpdated          = true;
            }
            break;
        }
    }

    return OrbUpdated;
}

} // namespace

void RegisterAutoSpaceEditorSceneAdapter()
{
    Frontier::Lifecycle::ProjectEditorSceneAdapter Adapter {};
    Adapter.ProjectIdentifier      = "AutoSpace";
    Adapter.MatchesProject         = &MatchesAutoSpaceProjectFile;
    Adapter.QueryBrowserDescriptor = &QueryAutoSpaceBrowserDescriptor;
    Adapter.ConstructEditorScene   = &ConstructAutoSpaceEditorScene;
    Adapter.TickEditorScene        = &TickAutoSpaceEditorScene;
    Adapter.RenderCustomInspectorSection = &RenderIndustrialStaircaseInspector;
    Frontier::Lifecycle::ProjectEditorSceneRegistry::RegisterAdapter(std::move(Adapter));
}

} // namespace AutoSpace

#else

namespace AutoSpace
{
void RegisterAutoSpaceEditorSceneAdapter() {}
} // namespace AutoSpace

#endif // FRONTIER_PROFILE_EDITOR
