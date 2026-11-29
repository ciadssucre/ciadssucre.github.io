# CIADS Sucre

Sitio web del **Centro de Iniciativas y Acción para el Desarrollo Sostenible**, una organización sin fines de lucro de Sucre, Bolivia.

Construido con **Astro** y **Tailwind CSS**. El contenido se edita en archivos Markdown y el sitio se publica en GitHub Pages.

## Desarrollo

```bash
npm install
npm run dev
```

Otros comandos:

```bash
npm run check    # diagnósticos de Astro y TypeScript
npm run build    # genera dist/
npm run preview  # vista previa del sitio compilado
```

## Contenido

- Los proyectos, campañas y publicaciones viven en `src/content/projects/`.
- Las imágenes se guardan en `src/assets/projects/<slug>/` y se referencian desde el frontmatter de cada Markdown.
- Los datos compartidos (contacto, navegación, áreas de trabajo) están en `src/data/site.ts`.
- El inventario y las decisiones editoriales están en `docs/inventario-contenido.md`.

## Despliegue

El workflow `.github/workflows/deploy.yml` compila y publica el sitio cuando se hace push a `main`. En GitHub, la fuente de Pages debe estar configurada como **GitHub Actions**.

La rama `legacy` y el tag `pre-redesign` conservan el sitio original basado en HTML5 UP.
