# AGENTS.md

## Project

Static site for CIADS Sucre built with **Astro 7 + Tailwind CSS 4**. Spanish-language content, deployed to GitHub Pages. There is no backend, database, or online form.

## Commands

```bash
npm install
npm run dev      # local development
npm run build    # static output in dist/
npm run preview  # preview the built site
npm run check    # Astro/TypeScript diagnostics
```

Always run `npm run check` and `npm run build` before committing.

## Structure

- `src/pages/` — routes: `/`, `/proyectos/`, `/proyectos/[slug]/`, `/acerca-de/`, `/contacto/`, `/404`.
- `src/content/projects/*.md` — all projects, campaigns and publications. The filename is the URL slug.
- `src/content.config.ts` — frontmatter schema (`type`, `status`, `cover`, `gallery`, `featured`, `order`, etc.).
- `src/assets/projects/<slug>/` — local images; reference them from frontmatter with relative paths such as `../../assets/projects/agua/cover.jpg`. Astro optimizes them to WebP at build time.
- `src/components/` — shared header, footer, cards and CTA; edit once, not per page.
- `src/data/site.ts` — contact details, navigation and work areas. Shared data lives here.
- `src/styles/global.css` — design tokens and editorial utilities. See `DESIGN.md` before changing typography, colors or corners.
- `public/` — favicon, robots, OG image and legacy redirect HTML files.

## Conventions

- Keep all public text in Spanish (`lang="es"`) and UTF-8.
- `status: archivo` marks past campaigns or publications; `featured: true` shows a card on the home page.
- Every image needs a real `alt`. Do not hotlink external image hosts.
- Instagram is intentionally omitted because the old site had no real URL.
- Old URLs (`proyecto2.html`, `esperanza.html`, etc.) must keep their redirect stubs in `public/`.

## Deploy and git

- `.github/workflows/deploy.yml` builds and deploys on push to `main`; GitHub Pages source must be **GitHub Actions**.
- Work happens on the `redesign` branch. Commit and push after each logical change; never push directly to `main`; never force-push.
- The original template site is preserved in the `legacy` branch and the `pre-redesign` tag.
