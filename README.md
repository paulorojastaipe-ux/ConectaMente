# ConectaMente

Prototipo responsive de una plataforma educativa para niños con síndrome de Down, familias y docentes, desarrollado con HTML, CSS y JavaScript.

## Estructura

- `pages/index.html`: landing page y pantallas del prototipo.
- `index.html`: entrada para GitHub Pages que dirige a `pages/index.html`.
- `assets/images/`: imágenes, ilustraciones y onda.
- `assets/icons/`: SVG del logotipo, tarjetas, menú y decoraciones.
- `assets/fonts/`, `assets/videos/`, `assets/audio/`: para recursos que se añadan cuando corresponda.
- `css/styles.css`, `css/responsive.css`: estilos y adaptación a diferentes pantallas.
- `js/main.js`: navegación entre vistas (reemplaza al antiguo `app.js`).
- `js/auth.js`: registro e inicio de sesión de demostración.
- `js/demo-storage.js`: almacenamiento temporal/local del prototipo.
- `js/perfil.js`: crear y seleccionar perfiles infantiles.
- `js/configuracion.js`: nivel y preferencias de aprendizaje.
- `js/actividades.js`: catálogo y recomendaciones de actividades.
- `docs/`: documentación.

## Ejecutar

Abrir la carpeta ConectaMente en VS Code y ejecutar **Live Server desde el `index.html` de la raíz**, o abrir `pages/index.html` desde Live Server. No abrir con `file://` porque algunas APIs de navegador necesitan un contexto seguro.

## Publicación

En GitHub Pages, usar la rama `main` y la carpeta `/ (root)`; el `index.html` raíz dirige a `pages/index.html`.

## Estado de funcionalidades

- HU-01 y HU-02: registro e ingreso con cuentas **ficticias locales**.
- HU-04 y HU-05: creación y selección de perfiles.
- HU-06: configuración inicial.
- HU-07 y HU-09: catálogo y recomendaciones según nivel y preferencias.
- HU-11 y posteriores: todavía pendientes de implementación completa.

**Importante:** Este prototipo no ofrece autenticación real. `localStorage` es editable por quien usa el navegador. Utilizar solo identidades, nombres y contraseñas ficticios; no ingresar información de menores reales. Los datos del prototipo no se comparten entre dispositivos.

## Recursos necesarios

Este paquete incluye el código, pero no los PNG/SVG exportados desde Figma. Copiarlos desde el proyecto anterior siguiendo `docs/RECURSOS-PENDIENTES.md` antes de probar el diseño.
