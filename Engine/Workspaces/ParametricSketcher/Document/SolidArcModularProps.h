/*============================================================================================================================================
                                                      SOLIDARCMODULARPROPS.H
============================================================================================================================================*/
// 🧩 Parametric SolidArc B-rep modular prop library: architectural stairs, studio props, and racing garage equipment

#pragma once

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/Workspaces/ParametricSketcher/Document/SketcherDocument.h"
#include "Engine/Workspaces/ParametricSketcher/Document/SolidArcModularComponent.h"

#include <array>
#include <cstdint>
#include <string>
#include <string_view>

namespace Frontier::Workspaces::Sketcher
{

//------------------------------------------------------------------------------------------------------------------------
//                                                      ENUMERATIONS
//------------------------------------------------------------------------------------------------------------------------

enum class ModularPropOrdinal : uint8_t
{
    ModularStair       = 0u,  // [-] - Parametric stair (step length/width/thickness/count, conditional railing controls, colour channels)
    TetherWorkstation  = 1u,  // [-] - Studio tether desk, reference monitor, optional flight cases & coiled cables
    FlightCaseStack    = 2u,  // [-] - Rugged stacked equipment flight cases with latches & handles
    StudioWindFan      = 3u,  // [-] - Studio cinema wind fan on telescopic stand with shroud, hub, blades & optional grille
    TwoPostCarLift     = 4u,  // [-] - Hydraulic two-post racing garage car lift with carriages, swing arms & optional crossbar
    RollingToolChest   = 5u,  // [-] - Multi-drawer mechanic's rolling tool chest with casters & optional side handle
    ServiceToolCart    = 6u,  // [-] - Multi-tier rolling garage service cart with corner posts, trays & optional push handle
    GarageWorkbench    = 7u,  // [-] - Heavy timber-top steel workbench with optional lower shelf & rear pegboard
    AirCompressor      = 8u,  // [-] - Horizontal workshop air compressor with tank(s), motor head, manifold & wheels
    TireStorageRack    = 9u,  // [-] - Two-tier tubular steel racing tire rack with conditional tire stack controls
    DiagnosticCabinet  = 10u, // [-] - Rolling telemetry & diagnostic station cabinet with display & optional hood
    Count              = 11u, // [-] - Total count of parametric modular prop generators
};

//------------------------------------------------------------------------------------------------------------------------
//                                                       STRUCTURES
//------------------------------------------------------------------------------------------------------------------------

struct ModularPropDescriptor
{
    ModularPropOrdinal Ordinal {};            // [-]   - Prop selector
    std::string_view   Identifier {};         // [-]   - Stable ComponentIdentifier (e.g. "ModularStair")
    std::string_view   DisplayTitle {};       // [-]   - Human-readable display title
    std::string_view   Category {};           // [-]   - Catalogue category
    std::string_view   ContainerFilename {};  // [-]   - Default .solidarc filename
    std::string_view   EngineeringSummary {}; // [-]   - Concise CAD feature provenance description
    double             OrbitYawRadians {};    // [rad] - Preferred hero inspection azimuth
    double             OrbitPitchRadians {};  // [rad] - Preferred hero inspection elevation
};

//------------------------------------------------------------------------------------------------------------------------
//                                                   PUBLIC DECLARATIONS
//------------------------------------------------------------------------------------------------------------------------

[[nodiscard]] const std::array<ModularPropDescriptor, static_cast<std::size_t>(ModularPropOrdinal::Count)>&
QueryModularPropDescriptors() noexcept;

[[nodiscard]] const ModularPropDescriptor&
RetrieveModularPropDescriptor(ModularPropOrdinal Ordinal) noexcept;

[[nodiscard]] bool
ResolveModularPropOrdinal(std::string_view ComponentIdentifier, ModularPropOrdinal& OutOrdinal) noexcept;

[[nodiscard]] ModularComponentSchema
ConstructDefaultModularPropSchema(ModularPropOrdinal Ordinal);

[[nodiscard]] bool
RebuildModularPropDocument(SketcherDocument& Document, std::string& OutFailureDiagnostic);

[[nodiscard]] SketcherDocument
ConstructModularPropDocument(ModularPropOrdinal Ordinal, std::string& OutFailureDiagnostic);

[[nodiscard]] SketcherDocument
ConstructModularPropDocumentFromSchema(const ModularComponentSchema& Schema, std::string& OutFailureDiagnostic);

} // namespace Frontier::Workspaces::Sketcher
