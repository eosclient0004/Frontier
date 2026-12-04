/*============================================================================================================================================
                                                    SOLIDARCMODULARCOMPONENT.H
============================================================================================================================================*/
// 🧩 Modular parametric component schema for .solidarc documents: typed controls, conditional visibility, colour channels

#pragma once

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include <array>
#include <cstdint>
#include <string>
#include <string_view>
#include <vector>

namespace Frontier::Workspaces::Sketcher
{

//------------------------------------------------------------------------------------------------------------------------
//                                                      ENUMERATIONS
//------------------------------------------------------------------------------------------------------------------------

enum class ModularParameterKind : uint8_t
{
    Scalar  = 0u, // [-] - Continuous floating-point dimension or angle with min/max/step
    Integer = 1u, // [-] - Discrete integer count (e.g. step count, drawer count, shelf count)
    Boolean = 2u, // [-] - Toggle switch that can enable geometry and reveal dependent controls
    Choice  = 3u, // [-] - Named option selected from ChoiceOptions
};

//------------------------------------------------------------------------------------------------------------------------
//                                                       STRUCTURES
//------------------------------------------------------------------------------------------------------------------------

struct ModularParameterControl
{
    std::string              Key             {};                              // [-]   - Stable parameter identifier (e.g. "StepLength", "HasRailing")
    std::string              Label           {};                              // [-]   - Human-readable inspector label (e.g. "Step Length")
    std::string              Group           {};                              // [-]   - Inspector section group (e.g. "Steps", "Railing")
    std::string              Unit            {};                              // [-]   - Display unit suffix (e.g. "m", "deg", "")
    ModularParameterKind     Kind            = ModularParameterKind::Scalar;  // [-]   - Control type
    double                   ScalarValue     = 0.0;                           // [len] - Current scalar value
    double                   ScalarMin       = 0.0;                           // [len] - Minimum scalar bound
    double                   ScalarMax       = 10.0;                          // [len] - Maximum scalar bound
    double                   ScalarStep      = 0.01;                          // [len] - UI slider step increment
    int                      IntegerValue    = 0;                             // [-]   - Current integer value
    int                      IntegerMin      = 0;                             // [-]   - Minimum integer bound
    int                      IntegerMax      = 100;                           // [-]   - Maximum integer bound
    int                      IntegerStep     = 1;                             // [-]   - UI integer step increment
    bool                     BooleanValue    = false;                         // [-]   - Current boolean value
    std::string              ChoiceValue     {};                              // [-]   - Current selected choice option
    std::vector<std::string> ChoiceOptions   {};                              // [-]   - Valid choice options when Kind == Choice
    std::string              VisibleWhenKey  {};                              // [-]   - Optional boolean parameter key gating visibility
    bool                     VisibleWhenBool = true;                          // [-]   - Required boolean state of VisibleWhenKey to show control
};

struct ModularColourChannel
{
    std::string          Key              {};                                     // [-] - Stable channel identifier (e.g. "StepTreadColour")
    std::string          Label            {};                                     // [-] - Human-readable label (e.g. "Step Tread Colour")
    std::array<float, 4> Rgba             { 0.72f, 0.72f, 0.74f, 1.0f };          // [-] - sRGB/linear RGBA colour channel in [0, 1]
    std::string          MatcapName       {};                                     // [-] - SolidArc matcap/material slot name
    std::string          TargetBodyPrefix {};                                     // [-] - Body key prefix receiving this colour channel
};

struct ModularComponentSchema
{
    std::string                          ComponentIdentifier {};  // [-] - Registered generator key (e.g. "ModularStair")
    std::string                          DisplayTitle        {};  // [-] - Human-readable component title
    std::string                          Category            {};  // [-] - Catalogue category (e.g. "Architectural", "StudioProp", "GarageProp")
    uint32_t                             SchemaVersion       = 1u;// [-] - Format version for forward-compatible .solidarc serialization
    std::vector<ModularParameterControl> Parameters          {};  // [-] - Ordered list of editable controls
    std::vector<ModularColourChannel>    ColourChannels      {};  // [-] - Ordered list of per-part colour channels

    [[nodiscard]] bool IsEnabled() const noexcept
    {
        return !ComponentIdentifier.empty();
    }

    [[nodiscard]] const ModularParameterControl* FindParameter(std::string_view Key) const noexcept;
    [[nodiscard]] ModularParameterControl*       FindParameter(std::string_view Key) noexcept;

    [[nodiscard]] double      QueryScalar(std::string_view Key, double Fallback) const noexcept;
    [[nodiscard]] int         QueryInteger(std::string_view Key, int Fallback) const noexcept;
    [[nodiscard]] bool        QueryBoolean(std::string_view Key, bool Fallback) const noexcept;
    [[nodiscard]] std::string QueryChoice(std::string_view Key, std::string_view Fallback) const;

    [[nodiscard]] bool IsParameterVisible(const ModularParameterControl& Control) const noexcept;

    [[nodiscard]] const ModularColourChannel* FindColourChannel(std::string_view Key) const noexcept;
    [[nodiscard]] ModularColourChannel*       FindColourChannel(std::string_view Key) noexcept;

    bool SetScalar(std::string_view Key, double Value) noexcept;
    bool SetInteger(std::string_view Key, int Value) noexcept;
    bool SetBoolean(std::string_view Key, bool Value) noexcept;
    bool SetChoice(std::string_view Key, std::string_view Value);
    bool SetColourChannelRgba(std::string_view Key, const std::array<float, 4>& Rgba) noexcept;
};

//------------------------------------------------------------------------------------------------------------------------
//                                                  HELPER CONSTRUCTORS
//------------------------------------------------------------------------------------------------------------------------

[[nodiscard]] ModularParameterControl MakeModularScalarControl(
    std::string Key,
    std::string Label,
    std::string Group,
    std::string Unit,
    double      DefaultValue,
    double      MinValue,
    double      MaxValue,
    double      StepValue      = 0.01,
    std::string VisibleWhenKey = {},
    bool        VisibleWhenBool = true);

[[nodiscard]] ModularParameterControl MakeModularIntegerControl(
    std::string Key,
    std::string Label,
    std::string Group,
    int         DefaultValue,
    int         MinValue,
    int         MaxValue,
    int         StepValue      = 1,
    std::string VisibleWhenKey = {},
    bool        VisibleWhenBool = true);

[[nodiscard]] ModularParameterControl MakeModularBooleanControl(
    std::string Key,
    std::string Label,
    std::string Group,
    bool        DefaultValue,
    std::string VisibleWhenKey = {},
    bool        VisibleWhenBool = true);

[[nodiscard]] ModularParameterControl MakeModularChoiceControl(
    std::string              Key,
    std::string              Label,
    std::string              Group,
    std::string              DefaultValue,
    std::vector<std::string> Options,
    std::string              VisibleWhenKey = {},
    bool                     VisibleWhenBool = true);

[[nodiscard]] ModularColourChannel MakeModularColourChannel(
    std::string          Key,
    std::string          Label,
    std::array<float, 4> Rgba,
    std::string          MatcapName,
    std::string          TargetBodyPrefix);

[[nodiscard]] const char* ModularParameterKindToken(ModularParameterKind Kind) noexcept;
[[nodiscard]] ModularParameterKind ParseModularParameterKindToken(std::string_view Token) noexcept;

} // namespace Frontier::Workspaces::Sketcher
