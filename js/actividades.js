
/* HU-07 Y HU-09: VISUALIZACIÓN DE ACTIVIDADES ADECUADAS */

document.addEventListener("DOMContentLoaded", function () {

    /* Catálogo local: actividades del mockup de Figma */
    const catalogo = [
        {
            id: 1,
            nombre: "Encuentra el igual",
            nivel: 1,
            preferencias: ["imagenes", "juegos"],
            habilidad: "Asociación visual",
            descripcion: "Identifica imágenes iguales para practicar el reconocimiento visual.",
            instruccion: "Observa las figuras y encuentra las que son iguales.",
            imagen: "../assets/images/actividad-igual.png",
            fondo: "igual"
        },
        {
            id: 2,
            nombre: "Ordena los colores",
            nivel: 2,
            preferencias: ["imagenes", "juegos"],
            habilidad: "Reconocimiento de colores",
            descripcion: "Reconoce y organiza colores mediante elementos visuales.",
            instruccion: "Observa los elementos y ordénalos según su color.",
            imagen: "../assets/images/actividad-colores.png",
            fondo: "colores"
        },
        {
            id: 3,
            nombre: "Recuerda la serie",
            nivel: 3,
            preferencias: ["imagenes", "juegos"],
            habilidad: "Memoria y secuencias",
            descripcion: "Observa una secuencia y practica su reconocimiento.",
            instruccion: "Observa la secuencia y recuerda el orden de sus elementos.",
            imagen: "../assets/images/actividad-serie.png",
            fondo: "serie"
        }
    ];

    const titulo = document.getElementById("actividades-titulo");
    const resumen = document.getElementById("actividades-resumen");
    const catalogoContenedor = document.getElementById("actividades-catalogo");
    const contador = document.getElementById("actividades-contador");
    const lista = document.getElementById("actividades-lista");
    const vacio = document.getElementById("actividades-vacio");
    const vacioTitulo = document.getElementById("actividades-vacio-titulo");
    const vacioTexto = document.getElementById("actividades-vacio-texto");
    const botonConfigurar = document.getElementById("actividades-configurar");
    const error = document.getElementById("actividades-error");
    const botonReintentar = document.getElementById("actividades-reintentar");
    const informacion = document.getElementById("actividad-informacion");
    const detalle = document.getElementById("actividad-detalle-contenido");
    const tituloDetalle = document.getElementById("actividad-detalle-titulo");
    const botonVolver = document.getElementById("actividad-volver");

    let botonAnterior = null;
    let actividadesMostradas = [];

    const etiquetasPreferencia = {
        imagenes: "Imágenes",
        sonidos: "Sonidos",
        musica: "Música",
        juegos: "Juegos"
    };

    function ocultarEstados() {
        catalogoContenedor.hidden = true;
        vacio.hidden = true;
        error.hidden = true;
        informacion.hidden = true;
    }

    function mostrarEstadoVacio(heading, texto, permiteConfigurar) {
        ocultarEstados();
        vacioTitulo.textContent = heading;
        vacioTexto.textContent = texto;
        botonConfigurar.hidden = !permiteConfigurar;
        vacio.hidden = false;
    }

    function mostrarResumen(perfil, configuracion) {
        titulo.textContent = "Actividades para " + perfil.nombre;
        resumen.replaceChildren();

        if (!configuracion) {
            resumen.hidden = true;
            return;
        }

        resumen.hidden = false;
        const contenedor = document.createElement("div");
        const encabezado = document.createElement("strong");
        const descripcion = document.createElement("p");
        const valoresPreferencias = Array.isArray(configuracion.preferencias)
            ? configuracion.preferencias : [];
        const preferencias = valoresPreferencias.map(function (valor) {
            return etiquetasPreferencia[valor] || valor;
        });

        encabezado.textContent = perfil.nombre + " · Nivel " + configuracion.nivel +
            " · " + preferencias.join(", ");
        descripcion.textContent = "Actividades recomendadas según el nivel y preferencias de " +
            perfil.nombre + ".";

        contenedor.appendChild(encabezado);
        contenedor.appendChild(descripcion);
        resumen.appendChild(contenedor);
    }

    function crearTarjeta(actividad) {
        const tarjeta = document.createElement("article");
        tarjeta.className = "actividad-tarjeta";

        const ilustracion = document.createElement("div");
        ilustracion.className = "actividad-ilustracion fondo-" + actividad.fondo;

        const imagen = document.createElement("img");
        imagen.src = actividad.imagen;
        imagen.alt = "";
        imagen.loading = "lazy";
        imagen.addEventListener("error", function () {
            imagen.remove();
            ilustracion.textContent = actividad.nombre;
        }, { once: true });
        ilustracion.appendChild(imagen);

        const contenido = document.createElement("div");
        contenido.className = "actividad-tarjeta-contenido";
        const datos = document.createElement("div");
        const nombre = document.createElement("h3");
        nombre.textContent = actividad.nombre;
        const nivel = document.createElement("p");
        nivel.textContent = "Nivel " + actividad.nivel;
        datos.appendChild(nombre);
        datos.appendChild(nivel);

        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "btn actividad-ver";
        boton.textContent = "Ver";
        boton.setAttribute("aria-label", "Ver información de " + actividad.nombre);
        boton.addEventListener("click", function () {
            botonAnterior = boton;
            mostrarDetalle(actividad);
        });

        contenido.appendChild(datos);
        contenido.appendChild(boton);
        tarjeta.appendChild(ilustracion);
        tarjeta.appendChild(contenido);
        return tarjeta;
    }

    function mostrarDetalle(actividad) {
        ocultarEstados();
        detalle.replaceChildren();

        const nombre = document.createElement("h4");
        nombre.textContent = actividad.nombre;
        const nivel = document.createElement("p");
        nivel.textContent = "Nivel de dificultad: " + actividad.nivel;
        const habilidad = document.createElement("p");
        habilidad.textContent = "Habilidad: " + actividad.habilidad;
        const descripcion = document.createElement("p");
        descripcion.textContent = actividad.descripcion;
        const instruccion = document.createElement("p");
        instruccion.textContent = "Instrucción: " + actividad.instruccion;

        detalle.append(nombre, nivel, habilidad, descripcion, instruccion);
        informacion.hidden = false;
        tituloDetalle.focus();
    }

    function mostrarListado(actividades) {
        ocultarEstados();
        lista.replaceChildren();
        actividadesMostradas = actividades;

        actividades.forEach(function (actividad) {
            lista.appendChild(crearTarjeta(actividad));
        });

        contador.textContent = actividades.length === 1
            ? "1 actividad recomendada"
            : actividades.length + " actividades recomendadas";
        catalogoContenedor.hidden = false;
    }

    function cargarActividades() {
        ocultarEstados();
        actividadesMostradas = [];
        botonAnterior = null;

        try {
            const perfil = ConectaDemo.perfilActivo();
            if (!perfil) {
                window.location.hash = "#perfiles";
                return;
            }

            const configuracion = ConectaDemo.configuracionActual();
            mostrarResumen(perfil, configuracion);

            // HU-09 CA05: no asignar actividades sin configuración.
            if (!configuracion || ![1, 2, 3].includes(Number(configuracion.nivel)) ||
                !Array.isArray(configuracion.preferencias) ||
                configuracion.preferencias.length === 0) {
                mostrarEstadoVacio(
                    "Completa la configuración inicial",
                    "Selecciona un nivel y al menos una preferencia antes de ver actividades adecuadas.",
                    true
                );
                return;
            }

            // HU-09 CA01: coincidencia por nivel y al menos una preferencia.
            const preferencias = configuracion.preferencias;
            const ids = new Set();
            const compatibles = catalogo.filter(function (actividad) {
                if (ids.has(actividad.id)) return false;
                ids.add(actividad.id);
                return actividad.nivel === Number(configuracion.nivel) &&
                    actividad.preferencias.some(function (opcion) {
                        return preferencias.includes(opcion);
                    });
            });

            // HU-09 CA04: informar si no hay coincidencias.
            if (compatibles.length === 0) {
                mostrarEstadoVacio(
                    "Aún no hay actividades compatibles",
                    "No encontramos actividades del nivel y preferencias seleccionados. " +
                    "Puedes revisar la configuración de este perfil.",
                    true
                );
                return;
            }

            mostrarListado(compatibles);

        } catch (problema) {
            ocultarEstados();
            error.hidden = false;
            console.error("HU-09:", problema);
        }
    }

    botonReintentar.addEventListener("click", cargarActividades);
    botonVolver.addEventListener("click", function () {
        informacion.hidden = true;
        catalogoContenedor.hidden = actividadesMostradas.length === 0;
        if (botonAnterior) botonAnterior.focus();
    });

    // HU-09 CA03: al entrar de nuevo, refrescar la selección actual.
    window.addEventListener("hashchange", function () {
        if (window.location.hash === "#actividades") cargarActividades();
    });

    if (window.location.hash === "#actividades") cargarActividades();
});
