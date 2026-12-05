/*============================================================================================================================================
                                                   SOLIDARCTRAFFICCONES.H
============================================================================================================================================*/
// 🧩 Ten editable plastic marker / traffic-cone prototypes and a combined comparison assembly

#pragma once

#include "Engine/Workspaces/ParametricSketcher/Document/SketcherDocument.h"

#include <array>
#include <cstdint>
#include <string>
#include <string_view>

namespace Frontier::Workspaces::Sketcher
{

enum class SolidArcTrafficConeOrdinal : uint8_t
{
    SportMarker9Inch = 0u,
    SportMarker12Inch,
    SportMarker15Inch,
    LowSpeed18Inch,
    Slim28Inch,
    Economy28Inch,
    Reflective28Inch,
    Weighted28Inch,
    HeavyDuty36Inch,
    HighConspicuity42Inch,
    Count,
};

struct SolidArcTrafficConeDescriptor
{
    SolidArcTrafficConeOrdinal Ordinal{};
    std::string_view Identifier{};
    std::string_view Name{};
    std::string_view ContainerFilename{};
    std::string_view ProductClass{};
    std::string_view DesignNote{};
    double HeightMetres{};
    double BaseWidthMetres{};
    double BaseDepthMetres{};
    double BaseThicknessMetres{};
    double BodyBaseRadiusMetres{};
    double ShoulderRadiusMetres{};
    double ShoulderHeightMetres{};
    double TipRadiusMetres{};
    double ShellThicknessMetres{};
    bool WeightedBaseCondition{};
};

[[nodiscard]] const std::array<SolidArcTrafficConeDescriptor, static_cast<std::size_t>(SolidArcTrafficConeOrdinal::Count)>&
QuerySolidArcTrafficConeDescriptors() noexcept;

[[nodiscard]] const SolidArcTrafficConeDescriptor&
RetrieveSolidArcTrafficConeDescriptor(SolidArcTrafficConeOrdinal Ordinal) noexcept;

[[nodiscard]] SketcherDocument
ConstructSolidArcTrafficConeDocument(SolidArcTrafficConeOrdinal Ordinal, std::string& OutFailureDiagnostic);

[[nodiscard]] SketcherDocument
ConstructSolidArcTrafficConeComparisonDocument(std::string& OutFailureDiagnostic);

} // namespace Frontier::Workspaces::Sketcher
