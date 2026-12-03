# 🚩 Gtx Switch Stability + Hardware Scaling Plan (`2026-12-02`)

> **TL;DR**: The branch was hard-reset to **`82be297`** (the "6 fixes" commit) and force-pushed; the previous build is
> archived as `7fd29f8`. Since the reset: `2bc2b73` + `1707bab` (MatCap view-key shadow / cavity fix and its CPU
> reference, §1.2), `5b0c491` (Phase 1.1, §4.1) and `fb8fa23` (shadow flicker fix, §5.1). `Frontier Windows Build`
> passes on all of them; `Frontier CI` (Linux) fails at the same build step on `82be297` itself, so that failure
> predates these changes. Nothing has been run in the engine here — this sandbox has no Vulkan SDK, `slangc` or build
> toolchain. This plan covers, in order: **(0)** your verification of the
> reset build, **(1)** the HighEnd ↔ Low-End GTX switch, **(2)** High-End shadow stability, **(3)** `SystemHardwareProfile`,
> **(4)** multithreaded startup baking + persistent caches, **(5)** hardware RTX. Each phase is one commit, verified on
> your machine before the next starts. Only one of the report's four "root causes" survives source verification on this
> base; the rest are listed with the evidence so nothing is changed on a guess.

---

## 1. Base State (done)

| Item | Value |
| :--- | :--- |
| Branch | `arena/433e09d9-frontier` → `82be297` (forced update, remote verified), now at `5b0c491` |
| Working tree | clean; `82be297` plus the commits listed in the TL;DR |
| Previous build | `7fd29f8` — recoverable from the remote object store / local reflog; **not** used as a base |
| Forbidden commits | `ec824ef` and `2d338eb` are **not** used, referenced, or cherry-picked. The earlier base was `f73fb32`, the commit *before* `ec824ef`; you asked for `82be297`, and that is now the base. |

### 1.1 What went wrong in the previous build (so it is not repeated)

- I changed the light-pod promote radius from `8.5 m` to `3.5 m`. The lobby rigs sit `4–7 m` from the subject, so **every**
  rig fell back to baked pods and **Surfel GI shadows disappeared**. That was my error; it is gone with the reset.
- I restored blue-noise dithering in the shadow sampler. `82be297` deliberately removed dithering; restoring it would
  undo a decision you made. The reset removes it.

### 1.2 MatCap viewport shading fix (done — `2bc2b73` + `1707bab`, separate from this plan)

`82be297` already carried a "MatCap shadows+cavity" change, but three defects remained in
`WorldViewportRadiometricCompute.slang` (Engine 0 viewport shading). All three are fixed in `2bc2b73`:

| Defect on `82be297` | Fix |
| :--- | :--- |
| With no sun (Lobby 1 / 2), the view-space key traced a **250 m** any-hit ray, so any shadow-casting wall, truss or backdrop blacked out the whole viewport | `SampleMatCapShadowTap` fades a hit between `FadeStart` and `Reach`; the view-space key uses **3.5 m / 1.8 m**, a sun keeps the crisp 250 m shadow |
| The double-sided BVH re-hit the surface triangle from 6 mm above it on every smooth-shaded body (hard black band with visible triangle edges) | Geometric terminator ramp `saturate(dot(GeomN, ShadowDir) * 8)` in `SampleMatCapCheapShadow` |
| The cavity test was a binary 0.55 m any-hit, which stamped hard silhouettes of the chassis, suspension and exhaust onto the floor under an elevated car | `SampleMatCapCavityRay` weights by closest-hit distance `1 - t / Reach` (0.30 m crevice, 0.16 m contact) and holds each ray 0.25 above the geometric tangent plane |

The shadow ray now runs through one distance-only TLAS + CWBVH8 walk
(`TraceSceneMatCapRayDistance`) that requires `Visible | CastShadows` but ignores the per-triangle opaque bit, so glass
blocks the key light like every other MatCap surface.

`1707bab` adds `Automation/GenerateMatCapShadowCavityReference.py`, a CPU reference of the same math, and the reference
sheets in `Exhibits/Images/MatCap/` (`viewkey`, `viewkeywall`, `sun`, before / after, plus a zoom on the car). It checks
the algorithm only — reach, occluder set, terminator ramp, cavity reach and falloff — and is **not** an engine capture.

---

## 2. Source Verification of the Report's Claims **on `82be297`**

| Report claim | Verified? | Evidence on `82be297` |
| :--- | :-: | :--- |
| **A** — `SurfelGiPass->ReleaseTransientViewportTargets()` has no caller; Surfel GI keeps its viewport pool while High-End allocates 16 full-res buffers | 🔴 **Confirmed** | Only definition + declaration exist (`SurfelGiRenderPass.cpp:721`, `.h:159`). The switch block (`VulkanWorldRenderSequence.cpp:8480`) only drains. The reverse direction already frees High-End buffers (`10584`). |
| **B** — split-submit command buffers have broken barriers / timestamp pool | 🟢 **Not confirmed** | Each strip is dispatched with `AppendPostBarrier = MoreStrips`, submitted, and the next command buffer starts with `InsertComputeSyncBarrier()` (`10052–10073`). The query pool is reset once per frame (`9810`). The valid remainder is that **only the primary pass is split**; half-res GI + 5 denoise steps + volumetric media stay in one submit. |
| **C** — `SynchronizeStokesSurfelPortalBuffers(Scene)` rebuilds / overwrites the surfel pool every frame | 🟢 **Not confirmed** | The pool update is signature-gated: `if (!UpdateSurfelPool \|\| (SurfelGeoSig == CachedSurfelGeometrySignature && UploadedSurfelCount > 0u)) return;` (`6935`). Only the signature hash is recomputed per frame. |
| **D** — sky LUT regenerated every frame | 🟢 **Not confirmed** | `DispatchGpuSkyViewLut` returns early when `SkyViewLutValid` and the uniform snapshot is unchanged (`8222`). The `14.73 ms` in your log was not a per-frame rebuild. |
| **D (rest)** — RGBA32F intermediates cost ~59 ms denoise at 776×644 | 🟡 **Plausible, unmeasured** | Buffer formats are `16 B/px` storage buffers; I have not profiled the pass. Treat as a measurement task, not a defect. |
| Project-browser level switch reuses GPU state | 🔴 **Confirmed present** | `EditorLifecycle.cpp:603` synchronizes the new scene with no purge of pointer-keyed BVH / cluster / surfel lookups, deferred uploads, cascade metadata, or temporal history. |

**Rule for this plan:** only items marked confirmed are changed. Items marked plausible get a measurement first.

---

## 3. Phase 0 — Your Verification of the Reset Build (no code)

Please run the `82be297` build and report:

| Check | Expected |
| :--- | :--- |
| Low-End GTX · Surfel GI shadows | back to the `82be297` look you approved (one silhouette per occluder) |
| Low-End GTX · MatCap shadows + cavity | as in `82be297` |
| Switch Low → High-End | still crashes (that is Phase 1) |
| High-End GTX shadows | report exactly what you see: none / flickering / dark stage / multiple |
| Level switch through the Project browser | report whether it still crashes |

I will not touch shadows until I have your High-End observation on this base.

---

## 4. Phase 1 — HighEnd ↔ Low-End GTX Switch (first code change)

### 4.1 Confirmed fix (one commit)

| Step | Change | Why it is safe |
| :--- | :--- | :--- |
| 1 | In the `if (LastRenderedUsedSurfelGi)` transition block (`VulkanWorldRenderSequence.cpp:8480`), after `FlushAllAsyncDispatches()`, call `SurfelGiPass->ReleaseTransientViewportTargets()` **when `LowVramBudgetAdapter` is true** | Mirrors the existing one-directional release at `10584`; the method already retires the pooled viewport images, force-reaps, and clears history. High-VRAM cards keep the pool, so no reallocation hitch is introduced there. |
| 2 | Add a one-line log of device-local usage before / after the release and after the first High-End allocation (`QueryDeviceLocalVramBytes()`, plus `VK_EXT_memory_budget` when exposed) | If the crash survives, we have numbers instead of guesses. |

**Status — implemented in `5b0c491`; not compiled or run yet** (no Vulkan SDK, `slangc` or build toolchain in this
sandbox). Please build, then switch High-End → 3D Surfel GI → High-End on the GTX. Three `[VulkanWorldRenderSequence]`
lines in the console carry the numbers: around the Surfel GI release, at the end of the first dispatch of the new engine,
and around the existing High-End release on Surfel GI entry. `budget 0.0` means the driver does not expose
`VK_EXT_memory_budget`; the release itself does not depend on it.

### 4.2 Only if the crash survives 4.1 (second commit, each gated on your result)

| Candidate | Action | Risk control |
| :--- | :--- | :--- |
| Post-primary work is one submit (TDR risk on 4 GB cards) | Split the half-res GI + denoise steps into separate submits using the same barrier pattern as the strip loop, gated on `LowVramBudgetAdapter && HeightPx > 384` | Submit structure changes; verified by frame time and image equality on your machine |
| Internal trace-resolution guard | **Your decision** — the report proposes 75 % internal scale + upsample on low-VRAM cards | Changes output resolution; I will not do it silently |

### 4.3 Level-switch crash (same class, after 4.1 is verified)

Re-implement a scene-residency purge on `82be297`: drain, clear pointer-keyed BVH / cluster / surfel lookups, pending
TLAS / cluster uploads, upload signatures, cascade metadata and temporal history, then synchronize the new scene. It is
the same mechanism as the previous build's `ResetSceneResidency`, re-derived against this base and kept minimal.

---

## 5. Phase 2 — High-End Shadow Stability (after Phase 1)

`82be297` deliberately removed dithering, so a **static** scene must render a **static** shadow. Candidates to check on
this base, in this order, each verified before the next:

| # | Candidate | How it is checked |
| :-: | :--- | :--- |
| 1 | Temporal phase in the shadow sample (`FrameIdx & 15` in `ComputeDeterministicShadowXi`, `SurfelDirectLighting.slang`) — pixel-independent, so the whole shadow moves together | **Confirmed and fixed in `fb8fa23` (§5.1)** |
| 2 | `EvaluateSolarShadow` out-of-cascade fallback traces a 120 m any-hit ray (`2934`, `3093`) — inside an enclosed level it can shadow the whole stage | Reproduce on a level with a sun; replace with the analytic terminator only if reproduced |
| 3 | Temporal SVGF history on the High-End path | Inspect the reprojection / history-flip conditions on this base |
| 4 | Strip split (`DenoiseStepParams[0] = StripY`) writing per-strip uniforms | Check for slice reuse while an earlier chunk is in flight |

**Decision I need from you:** for a static scene, do you want (a) a **hard, perfectly stable** shadow edge (no dithering,
no penumbra), or (b) a **soft penumbra from a fixed, non-animated per-pixel pattern** (still no temporal flicker, but a
visible dither pattern up close)? Default is (a) unless you say otherwise. `fb8fa23` applies (a) to every light shadow
ray of the interactive engines.

### 5.1 Shadow flicker fix (done — `fb8fa23`)

**Cause.** `82be297` removed the per-pixel dither by making the noise functions constant
(`SurfelSampleBlueNoise2D` → `SurfelSampleR2(ordinal, (0.5, 0.5))`, `EvaluateInterleavedGradientNoise01` → `0.5`), but
left the per-frame phase that selects the light sample. With a constant seed that phase is the same for every pixel, so
the shadow ray of a whole light jumped to a new point on the light every frame and the entire shadow moved with it.

| Path | What advanced per frame | Fix |
| :--- | :--- | :--- |
| Surfel GI (low-end) | `ComputeDeterministicShadowXi`: `(FrameIdx & 15) * 5 + RayOrdinal` for the sun and the four local lights | Sun ray along the sun; local rays to the light centre (`SampleSurfelLuminaireShadowRay(..., LockCenter = true)`) |
| High-End / OpenPBR | `EvaluateExactEmissiveVisibility`: `frac(0.5 + TempSeq * R2)` | One ray to the light centre for `EngineMode <= 3` |
| High-End / OpenPBR | `EvaluateAreaQuadLightSplit`: tap rotation `frac(0.5 + TempSeq * 0.618)` | One ray to the quad centre for `EngineMode <= 3` |

The path tracers (`EngineMode` 4 / 5) keep the jitter because they average it over samples, and
`SurfelRadiosityIntegrate` keeps its per-surfel sample. `SourceRadius` is unchanged, so the Surfel GI penumbra width
estimate still drives the SVGF blur.

**Size of the motion** (one occluder 0.5 m below a light 2.5 m above the floor, 16-frame cycle): IES spot 1.45 m,
1.55 m quad 8.39 m on the low-end path and 4.75 m on the High-End path; centre-locked 0 m.

**Not changed, same leftover phase:** the High-End sun penumbra (`PixelR2` in `EvaluateSolarShadow`, per-pixel and
animated — noise in the edge, not whole-shadow motion), the Surfel GI Hi-Z GTAO slice offset and the Surfel GI specular
contact crevice ray. Say if you want those locked as well.

---

## 6. Phase 3 — `SystemHardwareProfile` (greenfield on this base)

Absent at `82be297`; only the inline `LowVramBudgetAdapter` test exists (`588–590`).

| Dimension | Detection | Adaptation |
| :--- | :--- | :--- |
| GPU tier + true hardware RT | `VkPhysicalDeviceProperties2`, `VK_KHR_acceleration_structure` + `VK_KHR_ray_query`, vendor / device id | Tier 3 hardware RT · Tier 2 software CWBVH8 ≥ 6 GB · Tier 1 software CWBVH8 ≤ 4 GB · Tier 0 integrated |
| Live VRAM budget | device-local heap size, `VK_EXT_memory_budget` when exposed | pool eviction on engine switch, buffer formats, maximum internal trace resolution |
| Physical cores vs threads | `GetLogicalProcessorInformationEx` / Linux topology | bake lane count, keeping one core free for event pumping |
| Storage medium | `IOCTL_STORAGE_QUERY_PROPERTY` / `/sys/block/*/queue/rotational` | parallel cache reads on SSD, single sequential pack on HDD |
| System RAM | `GlobalMemoryStatusEx` / `sysinfo` | shared-geometry retention cap |

Delivered as `Engine/Configuration/SystemHardwareProfile.{h,cpp}` with a `FrontierTiming.log` header line
(`Adapter | VRAM | TrueRT | CPU Cores/Threads | Storage | AutoTier`). **No behaviour change in this phase** — detection
and logging only; the existing `LowVramBudgetAdapter` keeps driving behaviour until the tiers are proven.

---

## 7. Phase 4 — Startup Baking + Persistent Caches (greenfield on this base)

| Item | State at `82be297` | Work |
| :--- | :--- | :--- |
| CWBVH8 BLAS disk cache | **absent** (no `.cwbvh8` reader/writer) | versioned header + content hash + checksum, stable cache directory |
| CWBVH8 build threading | single-threaded (only an ISA prewarm thread exists) | job list sorted largest-first, worker lanes = physical cores − 1 |
| Surfel LOD cache | `.cache/SurfelLodBaked/*.fslh`, CWD-relative, single-threaded | stable directory, parallel bake, shared with the Project browser |
| Legacy flat BVH4 on startup | built when `TotalInstancedLevel0Triangles ≤ 300000` (`7583`, `7957`) | skip when the active engine never reads it — **only after confirming no engine on this base needs it** |
| HDD vs SSD | not detected | sequential pack on HDD, parallel reads on SSD |

Each item is its own commit with a before/after timing line from your `FrontierTiming.log`.

---

## 8. Phase 5 — Hardware RTX (greenfield on this base)

`WorldHardwareRtAccelerator` does not exist at `82be297`. What exists: extension enablement in `VulkanInterchange.cpp`
(`235–380`) and a working BLAS/TLAS + Slang `RayQuery` reference in `BakingAccelerationStructure.cpp`.

| Step | Work | Gate |
| :-: | :--- | :--- |
| 1 | Per-asset GPU BLAS + per-frame GPU TLAS for the world renderer, software CWBVH8 untouched | GTX path must be bit-identical in behaviour |
| 2 | Slang `RayQuery` specialization behind the existing `TraceScene*` abstraction, one call site at a time | each call site compared against the software result |
| 3 | Path tracer / High-End GI on hardware rays | TDR-safe sample budgets per tier |

Software CWBVH8 stays the default on your GTX 1650 SUPER; RTX is opt-in by detected tier.

---

## 9. Rules I Will Follow

1. One change per commit, pushed to `arena/433e09d9-frontier`; no other branch.
2. No change without a verified defect or a measurement on this base.
3. `ec824ef` / `2d338eb` are never used.
4. Every phase stops for your result before the next begins; if a phase fails its check I revert that commit rather than
   stack a second guess on top.
5. No shader dithering is reintroduced without your explicit decision.

---

## 10. What I Need From You

| # | Ask |
| :-: | :--- |
| 1 | Green light to start **Phase 1.1** (the two-line switch fix + VRAM log). |
| 2 | Your Phase 0 observations, especially High-End GTX shadows on `82be297`. |
| 3 | The penumbra decision in §5: (a) hard stable edge, or (b) fixed-pattern soft penumbra. |
