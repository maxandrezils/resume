# Managing the Project

## Deployment

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys the site to GitHub Pages on every push to `main`. It can also be run manually from the **Actions** tab (`workflow_dispatch`).

One-time repository setup:

1. Push the repository to GitHub.
2. Go to **Settings → Pages** and set **Source** to **GitHub Actions**.

The workflow uses Node LTS and pnpm, installs with `--frozen-lockfile`, runs `pnpm build`, and deploys `dist/`. It does not run lint checks, so run `pnpm check` locally or add a step to the workflow if you want linting enforced. Pushes to non-`main` branches do not deploy.

The site is published at `https://maxandrezils.github.io/resume/`.

## Site configuration

`astro.config.mjs` controls the public URL:

- **Project site** (current): `site: "https://<username>.github.io"`, `base: "/resume"` for builds.
- **User site** (repo named `<username>.github.io`): set `site` and remove `base`.
- **Custom domain**: set `site` to the domain, remove `base`, and add `public/CNAME` containing the domain.

If you rename the repository, update the `base` logic in `astro.config.mjs` to match.

## Dependencies and tooling

- Runtime dependencies: `astro`, `tailwindcss`, `@tailwindcss/vite`. Dev dependency: `@biomejs/biome`.
- Tool versions (Node, pnpm, Biome) are declared in `mise.toml`.
- Upgrade packages with `pnpm update` (or `pnpm add <pkg>@latest`), then run `pnpm check` and `pnpm build` to verify. Commit `pnpm-lock.yaml` with any dependency change; CI installs with `--frozen-lockfile`.
- Some tool versions use `latest` in `mise.toml`; pin them to specific versions if you want reproducible local environments.

## Repository layout

```
src/
  components/     Shared Astro components
  content/        Markdown content collections (case studies, blog)
  content.config.ts  Collection schemas
  data/resume.ts  Resume content
  layouts/Base.astro  HTML shell, theme toggle, navigation
  pages/          File-based routes
  styles/global.css   Tailwind import and global CSS
public/           Static files served as-is (robots.txt)
docs/             Project documentation
dist/             Build output (generated, git-ignored)
```

## Files that are generated or ignored

`.gitignore` excludes `node_modules/`, `dist/`, `.astro/`, `.env`, and `playwright-report/`. Do not commit build output; CI rebuilds it.

## Git workflow

- `main` is the deployment branch.
- Commit messages follow a conventional style (`feat:`, `fix:`, `chore:`, `refactor:`).
- Before pushing, run `pnpm check` and `pnpm build`.
- To roll back, revert the offending commit on `main` and push; the workflow redeploys the previous state.

## Troubleshooting

- **Links work in dev but 404 in production**: production uses the `/resume` base path. Build internal links with `import.meta.env.BASE_URL` (see `src/layouts/Base.astro` and `src/pages/case-studies/[id].astro`) and test with `pnpm preview`.
- **Deploy fails on `--frozen-lockfile`**: the lockfile is out of sync with `package.json`. Run `pnpm install` locally and commit `pnpm-lock.yaml`.
- **Case study missing from navigation or build fails with a schema error**: check the frontmatter in the Markdown file against `src/content.config.ts`.
- **Dev server shows the wrong port**: Astro defaults to `4321`; use `pnpm dev --port <port>` to change it.
