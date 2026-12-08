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
| mouse drag / double-click for pointer lock | look |
| `W A S D` | drift |
| `Space` / `Shift` | rise / sink |
| `E` (or click) | scan the specimen under the reticle |
| `F` | free-cam toggle |
| `C` | cinematic fly-through |
| `H` | hide HUD |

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
