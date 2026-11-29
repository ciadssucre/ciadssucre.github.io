# AGENTS.md

## Project

Static GitHub Pages site for CIADS Sucre (Spanish-language NGO). Plain HTML/CSS/JS with no build system, package manager, tests, lint, or CI. Pages are served directly from the repo root; preview with `python -m http.server 8000` or by opening `index.html`.

## Structure

- `assets2/` is the HTML5 UP "Massively" theme used by `index.html`, `acerca-de.html`, `contacto.html`, and `proyecto2.html`–`proyecto6.html`.
- `assets/` is the separate HTML5 UP "Story" theme used only by `esperanza.html`. Its classes and layout differ; do not copy markup between the two themes.
- `proyecto6 copy.html` is an unlinked duplicate; `reference.html` is the untouched template reference page (it links to nonexistent `generic.html`/`elements.html`); `styles/style.css` is unused. Do not treat these as production pages.
- Navigation, footer, contact/social links, and script tags are duplicated in every HTML file. Update all production pages when changing shared content.

## Editing

- `assets*/css/main.css` is precompiled. Sass sources exist under `assets*/sass/`, but there is no Sass build config or dependency; editing Sass alone has no effect. Edit the CSS directly or compile manually, e.g. `sass assets2/sass/main.scss assets2/css/main.css`.
- Most photos are hotlinked from `https://i.ibb.co/...`; only `img/pagConstruccion.jpg` exists locally. Verify external image URLs when replacing content.
- Keep `lang="es"` and UTF-8. The content mixes literal accents with HTML entities; preserve the surrounding style.

## Gotchas

- `.gitignore` excludes `*.png`, `*.zip`, and `*.txt`. New PNG images or text docs will not be committed unless added with `git add -f`; prefer JPG.
- No automated checks exist. Manually load each changed page and verify relative links/assets, especially `esperanza.html` (references `assets/`, not `assets2/`).
- The default branch is `main` (GitHub Pages deploy source). Work has historically reached it via PRs from `desarrollo`/`pablodev`; confirm the current branch before committing.
