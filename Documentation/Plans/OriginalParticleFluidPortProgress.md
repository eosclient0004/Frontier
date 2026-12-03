# Original Particle Studio → Fluid workspace: port progress

## Source and destination

- Original particle-only reference: `SultanAladin/Frontier-OLD`, `arena/4c9015d5-frontier` (`624883b`), `Experimental/ParticleEditor/`. The same files are now preserved at `Experimental/ParticleEditor/` on this branch. The later `ParticleEditor Final` is **not** this reference.
- Fluid destination: `Experimental/FluidEditor/`, imported from `SultanAladin/Frontier-1`, `arena/fa8c2344-frontier-1` (`949f7b7`). Its existing gas solver, force fields, tracers and debris are separate from the particle-cloud implementation.
- Current Fluid preview: port 8099; original particle-only preview: port 8083. Importing the workspaces did not make their visual output equivalent.

## Slice 1: original emission contract (implemented)

- `Experimental/FluidEditor/Engine/OriginalRecipeLibrary.js` is generated **from the original** `Engine/presets.js` by `GenerateOriginalRecipes.mjs`; at present it contains one supported recipe, **Sparks**, with all the source fields copied without translation or a Fluid template substitution. `ParticleCatalog.js` exposes it as a *separate* source recipe registry and `createOriginalEmitter()`. An existing Fluid template with the same name is **not** source-equivalent.
- `OriginalParticleSequence.js` ports the original `hash` and `rnd` integer math from `ParticleEditor/Engine/shaders.js`; the original regular-emission fractional carry, ring cursor and uniform seed calculation from `ParticleEditor.js` / `Engine/engine.js`; plus the **kind 0, point-origin, streak-shaped** source `emitParticles` birth values (position, velocity, lifetime, colour, size, angle, spin and seed). It rejects all other source kinds/shapes rather than silently substituting an approximation.
- The source app uses variable wall-clock delta and `Math.random()` for bursts. The new contract chooses explicit 1/60-second ticks for regular emission; this is a *new deterministic playback contract*, not a claim that the unmodified source app has deterministic playback. The original source math is retained inside each tick.
- `Parity/OriginalParticleSequence.h` is a standalone C++20 mirror alongside the HTML reference. It is not yet a Vulkan renderer or linked into `Engine/`; this slice changes only `Experimental/` and `Documentation/` paths, which are not watched by the CI or Windows workflows.
- `OriginalParticleValidation.mjs` checks the generated recipe against the original preset, known WGSL hash vectors, 180 JS/C++ tick emissions and particle values, plus checkpoint replay. `FluidValidation.mjs` checks that the imported Fluid workspace still passes its existing validations, including static GLSL compilation when the validator is installed.

## What is **not** ported

- No original particles are drawn by Fluid yet. The existing `ParticleSimulation.js`, 71 Fluid particle templates and their old GLSL pipeline remain in the destination solely to avoid breaking the live Fluid workspace before a replacement can run. Their earlier Particle Studio interpretations **do not count as parity**.
- The full original WebGPU renderer, update physics, forces/wind, colour and geometry, fibres, molecular interactions, timed bursts, CPU preview, UI, all other recipes, C++ GPU integration and pixel comparisons remain outstanding. Even Sparks has only its source *emission* values ported, not a matched image.
- No C++ visual screenshot was captured for this emission-only slice; no visual-parity claim is made.

## Next implementation sequence

1. Give the original recipe a dedicated particle-cloud backend behind the Fluid layer-stack interface (not a reinterpretation via the old Fluid particle shader). Persist its source recipe ID, explicit seed, tick and checkpoints; leave the gas and force-field modules intact.
2. Port source update physics, wind/force layout, alpha/additive streak raster and shading, then compare captured reference vs Fluid images for Sparks. Add real backend output to the preview only when it renders.
3. Port each additional source effect family with its original algorithms, numeric parameters and parity tests. Replace the prior incorrect Fluid particle templates and remove their shader/renderer branches only after replacement coverage is validated. Preserve fluid tracers and debris.
4. With explicit approval for Actions, integrate the matching C++/Slang backend into `Engine/ParticleSpace/` and capture side-by-side offscreen output. Do not claim complete parity until both preview and C++ visual comparisons pass.

## Actions notice

The initial import included two `Exhibits/FluidEditor/Results/*.json` conversion records, a path watched by both workflows. **The import push inadvertently started Frontier CI and Frontier Windows Build without prior approval.** A cancellation attempt for each run returned HTTP 403 (`Resource not accessible by integration`). No additional watched path is changed in the emission slice. Do not push further `Exhibits/`, `Engine/`, `Automation/` or other watched paths without explicit approval. The run IDs are `47078355191` (CI) and `47078355233` (Windows). This is an error in workflow handling, not a claim that the checks were approved.

## Verification

```text
node Experimental/FluidEditor/OriginalParticleValidation.mjs
  Original emission: 4 WGSL hash vectors, 180 C++/JS source particles,
  180 fixed ticks, checkpoint replay; PASS
node Experimental/FluidEditor/FluidValidation.mjs
  Fluid Studio validation passed (54 presets, 71 existing templates)
```
