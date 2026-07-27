# SGEI Corporativo — Sitio Web Oficial

Sitio web corporativo premium para **SGEI Corporativo Guardias Escoltas
S.A. de C.V.**, empresa de seguridad privada en Monterrey. Construido con
HTML5, CSS3 y JavaScript puro (sin frameworks, sin WordPress, sin Wix, sin
Elementor), 100% responsivo, optimizado para SEO y listo para producción.

**Dirección de diseño:** blanco dominante con espacio en blanco generoso,
verde institucional SGEI usado solo como acento estratégico (botones,
líneas, indicadores), grafito y negro para contraste — inspirado en la
ejecución visual de sitios como Apple, Stripe y Linear, no en su estética
literal. Componentes destacados: hero cinematográfico con efecto Ken Burns,
carrusel de clientes con tarjetas hover, galería estilo Pinterest (masonry),
timeline interactivo de 7 pasos y contadores animados.

---

## 1. Estructura del proyecto

```
sgei/
├── index.html            → Inicio
├── nosotros.html          → Historia, misión, visión, valores, diferenciadores
├── servicios.html         → Las 14 líneas de servicio + catálogo PDF
├── sectores.html          → Los 12 sectores que atienden
├── galeria.html           → Galería de fotos reales con lightbox
├── contacto.html          → Formulario de contacto, mapa y preguntas frecuentes
├── cotizacion.html        → Formulario detallado de cotización
├── blog.html              → Blog con 3 artículos de ejemplo
├── bolsa-trabajo.html     → Formulario de postulación de empleo
├── robots.txt / sitemap.xml / site.webmanifest
├── README.md
├── css/style.css          → Todo el diseño (comentado por secciones)
├── js/main.js             → Toda la interactividad (comentado por secciones)
└── assets/
    ├── images/
    │   ├── logo/           → Logo, favicons, imagen para redes sociales
    │   ├── team/            → Fotos del equipo y directivos
    │   ├── fleet/            → Foto de la flotilla de vehículos
    │   ├── sectors/          → Fotos usadas en sectores
    │   ├── gallery/          → Fotos de operativos para la galería
    │   └── clients/          → Paneles con logos de clientes reales
    └── docs/
        └── catalogo-sgei.pdf → Catálogo de servicios descargable (3 páginas)
```

Es un sitio **multi-página** (a diferencia de una landing de una sola
sección), tal como lo pediste, con navegación e SEO independiente por cada
página.

---

## 2. Contenido ya integrado con tus datos reales

Ya incorporé la información real que aparece en tus documentos y capturas:

- **Razón social:** SGEI Corporativo Guardias, Escoltas e Investigación S.A. de C.V.
- **Dirección:** Platón Sánchez 425, Centro, Monterrey, N.L. C.P. 67100
- **Teléfono:** 81 8499 0525 (usado en botón de llamada, WhatsApp y formularios)
- **Correo:** info@sgei.com.mx
- **Año de fundación:** 2018
- **Instagram:** @corporativo.sgei
- **Logo:** extraído de tus propias imágenes y adaptado a fondo transparente
  para verse bien tanto en el header oscuro como en el favicon.
- **Fotos reales:** equipo de guardias, directivos, flotilla de vehículos,
  patrullaje, accesos residenciales y operativos comerciales — todas
  recortadas para quitar textos y elementos de redes sociales que traían
  originalmente.
- **Clientes reales:** los 3 paneles de "Nuestros Principales Clientes" que
  enviaste (gobierno/instituciones, desarrollos inmobiliarios, marcas
  comerciales como OXXO y FEMSA) ya están en la sección de clientes del
  Inicio.

⚠️ **Dos imágenes que enviaste no se usaron** ("Antes/Después" y "Llega
seguro, nosotros te trasladamos") porque parecen ilustraciones generadas por
IA con personas genéricas, no tu personal real — como tú mismo pediste "no
usar fotos falsas" para testimonios, decidí no usarlas en el sitio público.
Si quieres, puedo integrar el concepto de esas piezas (por ejemplo,
"servicio de traslados nocturnos") con fotos reales tuyas más adelante.

---

## 3. Qué falta que tú agregues

| Dato | Dónde está | Estado |
|---|---|---|
| Número de WhatsApp | `js/main.js` → `CONFIG.whatsappNumber` | ✅ Ya configurado con `528184990525` |
| Teléfono / correo / dirección | Todas las páginas (footer, contacto) | ✅ Ya configurado |
| Redes sociales reales | Footer de cada página (`.social-row`) | ⚠️ Instagram real, Facebook de ejemplo — verifica el enlace |
| Cifras de estadísticas (horas de servicio, guardias, clientes) | `index.html`, buscar `data-count` | ⚠️ Son cifras de referencia, actualízalas con tus datos reales |
| Testimonios | `index.html`, sección `#testimonios` | ⚠️ Son ejemplos de tono realista; reemplázalos por citas reales de tus clientes cuando las tengas (pediste explícitamente no usar fotos falsas, así que dejamos los testimonios sin foto ni nombre completo hasta que tengas los reales) |
| Certificaciones (REPSSE, permisos, licencias) | `nosotros.html`, sección "Certificaciones y Registros" | ⚠️ Hay tarjetas preparadas; agrega ahí las imágenes de tus documentos oficiales cuando quieras publicarlos |
| Dominio real | Todas las páginas (`canonical`, `og:url`), `sitemap.xml`, `robots.txt` | ⚠️ Usamos `www.sgei.com.mx` de ejemplo |
| Video del Hero | `index.html`, sección `.hero-media` | ⚠️ Por ahora es una foto de tu flotilla con animación de zoom cinematográfico (Ken Burns). Si me pasas un video de tus guardias/patrullajes, lo reemplazo por un video de fondo real |

---

## 4. Cómo agregar más fotos y contenido

### Más fotos a la Galería
1. Guarda tu foto en `assets/images/gallery/`.
2. En `galeria.html`, copia un bloque `.gallery-item` existente y cambia
   `src` y `data-src` a tu nueva foto.

### Nuevas entradas de Blog
1. Duplica una de las tarjetas `<article class="blog-card">` en `blog.html`.
2. Para publicar el artículo completo, crea un archivo nuevo (por ejemplo
   `blog-nombre-del-articulo.html`) copiando la estructura de cualquier
   página interna, y enlázalo desde la tarjeta.

### Certificaciones
En `nosotros.html`, busca la sección `Certificaciones y Registros` y
reemplaza cada tarjeta con la imagen escaneada de tu documento:
```html
<img src="assets/images/logo/tu-certificado.jpg" alt="REPSSE vigente">
```

---

## 5. Cómo publicar el sitio gratis

### Opción A — GitHub Pages
1. Crea una cuenta gratuita en [github.com](https://github.com).
2. Crea un repositorio nuevo (ej. `sgei-corporativo`) y sube todos los
   archivos de esta carpeta.
3. Ve a **Settings → Pages**, selecciona **Deploy from a branch**, rama
   `main`, carpeta `/ (root)`.
4. En 1–2 minutos tu sitio estará en `https://tu-usuario.github.io/sgei-corporativo/`.

### Opción B — Cloudflare Pages
1. Crea una cuenta gratuita en [pages.cloudflare.com](https://pages.cloudflare.com).
2. Conecta tu repositorio de GitHub o usa "Direct Upload" para subir la
   carpeta directamente.
3. Deja vacíos "Build command" y usa `/` como "Build output directory".
4. En segundos tendrás una URL tipo `https://sgei-corporativo.pages.dev`.

---

## 6. Cómo conectar tu dominio propio (ej. sgei.com.mx)

### GitHub Pages
1. En **Settings → Pages → Custom domain**, escribe tu dominio.
2. En el DNS de tu proveedor, crea un **CNAME** apuntando `www` hacia
   `tu-usuario.github.io`, o registros **A** hacia las IPs de GitHub Pages:
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
3. Activa "Enforce HTTPS".

### Cloudflare Pages
1. En tu proyecto, ve a **Custom domains → Set up a custom domain**.
2. Sigue las instrucciones; si tu dominio ya usa Cloudflare como DNS, la
   conexión es automática.

No olvides actualizar las referencias a `https://www.sgei.com.mx` en cada
página (`canonical`, `og:url`), `sitemap.xml` y `robots.txt` si tu dominio
final es diferente.

---

## 7. Cómo editar el sitio en el futuro

- **Editor recomendado:** [Visual Studio Code](https://code.visualstudio.com/) (gratis).
- **Colores:** todos centralizados al inicio de `css/style.css`, dentro de
  `:root { ... }`. El sitio usa un fondo blanco dominante con el verde
  institucional (`--green`) reservado para acentos (botones, líneas,
  llamadas a la acción) — evita rellenar fondos completos de verde para
  mantener el efecto premium. Cambia ahí el verde, grafito o gris y se
  actualiza en las 9 páginas automáticamente.
  9 páginas automáticamente.
- **Textos:** cada página tiene su contenido directamente en el HTML;
  búscalo con `Ctrl+F` y edítalo.
- **Número de WhatsApp / teléfono:** cámbialo en un solo lugar —
  `js/main.js` (`CONFIG.whatsappNumber`) para los formularios, y con
  buscar-y-reemplazar `528184990525` en todas las páginas para los enlaces
  directos de `tel:` y `wa.me`.
- **Previsualizar cambios:** abre cualquier `.html` con doble clic, o usa la
  extensión "Live Server" de VS Code.
- **Publicar cambios:** si usas GitHub Pages o Cloudflare Pages conectado a
  GitHub, solo sube ("commit" y "push") los archivos modificados.
- **¿No sabes programar?** Puedes pedirle a Claude que haga cambios
  específicos (agregar un servicio, actualizar cifras, subir un testimonio
  real) mostrándole este mismo proyecto.

---

## 8. Checklist antes de producción

- [x] WhatsApp, teléfono, correo y dirección reales integrados
- [x] Logo real extraído e integrado (header, footer, favicon)
- [x] Fotos reales de equipo, flotilla y operativos integradas
- [x] Clientes reales integrados en el Inicio
- [ ] Actualizar cifras de estadísticas con datos reales
- [ ] Reemplazar testimonios de ejemplo por citas reales de clientes
- [ ] Agregar documentos de certificaciones (REPSSE, permisos, licencias)
- [ ] Verificar enlace real de Facebook
- [ ] Actualizar el dominio real en metaetiquetas SEO, `sitemap.xml` y `robots.txt`
- [ ] Probar los 3 formularios (contacto, cotización, bolsa de trabajo) enviando una prueba real por WhatsApp
- [ ] Dar de alta el sitio en [Google Search Console](https://search.google.com/search-console) y en Google Business Profile
- [ ] Revisar el catálogo PDF (`assets/docs/catalogo-sgei.pdf`) y personalizarlo si lo deseas

---

## 9. Notas técnicas

- Sin frameworks ni dependencias externas aparte de la tipografía de Google
  Fonts (Poppins + Inter), por lo que la carga es muy rápida.
- Todas las imágenes fueron optimizadas para web (ninguna pesa más de
  ~350 KB).
- Los 3 formularios (contacto, cotización, bolsa de trabajo) arman un
  mensaje de WhatsApp con toda la información capturada y lo abren
  directamente — no requieren backend ni base de datos.
- El motivo visual de "mira telescópica" en las esquinas de algunas tarjetas
  es un guiño discreto al logo de SGEI (el blanco/crosshair del escudo).
- Todas las animaciones respetan `prefers-reduced-motion` para accesibilidad.
