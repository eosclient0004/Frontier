/*============================================================================================================================================
                                                                                 PRODUCTIONSUPPORTEQUIPMENT.H                           
============================================================================================================================================*/
// 🧩 Parametric SolidArc B-rep CAD authoring suite for studio production support equipment: grip stands, fixtures, softboxes, grip heads

#pragma once

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/Workspaces/ParametricSketcher/Document/SketcherDocument.h"

#include <array>
#include <cstdint>
#include <string_view>

namespace Frontier::Workspaces::Sketcher
{

//------------------------------------------------------------------------------------------------------------------------
//                                                      ENUMERATIONS
//------------------------------------------------------------------------------------------------------------------------

// 📝 Wave 1 of the production support catalog: grip and fixture hardware that carries luminaires and modifies their output.
//    Every ordinal builds one parametric .solidarc document through constrained sketches, revolutions, extrusions and Booleans.
enum class ProductionSupportOrdinal : uint8_t
{
    CenturyGripStand      = 0u,  // [-] - 3.3 m staggered-leg C-stand: turtle base, 3 telescopic risers, gobo grip head, 40" arm
    HeavyDutyFluidTripod  = 1u,  // [-] - 100 mm bowl 2-stage carbon twin-leg tripod with counterbalanced fluid head and pan bar
    CameraSlider          = 2u,  // [-] - 1 m single-rail slider: anodized track extrusion, 4-bearing carriage, levelling legs
    GripHead              = 3u,  // [-] - 2.5" Hollywood grip head: twin serrated clamping discs, T-handle, 5/8" baby pin
    GripArm               = 4u,  // [-] - 40" gobo arm: chrome tube, double-ended 5/8" baby pins, end grip head
    BabyPlate             = 5u,  // [-] - 6" wall/floor baby plate: welded bent steel, 5/8" pin, cable routing holes
    CStandSandbag         = 6u,  // [-] - 12 kg saddle sandbag: stitched canvas panels, webbing handle, folded fill seam
    ParabolicSoftbox      = 7u,  // [-] - 120 cm x 70 cm deep parabolic 16-rib softbox: speed ring, canopy, silk, grid baffle
    StripSoftbox          = 8u,  // [-] - 30 x 120 cm strip softbox: rectangular speed ring, 4-rib canopy, strip silk
    BeautyDish            = 9u,  // [-] - 55 cm beauty dish: revolved parabolic reflector, centre deflector, honeycomb grid
    HmiFresnelHead        = 10u, // [-] - 2 kW HMI Fresnel: finned housing, stepped Fresnel lens, 4 barn doors, stirrup yoke
    LedPanelLight         = 11u, // [-] - 600 W daylight LED head: point-source housing, Bowens mount, U yoke, 5/8" receiver
    StudioCycloramaBay    = 12u, // [-] - 12 x 12 x 3 m coved cyclorama: floor sweep, cove radius, side wings, crown truss
    OverheadButterflyRig  = 13u, // [-] - 12 x 12 overhead frame: snap frame tubes, 8-way centre spider, corners, rigging points
    BoomArmRig            = 14u, // [-] - 3.6 m boom arm rig: roller stand base, boom pole, counterweight bag, grip-head tip
    AppleBox              = 15u, // [-] - 20" apple box: bolted plywood shell, routed hand holes, stacking cleats
    StudioMonitorCart     = 16u, // [-] - 24" director monitor cart: braced mast, VESA head, adjustable tilt, castor base
    Count                 = 17u, // [-] - Total count of parametric support CAD documents
};

//------------------------------------------------------------------------------------------------------------------------
//                                                       STRUCTURES
//------------------------------------------------------------------------------------------------------------------------

struct ProductionSupportDescriptor
{
    ProductionSupportOrdinal Ordinal {};              // [-] - Support document selector
    std::string_view         Identifier {};           // [-] - PascalCase document stem without extension
    std::string_view         ContainerFilename {};    // [-] - Target .solidarc container filename
    std::string_view         EngineeringSummary {};   // [-] - Concise CAD feature provenance description
    std::string_view         ReferenceSource {};      // [-] - Published specification the dimensions were modelled from
    double                   OrbitYawRadians {};      // [rad] - Preferred hero inspection azimuth
    double                   OrbitPitchRadians {};    // [rad] - Preferred hero inspection elevation
};

//------------------------------------------------------------------------------------------------------------------------
//                                                   PUBLIC DECLARATIONS
//------------------------------------------------------------------------------------------------------------------------

[[nodiscard]] const std::array<ProductionSupportDescriptor, static_cast<std::size_t>(ProductionSupportOrdinal::Count)>&
QueryProductionSupportDescriptors() noexcept;

[[nodiscard]] const ProductionSupportDescriptor&
RetrieveProductionSupportDescriptor(ProductionSupportOrdinal Ordinal) noexcept;

[[nodiscard]] SketcherDocument
ConstructProductionSupportDocument(ProductionSupportOrdinal Ordinal, std::string& OutFailureDiagnostic);

} // namespace Frontier::Workspaces::Sketcher
