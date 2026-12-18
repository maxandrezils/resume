# Copilot Instructions

Early-stage resume website built with Astro (static site). Currently a single page: `src/pages/index.astro`.

## Commands

Package manager is pnpm (pinned via `packageManager` in `package.json`); tool versions are managed with `mise` (`mise.toml` also lists `biome`).

- Install: `pnpm install`
- Dev server: `pnpm dev`
- Build: `pnpm build` (outputs to `dist/`)
- Preview build: `pnpm preview`
- Type/template check (not scripted): `pnpm astro check` (requires `@astrojs/check` and `typescript`, not yet installed)
- Lint/format: `biome` is installed via mise but has no config or script yet.

There is no test suite.

## Architecture

- File-based routing: each file in `src/pages/` becomes a route (`index.astro` → `/`).
- `.astro` files have a frontmatter block (`---`, runs at build time only) followed by the HTML template and scoped `<style>`.
- `astro.config.mjs` is the default empty config; `tsconfig.json` extends `astro/tsconfigs/base`.
- Static assets go in `public/` (served as-is, e.g. `robots.txt`).
- ESM project (`"type": "module"`).
