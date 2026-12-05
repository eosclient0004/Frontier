# SolidArc Studio Equipment Expansion Report — 4 New Parametric B-Rep Documents From Manufacturer Schematics

**Scope**: Extension of the commercial SolidArc production equipment suite from `12` to `16` manifold parametric B-rep documents, modelling four new studio prop categories (spot light, soft box, tripod/grip stand, camera) directly from published manufacturer dimensions, regenerated `.solidarc` containers, and revalidated GPU MatCap proof sheets.

**Date**: 2026-12-05
**Repository**: `eosclient0004/Frontier` (`arena/92b995c2-frontier`)
**Authored CAD Documents**: `Content/SolidArc/ProductionEquipment/*.solidarc` (`16` manifold B-rep documents)

---

## 🧩 1. Modular Suite Architecture (Existing Pattern, Extended In Place)

The suite is a single ordinal pipeline; adding a document touches exactly four sites, and every downstream consumer (validation loop, contact grid, container codec, scene loader) follows automatically:

| Layer | Files | Change (`12 → 16`) |
| :--- | :--- | :--- |
| **Ordinal & Descriptor Register** | `Engine/Workspaces/ParametricSketcher/Document/SolidArcProductionEquipment.h` | `ProductionEquipmentOrdinal` gains `EllipsoidalSpot = 12u`, `RectangularSoftbox = 13u`, `CenturyStand = 14u`, `PtzBroadcastCamera = 15u`, `Count = 16u` |
| **Parametric B-Rep Builders** | `Engine/Workspaces/ParametricSketcher/Document/SolidArcProductionEquipment.cpp` | Four new `Construct…Impl(EquipmentBuildRecorder&)` builders + descriptor rows + `switch` dispatch cases |
| **Validation & Container Emission** | `Exhibits/ParametricSketcher/SolidArcProductionEquipmentValidation.cpp` | Contact grid derives `SheetRows = ceil(Count / 4)` (now `4 × 4`), rear-quarter proof list extended, loop unchanged |
| **Runtime Scene Loader** | `Projects/AutoSpace/Source/Geometry/StudioProceduralSurface.cpp` | No change — `ConstructSolidArcEquipmentSurface("<Name>.solidarc", …)` resolves any container by filename |

All construction reuses the proven recorder primitives (`RevolveMeridian`, `ExtrudeCenteredRect`, `ExtrudeCircle`, `ExtrudeSlot`, `ExtrudeClosedPolyline`, `SweepBentPipe`, `CombineSketcherBodies`) with `RightHandedZUp` SI metres, `-Y` optical forward, feet on `Z = 0.000`, and 28 mm junior spigot mating on the standard stands.

---

## 📐 2. Manufacturer Schematic Provenance

Each document was dimensioned from published manufacturer specifications located online before any sketch was drawn:

| Document | Reference Product | Published Schematics Used |
| :--- | :--- | :--- |
| `EllipsoidalSpot` | **ETC Source Four 575/750 W ellipsoidal** | `580 × 541 × 315 mm` overall, `6.3 kg`, twin flat-blade steel yoke with 2 mounting positions, 3-plane stainless shutter carrier (25° rotating), die-cast finned lamp housing, interchangeable lens tube with accessory slots, top gel-frame retainer, M12/C-clamp mount (Panavision & B&H product specifications) |
| `RectangularSoftbox` | **Godox SB-NB 6090 + Bowens S speedring** | `90 × 60 cm` front face, `~300–355 mm` depth, `~686 mm` flexible rods, `7.5 in` aluminium speedring with 8–12 rod holes, inner baffle + removable front diffusion + egg-crate grid, silver interior, Bowens S bayonet (B&H product specifications) |
| `CenturyStand` | **Matthews 40 in Sliding-Leg C-Stand (B756040)** | `699 mm` footprint, `1346 mm` min / `3213 mm` max height, 3 sections / 2 risers, `100 cm` Hollywood grip arm, `2.5 in` serrated grip head, `5/8 in` knurled baby pin, staggered nesting turtle legs, `10 kg` load, T-handle clamps (B&H & msegrip.com technical articles) |
| `PtzBroadcastCamera` | **Sony BRC-H900 / BRC-Z330 robotic PTZ** | `198 × 260 × 238 mm` (H900) / `160.8 × 186 × 193.4 mm` (Z330) bodies, `1/4-20 UNC` tripod screw, ribbed pan drum + tilt-arm construction, stepped zoom barrel with knurled zoom/focus rings, front tally lamp, rear dual SDI / RJ45 pack (Sony BRC-Series brochure dimensioned drawings) |

---

## 🔬 3. New Document Engineering Notes

1. **`EllipsoidalSpot` (10 bodies)** — Three-piece optical stack: finned revolved lamp housing with recessed tube socket, separate rotating focus lens tube, and revolved meniscus condenser; rotating 4-plane shutter carrier with radial cut handles swept as one union; swept U-yoke with junior spigot; brass rosette tilt knobs seated `3 mm` into the yoke tube (mirroring `BarnDoorFresnel`); fiberglass power pigtail on a curvature-safe G1 pipe path.
2. **`RectangularSoftbox` (8 bodies)** — Hollow skirt built with the matte-box **coplanar-free XZ × YZ draft-frustum intersection** (documented in `SolidArcCommercialEquipmentReport.md` §2) instead of a sharp-corner loft, then `Difference`d against an inner frustum; `6 mm` front-lip overlap into the skirt rim before the aperture cut; finned COB head with integral Bowens flange; egg-crate grid as 3 louver strips on one body.
3. **`CenturyStand` (14 bodies)** — Single revolved `3`-section riser column crowned by the `5/8 in` baby pin (`Z = 2.930 m`); staggered turtle collar with `3` splayed round-tube legs at `120°` (attach heights `0.340 / 0.270 / 0.200 m`) and rubber foot caps; serrated grip-head dumbbell profile with continuous `10 mm` bore; `1030 mm` Hollywood arm offset `24 mm` from the pin axis so arm and pin never intersect; brass T-handles on every clamp.
4. **`PtzBroadcastCamera` (5 bodies)** — Ribbed pan drum + twin tilt uprights fused into one chassis; tilt head with centre-hub revolved axle, dual BNC outlets, RJ45 jack and cold shoe; stepped zoom barrel with recessed socket for the convex front optical element; ruby tally strip embedded `1 mm` into the head face.

### 3.1 B-Rep Findings (This Session)

- **Louver-slot / trunnion near-tangency**: the first cooling-slot capsule caps sat `0.030 m` from the trunnion axis against a `0.026 m` boss radius (sum `0.031`) — a `1 mm` sliver crossing that surfaced as `Boolean: non-manifold or open result (pave block 124 used 3 times)`. Fixed by opening slot caps to `±0.040 m` (`9 mm` clearance) and stepping the boss to `r = 0.024 m`.
- **Tilt-knob seating**: knob base planes must overlap the yoke tube (`origin = halfWidth + tubeRadius − 0.003`), otherwise the rosette floats `2 mm` clear of the yoke; both new lights now use the fresnel's `3 mm` bite.
- **Front-lip apertures**: a lip slab unioned exactly on the rim plane, then cut from `2 mm` behind its rear face, leaves a thin uncut web sealing the aperture — the cut now starts `2 mm` ahead of the lip and runs `36 mm` deep.

---

## ✅ 4. Validated Suite Metrics (`16 / 16` Passing)

| Document Identifier | Container File | Feature Steps | B-Rep Bodies | CAD Faces | CAD Edges | Runtime Tris | `'BSDF'` Sign Match | Container Size |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `EllipsoidalSpot` | `EllipsoidalSpot.solidarc` | `32` | `10` | `126` | `276` | `2,566` | `100.0%` | `438.2 KB` |
| `RectangularSoftbox` | `RectangularSoftbox.solidarc` | `43` | `8` | `136` | `348` | `2,124` | `100.0%` | `392.8 KB` |
| `CenturyStand` | `CenturyStand.solidarc` | `36` | `14` | `98` | `145` | `2,032` | `100.0%` | `281.3 KB` |
| `PtzBroadcastCamera` | `PtzBroadcastCamera.solidarc` | `24` | `5` | `91` | `201` | `1,304` | `100.0%` | `224.1 KB` |

The twelve pre-existing documents regenerate **byte-identical** to `SolidArcCommercialEquipmentReport.md` §3 (only the `CompileMilliseconds` timing field varies), confirming deterministic FeatureTree replay across toolchain rebuilds. Suite totals: `252` B-rep bodies, `51,354` runtime triangles, `16` watertight `.solidarc` containers.

### 4.1 Validation & Proof Matrix

| Validation Gate | Outcome |
| :--- | :--- |
| `ConstructProductionEquipmentDocument` manifold audit (`SoundCondition == true`) | **16 / 16** |
| Deterministic TOML FeatureTree roundtrip | **16 / 16** |
| `'BSDF'` Generalized Winding Number sign agreement (`≥ 95%` gate) | **16 / 16 at `100.0%`** (suite range `98.4% – 100.0%`) |
| `.solidarc` decode: watertight `PolygonNetwork` + per-body `SurfaceSlots` + `ParametricCurves` | **16 / 16** |
| GPU MatCap hero renders (`960 × 600`) | **16 / 16** (+ `6` rear-quarter frames) |
| Contact grid | `4 × 4` dynamic `CommercialProductionSuiteSheet.png` |

---

## 🖼️ 5. Visual Proofs

![CommercialProductionSuiteSheet](../../Exhibits/Images/SolidArcProductionEquipment/CommercialProductionSuiteSheet.png)

### 5.1 New Document Hero Frames

| `EllipsoidalSpot` | `RectangularSoftbox` |
| :---: | :---: |
| ![EllipsoidalSpot_Hero](../../Exhibits/Images/SolidArcProductionEquipment/EllipsoidalSpot_Hero.png) | ![RectangularSoftbox_Hero](../../Exhibits/Images/SolidArcProductionEquipment/RectangularSoftbox_Hero.png) |

| `CenturyStand` | `PtzBroadcastCamera` |
| :---: | :---: |
| ![CenturyStand_Hero](../../Exhibits/Images/SolidArcProductionEquipment/CenturyStand_Hero.png) | ![PtzBroadcastCamera_Hero](../../Exhibits/Images/SolidArcProductionEquipment/PtzBroadcastCamera_Hero.png) |

### 5.2 Rear-Quarter Engineering Views

![EllipsoidalSpot_RearQuarter](../../Exhibits/Images/SolidArcProductionEquipment/EllipsoidalSpot_RearQuarter.png)

![PtzBroadcastCamera_RearQuarter](../../Exhibits/Images/SolidArcProductionEquipment/PtzBroadcastCamera_RearQuarter.png)

---

## 🚀 6. Reproduction

```bash
python3 Automation/PrepareDependencies.py && python3 Automation/PrepareShaderToolchain.py && python3 Automation/PrepareFonts.py
cmake -S . -B Build/Editor -G Ninja -DFRONTIER_PROFILE=Editor -DBUILD_TESTING=ON
cmake --build Build/Editor --target FrontierShaders SolidArcProductionEquipmentValidation
./Build/Editor/SolidArcProductionEquipmentValidation
```

Runtime executes against the bundled SwiftShader Vulkan ICD (`ExternalPackages/VulkanCompute/SwiftShader/`), so the full `16 / 16` suite plus PNG proofs reproduce headlessly without a physical GPU.

---

## 🎬 7. Scene Placement (Studio Lobby 1)

All four new documents are placed in `Projects/AutoSpace/Source/Levels/Lobby1CycloramaLevel.cpp` through the filename-generic `ConstructSolidArcEquipmentSurface` loader:

| Placement | Outliner Path | Pose |
| :--- | :--- | :--- |
| `EllipsoidalSpot` on `WheeledLightStand` | `Lights / Ellipsoidal Profile Stand → Ellipsoidal Profile Spot Fixture` | `(−5.85, 0, 2.95) m`, articulated `ZOptic = 0.42 m` aimed at the hero coupe |
| `RectangularSoftbox` on `WheeledLightStand` | `Lights / Soft Box Stand → Rectangular Soft Box Fixture` | `(5.85, 0, 0.90) m`, articulated `ZOptic = 0.47 m` aimed at the hero coupe |
| `CenturyStand` | `Studio Props & Crew / 40 in Century C-Stand` | `(−6.30, 0, 4.55) m`, yaw `−35°`, Hollywood arm deployed |
| `PtzBroadcastCamera` | `Camera Rigs / PTZ Broadcast Camera` | `(0, 0, 6.35) m`, yaw/pitch articulated at the hero coupe |

`AutoSpaceStudioValidation` asserts the Editor Outliner row count and re-renders both proof angles; the expectation moved `53 → 59` rows (exactly `+6` entities: `2` stands, `2` fixtures, `1` C-stand, `1` PTZ) and the suite passes **`36 / 36`** checks (`Passed=36 Failed=0`) with Lobby 1 Hero34/CrewBTS visual metrics valid and Lobbies 2–4 untouched at `43` rows.
