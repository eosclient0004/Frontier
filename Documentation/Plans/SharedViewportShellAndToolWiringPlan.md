# Shared Viewport Shell & Full ToolDeck Logic Wiring Plan

> **Status**: Approved & In Progress (`2026-12-04`) — all 3 decisions confirmed by user; **M1 (`dcd466f`), M2 (`5371df3`), and M3 complete**, M4–M8 pending.
>
> **Problem observed**:
> 1. In `Experimental/ProjectZeroEditor/Prototypes/ToolDeck/Preview.jsx`, **every** workspace lives inside the *same* centre viewport shell (`.pv-scene` 50 px level/exec row → `.pv-construct` 44 px row → `.pv-heading` 46 px selection title → `.td-deck` 52 px `ToolShelf` → canvas). In native Frontier, only **Scene** (`ViewportPanel`) uses that 192 px shell; **Fracture** (`FractureViewportHost`) draws its own unrelated 2-row bar, and standalone dock hosts (`UV`, `Pattern`, `Material`, `Paint`, `Bake`, `Stamp`, `Sketcher`, `ComponentEditor`) place a window-wide 52 px strip above all three docks while keeping separate private toolbars inside the viewport.
> 2. Outside **Scene** (partial) and **Fracture**, every hosted workspace's `ToolShelf` currently reports all tools unsupported (0.40 alpha), even though the native sessions already implement most of those commands (`UVCommandDirective`, `PaintToolCategory`, `BakerTargetId`, `PatternStampToolCategory`, layer ops, bake/compile/simulate entry points).

---

## 1. Part A — One Shared Viewport Shell Across Workspaces

### A1. Extract `ViewportChromeHost` (`Engine/Components/Panes/ViewportChromeHost.{h,cpp}`)
Move Rows 1–3 out of `ViewportPanel.cpp` into one reusable control that owns `LevelSelector` and renders above `ToolShelf`:

| Row | Height | Shared content | Host-supplied context (`ViewportChromeContext`) |
| :--- | :--- | :--- | :--- |
| `.pv-scene` | 50 px | `LevelSelector` (40 px) + `ExecutionModeStrip` (`Edit / Sim / Play` + pause/step) | Level entries + active index; execution phase/paused; level-switch & exec sinks |
| `.pv-construct` | 44 px | `Construct Ctrl+A` capsule, Fit square, `Perspective` selector; right Split / Diagnostics (`F3`) / Render-options | Construct sheet/provider callback; Fit sink; projection label + choices; diagnostics/render sheet sinks |
| `.pv-heading` | 46 px | 8 px tracked category + 19 px selected title | Active workspace Outliner primary selection `{CategoryLabel, Title}` (falls back to active level/document title) |
| `.td-deck` | 52 px | Existing `ToolShelf` | Existing host support/directive/debug callbacks |

Canvas top stays `Chrome.Bottom() + 2 = 194 px` everywhere the full shell is shown; overlay masking (`OverlayCoversCanvas`) and pre-`NewFrame()` deferred switching remain unchanged.

### A2. Migrate **Fracture** onto the shared 192 px shell (integrated & standalone)
- Replace `FractureViewportHost`'s custom Row 1 (`Torus / BAKED LIVE PREVIEW`) and Row 2 (`Simulate Shift+2`, `Energy`/`Debug` dropdowns, `Explode` slider, 4 view buttons) with `ViewportChromeHost` + `ToolShelf` so Scene → Fracture no longer changes the viewport frame.
- **Nothing is lost — existing controls move to their canonical shared homes**:
  - `Edit / Sim / Play` → Row 1 `ExecutionModeStrip` bound to `Session.ExecutionPhase` / `Session.Playing`; `Simulate (Shift+2)` stays a deck/transport command (`partition/run-partition` + new `simulate/simulate`).
  - `Energy / OpenPBR / Cells / Normals` → already the deck's right-hand **DEBUG** capsule (`RenderOptions.RenderMode`).
  - `Explode` → `inspect/explode` toggle in the deck; continuous factor lives in Fracture Inspector (`Explode factor` slider) + compact HUD chip on canvas when `> 0`.
  - Source primitive / external mesh selection → `Construct` sheet in Row 2 (9 analytical primitives + imported geometry) while remaining in the Fracture Outliner.
  - Camera presets / frame / grid toggles (the 4 small square buttons) → Row 2 Fit / `Perspective` sheet + `navigate/*` deck tools.
  - Heading shows active Outliner selection (`PRIMITIVE` / `RECIPE` / `FRAGMENT · CONCRETE` + title).
- **Kept as Fracture canvas/HUD** (below 194 px): `Volume kept` & convex-segment pills, Energy colour legend, impact crosshair readout, non-manifold toast, and the 60 px `SimulationTimelineFooter` at the bottom of the viewport.

### A3. Put the shared shell **inside the centre viewport column** for docked workspaces
Replace the window-wide 52 px top strip (which sits over Outliner and Inspector too) with a shared `ToolDeckViewportFrame` wrapper used when each host registers its centre pane(s):
- Centre pane renders `[ ViewportChromeHost (140 px) + ToolShelf (52 px) ]` at the top of the centre column, then calls the host's native canvas body with `BodyBounds.Y += 192`, `BodyBounds.Height -= 192`.
- `Projects` return capsule moves into the centre dock tab bar (next to the `+` button, same pattern already working in standalone Fracture); `ControlCentre` notch returns to `Y = 0`.
- **Duplicate private toolbars**: where a host's private toolbar row only repeats deck tools (UV `Unwrap / Pack` capsules, Pattern tool row, Paint tool strip), fold those actions into `ToolShelf` (two-way synced) and reclaim the vertical space; keep private rows only for controls that are genuinely not deck tools (e.g. UV layer/UDIM strips, Sketcher ribbon groups until migrated).
- **Split centre panes (UV `2D UV` + `3D Surface`)**: one shared 192 px header spans the centre column above both canvases so both canvases start at the same `Y`, keeping left/right split interactive.
- Workspace-appropriate Row 2 semantics:
  - `Construct` → UV: add UDIM / import mesh; Material: add layer / preset library; Paint: new layer / brush studio; Pattern/Stamp: shape & motif library; Bake: target preset / import high-low; Sketcher: sketch & solid catalogue; ComponentEditor: add component.
  - `Fit` → each host's existing fit/frame function.
  - `Perspective` → 3D hosts cycle camera projection/preset; 2D hosts become `View` (zoom fit / 100% / tile grid).

---

## 2. Part B — Hook Every Hosted Workspace's Toolbar Tools to Real Logic

### B1. Per-host `ToolDeck` bridge (shared by standalone AND integrated mode)
Today `DesktopWorkspaceLaunch` sets `StandaloneDeck` support query to `false` for all dock hosts. Introduce `IToolDeckHostBridge` (or identical methods on each `*WorkspaceHost`):
- `VerifyToolDeckSupport(GroupKey, ToolKey)` — real capability check against loaded document/session (e.g. Bake `stop` only while baking; Edit `delete` blocked on protected entries).
- `ExecuteToolDeckDirective(const ToolDeckDirective&)` — mutates the real session / queues the real solver command; no-op/fake rings forbidden.
- `QueryToolDeckExternalReading()` → `ToolShelfExternalReading` (active tool, toggle mask, debug ordinal) synced with a last-value change tracker so native Inspector/pane clicks light the deck and deck clicks update the Inspector without feedback loops.
- `QueryToolDeckDebugOptions()` + `AssignToolDeckDebugOption(Index)` → real render/debug channel.
- Keyboard: focused viewport routes `ToolShelf` shortcuts first (`ShortcutConsumed` suppresses duplicate native pane handling).

### B2. Workspace-by-workspace wiring map (existing native entry points)

| Workspace | Groups / tools in repo | Native logic to bind (already in tree) | Missing native ops / repo additions |
| :--- | :--- | :--- | :--- |
| **Scene** (finish remaining ~18 of 30) | Select `box-select/lasso/paint-select`; Transform `pivot`; Snap `surface-snap`; Create `decal/instance`; Measure `ruler/angle/area`; Navigate `orbit/pan/fly` | `orbit/pan/fly` → `EditorLifecycle` camera nav mode (`RightMouseFlyActive`, Alt-orbit, MMB pan); `create/*` → arm click-to-place using `EnvironmentRegistry` + ray-ground hit; `Focus`/`Edit` already wired | Implement real marquee/lasso screen-space selection over `Outliner` slots, pivot-origin edit mode (offset gizmo anchor without moving mesh), raycast surface snap during translate, and viewport measurement overlay (`ruler` 2-pt distance, `angle` 3-pt, `area` polygon) |
| **Fracture** (complete + repo additions) | Existing 7 tools + add `Simulate`, `Aim impact`, `Explode slider sync`, camera presets | `ExecuteFracturePartitionOnly()`, `RebuildFracturePartition()`, `ApplyCameraView()`, `ExplodeFactor`, `AimingImpactTool`, `ExecutionPhase`, `RenderMode` | Add `simulate/simulate` (`Shift+2`) & `select/aim-impact` to `kGroups_7`; sync `ToggleMask` for `explode`/`seams` from session |
| **UV** (33 tools — 0 wired today) | Select (island/face/edge/vertex/loop), Transform, Unwrap, Seams, Layout, Texel density, Pin & relax | Near **1:1** with `UVWorkspaceSession::QueueDirective(UVCommandDirective)`: `UnwrapConformal`/`FlattenAngleBasedABF`/`ProjectSmartUV`/`ProjectCubicBox`/`ProjectCylindrical`/`ProjectSpherical`, `MarkSelectedSeams`/`ClearSelectedSeams`/`DeriveSeamsFromIslands`/`StitchSelectedSeams`/`SplitSelectedIsland`, `PackUVsConcaveSkyline`/`AlignSelectedUVsU/V`/`AutoDistributeUDIMs`/`RectifySelectedQuads`/`StackSimilarIslands`, `EqualizeTexelDensity`, `PinSelectedUVs`/`UnpinSelectedUVs`/`RelaxStretchGPU`, `MirrorSelectedHorizontal/Vertical`; `AssignSelectionMode()`, `FitActiveSelection` | Add quarter-turn `turn-90` transform op on selected UVs; map DEBUG 0..5 to 2D/3D shading mode (checker, islands, angle/area stretch, texel density, overlaps — `ValidateDistortionGPU`) |
| **Material** (25 tools) | Assign, Channels, Layers, Wiring, Preview, Library | `AppendProceduralLayer()`, `AppendTransitionLayer()`, `RemoveSelectedLayer()`, `ToggleLayerVisibility/Solo()`, `SelectPresetIdentifier()`, `ApplyContentBrowserEntry()`, `ActiveSpecimen` (`ShaderballPedestal`→sphere, `RoundedStudioBox`→cube, `TurntablePlane`→plane), `RequestChannelSnapshotBake()` | Add channel-isolate preview mode to `MaterialPreviewRenderer` for DEBUG Albedo/Roughness/Metallic/Normals/Glow/UV checker (currently only `DirectStudioOpenPbr` exists); audit node-graph support — if no native node graph exists, replace `Wiring` group with real native preset/parameter tools rather than dead buttons |
| **Paint** (26 tools) | Paint, Retouch, Tip, Channels, Projection, Smart masks, Layers | `SelectTool(PaintToolCategory::{Brush,Eraser,Fill,Sample})`, `SelectBrushPreset()`, `AddLayer(PaintLayerCategory::{Paint,Fill,Material})`, `DuplicateSelectedLayer()`, `DeleteSelectedLayer()`, `ToggleOrCreateMaskOnSelectedLayer()`, `AddChannelToSelectedLayer()`, `ApplyUndo/Redo()`, `OpenBrushStudioModal()`, `ResetOrbitCamera()` | Add native tools missing from `Decks.js`: `Gradient3D`, `Curve3D`, `Stamp`, `Text`, `Move`, `Undo/Redo`; implement real `smudge/blur/clone` stroke kernels on `ApplyViewportPointerStroke` (or gate until implemented); smart masks bind to procedural mask modifiers or new curvature/AO bakers |
| **Pattern / Stamp** (19 / 17 tools) | Motif/Stamp, Arrange/Shape, Colour/Placement, Layers/Channels, Output/Library | `PatternStampStackSession`: `ActiveTool` (`Select/Curve/Pen/EditPoints/Square/Circle/Diamond/Triangle/Star/Hexagon/Stripe/TextBlock/HandPan`), `AddLayer()`, `DuplicateSelectedLayer()`, `ToggleSelectedLayerMask()`, `AddChannelToSelectedLayer()`, `AddModifierToSelectedLayer()`, `ApplyFinishPresetToSelectedLayer()`, `AssignResolution()`, `ApplyUndo/Redo()`, `LoadPresetByIndex()`, `ImportSvgIntoSession()`; `PatternStampWorkspaceHost::ExecuteCanvasCommandBridge("save.svg"/"save.png"/"save.pbr"/"save.vectorspace")` | Reconcile `Decks.js` motif/stamp rows with the real `PatternStampToolCategory` tools (Pen/Curve/Edit points/Shapes/Pan) + modifier library; wire `export` → SVG/PNG/PBR bridge; add `mirror`/`swap-colours`/`randomise` seed ops on selected layer |
| **Bake** (25 tools) | Source, Masks, Geometry, Output, Bake, Inspect | `ToggleTargetSelected(BakerTargetId)` covers AO, Curvature, Convexity, Concavity(cavity), Thickness, TopDownDust, BevelNormal, WorldNormal, WorldPosition, UvIslandId, UvWireframe directly; `InspectTarget()`, `ExecuteBakeSimulation()` (`Ctrl+B`), `AssignResolution()`, `UvEdgePaddingPx`, `ShowCageOverlay`, `Front/RearCageOffsetMeters`, `AoMaxRayDistanceMeters`, `ExportInspectedTargetPng()`, `SendBakedTargetsToPaint()`, `ApplyQuickPreset()` | Add cooperative `CancelRequested` atomic checked between bake targets for `stop`; add `edge-wear`/`dirt` target mapping (or derive from curvature/AO passes); `compare`/`histogram` inspect overlay; add `Send to Paint` command to repo |
| **Sketcher** (7 tools → expand) | Sketch `select/line/arc/spline`, Solid `extrude/revolve`, Navigate `fit` | `SketcherInterface` / `SketcherWorkspaceStatus` existing toolbar dispatch (`SketcherDrawingCategory::{Line,Arc,Spline}`, solid extrude/revolve commands, viewport fit/frame, render mode Shaded/Wireframe/Curvature/Normals) | Route deck directives through the exact same command entry the Sketcher ribbon uses; expose circle/rectangle/dimension tools already in Sketcher |
| **ComponentEditor** (5 tools → expand) | Select `select/move/rotate/scale`, Navigate `focus` + add Edit / Simulate / Add | `ComponentWorkspaceSession::FocusSelectedOrClass()`, `DuplicateSelectedComponent()`, `RemoveSelectedComponent()`, `CompileActiveDocument()`, `AddComponentToActive()`, `ToggleSimulation()`, `ResetMotionKinematics()`, `TriggerConstraintKick()`; gizmo filter + `Lit/Wireframe/Colliders/Joints` viewport flags | Sync gizmo filter & viewport debug flags bidirectionally with `ComponentViewportHost` |

**Unhosted workspaces** (`Physics`, `Audio`, `Forces`, `Fluid`, `Foliage`, `Hair`, `Landscape`, `Spline`, `LOD`, `Tyre`) stay honestly gated at 0.40 opacity until a real native host exists — no simulated rings.

---

## 3. Execution Milestones (commit + push after each)

1. **[DONE `dcd466f`] M1 — `ViewportChromeHost` extraction (zero visual delta on Scene)**: pull Rows 1–3 out of `ViewportPanel` into `ViewportChromeHost`; `LifecycleValidation` + `WorkspacePanesValidation` confirm `CanvasTopY == 194` and identical `01-EditorLifecycleWorkspace.png`.
2. **[DONE `5371df3`] M2 — Fracture on shared 192 px shell**: integrated & standalone Fracture use `ViewportChromeHost` + `ToolShelf`; move Simulate/Explode/Construct/camera presets as specified in A2; add missing Fracture repo tools (`Simulate`, `Aim impact`); update `03-FractureWorkspaceActive.png`.
3. **[DONE] M3 — UV full 33-tool wiring**: bind all 7 groups to `UVCommandDirective` + selection/gizmo modes + 6 DEBUG channels; move UV's centre column onto `ToolDeckViewportFrame`; verify each directive enqueues the expected `UVCommandDirective`.
4. **M4 — Paint + Bake full wiring**: bind Paint tools/layers/channels/brush studio + Bake 18 targets/presets/cage/run/export/send-to-paint (+ cooperative `stop`); centre-column shell on both hosts.
5. **M5 — Pattern & Stamp full wiring**: bind `PatternStampToolCategory`, layer/mask/modifier/channel/colour ops and SVG/PNG/PBR exports; reconcile motif/shape rows with real native tools; centre-column shell.
6. **M6 — Material + Sketcher + ComponentEditor wiring**: Material layers/specimens/presets + channel-isolate DEBUG views; Sketcher ribbon command bridge; ComponentEditor gizmo/edit/compile/simulate groups; centre-column shell on all three (window-wide top strip retired).
7. **M7 — Finish missing Scene tools**: marquee/lasso selection, pivot edit, surface snap, click-to-place create, measure overlay (`ruler/angle/area`), explicit orbit/pan/fly modes.
8. **M8 — Directive census validation & exhibits**: new `Exhibits/ToolDeckDirectiveValidation.cpp` iterates **every hosted workspace × every repo tool**, asserts `VerifyToolSupported` and real session/queue state change, checks keyboard single-fire (`ShortcutConsumed`), and captures updated PNGs for Scene, Fracture, UV, Paint, and Bake.

---

## 4. Decisions to Confirm

1. **Fracture chrome**: OK to replace Fracture's custom 2-row top bar with the exact same 192 px 4-row chrome as Scene (keeping its bottom 60 px timeline + canvas HUD pills/legend)? *(Recommended: yes — matches `Preview.jsx`.)*
2. **Repo vs `Decks.js` tool rows**: where `Decks.js` lists tools a native host doesn't have (e.g. Material `Wiring` if no graph editor exists, Paint `smudge/clone`), prefer **(a)** align the toolbar rows to the real native tools of that host *and* add genuinely useful missing ops, or **(b)** keep every `Decks.js` row and implement all missing ops before ungating? *(Recommended: (a) + implement high-value Scene/Bake ops.)*
3. **Private host toolbars**: OK to collapse duplicate per-pane tool rows (UV Unwrap/Pack capsules, Pattern tool row, Paint tool strip) into the shared `ToolShelf` once two-way sync is live, keeping only non-deck strips (UDIM/layer/ribbon extras)?

---

## 5. Milestone Ledger

- **M1 (`dcd466f`)**: `Engine/Components/Panes/ViewportChromeHost.{h,cpp}` extracted; `ViewportPanel` renders through it; `NavigationDirectiveSink` vocabulary rename; `LifecycleValidation` + `WorkspacePanesValidation` green, `CanvasTopY == 194`.
- **M2 (`5371df3`)**: `FractureViewportHost` (integrated & standalone) now renders `ViewportChromeHost` + 17-tool `ToolShelf` (`Select`, `Partition` with `simulate`, `Inspect` with `explode` + HUD chip, `Navigate`, `DEBUG`). Construct primitive sheet, Projection presets, Preview render mode, and Fracture level gallery all route through shared Row 1/Row 2 surfaces; `EditorLifecycle::RequestToolDeckLevelSwitch` mirrors Fracture level switches; `ToolShelf` Shift+digit / Tab / undo / redo chords captured in both dock and standalone hosts. `LifecycleValidation`, `WorkspacePanesValidation`, and offscreen `--world` / `--standalone-fracture` PNG smokes green; `03-FractureWorkspaceActive.png` refreshed.
- **M3**: `ToolDeckViewportFrame.{h,cpp}` extracted as the shared centre-column 192 px shell (`ViewportChromeHost` 140 px + `ToolShelf` 52 px, `Projects` capsule seated right of `+` and clear of the `Frontier` notch, pointer shields before pane input, whole-column sheet shield, deferred host-switch / project-return sinks). `WorkspaceDockContainer` now unions registered `CenterTabGroup` + `CenterSplitRight` dock leaves (exact full-centre span regardless of ImGui's single-leaf `CentralNode`), and `[FRONTIER PATCH I]` (`DockNodeSetLeadingTabInset`) slides any split central tab run clear of the 200×18 px `Frontier` notch. `UVWorkspaceHost` binds all 33 UV tools across 7 groups (selection/gizmo modes, armed loop select, mark/clear seam brushes, unwrap solvers, layout + new `TurnSelectedUVsQuarter` / `AlignSelectedIslands` / `StraightenSelectedEdges` directives, texel-density hover probe + match, checker/stretch toggles, pin/unpin/relax), change-tracked two-way `ToolShelf` sync, and 6 DEBUG views backed by real CPU face metrics (`AngleShear`, `AreaRatio`, `TexelDensity`, winding overlaps) in `UVWorkspaceRasterizer`; duplicate private UV tool row folded when `SharedChromeActive` is enabled (defaults off so raw `UVViewportHost::Render` callers keep their legacy layout); Row 1 seats UDIM selector + `Fill Pockets` + `Live Unwrap`, Row 2 hosts Construct (UDIMs/presets/selection), Projection, Surface, and Diagnostics sheets; `DesktopWorkspaceLaunch` retires UV's window-wide deck bar and top inset. Registered all 6 previously-unregistered UV exhibits in CMake; `LifecycleValidation`, `WorkspacePanesValidation`, `DockingValidation`, `UVWorkspaceUIValidation` (with M3 directive assertions), `UVAuthoringChaosValidation`, `UVInteractiveAuthoringValidation`, `UVParameterizationValidation`, `UVBoundaryValidation`, `UVRasterPickingGizmoValidation` all green; offscreen `--standalone-uv` and `--standalone-fracture` PNG smokes verified.
