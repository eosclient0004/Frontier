# Autospace — marketing site

Static site for **Autospace**, the open-world racing game. No build step, no
dependencies, no third-party requests at runtime: fonts are self-hosted and the
hero car is drawn procedurally in WebGL.

```
Website/
├── index.html          landing page
├── privacy.html        privacy policy (Epic Games Store / EOS aligned)
├── serve.py            zero-config local server (port 8130)
└── assets/
    ├── css/site.css    design tokens + every component
    ├── js/car.js       WebGL car scene (no libraries)
    ├── js/site.js      nav, reveals, controls, consent, legal TOC
    ├── fonts/          Inter (variable) + JetBrains Mono, self-hosted
    └── img/favicon.svg
```

## Run

```bash
cd Website
python3 serve.py          # http://localhost:8130
```

ES modules need to be served over HTTP — opening `index.html` from the file
system will not load `assets/js/*`.

## Design notes

- **Palette:** graphite surfaces, off-white text, and a single accent —
  `#3df58e`, used only for glow, focus, hairlines and the car's light
  signature. There is no second hue anywhere in the CSS.
- **Type:** Inter for everything, JetBrains Mono for labels, spec keys and
  numbers. All numerals are tabular.
- **Motion:** under 600 ms, one idea per element — reveal on scroll, underline
  sweep on nav, 1px lift on buttons, tweened paint on the car. Everything is
  disabled under `prefers-reduced-motion`.
- **Layout:** 1220px measure, 1px hairline dividers instead of cards-on-cards.

## The car

`assets/js/car.js` builds the AX-01 concept procedurally — no models, no
textures:

- a **lofted body** driven by 17 keyframed sections (width,
  floor, fender flare, shoulder, deck, chamfer), with the section ring closing
  across the floor rather than through it;
- a separate **canopy loft**, a painted spine, splitter, skirts, diffuser,
  wing, and five-spoke wheels with green centre caps;
- a **hand-written WebGL shader**: Blinn-Phong plus a procedural studio
  environment (overhead softbox + a green strip behind the car so the paint
  picks up the accent), ACES-style tone curve, fresnel on glass.

It renders two instances — the hero stage and the garage — both orbitable by
drag, both idling on a slow turntable that pauses under reduced motion. If
WebGL is unavailable the scene falls back to a Canvas2D side profile.

## Privacy

The privacy policy is written against the checks Epic applies in **Brand Review**
for Epic Account Services: it is public, names a legal entity and contact
details, describes what is collected and why, covers EOS specifically, states
retention, and explains how to have data deleted. Anything still to be filled
in with real company details is marked with a green dotted underline
(`class="ph"`).

The site itself sets one local-storage key (`autospace.consent.v1`) and nothing
else; optional analytics stay off until consent is given.
