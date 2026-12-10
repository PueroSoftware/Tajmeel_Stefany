# Bitácora de desarrollo — Tajmeel Stefany

- **Proyecto:** Tajmeel Stefany (jabones naturales y velas aromáticas)
- **Repositorio:** https://github.com/PueroSoftware/Tajmeel_Stefany
- **Sitio desplegado:** https://tajmeel-stefany.vercel.app/
- **Periodo registrado:** 9–10 de diciembre de 2026

> Complementa a `CHANGELOG.md` (registro formal de versiones, actualizado hasta la v1.2.0 del 2026-12-10).

---

## Stack tecnológico (verificado en el código, dic 2026)

### Frontend
- **HTML5 semántico** con datos estructurados JSON-LD en todas las páginas.
- **CSS3 propio y modular:** `css/base.css` (compartido) + `css/pages/{home,about,galeria,contacto,vcard}.css`.
- **JavaScript vanilla (ES6+):** `js/scripts.js`, `js/galeria.js`, `js/vcard.js`, `js/animation_home.js`.
- **Sin framework:** se eliminó el JS de Bootstrap (~80 KB) y se refactorizó el CSS (272 KB → 41 KB, -85%). Solo permanece **Bootstrap Icons 1.11.1** (CDN) para iconografía.
- **Font Awesome 6.5.0** (CDN) y Google Fonts **Mulish** + **Cormorant Garamond**.
- **Formato multimedia optimizado:** imágenes WebP, videos WebM.

### Infraestructura y SEO
- **Hosting:** Vercel (sitio estático, deploy automático desde `main`).
- **`vercel.json`:** `cleanUrls: true`, `trailingSlash: false` y caché `immutable` de 1 año para `/assets/(.*)`.
- **SEO:** `robots.txt`, `sitemap.xml`, meta `og:`/`twitter:`, `aria-label` y encabezados jerárquicos.

### Formularios y datos
- Contacto sin backend: el formulario valida en el navegador y abre conversación en **WhatsApp** (`wa.me/593964039291`) o **Telegram** (`t.me/StephaniaChehin`) con el mensaje pre-redactado.
- Botón flotante de WhatsApp disponible en todas las páginas.
- Sin servidor propio; `data/` y `*.csv` excluidos del repositorio.

## Día 9 de diciembre de 2026

Trabajo registrado en 14 commits:

- `5a6aabb` — SEO/a11y: enlaces limpios, og/twitter en `gracias.html`, `h1` en galería, `aria-label` en sliders.
- `1cd8750` — Reorganización de 25 aromas en 5 vcards (5 por página).
- `5fe1e53` — CSS: restaurar `.collapse`, utilidades `display-*` y escala de titulares; caché revalidable.
- `624590d` — Reducir `display-1` (5rem → 3.5rem) y eliminar el `aside` desfasado.
- `f9862bf` — Contenido: `aroma.descripcion` (25 filas), claims médicos → cosméticos, footer compacto e icono fabril.
- `3ba6a84` — Rediseño visual: paleta Shikō Beauty + acento terracota.
- `e5f902a` — Fase 1+2: hero editorial Shikō, espaciado y tipografía base.
- `1941437` — Hero images: 4 WebP + 1 JPG optimizados (172 KB en total).
- `2b0ddd4` — Fixes: imágenes de limón, logo del footer, contraste de textos de apps, imagen de velas y población del slider.
- `a64c20a` — Slider: slugs sensibles a mayúsculas para coincidir con los archivos reales.
- `24cc4a7` — Slider: mover `.slider-img-large` de `<a>` a `<img>`.
- `8871697` — Footer: clase `.footer-logo` dedicada (altura 2.5rem, ancho automático).
- `8128b48` — Rediseño de `/galeria`: estilo editorial Shikō + footer actualizado.
- `e94f186` — Footer y refinamientos del modal de contacto.

> Nota: los 14 commits del día 9 van desde `5a6aabb` hasta `e94f186` (ambos inclusive).

---

## Día 10 de diciembre de 2026

Cambios realizados el 10 de diciembre:

- **Footer unificado en las 9 páginas** (`index`, `about`, `galeria`, `gracias`, `vcard1–5`, `contacto`):
  - Logo de Pucusoft convertido en enlace a `https://pucusoft.pages.dev/`, con `alt` descriptivo y clase `.footer-logo`.
  - `role="contentinfo"`, `py-2` y reorganización de los iconos sociales (Facebook, Instagram, WhatsApp, TikTok, Telegram y área fabril).
  - Se eliminó el logo duplicado y el enlace sobrante al pie en `index.html` y `galeria.html`.
- **Footer nuevo en `contacto.html` y `gracias.html`**, que antes no lo tenían.
- **Font Awesome 6.5.0** añadido a `contacto.html` y `gracias.html` para los iconos del footer.
- **Ajustes CSS** en `css/base.css` y `css/pages/vcard.css`.
- **Migración total a Vercel:** eliminados `netlify.toml` y `NETLIFY_DEPLOY.md`.
- **`.gitignore`:** se corrigió la línea `.md` que ignoraba todos los archivos Markdown (necesario para poder versionar esta bitácora).
- **Formulario de contacto:** se eliminaron los atributos de Netlify Forms; se añadieron dos botones en `contacto.html` ("Enviar por WhatsApp" y "Enviar por Telegram") que abren la conversación con el mensaje pre-redactado; se añadió estilo `.btn-whatsapp` en `css/pages/contacto.css`; se simplificó el JavaScript a una función `enviarA(destino)`.

---

## Observaciones / pendientes

- [x] `CHANGELOG.md` actualizado a la **v1.2.0 (2026-12-10)** con los cambios de estos dos días.
- [x] `README.md`: stack tecnológico corregido (sin Bootstrap CSS/JS, solo Bootstrap Icons) y nuevo flujo del formulario (WhatsApp/Telegram directos).
- [x] Formulario: envío directo a WhatsApp/Telegram del cliente sin backend ni servicios terceros.
- [ ] Pendiente de commit: cambios del 10 de diciembre y esta documentación (`git status --short`).
