# Maritime Vessel Showcase — Ultra-Detailed Non-Blocky Ship Architecture Comparison

- **Status**: 🟢 Live Interactive Preview (`0.0.0.0:8081/VesselShowcase.html`) — Ultra-Detail Pass Validated (`0` Console/Shader Errors)
- **Date**: 2026-12-04
- **Interactive Workbench**: `VesselShowcase.html` (`Experimental/VesselShowcase/`)
- **Verification Renders**: `Exhibits/Images/VesselShowcase/01_*.png` .. `12_*.png` (`1280×720` WebGL 2 — Hero + Close-Up Details)
- **Frontier Import Ready**: One-click `.OBJ` export per vessel (or full 4-ship fleet) directly compatible with `Engine/Interchange/GeometryInterchange.{h,cpp}`

---

## Fleet Comparison Table

Compare all four ultra-detailed, non-blocky ship classes floating on animated Gerstner ocean swells with crisp `2048×2048` dynamic contact shadows, `1024×1024` weathered PBR steel/oak materials, waterline marine fouling/wetness shaders, and hull-conforming bow lettering:

| Class | Vessel | Era / Role | Hull Form (Non-Blocky Loft) | Dimensions (LOA × Beam × Draft) | Triangles | Ultra-Detailed Outfitting & Micro-Architecture | Best Gameplay / Level Fit |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- | :--- |
| **1. Historic Sail** | **HMS Sovereign** | 18th-Century Frigate (c. 1795) | Tumblehome oak hull, rising sheer, flared cutwater bow, carved gilded beakhead | `54 m × 13.7 m × 4.6 m` | `60,726` | Full horizontal rope ratlines on lower & topmast shrouds, deadeyes & iron chainplates, crimson-framed gunports with open lids & lanyards, upper-deck wooden carriage cannons, double spoked helm wheel + brass binnacle, double capstan with bars, oak belfry & brass bell, slatted hold gratings, 3 poop lanterns, nested boats, dolphin-striker bobstays, 1795 Royal Navy Red Ensign | Adventure, exploration, historical naval combat, tall-ship sailing |
| **2. Classic Liner** | **SS Meridian** | 1930s Transatlantic Liner (c. 1936) | Knife-edge raked clipper stem, deep bow flare, cruiser stern, gold sheer pinstripe | `148 m × 20.4 m × 7.9 m` | `95,530` | Gold-leaf `SS MERIDIAN` bow nameplate, 3 staggered rows of brass portholes (`92` per side), 3D promenade colonnade stanchions, exterior companionway staircases, bridge-wing brass telegraphs & searchlights, 14 canvas-covered lifeboats in Welin quadrant davits with falls, 12 curved gooseneck Dorade cowl ventilators, twin raked crimson funnels with triple brass steam whistles, ladders & guy-wires, anchor windlass with stud-link chains & rigged cargo derricks | Hero landmark, luxury walkable interior, evacuation setpiece, period coastal harbor |
| **3. Modern Polar** ⭐ | **RV Borealis** | Contemporary Polar Research (2026) | Sculpted inverted Ulstein **X-Bow** ice-class hull, bow-thruster intake tunnels | `94 m × 19.2 m × 6.0 m` | `44,432` | Bow `RV BOREALIS` stencil, cross-braced forward CAP-437 helideck with perimeter safety net, green aviation lights & twin foam fire monitors, dual-tier mullioned cabins + 360° reverse-raked bridge, caged mast ladder & dual rotating radars, twin slatted-louver funnels with stainless stacks, yellow/black deep-sea work ROV with robotic arms, offshore knuckle-boom crane with chrome pistons & glazed cab, armored traction winch, hydraulic A-frame, 3 corrugated ISO science containers, enclosed orange Arctic lifeboats | Deep-sea expedition hub, ROV/submersible launch platform, polar weather survival |
| **4. Modern Naval** | **F-114 Peregrine** | Contemporary Stealth Frigate (2026) | Wave-piercing raked bow with sonar bulb, stealth knuckle chine & tumblehome | `118 m × 15.8 m × 5.0 m` | `30,198` | Low-vis `F114` bow pennant, faceted 57mm BAE/Leonardo stealth turret with firing-arc ring, 32-cell Mk.41 VLS with individual beveled blast hatches, angular 4-sided FREMM/Type-26 pyramid mast with S-band & X-band phased arrays, twin quad NSM/Harpoon missile banks, 30mm remote autocannons, 6-barrel SRBOC decoys, Mk.49 RAM 21-cell CIWS, slatted RHIB boat-bay shutters, parked folded-rotor NH90/MH-60R ASW helicopter, lit open hangar bay, LSO booth & Beartrap recovery deck | Modern tactical naval operations, maritime patrol, escort & high-speed intercept |

---

## Visual Verification Gallery (12 Renders — Hero & Close-Up Details)

### Full Fleet Formation (Scale Comparison — `54 m` to `148 m`)

![Full Fleet Formation](../../Exhibits/Images/VesselShowcase/12_FleetFormation_All4.png)

### 1. HMS Sovereign — 18th-Century Three-Masted Sailing Frigate (`60,726` Triangles)

| Hero 3/4 View (Golden Hour) | Close-Up: Ratlines, Helm Wheel, Capstan, Carriage Guns & Red Ensign |
| :---: | :---: |
| ![HMS Sovereign Hero](../../Exhibits/Images/VesselShowcase/01_Frigate_Hero.png) | ![HMS Sovereign Detail](../../Exhibits/Images/VesselShowcase/02_Frigate_Detail.png) |

### 2. SS Meridian — 1930s Transatlantic Ocean Liner (`95,530` Triangles)

| Hero 3/4 View (Golden Hour) | Close-Up: Bridge Telegraphs, Funnels, Dorade Cowls, Stairs & Davits |
| :---: | :---: |
| ![SS Meridian Hero](../../Exhibits/Images/VesselShowcase/03_OceanLiner_Hero.png) | ![SS Meridian Detail](../../Exhibits/Images/VesselShowcase/04_OceanLiner_Detail.png) |

| Low Clipper Bow View: Gold `SS MERIDIAN` Nameplate, Pinstripe & Triple Portholes |
| :---: |
| ![SS Meridian Bow](../../Exhibits/Images/VesselShowcase/11_OceanLiner_BowLow.png) |

### 3. RV Borealis — Modern Inverted X-Bow Polar Research Vessel (`44,432` Triangles)

| Hero 3/4 View (Atlantic Noon) | Close-Up Aft Science Deck: Deep-Sea ROV, Crane, Winch, Labs & A-Frame |
| :---: | :---: |
| ![RV Borealis Hero](../../Exhibits/Images/VesselShowcase/05_PolarResearch_Hero.png) | ![RV Borealis Stern](../../Exhibits/Images/VesselShowcase/06_PolarResearch_SternDetail.png) |

| Low X-Bow View: `RV BOREALIS` Stencil, Cross-Braced Helideck & Storm Bridge |
| :---: |
| ![RV Borealis Bow](../../Exhibits/Images/VesselShowcase/07_PolarResearch_BowLow.png) |

### 4. F-114 Peregrine — Modern Stealth Naval Frigate (`30,198` Triangles)

| Hero 3/4 View: `F114` Pennant, 57mm Turret, VLS & Pyramid Mast | Close-Up: Phased Arrays, 30mm Autocannon, Quad Missiles & SRBOC Decoys |
| :---: | :---: |
| ![F-114 Peregrine Hero](../../Exhibits/Images/VesselShowcase/08_StealthFrigate_Hero.png) | ![F-114 Peregrine Detail](../../Exhibits/Images/VesselShowcase/09_StealthFrigate_Detail.png) |

| Stern Aviation Deck: Folded-Rotor ASW Helicopter, Lit Hangar, LSO Booth & RAM CIWS |
| :---: |
| ![F-114 Peregrine Stern](../../Exhibits/Images/VesselShowcase/10_StealthFrigate_SternHeli.png) |

---

## Naval Architecture & Ultra-Detail Engineering

1. **Parametric Spline Lofting (`Experimental/VesselShowcase/HullLoftBuilder.js`)**:
   - Every hull is lofted station-by-station (`88–108` longitudinal stations × `34–36` girth stations) with cambered decks, curved bulwarks, swept superstructures, and tapered path tubes—zero boxy geometry.
2. **Modular Maritime Micro-Detail Library (`Experimental/VesselShowcase/VesselDetails.js`)**:
   - Dedicated multi-part 3D assemblies for companionway staircases, caged ladders, anchor windlasses with stud-link chains, curved gooseneck Dorade cowl ventilators, offshore knuckle-boom crane with chrome pistons, work-class deep-sea ROV with manipulator arms, armored traction winch, corrugated ISO lab containers, 57mm stealth naval gun, 32-cell Mk.41 VLS, quad anti-ship missile banks, 30mm remote autocannons, Mk.49 RAM CIWS, SRBOC decoys, folded-rotor ASW maritime helicopter, 18th-century wooden carriage cannons, spoked helm wheel, capstan, belfry, full ratline shroud ladders, and hull-conforming curved stencil decals.
3. **Weathered `1024×1024` PBR Materials & Crisp Contact Shadows (`VesselMaterials.js` & `OceanOptics.js`)**:
   - Welded & riveted steel strakes with oil-canning ripples, salt/rust weathering streaks, analytic `fwidth` hull livery with waterline marine algae/wetness sheen, `1024×1024` CAP-437/NATO flight decks, and per-vessel dynamically fitted `2048×2048` directional shadow frustums (`PCFSoftShadowMap`).

---

## Validation Summary

Executed via `node Automation/ValidateVesselShowcase.mjs` against live `0.0.0.0:8081/VesselShowcase.html`:

- **Console & Shader Errors**: `0`
- **Captures Verified**: `12 / 12` (`1280×720` PNGs in `Exhibits/Images/VesselShowcase/`)
- **OBJ Exporter Integrity**: Passed (`RV Borealis` — `1,789,736` bytes, `37,564` vertices, `44,432` faces)

---

## Next Step Options

1. **Choose Hero Class(es) for Native Frontier Engine Port**: Import your preferred vessel(s) via `Engine/Interchange/GeometryInterchange` + Gerstner ocean shader directly into a playable Frontier Vulkan 1.3 scene.
2. **Push Even Deeper on One Selected Class**: Expand your favorite vessel with walkable interior decks (bridge interior, captain's cabin, engine room/hangar), animated deck crews/cranes, and multi-LOD streaming meshes.
3. **Add More Ultra-Detailed Vessel Classes**: Design additional maritime archetypes (e.g., megayacht, Panamax container ship, North Atlantic trawler, nuclear submarine, or fleet aircraft carrier).
