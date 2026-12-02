# DESIGN.md — CIADS Sucre

Sistema visual editorial para el sitio de CIADS. Adaptación del DESIGN.md de
[WIRED](https://getdesign.md/wired/design-md) de la colección
[VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md):
un sitio que se lee como una revista impresa llevada a la web, no como una landing de SaaS.

Todo el sitio es en español y se construye con Astro 7 + Tailwind CSS 4.
Los tokens viven en `src/styles/global.css`; no se hardcodean colores en los componentes.

---

## 1. Tema y atmósfera

- Lienzo blanco puro, tinta negra, sin degradados ni sombras difusas.
- Densidad de revista: titulares grandes en serif, cuerpo de lectura en serif humanista,
  metadatos y botones en sans.
- La jerarquía la sostienen el contraste de superficie y las líneas de 1 px (`hairline`).
- Fotografía documental a sangre, con pie de foto en versalitas y reglas finas.
- Único acento cromático: azul de enlace (`#057dbc`), reservado para enlaces de texto.

## 2. Color

| Token | Hex | Rol |
| --- | --- | --- |
| `ink` | `#000000` | Titulares, texto principal, botones, banda del pie |
| `ink-soft` | `#1a1a1a` | Cuerpo de lectura sobre lienzo |
| `body` | `#6f6f6f` | Metadatos, bajadas, texto secundario |
| `hairline` | `#e0e0e0` | Reglas de 1 px, separadores, bordes de tarjetas |
| `canvas` | `#ffffff` | Fondo por defecto |
| `canvas-soft` | `#f5f5f5` | Bandas alternas, fichas laterales |
| `link` | `#057dbc` | Enlaces dentro de artículos |

Reglas:

- Negro para el logotipo, todos los CTA y el pie. Nunca se suaviza a gris.
- El azul no se usa en botones ni navegación; solo en enlaces de cuerpo de texto.
- No hay paleta de error/éxito: los formularios resuelven con negro y gris.

## 3. Tipografía

| Rol | Familia | Uso |
| --- | --- | --- |
| Display | Playfair Display (400) | Titulares, cifras grandes, citas |
| Cuerpo editorial | Lora (400) | Bajadas, párrafos de lectura, pies |
| Interfaz | Inter (400/700) | Navegación, botones, etiquetas, metadatos |

Escala base:

| Token | Tamaño | Uso |
| --- | --- | --- |
| `display-hero` | `clamp(2.9rem → 5.25rem)` / 0.97 | Titular de portada |
| `display-lg` | `2.75rem` / 1.08 | Título de sección |
| `display-md` | `2rem → 2.75rem` / 1.05 | Nota principal |
| `display-sm` | `1.6rem` / 1.12 | Tarjeta de proyecto |
| `body-lg` | `1.125rem` / 1.75 | Bajada y cuerpo de artículo |
| `body-md` | `1rem` / 1.6 | Texto corrido |
| `caption` | `0.65rem` / 700 / tracking 0.12em | Etiquetas y metadatos |

Principios:

- Serif para la narrativa, sans para la estructura. Un titular nunca va en Inter.
- Playfair siempre en peso 400: la elegancia viene del dibujo de la tipografía.
- Etiquetas y metadatos en mayúsculas con tracking amplio, como créditos de revista.

## 4. Componentes

- **Botón primario** (`.btn`): rectángulo negro, texto blanco, 0 px de radio.
- **Botón secundario** (`.btn-outline`): borde negro de 1 px, fondo blanco; se invierte al hover.
- **Sobre fondo negro** (`.btn-inverse`, `.btn-inverse-outline`).
- **Enlace con regla** (`.link-rule`): sans bold con subrayado de 1 px.
- **Etiqueta de sección** (`.eyebrow`): versalitas con una regla corta de 1 px a la izquierda.
- **Tarjeta de proyecto**: imagen 4:3 sin radio, regla superior, categoría/tipo/año, titular serif y extracto.
- **Fila de archivo**: año/label en columna fija, titular serif y categoría; hover subrayado.
- **Masthead**: franja negra fina con datos institucionales + cabecera blanca con logotipo y navegación.
- **Banda CTA**: bloque negro a sangre con titular serif y botones blancos.
- **Ficha lateral**: fondo `canvas-soft`, borde superior de 2 px negro, sin radio.

Nada de `border-radius` salvo iconos circulares puntuales. Sin `box-shadow`:
la elevación se resuelve con líneas y contraste de superficie.

## 5. Layout

- Contenedor: `max-w-7xl` (80 rem) con `px-5` / `sm:px-8`.
- Grilla editorial de 12 columnas en desktop: 7–8 para la nota principal, 4–5 para la columna lateral.
- Secciones: `py-14` móvil / `py-20` desktop.
- Reglas de 1 px entre filas y bloques; reglas de 2 px solo para abrir el bloque de sección.
- Imágenes a sangre en la portada con `max-w-[92rem]` y márgenes laterales de 2 rem.

## 6. Responsive

| Ancho | Cambios |
| --- | --- |
| `< 768px` | Navegación en panel desplegable, grillas a 1 columna, titular de portada ~2.9 rem |
| `768–1023px` | Navegación visible, tarjetas a 2 columnas, portada aún apilada |
| `≥ 1024px` | Grilla de revista completa (nota + secundarias), 4 columnas en áreas |

Objetivos táctiles: mínimo 40×40 px en iconos y 44 px de alto en botones.

## 7. Hacer / No hacer

**Hacer**

- Usar negro puro para logotipo, CTA y pie.
- Titulares en Playfair 400; cuerpo de lectura en Lora; interfaz en Inter.
- Cerrar filas y bloques con `border-hairline` de 1 px.
- Mantener las esquinas rectas en botones, tarjetas, inputs e imágenes.
- Escribir etiquetas en mayúsculas con tracking amplio.

**No hacer**

- No introducir acentos cromáticos fuera del azul de enlace.
- No redondear botones ni tarjetas.
- No usar sombras suaves: la jerarquía es tipográfica y lineal.
- No poner titulares en sans ni cuerpo de artículo en Inter.
- No inventar cifras, premios ni datos institucionales para llenar la portada.
