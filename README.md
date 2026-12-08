# FRONTIER — Level 04: The Hollow Deep

A playable, fully procedural WebGL level. **Air below, sea above**: an air-filled
cavern beneath the ocean floor, with the water sheet overhead, Snell's window,
caustics below, god rays, kelp forests, boid schools, sharks, a humpback, a manta,
jellyfish, sea turtles, a crab, an electric eel, a shipwreck with its engine
block, hydrothermal vents, and the Dry Altar.

Everything is generated at runtime — there are no image, model or audio assets.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static build in dist/
```

## Controls

| input | action |
| --- | --- |
| mouse drag, or drag to the screen edge | look |
| `W A S D` / arrows | drift |
| `Space` / `R` | rise |
| `Shift` / `Q` | sink |
| `E` (hold) | boost — kicks the drift up to ~2× |
| click, or `X` / `V` | scan the specimen under the reticle |
| `C` | cinematic fly-through |
| `M` | mute ambience |
| `H` | hide HUD |

The HUD tracks **species logged**, **depth** below the sea sheet, **oxygen**
(tethered to the altar, refills when you return), and **pressure** in hPa —
which climbs as you sink toward the cavern floor.

## Objectives

1. Survey **The Dry Altar** — the seamount that grows to meet the sea.
2. Get inside the circuit of the **electric eel**.
3. **Touch the sea** from below: rise to the water sheet and break it.

## Structure

```
src/
  main.js                 renderer, world assembly, loop, HUD, audio unlock
  world/
    terrain.js            eroded basin, boulders, spires, vertex-coloured seafloor
    waterCeiling.js       underside of the sea: Snell's window, TIR, caustics
    godRays.js            volumetric shafts, dust motes, caustic veil
    kelp.js               kelp forest, seagrass, sea fans, sponges, glow bells
    wreck.js              the Ship Grave: hull, engine block, propeller, coral
    vents.js              black smokers, plumes, tube worms, bacterial mats
    altar.js              the Dry Altar landmark
    lighting.js           key/rim/spot rig
  creatures/
    fishModel.js          procedural lofted fish + presets
    boids.js              boid flocking schools (instanced)
    megafauna.js          sharks, whale, manta, jellies, turtle, electric eel, crab
  fx/
    postfx.js             bloom + grade (aberration, grain, vignette, flash)
    plankton.js           bioluminescent plankton that reacts to the player
    sound.js              procedural ambience (WebAudio, no files)
  player/controller.js    weightless drift controller + cinematic camera
  level/objectives.js     oxygen tether, altar survey, the surface breach
  lib/                    noise, textures, shader helpers, material patches
```

## Validation

The level ships with two offline checks, both runnable without a GPU or browser:

```bash
node tools/shader-scan.mjs   # emits /tmp/qa/shader-payload.txt + captures
```

`shader-scan.mjs` instantiates the whole scene, captures every shader program
(hand-written `ShaderMaterial`s plus three's own generated programs with
`onBeforeCompile` applied), expands includes and `#pragma unroll` loops, and
serialises them into a payload for a native GL ES 3.1 compiler. It also runs a
static **guard** that fails the run if any source file assigns `gl_FragColor` —
the compile harness renames that symbol, so a leftover would otherwise be
masked and crash at runtime. Compiling the payload with `tools/glslc.c` against
SwiftShader validates all 228 programs; see `tools/README.md` for the full recipe.
