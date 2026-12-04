# 📝 Level 1 Underwater Shipwreck Sourcing Plan (Old Historic & Modern Steel Vessels)

> **TL;DR**: `eosclient0003-ctrl/Frontier` (`arena/29fff9cb-frontier` @ `5344ab7`) is merged into active branch `arena/606eaca0-frontier`. This sandbox can only reach **GitHub** directly (not Fab, Sketchfab, CGTrader, TurboSquid, ArtStation, or Poly Haven), so I can pull Poly Haven's CC0 `69K`-tri `dutch_ship_medium_2k.glb` mirror immediately for old-ship testing, while ultra-realistic hero **modern steel wrecks** and **underwater photogrammetry scans** should be downloaded by you from **Fab (including newly free Quixel Megascans)**, **Sketchfab**, **CGTrader**, or **TurboSquid** in **`.glb` / `.gltf` / `.obj` / `.ply` / `.blend`**. Any intact or damaged ship drops straight into Frontier's native importers + **`FractureWorkspace`** + **`TexturePaint`** to author custom hull breaches, debris fields, rust, barnacles, and algae.

---

## 🏆 1. Sourcing Strategy Decision Table

> **Legend:** Visual Realism & Commercial Safety: **🔴 = Highest (Best)** · Cost & Manual Cleanup Effort: **✔️ = Lowest (Best)** · Overall Quality: **⭐** (more = better).

| Option | Visual Realism | Commercial Safety | Cost | Cleanup Effort | Agent Can Fetch Now? | Rating |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **🏆 🥇 Option A — Hybrid (Photogrammetry Scans + Hero Old/Modern PBR + Free Megascans + Frontier Fracture/Weathering)** | 🔴 | 🔴 | 🚩 | 🚩 | Partial *(CC0 ship now; user drops hero wrecks)* | ⭐⭐⭐⭐⭐ |
| **🥈 Option B — Paid Pre-Wrecked Hero Packs Only (Fab / CGTrader / TurboSquid StemCell)** | 🔴 | 🔴 | 🔴 | ✔️ | 🔴 No *(requires marketplace checkout)* | ⭐⭐⭐⭐ |
| **🥉 Option C — Free-Only Commercial Stack (Poly Haven CC0 + Sketchfab CC-BY + Free Fab Quixel Megascans)** | 🚩 | 🔴 | ✔️ | 🚩 | Partial *(Poly Haven mirror on GitHub)* | ⭐⭐⭐⭐ |
| **Option D — Sandbox GitHub-Only Pull (`dutch_ship_medium_2k.glb` + `OfflinedSea3DModels` survey wrecks)** | 🚩 | 🔴 | ✔️ | ✔️ | 🟢 Yes *(immediately)* | ⭐⭐ |

**Recommendation:** Choose **🏆 🥇 Option A** (or **🥉 Option C** if staying `$0`). Pull the free CC0 historic ships + free Quixel Megascans seabed/marine-growth scans, combine them with 1–2 hero modern steel cargo/trawler wrecks from Sketchfab/Fab/CGTrader, and fracture/weather hulls natively inside Frontier (`FractureWorkspace` + `TexturePaint`).

---

## 🔍 2. Where to Source Ultra-Realistic Shipwrecks (Platform Comparison)

> **Legend:** Realism & Native Frontier Format Readiness: **🔴 = Highest (Best)** · Price: **✔️ = Free / Lowest** · Quality: **⭐**.

| Source | Best For | Formats Accepted by Frontier | Typical Poly / Texture Spec | Pricing & License | Direct Agent Fetch? | Rating |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| **[Fab](https://www.fab.com/search?tags=sunken) + [Quixel Megascans](https://quixel.com/)** | **Full Quixel Megascans library is FREE on Fab (as of Nov 5, 2026)** — scanned barnacles, rust, coral, kelp, driftwood, seabed rocks + paid/free sunken cargo ships & galleons | `.glb`, `.gltf`, `.obj`, `.fbx` *(via Blender → `.glb`)* | Photogrammetry `4K–8K` PBR | Free Megascans (`Fab Standard`) + paid hero wrecks (`$5–$60`) | 🔴 No | ⭐⭐⭐⭐⭐ |
| **[Sketchfab Photogrammetry](https://sketchfab.com/)** | **Real underwater ROV & diver scans** of actual sunken vessels + CC-BY 4K rusty cargo wrecks | `.glb`, `.gltf`, `.obj` | `30K–8.6M` tris, real scanned albedo/normal | Mix of Free (`CC-BY`) & Paid (`Standard`) — ⚠️ **avoid `CC-BY-NC` / `ND` for commercial shipping** | 🔴 No | ⭐⭐⭐⭐⭐ |
| **[Poly Haven Watercraft](https://polyhaven.com/models/ships)** | **100% Free CC0** ultra-detailed historic wooden sailing ships (ideal base to fracture into wrecks) | `.gltf`, `.blend` *(native Frontier!)* | `69K–111K` tris, `4K` PBR (`Diff`/`Nor`/`Rough`/`Metal`/`ARM`) | **Free `CC0`** *(public domain, zero restrictions)* | Partial *(1 GitHub mirror)* | ⭐⭐⭐⭐⭐ |
| **[CGTrader Shipwrecks](https://www.cgtrader.com/3d-models/shipwreck)** | Largest verified inventory of **modern rusted steel cargo/trawler wrecks** & weathered historic sailing vessels | `.gltf`, `.obj`, `.blend`, `.stl` | `20K–300K` polys, `4K` PBR *(CGT Verified)* | Free–`$120` (`Royalty-Free`) | 🔴 No | ⭐⭐⭐⭐ |
| **[TurboSquid Shipwrecks](https://www.turbosquid.com/Search/3D-Models/shipwreck)** | **StemCell-certified** film/AAA hero steel wrecks & battleships with clean non-overlapping UVs | `.gltf`, `.obj`, `.blend` | `6K–70K+` polys, up to `12 × 8K` PNG PBR | `$25–$200+` (`Standard` / `Enhanced`) | 🔴 No | ⭐⭐⭐⭐ |
| **[ArtStation Marketplace](https://www.artstation.com/marketplace)** | High-detail wooden ships with **walkable interiors**, cannons, decks & Substance source files | `.glb`, `.obj`, `.blend` | `130K–221K` tris, `4K–8K` PBR | `$5–$50` (`Standard` / `Extended`) | 🔴 No | ⭐⭐⭐⭐ |
| **GitHub (`nauvalrizz/senja-assets` & `OfflinedSea3DModels`)** | Immediate sandbox blockout: Poly Haven CC0 sailing ship mirror + `71` real-scale wreck silhouettes | `.glb`, `.gltf` | `69K` tris (`2K` PBR) for Dutch ship; low-detail survey meshes for `OfflinedSea3DModels` | `CC0` / `CC-BY 4.0` | 🟢 **Yes (right now)** | ⭐⭐⭐ |

---

## 🧩 3. Curated Shortlist — Old Historic Ships vs. New Modern Ships

### 3.1 Old Historic Ships (Wooden Galleons · Frigates · 19th C. Iron-Framed & Steam Wrecks)

| Ship / Pack | Era & Style | Spec & Formats | License & Cost | Link |
| :--- | :--- | :--- | :--- | :--- |
| **Dutch Ship Large 01** *(Poly Haven)* | 17th–18th C. wooden sailing vessel *(fracture + weather in Frontier)* | `111K` tris · `4K` PBR · `.gltf`, `.blend` | **Free `CC0`** | [polyhaven.com/a/dutch_ship_large_01](https://polyhaven.com/a/dutch_ship_large_01) |
| **Dutch Ship Large 02** *(Poly Haven)* | 17th–18th C. weathered sailing vessel *(different hull/rigging)* | `97K` tris · `4K` PBR · `.gltf`, `.blend` | **Free `CC0`** | [polyhaven.com/a/dutch_ship_large_02](https://polyhaven.com/a/dutch_ship_large_02) |
| **Dutch Ship Medium** *(Poly Haven + GitHub mirror)* | 17th–18th C. medium wooden merchant/pirate ship | `69K` tris · `2K`/`4K` PBR · `.glb`, `.gltf`, `.blend` | **Free `CC0`** *(🟢 agent can pull `2K` `.glb` now)* | [polyhaven.com/a/dutch_ship_medium](https://polyhaven.com/a/dutch_ship_medium) · [GitHub mirror](https://github.com/nauvalrizz/senja-assets) |
| **Wreck of the Iverna** *(Nick Mason Archaeology)* | **Real photogrammetry scan** — 1890 iron-framed racing yacht collapsed in mud | `1.0M` tris · `.obj`, `.gltf`, `.glb` (`93 MB`) | `$25` `Standard` Royalty-Free | [sketchfab.com (Iverna)](https://sketchfab.com/3d-models/wreck-of-the-iverna-567a636372984c86851c9fe78129542c) |
| **S00258 Weathered Historical Wooden Sailing Ship** *(CGTrader)* | Pre-weathered wooden hull with green algae, moss & tattered rigging | CGT Verified · `4K` PBR · `.gltf`, `.obj`, `.stl` | `~$2.40–$4` Royalty-Free | [cgtrader.com (#7333937)](https://www.cgtrader.com/3d-models/watercraft/historic-watercraft/s00258-weathered-historical-wooden-sailing-ship-3d-model) |
| **Pirate Ship 3D Model** *(Velislav Slavov, ArtStation)* | Ultra-detailed 60.6 m galleon (`8K` PBR + `.spp` for easy rust/moss pass) | `221K` polys · `4K`/`8K` PBR · `.glb`, `.obj` | `$12` `Standard` / `$38` `Extended` | [artstn.co/m/56n0d](https://www.artstation.com/marketplace/p/56n0d/pirate-ship-3d-model) |
| **Pirate Ship with Interior** *(PixelPlaza, ArtStation)* | Navigable interior decks + cannons + cargo props | `130K` tris + `99K` props · `4K` PBR · `.blend`, `.obj` | `$5` `Standard` / `$15` `Extended` | [artstn.co/m/nj7K9](https://www.artstation.com/marketplace/p/nj7K9/pirate-ship-with-interior-props-guns-and-textures-vol-1) |
| **NOAA / BOEM ROV Shipwrecks** *(Sketchfab / 3DShipwrecks)* | Real deep-sea ROV photogrammetry (`Monterrey A`, `15377` `8.6M` tris, `City of Washington` `2M` tris) | `2M–8.6M` tris · `.obj` / `.glb` | ⚠️ **`CC-BY-NC` / `ND`** *(reference/non-commercial only unless relicensed via [3dshipwrecks.org](https://3dshipwrecks.org/using-our-models/))* | [BOEM 15377](https://sketchfab.com/3d-models/19th-century-shipwreck-15377-high-resolution-350fcfdfbcf54773bd216b99c0f60e91) · [City of Washington](https://sketchfab.com/3d-models/city-of-washington-shipwreck-586770e41f8d48a9895ba7f966933dc8) |

### 3.2 New Modern Ships (Cargo Freighters · Tankers · Trawlers · Warships · Submarines)

| Ship / Pack | Era & Style | Spec & Formats | License & Cost | Link |
| :--- | :--- | :--- | :--- | :--- |
| **Stranded Rusty Cargo Ship** *(Metazeon, Sketchfab)* | **Real RealityScan photogrammetry** of a giant rusted cargo ship wreck | `948.8K` tris · photogrammetry PBR · `.glb`/`.obj` | **Free `CC-BY`** *(commercial allowed with credit)* | [sketchfab.com (Stranded Cargo)](https://sketchfab.com/3d-models/stranded-cargo-ship-giant-vessel-rusty-ship-a5d1ee2ffadf4803b62e32b1e7096390) |
| **Sunken Cargo Ship** *(Splash5737, Sketchfab)* | Explosion-breached sunken modern cargo ship with minor interior rooms | `30.9K` tris · `4K` PBR · `.glb`/`.obj` | **Free `CC-BY`** *(commercial allowed with credit)* | [sketchfab.com (Sunken Cargo)](https://sketchfab.com/3d-models/sunken-cargo-ship-79870a944c6343bcb092b697862c9741) |
| **Cargo Ship — Sunken & Wreck 002** *(Fab)* | Sunken modern steel cargo vessels ready for underwater environments | PBR · `.glb` / `.fbx` / `.obj` | `From $5.99` (`Fab Standard`) | [fab.com/search?tags=sunken](https://www.fab.com/search?tags=sunken) |
| **Heavy Lift Cargo Ship 3 — Oceanus** *(Fab)* | `199 m` real-scale modern container/crane vessel *(fracture in Frontier for custom split wreck)* | `43.9K` tris · `33 × 4K` PBR · `.glb`, `.gltf`, `.obj` | Paid (`Fab Standard`) | [fab.com (Oceanus)](https://www.fab.com/listings/9c8efd8e-c7ab-4817-8b05-c728c096ae43?lang=en) |
| **Rusty Ship Wreck (#1408352)** *(3d Molier, TurboSquid)* | **StemCell Certified** heavily corroded steel ship wreck for close-up renders | `69.9K` polys · **`12 × 8K` PNG PBR** · `.obj`, `.gltf` | Paid (`Standard` Royalty-Free) | [turbosquid.com (#1408352)](https://www.turbosquid.com/3d-models/3d-rusty-ship-wreck-1408352) |
| **Old Ship Wreck (#2822789)** *(xantier, CGTrader)* | CGT-Verified rusted, mossy, sunken trawler/steel vessel | `20.3K` polys · `4K` PBR · `.gltf` (`52.8 MB`), `.obj` | Paid (`Royalty-Free`) | [cgtrader.com (#2822789)](https://www.cgtrader.com/3d-models/vehicle/other/old-ship-wreck) |
| **Wreck of the SS Thistlegorm** *(holger.buss, Sketchfab)* | **Real Red Sea underwater photogrammetry** — 1941 WWII steel cargo freighter | `2.8M` tris · photogrammetry scan · `.glb`/`.obj` | Paid (`Standard` Royalty-Free) | [sketchfab.com (Thistlegorm)](https://sketchfab.com/3d-models/wreck-of-the-thistlegorm-printable-f2b1640179284b0d9667b7e9bf6cb8d6) |
| **CGTrader Modern Wreck Catalog** | `Rusty Cargo Ship Wreck`, `Sunken Vessel Underwater Hull`, `Fishing Broken Trawler`, `Collection of Wrecked Ships 01` | `4K` PBR · `.blend`, `.obj`, `.gltf` | `$12–$111` (`Royalty-Free`) | [cgtrader.com/3d-models/shipwreck](https://www.cgtrader.com/3d-models/shipwreck) |

---

## 💡 4. Frontier Native Intake & "Intact Ship → Ultra-Realistic Shipwreck" Workflow

You do **not** have to rely solely on pre-broken meshes. Frontier already ships native tooling to import high-detail ships and convert them into custom, physically plausible shipwrecks:

```
  1. Download Ship          2. Native Frontier Import         3. Break Into Shipwreck           4. Marine Weathering & Seabed
  ────────────────          ─────────────────────────         ───────────────────────           ──────────────────────────────
  .glb / .gltf / .obj  ──▶  Engine/Interchange/          ──▶  FractureWorkspace            ──▶  TexturePaint / MaterialSpace
  .ply / .stl               GeometryInterchange               (hull split, snapped masts,       (rust, barnacles, algae, silt)
  .blend (4.x / 5.x)   ──▶  SolidArc BlendDecoder             torn deck plating, debris)        + Free Fab Quixel Megascans
                                                                                                + AudioSpace Underwater 450 Hz
```

| Format | Frontier Native Support | Recommended Download Rule |
| :--- | :--- | :--- |
| **`.glb` / `.gltf`** | 🟢 **Native** (`GeometryInterchange::ImportGltf2BinaryBytes` / `ImportGltf2JsonText`) | **Best choice** — keeps PBR textures, UVs & real-world meters clean |
| **`.obj` + PNG PBR** | 🟢 **Native** (`GeometryInterchange::ImportWavefrontObjText`) | Great choice — ensure `4K`/`8K` Metallic-Roughness PNG maps are included |
| **`.blend` (4.x–5.2)** | 🟢 **Native** (`SketcherBlendDecoder` in SolidArc, zero Blender install needed) | Supported directly for ZSTD/GZIP/uncompressed Blender scenes |
| **`.ply` / `.stl`** | 🟢 **Native** (`GeometryInterchange::ImportPlyBytes` / `ImportStlBytes`) | Useful for raw photogrammetry scans (`.ply`) before decimation/UV in `UVWorkspace` |
| **`.fbx` only** | ⚠️ Convert first | Quick 1-minute Blender export to `.glb` (embedded textures, `+Z` up) before placing in repo |

⚠️ **Git Size Discipline:** Keep raw `4K`/`8K` source archives outside Git or under a dedicated project folder (`Projects/<Level1Project>/Content/Geometry/Shipwrecks/`), and convert heavy photogrammetry scans (`2M–8M` tris) into baked `.GeometrySpace` + LODs so commits stay clean and under sandbox limits.

---

## 🚧 5. Next Step — Pick How to Proceed

1. **Pull the immediate GitHub CC0 test ship now (`dutch_ship_medium_2k.glb`, `27.7 MB`, `69K` tris)** and verify end-to-end Frontier intake + `FractureWorkspace` wreck-splitting while you download 1–2 modern steel wrecks (e.g., Sketchfab *Stranded Rusty Cargo Ship* + *Sunken Cargo Ship*, or Fab/CGTrader picks) + free Quixel Megascans marine props.
2. **Wait for your downloaded `.glb`/`.obj`/`.blend` ship files** (dropped into the workspace or shared via Google Drive / GitHub) so we ingest old + modern hero ships together into Level 1.
3. **Start Level 1 underwater environment architecture in parallel** (seabed terrain, underwater volumetric light absorption/caustics plan, `AudioSpace` `Underwater` 450 Hz zone, and project scaffold under `Projects/`).
