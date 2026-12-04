/*============================================================================================================================================
                                                       INDUSTRIALSTAIRCASE.H
============================================================================================================================================*/
// 🧩 Authoring parameters and TOML persistence for AutoSpace's modular SolidArc-compatible industrial staircase prop

#pragma once

#include <cstdint>
#include <filesystem>
#include <string>

namespace AutoSpace
{

struct IndustrialStaircaseParams
{
    float    OverallHeightMeters = 3.20f; // [m]   - Vertical rise from the lower landing to the upper landing
    float    WidthMeters         = 1.45f; // [m]   - Clear width of the repeated treads
    uint32_t StepCount           = 18u;   // [cnt] - Number of repeated tread modules
    float    TreadDepthMeters    = 0.27f; // [m]   - Horizontal going of each tread; stair run = count × depth
    float    TreadThicknessMeters = 0.055f; // [m]  - Steel tread plate thickness
    float    RailHeightMeters    = 0.95f; // [m]   - Handrail height above the stair pitch line
    bool     RailingsEnabled     = true;  // [-]   - Builds mirrored guardrails, posts, and intermediate rails

    void ClampToSafeBounds() noexcept;
};

// Loads the SolidArc-style named parameter list from the project TOML sidecar.
// If the file is absent or malformed, the caller retains its current defaults and receives a diagnostic.
[[nodiscard]] bool LoadIndustrialStaircaseParamsFromToml(
    const std::filesystem::path& FilePath,
    IndustrialStaircaseParams&   OutParams,
    std::string&                 OutDiagnostic);

[[nodiscard]] bool SaveIndustrialStaircaseParamsToToml(
    const std::filesystem::path& FilePath,
    const IndustrialStaircaseParams& Params,
    std::string&                 OutDiagnostic);

} // namespace AutoSpace
