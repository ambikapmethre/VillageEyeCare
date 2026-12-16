# Village Eyecare — Homepage redesign (Phase 1)

React 18 + Vite homepage, laid out to follow the Optilux reference and filled with
Village Eyecare's existing brand, copy and assets. Homepage only: every menu and
inner-page link points at the live villageeyecare.net pages, which are unchanged.

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # production build in dist/
npm run images     # rebuild public/images from assets-src/ (needs Python + Pillow)
```

- `src/data/content.js` — all homepage copy, links, doctors, locations and banners (taken verbatim from the live homepage)
- `src/styles/tokens.css` — brand colour and type tokens
- `src/components/` — one component + stylesheet per section
- `assets-src/` — original files downloaded from villageeyecare.net (not shipped)
- `src/tracking.js` — GTM / tawk.to loader. It is off unless `VITE_ENABLE_TRACKING=true`.

Note: on this machine Windows Application Control blocks Rollup's native binary, so
`package.json` overrides `rollup` with the official `@rollup/wasm-node` build.
