/*============================================================================================================================================
                                                SOLIDARCMODULARPROPSVALIDATION.CPP
============================================================================================================================================*/
// 🧩 Validation suite for SolidArc modular parametric components & props (.solidarc save/load, conditional controls, colour channels)

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/Codecs/SolidArcContainerCodec.h"
#include "Engine/Workspaces/ParametricSketcher/Document/SketcherDocumentCodec.h"
#include "Engine/Workspaces/ParametricSketcher/Document/SolidArcModularProps.h"

#include <cmath>
#include <cstdio>
#include <filesystem>
#include <string>

using namespace Frontier::Workspaces::Sketcher;
using namespace Frontier::Codecs;
using namespace Frontier::GeometrySpace::Parametric;

namespace
{

[[nodiscard]] bool VerifyModularStairConditionalControls()
{
    std::string Diagnostic;
    SketcherDocument StairDoc = ConstructModularPropDocument(ModularPropOrdinal::ModularStair, Diagnostic);
    if (!StairDoc.Summary.PresentCondition || !StairDoc.Summary.SoundCondition)
    {
        std::fprintf(stderr, "[FAIL] ModularStair initial build failed: %s\n", Diagnostic.c_str());
        return false;
    }

    const std::size_t BodiesWithRailing = StairDoc.Regeneration.Bodies.size();

    // Verify railing controls are visible when HasRailing == true
    const ModularParameterControl* RailingHeightCtrl = StairDoc.ModularComponent.FindParameter("RailingHeight");
    if (RailingHeightCtrl == nullptr || !StairDoc.ModularComponent.IsParameterVisible(*RailingHeightCtrl))
    {
        std::fprintf(stderr, "[FAIL] ModularStair RailingHeight should be visible when HasRailing == true\n");
        return false;
    }

    // Toggle HasRailing -> false and verify conditional controls hide
    StairDoc.ModularComponent.SetBoolean("HasRailing", false);
    RailingHeightCtrl = StairDoc.ModularComponent.FindParameter("RailingHeight");
    if (RailingHeightCtrl == nullptr || StairDoc.ModularComponent.IsParameterVisible(*RailingHeightCtrl))
    {
        std::fprintf(stderr, "[FAIL] ModularStair RailingHeight should be hidden when HasRailing == false\n");
        return false;
    }

    if (!RebuildModularPropDocument(StairDoc, Diagnostic))
    {
        std::fprintf(stderr, "[FAIL] ModularStair rebuild without railing failed: %s\n", Diagnostic.c_str());
        return false;
    }
    const std::size_t BodiesWithoutRailing = StairDoc.Regeneration.Bodies.size();
    if (BodiesWithoutRailing >= BodiesWithRailing)
    {
        std::fprintf(stderr, "[FAIL] ModularStair without railing should have fewer bodies (%zu vs %zu)\n",
                     BodiesWithoutRailing, BodiesWithRailing);
        return false;
    }

    // Re-enable railing, customize step dimensions & colour channel, rebuild, and verify .solidarc roundtrip
    StairDoc.ModularComponent.SetBoolean("HasRailing", true);
    StairDoc.ModularComponent.SetInteger("StepCount", 12);
    StairDoc.ModularComponent.SetScalar("StepWidth", 1.60);
    StairDoc.ModularComponent.SetScalar("StepLength", 0.34);
    StairDoc.ModularComponent.SetScalar("StepThickness", 0.08);
    StairDoc.ModularComponent.SetColourChannelRgba("StepTreadColour", { 0.85f, 0.32f, 0.14f, 1.0f });
    if (!RebuildModularPropDocument(StairDoc, Diagnostic))
    {
        std::fprintf(stderr, "[FAIL] ModularStair custom rebuild failed: %s\n", Diagnostic.c_str());
        return false;
    }

    const std::string EncodedToml = EncodeSketcherDocument(StairDoc);
    const SketcherDocumentFile DecodedToml = DecodeSketcherDocument(EncodedToml);
    if (!DecodedToml.Refusal.empty())
    {
        std::fprintf(stderr, "[FAIL] ModularStair TOML roundtrip decode failed: %s\n", DecodedToml.Refusal.c_str());
        return false;
    }
    if (DecodedToml.ModularComponent.QueryInteger("StepCount", 0) != 12 ||
        std::abs(DecodedToml.ModularComponent.QueryScalar("StepWidth", 0.0) - 1.60) > 1e-6)
    {
        std::fprintf(stderr, "[FAIL] ModularStair TOML roundtrip parameter mismatch\n");
        return false;
    }
    const ModularColourChannel* TreadChannel = DecodedToml.ModularComponent.FindColourChannel("StepTreadColour");
    if (TreadChannel == nullptr || std::abs(TreadChannel->Rgba[0] - 0.85f) > 1e-4f)
    {
        std::fprintf(stderr, "[FAIL] ModularStair TOML roundtrip colour channel mismatch\n");
        return false;
    }

    std::printf("[PASS] ModularStair conditional controls (withRailing=%zu bodies, withoutRailing=%zu bodies, custom12Steps=%zu bodies)\n",
                BodiesWithRailing, BodiesWithoutRailing, StairDoc.Regeneration.Bodies.size());
    return true;
}

} // namespace

int main()
{
    const std::filesystem::path OutputDir = std::filesystem::path(FRONTIER_REPO_ROOT_DIR) / "Content" / "SolidArc" / "ModularProps";
    std::error_code FsErr;
    std::filesystem::create_directories(OutputDir, FsErr);

    if (!VerifyModularStairConditionalControls())
    {
        return 1;
    }

    SolidArcCompileSettings CompileSettings {};
    CompileSettings.BakeSurfaceDistanceField = false;
    CompileSettings.BakeVoxelVolume          = false;

    int Passed = 0;
    int Failed = 0;

    for (const ModularPropDescriptor& Desc : QueryModularPropDescriptors())
    {
        std::string Diagnostic;
        SketcherDocument Doc = ConstructModularPropDocument(Desc.Ordinal, Diagnostic);
        if (!Doc.Summary.PresentCondition || !Doc.Summary.SoundCondition)
        {
            std::fprintf(stderr, "[FAIL] %s build failed: %s\n", std::string(Desc.Identifier).c_str(), Diagnostic.c_str());
            ++Failed;
            continue;
        }

        const std::filesystem::path TargetPath = OutputDir / Desc.ContainerFilename;
        SolidArcFieldAuditMetrics AuditMetrics {};
        if (!SolidArcContainerEncoder::EncodeDocumentToFile(Doc, TargetPath, CompileSettings, {}, &AuditMetrics, Diagnostic))
        {
            std::fprintf(stderr, "[FAIL] %s encode failed: %s\n", std::string(Desc.Identifier).c_str(), Diagnostic.c_str());
            ++Failed;
            continue;
        }

        SolidArcRuntimeDocument RuntimeDoc {};
        if (!SolidArcContainerDecoder::DecodeFromFile(TargetPath, RuntimeDoc, Diagnostic))
        {
            std::fprintf(stderr, "[FAIL] %s decode failed: %s\n", std::string(Desc.Identifier).c_str(), Diagnostic.c_str());
            ++Failed;
            continue;
        }

        if (!RuntimeDoc.GeometryPresent || !RuntimeDoc.CurvesPresent || !RuntimeDoc.ModularComponentPresent)
        {
            std::fprintf(stderr, "[FAIL] %s missing sections (Geo=%d, Crv=%d, Mod=%d)\n",
                         std::string(Desc.Identifier).c_str(),
                         RuntimeDoc.GeometryPresent ? 1 : 0,
                         RuntimeDoc.CurvesPresent ? 1 : 0,
                         RuntimeDoc.ModularComponentPresent ? 1 : 0);
            ++Failed;
            continue;
        }

        const std::uintmax_t FileBytes = std::filesystem::file_size(TargetPath, FsErr);
        std::printf("[PASS] %-20s | Bodies=%2zu | Params=%2zu | Colours=%zu | Tris=%5zu | Size=%6.1f KB | %s\n",
                    std::string(Desc.Identifier).c_str(),
                    Doc.Regeneration.Bodies.size(),
                    RuntimeDoc.ModularComponent.Parameters.size(),
                    RuntimeDoc.ModularComponent.ColourChannels.size(),
                    RuntimeDoc.Geometry.Network.Faces.size(),
                    static_cast<double>(FileBytes) / 1024.0,
                    TargetPath.filename().string().c_str());
        ++Passed;
    }

    std::printf("\nSolidArcModularPropsValidation summary: Passed=%d, Failed=%d\n", Passed, Failed);
    return (Failed == 0) ? 0 : 1;
}
