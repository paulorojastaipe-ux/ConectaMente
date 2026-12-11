# ConectaMente - 

**Aprendemos juntos, avanzamos a nuestro ritmo.**

ConectaMente es una plataforma educativa interactiva dirigida a niños con síndrome de Down, sus familias y docentes. Busca promover un aprendizaje inclusivo y personalizado mediante actividades didácticas, instrucciones visuales y auditivas, seguimiento del progreso y herramientas de acompañamiento familiar y docente.

La plataforma permite desarrollar actividades adaptadas a distintos niveles de dificultad, acompañar el aprendizaje infantil y gestionar aulas, asignaciones y avances educativos.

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
| Zavala Diaz, Diego Amilcar | U20251A089 | Ingeniería de Sistemas de Información |
| Valdiviezo Yauri, Fabricio Josue | U20251D707 | Ingeniería de Software |
| Revilla Segovia, Abigail Nicole | U20251B858 | Ingeniería de Software |

## Funcionalidades principales

**Experiencia familiar:** permite registrar cuentas de demostración, crear perfiles infantiles, configurar preferencias de aprendizaje, consultar el progreso y acceder al acompañamiento familiar. Incluye un menú de cuenta para visualizar los datos del usuario y cerrar sesión.

**Actividades educativas:** incluye *Encuentra el igual*, *Ordena los colores* y *Recuerda la serie*. Cada actividad presenta tres etapas, distintos niveles de dificultad, instrucciones y retroalimentación. Se registran los intentos y resultados para consultar el historial de aprendizaje.

**Modalidad Sonora:** permite escuchar instrucciones y felicitaciones mediante la síntesis de voz del navegador, con opciones para activar o desactivar esta función.

**Acompañamiento familiar:** presenta recomendaciones de refuerzo y actividades asignadas por el docente. Muestra inicialmente las cinco asignaciones más recientes e incorpora las opciones **Ver más** y **Ver menos** para consultar las restantes.

**Experiencia docente:** permite crear aulas, generar códigos de vinculación, visualizar estudiantes, consultar su progreso, asignar actividades individualmente o en grupo y supervisar las asignaciones.

**Vinculación familiar-docente:** permite asociar perfiles infantiles con aulas mediante códigos proporcionados por el docente, utilizando almacenamiento local.

**Landing page y validación:** presenta las funcionalidades, el público objetivo y el equipo del proyecto. Incorpora una galería fotográfica con las categorías *Nuestra visita*, *Aprendiendo juntos* y *Vinculación educativa*, además de videos de la experiencia de validación realizada en el CEBE N.º 12 Beato Edmundo Rice, Chorrillos.

## Estructura del proyecto

```text
assets/    Imágenes, íconos, fuentes y recursos multimedia
css/       Estilos generales, responsive y de los módulos
js/        Navegación, autenticación y funcionalidades
pages/     index.html (landing page y aplicación funcional)
docs/      README.md (documentación)
```

El archivo `index.html` de la raíz funciona como punto de entrada para GitHub Pages.

**Tecnologías:** HTML5, CSS3 y JavaScript, sin frameworks ni backend. Los datos de demostración se almacenan mediante `localStorage`.

## Cómo probar la plataforma

### Experiencia familiar

1. Ingrese a ConectaMente y seleccione **Comenzar ahora**.
2. Registre una cuenta familiar y cree un perfil infantil.
3. Seleccione una actividad, elija su dificultad y complete sus tres etapas.
4. Active la modalidad **Sonora** si desea escuchar las instrucciones.
5. Consulte el progreso y el historial de aprendizaje.
6. Acceda a **Acompañamiento familiar** para revisar recomendaciones y asignaciones, utilizando **Ver más** cuando sea necesario.
7. Utilice el menú **Cuenta** para consultar los datos del usuario o cerrar sesión.

### Experiencia docente

1. Registre o inicie sesión con una cuenta docente.
2. Cree un aula y obtenga su código de vinculación.
3. Desde una cuenta familiar, vincule un perfil infantil utilizando ese código.
4. Regrese al módulo docente para consultar los estudiantes vinculados.
5. Asigne actividades y niveles de dificultad.
6. Revise las asignaciones y el progreso registrado.

**Nota:** para probar la vinculación familiar-docente, utilice el mismo navegador y origen web, debido al almacenamiento local de los datos.

## Navegadores y accesibilidad

- Diseño responsive para computadoras, tabletas y dispositivos móviles.
- Compatibilidad recomendada con versiones actualizadas de Google Chrome y Microsoft Edge.
- Instrucciones visuales, retroalimentación y controles de accesibilidad.
- Modalidad Sonora mediante las voces en español disponibles en el navegador.
- Interfaz basada en la tipografía Lexend y una guía de estilos consistente.

## Cómo verlo en local

1. Descargue o clone el repositorio.
2. Abra el proyecto en Visual Studio Code.
3. Instale la extensión **Live Server**.
4. Ejecute `index.html` o `pages/index.html` mediante Live Server.
5. Acceda a la plataforma desde el navegador.

Para GitHub Pages, utilice la rama `main` y la carpeta `/ (root)` como origen de publicación.

## Consideraciones de la demostración

ConectaMente es un **prototipo funcional académico**. No dispone de un servidor, base de datos centralizada ni autenticación real.

Las cuentas, perfiles, aulas, asignaciones y resultados se almacenan mediante `localStorage`, por lo que los datos pueden modificarse o eliminarse desde el navegador y no se sincronizan entre dispositivos independientes.

Se deben utilizar únicamente nombres, cuentas y contraseñas ficticios. No se recomienda ingresar información personal real de menores de edad.

Las funcionalidades implementadas permiten demostrar los flujos principales de interacción entre niños, familias y docentes, pero no constituyen un sistema de producción.

## Diseño y recursos visuales

El diseño de ConectaMente se desarrolló a partir de wireframes y mockups elaborados en Figma, utilizando una guía de estilos basada en la tipografía Lexend, el azul principal azul `#2457C6` y el amarillo `#FFC933`.

Las ilustraciones y determinados recursos gráficos de la plataforma fueron generados mediante inteligencia artificial con **Google Gemini** aprovechando el acceso a Gemini Pro para estudiantes ofrecido por la Universidad Peruana de Ciencias Aplicadas (UPC). Estos recursos fueron creados y seleccionados para mantener una identidad visual coherente con el propósito educativo e inclusivo de ConectaMente.

Adicionalmente, la plataforma incorpora fotografías y videos reales correspondientes a la visita de validación realizada al **CEBE N.º 12 Beato Edmundo Rice, Chorrillos**. Estos materiales documentan la interacción con el prototipo, las actividades de aprendizaje compartido y el acercamiento del equipo a la comunidad educativa.

Los recursos se encuentran organizados en la carpeta assets/, incluyendo imágenes, ilustraciones, íconos, fotografías, videos y elementos decorativos.

Créditos: ilustraciones generadas con asistencia de inteligencia artificial mediante Google Gemini. Fotografías y registros audiovisuales correspondientes a las actividades de validación del proyecto académico ConectaMente.

---

**ConectaMente — Aprendemos juntos, avanzamos a nuestro ritmo.**

Universidad Peruana de Ciencias Aplicadas (UPC) — 2026-20.
