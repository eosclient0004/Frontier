# ABYSSAL — a 3D fish library

Five reef and pelagic species, built procedurally in Three.js: every scale, spot, bar and
fin ray is painted onto generated textures from reference photographs, every body is a
lathe of measured cross-sections, and every animal swims on a kinematics model taken from
the fish-swimming literature rather than a hand-tuned wiggle.

```
npm install
npm run dev        # http://localhost:5173  (binds 0.0.0.0)
npm test           # geometry + texture + behaviour + GLSL validation
```

## The five specimens

| Species | Form | Motion | Signature behaviour |
| --- | --- | --- | --- |
| **Ocellaris clownfish** *Amphiprion ocellaris* | 8–11 cm, three white bars with black margins, rounded caudal, fan pectorals | subcarangiform, stiff and darty | obligate anemone dweller: hovers over its host, charges intruders, tail-beats, yawns |
| **Yellow tang** *Zebrasoma flavescens* | 20 cm disc body, steep head, down-turned snout, white scalpel at the peduncle | acanthuroid: pectoral-only cruising, body barely undulates | grazes turf algae in place; erects dorsal and presents the scalpel when pressed |
| **Betta** *Betta splendens* | 7 cm, halfmoon caudal at 180°, huge anal and dorsal | slow laboured undulation, heavy fin drag | opercular flare doubles its apparent size; rises for a labyrinth gulp of air |
| **Porcupinefish** *Diodon holocanthus* | 30 cm oval, two-rooted spines over body and head, fused beak | ostraciform: rigid trunk, all propulsion on the pectorals | inflates to 2–3× volume with an elastic stomach; spines erect as it swells |
| **Mahi-mahi** *Coryphaena hippurus* | up to 2.1 m, bull forehead, single dorsal from nape to tail, lunate caudal | carangiform burst, Strouhal ≈ 0.3, no swim bladder | patrols the water column, accelerates to a burst, flushes the prey school |

Dossiers in the UI (`src/data/species.js`) carry the full morphology, behaviour,
swim-gait bars, size/depth/diet/range/IUCN data and the sources each entry came from.

## How the fish are built

**Geometry** (`src/fish/geometry.js`) — each species is a table of cross-sections
(`width`, `height`, `cy` per station) plus a dorsal/belly profile. A shape object turns
that into `section(t, θ)`, `surface(t, elevation)` and `midAt(t)`; the body mesh is a
160 × 60 lathe, fins are parametric sheets with their own ray/UV convention, the eye is a
sphere with an equirectangular iris, and the puffer adds ~170 instanced spines.

**Texture** (`src/fish/textures.js`) — a small CPU raster toolkit (`Img`, `paint`,
`fbm`, `spotField`, `eyeSocket`, `paintFin`) paints 1024 × 512 albedo plus a
half-resolution roughness map and a normal map derived from the painted height field.
All five species generate in ~5 s total, on a worker-free path with a frame yield between
species so the loading checklist animates.

**Shading** (`src/fish/materials.js`) — `MeshPhysicalMaterial` with `onBeforeCompile`:
a travelling lateral wave `A·sin(2π(f·t − x/λ))` under a carangiform envelope
`A/L = 0.02 − 0.08(x/L) + 0.16(x/L)²`, trailing-edge fin flutter, flare about the fin
attachment curve, normal correction from the wave slope, and projected caustics on the
skin. Fins are translucent, double-sided and additive-free; the betta adds iridescence.

**Behaviour** (`src/behavior/behaviors.js`) — one `FishAgent` per animal with a small
state machine (cruise / graze / hover / charge / flee / display / gulp / burst / patrol),
steering with bounded turn rate and depth preference, plus per-species triggers the UI
and clicks fire. A `PreySchool` of 30 instanced silversides boids about the reef and is hunted by the mahi.

## Controls

`1`–`5` select a specimen · `A` aquarium / specimen camera · `S` studio orbit ·
`X` x-ray · `N` anatomy labels · `Space` pause · `Esc` reset · `←`/`→` step specimens.
Drag to orbit, wheel to zoom (2.6–34 units), click a fish to fire its signature
behaviour, double-click for studio lighting.

## Verification

The sandbox this was built in has no WebGL and no browser binary, so the scene was
validated three ways instead of by screenshot:

- `scripts/smoke.mjs` — proportions against published measurements, fin topology,
  texture structure and alpha, shader injection, puffer spines and inflation, and a 90 s
  multi-agent simulation (no NaNs, no fish leaving the tank, all triggers firing).
- `scripts/shader-check.mjs` — rebuilds the exact GLSL three would compile (ShaderLib +
  our injections + resolved chunks), runs it through a real GLSL parser and checks that
  every varying the fragment stage reads is written by the vertex stage. A deliberate
  syntax error was injected to confirm it fails loudly.
- `scripts/render-preview.mjs` — an offline z-buffered software rasteriser that renders
  the actual `createFish` meshes in linear light with an ACES-style tonemap, producing
  side, three-quarter, albedo and per-fin plates in `preview/`.

If a GPU refuses a shader at runtime the page now shows the compiler message instead of
a black canvas (`#fatal` overlay in `index.html`).

## Reference images

`public/refs/` holds eight resized reference photographs — clownfish (whole animal and a
scale close-up), yellow tang, betta, porcupinefish (whole animal and a face detail) and
mahi-mahi (two views) — used to pick every palette, marking and fin shape. They are shown
in each dossier's "reference plates" strip.
