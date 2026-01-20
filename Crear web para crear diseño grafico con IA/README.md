# Marketing Design AI Studio ✨

**Marketing Design AI Studio** es una plataforma web ligera y potente tipo "Canva/Figma lite" diseñada para crear piezas gráficas publicitarias (flyers, posts, stories) optimizadas para redes sociales mediante Inteligencia Artificial local y herramientas de edición profesional.

## 🚀 Características Principales

- **Generador con IA Local (Modo A):** Crea layouts automáticos basados en el rubro, estilo y prompt del usuario sin necesidad de servidores externos.
- **Editor Profesional:** Manipulación de capas, redimensionado, cambio de fuentes (Google Fonts), colores, opacidad y orden de elementos.
- **Formatos Publicitarios:** Presets para Post Cuadrado, Flyer Vertical, Stories, Tarjetas y Banners.
- **Exportación HD:** Descarga tus diseños en PNG o JPG con resolución 2x y 4x para una calidad profesional.
- **Persistencia Local:** Todos tus proyectos se guardan en el navegador usando **IndexedDB**, garantizando que no se pierdan al cerrar la pestaña.
- **Backup JSON:** Exporta e importa tus proyectos como archivos JSON para compartirlos o guardarlos en tu PC.

## 🛠️ Tecnologías Utilizadas

- **Frontend:** HTML5, CSS3 (Vanilla), JavaScript (ES6+).
- **Tipografía:** Inter & Outfit (Google Fonts).
- **Librerías:** [html-to-image](https://github.com/bubkoo/html-to-image) para renders de alta calidad.
- **Iconografía:** Lucide Icons.
- **Hosting:** Optimizado para GitHub Pages y Netlify.

## 🔑 Credenciales de Acceso

El sistema cuenta con un Login administrativo obligatorio:
- **Usuario:** `admin`
- **Contraseña:** `1234567`

## 📦 Estructura del Repositorio

```text
├── index.html          # Punto de entrada (Login + Dashboard + Editor)
├── 404.html            # Fallback para GitHub Pages
├── netlify.toml        # Configuración de despliegue en Netlify
├── assets/
│   ├── css/
│   │   └── style.css   # Estilos premium con Glassmorphism
│   └── js/
│       ├── app.js       # Controlador principal y enrutamiento
│       ├── storage.js   # Lógica de IndexedDB y persistencia
│       ├── editor.js    # Motor del editor (drag, resize, layers)
│       ├── generator.js # Motor de generación IA Local
│       ├── templates.js # Definición de rubros y estilos
│       ├── export.js    # Lógica de renderizado PNG/JPG/JSON
│       └── utils.js     # Helpers y utilidades
└── netlify/
    └── functions/      # (Opcional) Funciones serverless para Modo B
```

## 💻 Ejecución Local

1. Clona o descarga este repositorio.
2. Abre el archivo `index.html` en un servidor local (puedes usar la extensión **Live Server** de VS Code).
3. **Nota:** Debido a las políticas de seguridad de los navegadores (CORS), la exportación de imágenes y IndexedDB funcionan mejor cuando el sitio se sirve desde un servidor (http://localhost) en lugar de abrir el archivo directamente (file://).

## 🌍 Despliegue

### GitHub Pages
1. Sube el código a un repositorio de GitHub.
2. Ve a **Settings -> Pages**.
3. Selecciona la rama `main` y la carpeta `/ (root)`.
4. El archivo `404.html` incluido manejará los refrescos de página correctamente.

### Netlify
1. Conecta tu repositorio a Netlify.
2. El archivo `netlify.toml` configurará automáticamente el directorio de publicación y los redireccionamientos.

## 💾 ¿Por qué IndexedDB?

En plataformas de hosting estático como GitHub Pages, no es posible guardar archivos directamente en el disco del servidor. **Marketing Design AI Studio** resuelve esto guardando todos tus diseños, capas y metadatos dentro de la base de datos interna de tu navegador. Esto permite:
- Edición offline.
- Carga instantánea de proyectos.
- Almacenamiento de imágenes de usuario como DataURLs.

## 🤖 Modo B: IA Real (Opcional)

Si deseas utilizar una API de IA real (OpenAI/DALL-E), puedes configurar la función en `netlify/functions/generate-design.js` y añadir tu `AI_API_KEY` en las variables de entorno de Netlify. Por defecto, la app usa la **IA Local** para máxima velocidad y compatibilidad.

---
Desarrollado con ❤️ para Marketing Digital.
