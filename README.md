# jcruiz15.github.io

Personal portfolio of Juan Carlos Ruiz: a static, bilingual (EN / ES) Astro site deployed to GitHub Pages.
The design follows `Portfolio design plan.md`.

## Develop

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve dist/
```

Requires Node 22.12+.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Where things live

| What | Where |
| --- | --- |
| Email, LinkedIn, TapBreak demo/repo links | `src/site.ts` |
| UI strings, About copy, Toolbox | `src/i18n/en.json`, `src/i18n/es.json` |
| Projects / case studies (one file per language) | `src/content/projects/{en,es}/*.md` |
| Roles in the Experience timeline | `src/content/experience/{en,es}/*.md` |
| Education | `src/data/education.ts` |
| Architecture diagrams | `src/data/diagrams.ts` |
| Design tokens (colors, type, spacing) | `src/styles/tokens.css` |
| Open Graph images and favicon (generated at build) | `src/og.ts`, `src/pages/og/`, `src/pages/favicon.svg.ts` |

**Photo:** add `src/assets/photo.jpg` (or .png / .webp) and it replaces the "JC" placeholder.

**TapBreak screenshots:** add up to three images to `src/assets/tapbreak/` (sorted by file name: capture, game list, stats) and they replace the drawn placeholder screens.

Open items from the plan are marked in the content with `[confirm]`, `[To write]` or `TODO`:

```sh
grep -rn "\[confirm\|\[To write\|\[confirmar\|\[Por escribir\|\[start\]\|\[inicio\]\|\[years\]\|\[años\]\|TODO" src
```
