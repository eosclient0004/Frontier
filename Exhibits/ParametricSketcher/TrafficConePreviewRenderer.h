/*============================================================================================================================================
                                                TRAFFICCONEPREVIEWRENDERER.H
============================================================================================================================================*/
// 🧩 Rasterize the actual tessellated cone assembly into a PNG preview (CPU, no SVG or GPU dependency)

#pragma once

#include "Engine/Workspaces/ParametricSketcher/Document/SketcherScene.h"
#include "Engine/Workspaces/ParametricSketcher/Document/SolidArcTrafficCones.h"

#include <array>
#include <cstddef>
#include <filesystem>
#include <string>

namespace Frontier::Workspaces::Sketcher
{

[[nodiscard]] bool WriteSolidArcTrafficConeComparisonPng(
    const SketcherScene& Scene,
    const SketcherDocument& Document,
    const std::array<SolidArcTrafficConeDescriptor, static_cast<std::size_t>(SolidArcTrafficConeOrdinal::Count)>& Cones,
    const std::filesystem::path& Path,
    std::string& OutDiagnostic);

} // namespace Frontier::Workspaces::Sketcher
