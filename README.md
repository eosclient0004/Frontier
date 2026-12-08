# Frontier

Frontier engine and its experiments. This branch adds the **Autospace** game site,
a standalone static website in [`Website/`](Website/README.md).

```bash
cd Website
python3 serve.py        # http://localhost:8130
```

- `Website/index.html` — landing page with a procedurally rendered, orbitable car
- `Website/privacy.html` — privacy policy aligned with Epic Games Store and Epic
  Online Services requirements
- `Website/assets/js/car.js` — the WebGL car (no models, no libraries)
