/* ============================================================
   Ayuda.LA Reveal.js — lógica genérica del curso
   ============================================================
   Breadcrumb del footer: muestra el nombre del módulo actual.

   El nombre se toma, en este orden, de:
     1. El atributo data-module-title del <section> horizontal:
          <section data-module="1" data-module-title="Módulo 1 · BGP">
     2. El objeto MODULES de abajo (compatibilidad con decks viejos),
        usando como key el valor de data-module.
   Si no encuentra ninguno, el breadcrumb queda vacío.
   ============================================================ */

const MODULES = {
  // 1: 'Módulo 1 · Título del módulo 1',
};

function findModuleSection(slide) {
  let el = slide;
  while (el && el.tagName === 'SECTION') {
    if (el.hasAttribute('data-module')) return el;
    el = el.parentElement;
  }
  return null;
}

function updateBreadcrumb(event) {
  const slide = event && event.currentSlide ? event.currentSlide : Reveal.getCurrentSlide();
  const crumb = document.querySelector('.course-footer .module-crumb');
  if (!slide || !crumb) return;

  const section = findModuleSection(slide);
  let title = '';
  if (section) {
    title = section.getAttribute('data-module-title') ||
            MODULES[section.getAttribute('data-module')] || '';
  }
  crumb.textContent = title;
}

document.addEventListener('DOMContentLoaded', () => {
  if (typeof Reveal === 'undefined') return;
  Reveal.on('ready', updateBreadcrumb);
  Reveal.on('slidechanged', updateBreadcrumb);
  // Si Reveal ya terminó de inicializar antes de registrar el evento
  if (Reveal.isReady && Reveal.isReady()) updateBreadcrumb();
});
