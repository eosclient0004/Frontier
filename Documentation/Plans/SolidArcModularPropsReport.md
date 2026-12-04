# SolidArc Modular Parametric Components & Procedural Props Report

**Date**: 2026-12-04  
**Branch**: `arena/9dfdf497-frontier`  
**Base Source**: `eosclient0003-ctrl/Frontier` (`arena/29fff9cb-frontier`)

---

## 1. Architecture Overview

SolidArc now supports first-class **Modular Parametric Components** saved natively inside `.solidarc` containers, alongside a complete library of **11 parametric B-Rep modular props** covering architectural stairs, studio production props, and racing garage equipment (complementing the 12 existing commercial production equipment `.solidarc` assets in `Content/SolidArc/ProductionEquipment/`).

| Layer | Files | Responsibility |
| :--- | :--- | :--- |
| **Modular Component Schema** | `Engine/Workspaces/ParametricSketcher/Document/SolidArcModularComponent.{h,cpp}` | Typed parameter controls (`Scalar`, `Integer`, `Boolean`, `Choice`), conditional visibility gating (`VisibleWhenKey` / `VisibleWhenBool`), and per-part RGBA + Matcap `ModularColourChannel` definitions. |
| **Document & `.solidarc` Codec** | `SketcherDocument.h`, `SketcherDocument.cpp`, `SketcherDocumentCodec.{h,cpp}`, `SolidArcContainerCodec.{h,cpp}`, `SketcherInterface.cpp`, `SketcherWorkspaceHost.cpp` | Deterministic TOML serialization (`[ModularComponent]`, `[[ModularComponent.Parameters]]`, `[[ModularComponent.ColourChannels]]`) and unified `.solidarc` binary container decode (`SolidArcRuntimeDocument::ModularComponent`). |
| **Parametric B-Rep Prop Library** | `Engine/Workspaces/ParametricSketcher/Document/SolidArcModularProps.{h,cpp}` | 11 parametric B-Rep prop generators with live schema-driven rebuild (`RebuildModularPropDocument`) and per-prefix colour channel assignment. |
| **Validation & `.solidarc` Exporter** | `Exhibits/ParametricSketcher/SolidArcModularPropsValidation.cpp` | Verifies conditional railing controls on `ModularStair`, TOML roundtrip parity, and unified `.solidarc` container encode/decode for all 11 modular props into `Content/SolidArc/ModularProps/`. |

---

## 2. Modular Parametric Props Catalogue (`11` Generators)

| # | Identifier | Category | Key Parameters & Conditional Booleans | Colour Channels |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `ModularStair` | `Architectural` | `StepLength`, `StepWidth`, `StepThickness`, `StepRise`, `StepCount`, `HasStringers`, **`HasRailing`** → unlocks `RailingHeight`, `RailingPostRadius`, `HandrailRadius`, `RailingBothSides` | `StepTreadColour`, `StringerColour`, `RailingColour` |
| 2 | `TetherWorkstation` | `StudioProp` | `DeskWidth`, `DeskDepth`, `DeskHeight`, `HasDesk`, `HasFlightCases`, `HasCoiledCables` | `DeskTopColour`, `FrameColour`, `MonitorColour`, `CaseColour` |
| 3 | `FlightCaseStack` | `StudioProp` | `CaseWidth`, `CaseDepth`, `CaseHeight`, `HasUpperCase` | `CaseShellColour`, `HardwareColour` |
| 4 | `StudioWindFan` | `StudioProp` | `StandHeight`, `FanRadius`, `HasSafetyGrille` | `HousingColour`, `BladeColour`, `StandColour` |
| 5 | `TwoPostCarLift` | `GarageProp` | `PostHeight`, `LiftHeight`, `SpanWidth`, `HasOverheadCrossbar` | `PostColour`, `ArmColour`, `PadColour` |
| 6 | `RollingToolChest` | `GarageProp` | `ChestWidth`, `ChestDepth`, `ChestHeight`, `DrawerCount`, `HasSideHandle` | `CabinetColour`, `DrawerTrimColour`, `CasterColour` |
| 7 | `ServiceToolCart` | `GarageProp` | `CartWidth`, `CartDepth`, `CartHeight`, `ShelfCount`, `HasPushHandle` | `TrayColour`, `FrameColour`, `CasterColour` |
| 8 | `GarageWorkbench` | `GarageProp` | `BenchWidth`, `BenchDepth`, `BenchHeight`, `HasLowerShelf`, `HasPegboard` | `TimberTopColour`, `FrameColour`, `PegboardColour` |
| 9 | `AirCompressor` | `GarageProp` | `TankLength`, `TankRadius`, `HasTwinTank` | `TankColour`, `MotorColour`, `WheelColour` |
| 10 | `TireStorageRack` | `GarageProp` | `RackWidth`, `RackHeight`, **`HasTires`** → unlocks `TireCount` | `RackFrameColour`, `TireRubberColour` |
| 11 | `DiagnosticCabinet` | `GarageProp` | `CabinetWidth`, `CabinetHeight`, `HasMonitorHood` | `CabinetColour`, `ScreenColour`, `AccentColour` |

---

## 3. Build Verification Status

- `SolidArcModularComponent.cpp.o` — **Compiled cleanly** (`-std=c++20 -Wall -Wextra -Wpedantic`, 0 warnings)
- `SolidArcModularProps.cpp.o` — **Compiled cleanly** (`-std=c++20 -Wall -Wextra -Wpedantic`, 0 warnings)
- `SketcherDocumentCodec.cpp.o` — **Compiled cleanly** (`-std=c++20 -Wall -Wextra -Wpedantic`, 0 warnings)
- `SolidArcContainerCodec.cpp.o` — **Compiled cleanly** (`-std=c++20 -Wall -Wextra -Wpedantic`, 0 warnings)
- `SolidArcModularPropsValidation.cpp.o` — **Compiled cleanly** (`-std=c++20 -Wall -Wextra -Wpedantic`, 0 warnings)
