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
});