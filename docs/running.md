# Running the Project

## Prerequisites

- [mise](https://mise.jdx.dev) — installs the tool versions pinned in `mise.toml` (Node LTS, pnpm, Biome).
- Git.

Set everything up once:

```sh
mise install      # installs Node, pnpm, Biome, etc.
pnpm install      # installs project dependencies
```

> `pnpm` is pinned to a specific version via `packageManager` in `package.json`. Use pnpm rather than npm or yarn so the lockfile stays consistent.

## Common commands

| Command        | Action                               |
| -------------- | ------------------------------------ |
| `pnpm dev`     | Start the dev server with hot reload |
| `pnpm build`   | Build the static site to `dist/`     |
| `pnpm preview` | Serve the production build locally   |
| `pnpm lint`    | Run Biome lint checks                |
| `pnpm check`   | Run Biome lint + format checks       |
| `pnpm format`  | Format files in place with Biome     |

## Local URLs

- Dev server: `http://localhost:4321/`
- Preview of production build: `http://localhost:4321/resume/`

The `/resume` base path is only applied to production builds. Locally the dev server serves from `/`, because `astro.config.mjs` switches `base` based on the `build` command. Always test the build with `pnpm preview` before relying on links with the base path.

## Linting and formatting

Biome is configured in `biome.json` (4-space indent, double quotes, no semicolons, recommended rules, import sorting). Fix issues with:

```sh
pnpm format
pnpm lint
```

## Notes

- There is no automated test suite.
- `pnpm astro check` (type checking) is available through Astro but requires the optional `@astrojs/check` and `typescript` packages, which are not currently installed.
