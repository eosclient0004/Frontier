# Frontier — procedural city forge

A real-time, fully procedural **city + hero tower generator** built with TypeScript and three.js.
Nothing is imported: every texture is baked on the CPU at load, every material is authored in code,
and every building element is generated with real dimensions in metres.

It exists to answer three questions:

1. **What does the building look like finished, at AAA detail?**
   Cleanly separated ground floor, facades, lobbies, typical floors and crown.
2. **How was it built?** A 0 → 100 % construction sequence stages every element
   (piles → raft → core → columns → beams → slabs → rebar → facade → services → fit-out).
3. **What is left after the bomb?** A ruin state that dissolves the tower at a ragged
   collapse line and exposes the structure, rebar cages, ductwork and pipework inside.

```
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production bundle
```

---

## Modes

| Mode | What you get |
| --- | --- |
| **Final** | Delivered building. Facades closed, interiors fitted out, rebar hidden inside concrete. |
| **Build** | Autoplaying construction timeline with tower crane, climbing formwork, hoarding and laydown. Scrub or play at 0.5 / 1 / 2 / 4×. |
| **Ruin** | Post-blast city. Collapse line, glass knocked out, spalled concrete, exposed cages, rubble, snapped rebar, fires, embers, drifting smoke, falling ash, vines. |

Camera presets: **Street · Aerial · Lobby · Crown · Core** (`Core` also sets the section cut to 52 %).

## Controls

* **Program** — floors (8–52), width, depth, fin depth, facade system (fin / unitised curtain / ribbon), glass tint, podium, sky lounge, seed.
* **District** — blocks per side (3–7), density, LOD (low / med / high), seed.
* **Ruin** — damage, blast centre (x / z), blast radius, fire, ashfall, flora.
* **Light** — time of day 5–21 h, sun azimuth. Night lights the windows from the *same* merged meshes.
* **Layers** — facade, structure, rebar, MEP, interior, context city, street props, environment. Toggling rebar/MEP/interior is the fastest way to read the building.
* **Section cut** — clips the hero through its long axis in the shader (`uCutX`), so you can look straight through the floor plates at the slab reinforcement, duct runs and partitions without rebuilding geometry.
* **Quality** — GTAO, bloom, shadows, grade.

Keyboard: `1` final · `2` build · `3` ruin · `space` play/pause · `L` layers · `H` panel · `R` reseed.

---

## What is actually modelled

Every level of the hero tower is generated from a `Level` record (floor-to-floor height, footprint,
setback, birth progress), so the building is a stack of real construction phases rather than a box:

**Structure** — bored piles with pile caps, raft, retaining/basement walls, lift core with wall
openings, columns on a deforming grid, primary + secondary beams, floor slabs with penetration
voids, upstands, stairs, parapet.

**Rebar** (`rebar` group, hidden in Final) — column cages (8 verticals + hoops), beam cages with
stirrups along every perimeter band, slab edge bars bent out of the slab, core wall verticals,
stirrups in the wall mesh. This is what the ruin mode is built to show.

**MEP** — supply/return duct runs with VAV boxes, chilled-water pipework, sprinkler mains and
branch lines with heads, cable trays, fire risers, drainage, condensate, vertical services in the
core shafts, plant room AHUs and chillers, roof cooling towers, lift machine room.

**Facade** — per-level mullions, transoms, vision glass, spandrel glass, stone piers, vertical fins
with adjustable depth, corner posts, entrance canopy, crown light band, BMU rail, solar array.

**Interior** — lobby (reception, security lane, feature stair through the double-height void,
seating, planting, escalator-free circulation), lift lobby with doors, typical floor (partitions,
glazed meeting rooms, desks, ceiling rafts, floor boxes), sky lounge (bar, lounge, dining),
roof terrace and rooftop plant.

**Site** — plaza, paving bands, kerbs, trees, benches, bollards, street lights, basement excavation
pit with shoring, tower crane (mast climbs with progress), hoarding, site offices, laydown, climbing
formwork deck, containment netting.

**District** — a 3–7² block grid of context buildings in five styles with rooftop clutter, ruin
tops, streets with markings, parked cars, traffic, street lighting, a park, and a skyline ring.

---

## How the animation works

All per-element animation runs **on the GPU**; nothing is walked per frame on the CPU.

Each merged geometry is given three extra attributes at build time (`src/core/geom.ts`):

| attribute | meaning |
| --- | --- |
| `aCenter` | the element's own centre — geometry grows out of it |
| `aBorn` | construction progress 0…1 at which the element appears |
| `aRuin` | world height above which collapse culls the element (1e5 = never) |
| `aRand` | stable per-element random, used for window lighting and panel knockout |

`src/render/fx.ts` patches `MeshStandardMaterial` (and the shadow depth material) via
`onBeforeCompile`, sharing one uniform block:

* **grow** — `transformed = mix(aCenter, position, ease((uProgress - aBorn) * 26))` while `uGrow = 1`
* **collapse** — discard above `uRuinY` with fBm raggedness; context buildings use their own `vRuin`
* **blast** — distance-based damage mask from `uBlast` / `uBlastR`
* **spall** — two-octave fBm plate mask on concrete, so rebar appears where concrete has fallen off
* **knockout** — per-panel random vs damage for glass
* **night** — emissive window grid driven by `aRand`, so a merged facade lights up window by window
* **ash / char** — upward-facing ash accumulation and soot mottling
* **section cut** — `vLocal.x > uCutX` discard

Materials carry `customProgramCacheKey`, so each flag combination compiles once.

---

## Verification

No browser is available in the build sandbox, so correctness is checked headlessly:

```
npm run typecheck            # tsc --noEmit, strict
npx tsx scripts/smoke.ts     # builds every configuration, validates geometry + materials, prints tri counts
npx tsx scripts/shadercheck.ts  # applies the FX patches to real three.js shaders and asserts the GLSL survived
```

`scripts/smoke.ts` shims just enough DOM/canvas for `Texture` baking, then runs a matrix of hero
programs, city sizes, ruin and construction layers, checking for NaN positions, missing materials and
degenerate buffers.

Reference numbers (measured in the sandbox): hero 24 floors ≈ 543 k triangles / 1.3 s,
hero 52 floors ≈ 1.47 M triangles / 3.0 s, 5×5 city ≈ 715 k triangles, texture bake ≈ 0.8 s.

## Layout

```
src/core/rng.ts        deterministic RNG, value noise, easing helpers
src/core/geom.ts       Builder — merged, batched geometry with FX attributes
src/render/textures.ts procedural tileable PBR texture sets (concrete, marble, rust, …)
src/render/fx.ts       shared uniforms + material patching + shadow depth material
src/render/materials.ts material library (hero / context / prop variants), tint, night
src/render/world.ts    renderer, sky, sun, GTAO → bloom → SMAA → output → grade
src/world/program.ts   level layout: lobby, mezzanine, typical floors, setbacks, crown
src/world/kit.ts       reusable detail kit: pipes, ducts, stairs, railings, lifts, furniture
src/world/heroInterior.ts  lobby, lift lobby, typical floor, sky lounge
src/world/heroMep.ts   floor services, basement plant, roof plant
src/world/hero.ts      assembles the hero tower (site → structure → rebar → facade → crown)
src/world/city.ts      district grid, context buildings, streets, park, skyline
src/world/ruin.ts      rubble, tilted slabs, snapped rebar, fires, embers, smoke, ash
src/world/site.ts      construction site: crane, hoarding, formwork deck, containment
src/state.ts           app state, stages, defaults
src/ui.ts              panel bindings, timeline, stats, keyboard
src/main.ts            boot pipeline, debounced rebuilds, modes, cameras, frame loop
```
