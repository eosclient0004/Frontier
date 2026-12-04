/*============================================================================================================================================
                                                      INDUSTRIALSTAIRCASE.CPP
============================================================================================================================================*/
// 🧩 SolidArc-style named parameter TOML codec for the modular industrial staircase prop

#include "Source/Props/IndustrialStaircase.h"

#include <toml++/toml.hpp>

#include <algorithm>
#include <cmath>
#include <exception>
#include <fstream>
#include <utility>

namespace AutoSpace
{

namespace
{

constexpr float MinHeightMeters    = 1.20f;
constexpr float MaxHeightMeters    = 6.00f;
constexpr float MinWidthMeters     = 0.75f;
constexpr float MaxWidthMeters     = 2.80f;
constexpr uint32_t MinStepCount    = 6u;
constexpr uint32_t MaxStepCount    = 28u;
constexpr float MinTreadDepthMeters = 0.18f;
constexpr float MaxTreadDepthMeters = 0.36f;
constexpr float MinTreadThickness  = 0.035f;
constexpr float MaxTreadThickness  = 0.100f;
constexpr float MinRailHeight      = 0.65f;
constexpr float MaxRailHeight      = 1.25f;

[[nodiscard]] float ClampFinite(float Value, float Low, float High, float Fallback) noexcept
{
    return std::clamp(std::isfinite(Value) ? Value : Fallback, Low, High);
}

[[nodiscard]] double ReadParameterValue(const toml::table& Parameter, double Fallback) noexcept
{
    if (const auto FloatValue = Parameter["Value"].value<double>())
    {
        return *FloatValue;
    }
    if (const auto IntegerValue = Parameter["Value"].value<int64_t>())
    {
        return static_cast<double>(*IntegerValue);
    }
    return Fallback;
}

} // namespace

void IndustrialStaircaseParams::ClampToSafeBounds() noexcept
{
    OverallHeightMeters  = ClampFinite(OverallHeightMeters, MinHeightMeters, MaxHeightMeters, 3.20f);
    WidthMeters          = ClampFinite(WidthMeters, MinWidthMeters, MaxWidthMeters, 1.45f);
    StepCount            = std::clamp(StepCount, MinStepCount, MaxStepCount);
    TreadDepthMeters     = ClampFinite(TreadDepthMeters, MinTreadDepthMeters, MaxTreadDepthMeters, 0.27f);
    TreadThicknessMeters = ClampFinite(TreadThicknessMeters, MinTreadThickness, MaxTreadThickness, 0.055f);
    RailHeightMeters     = ClampFinite(RailHeightMeters, MinRailHeight, MaxRailHeight, 0.95f);
}

bool LoadIndustrialStaircaseParamsFromToml(
    const std::filesystem::path& FilePath,
    IndustrialStaircaseParams&   OutParams,
    std::string&                 OutDiagnostic)
{
    OutDiagnostic.clear();
    std::error_code ExistEc {};
    if (!std::filesystem::exists(FilePath, ExistEc) || ExistEc)
    {
        OutDiagnostic = "Industrial staircase TOML not found: " + FilePath.generic_string();
        return false;
    }

    try
    {
        const toml::table Root = toml::parse_file(FilePath.string());
        const toml::array* Parameters = Root["Parameters"].as_array();
        if (Parameters == nullptr)
        {
            OutDiagnostic = "Industrial staircase TOML is missing its Parameters array.";
            return false;
        }

        IndustrialStaircaseParams Loaded = OutParams;
        for (const toml::node& Node : *Parameters)
        {
            const toml::table* Parameter = Node.as_table();
            if (Parameter == nullptr)
            {
                continue;
            }
            const std::string Name = (*Parameter)["Name"].value_or(std::string{});
            if (Name.empty())
            {
                continue;
            }
            if (Name == "OverallHeightMeters")
            {
                Loaded.OverallHeightMeters = static_cast<float>(ReadParameterValue(*Parameter, Loaded.OverallHeightMeters));
            }
            else if (Name == "WidthMeters")
            {
                Loaded.WidthMeters = static_cast<float>(ReadParameterValue(*Parameter, Loaded.WidthMeters));
            }
            else if (Name == "StepCount")
            {
                const double Value = ReadParameterValue(*Parameter, static_cast<double>(Loaded.StepCount));
                if (std::isfinite(Value))
                {
                    const double BoundedValue = std::clamp(
                        Value,
                        static_cast<double>(MinStepCount),
                        static_cast<double>(MaxStepCount));
                    Loaded.StepCount = static_cast<uint32_t>(std::round(BoundedValue));
                }
            }
            else if (Name == "TreadDepthMeters")
            {
                Loaded.TreadDepthMeters = static_cast<float>(ReadParameterValue(*Parameter, Loaded.TreadDepthMeters));
            }
            else if (Name == "TreadThicknessMeters")
            {
                Loaded.TreadThicknessMeters = static_cast<float>(ReadParameterValue(*Parameter, Loaded.TreadThicknessMeters));
            }
            else if (Name == "RailHeightMeters")
            {
                Loaded.RailHeightMeters = static_cast<float>(ReadParameterValue(*Parameter, Loaded.RailHeightMeters));
            }
            else if (Name == "RailingsEnabled")
            {
                if (const auto BoolValue = (*Parameter)["Value"].value<bool>())
                {
                    Loaded.RailingsEnabled = *BoolValue;
                }
                else
                {
                    Loaded.RailingsEnabled = ReadParameterValue(*Parameter, Loaded.RailingsEnabled ? 1.0 : 0.0) >= 0.5;
                }
            }
        }

        Loaded.ClampToSafeBounds();
        OutParams = Loaded;
        return true;
    }
    catch (const toml::parse_error& Error)
    {
        OutDiagnostic = "Invalid industrial staircase TOML: " + std::string(Error.description());
        return false;
    }
    catch (const std::exception& Error)
    {
        OutDiagnostic = "Unable to read industrial staircase TOML: " + std::string(Error.what());
        return false;
    }
}

bool SaveIndustrialStaircaseParamsToToml(
    const std::filesystem::path& FilePath,
    const IndustrialStaircaseParams& InputParams,
    std::string&                 OutDiagnostic)
{
    OutDiagnostic.clear();
    IndustrialStaircaseParams Params = InputParams;
    Params.ClampToSafeBounds();

    std::error_code DirectoryEc {};
    if (FilePath.has_parent_path())
    {
        std::filesystem::create_directories(FilePath.parent_path(), DirectoryEc);
        if (DirectoryEc)
        {
            OutDiagnostic = "Unable to create staircase parameter directory: " + DirectoryEc.message();
            return false;
        }
    }

    toml::array ParameterArray;
    ParameterArray.push_back(toml::table{
        { "Name", "OverallHeightMeters" }, { "Value", static_cast<double>(Params.OverallHeightMeters) },
        { "Low", static_cast<double>(MinHeightMeters) }, { "High", static_cast<double>(MaxHeightMeters) },
        { "Unit", "m" }, { "Description", "Vertical rise from lower to upper landing." },
    });
    ParameterArray.push_back(toml::table{
        { "Name", "WidthMeters" }, { "Value", static_cast<double>(Params.WidthMeters) },
        { "Low", static_cast<double>(MinWidthMeters) }, { "High", static_cast<double>(MaxWidthMeters) },
        { "Unit", "m" }, { "Description", "Clear width of each repeated tread module." },
    });
    ParameterArray.push_back(toml::table{
        { "Name", "StepCount" }, { "Value", static_cast<double>(Params.StepCount) },
        { "Low", static_cast<double>(MinStepCount) }, { "High", static_cast<double>(MaxStepCount) },
        { "Unit", "steps" }, { "Description", "One shared count drives the full repeated tread array." },
    });
    ParameterArray.push_back(toml::table{
        { "Name", "TreadDepthMeters" }, { "Value", static_cast<double>(Params.TreadDepthMeters) },
        { "Low", static_cast<double>(MinTreadDepthMeters) }, { "High", static_cast<double>(MaxTreadDepthMeters) },
        { "Unit", "m" }, { "Description", "Horizontal going for every tread in the array." },
    });
    ParameterArray.push_back(toml::table{
        { "Name", "TreadThicknessMeters" }, { "Value", static_cast<double>(Params.TreadThicknessMeters) },
        { "Low", static_cast<double>(MinTreadThickness) }, { "High", static_cast<double>(MaxTreadThickness) },
        { "Unit", "m" }, { "Description", "Steel tread plate thickness." },
    });
    ParameterArray.push_back(toml::table{
        { "Name", "RailHeightMeters" }, { "Value", static_cast<double>(Params.RailHeightMeters) },
        { "Low", static_cast<double>(MinRailHeight) }, { "High", static_cast<double>(MaxRailHeight) },
        { "Unit", "m" }, { "Description", "Handrail height above the stair pitch line." },
    });
    ParameterArray.push_back(toml::table{
        { "Name", "RailingsEnabled" }, { "Value", Params.RailingsEnabled ? 1.0 : 0.0 },
        { "Low", 0.0 }, { "High", 1.0 },
        { "Unit", "bool" }, { "Description", "Include mirrored industrial guardrails." },
    });

    toml::table Root{
        { "AssetFormat", "Frontier.SolidArc.ParametricProp" },
        { "FormatVersion", 1 },
        { "Title", "Industrial Staircase" },
        { "Generator", "AutoSpace.StudioProceduralSurface" },
        { "Preview", "IndustrialStaircasePreview.html" },
        { "Parameters", std::move(ParameterArray) },
    };

    std::ofstream File(FilePath, std::ios::binary | std::ios::trunc);
    if (!File)
    {
        OutDiagnostic = "Unable to write industrial staircase TOML: " + FilePath.generic_string();
        return false;
    }
    File << Root;
    File.flush();
    if (!File)
    {
        OutDiagnostic = "Failed while writing industrial staircase TOML: " + FilePath.generic_string();
        return false;
    }
    return true;
}

} // namespace AutoSpace
