# Carrier Race Track Integration

## Package contents

This package adds a SolidArc-authored carrier race circuit and its standalone props:

| Part | Bodies | Triangles | Rig / clip |
| --- | ---: | ---: | --- |
| `AircraftCarrier` | 272 | 22,190 | 4 JBD links; `Catapult Launch` 6 s |
| `CarrierRaceCircuit` | 1,191 | 139,860 | Combined deck scene; no scene-level clip |
| `DeckRaceCar` | 44 | 5,324 | Steering and wheel links; `Rolling Road` 8 s |
| `CarrierFighterJet` | 51 | 5,556 | Parked folded-wing jet |
| `DeckTowTractor` | 35 | 3,626 | Steering and wheel links; `Tow Away` 8 s |
| `DeckHelicopter` | 36 | 4,056 | Main/tail rotor links; `Ground Run` 10 s |
| `StartFinishGantry` | 43 | 4,700 | Standalone gantry |

Totals: 7 parts, 1,672 bodies, 23 live modifiers, 185,312 triangles.

Source of truth:

- `Automation/StudioKit/Parts/CarrierRaceTrack.py` — all seven builders plus shared carrier/circuit/vehicle sub-builders.
- `Automation/StudioKit/Materials.py` — appended carrier and circuit finishes only.
- `Automation/StudioKit/BuildCarrierRaceTrack.py` — standalone package driver used in this checkout.
- `Automation/StudioKit/BuildStudioKit.py` — local shim in this package checkout only. It re-exports the standalone catalogue so `RenderPreview.py` and `InspectKit.py` can find the parts here. Do not transplant this shim into a branch that already has the real `BuildStudioKit.py`.

Generated outputs:

- `Content/SolidArc/StudioKit/<Part>.solidarc`
- `Content/Geometry/StudioKit/<Part>.glb`
- `Content/Geometry/StudioKit/<Part>.obj` and `.mtl`
- `Content/Geometry/StudioKit/CarrierRaceTrackManifest.json`
- `Content/Geometry/StudioKit/Previews/<Part>.png`

See `Docs/CarrierRaceTrack/ReferenceDossier.md` for proportions, layout decisions, and provenance.

## Build in this package checkout

```bash
python3 Automation/StudioKit/BuildCarrierRaceTrack.py
python3 Automation/StudioKit/BuildCarrierRaceTrack.py --only CarrierRaceCircuit
python3 Automation/StudioKit/BuildCarrierRaceTrack.py --skip-mesh
```

The standalone driver mirrors the normal StudioKit contract for these parts: author each `.solidarc`, validate with `ValidateSolidArc.py`, check rigs, check swept-pose floor contact, verify every solid is closed, write GLB/OBJ/MTL outputs, and refresh `CarrierRaceTrackManifest.json`.

Preview and audit in this checkout:

```bash
python3 Automation/StudioKit/RenderPreview.py --only CarrierRaceCircuit --width 1400 --elevation 62
python3 Automation/StudioKit/InspectKit.py --only CarrierRaceCircuit
python3 Automation/StudioKit/InspectKit.py --only DeckRaceCar --poses
```

Recorded verification for the shipped package:

- Full build passes document validation, closed-solid checks, and declared-floor checks for all seven parts.
- `InspectKit.py` reports 0 assembly faults for every part.
- Pose audits pass for `AircraftCarrier`, `DeckRaceCar`, `DeckTowTractor`, and `DeckHelicopter`.

## Transplant to the full Frontier branch

Use this path when the package is integrated into the referenced Frontier branch that already contains the full StudioKit kernel and the real `BuildStudioKit.py`.

1. Copy only the new part module:

   ```text
   Automation/StudioKit/Parts/CarrierRaceTrack.py
   ```

2. Apply the appended finish block from this package's `Materials.py` to the full-branch `Materials.py`. The added finishes are `HullGrey`, `IslandGrey`, `DeckNonSkid`, `DeckPaintWhite`, `DeckPaintYellow`, `DeckPaintRed`, `TrackAsphalt`, `KerbRed`, `TyrePaintWhite`, `CatTrackSteel`, `JbdSteel`, `RadomeGrey`, `RaceCarRed`, `RaceCarBlue`, `RaceLiveryWhite`, `JetGrey`, `JetDarkGrey`, `HeliGrey`, and `CarGlassDark`.

3. Do not copy the vendored kernel duplicates from this package checkout (`Geometry.py`, `Assembly.py`, `MeshKit.py`, `SolidArcDocument.py`, `ValidateSolidArc.py`, `RenderPreview.py`, `InspectKit.py`, `Parts/Common.py`, `Parts/Robots.py`) over the full-branch files. They are byte-identical to the referenced branch apart from the `Materials.py` additions noted above.

4. Do not copy this package's `BuildStudioKit.py` shim over the real builder. Delete/ignore the shim on the full branch and register the builders in the real catalogue instead:

   ```python
   from Parts.CarrierRaceTrack import CarrierRaceTrackBuilders
   ```

   Add the builders to `KitCatalogue` with the same department label used by the standalone driver:

   ```python
   *[('Carrier Racing', Builder) for Builder in CarrierRaceTrackBuilders],
   ```

5. Rebuild from the full-branch builder so the real catalogue writes the seven `.solidarc` documents, GLB/OBJ outputs, and the full-kit manifest in the normal locations:

   ```bash
   python3 Automation/StudioKit/BuildStudioKit.py --only CarrierRaceCircuit
   python3 Automation/StudioKit/BuildStudioKit.py --only AircraftCarrier
   ```

6. Optional GLB animation note: the full-branch builder currently embeds animation clips in GLB files only for selected departments/builders. The standalone package GLBs carry rig nodes, while clip definitions remain recorded in the `.solidarc` documents and manifest. If embedded GLB animation is required for the carrier JBDs, car wheels/steering, tractor wheels/steering, or helicopter rotors on the full branch, extend that existing clip condition to include `CarrierRaceTrackBuilders` or the `'Carrier Racing'` department.

## Output tracking note

The full Frontier branch tracks `.solidarc` documents and `.glb` meshes for StudioKit parts. OBJ/MTL files and preview PNGs are regenerable build products. This package checkout includes them so the delivered scene can be inspected without rerunning the builder; on the full branch, follow the existing tracking convention for the regenerated outputs.
