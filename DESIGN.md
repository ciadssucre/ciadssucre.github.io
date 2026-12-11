# DESIGN.md — CIADS Sucre

Sistema visual editorial para el sitio de CIADS. Adaptación del DESIGN.md de
[WIRED](https://getdesign.md/wired/design-md) de la colección
[VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md):
un sitio que se lee como una revista impresa llevada a la web, no como una landing de SaaS.

Es una **adaptación**, no una copia: conserva la estructura de revista (serif,
reglas finas, esquinas rectas en botones, imágenes con 12 px, densidad editorial) pero incorpora una paleta
tierra ampliada y movimiento contenido. El resultado debe sentirse como una
revista andina impresa en papel crema, no como un panel de control.

Todo el sitio es en español y se construye con Astro 7 + Tailwind CSS 4.
Los tokens viven en `src/styles/global.css`; no se hardcodean colores en los componentes.

---

## 1. Tema y atmósfera

- Lienzo crema y papel cálido, tinta negra, sin degradados ni sombras difusas.
- Densidad de revista: titulares grandes en serif, cuerpo de lectura en serif humanista,
  metadatos y botones en sans.
- La jerarquía la sostienen el contraste de superficie, las líneas de 1 px (`hairline`)
  y los bloques de color plano.
- Fotografía documental a sangre, con pie de foto en versalitas y reglas finas.
- El color llega por bandas y acentos: terracota (tierra), verde queñua (vida),
  ocre (semilla) y azul (enlace). Nunca por degradados ni por sombras.
- El movimiento acompaña la lectura: entradas escalonadas, reglas que se dibujan
  y microfeedback en botones. Nunca estorba ni se repite en elementos frecuentes.
- La portada admite una foto a sangre con una capa plana de tinta al 55 % para
  sostener el titular en blanco. Es la única excepción al lienzo claro.

---

## 2. Color

Neutrales:

| Token | Hex | Rol |
| --- | --- | --- |
| `ink` | `#000000` | Titulares, texto principal, botones, banda del pie |
| `ink-soft` | `#1a1a1a` | Cuerpo de lectura sobre lienzo |
| `body` | `#6a6257` | Metadatos, bajadas, texto secundario |
| `hairline` | `#ddd3c2` | Reglas de 1 px, separadores, bordes de tarjetas |
| `canvas` | `#f7f2e9` | Fondo por defecto, papel crema |
| `canvas-soft` | `#efe8da` | Bandas alternas neutras, fichas laterales |
| `card` | `#fdfaf3` | Superficie de tarjeta sobre el lienzo crema |

Acentos tierra:

| Token | Hex | Rol |
| --- | --- | --- |
| `clay` | `#a04720` | Terracota profunda. Reglas superiores, etiquetas de sección |
| `clay-soft` | `#f9efe8` | Fondo cálido para fichas de medio ambiente |
| `forest` | `#17795e` | Verde queñua intenso. Etiquetas, categorías, enlaces y banda CTA |
| `forest-soft` | `#d9ebe2` | Fondo verde claro para fichas e iconos |
| `ochre` | `#7f5616` | Ocre profundo. Cifras de sección y tercer acento |
| `ochre-soft` | `#f7efdf` | Fondo ocre claro |
| `sand` | `#ece3d2` | Lienzo cálido más profundo para la banda de contexto |
| `link` | `#2f5d50` | Enlaces dentro de artículos (verde queñua) |

Reglas:

- Negro para el logotipo, los CTA principales y el pie. El verde queñua conduce
  categorías, enlaces de cuerpo, resaltados y la banda CTA; el azul deja de usarse.
- Los acentos tierra se usan en **etiquetas, reglas, fondos de banda e iconos**,
  no como color de cuerpo de lectura.
- Máximo dos acentos por sección. Si una sección usa terracota y ocre, el verde
  queda para la siguiente.
- La banda CTA es la excepción cromática: usa `forest` a sangre con texto blanco.
  El pie y el masthead vuelven al negro para cerrar la composición.
- No hay paleta de error/éxito: los formularios resuelven con negro y gris.
- No se inventan cifras, premios ni datos institucionales para llenar la portada.

---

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
- Titulares con `text-wrap: balance` para evitar viudas.

---

## 4. Componentes

- **Botón primario** (`.btn`): rectángulo negro, texto crema, 0 px de radio.
- **Botón secundario** (`.btn-outline`): borde negro de 1 px, fondo crema; se invierte al hover.
- **Sobre fondo negro/verde** (`.btn-inverse`, `.btn-inverse-outline`).
- **Enlace con regla** (`.link-rule`): sans bold con subrayado de 1 px.
- **Etiqueta de sección** (`.eyebrow`): versalitas con una regla corta de 1 px a la izquierda;
  el color de la regla y del texto puede ser un acento tierra.
- **Tarjeta de proyecto**: imagen 4:3 sin radio, regla superior, categoría/tipo/año,
  titular serif y extracto. La categoría puede ir en terracota.
- **Fila de archivo**: año/label en columna fija, titular serif y categoría; hover subrayado.
- **Masthead**: franja negra fina con datos institucionales + cabecera blanca con logotipo y navegación.
  Una regla tricolor de 3 px (clay/ochre/forest) cruza el borde superior.
- **Banda CTA**: bloque verde queñua a sangre con titular serif y botones blancos.
- **Ficha lateral**: fondo `canvas-soft`, borde superior de 2 px negro, sin radio.
- **Banda de contexto**: fondo `sand`, tarjetas con regla superior de 2 px en el acento
  correspondiente, viñeta serif y viñetas de proceso numeradas.
- **Portada con foto**: imagen a sangre, capa plana `bg-ink/55`, titular serif blanco,
  botones inverse y crédito de la foto en versalitas al final del bloque.
- **Memoria visual**: grilla de seis fotografías del archivo con regla superior de 1 px,
  etiqueta en terracota y zoom contenido solo con puntero fino.
- **Créditos de imagen**: línea de metadatos bajo la foto de cabecera de cada entrada;
  toda imagen con licencia que lo exige lleva autor y licencia.
- **Reveal**: bloques con `data-reveal` entran con opacidad y 16 px de elevación;
  los grupos usan `--reveal-delay` de 60–80 ms entre elementos.

Nada de `border-radius` salvo iconos circulares puntuales y las imágenes, que
usan `--radius-img` (12 px). Sin `box-shadow`: la elevación se resuelve con
líneas, contraste de superficie y color.

---

## 5. Layout

- Contenedor: `max-w-7xl` (80 rem) con `px-5` / `sm:px-8`.
- Grilla editorial de 12 columnas en desktop: 7–8 para la nota principal, 4–5 para la columna lateral.
- Secciones: `py-14` móvil / `py-20` desktop.
- Reglas de 1 px entre filas y bloques; reglas de 2 px solo para abrir el bloque de sección.
- La portada va a sangre: imagen y capa de tinta de borde a borde; solo el texto interior se limita a `max-w-7xl`.

---

## 6. Movimiento

| Elemento | Comportamiento | Duración / curva |
| --- | --- | --- |
| Entrada de portada | Opacidad + 18 px, escalonada | 620 ms, `--ease-out` |
| Bloques al hacer scroll | Opacidad + 16 px, escalonada por grupo | 520 ms, `--ease-out` |
| Reglas de sección | `scaleX(0 → 1)` desde la izquierda | 600 ms, `--ease-out` |
| Hover de imágenes | `scale(1.04)` + leve opacidad, solo puntero fino | 600 ms, `--ease-out` |
| Pulsación de botones | `scale(0.97)` en `:active` | 140 ms, `--ease-out` |
| Cambios de color | Sin movimiento | 150 ms |

Curvas:

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
```

Reglas:

- Solo se animan `transform` y `opacity`. Nunca `width`, `height`, `margin`, `padding`,
  `top` ni `left`. Nunca `transition: all`.
- Nunca `ease-in` en interfaz; `ease-out` para entradas y salidas,
  `linear` solo para movimiento continuo.
- Nunca `scale(0)`: las entradas empiezan en `scale(0.97)` u opacidad 0.
- El movimiento de hover vive detrás de `@media (hover: hover) and (pointer: fine)`.
- `prefers-reduced-motion: reduce` conserva los fundidos de opacidad y elimina
  traslaciones, escalas y reglas animadas.
- Si JavaScript no está disponible, todo el contenido se muestra igual:
  los estados iniciales solo existen bajo `.js`.

---

## 7. Responsive

| Ancho | Cambios |
| --- | --- |
| `< 768px` | Navegación en panel desplegable, grillas a 1 columna, titular de portada ~2.9 rem |
| `768–1023px` | Navegación visible, tarjetas a 2 columnas, portada aún apilada |
| `≥ 1024px` | Grilla de revista completa (nota + secundarias), 4 columnas en áreas |

Objetivos táctiles: mínimo 40×40 px en iconos y 44 px de alto en botones.

---

## 8. Hacer / No hacer

**Hacer**

- Usar negro puro para logotipo, CTA principal y pie; verde queñua para la banda CTA.
- Titulares en Playfair 400; cuerpo de lectura en Lora; interfaz en Inter.
- Cerrar filas y bloques con `border-hairline` de 1 px; abrir secciones con regla de 2 px.
- Mantener las esquinas rectas en botones, tarjetas e inputs; las imágenes usan 12 px.
- Escribir etiquetas en mayúsculas con tracking amplio.
- Usar acentos tierra en etiquetas, reglas y fondos de banda, con moderación.
- Escalonar entradas de grupo con `--reveal-delay` de 60–80 ms.

**No hacer**

- No introducir degradados, sombras suaves ni acentos fuera de la paleta documentada.
- No redondear botones ni tarjetas; solo las imágenes llevan `--radius-img`.
- No poner titulares en sans ni cuerpo de artículo en Inter.
- No animar propiedades de layout ni usar `transition: all` o `ease-in`.
- No animar acciones de teclado ni elementos que se usan decenas de veces al día.
- No inventar cifras, premios ni datos institucionales para llenar la portada.
