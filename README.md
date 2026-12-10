# Tajmeel Stefany - Jabones Naturales & Velas Aromáticas 🧼✨

Sitio web profesional para venta de jabones artesanales y velas aromáticas con sistema de contacto por email.

## 🌟 Características

- ✨ Diseño moderno y responsive
- 🛍️ Galería de productos con sliders animados
- 📧 Formulario de contacto con envío por email (SMTP)
- 🎨 5 páginas de beneficios (VCards) de productos
- 📱 Integración con redes sociales
- 💬 Botón flotante de WhatsApp
- 🎯 Optimizado para SEO

## 🚀 Tecnologías

- **Frontend:** HTML5, CSS3 modular (`css/base.css` + `css/pages/*`), JavaScript vanilla ES6+
- **Sin framework:** Bootstrap JS y Bootstrap CSS eliminados; solo se usa **Bootstrap Icons 1.11.1** para iconografía
- **Íconos:** Font Awesome 6.5.0 + Bootstrap Icons 1.11.1 (CDN)
- **Tipografía:** Google Fonts Mulish + Cormorant Garamond
- **Multimedia:** imágenes WebP y videos WebM
- **Hosting:** Vercel (estático, `cleanUrls`, caché inmutable en `/assets`)
- **Formularios:** sin backend; el formulario de `contacto.html` valida y abre WhatsApp/Telegram del cliente con el mensaje pre-redactado

---

## 📦 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/PueroSoftware/Tajmeel_Stefany.git
cd Tajmeel_Stefany
```

### 2. Desarrollo local

Sirve los archivos estáticos con cualquier servidor HTTP:

```bash
# Python (incluido en la mayoría de sistemas)
python3 -m http.server 5500

# Node.js (si tienes npx)
npx serve

# PHP (si lo tienes instalado)
php -S localhost:5500
```

Luego abre `http://localhost:5500` en el navegador.

---

## 🌐 Uso

### Deploy en Vercel (actual)

El sitio está desplegado en **Vercel**: `https://tajmeel-stefany.vercel.app/`

Vercel sirve archivos estáticos automáticamente:
1. Conecta el repo de GitHub en Vercel
2. Build command: (vacío)
3. Output directory: `/` (raíz)
4. Deploy automático en cada push a `main`

### Formulario de contacto

El formulario de `contacto.html` **no usa Netlify Forms ni servicios externos**. El visitante rellena los campos y elige cómo contactar:

- **WhatsApp:** botón "Enviar por WhatsApp" → abre `wa.me/593964039291` con el mensaje ya escrito.
- **Telegram:** botón "Enviar por Telegram" → abre `t.me/StephaniaChehin` con el mismo mensaje.
- **Botón flotante** de WhatsApp disponible en todas las páginas como alternativa.

No hay servidor, API keys ni variables de entorno. El JavaScript valida y compone el texto; el usuario confirma el envío en su app.

---

### Páginas del sitio

- `index.html` - Página principal
- `about.html` - Acerca de nosotros
- `galeria.html` - Galería de productos
- `Contacto.html` - Formulario de contacto (Netlify Forms)
- `vcard1.html` - `vcard5.html` - Páginas de beneficios de productos

---

## 📄 Estructura del Proyecto

```
Website/
├── index.html              # Página principal
├── about.html              # Nosotros
├── galeria.html            # Galería de productos
├── Contacto.html           # Formulario de contacto (Netlify Forms)
├── gracias.html            # Página de agradecimiento
├── vcard1-5.html           # Páginas de beneficios
├── assets/
│   ├── img/                # Imágenes del sitio
│   ├── galeria/            # Imágenes de galería
│   └── vcard/              # Imágenes de productos
├── css/
│   ├── styles.css          # Estilos globales
│   ├── home-styles.css     # Estilos de home
│   ├── about-styles.css    # Estilos de about
│   ├── vcard.css           # Estilos de vcards
│   ├── contacto.css        # Estilos de contacto
│   └── galeria.css         # Estilos de galería
├── js/
│   ├── scripts.js          # Scripts globales
│   ├── animation_home.js   # Animaciones del home
│   ├── vcard.js            # Funcionalidad vcards
│   └── galeria.js          # Funcionalidad galería
```

---

## 🎨 Personalización

### Colores del Sitio

Edita `css/home-styles.css` para cambiar la paleta de colores:

```css
:root {
    --primary-color: #465A56;    /* Verde-gris principal */
    --secondary-color: #567c86;  /* Azul-gris secundario */
    --accent-color: #6e807f;     /* Gris suave acento */
}
```

### Logo

Reemplaza los siguientes archivos en `assets/img/`:
- **`isologo.png`** - Logo principal (recomendado 200x160px)
- **`LogoPucusoft.png`** - Logo del footer (60x60px)

### Redes Sociales

Edita los enlaces en el footer de `index.html` (líneas 263-266):

```html
<a href="https://www.facebook.com/tu-pagina" class="social-link">
    <i class="fab fa-facebook-f"></i>
</a>
<a href="https://www.instagram.com/tu-cuenta" class="social-link">
    <i class="fab fa-instagram"></i>
</a>
<a href="https://wa.me/593964039291" class="social-link">
    <i class="fab fa-whatsapp"></i>
</a>
<a href="https://www.tiktok.com/@tu-cuenta" class="social-link">
    <i class="fab fa-tiktok"></i>
</a>
```

Replica los cambios en: `about.html`, `galeria.html`, `vcard1-5.html`

### WhatsApp Flotante

Edita el número de WhatsApp en cada página HTML:

```html
<a href="https://wa.me/593964039291?text=Hola%20me%20interesa%20conocer%20más%20sobre%20sus%20productos" 
   class="whatsapp-float" target="_blank">
```

Cambia `593964039291` por tu número (código de país + número sin +)

---

## 🔒 Seguridad

### Archivo .gitignore

El proyecto incluye `.gitignore` para proteger archivos sensibles:

```gitignore
# Datos de usuarios
data/

# Logs
*.log
```

### Validación de Formularios

- Validación client-side: JavaScript
- Protección XSS integrada (escape en formularios Netlify)

---

## 📧 Contacto y Soporte

- **Email:** j.puerocuero@gmail.com
- **WhatsApp:** +593 96 403 9291

Para reportar bugs o solicitar features, abre un issue en GitHub.

---

## 📝 Licencia

© 2025 Pucusoft. Todos los derechos reservados.

---

## 👨‍💻 Desarrollador

**Pucusoft**
- 🌐 Web: https://pucusoft.netlify.app/
- 💻 GitHub: https://github.com/PueroSoftware

---

Hecho con ❤️ por Pucusoft
