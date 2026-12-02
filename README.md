# PantryCraft — TheMealDB Culinary Explorer (`themealdb-web`)

[![CI & Deploy GitHub Pages](https://github.com/anantyan/themealdb-web/actions/workflows/ci-deploy.yml/badge.svg)](https://github.com/anantyan/themealdb-web/actions/workflows/ci-deploy.yml)

Ultra-lightweight **Static React 19 SPA** powered by [TheMealDB API](https://www.themealdb.com/api.php), auto-deployed to GitHub Pages.

- **Live App**: https://anantyan.github.io/themealdb-web/
- **Tech Stack**: React 19, Vite, TypeScript (Strict), Tailwind CSS v4, TanStack Router (`HashHistory`) & Query v5, Zustand 5 (`localStorage` persistence), Motion (`LazyMotion`), Phosphor Icons, Biome, Vitest.

## Features
- **Split Discovery Hero & Chef's Random Pick**: Live search, A–Z letter index, animated category pills, cuisine filter, and instant random re-roll.
- **Interactive Cooking View**: Tick off ingredients live while cooking, numbered step breakdown, click-to-load YouTube guide facade, and related dishes.
- **Saved Cookbook (`localStorage`)**: Zero-backend persistent recipe bookmarks with instant filtering.
- **Manual API Key Modal**: Defaults to TheMealDB public test key (`1`), or enter your personal Patreon API key directly in the UI.

## Local Development
```bash
npm install
npm run dev
npm run format && npm run typecheck && npm run check && npm run test && npm run build
```
