# Changelog

Todos los cambios notables de este proyecto serán documentados en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/),
y este proyecto sigue [Semantic Versioning](https://semver.org/lang/es/).

---

## [1.2.0] - 2026-12-10

### ✨ Agregado
- Formulario de contacto simplificado: valida en el navegador y abre conversación directa en WhatsApp o Telegram del cliente (sin backend, sin servicios terceros).
- Botón "Enviar por WhatsApp" y "Enviar por Telegram" en `contacto.html` con el mensaje pre-redactado.
- Estilo `.btn-whatsapp` verde en `css/pages/contacto.css`.
- Footer unificado en las 9 páginas del sitio (logo de Pucusoft enlazado, `role="contentinfo"` e iconos sociales).
- Footer nuevo en `contacto.html` y `gracias.html` (antes no lo tenían).
- Font Awesome 6.5.0 añadido a `contacto.html` y `gracias.html` para los iconos del footer.

### 🔄 Cambiado
- Rediseño visual "Shikō Beauty": paleta con acento terracota y hero editorial.
- Galería de productos con estilo editorial Shikō.
- 25 aromas reorganizados en 5 páginas vcard (5 por página).
- Imágenes convertidas a WebP y videos a WebM; hero optimizado (172 KB en total).
- CSS modular `base.css` + `css/pages/*` (272 KB → 41 KB, -85%).
- Bootstrap JS eliminado (~80 KB) en favor de JavaScript vanilla; solo queda Bootstrap Icons 1.11.1.

### 🐛 Corregido
- SEO/a11y: enlaces limpios, `og:`/`twitter:` en `gracias.html`, `h1` en galería y `aria-label` en sliders.
- Sliders: slugs sensibles a mayúsculas y `.slider-img-large` movido de `<a>` a `<img>`.
- Contenido: `aroma.descripcion` (25 filas) y claims médicos sustituidos por cosméticos.
- Logo del footer dimensionado con la clase `.footer-logo`.
- `display-1` reducido de 5rem a 3.5rem y eliminado el `aside` desfasado.

### 🗑️ Eliminado
- `netlify.toml` y `NETLIFY_DEPLOY.md`: migración total a Vercel.
- Atributos de Netlify Forms en `contacto.html` (`data-netlify`, `form-name`, `netlify-honeypot`).

### 📝 Documentación
- `README.md`: stack tecnológico real y nuevo flujo del formulario (WhatsApp/Telegram directos).
- `BITACORA.md`: bitácora de desarrollo de los días 9 y 10 de diciembre.

---

## [1.1.0] - 2026-12-08

### 🗑️ Eliminado
- Archivos PHP legacy (`Contacto.php`, `galeria.php`, `smtp_mailer.php`,
  `email_config.example.php`, `includes/slider.php`)
- Configuración de Five Server (`fiveserver.config.js`, `js/fiveserver.config.js`)
- Redirecciones PHP en `netlify.toml`

### 🔒 Seguridad
- Se deja de exponer el código fuente PHP en Vercel (era servido como texto plano)

### 📝 Documentación
- `README.md`: actualizado stack tecnológico, instalación y deploy
- `.gitignore`: limpiado de referencias PHP obsoletas
- Comentarios en `css/contacto.css` y `js/galeria.js`

---

## [1.0.0] - 2025-11-08

### ✨ Agregado
- Sitio web completo con diseño responsive
- Página principal (`index.html`) con información de productos
- Página "Nosotros" (`about.html`) con historia de la empresa
- Galería de productos (`galeria.php`) con sliders dinámicos
- 5 páginas de beneficios/productos (`vcard1-5.html`)
- Formulario de contacto (`Contacto.php`) con validación
- Sistema de envío de emails por SMTP usando SimpleSMTPMailer
- Respaldo en CSV si falla el envío de email
- Integración de redes sociales (Facebook, Instagram, WhatsApp, TikTok)
- Botón flotante de WhatsApp en todas las páginas
- Footer unificado con logo y enlaces sociales
- Optimización SEO con meta tags en todas las páginas
- Favicon personalizado
- Font Awesome 6.5.0 para iconos
- Bootstrap 5.2.3 para diseño responsivo

### 🎨 Estilos
- Paleta de colores personalizada (verde-gris, azul-gris)
- CSS modular: `styles.css`, `home-styles.css`, `about-styles.css`, `vcard.css`, `contacto.css`, `galeria.css`
- Animaciones suaves en home
- Logos estandarizados a 60px
- Footer con bordes redondeados en vcards

### 🔧 Configuración
- SimpleSMTPMailer para envío SMTP directo
- Archivo `email_config.php` para credenciales
- Archivo ejemplo `email_config.example.php`
- `.gitignore` para proteger archivos sensibles
- Documentación completa en `README.md`

### 📱 Redes Sociales
- Facebook: https://www.facebook.com/TajmeelStefany
- Instagram: https://www.instagram.com/tajmeel_stefany/
- WhatsApp: +593 96 403 9291
- TikTok: https://www.tiktok.com/@tajmeel_stefany

### 🔒 Seguridad
- Validación client-side con JavaScript
- Validación server-side con PHP
- Protección contra XSS con `htmlspecialchars()`
- Sanitización de emails con `filter_var()`
- Archivos sensibles excluidos del repositorio

### 📝 Documentación
- README.md completo con instalación y configuración
- CHANGELOG.md para seguimiento de versiones
- Comentarios en código PHP y JavaScript

---

## Tipos de cambios

- `✨ Agregado` para nuevas características
- `🔄 Cambiado` para cambios en funcionalidad existente
- `🐛 Corregido` para corrección de bugs
- `🗑️ Eliminado` para características eliminadas
- `🔒 Seguridad` para vulnerabilidades corregidas
- `📝 Documentación` para cambios solo en documentación

---

**Autor:** Pucusoft  
**Licencia:** © 2025 Todos los derechos reservados
