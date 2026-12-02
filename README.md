# PantryCraft — TheMealDB Culinary Explorer (`themealdb-web`)

[![CI & Deploy GitHub Pages](https://github.com/anantyan/themealdb-web/actions/workflows/ci-deploy.yml/badge.svg)](https://github.com/anantyan/themealdb-web/actions/workflows/ci-deploy.yml)

Ultra-lightweight **Static React 19 SPA** powered by [TheMealDB API](https://www.themealdb.com/api.php) with **Fluent Design 2 Hybrid** polish, auto-deployed to GitHub Pages.

- **Live App**: https://anantyan.github.io/themealdb-web/
- **Tech Stack**: React 19, Vite, TypeScript (Strict), Tailwind CSS v4, TanStack Router (`HashHistory`) & Query v5, Zustand 5 (`localStorage` persistence), Motion (`LazyMotion`), Phosphor Icons, Biome, Vitest.

## Features
- **Fluent Design 2 Hybrid UI**: Acrylic translucent header/nav, crisp surface cards with hairline specular strokes, active 3px pill indicator, and consistent 4px/8px margin & padding rhythm.
- **Split Discovery Hero & Chef's Random Pick**: Live search, A–Z letter index, animated category tabs, cuisine filter, and instant random re-roll.
- **Interactive Cooking View**: Tick off ingredients live while cooking, numbered step breakdown, click-to-load YouTube guide facade, and related dishes.
- **Saved Cookbook (`localStorage`)**: Zero-backend persistent recipe bookmarks with instant filtering.
- **Build-Time API Key Config**: Otomatis memakai public free test key (`1`) atau membaca `VITE_MEALDB_API_KEY` dari GitHub Actions Secret (tanpa tombol API di UI).

## Konfigurasi & Rotasi API Key
Lihat panduan lengkap di [`docs/API_KEYS.md`](docs/API_KEYS.md) untuk cara mengganti key melalui **GitHub Secrets**, CLI `gh`, maupun `.env.local`.

## Local Development
```bash
npm install
npm run dev
npm run format && npm run typecheck && npm run check && npm run test && npm run build
```
