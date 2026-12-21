# Updating Content

Most content lives in two places: the resume data file and Markdown content collections.

## Resume details

Edit `src/data/resume.ts`. It exports:

- `name`, `title` — header on the resume page.
- `skills` — object of skill groups, each an array of strings.
- `experience` — array of `Experience` entries (`role`, `company`, `period`, optional `location`, optional `bullets`).
- `certifications`, `education`, `summary` — remaining resume sections.

The page is rendered by `src/pages/index.astro`. Contact details (location, LinkedIn link) are written directly in that template's header.

After saving, the dev server reloads automatically. Run `pnpm format` before committing.

## Case studies

Case studies are Markdown files in `src/content/case-studies/`. Each file's name (without `.md`) becomes its URL: `src/content/case-studies/qa-api-lab.md` → `/case-studies/qa-api-lab/`. They are also added to the navigation menu automatically, labelled with the `title` field.

Each file must include the frontmatter defined in `src/content.config.ts`:

```yaml
---
title: Demo: Checkout API Quality Strategy
role: Senior QA Engineer / SDET
period: Demo project
summary: Short description shown in listings.
repo: https://github.com/<username>/<repo> # optional; shows a "View source on GitHub" link
stack: [Playwright, TypeScript, Pact, k6, GitHub Actions]
architecture:
  nodes: [Web App, API Gateway, Checkout Service, Payments Provider]
  caption: Caption displayed under the architecture diagram.
contractDiff:
  file: openapi/checkout.yaml
  lines:
    - " required: [items, currency]"
    - "- currency: { type: string }"
    - "+ currency: { type: string, enum: [ZAR, USD, EUR] }"
testReport:
  passed: 0
  failed: 0
  skipped: 0
  coverage: 0
  durationSeconds: 0
---
```

- `contractDiff.lines` is a list of strings, each starting with a space (unchanged), `-` (removed) or `+` (added) to indicate how the line is styled. `contractDiff.title` is optional and overrides the default "Contract diff" heading (for example "Scenario data added").
- `testReport.coverage` is optional. When omitted, the coverage percentage and bar are not rendered (useful for suites that do not collect coverage).
- **Write nested frontmatter (objects and lists) in flow style on a single line**, e.g. `architecture: { nodes: [A, B], caption: "..." }`. Biome formats Markdown and collapses multi-line YAML in frontmatter into invalid YAML, which breaks `pnpm build`. After running `pnpm format`, run `pnpm build` to confirm the content still parses.
- `architecture.nodes` drives the generated diagram; adding or removing a node resizes it.
- `testReport` drives the summary stats (totals and percentages are computed).
- If you make fields optional in the schema, update the template `src/pages/case-studies/[id].astro` to match.
- To delete a case study, remove its Markdown file. Its route and menu entry disappear on the next build.

### Blog posts

`src/content/blog/` contains a Markdown post, but it is not yet registered in `src/content.config.ts` and has no page rendering it. To publish blog posts, add a `blog` collection to `src/content.config.ts`, add a page under `src/pages/blog/`, and add links in `src/layouts/Base.astro` if desired.

## Navigation menu

The menu in `src/layouts/Base.astro` is built from:

- `menuItems` — currently the external **D20** link. Add more external links here (`label`, `href`, `external: true`).
- All case studies in the `case-studies` collection, prefixed with the production base path.

## Styling

- Tailwind utility classes live inline in the `.astro` components.
- Global styles, Tailwind import, and dark-mode configuration are in `src/styles/global.css`.
- Theme toggle logic and print behaviour (forces light theme when printing) are in `src/layouts/Base.astro`.
- Shared section heading style is in `src/components/SectionHeading.astro`.
- Tailwind is wired up as a Vite plugin in `astro.config.mjs`.

## Path aliases

`tsconfig.json` defines these aliases for imports:

| Alias           | Path               |
| --------------- | ------------------ |
| `@/*`           | `src/*`            |
| `@components/*` | `src/components/*` |
| `@layouts/*`    | `src/layouts/*`    |
| `@data/*`       | `src/data/*`       |
| `@styles/*`     | `src/styles/*`     |
