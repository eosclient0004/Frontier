/*============================================================================================================================================
                                                    STUDIOEQUIPMENTVALIDATION.CPP
============================================================================================================================================*/
// 🧩 Headless CPU validation for the production support equipment catalog: B-rep soundness, watertight STL audit, mass properties,
//    ISO drawing sheet schematics and .solidarc container authoring — no Vulkan device required

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/Codecs/SolidArcContainerCodec.h"
#include "Engine/GeometrySpace/Parametric/Audit/EnclosedVolume.h"
#include "Engine/GeometrySpace/Parametric/Audit/ModelAudit.h"
#include "Engine/GeometrySpace/Parametric/Exchange/StlExchange.h"
#include "Engine/GeometrySpace/Parametric/Tessellation/BodyTessellation.h"
#include "Engine/Workspaces/ParametricSketcher/Document/SketcherDrawingSheet.h"
#include "Engine/Workspaces/ParametricSketcher/Document/SketcherScene.h"
#include "Engine/Workspaces/ParametricSketcher/Document/ProductionSupportEquipment.h"

#include <algorithm>
#include <array>
#include <cmath>
#include <chrono>
#include <cstdio>
#include <filesystem>
#include <fstream>
#include <map>
#include <string>
#include <vector>

//------------------------------------------------------------------------------------------------------------------------
//                                                        CONSTANTS
//------------------------------------------------------------------------------------------------------------------------

namespace
{

using namespace Frontier::Workspaces::Sketcher;
using namespace Frontier::GeometrySpace::Parametric;

[[nodiscard]] std::string FormatDouble(double Reading, int Decimals)
{
    char Buffer[64] {};
    std::snprintf(Buffer, sizeof(Buffer), "%.*f", Decimals, Reading);
    return std::string(Buffer);
}

[[nodiscard]] std::string JsonEscape(const std::string& Text)
{
    std::string Result {};
    for (const char Letter : Text)
    {
        if (Letter == '"' || Letter == '\\')
        {
            Result.push_back('\\');
        }
        Result.push_back(Letter);
    }
    return Result;
}

// 📝 One measured body: exact B-rep inventory plus its watertight tessellation audit.
struct BodyReading
{
    std::string Key          {};
    std::string Caption      {};
    int         Faces        = 0;
    int         Edges        = 0;
    int         Triangles    = 0;
    double      VolumeCubicMetres = 0.0;
    double      AreaSquareMetres  = 0.0;
    bool        WatertightCondition = false;
};

struct DocumentReading
{
    std::string              Identifier {};
    std::string              Summary    {};
    std::vector<BodyReading> Bodies     {};
    std::array<double, 3>    BoundsLow  = { 0.0, 0.0, 0.0 };
    std::array<double, 3>    BoundsHigh = { 0.0, 0.0, 0.0 };
    int                      Triangles  = 0;
    double                   BuildMilliseconds = 0.0;
    double                   VolumeCubicMetres = 0.0;
    std::size_t              ContainerBytes = 0u;
    bool                     ManifestCondition = false;
    std::string              ManifestRefusal = {};
};

[[nodiscard]] bool MeasureDocument(const SketcherDocument& Document, DocumentReading& Reading)
{
    if (!Document.Summary.PresentCondition || Document.Summary.Bodies.empty())
    {
        Reading.ManifestRefusal = "document produced zero bodies";
        return false;
    }
    const ModelPartition& Partition = *Document.Partition;

    // Watertight audit of the whole document tessellation: one STL complex read back and measured.
    std::vector<BodyToken> Tokens {};
    Partition.Bodies.Enumerate([&Tokens](BodyToken Token) { Tokens.push_back(Token); });

    // Per-body watertight audit: each body tessellates to its own closed complex (bodies are separate solids, so a
    // document-wide weld would report every coincident-but-distinct body boundary as non-manifold).
    int AuditedBodies = 0;
    Reading.ManifestCondition = true;
    for (BodyToken BodyToken : Tokens)
    {
        StlRequest StlAsk {};
        StlAsk.BinaryEnabled        = true;
        StlAsk.ModelUnitMillimetres = 1000.0;
        StlAsk.Name                 = Document.Title;
        StlAsk.Tessellation.SagRatio = 6.0e-4;
        const StlExport Stl = WriteStl(Partition, { BodyToken }, StlAsk);
        if (!Stl.Refusal.empty())
        {
            Reading.ManifestCondition = false;
            Reading.ManifestRefusal   = "STL tessellation refusal: " + Stl.Refusal;
            break;
        }
        const StlReading StlRead = ReadStl(Stl.Bytes);
        const StlSoundness Sound  = MeasureStlSoundness(StlRead);
        if (!Sound.WatertightCondition)
        {
            Reading.ManifestCondition = false;
            Reading.ManifestRefusal   = "body STL audit: open=" + std::to_string(Sound.OpenSides) +
                                        " nonmanifold=" + std::to_string(Sound.NonManifoldSides) +
                                        " misoriented=" + std::to_string(Sound.MisorientedSides);
            break;
        }
        ++AuditedBodies;
    }
    Reading.Bodies.clear();

    for (const SketcherBodyFigures& Figure : Document.Summary.Bodies)
    {
        if (Figure.SheetCondition)
        {
            continue;
        }
        BodyReading Entry {};
        Entry.Key     = Figure.Key;
        Entry.Caption = Figure.Caption;
        Reading.Bodies.push_back(std::move(Entry));
    }

    // Per-body exact inventory and volume, in the partition's body order (same order as the summary).
    std::size_t BodyIndex = 0u;
    for (BodyToken Token : Tokens)
    {
        if (BodyIndex >= Reading.Bodies.size())
        {
            break;
        }
        BodyReading& Entry = Reading.Bodies[BodyIndex];
        const BodyInventory Inventory = Partition.CollectInventory(Token);
        Entry.Faces = static_cast<int>(Inventory.Faces.size());
        Entry.Edges = static_cast<int>(Inventory.Edges.size());
        Entry.VolumeCubicMetres = std::abs(IntegrateBodyVolume(Partition, Token));
        Reading.VolumeCubicMetres += Entry.VolumeCubicMetres;

        TessellationSettings Settings {};
        Settings.SagRatio = 6.0e-4;
        const TessellationOutcome Mesh = TessellateBody(Partition, Token, Settings);
        if (Mesh.Refusal.empty())
        {
            Entry.Triangles = static_cast<int>(Mesh.Complex.Triangles.size());
            Entry.WatertightCondition = true;
            double Area = 0.0;
            for (const auto& Corner : Mesh.Complex.Triangles)
            {
                const Vector3 A = Mesh.Complex.Positions[static_cast<std::size_t>(Corner[0])];
                const Vector3 B = Mesh.Complex.Positions[static_cast<std::size_t>(Corner[1])];
                const Vector3 C = Mesh.Complex.Positions[static_cast<std::size_t>(Corner[2])];
                const Vector3 Edge = Frontier::GeometrySpace::Parametric::Cross(B - A, C - A);
                Area += 0.5 * std::sqrt(Edge.X * Edge.X + Edge.Y * Edge.Y + Edge.Z * Edge.Z);
            }
            Entry.AreaSquareMetres = Area;
            Reading.Triangles += Entry.Triangles;
        }
        ++BodyIndex;
    }

    const SketcherScene Scene = BuildSketcherScene(Document, 1.5e-3, false);
    Reading.BoundsLow  = Scene.BoundsLow;
    Reading.BoundsHigh = Scene.BoundsHigh;
    if (Reading.Triangles == 0)
    {
        Reading.Triangles = static_cast<int>(Scene.Corners.size() / 3u);
    }
    return Reading.ManifestCondition;
}

void EmitJson(const std::vector<DocumentReading>& Readings, const std::filesystem::path& Path)
{
    std::ofstream Stream(Path, std::ios::binary | std::ios::trunc);
    Stream << "{\n  \"Catalog\": \"ProductionSupportEquipment\",\n  \"Assets\": [\n";
    for (std::size_t Index = 0u; Index < Readings.size(); ++Index)
    {
        const DocumentReading& Reading = Readings[Index];
        Stream << "    {\n";
        Stream << "      \"Identifier\": \"" << JsonEscape(Reading.Identifier) << "\",\n";
        Stream << "      \"Summary\": \"" << JsonEscape(Reading.Summary) << "\",\n";
        Stream << "      \"Bodies\": " << Reading.Bodies.size() << ",\n";
        Stream << "      \"Triangles\": " << Reading.Triangles << ",\n";
        Stream << "      \"VolumeCubicMetres\": " << FormatDouble(Reading.VolumeCubicMetres, 6) << ",\n";
        Stream << "      \"BuildMilliseconds\": " << FormatDouble(Reading.BuildMilliseconds, 3) << ",\n";
        Stream << "      \"ContainerBytes\": " << Reading.ContainerBytes << ",\n";
        Stream << "      \"Watertight\": " << (Reading.ManifestCondition ? "true" : "false") << ",\n";
        Stream << "      \"BoundsLow\": [" << FormatDouble(Reading.BoundsLow[0], 4) << ", " << FormatDouble(Reading.BoundsLow[1], 4) << ", "
               << FormatDouble(Reading.BoundsLow[2], 4) << "],\n";
        Stream << "      \"BoundsHigh\": [" << FormatDouble(Reading.BoundsHigh[0], 4) << ", " << FormatDouble(Reading.BoundsHigh[1], 4) << ", "
               << FormatDouble(Reading.BoundsHigh[2], 4) << "],\n";
        Stream << "      \"Parts\": [\n";
        for (std::size_t PartIndex = 0u; PartIndex < Reading.Bodies.size(); ++PartIndex)
        {
            const BodyReading& Part = Reading.Bodies[PartIndex];
            Stream << "        { \"Caption\": \"" << JsonEscape(Part.Caption) << "\", \"Key\": \"" << JsonEscape(Part.Key) << "\", \"Faces\": "
                   << Part.Faces << ", \"Edges\": " << Part.Edges << ", \"Triangles\": " << Part.Triangles << ", \"VolumeCubicMetres\": "
                   << FormatDouble(Part.VolumeCubicMetres, 6) << ", \"AreaSquareMetres\": " << FormatDouble(Part.AreaSquareMetres, 6)
                   << " }" << (PartIndex + 1u < Reading.Bodies.size() ? "," : "") << "\n";
        }
        Stream << "      ]\n";
        Stream << "    }" << (Index + 1u < Readings.size() ? "," : "") << "\n";
    }
    Stream << "  ]\n}\n";
}

} // namespace

//------------------------------------------------------------------------------------------------------------------------
//                                                      ENTRY POINT
//------------------------------------------------------------------------------------------------------------------------

int main(int ArgumentCount, char** ArgumentValues)
{
    bool ExportStl = false;
    std::filesystem::path RepoRoot = FRONTIER_REPO_ROOT_DIR;   // injected by the build (no quotes in the value)
    for (int Index = 1; Index < ArgumentCount; ++Index)
    {
        const std::string Argument = ArgumentValues[Index];
        if (Argument == "--stl")
        {
            ExportStl = true;
        }
        else if (Argument.rfind("--repo=", 0) == 0)
        {
            RepoRoot = Argument.substr(7);
        }
    }

    const std::filesystem::path ContainerDir = RepoRoot / "Content/SolidArc/StudioEquipment";
    const std::filesystem::path SchematicDir = RepoRoot / "Content/SolidArc/StudioEquipment/Schematics";
    const std::filesystem::path MeshDir      = RepoRoot / "Exhibits/Images/SolidArcStudioEquipment/Mesh";
    const std::filesystem::path ProofDir     = RepoRoot / "Exhibits/Images/SolidArcStudioEquipment";
    std::filesystem::create_directories(ContainerDir);
    std::filesystem::create_directories(SchematicDir);
    std::filesystem::create_directories(ProofDir);
    if (ExportStl)
    {
        std::filesystem::create_directories(MeshDir);
    }

    const auto& SupportDescriptors = QueryProductionSupportDescriptors();
    std::vector<DocumentReading> Readings {};
    int Failures = 0;

    std::printf("%-26s %5s %6s %8s %10s %10s\n", "Asset", "Parts", "Tris", "Watertight", "Volume m3", "Build ms");
    std::printf("--------------------------------------------------------------------------------\n");

    for (const ProductionSupportDescriptor& Descriptor : SupportDescriptors)
    {
        std::string Diagnostics {};
        const auto Start = std::chrono::steady_clock::now();
        SketcherDocument Document = ConstructProductionSupportDocument(Descriptor.Ordinal, Diagnostics);
        const auto Stop = std::chrono::steady_clock::now();

        DocumentReading Reading {};
        Reading.Identifier = std::string(Descriptor.Identifier);
        Reading.Summary    = std::string(Descriptor.EngineeringSummary);
        Reading.BuildMilliseconds = std::chrono::duration<double, std::milli>(Stop - Start).count();

        if (!Diagnostics.empty())
        {
            std::printf("%-26s BUILD REFUSED: %s\n", Reading.Identifier.c_str(), Diagnostics.c_str());
            ++Failures;
            Readings.push_back(std::move(Reading));
            continue;
        }

        const bool Healthy = MeasureDocument(Document, Reading);
        if (!Healthy)
        {
            std::printf("%-26s MANIFOLD REFUSED: %s\n", Reading.Identifier.c_str(), Reading.ManifestRefusal.c_str());
            ++Failures;
        }

        // .solidarc container with the full Tier 2 payload (geometry, curves, exact B-rep distance field).
        SolidArcCompileSettings CompileSettings {};
        CompileSettings.BakeSurfaceDistanceField = true;
        SolidArcFieldAuditMetrics AuditMetrics {};
        std::string EncodeDiagnostics {};
        const std::filesystem::path TargetPath = ContainerDir / Descriptor.ContainerFilename;
        std::vector<std::byte> ContainerBytes {};
        if (Frontier::Codecs::SolidArcContainerEncoder::EncodeDocumentToBytes(Document, CompileSettings, {}, ContainerBytes, &AuditMetrics, EncodeDiagnostics))
        {
            std::ofstream Stream(TargetPath, std::ios::binary | std::ios::trunc);
            Stream.write(reinterpret_cast<const char*>(ContainerBytes.data()), static_cast<std::streamsize>(ContainerBytes.size()));
            Reading.ContainerBytes = ContainerBytes.size();
        }
        else
        {
            std::printf("%-26s CONTAINER REFUSED: %s\n", Reading.Identifier.c_str(), EncodeDiagnostics.c_str());
            ++Failures;
        }

        // ISO A3 drawing sheet schematic, exported as SVG straight from the kernel's drawing pipeline.
        SketcherDrawingSheetSettings SheetSettings {};
        SheetSettings.Paper              = DrawingPaperSize::A3;
        SheetSettings.Angle              = DrawingProjectionAngle::First;
        SheetSettings.IsometricEnabled   = true;
        SheetSettings.HiddenLinesEnabled = true;
        SheetSettings.DimensionsEnabled  = true;
        SheetSettings.Scale              = 0.0;
        SheetSettings.Title.Title        = std::string(Descriptor.Identifier);
        SheetSettings.Title.Material     = "Aluminium / steel / fabric";
        const SketcherDrawingSheet Sheet = ComposeSketcherDrawingSheet(Document, SheetSettings);
        if (Sheet.Refusal.empty())
        {
            ExportSketcherDrawingSheet(Sheet, (SchematicDir / (std::string(Descriptor.Identifier) + ".svg")).string());
        }
        else
        {
            std::printf("%-26s SHEET REFUSED: %s\n", Reading.Identifier.c_str(), Sheet.Refusal.c_str());
        }

        if (ExportStl)
        {
            std::vector<BodyToken> Tokens {};
            Document.Partition->Bodies.Enumerate([&Tokens](BodyToken Token) { Tokens.push_back(Token); });
            StlRequest StlAsk {};
            StlAsk.BinaryEnabled         = true;
            StlAsk.ModelUnitMillimetres  = 1000.0;
            StlAsk.Name                  = std::string(Descriptor.Identifier);
            StlAsk.Tessellation.SagRatio = 4.0e-4;
            const StlExport Stl = WriteStl(*Document.Partition, Tokens, StlAsk);
            if (Stl.Refusal.empty())
            {
                ExportStlFile(Stl, (MeshDir / (std::string(Descriptor.Identifier) + ".stl")).string());
            }
        }

        std::printf("%-26s %5zu %6d %8s %10s %10.1f\n",
                    Reading.Identifier.c_str(),
                    Reading.Bodies.size(),
                    Reading.Triangles,
                    Reading.ManifestCondition ? "yes" : "NO",
                    FormatDouble(Reading.VolumeCubicMetres, 4).c_str(),
                    Reading.BuildMilliseconds);
        Readings.push_back(std::move(Reading));
    }

    EmitJson(Readings, ProofDir / "Validation.json");
    std::printf("--------------------------------------------------------------------------------\n");
    std::printf("[StudioEquipmentValidation] %zu assets, %d failures. Report: %s\n",
                Readings.size(),
                Failures,
                (ProofDir / "Validation.json").string().c_str());
    return Failures == 0 ? 0 : 1;
}
