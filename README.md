# Ayuda.LA — Tema CSS para presentaciones Reveal.js

Kit de tema visual completo para generar presentaciones con la identidad de **Ayuda.LA**. Diseñado para que un agente de IA pueda producir nuevas presentaciones que conserven exactamente los mismos colores, tipografía, componentes y estilo visual del proyecto original.

## Requisitos

| Dependencia | Versión | Carga |
|---|---|---|
| **Reveal.js** | 5.1.0 + plugins Notes y Highlight | Local (`course/vendor/reveal.js-5.1.0/`) |
| **Bricolage Grotesque** | variable 200–800 | Local (`course/fonts/`, vía `css/fonts.css`) |
| **Source Sans 3** | variable 200–900 + italic | Local (`course/fonts/`, vía `css/fonts.css`) |
| **Fira Code** | variable 300–700 | Local (`course/fonts/`, vía `css/fonts.css`) |
| **Conexión a internet** | — | No hace falta: todo se sirve en local |

Las fuentes se sirven en local como `woff2` (subsets latin y latin-ext) y Reveal.js está copiado en `course/vendor/`, así que la presentación funciona sin internet (aulas, eventos, wifi malo).

No hay build step, bundler ni `package.json`. Es HTML/CSS/JS puro.

## Inicio rápido

```bash
# Opción 1 — Docker (recomendado)
docker compose up
# → http://localhost:38333

# Opción 2 — Python
python3 -m http.server 8000 --directory course
# → http://localhost:8000

# Opción 3 — Abrir directamente
open course/index.html
```

## Estructura del proyecto

El kit vive entero en `course/`, que es a la vez la plantilla y la estructura de cada presentación nueva. No hay copias en la raíz:

```
mi-nueva-presentacion/
├── course/
│   ├── index.html          ← la presentación (en el kit, la plantilla con ejemplos)
│   ├── css/
│   │   ├── fonts.css             ← @font-face locales
│   │   ├── ayudala-dark.css      ← tema base (NO modificar)
│   │   ├── components.css        ← componentes genéricos (NO modificar)
│   │   ├── components-extra.css  ← componentes especializados, opcional
│   │   └── highlight-ayudala.css ← colores del resaltado de código
│   ├── fonts/                ← woff2 locales
│   ├── vendor/
│   │   └── reveal.js-5.1.0/  ← Reveal.js + plugins Notes y Highlight
│   └── js/
│       └── course.js         ← breadcrumb (lee data-module-title)
├── Caddyfile               ← configuración Caddy para producción
├── docker-compose.yml      ← docker compose up
├── COMPONENT-REFERENCE.md  ← referencia de todos los componentes con su HTML
├── CHANGELOG.md            ← historial de cambios del kit
└── README.md               ← documentación del curso específico
```

## Cómo crear una nueva presentación

### 1. Copiar el kit

```bash
cp -r ayudala-css-theme-ppt/ mi-nuevo-curso/
cd mi-nuevo-curso/
rm -rf .git
# course/index.html ya es la plantilla: editarla directamente
```

### 2. Nombrar los módulos

El breadcrumb del footer toma el nombre de cada módulo del atributo `data-module-title` de su `<section>` horizontal. No hace falta editar `course.js`:

```html
<section data-module="1" data-module-title="Módulo 1 · Título del primer módulo">
  ...
</section>
```

El objeto `MODULES` de `course.js` sigue funcionando como alternativa para decks viejos.

### 3. Editar `course/index.html`

- Cambiar el `<title>` del documento.
- Cambiar el texto en `.course-header .course-title`.
- Cambiar el texto en `.course-footer .copy`.
- Agregar slides dentro de `<div class="slides">`.

### 4. Agregar slides

Cada módulo va en un `<section data-module="N" data-module-title="...">` horizontal. Dentro, cada slide es un `<section>` vertical anidado. Ver `course/index.html` del kit para ejemplos de los componentes más usados, y `COMPONENT-REFERENCE.md` para todos.

Si usás componentes especializados (chat multi-agente, demo player, glosario, roadmap, arquitectura en capas, etc.), descomentá en el `<head>` la línea de `css/components-extra.css`.

## Configuración de Reveal.js

Estos son los parámetros exactos de inicialización. **No cambiarlos** para mantener la coherencia visual:

```javascript
Reveal.initialize({
  hash: true,
  slideNumber: 'c/t',
  controls: true,
  progress: true,
  history: true,
  transition: 'fade',
  transitionSpeed: 'fast',
  backgroundTransition: 'fade',
  width: 1280,
  height: 800,
  margin: 0.08,
  minScale: 0.2,
  maxScale: 1.6,
  center: true,
  pdfSeparateFragments: false,
  plugins: [ RevealNotes, RevealHighlight ]
});
```

Puntos clave:
- **Dimensiones**: 1280 × 800 px (ratio 16:10). Todo el CSS está calibrado para este tamaño.
- **`center: true`**: el contenido de cada slide se centra en vertical. El texto sigue alineado a la izquierda (`text-align: left`).
- **`margin: 0.08`**: deja un 8% de aire alrededor del lienzo.
- **Transición**: `fade` rápida. No usar `slide`, `convex` ni `zoom`.
- **Plugins**: `RevealNotes` abre la vista del orador con la tecla **S**; `RevealHighlight` resalta los `<pre><code>` con los colores de `css/highlight-ayudala.css`.

## Atajos de teclado

| Tecla | Acción |
|---|---|
| `→` `←` `↑` `↓` / `Espacio` | Navegar entre slides (horizontal = módulos, vertical = slides del módulo) |
| `S` | Vista del orador: notas, slide siguiente y reloj (abre una ventana aparte) |
| `F` | Pantalla completa |
| `Esc` / `O` | Vista general de todos los slides |
| `B` / `,` / `.` | Pantalla en negro (pausa) |
| `?` | Ayuda con todos los atajos |

## Exportar a PDF

1. Abrir el deck con `?print-pdf` al final de la URL, por ejemplo `http://localhost:38333/?print-pdf`.
2. Imprimir desde Chrome o Chromium (`Ctrl/Cmd + P`), destino **Guardar como PDF**, orientación horizontal, márgenes **Ninguno** y **Gráficos de fondo** activado.

Cada slide sale en una página de 1280 × 800 y los fragmentos se muestran completos (`pdfSeparateFragments: false`). Limitación conocida: el header y el footer se repiten en cada página, pero el breadcrumb queda con el nombre del primer módulo porque se actualiza por JavaScript al navegar.

## Despliegue con Docker

`docker compose up` levanta Caddy 2 (`caddy:2`) en el puerto `38333`, sirviendo solo `course/`. El `Caddyfile` agrega compresión zstd/gzip, caché de un día para CSS, JS y fuentes, y las cabeceras `X-Content-Type-Options`, `X-Frame-Options` y `Referrer-Policy`.

## Paleta de colores

### Fondos
| Token | Hex | Uso |
|---|---|---|
| `--ayl-bg-primary` | `#111827` | Fondo principal (gray-900) |
| `--ayl-bg-surface` | `#1F2937` | Tarjetas, paneles (gray-800) |
| `--ayl-bg-elevated` | `#374151` | Code blocks, tags (gray-700) |

### Texto
| Token | Hex | Uso |
|---|---|---|
| `--ayl-text-primary` | `#F3F4F6` | Texto principal (gray-100) |
| `--ayl-text-muted` | `#9CA3AF` | Texto secundario (gray-400) |
| `--ayl-text-dim` | `#8B93A1` | Meta, captions (5,7:1 sobre el fondo, cumple WCAG AA) |

### Acentos marca
| Token | Hex | Uso |
|---|---|---|
| `--ayl-orange` | `#FB8C23` | CTA principal, logo, enlaces |
| `--ayl-orange-hover` | `#FFA24D` | Hover sobre naranja |
| `--ayl-orange-ink` | `#373435` | Texto sobre fondo naranja |
| `--ayl-teal` | `#114C5C` | CTA secundario |
| `--ayl-teal-hover` | `#1A6B80` | Hover sobre teal |

### Estados semánticos
| Token | Hex | Uso |
|---|---|---|
| `--ayl-success` | `#10B981` | OK, completado, mejora |
| `--ayl-warning` | `#F59E0B` | Advertencia, atención |
| `--ayl-danger` | `#EF4444` | Error, problema, riesgo |
| `--ayl-info` | `#3B82F6` | Información, nota, herramienta |

### Bordes
| Token | Hex | Uso |
|---|---|---|
| `--ayl-border` | `#374151` | Borde sutil por defecto |
| `--ayl-border-strong` | `#4B5563` | Borde más visible |

### Colores adicionales usados en componentes
Todavía no son variables `--ayl-*`; están escritos directamente en estos archivos.

| Hex | Uso | Archivo |
|---|---|---|
| `#6BC5D8` | Teal claro (`.text-teal`, tags teal, números en código) | `components.css`, `components-extra.css`, `highlight-ayudala.css` |
| `#0A0F1A` | Negro azulado (fondo terminal) | `components.css` |
| `#fbbf24` | Amarillo dorado (orquestador, funciones en código) | `components-extra.css`, `highlight-ayudala.css` |
| `#B568D8` | Púrpura (agente comms) | `components-extra.css` |
| `#c084fc` | Violeta claro (capa 4, comm) | `components-extra.css` |
| `#5eb9cc` | Cyan (capa 2, analogías) | `components-extra.css` |
| `#8ecfe0` | Cyan claro (código en analogías) | `components-extra.css` |
| `#7dd48f` | Verde claro (categoría agentes cheatsheet) | `components-extra.css` |
| `#b89af5` | Violeta (categoría herramientas cheatsheet) | `components-extra.css` |

## Tipografía

| Variable | Fuente | Pesos usados | Uso |
|---|---|---|---|
| `--ayl-font-display` | Bricolage Grotesque | 400–800 | Títulos, headings, labels de módulo |
| `--ayl-font-body` | Source Sans 3 | 300–700, italic | Cuerpo de texto, descripciones |
| `--ayl-font-mono` | Fira Code | 400–600 | Código, terminales, timestamps, badges |

Reglas tipográficas:
- `h1`–`h3`: `--ayl-font-display`, peso 700, `letter-spacing: -0.02em`
- `h4`: `--ayl-font-display`, color `--ayl-orange`
- Tamaño base: `28px` (`--r-main-font-size`); párrafos con `line-height: 1.5`
- Listas: marker color `--ayl-orange`
- Inline `code`: fondo `--ayl-bg-elevated`, color `--ayl-orange`
- Bloques de código: Fira Code a `0.7em`, con resaltado de sintaxis de `highlight-ayudala.css`

## Radios y sombras

| Token | Valor |
|---|---|
| `--ayl-radius-sm` | `6px` |
| `--ayl-radius` | `8px` |
| `--ayl-radius-lg` | `12px` |
| `--ayl-shadow-sm` | `0 1px 2px rgba(0,0,0,0.3)` |
| `--ayl-shadow` | `0 4px 12px rgba(0,0,0,0.4)` |
| `--ayl-shadow-lg` | `0 12px 32px rgba(0,0,0,0.5)` |

## Notas para agentes IA

Ver **`COMPONENT-REFERENCE.md`** para la referencia completa de todos los componentes CSS disponibles con su HTML esperado. Los marcados con "Requiere `css/components-extra.css`" necesitan descomentar esa línea en el `<head>`.

### Reglas de oro

1. **Nunca modificar `ayudala-dark.css`, `components.css` ni `components-extra.css`**. Estos archivos definen la identidad visual. Solo agregar CSS adicional si es estrictamente necesario.
2. **Siempre usar variables CSS** (`var(--ayl-*)`) en lugar de valores hex hardcodeados.
3. **Dimensiones de slide: 1280 × 800**. No exceder el contenido visible. Si un slide tiene mucho contenido, reducir `font-size` con clases `.small` (0.8em) o `.xsmall` (0.7em).
4. **Estructura de módulos**: cada módulo va en un `<section data-module="N" data-module-title="Nombre">` con sub-slides `<section>` anidados.
5. **Primer slide de cada módulo**: usar la clase `.module-divider` para la portada del módulo.
6. **Primer slide global**: usar `.cover-slide` para la portada del curso.
7. **Último slide global**: usar `.thanks-slide` para el cierre.
8. **Texto alineado a la izquierda**, no centrado en horizontal (excepto `.thanks-slide` y `.commandments`). En vertical el contenido se centra por `center: true`.
9. **Gradientes en portadas**: usar `radial-gradient` con `rgba(251,140,35,0.12–0.15)` para naranja y `rgba(17,76,92,0.30)` para teal.
10. **Sin imágenes**: el diseño es tipográfico + CSS puro. Usar emojis, SVG inline o CSS para elementos visuales.
11. **Speaker notes**: usar `<aside class="notes">` dentro de cada `<section>` de slide. Se ven con la tecla **S** (vista del orador).
12. **Tags/pills para metadata**: usar `.tag-pill` con variantes `.orange`, `.teal`, `.pink`.
13. **Bloques de código en slides**: usar `<pre><code class="language-xxx" data-trim>`. Para resaltar líneas por pasos: `data-line-numbers="1|3-4"`.
14. **Accesibilidad**: marcar con `aria-hidden="true"` los elementos puramente decorativos (puntos, flechas, íconos sin texto) y no bloquear el zoom en el `<meta name="viewport">`.
