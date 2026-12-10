/**
 * Scripts vanilla JS - Tajmeel Stefany
 * Reemplaza bootstrap.bundle.min.js (80 KB) por ~15 líneas
 */

window.addEventListener('DOMContentLoaded', () => {
  const navbarToggler = document.querySelector('.navbar-toggler');
  const navbarCollapse = document.getElementById('navbarResponsive');

  // 1. Hamburger toggle: click en botón → abre/cierra menú
  if (navbarToggler && navbarCollapse) {
    navbarToggler.addEventListener('click', () => {
      navbarCollapse.classList.toggle('show');
      navbarToggler.setAttribute('aria-expanded', navbarCollapse.classList.contains('show'));
    });

    // 2. Cerrar menú al hacer click en un enlace (solo móvil)
    const navLinks = navbarCollapse.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (window.getComputedStyle(navbarToggler).display !== 'none') {
          navbarCollapse.classList.remove('show');
          navbarToggler.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // 3. Poblar carrusel de aromas (25 aromas x 4 imágenes = 100 slides)
  poblarCarruselAromas();
});

/**
 * Pobla el slider horizontal con las 25 variedades de aromas
 * Cada aroma tiene 4 imágenes en assets/vcard/<slug>1.webp ... 4.webp
 */
function poblarCarruselAromas() {
  const track = document.getElementById('sliderTrack');
  if (!track) return;

  // 25 aromas reales de la BD (tabla aroma, PK id_aroma)
  // NOMBRES DE ARCHIVO EXACTOS en assets/vcard/ (case-sensitive en Linux)
  const aromas = [
    // Clásicos (vcard1)
    { slug: 'floral',      nombre: 'Floral',      vcard: 'vcard1' },
    { slug: 'canela',      nombre: 'Canela',      vcard: 'vcard1' },
    { slug: 'lavanda',     nombre: 'Lavanda',     vcard: 'vcard1' },
    { slug: 'Rosa',        nombre: 'Rosa',        vcard: 'vcard1' },
    { slug: 'Vainilla',    nombre: 'Vainilla',    vcard: 'vcard1' },
    // Frutales (vcard2)
    { slug: 'maracuya',    nombre: 'Maracuyá',    vcard: 'vcard2' },
    { slug: 'Limon',       nombre: 'Limón',       vcard: 'vcard2' },
    { slug: 'naranja',     nombre: 'Naranja',     vcard: 'vcard2' },
    { slug: 'manzana',     nombre: 'Manzana',     vcard: 'vcard2' },
    { slug: 'cereza',      nombre: 'Cereza',      vcard: 'vcard2' },
    // Herbales (vcard3)
    { slug: 'pino',        nombre: 'Pino',        vcard: 'vcard3' },
    { slug: 'romero',      nombre: 'Romero',      vcard: 'vcard3' },
    { slug: 'manzanilla',  nombre: 'Manzanilla',  vcard: 'vcard3' },
    { slug: 'matico',      nombre: 'Mático',      vcard: 'vcard3' },
    { slug: 'aloe',        nombre: 'Aloe Vera',   vcard: 'vcard3' },
    // Cereales y Tierra (vcard4)
    { slug: 'arroz',       nombre: 'Arroz',       vcard: 'vcard4' },
    { slug: 'avena',       nombre: 'Avena',       vcard: 'vcard4' },
    { slug: 'Coco',        nombre: 'Coco',        vcard: 'vcard4' },
    { slug: 'carbon',      nombre: 'Carbón Activo', vcard: 'vcard4' },
    { slug: 'lumbre',      nombre: 'Lumbre',      vcard: 'vcard4' },
    // Tipo Perfume (vcard5)
    { slug: 'invictus',    nombre: 'Invictus',    vcard: 'vcard5' },
    { slug: 'jc',          nombre: 'Jockey Club', vcard: 'vcard5' },
    { slug: 'KaiakAero',   nombre: 'Kaiak Aero',  vcard: 'vcard5' },
    { slug: 'KaiakCitrus', nombre: 'Kaiak Citrus', vcard: 'vcard5' },
    { slug: 'dyg',         nombre: 'D&G',         vcard: 'vcard5' },
  ];

  let html = '';
  aromas.forEach(aroma => {
    // Cada aroma: 4 imágenes numeradas 1-4
    for (let i = 1; i <= 4; i++) {
      const src = `assets/vcard/${aroma.slug}${i}.webp`;
      html += `
        <a href="/${aroma.vcard}" aria-label="${aroma.nombre} - imagen ${i}">
          <img class="slider-img-large" src="${src}" alt="${aroma.nombre} - Jabón artesanal de glicerina" loading="lazy" width="400" height="400">
        </a>`;
    }
  });

  track.innerHTML = html;

  // Duplicar el contenido para scroll infinito sin salto (50% = una vuelta completa)
  track.innerHTML += track.innerHTML;
}