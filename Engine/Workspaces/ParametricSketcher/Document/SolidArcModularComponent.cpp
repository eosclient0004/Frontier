/*============================================================================================================================================
                                                   SOLIDARCMODULARCOMPONENT.CPP
============================================================================================================================================*/
// 🧩 Modular parametric component schema helpers, conditional visibility evaluation, and colour channel accessors

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/Workspaces/ParametricSketcher/Document/SolidArcModularComponent.h"

#include <algorithm>
#include <utility>

namespace Frontier::Workspaces::Sketcher
{

//------------------------------------------------------------------------------------------------------------------------
//                                                    SCHEMA ACCESSORS
//------------------------------------------------------------------------------------------------------------------------

const ModularParameterControl* ModularComponentSchema::FindParameter(std::string_view Key) const noexcept
{
    for (const ModularParameterControl& Control : Parameters)
    {
        if (Control.Key == Key)
        {
            return &Control;
        }
    }
    return nullptr;
}

ModularParameterControl* ModularComponentSchema::FindParameter(std::string_view Key) noexcept
{
    for (ModularParameterControl& Control : Parameters)
    {
        if (Control.Key == Key)
        {
            return &Control;
        }
    }
    return nullptr;
}

double ModularComponentSchema::QueryScalar(std::string_view Key, double Fallback) const noexcept
{
    const ModularParameterControl* Control = FindParameter(Key);
    if (Control == nullptr || Control->Kind != ModularParameterKind::Scalar)
    {
        return Fallback;
    }
    return std::clamp(Control->ScalarValue, Control->ScalarMin, Control->ScalarMax);
}

int ModularComponentSchema::QueryInteger(std::string_view Key, int Fallback) const noexcept
{
    const ModularParameterControl* Control = FindParameter(Key);
    if (Control == nullptr || Control->Kind != ModularParameterKind::Integer)
    {
        return Fallback;
    }
    return std::clamp(Control->IntegerValue, Control->IntegerMin, Control->IntegerMax);
}

bool ModularComponentSchema::QueryBoolean(std::string_view Key, bool Fallback) const noexcept
{
    const ModularParameterControl* Control = FindParameter(Key);
    if (Control == nullptr || Control->Kind != ModularParameterKind::Boolean)
    {
        return Fallback;
    }
    return Control->BooleanValue;
}

std::string ModularComponentSchema::QueryChoice(std::string_view Key, std::string_view Fallback) const
{
    const ModularParameterControl* Control = FindParameter(Key);
    if (Control == nullptr || Control->Kind != ModularParameterKind::Choice)
    {
        return std::string(Fallback);
    }
    return Control->ChoiceValue.empty() ? std::string(Fallback) : Control->ChoiceValue;
}

bool ModularComponentSchema::IsParameterVisible(const ModularParameterControl& Control) const noexcept
{
    if (Control.VisibleWhenKey.empty())
    {
        return true;
    }
    const ModularParameterControl* Gate = FindParameter(Control.VisibleWhenKey);
    if (Gate == nullptr || Gate->Kind != ModularParameterKind::Boolean)
    {
        return true;
    }
    return Gate->BooleanValue == Control.VisibleWhenBool;
}

const ModularColourChannel* ModularComponentSchema::FindColourChannel(std::string_view Key) const noexcept
{
    for (const ModularColourChannel& Channel : ColourChannels)
    {
        if (Channel.Key == Key)
        {
            return &Channel;
        }
    }
    return nullptr;
}

ModularColourChannel* ModularComponentSchema::FindColourChannel(std::string_view Key) noexcept
{
    for (ModularColourChannel& Channel : ColourChannels)
    {
        if (Channel.Key == Key)
        {
            return &Channel;
        }
    }
    return nullptr;
}

bool ModularComponentSchema::SetScalar(std::string_view Key, double Value) noexcept
{
    ModularParameterControl* Control = FindParameter(Key);
    if (Control == nullptr || Control->Kind != ModularParameterKind::Scalar)
    {
        return false;
    }
    Control->ScalarValue = std::clamp(Value, Control->ScalarMin, Control->ScalarMax);
    return true;
}

bool ModularComponentSchema::SetInteger(std::string_view Key, int Value) noexcept
{
    ModularParameterControl* Control = FindParameter(Key);
    if (Control == nullptr || Control->Kind != ModularParameterKind::Integer)
    {
        return false;
    }
    Control->IntegerValue = std::clamp(Value, Control->IntegerMin, Control->IntegerMax);
    return true;
}

bool ModularComponentSchema::SetBoolean(std::string_view Key, bool Value) noexcept
{
    ModularParameterControl* Control = FindParameter(Key);
    if (Control == nullptr || Control->Kind != ModularParameterKind::Boolean)
    {
        return false;
    }
    Control->BooleanValue = Value;
    return true;
}

bool ModularComponentSchema::SetChoice(std::string_view Key, std::string_view Value)
{
    ModularParameterControl* Control = FindParameter(Key);
    if (Control == nullptr || Control->Kind != ModularParameterKind::Choice)
    {
        return false;
    }
    Control->ChoiceValue = std::string(Value);
    return true;
}

bool ModularComponentSchema::SetColourChannelRgba(std::string_view Key, const std::array<float, 4>& Rgba) noexcept
{
    ModularColourChannel* Channel = FindColourChannel(Key);
    if (Channel == nullptr)
    {
        return false;
    }
    for (std::size_t Index = 0u; Index < 4u; ++Index)
    {
        Channel->Rgba[Index] = std::clamp(Rgba[Index], 0.0f, 1.0f);
    }
    return true;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                  HELPER CONSTRUCTORS
//------------------------------------------------------------------------------------------------------------------------

ModularParameterControl MakeModularScalarControl(
    std::string Key,
    std::string Label,
    std::string Group,
    std::string Unit,
    double      DefaultValue,
    double      MinValue,
    double      MaxValue,
    double      StepValue,
    std::string VisibleWhenKey,
    bool        VisibleWhenBool)
{
    ModularParameterControl Control {};
    Control.Key             = std::move(Key);
    Control.Label           = std::move(Label);
    Control.Group           = std::move(Group);
    Control.Unit            = std::move(Unit);
    Control.Kind            = ModularParameterKind::Scalar;
    Control.ScalarValue     = std::clamp(DefaultValue, MinValue, MaxValue);
    Control.ScalarMin       = MinValue;
    Control.ScalarMax       = MaxValue;
    Control.ScalarStep      = StepValue;
    Control.VisibleWhenKey  = std::move(VisibleWhenKey);
    Control.VisibleWhenBool = VisibleWhenBool;
    return Control;
}

ModularParameterControl MakeModularIntegerControl(
    std::string Key,
    std::string Label,
    std::string Group,
    int         DefaultValue,
    int         MinValue,
    int         MaxValue,
    int         StepValue,
    std::string VisibleWhenKey,
    bool        VisibleWhenBool)
{
    ModularParameterControl Control {};
    Control.Key             = std::move(Key);
    Control.Label           = std::move(Label);
    Control.Group           = std::move(Group);
    Control.Kind            = ModularParameterKind::Integer;
    Control.IntegerValue    = std::clamp(DefaultValue, MinValue, MaxValue);
    Control.IntegerMin      = MinValue;
    Control.IntegerMax      = MaxValue;
    Control.IntegerStep     = StepValue;
    Control.VisibleWhenKey  = std::move(VisibleWhenKey);
    Control.VisibleWhenBool = VisibleWhenBool;
    return Control;
}

ModularParameterControl MakeModularBooleanControl(
    std::string Key,
    std::string Label,
    std::string Group,
    bool        DefaultValue,
    std::string VisibleWhenKey,
    bool        VisibleWhenBool)
{
    ModularParameterControl Control {};
    Control.Key             = std::move(Key);
    Control.Label           = std::move(Label);
    Control.Group           = std::move(Group);
    Control.Kind            = ModularParameterKind::Boolean;
    Control.BooleanValue    = DefaultValue;
    Control.VisibleWhenKey  = std::move(VisibleWhenKey);
    Control.VisibleWhenBool = VisibleWhenBool;
    return Control;
}

ModularParameterControl MakeModularChoiceControl(
    std::string              Key,
    std::string              Label,
    std::string              Group,
    std::string              DefaultValue,
    std::vector<std::string> Options,
    std::string              VisibleWhenKey,
    bool                     VisibleWhenBool)
{
    ModularParameterControl Control {};
    Control.Key             = std::move(Key);
    Control.Label           = std::move(Label);
    Control.Group           = std::move(Group);
    Control.Kind            = ModularParameterKind::Choice;
    Control.ChoiceValue     = std::move(DefaultValue);
    Control.ChoiceOptions   = std::move(Options);
    Control.VisibleWhenKey  = std::move(VisibleWhenKey);
    Control.VisibleWhenBool = VisibleWhenBool;
    return Control;
}

ModularColourChannel MakeModularColourChannel(
    std::string          Key,
    std::string          Label,
    std::array<float, 4> Rgba,
    std::string          MatcapName,
    std::string          TargetBodyPrefix)
{
    ModularColourChannel Channel {};
    Channel.Key              = std::move(Key);
    Channel.Label            = std::move(Label);
    Channel.Rgba             = Rgba;
    Channel.MatcapName       = std::move(MatcapName);
    Channel.TargetBodyPrefix = std::move(TargetBodyPrefix);
    return Channel;
}

const char* ModularParameterKindToken(ModularParameterKind Kind) noexcept
{
    switch (Kind)
    {
        case ModularParameterKind::Scalar:  return "Scalar";
        case ModularParameterKind::Integer: return "Integer";
        case ModularParameterKind::Boolean: return "Boolean";
        case ModularParameterKind::Choice:  return "Choice";
    }
    return "Scalar";
}

ModularParameterKind ParseModularParameterKindToken(std::string_view Token) noexcept
{
    if (Token == "Integer")
    {
        return ModularParameterKind::Integer;
    }
    if (Token == "Boolean")
    {
        return ModularParameterKind::Boolean;
    }
    if (Token == "Choice")
    {
        return ModularParameterKind::Choice;
    }
    return ModularParameterKind::Scalar;
}

} // namespace Frontier::Workspaces::Sketcher
