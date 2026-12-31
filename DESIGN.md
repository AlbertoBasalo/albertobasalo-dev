---
version: alpha
name: Alberto Basalo 2027
description: Identidad Atlántico Eléctrico para albertobasalo.com, aicode.academy, aiddbot.com, Marp y redes. Fuente única en AlbertoBasalo/albertobasalo.
colors:
  primary: "#2563EB"
  on-primary: "#FFFFFF"
  accent: "#047E58"
  warning: "#B05109"
  error: "#DC2626"
  bg: "#F8FAFC"
  surface: "#EDF2F7"
  text: "#0F172A"
  muted: "#475569"
  border: "#CBD5E1"
  dark:
    bg: "#070D19"
    surface: "#0F172A"
    text: "#E2E8F0"
    muted: "#94A3B8"
    border: "#1E293B"
    primary: "#60A5FA"
    on-primary: "#070D19"
    accent: "#34D399"
    warning: "#FBBF24"
    error: "#F87171"
typography:
  brand:
    fontFamily: Audiowide
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.15
  headline-lg:
    fontFamily: Audiowide
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.15
  headline-md:
    fontFamily: Audiowide
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.2
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label-md:
    fontFamily: Audiowide
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
  code:
    fontFamily: Fira Code
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: '"calt" 1, "liga" 1'
rounded:
  sm: 6px
  md: 10px
  lg: 16px
  mark: 112px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  gutter: 16px
  section: 48px
  content: 64rem
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: ease-in-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: ease-out
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-in
  cursor-blink:
    duration: 1600ms
    delay: 0ms
    timingFunction: steps(1, end)
components:
  button-primary:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px
  button-primary-hover:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.primary}"
  button-secondary:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px
  link:
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    padding: 24px
  mark:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.accent}"
  input:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: 12px
  input-error:
    textColor: "{colors.error}"
    backgroundColor: "{colors.bg}"
  badge-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
  badge-primary-dark:
    backgroundColor: "{colors.dark.primary}"
    textColor: "{colors.dark.on-primary}"
    rounded: "{rounded.sm}"
  badge-accent:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
  warning:
    textColor: "{colors.warning}"
    backgroundColor: "{colors.bg}"
  muted:
    textColor: "{colors.muted}"
    backgroundColor: "{colors.bg}"
  border:
    backgroundColor: "{colors.border}"
    textColor: "{colors.text}"
  button-primary-dark:
    backgroundColor: "{colors.dark.bg}"
    textColor: "{colors.dark.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px
  button-secondary-dark:
    backgroundColor: "{colors.dark.bg}"
    textColor: "{colors.dark.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px
  card-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.text}"
    rounded: "{rounded.lg}"
    padding: 24px
  input-dark:
    backgroundColor: "{colors.dark.bg}"
    textColor: "{colors.dark.text}"
    rounded: "{rounded.md}"
    padding: 12px
  input-error-dark:
    backgroundColor: "{colors.dark.bg}"
    textColor: "{colors.dark.error}"
  mark-dark:
    backgroundColor: "{colors.dark.bg}"
    textColor: "{colors.dark.accent}"
  warning-dark:
    backgroundColor: "{colors.dark.bg}"
    textColor: "{colors.dark.warning}"
  muted-dark:
    backgroundColor: "{colors.dark.bg}"
    textColor: "{colors.dark.muted}"
  border-dark:
    backgroundColor: "{colors.dark.border}"
    textColor: "{colors.dark.text}"
---

# DESIGN.md · Alberto Basalo 2027

Guía para agentes. Los tokens YAML son los valores normativos. La prosa indica cómo aplicarlos. El mapa de entrada del repo es `@llms.txt`. Las decisiones cerradas de identidad viven en `@brand/BRAND_2027.md`. El CSS de runtime vive en `@brand/tokens.css`.

## Overview

Este repositorio es la fuente única de verdad de la identidad visual 2027. Los sitios `albertobasalo.com`, `aicode.academy` y `aiddbot.com`, las slides de Marp y los gráficos de redes copian o importan desde aquí. Los cambios de marca se hacen solo en este repo.

La interfaz es sobria: menos es más. Profesional, técnica y legible. Un solo símbolo `A_`, tres familias tipográficas y la paleta Atlántico Eléctrico. Decora en verde, actúa en azul, resalta algo muy top en amarillo. El rojo queda para errores.

Antes de diseñar o implementar:

1. Lee `@llms.txt` y este archivo completo.
2. Lee `@brand/BRAND_2027.md` y `@brand/tokens.css`.
3. Usa los SVG de `@brand/assets/a-mark-dark.svg`, `@brand/assets/a-mark-light.svg`, `@brand/assets/a-mark-avatar-dark.svg` y `@brand/assets/favicon.svg`.
4. Si un valor de este archivo y `@brand/tokens.css` discrepan, corrige este archivo para que coincida con los tokens CSS y avisa. No inventes un tercer valor.

Los tokens de color de primer nivel (`colors.primary`, `colors.bg`, …) son el tema claro por defecto. En tema oscuro usa el grupo `colors.dark` y los componentes con sufijo `-dark`.

## Colors

Paleta **Atlántico Eléctrico**. Uso de color (decidido 30/12/2026): **decora en verde, actúa en azul, resalta algo muy top en amarillo**. Rojo = solo errores. Fuente: repo de identidad.

Contraste WCAG AA: texto normal ≥ 4.5:1 sobre fondo. Los pares de `@brand/BRAND_2027.md` ya están calculados.

| Rol | Token CSS | Claro | Oscuro |
|---|---|---|---|
| Fondo | `--ab-bg` | `#F8FAFC` | `#070D19` |
| Superficie | `--ab-surface` | `#EDF2F7` | `#0F172A` |
| Texto | `--ab-text` | `#0F172A` | `#E2E8F0` |
| Texto apagado | `--ab-muted` | `#475569` | `#94A3B8` |
| Borde | `--ab-border` | `#CBD5E1` | `#1E293B` |
| Primario (acción) | `--ab-primary` | `#2563EB` | `#60A5FA` |
| Texto sobre primario | `--ab-on-primary` | `#FFFFFF` | `#070D19` |
| Resalte (decoración) | `--ab-accent` | `#047E58` | `#34D399` |
| Aviso (CTA top) | `--ab-warning` | `#B05109` | `#FBBF24` |
| Error | `--ab-error` | `#DC2626` | `#F87171` |

- **Verde (`--ab-accent`):** decoración y resalte. Bordes de sección o tarjeta, chips de icono, marcadores `//`, tintes de hero, énfasis y selección de texto. No uses azul ni ámbar para decorar.
- **Azul (`--ab-primary`):** solo acción. Enlaces, botones, `role="button"`, foco y estados hover/focus de controles. Nunca decorativo.
- **Ámbar (`--ab-warning`):** solo un CTA muy prominente o un anuncio excepcional. Como máximo uno por vista; en duda, no lo uses. No cycles ni bordes decorativos en ámbar.
- Los CTA habituales son outline: texto y borde `--ab-primary` sobre el fondo. El par `--ab-on-primary` queda para badges y piezas rellenas, no para botones.
- Error claro `#DC2626` sobre superficie `#EDF2F7` solo llega a ≥ 3:1: válido para iconos y bordes. El texto de error va sobre el fondo.
- En CSS de producto, usa las variables `--ab-*`. No copies hex sueltos si el token existe.
- Borra el azul de Pico `#0172ad`, el violeta `#8b5cf6` y la paleta anterior (`#3B82F6`, `#22C55E`, `#8B5CF6`).

## Slogan

El slogan de marca es **Inteligencia aplicada** (decidido 30/12/2026). Sustituye “Learn to code smarter” y variantes. Úsalo tal cual, en español, sin variantes. Fuente: repo de identidad.

## Typography

Tres familias, cada una con un trabajo:

- **Audiowide** (solo 400): marca, anagrama, h1, h2, botones/CTA y claims cortos tipo “Inteligencia aplicada”. Nunca en párrafos.
- **Inter** (400–700): cuerpo, h3, h4 y UI de lectura.
- **Fira Code** (400–700, ligaduras activas): código, editores, screencasts y el `_` de cursor.

Carga local en `.woff2` autoalojadas, igual en todos los sitios. Importa `@brand/fonts/fonts.css` o `@brand/tokens.css`, que ya incluye esas caras. No uses Google Fonts ni sustituyas por `Roboto` o `Anonymous Pro`.

En CSS:

- `@brand/fonts/fonts.css` declara `@font-face` para Audiowide 400, Inter 400–700 y Fira Code 400–700
- `--ab-font-brand`, `--ab-font-body`, `--ab-font-code`
- `h1`, `h2`, `.ab-brand`, `.ab-claim` y los botones usan Audiowide 400
- `h1` es un poco más grande: `clamp(2.15rem, 1.7rem + 1.8vw, 2.75rem)`
- `h3` y `h4` siguen en Inter 600
- `code`, `kbd`, `pre` y `samp` usan Fira Code con `"calt" 1, "liga" 1`

## Layout

Composición clara: titular → texto de apoyo → acción principal. El espacio en blanco separa bloques antes que bordes o sombras.

- Escala de 4 px: 4 / 8 / 16 / 24 / 32 / 48.
- Ancho de lectura: `64rem`.
- Padding interno de tarjeta: 24 px.
- Ritmo vertical constante. Sin desplazamientos ad hoc.
- En rejillas de 3 o más columnas, reduce el tamaño del titular y permite el corte de palabra.

## Elevation & Depth

La jerarquía sale del contraste tonal, no de sombras pesadas. El fondo es `--ab-bg`. Las tarjetas y bloques usan `--ab-surface` y `--ab-border`. Evita glow, glassmorphism y degradados decorativos.

## Shapes

Radios de `@brand/tokens.css`: 6 px (`--ab-radius-sm`), 10 px (`--ab-radius`), 16 px (`--ab-radius-lg`). El símbolo `A_` usa un rectángulo redondeado; no redibujes el path.

Iconos de UI, slides y gráficos: **Lucide** (lucide.dev), trazo 2 px, `currentColor`.

## Motion & Micro-interaction

Movimiento corto y funcional. Blades usa `--pico-transition: 0.2s ease-in-out`; mantén ese ritmo. La única animación en bucle permitida es el parpadeo del cursor `_` en la web interactiva, porque es la imagen de marca. Nada más se mueve por decoración. Respeta `prefers-reduced-motion`. Anima `transform` y `opacity`, no propiedades que fuercen layout.

- Los SVG oficiales de `A_` son estáticos. Úsalos tal cual en PDF, Marp, GitHub, redes, favicon, impresión y `<img src="*.svg">`. El `_` queda siempre visible.
- El `_` de `BlinkCursor` parpadea como cursor de terminal, en `--ab-accent`, con `.ab-cursor` o `.blink-cursor`.
- En la web, si el sitio inlina el SVG de `A_`, `tokens.css` anima solo el rectángulo `.ab-cursor`. No metas la animación dentro del archivo SVG.
- Con `prefers-reduced-motion: reduce` y en `@media print`, el `_` queda visible y quieto.

Estados hover, focus-visible, active, disabled y loading deben verse. El foco usa `--ab-primary`.

## Voice & Content Strategy

- **Tono:** sobrio, preciso y cercano. Sin hipérbole, sin exclamaciones de marketing y sin relleno.
- **Idioma:** la UI pública de marca y formación va en español. Docs y código van en inglés, como en el perfil de GitHub.
- **Capitalización:** sentence case en titulares, botones y etiquetas. Los nombres propios de producto se escriben tal cual: AIDDbot, AI Code Academy.
- **Terminología:** AI-Driven Development, Human in the Loop, Rules Over Tools, Spec Driven Development. El símbolo se escribe `A_`.
- **Botones:** verbo + resultado (`Ver curso`, `Contactar`), nunca `OK` o `Submit`.
- **Errores:** di qué falló y el siguiente paso concreto.

## Components

Implementa con HTML semántico y Blades CSS (`@sveti/blades` 3.1.4). Importa `@brand/tokens.css` justo después de Blades. Los nombres `--pico-*` de ese archivo coinciden con Blades 3.1.4.

- **CTA y `role="button"`:** outline. Fondo transparente, borde y texto `--ab-primary`, tipografía Audiowide 400, radio 10 px. Sin relleno azul.
- **Hover:** tinte suave `--ab-primary-hover-fill`, sin relleno sólido.
- **Toggle de tema:** también sin fondo de superficie; clase `.ab-theme-toggle`.
- **Enlaces:** `--ab-primary`.
- **Tarjetas:** `--ab-surface`, borde `--ab-border`, radio 16 px. Acento superior decorativo en `--ab-accent` (verde), no en primario ni warning.
- **Icon chips y hero tint:** `--ab-accent`.
- **Resalte / mark / `//`:** verde `--ab-accent`.
- **CTA top excepcional:** `--ab-warning` (ámbar), como máximo uno; en duda, no.
- **Errores:** `--ab-error`.
- **Inputs:** foco con primario; inválido con error; válido con accent.

Símbolo `A_`:

- `A` de Audiowide + cursor de terminal verde. Vectores puros, sin dependencia de fuentes. El rectángulo del cursor lleva `class="ab-cursor"`. El archivo oficial no incluye animación.
- `A` en tinta neutra por defecto. `A` azul solo en avatares sociales (`@brand/assets/a-mark-avatar-dark.svg`).
- Un solo símbolo para todos los destinos; cambia solo el texto de al lado.
- Tema: `@brand/assets/a-mark-dark.svg` en oscuro, `@brand/assets/a-mark-light.svg` en claro.
- Favicon: `@brand/assets/favicon.svg` (cambia solo con `prefers-color-scheme`).
- En HTML estático o con `<img>`, usa `<picture>` y `prefers-color-scheme`. El `_` no parpadea.
- En la web interactiva, inlina el SVG para que `.ab-cursor` parpadee a 1.6 s. No recolorees el SVG a mano.

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="brand/assets/a-mark-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="brand/assets/a-mark-light.svg">
  <img src="brand/assets/a-mark-light.svg" alt="A_ Alberto Basalo" width="80" height="80">
</picture>
```

Badges de GitHub y piezas planas: azul primario `2563EB` y verde de resalte `047E58`.

Marp, PDF y piezas estáticas: usa el tema `ab` en `@brand/marp/ab.css` y los SVG oficiales sin parpadeo. Ese archivo aplica estos mismos tokens y deja el `_` visible y quieto. Las slides claras son el valor por defecto; `<!-- class: invert -->` activa la paleta oscura. No inventes otra paleta para slides.

## Do's and Don'ts

- Do trata este repo como la única fuente: copia o importa `brand/`, no reescribas tokens en cada sitio.
- Do usa `--ab-*` en producto y `--pico-*` solo como puente hacia Blades.
- Do mantén WCAG AA y el texto de error sobre el fondo, no sobre la superficie clara.
- Do usa Audiowide en marca, h1, h2, CTA y claims cortos.
- Do usa Lucide a 2 px y `currentColor`.
- Don't introduzcas colores fuera de la paleta si un token ya resuelve el problema.
- Don't uses violeta, el azul de Pico `#0172ad` ni la paleta anterior.
- Don't pongas Audiowide en párrafos, ni Roboto, ni Anonymous Pro.
- Don't uses botones con fondo azul relleno.
- Don't redibujes `A_`, ni uses la `A` azul fuera de avatares sociales.
- Don't sobrecargues una vista con documentación interna de marca.
- Don't animes por decoración ni ignores `prefers-reduced-motion`. El parpadeo del `_` es la excepción de marca, y solo en la web interactiva.
- Don't metas animación en los SVG oficiales ni uses un fotograma a medias del parpadeo en PDF, Marp, redes o impresión.

## Agent protocol

Cuando trabajes en un sitio o pieza de Alberto Basalo:

1. Empieza por `@llms.txt` y aplica esta guía antes de elegir color, tipo, icono o logo.
2. Si falta un token, pregunta o reutiliza el más cercano. No abras una paleta nueva.
3. Si el encargo cambia la identidad, el cambio entra primero aquí y en `brand/`, y después se propaga.
4. En el perfil de GitHub (`README.md`) aplica la marca con el símbolo y los badges; deja la documentación en `brand/` y en este archivo.
