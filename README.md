# Resume

A static resume website built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com). It has a dark mode toggle (remembers your choice, defaults to your system setting) and prints in a light theme.

See the [docs folder](./docs/README.md) for guides on running, updating and managing the project.

## Development

Tool versions are managed with [mise](https://mise.jdx.dev) (`mise install`); the package manager is pnpm.

| Command        | Action                               |
| -------------- | ------------------------------------ |
| `pnpm install` | Install dependencies                 |
| `pnpm dev`     | Start the dev server                 |
| `pnpm build`   | Build the site to `dist/`            |
| `pnpm preview` | Preview the production build locally |

Locally the site is served at `http://localhost:4321/`. The `/resume` base path only applies to production builds (`pnpm build` / `pnpm preview`, which serves `http://localhost:4321/resume/`).

## Hosting on GitHub Pages

The repo includes a workflow (`.github/workflows/deploy.yml`) that builds and deploys the site on every push to `main`.

1. Push the repository to GitHub.
2. Go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` (or run the **Deploy to GitHub Pages** workflow manually from the **Actions** tab).
4. After the workflow finishes, the site is live at `https://<username>.github.io/<repo>/` (currently `https://maxandrezils.github.io/resume/`).

### Configuration

`astro.config.mjs` sets `site` and `base` (build only) for GitHub Pages:

- Project site (`https://<username>.github.io/<repo>/`): `site: "https://<username>.github.io"`, `base: "/<repo>"`.
- User site (repo named `<username>.github.io`): `site: "https://<username>.github.io"` and remove `base`.
- Custom domain: set `site` to your domain, remove `base`, and add a `public/CNAME` file containing the domain.

If you rename the repository, update `base` to match.
