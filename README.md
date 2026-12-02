# Shasha Web

The marketing and documentation site for [Shasha](https://github.com/tmidi/Shasha), a self-hosted IPTV hub for your home network.

Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build), and deployed to GitHub Pages by [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

## Develop

Requires Node.js 22.23 or newer.

```sh
npm install
npm run dev       # http://localhost:4321/Shasha-Web/
npm run build     # static site in dist/
npm run preview   # serve dist/ locally
```

## Content

| Page | File |
| --- | --- |
| Home | `src/content/docs/index.mdx` |
| Overview, features, milestones | `src/content/docs/project/` |
| Guides | `src/content/docs/guides/` (added to the sidebar automatically) |

Content is taken from the Shasha repository's `README.md`, `DESIGN.md` and `brand/`. When Shasha ships a milestone or a feature, update `project/milestones.md` and `project/features.md`.

Logos, favicons and the link preview image are copied from Shasha's `brand/` pack and `web/public/`. Colours and fonts follow `brand/README.md` and live in `src/styles/custom.css`.

## Deploy

The workflow builds every pull request, and builds and deploys every push to `main`.

One-time setup: in the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.

The site is served at `https://tmidi.github.io/Shasha-Web/`. The workflow reads the URL and base path from GitHub Pages, so a custom domain set there works without code changes.
