# 🚀 Portfolio Profesional - Despliegue en Netlify

¡Tu portfolio está listo y optimizado para su despliegue! Contiene una estructura de archivos limpia, código semántico, interactividad y soporte nativo para formularios de contacto con **Netlify Forms**.

---

## 📁 Archivos del Proyecto
*   `index.html`: Estructura semántica, metatags para SEO y secciones del portfolio.
*   `styles.css`: Estilos en modo oscuro premium (Azul Agua y Blanco), animaciones y responsividad.
*   `js/app.js`: Interactividad (efecto de escritura, menú móvil, filtros de proyectos, scroll reveal y efecto de brillo siguiendo al cursor).

---

## ⚡ Cómo Desplegar en Netlify Drop (En menos de 1 minuto)

La forma más limpia de subir tu web sin necesidad de conectar repositorios de GitHub con código sucio o incompleto es usando **Netlify Drop**:

1.  **Entra en Netlify Drop**: Abre tu navegador y navega a [app.netlify.com/drop](https://app.netlify.com/drop).
    *   *Nota: Si no tienes cuenta, puedes iniciar sesión con tu correo electrónico o crear una nueva gratis en un instante.*
2.  **Arrastra la Carpeta**: Selecciona la carpeta completa `Portfolio` en tu explorador de archivos de Windows y arrástrala dentro de la caja de subida en la página de Netlify.
3.  **¡Listo!**: Netlify procesará los archivos y te dará una URL pública temporal (ejemplo: `https://creative-cookie-12345.netlify.app`) en segundos.

---

## ⚙️ Configuraciones Recomendadas tras el Despliegue

### 1. Cambiar el nombre del subdominio (URL más profesional)
Para cambiar el subdominio por uno propio (por ejemplo, `jose-developer.netlify.app`):
1.  En el panel de control del sitio de Netlify, ve a **Site configuration** (Configuración del Sitio).
2.  Haz clic en **Change site name** (Cambiar nombre del sitio) bajo la sección *Site details*.
3.  Introduce tu nombre preferido (ej: `jose-portfolio` o `jose-dev`) y guarda. Si está libre, tu web pasará a estar disponible en esa nueva dirección.

### 2. Recibir los mensajes de tu Formulario de Contacto
El formulario en `index.html` incluye el atributo especial `data-netlify="true"`. Gracias a esto:
*   Netlify detecta automáticamente el formulario al subir el sitio.
*   No necesitas configurar ningún servidor ni backend para recibir correos.
*   **Para ver los mensajes**: Ve a la pestaña **Forms** (Formularios) en el panel de control de tu sitio en Netlify. Allí verás un buzón con todos los mensajes enviados por tus visitantes en tiempo real.
