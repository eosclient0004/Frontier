# 🖥️ Tablet HMI → Frontier OS Replacement Plan

> **TL;DR**: Replaces the **old tablet OS** (C++ `CenterConsoleHmiEncoder` + `.slang` SDF rasterizer + `TabletHmi.html` WebGL parity demo, Surface 3 `1280×720`) with **Frontier OS** (`index.html` → `src/os|services|apps|gfx`, plain HTML/CSS/ES, WebGPU + Canvas2D). Phase 0 (workspace sync) is **done**; Phases 1–3 make Frontier OS the single tablet face in HTML behind a vehicle-bus contract; Phase 4 is a **decision gate** for the in-engine Surface 3 swap; Phase 5 retires the old stack.

---

## 🔬 1. What Was Cloned & Understood (Phase 0 — ✅ Done)

Two workspaces synced into this branch (`arena/a4eacd56-frontier`):

| Workspace | Commit | Contents |
| :--- | :--- | :--- |
| `egoistm1inbox/Frontier @ arena/e55bb220-frontier` (main work) | `0e5447f` | Full C++20 engine, `.slang` shader tree, **old tablet OS** (C++ + HTML parity demo), workbench, AutoSpace cockpit project |
| `egoistm1inbox/Frontier @ arena/5d73d190-frontier` (Frontier OS) | `43b2789` | **Frontier OS**: `index.html`, `src/os/*`, `src/services/*`, `src/apps/*`, `src/gfx/*`, `assets/`, `lobby/`, `levels/`, `tools/` — HTML only, no build step |

### Old OS/UI being replaced (three coupled layers, all Surface 3)

1. **C++**: `Engine/Components/Instrumentation/CenterConsoleHmiEncoder.cpp` (`247 KB`, `14` pages via `HmiPageId`) + `GraphicalInterfaceWidgets.cpp` (Material-3 widget toolkit) → `96 B` primitive stream → `InstrumentPrimitiveRasterization.slang` → `1280×720` FBO → `CockpitSurfaceRasterization.slang` diegetic 3D quad → touch via `CockpitSurfaceRegister` ray-quad solver.
2. **HTML parity demo**: `TabletHmi.html` + `Workbench/Runtime/TabletHmiStandaloneApp.js` + JS ports `Workbench/Units/CenterConsoleHmiEncoder.js` and `Workbench/Shaders/InstrumentPrimitiveShaders.js` (same `96 B` contract in WebGL2). The 3D cockpit workbench (`workbench.html`) renders Surface 3 through this JS encoder.
3. **Ancestor prototype**: `Experimental/VehicleHMI/` — the HTML prototype the C++ port was built from ("built for fast iteration before the C++ port"). Frontier OS evolved from this same lineage (README: *Tune, formerly Configurator*).

Surfaces **1 (windshield HUD), 2 (instrument cluster), 4 (dashboard widgets)** are separate encoders — **out of scope** (tablet = Surface 3 only) unless explicitly extended later.

### New UI being adopted

Frontier OS — layered `os → services → apps → gfx`, explicitly *"split into layers … so it can be ported to C++ later"*. `16` catalog apps + `4` paid games, full system shell (window manager, launcher + app grid, status/nav bars, control centre, notifications, packages, settings, screensaver, recents), WebGPU wallpaper/vehicle-stage renderers, and **JS ports of the C++ cluster widgets** (`src/gfx/cluster/vendor/InstrumentClusterEncoder.js`, `ModularGaugeComponents.js`, `ReusableClusterWidgets.js`).

### Sync conflict resolutions (recorded)

| Conflict | Resolution |
| :--- | :--- |
| `README.md` (merge 1) | Took main-work engine README (ours was a stub) |
| `README.md` (merge 2) | Kept engine README at root + added pointer row; Frontier OS manual preserved as `README.os.md` |
| `index.html` | **Frontier OS owns root `index.html`**; old 3D workbench preserved as `workbench.html`; inbound links fixed in `TabletHmi.html`, `ClusterEditor.html`, `ServeWorkbench.py` |
| `Automation/StudioKit/{BuildStudioKit,Materials}.py`, `Content/Geometry/StudioKit/StudioKitManifest.json` | Took `5d73d190` side — verified superset (Titan Walker import/catalogue/materials; the single delta extends `Department == 'Cargo'` → `in ('Cargo', 'Mechs')`) |

Verified live: `python3 tools/serve.py 8080` serves Frontier OS (`index`, `src/main.js`, `src/css/os.css`, `src/os/packages.js` all `200`). Branch pushed to `origin/arena/a4eacd56-frontier`. Future OS syncs: `git merge upstream/arena/5d73d190-frontier`.

---

## 🧩 2. Replacement Gap Analysis (old page → new home)

| Old `HmiPageId` (spec: `TabletHmi.html`) | Frontier OS home | Status |
| :--- | :--- | :--- |
| `AppLauncherHome` (5) + `RecentAppsOverview` (12) | `src/os/launcher.js`, `src/os/wm.js` recents | ✅ Built-in |
| `RouteNavigation` (0) — Maps | `src/apps/navigation.js` | ⚠ Code exists, **retired** — re-register |
| `EditorialFeedApp` (7) — Discover | `src/apps/feed.js` | ⚠ Code exists, **retired** — re-register |
| `VehicleDynamics` (1) — Chassis & X-Ray | `Tune` (`configurator.js`) | ✅ Superset |
| `VehicleCustomizerApp` (6) — Lights / Suspension | `Lighting`, `Tune` | ✅ |
| `ApplicationMarketApp` (8) — Play Store | `Marketplace` (`store.js`) | ✅ |
| `ArcadeRacerApp` (9) | 4 bought games (`gameapp.js`) | ✅ |
| `AppearanceThemeApp` (10) — Themes | Settings themes + Marketplace theme packs | ✅ |
| `MessagingChatApp` (13) — Messenger | `Messages` (`messaging.js`) | ✅ |
| `CabinClimate` (2) — Climate | — | ❌ **Missing** — build app |
| `CameraTelemetry` (3) — Cameras/Sensors | partial: `Telemetry` (gauges only) | ❌ **Missing** camera view — build app |
| `MediaAcoustics` (4) — Bluetooth music/radio | partial: `Team Radio` is comms only; `audio.js` (engine sound) retired | ❌ **Missing** media player — build app |
| `TelemetryStorageApp` (11) — Files | — (notes/calculator retired) | ❌ **Decide**: build or declare retired |
| — (new capabilities) | Energy, Exchange, Wallet, Connect, Cockpit, Gallery, Paint, Team Radio, Settings | ➕ New OS is superset here |

**Vehicle commands** (`HmiCommand`: `SelectDriveComfort/Sport/Track/Drift`, `ToggleStabilityEsc`, `ToggleTractionTcs`, `ToggleAeroWing`, `ToggleWindshieldHud`, `DriverTempUp/Down`, `FanSpeedStep`, …) currently mutate C++/simulator state directly. The new OS needs a **command channel** with homes for them (Control Centre tiles / Tune / Climate).

**Data**: old = `VehicleInstrumentReading` (engine) or `VehicleDynamicsSimulator` (demo); new = simulated `src/services/vehicle.js`. → Phase 3 bridge.

---

## 🛣️ 3. Phases

### Phase 1 — Frontier OS becomes the single tablet face (HTML path)
- ✅ Root `index.html` = Frontier OS; primary dev server = `tools/serve.py` (`:8080`).
- Keep `TabletHmi.html`, `Workbench/Units/CenterConsoleHmiEncoder.js`, `Experimental/VehicleHMI` **as the reference spec** for the gap apps (Phase 2) — tag their READMEs "legacy — superseded by Frontier OS"; do not delete until parity sign-off (Phase 5).
- `workbench.html` keeps rendering the old Surface 3 until Phase 4a swaps it.

### Phase 2 — Close app-parity gaps (the actual UI replacement content)
Ordered by effort:
1. **Re-register** `navigation` + `feed` in `src/os/packages.js` (code already exists).
2. **Climate app** + `src/services/climate.js` (sim first): spec = old `CabinClimate` page + `HmiCommand` temp/fan/seat commands.
3. **Cameras app**: spec = old `CameraTelemetry` page (aux-camera regions; engine already has the persistent `512×288` aux camera target).
4. **Media app**: spec = old `MediaAcoustics` (Bluetooth music & radio); decide fate of retired `audio.js`.
5. **Files/TelemetryStorage**: port or formally declare retired.
6. **Per-page parity checklist** (layout, touch targets, states) against `TabletHmi.html` as golden reference.

### Phase 3 — Vehicle bus bridge (make the new OS real)
- Contract `window.__FRONTIER_BUS__` (postMessage + event subscription) mirroring `VehicleInstrumentReading`: speed, RPM, gear, boost, G-load, tyre thermal/slip, ADAS, drive mode, climate state, fuel/charge — **plus a command channel** carrying the old `HmiCommand` set.
- `src/services/vehicle.js` gains a `BusAdapter` with automatic fallback to the current simulator when no bus is present (HTML demos keep working standalone).
- Demo wiring: workbench `VehicleDynamicsSimulator` → bus → OS, so the new OS shows live speed/RPM in the 3D cockpit demo.
- Engine wiring lands with Phase 4 (same contract, fed from C++).

### Phase 4 — In-engine Surface 3 swap — **DECISION GATE**
Surface 3 today: `CenterConsoleHmiEncoder` → SDF FBO → `CockpitSurfaceRasterization.slang`. Three strategies:

| | **A. Embedded webview host** | **B. C++/.slang port of Frontier OS** | **C. Hybrid shell + canvas regions** |
| :--- | :--- | :--- | :--- |
| Apps working day 1 | all `16` ✅ | none — every app re-implemented | shell + canvas-heavy apps ✅; DOM apps still ported |
| New dependencies | Chromium-class (WebView2 / CEF / WebKitGTK) — against the SHA-pinned `Automation/Dependencies.json` culture; Android target unaffected (already a webview platform) | none | none |
| Matches repo pattern | no | **yes** — `VehicleHMI → C++` port precedent, JS↔C++ cluster parity contract, Frontier OS README *"portable to C++ later"* | partial |
| Effort | weeks (host + texture + input + bus) | months (`CenterConsoleHmiEncoder` alone was `247 KB` for `14` pages; hard part = text layout/scroll in SDF) | months, incremental behind a feature flag |
| Touch input | existing ray-quad hits → forwarded as pointer events | unchanged | either |
| Perf invariants | must keep: no GI coupling, persistent FBOs, surfaces 1/2/4 untouched | natively preserved | preserved |

- **Recommendation**: pilot **A** first (fastest path to "the tablet *is* Frontier OS" with every app live), keep **B** as the long-term path if the dependency is rejected at the gate. Phase 3's bus contract makes either choice swappable.
- **Phase 4a (alongside, zero engine change)**: in `workbench.html`, replace the old encoder's Surface-3 draw with Frontier OS shown through the tablet quad (project the quad's screen rect → positioned iframe / `matrix3d`, fed by the Phase 3 bus) — the 3D cockpit demo visibly runs the new OS immediately.

### Phase 5 — Retire the old OS
- Remove `CenterConsoleHmiEncoder` from the Surface 3 render path (feature-flag first), then delete the JS port, `TabletHmi.html`, and `Experimental/VehicleHMI` after parity sign-off.
- Update `Documentation/Plans/VehicleInstrumentationArchitecturePlan.md`: the "1:1 C++ ↔ HTML parity contract" now binds **Frontier OS ↔ engine** through the bus contract instead of twin encoders.
- Surfaces 1/2/4 untouched (cluster swap via existing JS ports is a possible later extension, not in this plan).

---

## ⚠️ 4. Landmines Found While Cloning

1. **`tools/` (Frontier OS) vs `Tools/` (engine)** — case-only directory collision: a Windows checkout (`windows-build.yml`) cannot hold both. Needs a rename decision (recommend renaming engine `Tools/` → `Toolkit/` + reference updates, since we keep syncing from the OS side).
2. **`35` committed `__pycache__/*.pyc`** arrived from the OS branch (engine `.gitignore` already covers them) — harmless; optional cleanup commit.
3. **Do not delete early**: `TabletHmi.html`, `Workbench/Units/CenterConsoleHmiEncoder.js`, `Experimental/VehicleHMI` are the golden specs for the Phase 2 gap apps.
4. **State keys**: old demo `localStorage` vs Frontier OS `frontier.*` keys — use `?reset` when flipping between stacks.

---

## ✅ 5. Definition of Done

- Root (`:8080`) boots Frontier OS; every old page has a new-OS equivalent (gap list closed).
- 3D cockpit demo shows Frontier OS on the tablet quad with live bus data and working touch.
- Engine Surface 3 runs Frontier OS; `CenterConsoleHmiEncoder` out of the render path; surfaces 1/2/4 and `GlobalIllumination`/`SurfelGI` untouched; `60–240 FPS` architecture preserved.
- Docs updated; old stack archived under `Experimental/`.
