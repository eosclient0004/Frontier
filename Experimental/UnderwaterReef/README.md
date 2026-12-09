# Pacific Kelp Reef Preview

An interactive, procedural underwater environment study built around a plant-only temperate rocky reef. It contains a high-resolution eroded seabed, layered boulder shelves, animated giant-kelp stipes and blades, sparse pneumatocysts, eelgrass, low macroalgae, suspended sediment, projected caustics, depth fog and soft volumetric sun shafts. It deliberately contains no fauna: no fish, sharks, rays, turtles, invertebrates, or coral animals.

## Run locally

```sh
python3 Experimental/UnderwaterReef/Serve.py --host 0.0.0.0 --port 8080
```

Open `http://localhost:8080`. Drag to orbit, scroll to dolly, and use **Reset View** to restore the cinematic starting camera. Three.js is loaded from the repository's bundled StudioKit viewer vendor directory; the scene itself makes no runtime network requests.

## Ecological reference

The scene uses a temperate Pacific kelp-reef composition rather than mixing tropical coral animals with cold-water kelp. Giant kelp is treated as algae anchored to rocky substrate by a holdfast, with flexible stipes, blades and occasional gas bladders, guided by the Monterey Bay Aquarium's [kelp forest](https://www.montereybayaquarium.org/animals-the-ocean/ecosystems/kelp-forest) and [giant kelp](https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/giant-kelp) references. These describe rocky substrate, holdfasts, stipes, blades, pneumatocysts and the surface canopy. The environment image at `Content/Environment/Previews/UnderwaterKelpReef.png` is the visual target; this page is the procedural real-time study, not yet an authored Frontier `.WorldSpace` level.
