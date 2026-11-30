# PokéVault

A fan-made Pokémon Base Set card gallery and 3D pack-opening demo.

## Run locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Included in this project

- The gallery-first app source (`index.html`, `src/`, and `vite.config.js`).
- The original 23-card featured collection and five-card booster flow.
- Base Set metadata in `src/base-set.json`.
- The complete local Base Set image pool: high-resolution scans in `public/cards/base1/`, thumbnails in `public/cards/thumbs/base1/`, and the card back in `public/cards/card-back.jpg`.
- `ASSET_SOURCES.md` with asset sources and credits.

The app uses Three.js for interactive card rendering. Dependencies are recorded in `package.json` and `package-lock.json`; `node_modules/` is intentionally not included in the archive.
