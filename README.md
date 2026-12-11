# Colegio Carmelitano del Valle — versión plana para GitHub Pages

Este repositorio contiene una versión estática de la nueva web del Colegio
Carmelitano del Valle. Todos los archivos están en una sola carpeta, sin
subcarpetas, para subirlos de una sola vez a GitHub.

## Correcciones de botones

- `fix-buttons.js` hace funcionar el menú móvil, los formularios (con mensaje
  de confirmación) y la galería (vista previa con anterior/siguiente y cierre).
- La nieve va incorporada dentro de cada HTML, para que funcione incluso si
  no se carga `fix-buttons.js`; por eso no debes dejar la versión antigua de
  `fix-buttons.js` con su propio manejador de nieve, o el botón alternará
  dos veces.
- `inicio.html` es la versión amigable del inicio. El botón “Inicio” de la
  barra apunta a `inicio.html` en todas las páginas.
- `fix-buttons.js` también corrige en calado los enlaces “Inicio” y el logo
  de HTML antiguos a `inicio.html`, por si quedan versiones viejas publicadas.
- Los enlaces de navegación, el logo, “Volver al inicio” y los botones que
  indican ir al inicio funcionan con las rutas relativas de esta versión plana.

## Archivos principales

- `index.html` — inicio.
- `historia.html`, `mision-vision-valores.html`, `noticias.html`,
  `actividades.html`, `galeria.html`, `buscar.html`, `contacto.html` y
  `creditos-imagenes.html` — las demás páginas.
- `fix-buttons.js` — correcciones de botones y comportamiento interactivo.
- `styles.css` — estilos.
- `*.js` — JavaScript del sitio.
- Imágenes, vídeo de aurora y otros recursos, también en la raíz.
- `404.html` — página de error.
- `.nojekyll` — evita que GitHub Pages procese el sitio con Jekyll.

## Publicar

1. Sube el CONTENIDO de esta carpeta a la raíz de un repositorio público de
   GitHub (no subas esta carpeta como una subcarpeta si quieres la página en
   la raíz).
2. Ve a **Settings → Pages**.
3. **Source:** Deploy from a branch.
4. **Branch:** `main` (o la rama que uses) y **folder:** `/ (root)`. Guarda.
5. Abre la URL que GitHub asigne, por ejemplo
   `https://usuario.github.io/nombre-del-repo/`.

Los enlaces y archivos usan rutas relativas, por lo que también funciona si
el sitio se sirve desde una subcarpeta de GitHub Pages.

## Limitaciones

GitHub Pages solo sirve archivos estáticos. No incluye el panel administrativo,
la base de datos ni las APIs. Los formularios muestran un mensaje de confirmación,
pero no envían datos a un backend; el buscador muestra la vista inicial y la
búsqueda dinámica necesita el backend. Noticias y actividades están vacías si
no hay publicaciones en la base de datos institucional; la galería usa
fotografías ilustrativas.

Para la aplicación completa con administración y funcionalidad dinámica se
requiere el proyecto Next.js en un host con servidor y base de datos.

No subas `.env.local`, `data/`, `.next/`, `node_modules/` ni credenciales.