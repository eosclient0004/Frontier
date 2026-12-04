/*============================================================================================================================================
                                                     SOLIDARCMODULARPROPS.CPP
============================================================================================================================================*/
// 🧩 Parametric SolidArc B-rep modular prop library: architectural stairs, studio props, and racing garage equipment

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/Workspaces/ParametricSketcher/Document/SolidArcModularProps.h"

#include <algorithm>
#include <cmath>
#include <numbers>
#include <string>
#include <utility>
#include <vector>

namespace Frontier::Workspaces::Sketcher
{

namespace
{

using namespace Frontier::GeometrySpace::Parametric;

constexpr double DegToRad = std::numbers::pi / 180.0;

//------------------------------------------------------------------------------------------------------------------------
//                                             MODULAR PROP DESCRIPTOR TABLE
//------------------------------------------------------------------------------------------------------------------------

const std::array<ModularPropDescriptor, static_cast<std::size_t>(ModularPropOrdinal::Count)> ModularPropDescriptors {{
    {
        ModularPropOrdinal::ModularStair,
        "ModularStair",
        "Modular Parametric Stair",
        "Architectural",
        "ModularStair.solidarc",
        "Parametric stair with configurable step length, width, thickness, rise, step count, conditional railing controls, and colour channels",
        0.72,
        0.38,
    },
    {
        ModularPropOrdinal::TetherWorkstation,
        "TetherWorkstation",
        "Studio Tether Workstation",
        "StudioProp",
        "TetherWorkstation.solidarc",
        "Studio tether cart/desk with reference monitor, optional Pelican flight cases, and coiled cable drum",
        0.65,
        0.34,
    },
    {
        ModularPropOrdinal::FlightCaseStack,
        "FlightCaseStack",
        "Equipment Flight Case Stack",
        "StudioProp",
        "FlightCaseStack.solidarc",
        "Rugged stacked equipment flight cases with perimeter ribs, latches, handles, and optional upper case",
        0.70,
        0.36,
    },
    {
        ModularPropOrdinal::StudioWindFan,
        "StudioWindFan",
        "Studio Cinema Wind Fan",
        "StudioProp",
        "StudioWindFan.solidarc",
        "Cinema wind fan with tubular tripod stand, tilted drum shroud, central hub, fan blades, and optional safety grille",
        0.58,
        0.28,
    },
    {
        ModularPropOrdinal::TwoPostCarLift,
        "TwoPostCarLift",
        "Two-Post Hydraulic Car Lift",
        "GarageProp",
        "TwoPostCarLift.solidarc",
        "Hydraulic two-post racing garage car lift with twin H-columns, hydraulic carriages, articulated swing arms, and optional overhead crossbar",
        0.62,
        0.30,
    },
    {
        ModularPropOrdinal::RollingToolChest,
        "RollingToolChest",
        "Rolling Mechanic Tool Chest",
        "GarageProp",
        "RollingToolChest.solidarc",
        "Multi-drawer steel rolling tool chest with recessed drawer pulls, swivel casters, and optional tubular side handle",
        0.68,
        0.34,
    },
    {
        ModularPropOrdinal::ServiceToolCart,
        "ServiceToolCart",
        "Multi-Tier Service Cart",
        "GarageProp",
        "ServiceToolCart.solidarc",
        "Rolling steel service cart with configurable shelf count, corner stanchions, swivel casters, and optional push handle",
        0.66,
        0.32,
    },
    {
        ModularPropOrdinal::GarageWorkbench,
        "GarageWorkbench",
        "Heavy Garage Workbench",
        "GarageProp",
        "GarageWorkbench.solidarc",
        "Thick timber-top steel workbench with square legs, optional lower storage shelf, and optional rear tool pegboard",
        0.64,
        0.34,
    },
    {
        ModularPropOrdinal::AirCompressor,
        "AirCompressor",
        "Workshop Air Compressor",
        "GarageProp",
        "AirCompressor.solidarc",
        "Horizontal workshop air compressor with cylindrical receiver tank(s), top motor head, pressure manifold, and transport wheels",
        0.72,
        0.32,
    },
    {
        ModularPropOrdinal::TireStorageRack,
        "TireStorageRack",
        "Racing Tire Storage Rack",
        "GarageProp",
        "TireStorageRack.solidarc",
        "Two-tier tubular steel racing tire rack with conditional mounted slick tires and configurable tire count",
        0.66,
        0.34,
    },
    {
        ModularPropOrdinal::DiagnosticCabinet,
        "DiagnosticCabinet",
        "Telemetry Diagnostic Cabinet",
        "GarageProp",
        "DiagnosticCabinet.solidarc",
        "Rolling telemetry and ECU diagnostic station with angled display bezel, keyboard tray, and optional glare hood",
        0.62,
        0.32,
    },
}};

//------------------------------------------------------------------------------------------------------------------------
//                                          ATOMIC MODULAR CAD BUILD RECORDER
//------------------------------------------------------------------------------------------------------------------------

struct ModularBuildRecorder
{
    SketcherDocument& Document;
    std::string&      Diagnostic;
    bool              HealthyCondition = true;

    bool RecordOutcome(const SketcherCommandOutcome& Outcome, const char* ContextLabel)
    {
        if (!HealthyCondition)
        {
            return false;
        }
        if (!Outcome.AcceptedCondition)
        {
            HealthyCondition = false;
            Diagnostic       = std::string(ContextLabel) + ": " + Outcome.Refusal;
            return false;
        }
        return true;
    }

    [[nodiscard]] std::string LatestBodyKey() const
    {
        if (Document.Tree.Steps.empty())
        {
            return {};
        }
        return Document.Tree.Steps.back().Label;
    }

    void ApplyBodyStyle(const std::string& BodyKey, const std::string& Caption, const std::string& MatcapName)
    {
        if (BodyKey.empty())
        {
            return;
        }
        if (!Caption.empty())
        {
            Document.Captions[BodyKey] = Caption;
        }
        if (!MatcapName.empty())
        {
            Document.Appearance.BodyMatcaps[BodyKey] = MatcapName;
        }
    }

    [[nodiscard]] std::string ResolveMatcapForPrefix(std::string_view Prefix, std::string_view Fallback) const
    {
        for (const ModularColourChannel& Channel : Document.ModularComponent.ColourChannels)
        {
            if (!Channel.TargetBodyPrefix.empty() && Prefix.starts_with(Channel.TargetBodyPrefix))
            {
                return Channel.MatcapName.empty() ? std::string(Fallback) : Channel.MatcapName;
            }
        }
        return std::string(Fallback);
    }

    std::string AddBlock(
        Vector3            MinCorner,
        double             WidthX,
        double             DepthY,
        double             HeightZ,
        const std::string& Caption,
        std::string_view   FallbackMatcap)
    {
        if (!HealthyCondition)
        {
            return {};
        }
        SketcherConstructRequest Request {};
        Request.Kind        = SketcherConstructCategory::Block;
        Request.Combination = FeatureCombination::Separate;
        Request.Position    = MinCorner;
        Request.Width       = std::max(0.004, WidthX);
        Request.Depth       = std::max(0.004, DepthY);
        Request.Height      = std::max(0.004, HeightZ);
        if (!RecordOutcome(ConstructSketcherPrimitive(Document, Request), Caption.c_str()))
        {
            return {};
        }
        const std::string Key = LatestBodyKey();
        ApplyBodyStyle(Key, Caption, ResolveMatcapForPrefix(Caption, FallbackMatcap));
        return Key;
    }

    std::string AddCylinder(
        Vector3            BaseCenter,
        double             Radius,
        double             Height,
        int                Axis,
        const std::string& Caption,
        std::string_view   FallbackMatcap)
    {
        if (!HealthyCondition)
        {
            return {};
        }
        SketcherConstructRequest Request {};
        Request.Kind        = SketcherConstructCategory::Cylinder;
        Request.Combination = FeatureCombination::Separate;
        Request.Position    = BaseCenter;
        Request.Radius      = std::max(0.003, Radius);
        Request.Height      = std::max(0.004, Height);
        Request.Axis        = Axis;
        if (!RecordOutcome(ConstructSketcherPrimitive(Document, Request), Caption.c_str()))
        {
            return {};
        }
        const std::string Key = LatestBodyKey();
        ApplyBodyStyle(Key, Caption, ResolveMatcapForPrefix(Caption, FallbackMatcap));
        return Key;
    }

    std::string AddTube(
        Vector3            BaseCenter,
        double             OuterRadius,
        double             InnerRadius,
        double             Height,
        int                Axis,
        const std::string& Caption,
        std::string_view   FallbackMatcap)
    {
        if (!HealthyCondition)
        {
            return {};
        }
        SketcherConstructRequest Request {};
        Request.Kind        = SketcherConstructCategory::Tube;
        Request.Combination = FeatureCombination::Separate;
        Request.Position    = BaseCenter;
        Request.Radius      = std::max(0.006, OuterRadius);
        Request.Inner       = std::clamp(InnerRadius, 0.002, Request.Radius - 0.002);
        Request.Height      = std::max(0.004, Height);
        Request.Axis        = Axis;
        if (!RecordOutcome(ConstructSketcherPrimitive(Document, Request), Caption.c_str()))
        {
            return {};
        }
        const std::string Key = LatestBodyKey();
        ApplyBodyStyle(Key, Caption, ResolveMatcapForPrefix(Caption, FallbackMatcap));
        return Key;
    }

    std::string AddOrientedCylinder(
        Vector3            StartPoint,
        Vector3            EndPoint,
        double             Radius,
        const std::string& Caption,
        std::string_view   FallbackMatcap)
    {
        if (!HealthyCondition)
        {
            return {};
        }
        const Vector3 Delta = EndPoint - StartPoint;
        const double  Len   = Length(Delta);
        if (Len < 1e-4)
        {
            return {};
        }
        const Vector3 AxisZ = Normalize(Delta);
        const Vector3 Ref   = (std::abs(AxisZ.Z) < 0.9) ? Vector3{ 0.0, 0.0, 1.0 } : Vector3{ 1.0, 0.0, 0.0 };
        const Vector3 AxisX = Normalize(Cross(Ref, AxisZ));
        const Vector3 AxisY = Normalize(Cross(AxisZ, AxisX));

        OrthonormalBasis Plane {};
        Plane.Origin = StartPoint;
        Plane.XAxis  = AxisX;
        Plane.YAxis  = AxisY;
        Plane.ZAxis  = AxisZ;

        SketcherConstructRequest Request {};
        Request.Kind           = SketcherConstructCategory::Cylinder;
        Request.Combination    = FeatureCombination::Separate;
        Request.Position       = { 0.0, 0.0, 0.0 };
        Request.Radius         = std::max(0.003, Radius);
        Request.Height         = Len;
        Request.Axis           = 2;
        Request.PlaneCondition = true;
        Request.Plane          = Plane;
        if (!RecordOutcome(ConstructSketcherPrimitive(Document, Request), Caption.c_str()))
        {
            return {};
        }
        const std::string Key = LatestBodyKey();
        ApplyBodyStyle(Key, Caption, ResolveMatcapForPrefix(Caption, FallbackMatcap));
        return Key;
    }
};

//------------------------------------------------------------------------------------------------------------------------
//                                       1. MODULAR STAIR (FLAGSHIP EXAMPLE)
//------------------------------------------------------------------------------------------------------------------------

void BuildModularStairGeometry(ModularBuildRecorder& Rec)
{
    const ModularComponentSchema& Schema = Rec.Document.ModularComponent;
    const double StepLength      = Schema.QueryScalar("StepLength", 0.30);
    const double StepWidth       = Schema.QueryScalar("StepWidth", 1.20);
    const double StepThickness   = Schema.QueryScalar("StepThickness", 0.06);
    const double StepRise        = Schema.QueryScalar("StepRise", 0.18);
    const int    StepCount       = Schema.QueryInteger("StepCount", 8);
    const bool   HasStringers    = Schema.QueryBoolean("HasStringers", true);
    const bool   HasRailing      = Schema.QueryBoolean("HasRailing", true);
    const double RailingHeight   = Schema.QueryScalar("RailingHeight", 0.95);
    const double PostRadius      = Schema.QueryScalar("RailingPostRadius", 0.022);
    const double HandrailRadius  = Schema.QueryScalar("HandrailRadius", 0.026);
    const bool   RailingBothSides = Schema.QueryBoolean("RailingBothSides", true);

    const double HalfW = 0.5 * StepWidth;

    // Steps (treads)
    for (int Index = 0; Index < StepCount; ++Index)
    {
        const double YStart = static_cast<double>(Index) * StepLength;
        const double ZTop   = static_cast<double>(Index + 1) * StepRise;
        const double ZBase  = std::max(0.0, ZTop - StepThickness);
        Rec.AddBlock(
            { -HalfW, YStart, ZBase },
            StepWidth,
            StepLength + 0.02,
            ZTop - ZBase,
            "Step_Tread_" + std::to_string(Index + 1),
            "Timber");
    }

    // Twin structural side stringers beneath treads
    if (HasStringers)
    {
        const double StringerWidth = 0.06;
        const double SideOffset    = HalfW - 0.09;
        const double TotalRun      = static_cast<double>(StepCount) * StepLength;
        const double TotalRise     = static_cast<double>(StepCount) * StepRise;
        const Vector3 LeftStart  { -SideOffset, 0.04, 0.04 };
        const Vector3 LeftEnd    { -SideOffset, TotalRun - 0.04, TotalRise - StepThickness };
        const Vector3 RightStart {  SideOffset, 0.04, 0.04 };
        const Vector3 RightEnd   {  SideOffset, TotalRun - 0.04, TotalRise - StepThickness };

        Rec.AddOrientedCylinder(LeftStart, LeftEnd, StringerWidth, "Stringer_Left", "DarkMetal");
        Rec.AddOrientedCylinder(RightStart, RightEnd, StringerWidth, "Stringer_Right", "DarkMetal");
    }

    // Conditional railing assembly (posts + angled continuous handrail + mid-rail)
    if (HasRailing)
    {
        const int SideCount = RailingBothSides ? 2 : 1;
        for (int Side = 0; Side < SideCount; ++Side)
        {
            const double SideSign = (Side == 0) ? 1.0 : -1.0;
            const double XRail    = SideSign * (HalfW - 0.045);
            const std::string SideTag = (Side == 0) ? "Right_" : "Left_";

            const int PostStride = std::max(1, StepCount / 4);
            for (int Index = 0; Index < StepCount; ++Index)
            {
                const bool PlacePost = (Index == 0) || (Index == StepCount - 1) || ((Index % PostStride) == 0);
                if (!PlacePost)
                {
                    continue;
                }
                const double YPost = (static_cast<double>(Index) + 0.5) * StepLength;
                const double ZBase = static_cast<double>(Index + 1) * StepRise;
                Rec.AddCylinder(
                    { XRail, YPost, ZBase },
                    PostRadius,
                    RailingHeight,
                    2,
                    "Railing_Post_" + SideTag + std::to_string(Index + 1),
                    "Chrome");
            }

            const Vector3 RailStart { XRail, 0.5 * StepLength, StepRise + RailingHeight };
            const Vector3 RailEnd   { XRail, (static_cast<double>(StepCount) - 0.5) * StepLength, static_cast<double>(StepCount) * StepRise + RailingHeight };
            Rec.AddOrientedCylinder(RailStart, RailEnd, HandrailRadius, "Railing_Handrail_" + SideTag + "Top", "Chrome");

            const Vector3 MidStart  { XRail, 0.5 * StepLength, StepRise + 0.52 * RailingHeight };
            const Vector3 MidEnd    { XRail, (static_cast<double>(StepCount) - 0.5) * StepLength, static_cast<double>(StepCount) * StepRise + 0.52 * RailingHeight };
            Rec.AddOrientedCylinder(MidStart, MidEnd, HandrailRadius * 0.55, "Railing_Midrail_" + SideTag + "Mid", "Chrome");
        }
    }
}

//------------------------------------------------------------------------------------------------------------------------
//                                           2. TETHER WORKSTATION
//------------------------------------------------------------------------------------------------------------------------

void BuildTetherWorkstationGeometry(ModularBuildRecorder& Rec)
{
    const ModularComponentSchema& Schema = Rec.Document.ModularComponent;
    const double DeskWidth      = Schema.QueryScalar("DeskWidth", 1.48);
    const double DeskDepth      = Schema.QueryScalar("DeskDepth", 0.72);
    const double DeskHeight     = Schema.QueryScalar("DeskHeight", 0.78);
    const bool   HasDesk        = Schema.QueryBoolean("HasDesk", true);
    const bool   HasFlightCases = Schema.QueryBoolean("HasFlightCases", true);
    const bool   HasCoiledCables = Schema.QueryBoolean("HasCoiledCables", true);

    if (HasDesk)
    {
        const double HalfW = 0.5 * DeskWidth;
        const double HalfD = 0.5 * DeskDepth;
        // Desk tabletop
        Rec.AddBlock({ -HalfW, -HalfD, DeskHeight - 0.04 }, DeskWidth, DeskDepth, 0.04, "Desk_Top", "DarkMetal");

        // Four steel legs
        const double LegW = 0.045;
        const double OffX = HalfW - 0.07;
        const double OffY = HalfD - 0.07;
        Rec.AddBlock({ -OffX, -OffY, 0.0 }, LegW, LegW, DeskHeight - 0.04, "Frame_LegFL", "DarkMetal");
        Rec.AddBlock({  OffX - LegW, -OffY, 0.0 }, LegW, LegW, DeskHeight - 0.04, "Frame_LegFR", "DarkMetal");
        Rec.AddBlock({ -OffX,  OffY - LegW, 0.0 }, LegW, LegW, DeskHeight - 0.04, "Frame_LegRL", "DarkMetal");
        Rec.AddBlock({  OffX - LegW,  OffY - LegW, 0.0 }, LegW, LegW, DeskHeight - 0.04, "Frame_LegRR", "DarkMetal");

        // Reference monitor stand + display
        Rec.AddBlock({ -0.14, -0.09, DeskHeight }, 0.28, 0.18, 0.02, "Monitor_Base", "DarkMetal");
        Rec.AddCylinder({ 0.0, 0.02, DeskHeight + 0.02 }, 0.024, 0.28, 2, "Monitor_Post", "Chrome");
        Rec.AddBlock({ -0.34, -0.02, DeskHeight + 0.16 }, 0.68, 0.04, 0.40, "Monitor_Panel", "TetherScreen");
    }

    if (HasFlightCases)
    {
        const double CaseX = HasDesk ? (0.5 * DeskWidth + 0.14) : -0.32;
        Rec.AddBlock({ CaseX, -0.24, 0.0 }, 0.64, 0.48, 0.34, "Case_Primary", "PelicanCase");
        Rec.AddBlock({ CaseX + 0.06, -0.19, 0.34 }, 0.52, 0.38, 0.24, "Case_Secondary", "PelicanCase");
    }

    if (HasCoiledCables)
    {
        const double CableX = HasDesk ? (-0.5 * DeskWidth - 0.26) : 0.42;
        Rec.AddTube({ CableX, 0.0, 0.0 }, 0.22, 0.14, 0.05, 2, "Cable_Coil1", "Rubber");
        Rec.AddTube({ CableX, 0.0, 0.05 }, 0.20, 0.13, 0.045, 2, "Cable_Coil2", "Rubber");
    }
}

//------------------------------------------------------------------------------------------------------------------------
//                                           3. FLIGHT CASE STACK
//------------------------------------------------------------------------------------------------------------------------

void BuildFlightCaseStackGeometry(ModularBuildRecorder& Rec)
{
    const ModularComponentSchema& Schema = Rec.Document.ModularComponent;
    const double CaseWidth    = Schema.QueryScalar("CaseWidth", 0.66);
    const double CaseDepth    = Schema.QueryScalar("CaseDepth", 0.48);
    const double CaseHeight   = Schema.QueryScalar("CaseHeight", 0.34);
    const bool   HasUpperCase = Schema.QueryBoolean("HasUpperCase", true);

    const double HalfW = 0.5 * CaseWidth;
    const double HalfD = 0.5 * CaseDepth;

    // Lower case shell + lid rim + latches
    Rec.AddBlock({ -HalfW, -HalfD, 0.0 }, CaseWidth, CaseDepth, CaseHeight, "Case_LowerBody", "PelicanCase");
    Rec.AddBlock({ -HalfW - 0.01, -HalfD - 0.01, CaseHeight * 0.72 }, CaseWidth + 0.02, CaseDepth + 0.02, 0.03, "Hardware_LowerRim", "DarkMetal");
    Rec.AddBlock({ -0.18, -HalfD - 0.02, CaseHeight * 0.62 }, 0.06, 0.025, 0.09, "Hardware_LatchL", "Chrome");
    Rec.AddBlock({  0.12, -HalfD - 0.02, CaseHeight * 0.62 }, 0.06, 0.025, 0.09, "Hardware_LatchR", "Chrome");

    if (HasUpperCase)
    {
        const double UpperW = CaseWidth * 0.82;
        const double UpperD = CaseDepth * 0.82;
        const double UpperH = CaseHeight * 0.70;
        Rec.AddBlock({ -0.5 * UpperW, -0.5 * UpperD, CaseHeight }, UpperW, UpperD, UpperH, "Case_UpperBody", "PelicanCase");
        Rec.AddBlock({ -0.09, -0.5 * UpperD - 0.025, CaseHeight + UpperH * 0.45 }, 0.18, 0.03, 0.04, "Hardware_TopHandle", "DarkMetal");
    }
}

//------------------------------------------------------------------------------------------------------------------------
//                                            4. STUDIO WIND FAN
//------------------------------------------------------------------------------------------------------------------------

void BuildStudioWindFanGeometry(ModularBuildRecorder& Rec)
{
    const ModularComponentSchema& Schema = Rec.Document.ModularComponent;
    const double StandHeight     = Schema.QueryScalar("StandHeight", 1.28);
    const double FanRadius       = Schema.QueryScalar("FanRadius", 0.52);
    const bool   HasSafetyGrille = Schema.QueryBoolean("HasSafetyGrille", true);

    // Three splayed tripod legs + central column
    for (int Leg = 0; Leg < 3; ++Leg)
    {
        const double Angle = static_cast<double>(Leg) * (2.0 * std::numbers::pi / 3.0);
        const Vector3 Foot { 0.44 * std::cos(Angle), 0.44 * std::sin(Angle), 0.02 };
        const Vector3 Hub  { 0.0, 0.0, 0.36 };
        Rec.AddOrientedCylinder(Foot, Hub, 0.020, "Stand_Leg_" + std::to_string(Leg + 1), "DarkMetal");
    }
    Rec.AddCylinder({ 0.0, 0.0, 0.30 }, 0.028, StandHeight - 0.30, 2, "Stand_Column", "Chrome");

    // Yoke arms
    const double CenterZ = StandHeight + FanRadius * 0.35;
    Rec.AddBlock({ -(FanRadius + 0.06), -0.03, StandHeight - 0.02 }, 2.0 * (FanRadius + 0.06), 0.06, 0.04, "Stand_YokeBase", "DarkMetal");
    Rec.AddBlock({ -(FanRadius + 0.06), -0.03, StandHeight }, 0.04, 0.06, FanRadius * 0.35 + 0.04, "Stand_YokeL", "DarkMetal");
    Rec.AddBlock({  (FanRadius + 0.02), -0.03, StandHeight }, 0.04, 0.06, FanRadius * 0.35 + 0.04, "Stand_YokeR", "DarkMetal");

    // Drum shroud + central motor hub + 4 fan blades
    Rec.AddTube({ 0.0, -0.18, CenterZ }, FanRadius, FanRadius - 0.035, 0.36, 1, "Housing_Shroud", "FanHousing");
    Rec.AddCylinder({ 0.0, -0.12, CenterZ }, FanRadius * 0.22, 0.24, 1, "Housing_MotorHub", "DarkMetal");

    const double BladeLen = FanRadius * 0.72;
    Rec.AddBlock({ -BladeLen, -0.03, CenterZ - 0.06 }, 2.0 * BladeLen, 0.04, 0.12, "Blade_Horiz", "FanBlade");
    Rec.AddBlock({ -0.06, -0.03, CenterZ - BladeLen }, 0.12, 0.04, 2.0 * BladeLen, "Blade_Vert", "FanBlade");

    if (HasSafetyGrille)
    {
        Rec.AddTube({ 0.0, -0.19, CenterZ }, FanRadius * 0.65, FanRadius * 0.62, 0.02, 1, "Housing_GrilleRing", "Chrome");
    }
}

//------------------------------------------------------------------------------------------------------------------------
//                                           5. TWO-POST CAR LIFT
//------------------------------------------------------------------------------------------------------------------------

void BuildTwoPostCarLiftGeometry(ModularBuildRecorder& Rec)
{
    const ModularComponentSchema& Schema = Rec.Document.ModularComponent;
    const double PostHeight          = Schema.QueryScalar("PostHeight", 3.85);
    const double LiftHeight          = Schema.QueryScalar("LiftHeight", 1.85);
    const double SpanWidth           = Schema.QueryScalar("SpanWidth", 3.10);
    const bool   HasOverheadCrossbar = Schema.QueryBoolean("HasOverheadCrossbar", true);

    const double HalfSpan = 0.5 * SpanWidth;
    for (int Side = 0; Side < 2; ++Side)
    {
        const double Sign = (Side == 0) ? -1.0 : 1.0;
        const double XPos = Sign * HalfSpan;
        const std::string Tag = (Side == 0) ? "L" : "R";

        // Baseplate + main column
        Rec.AddBlock({ XPos - 0.24, -0.26, 0.0 }, 0.48, 0.52, 0.04, "Post_Base_" + Tag, "DarkMetal");
        Rec.AddBlock({ XPos - 0.13, -0.16, 0.04 }, 0.26, 0.32, PostHeight - 0.04, "Post_Column_" + Tag, "CherryRed");

        // Sliding carriage + twin swing arms + lift pads
        const double ArmDir = -Sign;
        const double CarrX  = XPos + ArmDir * 0.14;
        Rec.AddBlock({ CarrX - 0.08, -0.20, LiftHeight - 0.35 }, 0.16, 0.40, 0.70, "Arm_Carriage_" + Tag, "DarkMetal");

        const double ArmLen = 0.88;
        const double ArmX0  = (ArmDir > 0.0) ? CarrX : (CarrX - ArmLen);
        Rec.AddBlock({ ArmX0, -0.62, LiftHeight - 0.06 }, ArmLen, 0.10, 0.09, "Arm_Front_" + Tag, "CherryRed");
        Rec.AddBlock({ ArmX0,  0.52, LiftHeight - 0.06 }, ArmLen, 0.10, 0.09, "Arm_Rear_" + Tag, "CherryRed");

        const double PadX = CarrX + ArmDir * (ArmLen - 0.08);
        Rec.AddCylinder({ PadX, -0.57, LiftHeight + 0.03 }, 0.075, 0.05, 2, "Pad_Front_" + Tag, "Rubber");
        Rec.AddCylinder({ PadX,  0.57, LiftHeight + 0.03 }, 0.075, 0.05, 2, "Pad_Rear_" + Tag, "Rubber");
    }

    if (HasOverheadCrossbar)
    {
        Rec.AddBlock({ -HalfSpan - 0.13, -0.10, PostHeight - 0.14 }, SpanWidth + 0.26, 0.20, 0.14, "Post_OverheadBeam", "CherryRed");
    }
}

//------------------------------------------------------------------------------------------------------------------------
//                                          6. ROLLING TOOL CHEST
//------------------------------------------------------------------------------------------------------------------------

void BuildRollingToolChestGeometry(ModularBuildRecorder& Rec)
{
    const ModularComponentSchema& Schema = Rec.Document.ModularComponent;
    const double ChestWidth    = Schema.QueryScalar("ChestWidth", 1.12);
    const double ChestDepth    = Schema.QueryScalar("ChestDepth", 0.54);
    const double ChestHeight   = Schema.QueryScalar("ChestHeight", 0.98);
    const int    DrawerCount   = Schema.QueryInteger("DrawerCount", 5);
    const bool   HasSideHandle = Schema.QueryBoolean("HasSideHandle", true);

    const double HalfW = 0.5 * ChestWidth;
    const double HalfD = 0.5 * ChestDepth;
    const double CasterH = 0.12;

    // 4 swivel casters
    const double CX = HalfW - 0.09;
    const double CY = HalfD - 0.09;
    Rec.AddCylinder({ -CX, -CY, 0.0 }, 0.055, CasterH, 2, "Caster_FL", "Rubber");
    Rec.AddCylinder({  CX, -CY, 0.0 }, 0.055, CasterH, 2, "Caster_FR", "Rubber");
    Rec.AddCylinder({ -CX,  CY, 0.0 }, 0.055, CasterH, 2, "Caster_RL", "Rubber");
    Rec.AddCylinder({  CX,  CY, 0.0 }, 0.055, CasterH, 2, "Caster_RR", "Rubber");

    // Main cabinet body + rubber top mat
    const double BodyH = ChestHeight - CasterH;
    Rec.AddBlock({ -HalfW, -HalfD, CasterH }, ChestWidth, ChestDepth, BodyH, "Cabinet_Body", "CherryRed");
    Rec.AddBlock({ -HalfW + 0.02, -HalfD + 0.02, ChestHeight }, ChestWidth - 0.04, ChestDepth - 0.04, 0.018, "Caster_TopMat", "Rubber");

    // Drawer pull trims
    const double UsableH = BodyH - 0.10;
    const double Pitch   = UsableH / static_cast<double>(std::max(1, DrawerCount));
    for (int Idx = 0; Idx < DrawerCount; ++Idx)
    {
        const double ZPull = CasterH + 0.05 + (static_cast<double>(Idx) + 0.55) * Pitch;
        Rec.AddBlock({ -HalfW + 0.08, -HalfD - 0.02, ZPull }, ChestWidth - 0.16, 0.02, 0.025, "DrawerTrim_Pull_" + std::to_string(Idx + 1), "Chrome");
    }

    if (HasSideHandle)
    {
        Rec.AddCylinder({ HalfW + 0.07, -HalfD + 0.08, ChestHeight - 0.12 }, 0.016, ChestDepth - 0.16, 1, "DrawerTrim_SideHandle", "Chrome");
    }
}

//------------------------------------------------------------------------------------------------------------------------
//                                           7. SERVICE TOOL CART
//------------------------------------------------------------------------------------------------------------------------

void BuildServiceToolCartGeometry(ModularBuildRecorder& Rec)
{
    const ModularComponentSchema& Schema = Rec.Document.ModularComponent;
    const double CartWidth     = Schema.QueryScalar("CartWidth", 0.86);
    const double CartDepth     = Schema.QueryScalar("CartDepth", 0.48);
    const double CartHeight    = Schema.QueryScalar("CartHeight", 0.88);
    const int    ShelfCount    = Schema.QueryInteger("ShelfCount", 3);
    const bool   HasPushHandle = Schema.QueryBoolean("HasPushHandle", true);

    const double HalfW   = 0.5 * CartWidth;
    const double HalfD   = 0.5 * CartDepth;
    const double CasterH = 0.10;

    // 4 casters
    Rec.AddCylinder({ -HalfW + 0.07, -HalfD + 0.07, 0.0 }, 0.045, CasterH, 2, "Caster_FL", "Rubber");
    Rec.AddCylinder({  HalfW - 0.07, -HalfD + 0.07, 0.0 }, 0.045, CasterH, 2, "Caster_FR", "Rubber");
    Rec.AddCylinder({ -HalfW + 0.07,  HalfD - 0.07, 0.0 }, 0.045, CasterH, 2, "Caster_RL", "Rubber");
    Rec.AddCylinder({  HalfW - 0.07,  HalfD - 0.07, 0.0 }, 0.045, CasterH, 2, "Caster_RR", "Rubber");

    // 4 vertical corner posts
    const double PostH = CartHeight - CasterH;
    Rec.AddBlock({ -HalfW, -HalfD, CasterH }, 0.035, 0.035, PostH, "Frame_PostFL", "DarkMetal");
    Rec.AddBlock({  HalfW - 0.035, -HalfD, CasterH }, 0.035, 0.035, PostH, "Frame_PostFR", "DarkMetal");
    Rec.AddBlock({ -HalfW,  HalfD - 0.035, CasterH }, 0.035, 0.035, PostH, "Frame_PostRL", "DarkMetal");
    Rec.AddBlock({  HalfW - 0.035,  HalfD - 0.035, CasterH }, 0.035, 0.035, PostH, "Frame_PostRR", "DarkMetal");

    // Configurable tray shelves
    const int Count = std::max(2, ShelfCount);
    for (int Idx = 0; Idx < Count; ++Idx)
    {
        const double Frac = static_cast<double>(Idx) / static_cast<double>(Count - 1);
        const double ZPos = CasterH + Frac * (PostH - 0.055);
        Rec.AddBlock({ -HalfW, -HalfD, ZPos }, CartWidth, CartDepth, 0.055, "Tray_Shelf_" + std::to_string(Idx + 1), "CherryRed");
    }

    if (HasPushHandle)
    {
        Rec.AddCylinder({ HalfW + 0.08, -HalfD + 0.04, CartHeight + 0.04 }, 0.016, CartDepth - 0.08, 1, "Frame_PushHandle", "Chrome");
    }
}

//------------------------------------------------------------------------------------------------------------------------
//                                           8. GARAGE WORKBENCH
//------------------------------------------------------------------------------------------------------------------------

void BuildGarageWorkbenchGeometry(ModularBuildRecorder& Rec)
{
    const ModularComponentSchema& Schema = Rec.Document.ModularComponent;
    const double BenchWidth    = Schema.QueryScalar("BenchWidth", 1.90);
    const double BenchDepth    = Schema.QueryScalar("BenchDepth", 0.78);
    const double BenchHeight   = Schema.QueryScalar("BenchHeight", 0.90);
    const bool   HasLowerShelf = Schema.QueryBoolean("HasLowerShelf", true);
    const bool   HasPegboard   = Schema.QueryBoolean("HasPegboard", true);

    const double HalfW = 0.5 * BenchWidth;
    const double HalfD = 0.5 * BenchDepth;
    const double TopT  = 0.055;

    // Thick laminated timber top
    Rec.AddBlock({ -HalfW, -HalfD, BenchHeight - TopT }, BenchWidth, BenchDepth, TopT, "TimberTop_Slab", "Timber");

    // 4 heavy steel legs
    const double LegW = 0.06;
    Rec.AddBlock({ -HalfW + 0.04, -HalfD + 0.04, 0.0 }, LegW, LegW, BenchHeight - TopT, "Frame_LegFL", "DarkMetal");
    Rec.AddBlock({  HalfW - 0.04 - LegW, -HalfD + 0.04, 0.0 }, LegW, LegW, BenchHeight - TopT, "Frame_LegFR", "DarkMetal");
    Rec.AddBlock({ -HalfW + 0.04,  HalfD - 0.04 - LegW, 0.0 }, LegW, LegW, BenchHeight - TopT, "Frame_LegRL", "DarkMetal");
    Rec.AddBlock({  HalfW - 0.04 - LegW,  HalfD - 0.04 - LegW, 0.0 }, LegW, LegW, BenchHeight - TopT, "Frame_LegRR", "DarkMetal");

    if (HasLowerShelf)
    {
        Rec.AddBlock({ -HalfW + 0.04, -HalfD + 0.04, 0.22 }, BenchWidth - 0.08, BenchDepth - 0.08, 0.035, "Frame_LowerShelf", "DarkMetal");
    }

    if (HasPegboard)
    {
        Rec.AddBlock({ -HalfW + 0.04, HalfD - 0.04, BenchHeight }, BenchWidth - 0.08, 0.03, 0.68, "Pegboard_Panel", "DarkMetal");
    }
}

//------------------------------------------------------------------------------------------------------------------------
//                                             9. AIR COMPRESSOR
//------------------------------------------------------------------------------------------------------------------------

void BuildAirCompressorGeometry(ModularBuildRecorder& Rec)
{
    const ModularComponentSchema& Schema = Rec.Document.ModularComponent;
    const double TankLength  = Schema.QueryScalar("TankLength", 0.92);
    const double TankRadius  = Schema.QueryScalar("TankRadius", 0.19);
    const bool   HasTwinTank = Schema.QueryBoolean("HasTwinTank", false);

    const double TankCenterZ = TankRadius + 0.12;
    if (HasTwinTank)
    {
        Rec.AddCylinder({ -0.5 * TankLength, -TankRadius * 1.08, TankCenterZ }, TankRadius * 0.82, TankLength, 0, "Tank_Left", "CherryRed");
        Rec.AddCylinder({ -0.5 * TankLength,  TankRadius * 1.08, TankCenterZ }, TankRadius * 0.82, TankLength, 0, "Tank_Right", "CherryRed");
    }
    else
    {
        Rec.AddCylinder({ -0.5 * TankLength, 0.0, TankCenterZ }, TankRadius, TankLength, 0, "Tank_Primary", "CherryRed");
    }

    // Top mounting plate + electric motor + compressor head
    const double TopZ = TankCenterZ + TankRadius;
    Rec.AddBlock({ -0.28, -0.14, TopZ }, 0.56, 0.28, 0.025, "Motor_Saddle", "DarkMetal");
    Rec.AddCylinder({ -0.22, 0.0, TopZ + 0.13 }, 0.105, 0.24, 0, "Motor_Electric", "DarkMetal");
    Rec.AddBlock({ 0.06, -0.09, TopZ + 0.025 }, 0.18, 0.18, 0.22, "Motor_PumpHead", "Chrome");

    // Transport wheels + front foot
    Rec.AddCylinder({ -0.5 * TankLength + 0.12, -TankRadius - 0.06, 0.12 }, 0.12, 0.05, 1, "Wheel_Left", "Rubber");
    Rec.AddCylinder({ -0.5 * TankLength + 0.12,  TankRadius + 0.01, 0.12 }, 0.12, 0.05, 1, "Wheel_Right", "Rubber");
    Rec.AddCylinder({  0.5 * TankLength - 0.12, 0.0, 0.0 }, 0.04, 0.12, 2, "Wheel_FrontFoot", "Rubber");
}

//------------------------------------------------------------------------------------------------------------------------
//                                           10. TIRE STORAGE RACK
//------------------------------------------------------------------------------------------------------------------------

void BuildTireStorageRackGeometry(ModularBuildRecorder& Rec)
{
    const ModularComponentSchema& Schema = Rec.Document.ModularComponent;
    const double RackWidth  = Schema.QueryScalar("RackWidth", 1.85);
    const double RackHeight = Schema.QueryScalar("RackHeight", 1.72);
    const bool   HasTires   = Schema.QueryBoolean("HasTires", true);
    const int    TireCount  = Schema.QueryInteger("TireCount", 4);

    const double HalfW = 0.5 * RackWidth;
    const double HalfD = 0.28;

    // 4 upright corner posts
    Rec.AddBlock({ -HalfW, -HalfD, 0.0 }, 0.05, 0.05, RackHeight, "RackFrame_PostFL", "DarkMetal");
    Rec.AddBlock({  HalfW - 0.05, -HalfD, 0.0 }, 0.05, 0.05, RackHeight, "RackFrame_PostFR", "DarkMetal");
    Rec.AddBlock({ -HalfW,  HalfD - 0.05, 0.0 }, 0.05, 0.05, RackHeight, "RackFrame_PostRL", "DarkMetal");
    Rec.AddBlock({  HalfW - 0.05,  HalfD - 0.05, 0.0 }, 0.05, 0.05, RackHeight, "RackFrame_PostRR", "DarkMetal");

    // Two horizontal rail tiers
    const double TierZ[2] = { 0.36, RackHeight * 0.62 };
    for (int Tier = 0; Tier < 2; ++Tier)
    {
        Rec.AddBlock({ -HalfW, -HalfD + 0.04, TierZ[Tier] }, RackWidth, 0.045, 0.045, "RackFrame_RailFront_" + std::to_string(Tier + 1), "SafetyYellow");
        Rec.AddBlock({ -HalfW,  HalfD - 0.085, TierZ[Tier] }, RackWidth, 0.045, 0.045, "RackFrame_RailRear_" + std::to_string(Tier + 1), "SafetyYellow");
    }

    if (HasTires)
    {
        const int    Count     = std::clamp(TireCount, 1, 6);
        const double TireWidth = 0.28;
        const double TireRad   = 0.33;
        const double UsableW   = RackWidth - 0.24;
        const double Pitch     = (Count > 1) ? std::min(0.32, UsableW / static_cast<double>(Count)) : 0.0;
        const double StartX    = -0.5 * Pitch * static_cast<double>(Count - 1) - 0.5 * TireWidth;

        for (int Idx = 0; Idx < Count; ++Idx)
        {
            const double TX = StartX + static_cast<double>(Idx) * Pitch;
            Rec.AddTube({ TX, 0.0, TierZ[0] + TireRad * 0.85 }, TireRad, TireRad * 0.56, TireWidth, 0, "TireRubber_Lower_" + std::to_string(Idx + 1), "Rubber");
            Rec.AddTube({ TX, 0.0, TierZ[1] + TireRad * 0.85 }, TireRad, TireRad * 0.56, TireWidth, 0, "TireRubber_Upper_" + std::to_string(Idx + 1), "Rubber");
        }
    }
}

//------------------------------------------------------------------------------------------------------------------------
//                                          11. DIAGNOSTIC CABINET
//------------------------------------------------------------------------------------------------------------------------

void BuildDiagnosticCabinetGeometry(ModularBuildRecorder& Rec)
{
    const ModularComponentSchema& Schema = Rec.Document.ModularComponent;
    const double CabinetWidth   = Schema.QueryScalar("CabinetWidth", 0.72);
    const double CabinetHeight  = Schema.QueryScalar("CabinetHeight", 1.48);
    const bool   HasMonitorHood = Schema.QueryBoolean("HasMonitorHood", true);

    const double HalfW   = 0.5 * CabinetWidth;
    const double HalfD   = 0.28;
    const double CasterH = 0.09;

    // 4 casters
    Rec.AddCylinder({ -HalfW + 0.07, -HalfD + 0.07, 0.0 }, 0.04, CasterH, 2, "Accent_CasterFL", "Rubber");
    Rec.AddCylinder({  HalfW - 0.07, -HalfD + 0.07, 0.0 }, 0.04, CasterH, 2, "Accent_CasterFR", "Rubber");
    Rec.AddCylinder({ -HalfW + 0.07,  HalfD - 0.07, 0.0 }, 0.04, CasterH, 2, "Accent_CasterRL", "Rubber");
    Rec.AddCylinder({  HalfW - 0.07,  HalfD - 0.07, 0.0 }, 0.04, CasterH, 2, "Accent_CasterRR", "Rubber");

    // Lower rolling cabinet + keyboard shelf
    const double LowerH = CabinetHeight * 0.62 - CasterH;
    Rec.AddBlock({ -HalfW, -HalfD, CasterH }, CabinetWidth, 2.0 * HalfD, LowerH, "Cabinet_Lower", "DarkMetal");
    Rec.AddBlock({ -HalfW + 0.04, -HalfD - 0.18, CasterH + LowerH - 0.04 }, CabinetWidth - 0.08, 0.22, 0.03, "Accent_KeyboardTray", "CherryRed");

    // Upper display housing + screen
    const double UpperZ = CasterH + LowerH;
    const double UpperH = CabinetHeight - UpperZ;
    Rec.AddBlock({ -HalfW + 0.03, -HalfD + 0.06, UpperZ }, CabinetWidth - 0.06, 2.0 * HalfD - 0.08, UpperH, "Cabinet_DisplayShell", "DarkMetal");
    Rec.AddBlock({ -HalfW + 0.08, -HalfD + 0.04, UpperZ + 0.07 }, CabinetWidth - 0.16, 0.025, UpperH - 0.14, "Screen_Telemetry", "TetherScreen");

    if (HasMonitorHood)
    {
        Rec.AddBlock({ -HalfW + 0.03, -HalfD - 0.10, CabinetHeight - 0.03 }, CabinetWidth - 0.06, 0.16, 0.03, "Accent_GlareHood", "CherryRed");
    }
}

} // namespace

//------------------------------------------------------------------------------------------------------------------------
//                                                  PUBLIC API
//------------------------------------------------------------------------------------------------------------------------

const std::array<ModularPropDescriptor, static_cast<std::size_t>(ModularPropOrdinal::Count)>&
QueryModularPropDescriptors() noexcept
{
    return ModularPropDescriptors;
}

const ModularPropDescriptor&
RetrieveModularPropDescriptor(ModularPropOrdinal Ordinal) noexcept
{
    const std::size_t Index = static_cast<std::size_t>(Ordinal);
    return ModularPropDescriptors[(Index < ModularPropDescriptors.size()) ? Index : 0u];
}

bool ResolveModularPropOrdinal(std::string_view ComponentIdentifier, ModularPropOrdinal& OutOrdinal) noexcept
{
    for (const ModularPropDescriptor& Desc : ModularPropDescriptors)
    {
        if (Desc.Identifier == ComponentIdentifier)
        {
            OutOrdinal = Desc.Ordinal;
            return true;
        }
    }
    return false;
}

ModularComponentSchema ConstructDefaultModularPropSchema(ModularPropOrdinal Ordinal)
{
    const ModularPropDescriptor& Desc = RetrieveModularPropDescriptor(Ordinal);
    ModularComponentSchema Schema {};
    Schema.ComponentIdentifier = std::string(Desc.Identifier);
    Schema.DisplayTitle        = std::string(Desc.DisplayTitle);
    Schema.Category            = std::string(Desc.Category);
    Schema.SchemaVersion       = 1u;

    switch (Ordinal)
    {
        case ModularPropOrdinal::ModularStair:
            Schema.Parameters = {
                MakeModularScalarControl("StepLength", "Step Length (Tread)", "Steps", "m", 0.30, 0.18, 0.60, 0.01),
                MakeModularScalarControl("StepWidth", "Step Width", "Steps", "m", 1.20, 0.50, 3.00, 0.05),
                MakeModularScalarControl("StepThickness", "Step Thickness", "Steps", "m", 0.06, 0.02, 0.15, 0.005),
                MakeModularScalarControl("StepRise", "Step Rise", "Steps", "m", 0.18, 0.10, 0.28, 0.01),
                MakeModularIntegerControl("StepCount", "Number of Steps", "Steps", 8, 2, 24, 1),
                MakeModularBooleanControl("HasStringers", "Include Side Stringers", "Structure", true),
                MakeModularBooleanControl("HasRailing", "Include Railing", "Railing", true),
                MakeModularScalarControl("RailingHeight", "Railing Height", "Railing", "m", 0.95, 0.60, 1.40, 0.02, "HasRailing", true),
                MakeModularScalarControl("RailingPostRadius", "Post Radius", "Railing", "m", 0.022, 0.010, 0.050, 0.002, "HasRailing", true),
                MakeModularScalarControl("HandrailRadius", "Handrail Radius", "Railing", "m", 0.026, 0.012, 0.060, 0.002, "HasRailing", true),
                MakeModularBooleanControl("RailingBothSides", "Railing on Both Sides", "Railing", true, "HasRailing", true),
            };
            Schema.ColourChannels = {
                MakeModularColourChannel("StepTreadColour", "Step Tread Colour", { 0.68f, 0.48f, 0.30f, 1.0f }, "Timber", "Step_"),
                MakeModularColourChannel("StringerColour", "Stringer Colour", { 0.16f, 0.17f, 0.19f, 1.0f }, "DarkMetal", "Stringer_"),
                MakeModularColourChannel("RailingColour", "Railing Colour", { 0.82f, 0.84f, 0.86f, 1.0f }, "Chrome", "Railing_"),
            };
            break;

        case ModularPropOrdinal::TetherWorkstation:
            Schema.Parameters = {
                MakeModularScalarControl("DeskWidth", "Desk Width", "Desk", "m", 1.48, 0.80, 2.40, 0.04),
                MakeModularScalarControl("DeskDepth", "Desk Depth", "Desk", "m", 0.72, 0.45, 1.20, 0.02),
                MakeModularScalarControl("DeskHeight", "Desk Height", "Desk", "m", 0.78, 0.60, 1.10, 0.02),
                MakeModularBooleanControl("HasDesk", "Include Desk & Monitor", "Modules", true),
                MakeModularBooleanControl("HasFlightCases", "Include Flight Cases", "Modules", true),
                MakeModularBooleanControl("HasCoiledCables", "Include Coiled Cables", "Modules", true),
            };
            Schema.ColourChannels = {
                MakeModularColourChannel("DeskTopColour", "Desk Top Colour", { 0.18f, 0.19f, 0.21f, 1.0f }, "DarkMetal", "Desk_"),
                MakeModularColourChannel("FrameColour", "Frame Colour", { 0.14f, 0.15f, 0.17f, 1.0f }, "DarkMetal", "Frame_"),
                MakeModularColourChannel("MonitorColour", "Monitor Colour", { 0.12f, 0.45f, 0.78f, 1.0f }, "TetherScreen", "Monitor_"),
                MakeModularColourChannel("CaseColour", "Flight Case Colour", { 0.22f, 0.24f, 0.26f, 1.0f }, "PelicanCase", "Case_"),
            };
            break;

        case ModularPropOrdinal::FlightCaseStack:
            Schema.Parameters = {
                MakeModularScalarControl("CaseWidth", "Case Width", "Dimensions", "m", 0.66, 0.35, 1.20, 0.02),
                MakeModularScalarControl("CaseDepth", "Case Depth", "Dimensions", "m", 0.48, 0.28, 0.85, 0.02),
                MakeModularScalarControl("CaseHeight", "Case Height", "Dimensions", "m", 0.34, 0.18, 0.65, 0.02),
                MakeModularBooleanControl("HasUpperCase", "Stack Upper Case", "Modules", true),
            };
            Schema.ColourChannels = {
                MakeModularColourChannel("CaseShellColour", "Case Shell Colour", { 0.20f, 0.22f, 0.24f, 1.0f }, "PelicanCase", "Case_"),
                MakeModularColourChannel("HardwareColour", "Hardware & Latches", { 0.78f, 0.80f, 0.82f, 1.0f }, "Chrome", "Hardware_"),
            };
            break;

        case ModularPropOrdinal::StudioWindFan:
            Schema.Parameters = {
                MakeModularScalarControl("StandHeight", "Stand Height", "Dimensions", "m", 1.28, 0.75, 2.20, 0.04),
                MakeModularScalarControl("FanRadius", "Fan Shroud Radius", "Dimensions", "m", 0.52, 0.25, 0.80, 0.02),
                MakeModularBooleanControl("HasSafetyGrille", "Include Safety Grille", "Options", true),
            };
            Schema.ColourChannels = {
                MakeModularColourChannel("HousingColour", "Shroud Housing Colour", { 0.18f, 0.20f, 0.22f, 1.0f }, "FanHousing", "Housing_"),
                MakeModularColourChannel("BladeColour", "Fan Blade Colour", { 0.82f, 0.64f, 0.12f, 1.0f }, "FanBlade", "Blade_"),
                MakeModularColourChannel("StandColour", "Tripod Stand Colour", { 0.15f, 0.16f, 0.18f, 1.0f }, "DarkMetal", "Stand_"),
            };
            break;

        case ModularPropOrdinal::TwoPostCarLift:
            Schema.Parameters = {
                MakeModularScalarControl("PostHeight", "Post Height", "Structure", "m", 3.85, 2.80, 4.60, 0.05),
                MakeModularScalarControl("LiftHeight", "Carriage Lift Height", "Structure", "m", 1.85, 0.45, 2.30, 0.05),
                MakeModularScalarControl("SpanWidth", "Post Span Width", "Structure", "m", 3.10, 2.50, 3.80, 0.05),
                MakeModularBooleanControl("HasOverheadCrossbar", "Include Overhead Crossbar", "Options", true),
            };
            Schema.ColourChannels = {
                MakeModularColourChannel("PostColour", "Column Paint Colour", { 0.72f, 0.11f, 0.12f, 1.0f }, "CherryRed", "Post_"),
                MakeModularColourChannel("ArmColour", "Swing Arm Colour", { 0.20f, 0.22f, 0.24f, 1.0f }, "DarkMetal", "Arm_"),
                MakeModularColourChannel("PadColour", "Lift Pad Rubber", { 0.10f, 0.10f, 0.11f, 1.0f }, "Rubber", "Pad_"),
            };
            break;

        case ModularPropOrdinal::RollingToolChest:
            Schema.Parameters = {
                MakeModularScalarControl("ChestWidth", "Chest Width", "Dimensions", "m", 1.12, 0.65, 1.80, 0.04),
                MakeModularScalarControl("ChestDepth", "Chest Depth", "Dimensions", "m", 0.54, 0.38, 0.80, 0.02),
                MakeModularScalarControl("ChestHeight", "Chest Height", "Dimensions", "m", 0.98, 0.70, 1.40, 0.02),
                MakeModularIntegerControl("DrawerCount", "Drawer Count", "Drawers", 5, 2, 10, 1),
                MakeModularBooleanControl("HasSideHandle", "Include Side Handle", "Options", true),
            };
            Schema.ColourChannels = {
                MakeModularColourChannel("CabinetColour", "Cabinet Paint Colour", { 0.74f, 0.10f, 0.12f, 1.0f }, "CherryRed", "Cabinet_"),
                MakeModularColourChannel("DrawerTrimColour", "Drawer Pull Trim", { 0.84f, 0.86f, 0.88f, 1.0f }, "Chrome", "DrawerTrim_"),
                MakeModularColourChannel("CasterColour", "Casters & Top Mat", { 0.11f, 0.11f, 0.12f, 1.0f }, "Rubber", "Caster_"),
            };
            break;

        case ModularPropOrdinal::ServiceToolCart:
            Schema.Parameters = {
                MakeModularScalarControl("CartWidth", "Cart Width", "Dimensions", "m", 0.86, 0.55, 1.40, 0.04),
                MakeModularScalarControl("CartDepth", "Cart Depth", "Dimensions", "m", 0.48, 0.35, 0.75, 0.02),
                MakeModularScalarControl("CartHeight", "Cart Height", "Dimensions", "m", 0.88, 0.65, 1.20, 0.02),
                MakeModularIntegerControl("ShelfCount", "Shelf Count", "Shelves", 3, 2, 5, 1),
                MakeModularBooleanControl("HasPushHandle", "Include Push Handle", "Options", true),
            };
            Schema.ColourChannels = {
                MakeModularColourChannel("TrayColour", "Shelf Tray Colour", { 0.72f, 0.12f, 0.14f, 1.0f }, "CherryRed", "Tray_"),
                MakeModularColourChannel("FrameColour", "Frame Stanchions", { 0.16f, 0.17f, 0.19f, 1.0f }, "DarkMetal", "Frame_"),
                MakeModularColourChannel("CasterColour", "Caster Wheels", { 0.11f, 0.11f, 0.12f, 1.0f }, "Rubber", "Caster_"),
            };
            break;

        case ModularPropOrdinal::GarageWorkbench:
            Schema.Parameters = {
                MakeModularScalarControl("BenchWidth", "Bench Width", "Dimensions", "m", 1.90, 1.10, 3.00, 0.05),
                MakeModularScalarControl("BenchDepth", "Bench Depth", "Dimensions", "m", 0.78, 0.50, 1.10, 0.02),
                MakeModularScalarControl("BenchHeight", "Bench Height", "Dimensions", "m", 0.90, 0.72, 1.15, 0.02),
                MakeModularBooleanControl("HasLowerShelf", "Include Lower Shelf", "Options", true),
                MakeModularBooleanControl("HasPegboard", "Include Rear Pegboard", "Options", true),
            };
            Schema.ColourChannels = {
                MakeModularColourChannel("TimberTopColour", "Timber Bench Top", { 0.66f, 0.46f, 0.28f, 1.0f }, "Timber", "TimberTop_"),
                MakeModularColourChannel("FrameColour", "Steel Frame Colour", { 0.16f, 0.17f, 0.19f, 1.0f }, "DarkMetal", "Frame_"),
                MakeModularColourChannel("PegboardColour", "Pegboard Colour", { 0.22f, 0.24f, 0.26f, 1.0f }, "DarkMetal", "Pegboard_"),
            };
            break;

        case ModularPropOrdinal::AirCompressor:
            Schema.Parameters = {
                MakeModularScalarControl("TankLength", "Tank Length", "Dimensions", "m", 0.92, 0.55, 1.50, 0.04),
                MakeModularScalarControl("TankRadius", "Tank Radius", "Dimensions", "m", 0.19, 0.12, 0.30, 0.01),
                MakeModularBooleanControl("HasTwinTank", "Twin Parallel Tanks", "Options", false),
            };
            Schema.ColourChannels = {
                MakeModularColourChannel("TankColour", "Receiver Tank Colour", { 0.74f, 0.12f, 0.12f, 1.0f }, "CherryRed", "Tank_"),
                MakeModularColourChannel("MotorColour", "Motor & Pump Head", { 0.18f, 0.20f, 0.22f, 1.0f }, "DarkMetal", "Motor_"),
                MakeModularColourChannel("WheelColour", "Transport Wheels", { 0.10f, 0.10f, 0.11f, 1.0f }, "Rubber", "Wheel_"),
            };
            break;

        case ModularPropOrdinal::TireStorageRack:
            Schema.Parameters = {
                MakeModularScalarControl("RackWidth", "Rack Width", "Dimensions", "m", 1.85, 1.10, 2.80, 0.05),
                MakeModularScalarControl("RackHeight", "Rack Height", "Dimensions", "m", 1.72, 1.20, 2.40, 0.04),
                MakeModularBooleanControl("HasTires", "Populate Racing Tires", "Tires", true),
                MakeModularIntegerControl("TireCount", "Tires Per Tier", "Tires", 4, 1, 6, 1, "HasTires", true),
            };
            Schema.ColourChannels = {
                MakeModularColourChannel("RackFrameColour", "Rack Frame Colour", { 0.88f, 0.72f, 0.10f, 1.0f }, "SafetyYellow", "RackFrame_"),
                MakeModularColourChannel("TireRubberColour", "Slick Tire Rubber", { 0.10f, 0.10f, 0.11f, 1.0f }, "Rubber", "TireRubber_"),
            };
            break;

        case ModularPropOrdinal::DiagnosticCabinet:
            Schema.Parameters = {
                MakeModularScalarControl("CabinetWidth", "Cabinet Width", "Dimensions", "m", 0.72, 0.50, 1.10, 0.02),
                MakeModularScalarControl("CabinetHeight", "Cabinet Height", "Dimensions", "m", 1.48, 1.15, 1.85, 0.04),
                MakeModularBooleanControl("HasMonitorHood", "Include Glare Hood", "Options", true),
            };
            Schema.ColourChannels = {
                MakeModularColourChannel("CabinetColour", "Cabinet Shell Colour", { 0.16f, 0.18f, 0.20f, 1.0f }, "DarkMetal", "Cabinet_"),
                MakeModularColourChannel("ScreenColour", "Telemetry Screen", { 0.10f, 0.48f, 0.82f, 1.0f }, "TetherScreen", "Screen_"),
                MakeModularColourChannel("AccentColour", "Trim & Hood Accent", { 0.74f, 0.12f, 0.14f, 1.0f }, "CherryRed", "Accent_"),
            };
            break;

        case ModularPropOrdinal::Count:
            break;
    }

    return Schema;
}

bool RebuildModularPropDocument(SketcherDocument& Document, std::string& OutFailureDiagnostic)
{
    OutFailureDiagnostic.clear();
    if (!Document.ModularComponent.IsEnabled())
    {
        OutFailureDiagnostic = "Document does not carry an enabled ModularComponentSchema";
        return false;
    }

    ModularPropOrdinal Ordinal {};
    if (!ResolveModularPropOrdinal(Document.ModularComponent.ComponentIdentifier, Ordinal))
    {
        OutFailureDiagnostic = "Unknown ModularComponent ComponentIdentifier: " + Document.ModularComponent.ComponentIdentifier;
        return false;
    }

    const ModularComponentSchema PreservedSchema = Document.ModularComponent;
    const std::string            PreservedTitle  = Document.Title.empty() ? PreservedSchema.DisplayTitle : Document.Title;

    Document = SketcherDocument {};
    Document.Title            = PreservedTitle;
    Document.Tree.Name        = PreservedTitle;
    Document.Tree.Description = std::string(RetrieveModularPropDescriptor(Ordinal).EngineeringSummary);
    Document.ModularComponent = PreservedSchema;

    ModularBuildRecorder Rec { Document, OutFailureDiagnostic, true };
    switch (Ordinal)
    {
        case ModularPropOrdinal::ModularStair:      BuildModularStairGeometry(Rec);      break;
        case ModularPropOrdinal::TetherWorkstation: BuildTetherWorkstationGeometry(Rec); break;
        case ModularPropOrdinal::FlightCaseStack:   BuildFlightCaseStackGeometry(Rec);   break;
        case ModularPropOrdinal::StudioWindFan:     BuildStudioWindFanGeometry(Rec);     break;
        case ModularPropOrdinal::TwoPostCarLift:    BuildTwoPostCarLiftGeometry(Rec);    break;
        case ModularPropOrdinal::RollingToolChest:  BuildRollingToolChestGeometry(Rec);  break;
        case ModularPropOrdinal::ServiceToolCart:   BuildServiceToolCartGeometry(Rec);   break;
        case ModularPropOrdinal::GarageWorkbench:   BuildGarageWorkbenchGeometry(Rec);   break;
        case ModularPropOrdinal::AirCompressor:     BuildAirCompressorGeometry(Rec);     break;
        case ModularPropOrdinal::TireStorageRack:   BuildTireStorageRackGeometry(Rec);   break;
        case ModularPropOrdinal::DiagnosticCabinet: BuildDiagnosticCabinetGeometry(Rec); break;
        case ModularPropOrdinal::Count:
            OutFailureDiagnostic = "Invalid ModularPropOrdinal";
            return false;
    }

    return Rec.HealthyCondition && Document.Summary.PresentCondition && Document.Summary.SoundCondition;
}

SketcherDocument ConstructModularPropDocument(ModularPropOrdinal Ordinal, std::string& OutFailureDiagnostic)
{
    return ConstructModularPropDocumentFromSchema(ConstructDefaultModularPropSchema(Ordinal), OutFailureDiagnostic);
}

SketcherDocument ConstructModularPropDocumentFromSchema(const ModularComponentSchema& Schema, std::string& OutFailureDiagnostic)
{
    SketcherDocument Document {};
    Document.Title            = Schema.DisplayTitle;
    Document.Tree.Name        = Schema.DisplayTitle;
    Document.ModularComponent = Schema;
    (void)RebuildModularPropDocument(Document, OutFailureDiagnostic);
    return Document;
}

} // namespace Frontier::Workspaces::Sketcher
