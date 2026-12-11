# Plan — Rediseño del sitio CIADS

**Proyecto:** `D:\develop\ciadssucre.github.io`
**Objetivo:** reemplazar la landing basada en HTML5 UP por un sitio multipágina moderno, mantenible y accesible, reutilizando el contenido existente.
**Stack:** Astro + Tailwind CSS + contenido en Markdown.
**Hosting:** GitHub Pages (sitio estático).
**Estado:** completado y fusionado a `main` el 2026-12-11; las ramas de trabajo ya no existen.

## Progreso

| Etapa | Estado |
| --- | --- |
| 0. Respaldo y preparación | ✅ |
| 1. Auditoría de contenido | ✅ |
| 2. Base del proyecto | ✅ |
| 3. Sistema de diseño y layout | ✅ |
| 4. Páginas principales | ✅ |
| 5. Migración de proyectos a Markdown | ✅ |
| 6. Imágenes y medios | ✅ |
| 7. SEO, accesibilidad y compatibilidad | ✅ |
| 8. QA | ✅ |
| 9. Deploy | ✅ |
| 10. Corte y documentación | ✅ (fusionado a `main` el 2026-12-11) |

---

## Regla de commits y push automáticos

Al cerrar cada etapa o cambio lógico, el agente debe **commitear y pushear sin pedir confirmación**, con estos límites:

1. Trabajar sobre `main`; **nunca** usar `git push --force`.
2. Antes de commitear: revisar `git status`, ejecutar el build o check disponible y confirmar que no haya secretos ni archivos generados.
3. Si el build falla o hay dudas sobre archivos incluidos, **detener** y reportar; no commitear ni pushear.
4. Hacer **un commit por etapa o cambio coherente**, no uno por cada archivo guardado.
5. Usar mensajes Conventional Commits: `feat:`, `fix:`, `content:`, `style:`, `chore:`, `docs:`.
6. Incluir en el commit la actualización de este plan (checkboxes y bitácora).
7. Push: `git push origin main`.
8. Nunca usar `git push --force` ni reescribir historia sin autorización.
9. No commitear `node_modules/`, `dist/`, `.env`, respaldos de imágenes ni archivos temporales.
10. Al terminar una etapa, dejar el árbol limpio (`git status` sin cambios pendientes).

---

## Etapas

### 0. Respaldo y preparación

- Crear tag `pre-redesign` y rama `legacy` con el sitio actual.
- Crear la rama de trabajo `redesign`.
- Verificar que el sitio actual siga desplegándose desde `main`.
- Documentar la URL actual y las rutas existentes.

**Cierre:** respaldo creado y rama `redesign` lista.

### 1. Auditoría de contenido

- Inventariar las 9 páginas de producción: inicio, acerca de, contacto y 6 proyectos.
- Decidir qué proyectos están vigentes y cuáles pasan a archivo.
- Unificar títulos, resúmenes y secciones de cada proyecto.
- Revisar datos de contacto, redes sociales y CTA principal (WhatsApp).
- Confirmar autorización de fotos con personas identificables.
- Descargar las imágenes de `i.ibb.co` y respaldarlas fuera del repo.

**Cierre:** inventario completo y decisiones de contenido registradas.

### 2. Base del proyecto

- Inicializar Astro + Tailwind en la rama `redesign`.
- Configurar TypeScript, formato y scripts (`dev`, `build`, `preview`, `check`).
- Definir `site` y `base` para GitHub Pages.
- Actualizar `.gitignore` para el nuevo stack y quitar la regla que bloquea `*.png`.

**Cierre:** `npm run build` funciona con una página mínima.

### 3. Sistema de diseño y layout

- Definir paleta, tipografía, espaciados y componentes base.
- Crear `BaseLayout`, header, footer, navegación móvil y botones.
- Establecer diseño mobile-first, accesible y sin dependencias de jQuery.
- Definir el tratamiento de imágenes y tarjetas de proyecto.

**Cierre:** layout compartido funcionando en escritorio y móvil.

### 4. Páginas principales

- Implementar inicio, acerca de, contacto y 404.
- Implementar índice de proyectos y página de detalle.
- Reutilizar misión, visión y datos institucionales sin duplicarlos.
- Integrar CTA de WhatsApp y enlaces sociales reales.

**Cierre:** todas las rutas navegables con contenido provisional o definitivo.

### 5. Migración de proyectos a Markdown

- Crear la colección `projects` con esquema de frontmatter.
- Migrar los 6 proyectos a archivos Markdown.
- Normalizar secciones: problemática, objetivo, beneficiarios, resultados.
- Añadir campos de estado, destacado, año, ubicación y etiquetas.

**Cierre:** los proyectos se generan desde contenido y no desde HTML repetido.

### 6. Imágenes y medios

- Mover las fotos a `src/assets/projects/<slug>/`.
- Renombrar de forma semántica y optimizar a WebP/AVIF.
- Agregar `alt` descriptivo a todas las imágenes.
- Verificar que no queden enlaces a `i.ibb.co` ni rutas rotas.

**Cierre:** todas las imágenes locales, optimizadas y accesibles.

### 7. SEO, accesibilidad y compatibilidad

- Añadir títulos, descripciones, canonical y Open Graph por página.
- Generar `sitemap.xml`, `robots.txt` y favicon.
- Revisar contraste, foco, navegación por teclado y `lang="es"`.
- Crear redirecciones para las URLs antiguas (`proyecto2.html`, etc.).
- Verificar que el sitio funcione sin JavaScript.

**Cierre:** SEO básico y accesibilidad revisados.

### 8. QA

- Ejecutar build y check sin errores.
- Probar en 360 px, 768 px y 1440 px.
- Revisar enlaces internos y externos.
- Ejecutar Lighthouse y corregir problemas críticos.
- Revisar la página 404 y las redirecciones.

**Cierre:** checklist de QA aprobada.

### 9. Deploy

- Crear workflow de GitHub Actions para Astro.
- Configurar GitHub Pages con origen **GitHub Actions**.
- Verificar el deploy desde `main` y una vista previa de `redesign`.
- Documentar comandos y proceso de despliegue.

**Cierre:** sitio nuevo accesible en la URL de producción o preview.

### 10. Corte y documentación

- Revisar el sitio completo con la ONG.
- Fusionar `redesign` en `main`.
- Archivar la rama `legacy`.
- Actualizar `AGENTS.md` con la nueva estructura, comandos y reglas.
- Cerrar este plan con la bitácora final.

**Cierre:** sitio nuevo en producción y documentación actualizada.

---

## Reglas de contenido

- Todo el contenido público en español y UTF-8.
- No reutilizar HTML del template; solo textos, datos e imágenes.
- No publicar imágenes externas hotlinkeadas.
- Cada imagen debe tener `alt` real.
- No mostrar redes sociales vacías o enlaces `#`.
- Mantener tono institucional y textos breves; evitar duplicaciones.

---

## Comandos previstos

```bash
npm install
npm run dev
npm run build
npm run preview
npm run check
```

---

## Riesgos

- Pérdida de imágenes alojadas en `i.ibb.co`.
- Contenido desactualizado o campaña del cóndor ya finalizada.
- URLs antiguas rotas si no se crean redirecciones.
- Fotos de personas sin autorización.
- Commits automáticos con archivos incorrectos si no se revisa `git status`.

---

## Bitácora

| Fecha | Hito |
| --- | --- |
| 2026-11-29 | Respaldo `pre-redesign`, rama `legacy` y rama `redesign`. |
| 2026-11-29 | Inventario de contenido y decisiones editoriales. |
| 2026-11-29 | Scaffold Astro + Tailwind, diseño y componentes compartidos. |
| 2026-11-29 | Migración de 6 proyectos y 29 imágenes al repo. |
| 2026-11-29 | Páginas, SEO, 404, redirecciones y workflow de deploy. |
| 2026-11-29 | `npm run check` y `npm run build` correctos; sin enlaces rotos internos ni `alt=""`. |
| 2026-12-11 | Favicon nuevo (C con hoja sobre verde queñua) y fusión a `main`. |
| 2026-12-11 | Limpieza: ramas `redesign`, `legacy` y `devPablo` eliminadas; stubs e imágenes sin uso retirados. |
| 2026-12-11 | Rendimiento: video del hero 7,5 → 0,9 MB, imágenes recomprimidas y `srcset` con ancho explícito; `dist` queda en ~11 MB. |
| 2026-12-11 | Limpieza: carpeta de referencia `video-hero/` (17,3 MB) eliminada junto con su regla en `.gitignore`. |
