# THE WAHAT AL DHAID — Website

React + Vite + Tailwind CSS + Three.js / React Three Fiber / Drei + Framer Motion + GSAP + Lucide.

```bash
npm install
npm run dev          # local development
npm run build        # production build -> dist/
npm run preview      # serve the production build
node scripts/check-images.mjs   # QA: one unique image per product, no missing files
node scripts/check-assets.mjs   # QA: no broken asset paths, supplied photos used once, no removed divisions
```

## Where to edit
- `src/data/products.js` — every flavour, size, image path (ONE FLAVOUR = ONE UNIQUE IMAGE; enforced by the check script)
- `src/data/brands.js`   — the seven brands, copy and colour themes
- `src/data/site.js`     — contact details (configurable; set a value to '' to hide it), navigation, divisions, values
- `public/assets/`       — products/ (cut-outs), fruit/, lifestyle/, divisions/ (food & beverage cards), gallery/ (supplied About-section photography), brand/ (logo)

## Notes
- Contact details come from the supplied catalogue (pages 1–2). Social links: none supplied, so none shown.
- No 3D packaging models were supplied. The 3D hero/studio use the ORIGINAL pack photographs as depth-layered, lit, mirrored planes; nothing is redrawn.
- Phones, tablets under 900px, reduced-motion users and GPU-less browsers get a lightweight non-WebGL alternative.
