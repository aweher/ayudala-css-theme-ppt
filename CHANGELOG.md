# Historial de cambios

Cambios del kit de presentaciones Ayuda.LA, del más nuevo al más viejo.

## 2026-12-10

### Limpieza de referencias

- El README ya no menciona herramientas externas; la sección de reglas pasa a llamarse "Reglas de uso".
- En `.demo-player`, el turno de respuesta usa la clase `.assistant` (cambio de nombre de clase: los decks que copien esta versión del kit deben usar `.assistant`).

Mejoras surgidas de la auditoría de diseño y usabilidad.

### Estructura

- `course/` es la única fuente del kit: se eliminaron las copias de la raíz (`css/`, `js/`, `vendor/`, `template.html`). `course/index.html` es la plantilla.
- `course/fonts/` pasa a ser una carpeta real (antes era un symlink a `../fonts`).
- `components.css` (65 KB) se separó en `components.css` (21 KB, componentes genéricos, siempre) y `components-extra.css` (45 KB, componentes especializados del curso "NOC aumentado con IA", opcional). Los estilos computados no cambian.
- Docker usa `caddy:2` en lugar de `caddy:latest`.

### Funcionalidad

- Reveal.js 5.1.0 se sirve en local desde `course/vendor/`: el deck funciona sin internet.
- Plugin Notes: vista del orador con la tecla `S`.
- Plugin Highlight con un tema propio (`css/highlight-ayudala.css`) en la paleta Ayuda.LA.
- El breadcrumb del footer lee `data-module-title` de cada módulo; ya no hace falta editar `course.js`.

### Accesibilidad

- `--ayl-text-dim` pasa de `#6B7280` (3,67:1) a `#8B93A1` (5,73:1), cumple WCAG AA.
- Se puede hacer zoom en móviles (sin `user-scalable=no`).
- `aria-hidden="true"` en elementos decorativos.
- El número de slide ya no se superpone con el título del curso.
- `prefers-reduced-motion` desactiva las transiciones.

### Documentación

- README y COMPONENT-REFERENCE alineados con el código: fuentes locales, `center: true`, `margin: 0.08`, base de 28px, nueva estructura, componentes que requieren el archivo extra, atajos de teclado, exportación a PDF y despliegue.
- Nuevo `CHANGELOG.md`.

## 2026-05-08

- Contenido centrado en vertical (`center: true`) y margen de 0.08.
- Tamaño base de 32px a 28px; ajustes de padding en slides y en el cierre.

## 2026-04-27

- Fuentes servidas en local con `css/fonts.css`.
- Estructura inicial del tema Reveal.js de Ayuda.LA.
