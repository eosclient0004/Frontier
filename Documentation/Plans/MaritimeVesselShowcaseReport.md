# Maritime Vessel Showcase — Non-Blocky Ship Architecture Comparison

- **Status**: 🟢 Live Interactive Preview (`0.0.0.0:8081/VesselShowcase.html`) — Validated (`0` Console/Shader Errors)
- **Date**: 2026-12-04
- **Interactive Workbench**: `VesselShowcase.html` (`Experimental/VesselShowcase/`)
- **Verification Renders**: `Exhibits/Images/VesselShowcase/01_*.png` .. `09_*.png` (`1280×720` WebGL 2)
- **Frontier Import Ready**: One-click `.OBJ` export per vessel (or full 4-ship fleet) directly compatible with `Engine/Interchange/GeometryInterchange.{h,cpp}`

---

## Fleet Comparison Table

Compare all four distinct non-blocky ship architectures floating on animated Gerstner ocean swells to choose the direction (or mix of classes) that best fits Frontier:

| Class | Vessel | Era / Role | Hull Form (Non-Blocky Geometry) | Dimensions (LOA × Beam × Draft) | Triangles | Signature Architectural Details | Best Gameplay / Level Fit |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- | :--- |
| **1. Historic Sail** | **HMS Sovereign** | 18th-Century Frigate (c. 1795) | Tumblehome oak hull, rising sheer, flared cutwater bow, round stern | `54 m × 13.7 m × 4.6 m` | `35,248` | Gilded beakhead figurehead, Nelson ochre gun-deck stripe, copper anti-fouling sheathing, 20 broadside cannons, stern cabin lantern, crimson ensign, wind-bellied square & jib sail plan | Adventure, exploration, historical naval combat, tall-ship sailing |
| **2. Classic Liner** | **SS Meridian** | 1930s Transatlantic Liner (c. 1936) | Knife-edge raked clipper stem, deep bow flare, cruiser stern, sheer camber | `148 m × 20.4 m × 7.9 m` | `60,766` | Smooth painted riveted steel hull, terraced curved promenade decks with steel mullioned glazing, glowing brass portholes, 12 double-ended lifeboats on Welin davits, twin raked crimson funnels, wire stays, Dorade vents | Hero landmark, luxury boarding interior, disaster/evacuation setpiece, period coastal city |
| **3. Modern Polar** ⭐ | **RV Borealis** | Contemporary Polar Research (2026) | Sculpted inverted Ulstein **X-Bow** ice-class hull, curved bilge & stern | `94 m × 19.2 m × 6.0 m` | `28,952` | Nordic cobalt-blue hull with safety-orange ice belt, cantilevered forward helideck, 360° reverse-raked mullioned glass bridge with swept airfoil wing pods, dual SATCOM radomes, hydraulic knuckle-boom crane, lab containers, stern oceanographic A-frame | Deep-sea expedition hub, ROV/submersible launch platform, frontier science & weather survival |
| **4. Modern Naval** | **F-114 Peregrine** | Contemporary Stealth Frigate (2026) | Wave-piercing raked bow with sonar bulb, continuous stealth knuckle chine & tumblehome | `118 m × 15.8 m × 5.0 m` | `24,538` | Matte NATO Haze Grey radar-absorbing hull, flat-faceted 4-sided enclosed phased-array radar pyramid, anti-glare bridge mullions, 57mm stealth main gun, 32-cell VLS, EO/IR turret, anti-ship missile canisters, aft NATO flight deck with parked naval helicopter | Modern tactical operations, maritime patrol, escort missions, high-speed intercept |

---

## Visual Verification Gallery

All four vessels were rendered live in WebGL 2 on the animated 6-wave Gerstner ocean with live buoyancy pitch/heave/roll, Kelvin V-wakes, waterline foam collars, and analytic `fwidth`-antialiased hull livery shading.

### Full Fleet Formation (Scale Comparison — `54 m` to `148 m`)

![Full Fleet Formation](../../Exhibits/Images/VesselShowcase/09_FleetFormation_All4.png)

### 1. HMS Sovereign — 18th-Century Three-Masted Sailing Frigate

| Hero 3/4 View (Golden Hour) | Low Bow Waterline View |
| :---: | :---: |
| ![HMS Sovereign Hero](../../Exhibits/Images/VesselShowcase/01_Frigate_Hero.png) | ![HMS Sovereign Bow](../../Exhibits/Images/VesselShowcase/02_Frigate_BowLow.png) |

### 2. SS Meridian — 1930s Transatlantic Ocean Liner

| Hero 3/4 View (Golden Hour) | Low Clipper Bow View (Atlantic Noon) |
| :---: | :---: |
| ![SS Meridian Hero](../../Exhibits/Images/VesselShowcase/03_OceanLiner_Hero.png) | ![SS Meridian Bow](../../Exhibits/Images/VesselShowcase/04_OceanLiner_BowLow.png) |

### 3. RV Borealis — Modern Inverted X-Bow Polar Research Vessel

| Hero 3/4 View (Atlantic Noon) | Low X-Bow View (North Sea Squall) |
| :---: | :---: |
| ![RV Borealis Hero](../../Exhibits/Images/VesselShowcase/05_PolarResearch_Hero.png) | ![RV Borealis Bow](../../Exhibits/Images/VesselShowcase/06_PolarResearch_BowLow.png) |

### 4. F-114 Peregrine — Modern Stealth Naval Frigate

| Hero 3/4 View (North Sea Squall) | Integrated Stealth Mast Detail (Atlantic Noon) |
| :---: | :---: |
| ![F-114 Peregrine Hero](../../Exhibits/Images/VesselShowcase/07_StealthFrigate_Hero.png) | ![F-114 Peregrine Detail](../../Exhibits/Images/VesselShowcase/08_StealthFrigate_Detail.png) |

---

## Naval Architecture Engineering (Why Zero Blockiness)

Every vessel is constructed from parametric naval-architecture loft curves rather than stacked boxes:

1. **Station-by-Station Catmull-Rom Hull Lofting (`Experimental/VesselShowcase/HullLoftBuilder.js`)**:
   - Each hull defines smooth longitudinal waterline curves, keel depth profiles, rising bow/stern sheer curves, and per-station cross-section flare/tumblehome/chines (`72–88` longitudinal stations × `26–28` girth divisions) with cambered weather decks and smooth curved bulwarks.
2. **Analytic Anti-Aliased Hull Livery (`Experimental/VesselShowcase/VesselMaterials.js`)**:
   - `ConstructPaintedHullMaterial` uses normalized sheer-following hull UVs and GLSL `fwidth` smooth transitions to paint copper sheathing, boot-top waterlines, Nelson gun-deck ochre bands, and curved sheer stripes with razor-crisp edges and subtle wet waterline sheen—zero polygon stair-stepping.
   - Procedural offline PBR `CanvasTexture` sets provide welded horizontal hull strakes, horizontal caulked oak planking, teak weather decking, stitched canvas sailcloth, helideck markings, and individually framed mullioned glazing with selective warm interior illumination.
3. **Coupled Ocean Surface Optics (`Experimental/VesselShowcase/OceanOptics.js`)**:
   - 6-directional Gerstner wave GLSL ocean shader with physical Schlick Fresnel reflections, sun specular glint, subsurface turquoise wave-crest scattering, vessel-tracked Kelvin V-wakes, bow foam collars, and coupled CPU pitch/roll/heave buoyancy.

---

## Interactive Controls & Native Frontier Engine Export

Open the live showcase on port `8081` (`VesselShowcase.html`) to inspect any vessel interactively:

- **Switch Ships**: Keys `1`–`4` for individual vessels, `5` for side-by-side **All 4 Fleet** comparison.
- **Inspect Angles**: Drag to orbit, scroll to zoom, or click **Hero 3/4**, **Bow Low**, **Broadside**, **Stern**, and **Detail** camera presets.
- **Lighting & Weather**: Switch between **Golden Hour**, **Atlantic Noon**, **North Sea Squall**, and **Blue Twilight**, plus adjust the **Sea State** swell slider (`0%` glassy calm to `100%` heavy ocean swell).
- **Geometry Inspection**: Toggle **Hull Lines** wireframe overlay to inspect the smooth naval-architecture loft topology directly.
- **Export to Frontier C++ Engine**: Click **Export .OBJ** to download the full-resolution mesh ready for `Engine/Interchange/GeometryInterchange` (verified via headless validator on `RV Borealis`: `981,496` bytes, `18,329` vertices, `28,952` faces).

---

## Validation Summary

Executed via `node Automation/ValidateVesselShowcase.mjs` against live `0.0.0.0:8081/VesselShowcase.html`:

- **Console Errors**: `0`
- **Page / WebGL Shader Errors**: `0`
- **Captures Verified**: `9 / 9` (`1280×720` PNGs in `Exhibits/Images/VesselShowcase/`)
- **OBJ Exporter Integrity**: Passed (`RV Borealis` — `28,952` triangles exported cleanly)

---

## Next Step Options

Tell us which vessel class (or combination) fits your vision best:

1. **Pick One Hero Class for Deep Expansion**: Upgrade your chosen ship into a full hero asset with walkable decks, interior bridge/cabins, LOD chain, and native Frontier Vulkan/Slang integration.
2. **Design Additional Vessel Types**: Add more classes to the shipyard (e.g., superyacht, container ship, fishing trawler, aircraft carrier, submarine, or coastal patrol boat).
3. **Integrate Directly into Frontier C++ Engine**: Import the exported `.OBJ` geometry and Gerstner ocean shader directly into a playable Frontier Vulkan scene.
