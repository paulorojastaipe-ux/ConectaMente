# ConectaMente

**Aprendemos juntos, avanzamos a nuestro ritmo.**

ConectaMente es una plataforma educativa interactiva dirigida a niños con síndrome de Down, sus familias y docentes. Busca promover un aprendizaje inclusivo y personalizado mediante actividades didácticas, instrucciones visuales y auditivas, seguimiento del progreso y herramientas de acompañamiento familiar y docente.

La plataforma permite que los niños desarrollen actividades adaptadas a distintos niveles de dificultad, que las familias acompañen su aprendizaje y que los docentes organicen aulas, asignen actividades y supervisen los avances de sus estudiantes.

Proyecto final del curso **HCI for UX Design (1ASI0784)**, Universidad Peruana de Ciencias Aplicadas (UPC), ciclo 2026-20.

- **Sitio publicado:** https://paulorojastaipe-ux.github.io/ConectaMente/ 
- **Prototipo en Figma:** https://www.figma.com/design/sKIW6ecBts1OxsMt1wGDeS/ConectaMente-?node-id=302-1308&p=f&t=FNYTkV6w6XKKZPRF-0
- **Repositorio:** https://github.com/paulorojastaipe-ux?tab=repositories

## Equipo

| Integrante | Código | Carrera |
|---|---|---|
| Delgado Fabián Mauricio Mateo | U202512098 | Ingeniería de Sistemas de Información |
| Rodriguez Ramirez, Fabio Alexis | U202513586 | Ingeniería de Sistemas de Información |
| Rojas Taipe, Paulo Alonso | U202512171 | Ingeniería de Sistemas de Información |
| Zavala  Diaz, Diego Amilcar | U20251A089 | Ingeniería de Sistemas de Información |
| Valdiviezo Yauri, Fabricio Josue | U20251D707 | Ingeniería de Software |
| Revilla Segovia, Abigail Nicole | U20251B858 | Ingeniería de Software |

## Funcionalidades principales

**Experiencia familiar:** permite registrar una cuenta de demostración, crear perfiles infantiles, configurar preferencias de aprendizaje, explorar actividades educativas, consultar el progreso y acceder al acompañamiento familiar.

**Actividades educativas:** incluye *Encuentra el igual*, *Ordena los colores* y *Recuerda la serie*. Cada actividad presenta tres etapas, diferentes niveles de dificultad, instrucciones y retroalimentación. El sistema registra los intentos y permite consultar el historial de aprendizaje.

**Modalidad Sonora:** permite escuchar instrucciones y felicitaciones mediante la síntesis de voz del navegador. Puede activarse o desactivarse según las preferencias del usuario y mantiene su configuración al reanudar una actividad.

**Acompañamiento familiar:** reúne recomendaciones para reforzar el aprendizaje y actividades asignadas por el docente. Permite identificar las actividades pendientes y completadas.

**Experiencia docente:** permite crear aulas, generar códigos de vinculación, visualizar estudiantes, consultar su progreso, asignar actividades individualmente o a varios estudiantes y realizar el seguimiento de las asignaciones.

**Vinculación familiar-docente:** las familias pueden asociar un perfil infantil con un aula utilizando el código proporcionado por el docente. Esta interacción se simula mediante el almacenamiento local del navegador.

## Estructura del proyecto

```text
assets/    Imágenes, íconos, fuentes y recursos multimedia
css/       Estilos generales, responsive y del módulo docente
js/        Navegación, autenticación, actividades y funcionalidades
pages/     index.html (landing page y aplicación funcional)
docs/      README.md (documentación del proyecto)
```

El archivo `index.html` de la raíz funciona como punto de entrada para la publicación en GitHub Pages.

**Tecnologías:** HTML5, CSS3 y JavaScript, sin frameworks ni servidor backend. Los datos de demostración se almacenan en el navegador mediante `localStorage`.

## Cómo probar la plataforma

ConectaMente cuenta con dos experiencias principales: **familiar** y **docente**.

### Experiencia familiar

1. Abra ConectaMente y seleccione **Comenzar ahora** para registrar una cuenta familiar de demostración.
2. Cree un perfil infantil y configure sus preferencias de aprendizaje.
3. Ingrese al catálogo y seleccione una de las actividades disponibles.
4. Elija un nivel de dificultad y complete las tres etapas de la actividad.
5. Active la modalidad **Sonora** si desea escuchar las instrucciones y felicitaciones.
6. Consulte el progreso y el historial de actividades.
7. Ingrese a **Acompañamiento familiar** para revisar las recomendaciones y actividades asignadas por el docente.

### Experiencia docente

1. Registre o inicie sesión con una cuenta de tipo docente.
2. Ingrese al módulo **Aula docente** y cree un aula.
3. Seleccione el grado y obtenga el código de vinculación generado.
4. Desde una cuenta familiar, utilice ese código para vincular un perfil infantil al aula.
5. Regrese a la cuenta docente y consulte los estudiantes vinculados.
6. Seleccione un estudiante o varios para asignarles una actividad y su nivel de dificultad.
7. Revise el seguimiento de las asignaciones y el progreso registrado.

**Para probar la vinculación entre familias y docentes**, utilice el mismo navegador y el mismo origen web, ya que los datos de la demostración se almacenan localmente.

## Navegadores y accesibilidad

- La interfaz cuenta con un diseño responsive para computadoras, tabletas y dispositivos móviles.
- Se recomienda utilizar versiones actualizadas de Google Chrome o Microsoft Edge.
- La modalidad Sonora utiliza las voces en español disponibles en el navegador y el sistema operativo.
- La disponibilidad de determinadas voces, como Microsoft Sabina, depende del dispositivo.
- Las actividades incorporan instrucciones visuales, retroalimentación y controles de interacción.
- La interfaz utiliza una guía de estilos consistente, con tipografía Lexend y colores orientados a facilitar la identificación de elementos.

## Cómo verlo en local

1. Descargue o clone el repositorio de ConectaMente.
2. Abra la carpeta del proyecto en Visual Studio Code.
3. Instale la extensión **Live Server**, si aún no la tiene.
4. Ejecute el archivo `index.html` desde Live Server.
5. Utilice la plataforma desde el navegador.

También puede abrir directamente `pages/index.html` mediante Live Server.

Para publicar el proyecto en GitHub Pages, configure la rama `main` y la carpeta `/ (root)` como origen de publicación.

## Consideraciones de la demostración

ConectaMente es un **prototipo funcional académico**. No dispone de un servidor, base de datos centralizada ni autenticación real.

Las cuentas, perfiles, aulas, asignaciones y resultados se almacenan mediante `localStorage`, por lo que los datos pueden modificarse o eliminarse desde el navegador y no se sincronizan entre dispositivos independientes.

Se deben utilizar únicamente nombres, cuentas y contraseñas ficticios. No se recomienda ingresar información personal real de menores de edad.

## Diseño y recursos visuales

El diseño de ConectaMente se desarrolló a partir de wireframes y mockups elaborados en Figma, utilizando una guía de estilos basada en la tipografía Lexend, el azul principal rgb(36, 87, 198) y el amarillo #FFC933.

Las imágenes e ilustraciones de la plataforma fueron generadas mediante inteligencia artificial con Google Gemini, aprovechando el acceso a Gemini Pro para estudiantes ofrecido por la Universidad Peruana de Ciencias Aplicadas (UPC). Estos recursos fueron creados y seleccionados para mantener una identidad visual coherente con el propósito educativo e inclusivo de ConectaMente.

Los recursos gráficos se encuentran organizados en la carpeta assets/, incluyendo imágenes, ilustraciones, íconos y elementos decorativos.

Créditos: Imágenes e ilustraciones generadas con asistencia de inteligencia artificial mediante Google Gemini, como parte del desarrollo académico de ConectaMente.

---

**ConectaMente — Aprendemos juntos, avanzamos a nuestro ritmo.**

Universidad Peruana de Ciencias Aplicadas (UPC) — 2026-20.