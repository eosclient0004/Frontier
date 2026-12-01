# 🧩 3D Surfel GI — Deterministic 4-Tier Hybrid + 3-Step Joint SVGF (Completion Report)

> **TL;DR**: `SurfelGiRenderPass` is signed off on the **deterministic 4-tier hybrid direct** + **3-step joint SVGF**
> architecture. Multi-bounce lighting is **gathered**, not traced iteratively per frame: each surfel traces **1 cosine
> hemisphere ray per sample slot** (2–3 slots, adaptive) that terminates in the radiance cache, while **8 warmup radiosity
> sweeps** (default `SurfelWarmupBounces = 8`) prime the cache so bounce 1…8 are visible from frame 1. Reflections are a
> single-bounce cache gather with **M = 4 RIS** candidates. The remaining defect — a **hard "point-light" shadow while a
> light is being dragged that re-softens once the drag stops** — was a motion-lock bug in the emitter sampling policy and is
> fixed here.

---

## 🔴 1. The dragged-light "hard shadow" defect (root cause & fix)

| Item | Finding |
| :--- | :--- |
| **Symptom** | Dragging an emissive orb / area light / IES fixture in the viewport renders a **razor-sharp** shadow silhouette as if the emitter were a point light; releasing the gizmo makes it **soften** into the correct penumbra. |
| **Not the denoiser** | The 3-step SVGF à-trous filter is *spatially stationary* — it cannot manufacture a sharp edge on a motion frame and then soften it later. The gradient lived in the **raw** Pass 3 output. |
| **Root cause** | `ComputeDeterministicShadowXi()` in `SurfelDirectLighting.slang` returned a **constant `float2(0.5, 0.5)`** whenever `SunMoved \|\| GeomMoved \|\| ShadowSettle` (local lights: `GeomMoved \|\| ShadowSettle`) was set. `ShadowSettleFramesRemaining = 6` is armed on **every** light move (`LightsChanged`), so during a drag **every ray hit the same fixed point of the emitter footprint** → the shadow degenerated to that of a point light. Once motion stopped, the periodic 4-frame R2/STBN cone sampling resumed and the true penumbra returned. |
| **Fix** | Motion frames now **rotate the STBN rank pair once per frame** (`Phase = FrameIdx + (RayOrdinal & 3u)`) instead of freezing it, so every drag frame is a fresh stratified sample of the **whole** emitter cone (Sun angular disc, area-quad extents × softness, IES/point radius). Steady state keeps the original periodic 4-frame cycle, which is what preserves zero-shimmer. |
| **Ghosting impact** | None. Pass 4b (`SurfelShadowTemporal`) still hard-resets `SunVis` / `LocalVis` to the current frame on `SunMoved` / `GeomMoved` / `LightsChanged` / settle frames, so each drag frame is a variance-only estimate rather than a temporal accumulation. |
| **Files** | `Engine/Shaders/SurfelGi/SurfelDirectLighting.slang` (emitter sampling policy + docs), `Exhibits/SurfelGiValidation.cpp` (new Check 22). |
| **Regression guard** | `SurfelGiValidation` Check 22 mirrors the exact `SurfelSampleBlueNoise2D → SurfelSampleR2` phase policy and the emitter-offset construction in CPU, then asserts: motion frames produce **6/6 distinct** emitter samples per surface pixel (legacy lock produced **1**), mean emitter offset **0.413 m** for a `0.62 m` radius emitter (uniform-disc expectation `2R/3 = 0.4133 m`), open-penumbra fraction **99.9 %**, rim-jammed fraction **11.7 %** (analytic uniform value `1 − 0.94² = 11.6 %`), and that the steady-state cycle stays exactly 4-periodic. |

### 1.1 Why an image-space test was rejected

Two candidate pixel metrics were implemented and measured against a deliberately reverted (motion-locked) shader build:
steep-gradient pixel fraction and drag-frame-vs-converged-frame RMSE. Both separated the two builds by **< 8 %**
(`0.0089` vs `0.0085` RMSE) because the à-trous filter smooths the raw sharp edge on the very same frame — the honest
conclusion is that a filtered 240×135 SwiftShader frame cannot prove the policy change. The deterministic CPU mirror above
tests the actual arithmetic instead and fails loudly if the lock is reintroduced.

---

## 🟢 2. Multi-bounce answers (as implemented)

| Question | Answer | Source |
| :--- | :--- | :--- |
| How many **GI bounces**? | **1 traced bounce per sample slot per frame**, accumulated over **8 warmup sweeps** (`SurfelWarmupBounces = 8`, clamp `2..12`) at scene load. Because sweeps chain `Bounce_n → Bounce_(n+1)` through the surfel SH1 radiance cache, **up to 8 orders of bounce are present from frame 1**; steady state then refines the same cache with 1–8 rays/surfel on a variance-adaptive cadence. | `SurfelGiRenderPass.cpp` (`WarmupPasses`), `SurfelRadiosityIntegrate.slang` (`EvaluateWorldSurfelGi` gather) |
| Rays per surfel? | `SurfelGiTier == HighFullDynamic` → **3**, otherwise **2** (`GiTraceKnobs.x`); the adaptive compactor adds `+1…+2` for fresh/high-variance surfels (cap 8) and drops converged surfels to **1** ray. | `SurfelActiveCompact.slang`, `SurfelGiRenderPass.cpp` |
| Cadence? | 1/1 (warmup, fresh), 1/2 (high variance / inconsistent), 1/4 (converging), **1/8** (converged quiet) — per-surfel interleaved. | `SurfelActiveCompact.slang` |
| Bounce-energy scaling | Radiance cache gather is multiplied by `clamp(SurfelGiIntensity, 0, 2.5)` (`min(1.30, …)` gain) with SH1 cell-local coplanar diffusion and MSME variance contracting. | `SurfelRadiosityIntegrate.slang` |
| How many **reflection bounces**? | **1** secondary ray per half-res sample (M = 4 RIS candidates scored against local SH1), terminating in the **same** surfel radiance cache — so reflections inherit the cache depth (up to 8 bounces of lighting) with **no** secondary path explosion. `BVH_Full` mode traces a full-res single ray with zero RIS. | `SurfelGlossyReflections.slang` |
| Denoiser | 2 stages: (1) joint temporal reprojection with neighbourhood variance clamping, (2) **3-step à-trous** (`StepSize = 1, 2, 4` → 17×17 receptive field in 27 taps) jointly filtering direct diffuse+specular, `SunVis`, and Hi-Z GTAO. Not a mip/ML denoiser, and not the cause of the drag artifact. | `SurfelShadowTemporal.slang`, `SurfelSvgfAtrous.slang` |

---

## 🟢 3. Verification

| Suite | Result |
| :--- | :--- |
| `./build/SurfelGiValidation` (live Vulkan / SwiftShader) | **51 PASSED, 0 FAILED** (was 49; +2 new emitter-penumbra checks) |
| New Check 22 | `MeanOffset=0.4130 m`, `OpenPenumbraFrac=0.999`, `RimJamFrac=0.1174`, `DistinctFrames=6 (LegacyLocked=1)` |
| Unchanged guards | Tier 0 Sun rotation zero-ghosting `Frame1DeltaRMSE=0.0948` / `GhostDrift=0.0055`; 100-light hybrid `Lums=115 Pods=44 StaticClipmap=ACTIVE`; Mode 0 `118.3`, GI shimmer `0.0114`, magenta miss `0.0000 %` |
| Shader build | All 13 Surfel GI SPIR-V shaders recompiled with `slangc -O3`; `SurfelDirectLighting.comp.spv` 88,352 B |
