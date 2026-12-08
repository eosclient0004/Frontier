# Autospace

Marketing site for **Autospace** — a racing game set in the quiet machinery of the
frontier. Static HTML, one stylesheet, two small ES modules. No build step, no
dependencies.

## Run it

```bash
python3 -m http.server 8080 --bind 0.0.0.0
# open http://localhost:8080
```

Any static server works. Modules require HTTP (not `file://`).

## Structure

```
index.html            Landing page: hero, modes, circuits, systems, garage, CTA
privacy.html          Privacy policy (Epic Games–aligned disclosure)
css/site.css          Design tokens + all components
js/vehicle.js         Parametric vehicle renderer (SVG side + top elevations)
js/site.js            Landing behaviour: paint, tabs, circuit map, reveals
js/legal.js           Legal page: TOC tracking, reading progress
assets/fonts/         Inter (variable) + JetBrains Mono, self-hosted
assets/img/logo.png   Favicon
```

## Design notes

- **One accent.** A single bright green (`--accent: #62ff9b`) carries every
  highlight, glow and state. No secondary hue anywhere in the UI.
- **Type.** Inter for everything; JetBrains Mono only for labels, metadata and
  numeric readouts. Weights 150–300 for display, 400–500 for body.
- **Motion.** Physical easing only (`cubic-bezier(.16,1,.3,1)`), small travel
  (8–16 px), one reveal per element, pointer parallax capped at 5 px. All of it
  is disabled under `prefers-reduced-motion`.
- **Surfaces.** Near-black (`#060707`) with 1 px hairline borders at 8% white.
  No shadows except the car's drop shadow and accent glows.

## The vehicle

`js/vehicle.js` is adapted from the **Frontier Vehicle HMI demo** (`js/car.js`),
which drew a parametrised vehicle as resolution-independent SVG so one shared
paint state could drive every view. That idea is kept here:

- `carSide(paint, opts)` — side elevation used in the hero, mode previews and
  garage grid.
- `carTop(paint, opts)` — top-down elevation from the HMI's perception view,
  revealed on garage card hover.
- `PAINTS` — one catalogue shared by the hero picker and the game.

Changing the paint in the hero re-renders every car on the page, including the
garage thumbnails.

## Privacy

`privacy.html` follows the disclosure structure Epic Games applies to the games
and services it distributes: controller identity, scope, categories collected,
purposes and legal bases, platform and Epic Online Services responsibilities
(including Kids Web Services and cabined accounts), sharing, children's privacy
with parental consent and the 14-day / 18-month deletion rules, cookies, retention,
security, international transfers, rights (GDPR, CCPA/CPRA, LGPD, APP), regional
supplements, change notice and a Data Protection Officer contact.

It is a template. Placeholder addresses (`autospace.game`) and the entity
description need to be replaced with the real studio's details before launch.

## Accessibility

Skip link, visible focus rings, keyboard-operable tabs (arrow keys), ARIA states
on paint swatches and circuit selection, labelled progress bars, semantic
headings, and reduced-motion support throughout.
