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
            imagenPreview: "../assets/images/actividad-igual-preview.png",
            fondo: "igual"
        },
        {
            id: 2,
            nombre: "Ordena los colores",
            nivel: 2,
            preferencias: ["imagenes", "juegos"],
            habilidad: "Reconocimiento de colores",
            descripcion: "Aprende a identificar cuatro colores, clasifica figuras y completa una secuencia visual.",
            instruccion: "Reconoceremos naranja, azul, amarillo y verde. Después colocaremos figuras en sus cuadros y completaremos una secuencia.",
            imagen: "../assets/images/actividad-colores.png",
            fondo: "colores"
        },
        {
            id: 3,
            nombre: "Recuerda la serie",
            nivel: 3,
            preferencias: ["imagenes", "juegos", "sonidos", "musica"],
            habilidad: "Memoria visual, secuencial y auditiva",
            descripcion: "Observa, recuerda y reconstruye secuencias de imágenes, objetos y sonidos.",
            instruccion: "Presta atención a los elementos y recuerda el orden en que aparecen.",
            imagen: "../assets/images/actividad-serie-preview.png",
            fondo: "serie"
        }
    ];

    // Puente exclusivo de asignaciones docentes; no cambia el catálogo ni los intentos.
    let asignacionEnApertura = null;
    function asignacionPendienteActual() {
        return asignacionEnApertura && actividadActual &&
            Number(asignacionEnApertura.actividadId) === actividadActual.id
            ? asignacionEnApertura : null;
    }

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

    /* HU-11: CONTROLES DE SELECCIÓN */
    const botonSeleccionar = document.getElementById("actividad-seleccionar");
    const botonIniciar = document.getElementById("actividad-iniciar");
    const perfilSeleccion = document.getElementById("actividad-perfil-seleccion");
    const estadoSeleccion = document.getElementById("actividad-seleccion-estado");

    /* HU-12: CONTROLES DE INICIO */
    const ejecucion = document.getElementById("actividad-ejecucion");
    const tituloEjecucion = document.getElementById("actividad-ejecucion-titulo");
    const perfilEjecucion = document.getElementById("actividad-ejecucion-perfil");
    const nivelEjecucion = document.getElementById("actividad-ejecucion-nivel");
    const instruccionEjecucion = document.getElementById("actividad-ejecucion-instruccion");
    const botonSalir = document.getElementById("actividad-salir");

    const pasoContador = document.getElementById("actividad-paso-contador");
    const pasoIndicadores = document.getElementById("actividad-paso-indicadores");
    const pasoImagen = document.getElementById("actividad-paso-imagen");
    const pasoError = document.getElementById("actividad-paso-error");
    const botonReintentarImagen = document.getElementById("actividad-reintentar");
    const botonEscuchar = document.getElementById("actividad-escuchar");
    const botonPasoAnterior = document.getElementById("actividad-paso-anterior");
    const botonPasoSiguiente = document.getElementById("actividad-paso-siguiente");
    const pasoFinal = document.getElementById("actividad-paso-final");
    const panelEjercicio = document.getElementById("actividad-igual-ejercicio");
    const modeloEjercicio = document.getElementById("actividad-igual-modelo");
    const tituloEjercicio = document.getElementById("actividad-igual-pregunta");
    const opcionesEjercicio = document.getElementById("actividad-igual-opciones");
    const mensajeEjercicio = document.getElementById("actividad-igual-mensaje");
    const botonAyuda = document.getElementById("actividad-igual-ayuda");
    const botonEscucharEjercicio = document.getElementById("actividad-igual-escuchar");
    const imagenResultado = document.getElementById("actividad-igual-resultado-imagen");
    let botonVolverFinal = document.getElementById("actividad-igual-volver");
    const panelResultado = document.getElementById("actividad-igual-resultado");
    // Compatibilidad: algunas versiones de index.html no incluyen este botón.
    // Se crea dentro del resultado para mantener el regreso al catálogo.
    if (!botonVolverFinal && panelResultado) {
        botonVolverFinal = document.createElement("button");
        botonVolverFinal.id = "actividad-igual-volver";
        botonVolverFinal.type = "button";
        botonVolverFinal.className = "btn btn-secundario";
        botonVolverFinal.textContent = "Volver a actividades";
        botonVolverFinal.hidden = true;
        panelResultado.appendChild(botonVolverFinal);
    }
    const tituloResultado = document.getElementById("actividad-igual-resultado-titulo");
    const textoResultado = document.getElementById("actividad-igual-resultado-texto");
    const botonContinuar = document.getElementById("actividad-igual-continuar");
    const botonRepetir = document.getElementById("actividad-igual-repetir");
    const botonDescanso = document.getElementById("actividad-necesito-descanso");
    const panelDescanso = document.getElementById("actividad-descanso");
    const botonReanudar = document.getElementById("actividad-reanudar");
    const tituloDescanso = document.getElementById("actividad-descanso-titulo");

    /* HU-19: nivel temporal por actividad; el nivel del perfil no cambia salvo autorización y consentimiento. */
    const personalizacion = document.getElementById("actividad-personalizacion");
    const confirmacion = document.getElementById("actividad-confirmacion");
    const opcionesNivel = document.getElementById("actividad-niveles");
    const errorPersonalizacion = document.getElementById("actividad-personalizacion-error");
    const modalidadSonora = document.getElementById("actividad-modalidad-sonora");
    const guardarPreferencias = document.getElementById("actividad-guardar-preferencias");
    let nivelActividad = null;
    let modalidadAudio = false;
    const nivelesPermitidos = [1, 2, 3];
    function autorizadoPersonalizar() {
        const cuenta = ConectaDemo.cuentaActual();
        return Boolean(cuenta && ["familiar", "docente"].includes(cuenta.rol) && ConectaDemo.perfilActivo());
    }
    function abrirPersonalizacion() {
        if (!actividadActual || !autorizadoPersonalizar()) {
            estadoSeleccion.textContent = "Solo un familiar o docente autorizado puede ajustar la dificultad.";
            return;
        }
        const config = ConectaDemo.configuracionActual();
        const asignacion = asignacionPendienteActual();
        nivelActividad = asignacion && actividadActual.id === 1
            ? Number(asignacion.nivel) : (Number(config && config.nivel) || actividadActual.nivel);
        modalidadAudio = false;
        modalidadSonora.checked = false;
        guardarPreferencias.checked = false;
        errorPersonalizacion.hidden = true;
        document.getElementById("actividad-personalizacion-nombre").textContent = actividadActual.nombre;
        document.getElementById("actividad-personalizacion-perfil").textContent =
            "Nivel recomendado del perfil: " + (config ? config.nivel : actividadActual.nivel) + ". Puedes elegir otro para esta actividad.";
        opcionesNivel.replaceChildren();
        opcionesNivel.hidden = actividadActual.id !== 1;
        if (actividadActual.id !== 1) {
            nivelActividad = 1;
            document.getElementById("actividad-personalizacion-perfil").textContent =
                "Esta actividad tiene una dificultad única y tres etapas. Puedes configurar el audio.";
        }
        (actividadActual.id === 1 ? nivelesPermitidos : []).forEach(function (nivel) {
            const etiqueta = document.createElement("label");
            etiqueta.className = "personalizacion-opcion";
            const radio = document.createElement("input");
            radio.type = "radio"; radio.name = "nivel-actividad"; radio.value = String(nivel);
            radio.checked = nivel === nivelActividad;
            if (asignacion && actividadActual.id === 1) radio.disabled = nivel !== nivelActividad;
            radio.addEventListener("change", function () { nivelActividad = nivel; });
            etiqueta.append(radio, document.createTextNode(" Nivel " + nivel));
            opcionesNivel.appendChild(etiqueta);
        });
        ocultarEstados();
        personalizacion.hidden = false;
        document.getElementById("actividad-personalizacion-titulo").focus();
    }

    function prepararInicio(omitir) {
        if (!actividadActual || !autorizadoPersonalizar()) {
            errorPersonalizacion.textContent =
                "No tienes autorización para modificar esta actividad.";
            errorPersonalizacion.hidden = false;
            return;
        }

        const configuracion = ConectaDemo.configuracionActual();

        const nivelAnterior =
            Number(configuracion && configuracion.nivel) ||
            actividadActual.nivel;

        const asignacion = asignacionPendienteActual();
        const nivelElegido = actividadActual.id !== 1 ? 1 : (asignacion
            ? Number(asignacion.nivel)
            : omitir ? nivelAnterior : Number(nivelActividad));

        if (!nivelesPermitidos.includes(nivelElegido)) {
            errorPersonalizacion.textContent =
                "Nivel no admitido. Se conserva la configuración anterior.";
            errorPersonalizacion.hidden = false;
            nivelActividad = nivelAnterior;
            return;
        }

        nivelActividad = nivelElegido;
        modalidadAudio = !omitir && modalidadSonora.checked;

        errorPersonalizacion.hidden = true;

        // HU-19: La dificultad solo afecta a esta ejecución.
        // No se modifica el nivel guardado en el perfil.

        document.getElementById(
            "actividad-confirmacion-iniciar"
        ).click();
    }
    document.getElementById("actividad-personalizacion-guardar").addEventListener("click", function () { prepararInicio(false); });
    document.getElementById("actividad-personalizacion-omitir").addEventListener("click", function () { prepararInicio(true); });
    document.getElementById("actividad-personalizacion-cancelar").addEventListener("click", function () {
        nivelActividad = null; ocultarEstados(); informacion.hidden = false;
        tituloDetalle.focus();
    });
    document.getElementById("actividad-confirmacion-editar").addEventListener("click", abrirPersonalizacion);
    document.getElementById("actividad-confirmacion-cancelar").addEventListener("click", function () {
        nivelActividad = null; ocultarEstados(); informacion.hidden = false; tituloDetalle.focus();
    });

    let actividadActual = null;

    /* HU-13 Y HU-14: INSTRUCCIONES POR ETAPAS */

    let pasoActual = 0;
    let faseIgual = "instruccion";
    let respuestaBloqueada = false;
    let respuestasCorrectasSeleccionadas = new Set();
    let figuraSeleccionada = null;
    let colocacionesCorrectas = 0;

    const pasosPorActividad = {
        1: [
            {
                texto: "Observa las figuras con atención.",
                imagen: "../assets/images/actividad-igual-preview.png"
            },
            {
                texto: "Busca las dos figuras que son iguales.",
                imagen: "../assets/images/actividad-igual-preview.png"
            },
            {
                texto: "Cuando encuentres las figuras iguales, selecciónalas.",
                imagen: "../assets/images/actividad-igual-preview.png"
            }
        ],
        2: [
            {
                texto: "Observa los colores que aparecen.",
                imagen: "../assets/images/actividad-colores.png"
            },
            {
                texto: "Reconoce los elementos que tienen el mismo color.",
                imagen: "../assets/images/actividad-colores.png"
            },
            {
                texto: "Ordena los elementos según su color.",
                imagen: "../assets/images/actividad-colores.png"
            }
        ],
        3: [
            {
                texto: "Observa la secuencia de imágenes.",
                imagen: "../assets/images/actividad-serie.png"
            },
            {
                texto: "Recuerda el orden de las imágenes.",
                imagen: "../assets/images/actividad-serie.png"
            },
            {
                texto: "Repite la secuencia en el mismo orden.",
                imagen: "../assets/images/actividad-serie.png"
            }
        ]
    };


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
        ejecucion.hidden = true;
        personalizacion.hidden = true;
        confirmacion.hidden = true;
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

    // HU-31 a HU-34: restaurar el ciclo de vida de los intentos.
    function intentoPausado(actividad) {
        return ConectaDemo.buscarIntentoPausado(actividad.id);
    }

    function registrarRespuesta(correcta) {
        ConectaDemo.registrarRespuestaEtapa(pasoActual + 1, correcta);
    }

    function mostrarEjecucion(actividad, intento) {
        actividadActual = actividad;
        nivelActividad = intento.nivel;
        ocultarEstados();
        const perfil = ConectaDemo.perfilActivo();
        tituloEjecucion.textContent = actividad.nombre;
        perfilEjecucion.textContent = "Actividad de: " + perfil.nombre;
        nivelEjecucion.textContent = actividad.id === 1
            ? "Nivel de dificultad: " + intento.nivel
            : "Actividad de 3 etapas · dificultad única";
        pasoActual = Math.min(2, Number(intento.etapasCompletadas) || 0);
        mostrarPaso();
        botonSalir.hidden = false;
        ejecucion.hidden = false;
        tituloEjecucion.focus();
    }

    function reanudarActividad(actividad) {
        const pendiente = intentoPausado(actividad);
        if (!pendiente) return false;
        const intento = ConectaDemo.reanudarIntento(pendiente.id);
        if (!intento) return false;
        modalidadAudio = localStorage.getItem("conectamente_audio_intento_" + intento.id) === "true";
        mostrarEjecucion(actividad, intento);
        return true;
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
            asignacionEnApertura = null;
            botonAnterior = boton;
            mostrarDetalle(actividad);
        });

        // Mantener los controles juntos y visibles en cualquier ancho o zoom.
        const accionesTarjeta = document.createElement("div");
        accionesTarjeta.className = "actividad-tarjeta-acciones";
        accionesTarjeta.style.display = "flex";
        accionesTarjeta.style.flexWrap = "wrap";
        accionesTarjeta.style.alignItems = "center";
        accionesTarjeta.style.justifyContent = "flex-end";
        accionesTarjeta.style.gap = "8px";
        accionesTarjeta.style.minWidth = "0";
        contenido.style.flexWrap = "wrap";
        datos.style.flex = "1 1 125px";
        datos.style.minWidth = "0";
        contenido.appendChild(datos);
        accionesTarjeta.appendChild(boton);
        if (intentoPausado(actividad)) {
            const reanudar = document.createElement("button");
            reanudar.type = "button";
            reanudar.className = "btn btn-primario actividad-reanudar";
            reanudar.textContent = "Reanudar";
            reanudar.addEventListener("click", function () { reanudarActividad(actividad); });
            accionesTarjeta.appendChild(reanudar);
        }
        contenido.appendChild(accionesTarjeta);
        tarjeta.appendChild(ilustracion);
        tarjeta.appendChild(contenido);
        return tarjeta;
    }

    /* HU-11: DETALLE Y PREVISUALIZACIÓN DE ACTIVIDAD */
    function mostrarDetalle(actividad) {
        ocultarEstados();
        detalle.replaceChildren();

        actividadActual = actividad;

        const perfil = ConectaDemo.perfilActivo();

        if (!perfil) {
            window.location.hash = "#perfiles";
            return;
        }

        /* Previsualización de la actividad */
        const vistaPrevia = document.createElement("div");
        vistaPrevia.className = "actividad-detalle-vista-previa";

        const etiquetaNivel = document.createElement("span");
        etiquetaNivel.className = "actividad-preview-nivel";
        etiquetaNivel.textContent = "Nivel " + actividad.nivel;

        const imagenPrevia = document.createElement("img");
        imagenPrevia.src = actividad.imagenPreview || actividad.imagen;
        imagenPrevia.alt = "Vista previa de " + actividad.nombre;
        imagenPrevia.loading = "lazy";

        imagenPrevia.addEventListener("error", function () {
            imagenPrevia.remove();

            const alternativa = document.createElement("p");
            alternativa.textContent = actividad.nombre;
            vistaPrevia.appendChild(alternativa);
        }, { once: true });

        vistaPrevia.append(etiquetaNivel, imagenPrevia);

        /* Información de la actividad */
        const datos = document.createElement("div");
        datos.className = "actividad-detalle-datos";

        const nombre = document.createElement("h4");
        nombre.textContent = actividad.nombre;

        const nivel = document.createElement("p");
        nivel.textContent = "Nivel: " + actividad.nivel;

        const habilidad = document.createElement("p");
        habilidad.textContent = "Habilidad: " + actividad.habilidad;

        const descripcion = document.createElement("p");
        descripcion.textContent = actividad.descripcion;

        const instruccion = document.createElement("p");
        instruccion.textContent = "¿Qué haremos? " + actividad.instruccion;

        datos.append(nombre, habilidad, nivel, descripcion, instruccion);
        detalle.append(vistaPrevia, datos);

        /* HU-11: Perfil y estado de selección */
        perfilSeleccion.textContent =
            "Perfil seleccionado: " + perfil.nombre;

        const seleccion = ConectaDemo.actividadSeleccionada();
        const estaSeleccionada = Boolean(
            seleccion &&
            seleccion.actividadId === actividad.id &&
            !seleccion.iniciada
        );

        botonSeleccionar.hidden = estaSeleccionada;
        botonIniciar.hidden = !estaSeleccionada;
        botonSeleccionar.style.display = estaSeleccionada ? "none" : "";
        botonIniciar.style.display = estaSeleccionada ? "" : "none";

        estadoSeleccion.textContent = estaSeleccionada
            ? "Esta actividad está seleccionada y pendiente de inicio."
            : "Selecciona esta actividad para poder iniciarla.";

        let botonReanudarDetalle = document.getElementById("actividad-reanudar-detalle");
        if (!botonReanudarDetalle) {
            botonReanudarDetalle = document.createElement("button");
            botonReanudarDetalle.id = "actividad-reanudar-detalle";
            botonReanudarDetalle.type = "button";
            botonReanudarDetalle.className = "btn btn-primario";
            botonReanudarDetalle.textContent = "Reanudar";
            botonIniciar.parentElement.appendChild(botonReanudarDetalle);
        }
        const pendiente = intentoPausado(actividad);
        botonReanudarDetalle.hidden = !pendiente;
        botonReanudarDetalle.style.display = pendiente ? "" : "none";
        botonReanudarDetalle.onclick = function () { reanudarActividad(actividad); };
        if (pendiente) {
            // Un intento pausado solo permite volver o reanudar; no reiniciar ni cambiar nivel.
            botonSeleccionar.hidden = true;
            botonIniciar.hidden = true;
            botonIniciar.style.display = "none";
            botonSeleccionar.style.display = "none";
            estadoSeleccion.textContent = "Hay un intento pausado. Puedes reanudarlo desde la etapa pendiente.";
        }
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
            error.textContent = "No se pudo cargar el catálogo. Revisa la consola (F12) para identificar el error.";
            console.error("HU-09:", problema);
        }
    }

    /* HU-11: SELECCIONAR ACTIVIDAD */
    botonSeleccionar.addEventListener("click", function () {
        if (!actividadActual) {
            return;
        }

        const perfil = ConectaDemo.perfilActivo();

        if (!perfil) {
            window.location.hash = "#perfiles";
            return;
        }

        ConectaDemo.seleccionarActividad(actividadActual.id);

        estadoSeleccion.textContent =
            actividadActual.nombre + " fue seleccionada para " +
            perfil.nombre + ". Ahora puedes iniciar la actividad.";

        botonSeleccionar.hidden = true;
        botonIniciar.hidden = false;
        botonSeleccionar.style.display = "none";
        botonIniciar.style.display = "";
        botonIniciar.focus();
    });


    /* HU-13 Y HU-14: INSTRUCCIONES Y EJERCICIOS POR ETAPAS */

    const etapasIgual = [
        {
            instruccion: "Observa el gato y encuentra otro igual.",
            imagen: "../assets/images/instruccion-etapa-1.png",
            pregunta: "Toca al gato igual al modelo",
            modelo: "gato",
            opciones: ["perro", "gato", "conejo"],
            correcta: "gato",
            ayuda: "Busca el animal que es igual al modelo: el gato."
        },
        {
            instruccion: "Observa los animales y encuentra el diferente.",
            imagen: "../assets/images/instruccion-etapa-2.png",
            pregunta: "¿Cuál es diferente?",
            modelo: null,
            opciones: ["gato", "perro", "gato"],
            correcta: "perro",
            ayuda: "Hay dos gatos y un perro. Elige el animal diferente."
        },
        {
            instruccion: "Ahora busca el conejo entre los animales.",
            imagen: "../assets/images/instruccion-etapa-3.png",
            pregunta: "Toca al conejo",
            modelo: null,
            opciones: ["gato", "conejo", "perro"],
            correcta: "conejo",
            ayuda: "Observa las orejas del conejo y selecciónalo."
        }
    ];

    /* HU-15 A HU-18: NIVEL 2, ORDENAR LOS COLORES */
    const imagenesColores = {
        naranja: "../assets/images/figura-naranja.png",
        azul: "../assets/images/figura-azul.png",
        amarilla: "../assets/images/figura-amarilla.png",
        verde: "../assets/images/figura-verde.png"
    };
    const nombresColores = { naranja: "Naranja", azul: "Azul", amarilla: "Amarillo", verde: "Verde" };
    const etapasColores = [
        {
            instruccion: "Conoce estos cuatro colores: naranja, azul, amarillo y verde. Luego busca el naranja.",
            imagen: "../assets/images/colores-instruccion-1.png",
            pregunta: "Selecciona la figura de color naranja",
            tipo: "seleccion",
            opciones: ["azul", "naranja", "verde", "amarilla"],
            correcta: "naranja",
            ayuda: "Busca el círculo naranja. Puedes escuchar la instrucción otra vez."
        },
        {
            instruccion: "Coloca cada figura en el cuadro que tiene su mismo color.",
            imagen: "../assets/images/colores-instruccion-2.png",
            pregunta: "Coloca las cuatro figuras en sus cuadros",
            tipo: "clasificacion",
            opciones: ["verde", "naranja", "amarilla", "azul"],
            ayuda: "Selecciona una figura y después su cuadro. También puedes arrastrarla."
        },
        {
            instruccion: "Observa la secuencia: naranja, azul, verde, naranja, azul. ¿Qué color sigue?",
            imagen: "../assets/images/colores-instruccion-3.png",
            pregunta: "¿Qué figura continúa la secuencia?",
            tipo: "secuencia",
            opciones: ["amarilla", "verde", "azul", "naranja"],
            correcta: "verde",
            ayuda: "La secuencia repite naranja, azul y verde. Después de azul sigue verde."
        }
    ];

    /* HU-15 A HU-18: NIVEL 3, MEMORIA VISUAL, SECUENCIAL Y AUDITIVA */
    const imagenesSerie = {
        sol: "../assets/images/serie-sol.png", arbol: "../assets/images/serie-arbol.png",
        nube: "../assets/images/serie-nube.png", mochila: "../assets/images/serie-mochila.png",
        lapiz: "../assets/images/serie-lapiz.png", libro: "../assets/images/serie-libro.png",
        manzana: "../assets/images/serie-manzana.png", campana: "../assets/images/serie-campana.png",
        tambor: "../assets/images/serie-tambor.png", maraca: "../assets/images/serie-maraca.png"
    };
    const nombresSerie = {
        sol: "Sol", arbol: "Árbol", nube: "Nube", mochila: "Mochila",
        lapiz: "Lápiz", libro: "Libro", manzana: "Manzana", campana: "Campana",
        tambor: "Tambor", maraca: "Maraca"
    };
    const sonidosSerie = {
        campana: "../assets/audio/campana.mp3",
        tambor: "../assets/audio/tambor.mp3", maraca: "../assets/audio/maraca.mp3"
    };
    const etapasSerie = [
        {
            instruccion: "Observa el sol, el árbol y la nube en ese orden. Cuando estés listo, recuerda la secuencia.",
            imagen: "../assets/images/serie-instruccion-1.png", pregunta: "¿Cuál era el orden de la naturaleza?",
            tipo: "reconocer", secuencia: ["sol", "arbol", "nube"],
            alternativas: [["nube", "sol", "arbol"], ["sol", "arbol", "nube"], ["arbol", "nube", "sol"]],
            ayuda: "Puedes volver a observar la secuencia antes de responder."
        },
        {
            instruccion: "Observa el orden: mochila, lápiz, libro y manzana. Después selecciónalos en ese mismo orden.",
            imagen: "../assets/images/serie-instruccion-2.png", pregunta: "Selecciona los objetos en el orden que recuerdas",
            tipo: "reconstruir", secuencia: ["mochila", "lapiz", "libro", "manzana"],
            alternativas: ["libro", "manzana", "mochila", "lapiz"],
            ayuda: "Recuerda: mochila, lápiz, libro y manzana. Puedes volver a observar."
        },
        {
            instruccion: "Escucha una serie de tres instrumentos. Después toca sus imágenes en el mismo orden.",
            imagen: "../assets/images/serie-instruccion-3.png", pregunta: "¿En qué orden sonaron los instrumentos?",
            tipo: "auditiva", secuencia: ["campana", "tambor", "maraca"],
            alternativas: ["maraca", "campana", "tambor"],
            ayuda: "Puedes volver a escuchar los sonidos tantas veces como necesites."
        }
    ];
    let serieObservando = false;
    let serieRespuestas = [];
    let audioSerieActual = null;
    let tokenAudioSerie = 0;
    function detenerSonidosSerie() {
        tokenAudioSerie++;
        if (audioSerieActual) { audioSerieActual.pause(); audioSerieActual.currentTime = 0; audioSerieActual = null; }
    }
    function reproducirSonidosSerie() {
        detenerLectura(); detenerSonidosSerie();
        const token = tokenAudioSerie;
        const orden = etapasInteractivas()[2].secuencia;
        let indice = 0;
        mensajeEjercicio.textContent = "Escucha atentamente los tres sonidos.";
        function siguiente() {
            if (token !== tokenAudioSerie || indice >= orden.length) {
                if (token === tokenAudioSerie) mensajeEjercicio.textContent = "Ahora selecciona los instrumentos en el orden escuchado. Puedes volver a escuchar.";
                return;
            }
            const audio = new Audio(sonidosSerie[orden[indice++]]);
            audioSerieActual = audio;
            audio.addEventListener("ended", siguiente, { once: true });
            audio.addEventListener("error", function () { mensajeEjercicio.textContent = "No se pudo reproducir el sonido. Pulsa Reproducir sonidos para intentarlo de nuevo."; }, { once: true });
            audio.play().catch(function () { mensajeEjercicio.textContent = "No se pudo iniciar el audio. Pulsa Reproducir sonidos."; });
        }
        siguiente();
    }
    function imagenDeSerie(nombre) {
        const img = document.createElement("img");
        img.src = imagenesSerie[nombre]; img.alt = nombresSerie[nombre];
        return img;
    }
    function tiraSerie(elementos) {
        const fila = document.createElement("div"); fila.className = "serie-fila";
        elementos.forEach(function (nombre) { fila.appendChild(imagenDeSerie(nombre)); });
        return fila;
    }
    function botonSerie(texto, accion) {
        const boton = document.createElement("button"); boton.type = "button";
        boton.className = "btn btn-secundario serie-control";
        boton.textContent = texto; boton.addEventListener("click", accion);
        return boton;
    }
    function mostrarEjercicioSerie() {
        detenerLectura(); detenerSonidosSerie();
        faseIgual = "ejercicio"; respuestaBloqueada = false; serieObservando = true; serieRespuestas = [];
        const etapa = etapasInteractivas()[pasoActual];
        document.querySelector(".actividad-paso-tarjeta").hidden = true;
        document.querySelector(".actividad-paso-acciones").hidden = true;
        panelResultado.hidden = true; panelEjercicio.hidden = false;
        tituloEjercicio.textContent = etapa.pregunta;
        opcionesEjercicio.replaceChildren(); modeloEjercicio.replaceChildren();
        opcionesEjercicio.classList.remove("actividad-colores-clasificacion", "actividad-colores-opciones", "serie-opciones");
        modeloEjercicio.classList.remove("serie-modelo");
        opcionesEjercicio.classList.add("serie-opciones");
        modeloEjercicio.hidden = false; modeloEjercicio.classList.add("serie-modelo");
        function prepararRespuesta() {
            serieObservando = false;
            modeloEjercicio.replaceChildren(); opcionesEjercicio.replaceChildren();
            mensajeEjercicio.textContent = "Selecciona tu respuesta. Puedes volver a observar si lo necesitas.";
            modeloEjercicio.appendChild(botonSerie(etapa.tipo === "auditiva" ? "Reproducir sonidos" : "Volver a observar", function () {
                if (etapa.tipo === "auditiva") reproducirSonidosSerie();
                else mostrarEjercicioSerie();
            }));
            if (etapa.tipo === "reconocer") {
                etapa.alternativas.forEach(function (alternativa, indice) {
                    const boton = document.createElement("button"); boton.type = "button";
                    boton.className = "serie-alternativa";
                    boton.setAttribute("aria-label", "Opción " + (indice + 1) + ": " + alternativa.map(x => nombresSerie[x]).join(", "));
                    boton.appendChild(tiraSerie(alternativa));
                    boton.addEventListener("click", function () {
                        if (respuestaBloqueada) return;
                        if (alternativa.join() === etapa.secuencia.join()) {
                            registrarRespuesta(true); respuestaBloqueada = true; mostrarResultadoIgual(false);
                        } else { registrarRespuesta(false); mensajeEjercicio.textContent = "Inténtalo de nuevo o pulsa Volver a observar."; }
                    });
                    opcionesEjercicio.appendChild(boton);
                });
            } else {
                const avance = document.createElement("p"); avance.className = "serie-avance";
                avance.setAttribute("aria-live", "polite");
                opcionesEjercicio.appendChild(avance);
                function actualizarAvance() { avance.textContent = "Elementos recordados: " + serieRespuestas.length + " de " + etapa.secuencia.length; }
                actualizarAvance();
                etapa.alternativas.forEach(function (nombre) {
                    const boton = document.createElement("button"); boton.type = "button";
                    boton.className = "actividad-igual-opcion serie-elemento";
                    boton.setAttribute("aria-label", "Seleccionar " + nombresSerie[nombre]);
                    boton.appendChild(imagenDeSerie(nombre));
                    boton.addEventListener("click", function () {
                        if (respuestaBloqueada) return;
                        const esperado = etapa.secuencia[serieRespuestas.length];
                        if (nombre !== esperado) {
                            registrarRespuesta(false);
                            mensajeEjercicio.textContent = "Ese no es el siguiente elemento. Puedes volver a " + (etapa.tipo === "auditiva" ? "escuchar." : "observar.");
                            return;
                        }
                        serieRespuestas.push(nombre); boton.disabled = true; boton.classList.add("correcta");
                        actualizarAvance(); mensajeEjercicio.textContent = "¡Bien! Continúa con el siguiente elemento.";
                        if (serieRespuestas.length === etapa.secuencia.length) {
                            registrarRespuesta(true);
                            respuestaBloqueada = true; mostrarResultadoIgual(false);
                        }
                    });
                    opcionesEjercicio.appendChild(boton);
                });
            }
        }
        if (etapa.tipo === "auditiva") {
            serieObservando = false;
            prepararRespuesta();
            mensajeEjercicio.textContent = "Pulsa Reproducir sonidos para escuchar la secuencia.";
        } else {
            modeloEjercicio.appendChild(tiraSerie(etapa.secuencia));
            opcionesEjercicio.appendChild(botonSerie("Ya estoy listo", prepararRespuesta));
            mensajeEjercicio.textContent = "Observa la secuencia el tiempo que necesites. No hay límite de tiempo.";
        }
    }
    function etapasAdaptadas() {
        if (!actividadActual) return null;
        const nivel = nivelActividad || actividadActual.nivel;

        if (actividadActual.id === 1) {
            return etapasIgual.map(function (etapa, i) {
                const copia = { ...etapa, opciones: [...etapa.opciones] };

                if (nivel === 2) {
                    if (i === 0) {
                        copia.opciones = ["perro", "gato", "conejo", "oso"];
                    } else if (i === 1) {
                        copia.instruccion = "Observa los animales. Hay dos gatos, un perro y un oso. Encuentra los dos animales diferentes de los gatos.";
                        copia.pregunta = "¿Cuáles son diferentes de los gatos?";
                        copia.opciones = ["gato", "perro", "gato", "oso"];
                        copia.correctas = ["perro", "oso"];
                        copia.ayuda = "Observa los cuatro animales. Selecciona el perro y el oso, porque no son gatos.";
                        copia.imagen = "../assets/images/instruccion-etapa-2-nivel2.png";
                    } else if (i === 2) {
                        copia.instruccion = "Observa los cuatro animales y encuentra al conejo.";
                        copia.pregunta = "Toca al conejo";
                        copia.opciones = ["gato", "conejo", "perro", "oso"];
                        copia.correcta = "conejo";
                        copia.imagen = "../assets/images/instruccion-etapa-3-nivel2.png";
                    }
                } else if (nivel === 3) {
                    if (i === 0) {
                        copia.instruccion = "Observa los cinco animales. Encuentra al zorro.";
                        copia.pregunta = "Toca al zorro";
                        copia.modelo = null;
                        copia.opciones = ["gato", "perro", "conejo", "oso", "zorro"];
                        copia.correcta = "zorro";
                        copia.ayuda = "Busca el animal naranja con orejas puntiagudas y cola grande.";
                        copia.imagen = "../assets/images/instruccion-etapa-1-nivel3.png";
                    } else if (i === 1) {
                        copia.tipo = "unir-mitades";
                        copia.instruccion = "Une cada cabeza con el cuerpo del mismo animal.";
                        copia.pregunta = "Une las cuatro cabezas con sus cuerpos";
                        copia.modelo = null;
                        copia.ayuda = "Elige una cabeza y después el cuerpo que le corresponde.";
                        copia.imagen = "../assets/images/instruccion-etapa-2-nivel3.png";
                    } else {
                        copia.instruccion = "Observa los animales y descubre cuál aparece más veces.";
                        copia.pregunta = "¿Qué animal aparece más veces?";
                        copia.modelo = null;
                        copia.opciones = ["zorro", "conejo", "oso", "perro"];
                        copia.correcta = "zorro";
                        copia.ayuda = "Cuenta los zorros, conejos, osos y perros. ¿Cuál aparece tres veces?";
                        copia.imagen = "../assets/images/instruccion-etapa-3-nivel3.png";
                    }
                }
                return copia;
            });
        }

        if (actividadActual.id === 2) {
            // Ordena los colores tiene una sola dificultad y tres etapas completas.
            // No reducir las cuatro figuras según el nivel guardado del perfil.
            return etapasColores.map(function (etapa) {
                return { ...etapa, opciones: [...etapa.opciones] };
            });
        }
        if (actividadActual.id === 3) {
            // Recuerda la serie también dispone de una dificultad y tres etapas.
            return etapasSerie.map(function (etapa) {
                return {
                    ...etapa,
                    secuencia: [...etapa.secuencia],
                    alternativas: etapa.alternativas.map(function (opcion) {
                        return Array.isArray(opcion) ? [...opcion] : opcion;
                    })
                };
            });
        }
        return null;
    }
    function etapasInteractivas() {
        if (!actividadActual) return null;
        if ([1, 2, 3].includes(actividadActual.id)) return etapasAdaptadas();
        return null;
    }

    /* Comprueba estos nombres con los archivos exportados en assets/images. */
    const imagenModeloGato = "../assets/images/gato-etapa1.png";
    const imagenFelicitacion = "../assets/images/etapa-completada.png";
    const imagenFelicitacionColores = "../assets/images/colores-etapa-completada.png";
    const imagenFelicitacionSerie = "../assets/images/serie-etapa-completada.png";

    const imagenesAnimales = {
        gato: "../assets/images/animal-gato.png",
        perro: "../assets/images/animal-perro.png",
        conejo: "../assets/images/animal-conejo.png",
        oso: "../assets/images/animal-oso.png",
        zorro: "../assets/images/animal-zorro-nivel3.png"
    };

    function detenerLectura() {
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }


    let vocesLectura = [];

    function actualizarVocesLectura() {
        if ("speechSynthesis" in window) {
            vocesLectura = window.speechSynthesis.getVoices();
        }
    }

    actualizarVocesLectura();

    if ("speechSynthesis" in window) {
        window.speechSynthesis.addEventListener(
            "voiceschanged",
            actualizarVocesLectura
        );
    }

    function leerTexto(texto) {
        if (!("speechSynthesis" in window)) {
            console.warn("La lectura en voz alta no está disponible.");
            return;
        }

        detenerLectura();
        actualizarVocesLectura();

        const lectura = new SpeechSynthesisUtterance(texto);

        const vozEspanol = vocesLectura.find(voz =>
            voz.name.toLowerCase().includes("microsoft sabina")
        ) || vocesLectura.find(voz =>
            voz.lang.toLowerCase().startsWith("es-mx")
        ) || vocesLectura.find(voz =>
            voz.lang.toLowerCase().startsWith("es")
        );

        if (vozEspanol) {
            lectura.voice = vozEspanol;
        }

        lectura.lang = vozEspanol ? vozEspanol.lang : "es-MX";
        lectura.rate = 0.95;
        lectura.pitch = 1.12;
        lectura.volume = 1;

        window.speechSynthesis.speak(lectura);
    }


    function ocultarPanelesIgual() {
        panelDescanso.hidden = true;
        panelEjercicio.hidden = true;
        panelResultado.hidden = true;
        document.querySelector(".actividad-paso-tarjeta").hidden = false;
        document.querySelector(".actividad-paso-acciones").hidden = false;
        pasoFinal.hidden = true;
    }

    function actualizarIndicadores(total) {
        pasoContador.textContent = "Etapa " + (pasoActual + 1) + " de " + total;
        pasoIndicadores.replaceChildren();
        for (let indice = 0; indice < total; indice++) {
            const punto = document.createElement("span");
            punto.className = "actividad-paso-punto";
            if (indice === pasoActual) punto.classList.add("activo");
            pasoIndicadores.appendChild(punto);
        }
    }

    function mostrarPaso() {
        if (!actividadActual) return;
        detenerSonidosSerie();
        ocultarPanelesIgual();
        faseIgual = "instruccion";
        const etapas = etapasInteractivas();
        const esInteractiva = Boolean(etapas);
        const pasos = etapas || (pasosPorActividad[actividadActual.id] || [
            { texto: actividadActual.instruccion, imagen: actividadActual.imagen }
        ]);
        const paso = pasos[pasoActual];
        actualizarIndicadores(pasos.length);
        instruccionEjecucion.textContent = esInteractiva ? paso.instruccion : paso.texto;
        if (modalidadAudio) leerTexto(instruccionEjecucion.textContent);
        pasoError.hidden = true;
        botonReintentarImagen.hidden = true;
        pasoImagen.hidden = false;
        pasoImagen.src = paso.imagen;
        botonPasoAnterior.hidden = esInteractiva || pasoActual === 0;
        botonPasoSiguiente.hidden = false;
        botonPasoSiguiente.textContent = esInteractiva ? "Comenzar" :
            (pasoActual === pasos.length - 1 ? "Comenzar" : "Siguiente");
    }

    function crearImagenAnimal(animal) {
        const imagen = document.createElement("img");
        imagen.src = imagenesAnimales[animal];
        imagen.alt = animal.charAt(0).toUpperCase() + animal.slice(1);
        imagen.addEventListener("error", function () {
            imagen.hidden = true;
            const texto = document.createElement("span");
            texto.textContent = imagen.alt;
            imagen.parentElement.appendChild(texto);
        }, { once: true });
        return imagen;
    }

    function mostrarEjercicioIgual() {
        detenerLectura();
        faseIgual = "ejercicio";
        respuestaBloqueada = false;
        respuestasCorrectasSeleccionadas.clear();
        const etapa = etapasInteractivas()[pasoActual];
        document.querySelector(".actividad-paso-tarjeta").hidden = true;
        document.querySelector(".actividad-paso-acciones").hidden = true;
        botonPasoAnterior.hidden = true;
        botonPasoSiguiente.hidden = true;
        panelResultado.hidden = true;
        panelEjercicio.hidden = false;
        tituloEjercicio.textContent = etapa.pregunta;
        mensajeEjercicio.textContent = "Selecciona una imagen para responder.";
        modeloEjercicio.replaceChildren();
        modeloEjercicio.hidden = !etapa.modelo;
        if (etapa.modelo) {
            const etiqueta = document.createElement("p");
            etiqueta.textContent = "Observa este modelo:";
            const modeloImagen = document.createElement("img");
            modeloImagen.src = imagenModeloGato;
            modeloImagen.alt = "Gato modelo";
            modeloEjercicio.append(etiqueta, modeloImagen);
        }
        opcionesEjercicio.replaceChildren();
        opcionesEjercicio.classList.remove("actividad-colores-clasificacion", "actividad-colores-opciones", "serie-opciones", "actividad-mitades", "actividad-cinco-opciones");
        modeloEjercicio.classList.remove("serie-modelo");
        if (etapa.tipo === "unir-mitades") {
            mostrarEjercicioMitades();
            return;
        }
        if (etapa.opciones.length === 5) opcionesEjercicio.classList.add("actividad-cinco-opciones");
        etapa.opciones.forEach(function (animal, indice) {
            const boton = document.createElement("button");
            boton.type = "button";
            boton.className = "actividad-igual-opcion";
            boton.setAttribute("aria-label", "Elegir " + animal + ", opción " + (indice + 1));
            boton.appendChild(crearImagenAnimal(animal));

            boton.addEventListener("click", function () {
                if (respuestaBloqueada || boton.disabled) return;

                const tieneVariasCorrectas =
                    Array.isArray(etapa.correctas);

                if (tieneVariasCorrectas) {
                    if (etapa.correctas.includes(animal)) {
                        respuestasCorrectasSeleccionadas.add(animal);

                        boton.classList.add("correcta");
                        boton.disabled = true;

                        const encontradas =
                            respuestasCorrectasSeleccionadas.size;

                        const total = etapa.correctas.length;

                        if (encontradas === total) {
                            registrarRespuesta(true);
                            respuestaBloqueada = true;

                            mensajeEjercicio.textContent =
                                "¡Excelente! Encontraste los dos animales diferentes.";

                            opcionesEjercicio
                                .querySelectorAll("button")
                                .forEach(function (opcion) {
                                    opcion.disabled = true;
                                });

                            mostrarResultadoIgual(false);
                        } else {
                            mensajeEjercicio.textContent =
                                "¡Muy bien! Encontraste " +
                                encontradas + " de " + total +
                                " animales. Busca el otro.";
                        }
                    } else {
                        registrarRespuesta(false);
                        boton.classList.add("incorrecta");

                        mensajeEjercicio.textContent =
                            "Observa otra vez. Busca los animales " +
                            "que no son gatos.";
                    }

                    return;
                }

                if (animal === etapa.correcta) {
                    registrarRespuesta(true);
                    respuestaBloqueada = true;
                    boton.classList.add("correcta");

                    mensajeEjercicio.textContent =
                        "¡Muy bien! Respuesta correcta.";

                    opcionesEjercicio
                        .querySelectorAll("button")
                        .forEach(function (opcion) {
                            opcion.disabled = true;
                        });

                    mostrarResultadoIgual(false);
                } else {
                    registrarRespuesta(false);
                    boton.classList.add("incorrecta");

                    mensajeEjercicio.textContent =
                        "Inténtalo otra vez. Puedes usar Ayuda.";
                }
            });
            opcionesEjercicio.appendChild(boton);
        });
    }

    function mostrarEjercicioMitades() {
        const animales = ["gato", "perro", "conejo", "oso"];
        const cabezas = ["gato", "conejo", "perro", "oso"];
        const cuerpos = ["perro", "oso", "gato", "conejo"];
        let seleccion = null;
        const completados = new Set();
        opcionesEjercicio.classList.add("actividad-mitades");
        mensajeEjercicio.textContent = "Selecciona una cabeza y luego su cuerpo correspondiente.";
        const superiores = document.createElement("div");
        superiores.className = "mitades-fila";
        const inferiores = document.createElement("div");
        inferiores.className = "mitades-fila";
        const resultados = document.createElement("div");
        resultados.className = "mitades-unidas";
        const tituloSup = document.createElement("p");
        tituloSup.textContent = "1. Elige una cabeza";
        const tituloInf = document.createElement("p");
        tituloInf.textContent = "2. Elige su cuerpo";
        function pieza(animal, parte) {
            const boton = document.createElement("button");
            boton.type = "button";
            boton.className = "mitad-opcion";
            boton.setAttribute("aria-label", (parte === "superior" ? "Cabeza de " : "Cuerpo de ") + animal);
            const imagen = document.createElement("img");
            imagen.src = "../assets/images/" + animal + "-" + parte + ".png";
            imagen.alt = parte === "superior" ? "Cabeza de " + animal : "Cuerpo de " + animal;
            boton.appendChild(imagen);
            boton.addEventListener("click", function () {
                if (respuestaBloqueada || completados.has(animal)) return;
                if (parte === "superior") {
                    seleccion = animal;
                    superiores.querySelectorAll("button").forEach(b => b.classList.remove("seleccionada"));
                    boton.classList.add("seleccionada");
                    mensajeEjercicio.textContent = "Ahora selecciona el cuerpo correspondiente.";
                    return;
                }
                if (!seleccion) {
                    mensajeEjercicio.textContent = "Primero selecciona una cabeza.";
                    return;
                }
                if (seleccion !== animal) {
                    registrarRespuesta(false);
                    mensajeEjercicio.textContent = "Estas mitades no corresponden. Inténtalo otra vez.";
                    return;
                }
                registrarRespuesta(true);
                completados.add(animal);
                [superiores, inferiores].forEach(fila => fila.querySelectorAll("button").forEach(b => {
                    if (b.dataset.animal === animal) b.disabled = true;
                }));
                const completo = document.createElement("div");
                completo.className = "animal-mitades-completo";
                ["superior", "inferior"].forEach(p => {
                    const img = document.createElement("img");
                    img.src = "../assets/images/" + animal + "-" + p + ".png";
                    img.alt = p === "superior" ? "Parte superior de " + animal : "Parte inferior de " + animal;
                    completo.appendChild(img);
                });
                const nombre = document.createElement("span");
                nombre.textContent = animal;
                completo.appendChild(nombre);
                resultados.appendChild(completo);
                seleccion = null;
                superiores.querySelectorAll("button").forEach(b => b.classList.remove("seleccionada"));
                if (completados.size === animales.length) {
                    respuestaBloqueada = true;
                    mostrarResultadoIgual(false);
                } else {
                    mensajeEjercicio.textContent = "¡Muy bien! " + completados.size + " de 4 animales unidos.";
                }
            });
            boton.dataset.animal = animal;
            return boton;
        }
        cabezas.forEach(animal => superiores.appendChild(pieza(animal, "superior")));
        cuerpos.forEach(animal => inferiores.appendChild(pieza(animal, "inferior")));
        opcionesEjercicio.append(tituloSup, superiores, tituloInf, inferiores, resultados);
    }

    function crearFiguraColor(color) {
        const imagen = document.createElement("img");
        imagen.src = imagenesColores[color];
        imagen.alt = "Figura " + nombresColores[color].toLowerCase();
        imagen.addEventListener("error", function () {
            imagen.hidden = true;
            const etiqueta = document.createElement("span");
            etiqueta.textContent = nombresColores[color];
            imagen.parentElement.appendChild(etiqueta);
        }, { once: true });
        return imagen;
    }

    function mostrarEjercicioColores() {
        detenerLectura();
        faseIgual = "ejercicio";
        respuestaBloqueada = false;
        figuraSeleccionada = null;
        colocacionesCorrectas = 0;
        const etapa = etapasInteractivas()[pasoActual];
        document.querySelector(".actividad-paso-tarjeta").hidden = true;
        document.querySelector(".actividad-paso-acciones").hidden = true;
        panelResultado.hidden = true;
        panelEjercicio.hidden = false;
        tituloEjercicio.textContent = etapa.pregunta;
        modeloEjercicio.replaceChildren();
        modeloEjercicio.hidden = true;
        opcionesEjercicio.replaceChildren();
        opcionesEjercicio.classList.remove("serie-opciones");
        modeloEjercicio.classList.remove("serie-modelo");
        opcionesEjercicio.classList.add("actividad-colores-opciones");
        opcionesEjercicio.classList.toggle("actividad-colores-clasificacion", etapa.tipo === "clasificacion");
        mensajeEjercicio.textContent = etapa.tipo === "clasificacion"
            ? "Selecciona una figura y luego su cuadro, o arrástrala hasta él."
            : "Selecciona una figura para responder.";

        if (etapa.tipo === "secuencia") {
            const secuencia = document.createElement("div");
            secuencia.className = "actividad-colores-secuencia";
            ["naranja", "azul", "verde", "naranja", "azul"].forEach(function (color) {
                const figura = crearFiguraColor(color);
                secuencia.appendChild(figura);
            });
            const interrogacion = document.createElement("span");
            interrogacion.textContent = "?";
            interrogacion.setAttribute("aria-label", "Color que falta");
            secuencia.appendChild(interrogacion);
            modeloEjercicio.appendChild(secuencia);
            modeloEjercicio.hidden = false;
        }

        if (etapa.tipo === "clasificacion") {
            const destinos = document.createElement("div");
            destinos.className = "actividad-colores-destinos";
            const origen = document.createElement("div");
            origen.className = "actividad-colores-origen";
            const cuadros = {};
            const figuras = {};
            const completarColocacion = function (color, cuadro) {
                if (!color || cuadro !== color || cuadros[cuadro].disabled) {
                    if (color && cuadro !== color) registrarRespuesta(false);
                    mensajeEjercicio.textContent = "Inténtalo otra vez. Busca el cuadro del mismo color.";
                    return;
                }
                cuadros[cuadro].replaceChildren(crearFiguraColor(color));
                cuadros[cuadro].disabled = true;
                cuadros[cuadro].classList.add("correcta");
                cuadros[cuadro].setAttribute("aria-label", "Cuadro " + nombresColores[cuadro] + " completado");
                figuras[color].hidden = true;
                figuraSeleccionada = null;
                colocacionesCorrectas++;
                mensajeEjercicio.textContent = "¡Bien! Llevas " + colocacionesCorrectas + " de " + etapa.opciones.length + " figuras.";
                if (colocacionesCorrectas === etapa.opciones.length) {
                    registrarRespuesta(true);
                    respuestaBloqueada = true;
                    mostrarResultadoIgual(false);
                }
            };
            etapa.opciones.forEach(function (color) {
                const cuadro = document.createElement("button");
                cuadro.type = "button";
                cuadro.className = "actividad-color-destino destino-" + color;
                cuadro.textContent = nombresColores[color];
                cuadro.setAttribute("aria-label", "Colocar figura en cuadro " + nombresColores[color]);
                cuadro.addEventListener("click", function () { completarColocacion(figuraSeleccionada, color); });
                cuadro.addEventListener("dragover", function (evento) { evento.preventDefault(); });
                cuadro.addEventListener("drop", function (evento) {
                    evento.preventDefault();
                    completarColocacion(evento.dataTransfer.getData("text/plain"), color);
                });
                cuadros[color] = cuadro;
                destinos.appendChild(cuadro);
            });
            etapa.opciones.forEach(function (color) {
                const boton = document.createElement("button");
                boton.type = "button";
                boton.className = "actividad-igual-opcion actividad-color-figura";
                boton.draggable = true;
                boton.setAttribute("aria-label", "Seleccionar figura " + nombresColores[color]);
                boton.appendChild(crearFiguraColor(color));
                boton.addEventListener("click", function () {
                    figuraSeleccionada = color;
                    origen.querySelectorAll("button").forEach(function (elemento) {
                        elemento.setAttribute("aria-pressed", String(elemento === boton));
                    });
                    mensajeEjercicio.textContent = "Figura " + nombresColores[color] + " seleccionada. Elige su cuadro.";
                });
                boton.addEventListener("dragstart", function (evento) {
                    evento.dataTransfer.setData("text/plain", color);
                });
                figuras[color] = boton;
                origen.appendChild(boton);
            });
            opcionesEjercicio.append(destinos, origen);
            return;
        }

        etapa.opciones.forEach(function (color, indice) {
            const boton = document.createElement("button");
            boton.type = "button";
            boton.className = "actividad-igual-opcion";
            boton.setAttribute("aria-label", "Elegir " + nombresColores[color] + ", opción " + (indice + 1));
            boton.appendChild(crearFiguraColor(color));
            boton.addEventListener("click", function () {
                if (respuestaBloqueada) return;
                if (color === etapa.correcta) {
                    registrarRespuesta(true);
                    respuestaBloqueada = true;
                    boton.classList.add("correcta");
                    mensajeEjercicio.textContent = "¡Muy bien! Respuesta correcta.";
                    mostrarResultadoIgual(false);
                } else {
                    registrarRespuesta(false);
                    boton.classList.add("incorrecta");
                    mensajeEjercicio.textContent = "Inténtalo otra vez. Puedes usar Ayuda.";
                }
            });
            opcionesEjercicio.appendChild(boton);
        });
    }

    function mostrarResultadoIgual(completada) {
        detenerLectura();
        detenerSonidosSerie();
        faseIgual = completada ? "final" : "resultado";
        panelEjercicio.hidden = true;
        document.querySelector(".actividad-paso-tarjeta").hidden = true;
        document.querySelector(".actividad-paso-acciones").hidden = true;
        panelResultado.hidden = false;
        if (!completada) {
            ConectaDemo.marcarEtapaResuelta(pasoActual + 1);
        } else {
            const intentoFinalizado = ConectaDemo.intentoActivo();
            ConectaDemo.finalizarIntento();
            if (intentoFinalizado) {
                localStorage.removeItem("conectamente_audio_intento_" + intentoFinalizado.id);
            }
            if (actividadActual.id === 1) {
                ConectaDemo.registrarDificultadCompletada(actividadActual.id, nivelActividad || 1);
            }
        }
        imagenResultado.src = actividadActual.id === 1 && nivelActividad === 3
            ? "../assets/images/etapa-completada-nivel3.png"
            : actividadActual.id === 2 ? imagenFelicitacionColores
                : actividadActual.id === 3 ? imagenFelicitacionSerie : imagenFelicitacion;
        imagenResultado.alt = completada ? "Celebración por completar la actividad" : "Ilustración de felicitación";

        const perfilFelicitacion = ConectaDemo.perfilActivo();

        const nombre = perfilFelicitacion && perfilFelicitacion.nombre
            ? String(perfilFelicitacion.nombre).trim()
            : "";

        const nombreCorto = nombre
            ? nombre.split(/\s+/)[0]
            : "";

        const mensajes = [
            "¡Muy bien" + (nombreCorto ? ", " + nombreCorto : "") +
            "! ¡Superaste el primer desafío!",

            "¡Excelente" + (nombreCorto ? ", " + nombreCorto : "") +
            "! ¡Ya completaste dos etapas!",

            "¡Felicitaciones" + (nombreCorto ? ", " + nombreCorto : "") +
            "! ¡Completaste toda la actividad!"
        ];

        const mensaje = completada
            ? mensajes[2]
            : mensajes[Math.min(pasoActual, 1)];

        tituloResultado.textContent = completada
            ? "¡Actividad completada!"
            : "¡Excelente trabajo!";

        textoResultado.textContent = mensaje + " " + (
            completada
                ? "Completaste las 3 de 3 etapas."
                : "Completaste la etapa " + (pasoActual + 1) + " de 3."
        );
        if (modalidadAudio) {
            leerTexto(mensaje);
        }

        panelDescanso.hidden = true;
        botonDescanso.hidden = false;
        botonContinuar.hidden = completada;
        botonRepetir.hidden = !completada;
        botonVolverFinal.hidden = !completada;
        botonSalir.hidden = completada;
        tituloResultado.focus();
    }

    pasoImagen.addEventListener("error", function () {
        pasoImagen.hidden = true;
        pasoError.hidden = false;
        botonReintentarImagen.hidden = false;
    });

    botonReintentarImagen.addEventListener("click", function () {
        if (!actividadActual) return;
        const pasos = etapasInteractivas() ||
            (pasosPorActividad[actividadActual.id] || [
                { texto: actividadActual.instruccion, imagen: actividadActual.imagen }
            ]);
        pasoImagen.src = pasos[pasoActual].imagen + "?reintento=" + Date.now();
        pasoImagen.hidden = false;
        pasoError.hidden = true;
        botonReintentarImagen.hidden = true;
    });

    botonEscuchar.addEventListener("click", function () {
        if (etapasInteractivas() && faseIgual === "ejercicio") {
            leerTexto(etapasInteractivas()[pasoActual].pregunta);
        } else {
            leerTexto(instruccionEjecucion.textContent);
        }
    });

    botonAyuda.addEventListener("click", function () {
        if (!etapasInteractivas() || faseIgual !== "ejercicio") return;
        const etapa = etapasInteractivas()[pasoActual];
        mensajeEjercicio.textContent = "¿Necesitas ayuda? Pide apoyo a tu familiar o docente. " + etapa.ayuda;
    });

    botonEscucharEjercicio.addEventListener("click", function () {
        if (etapasInteractivas() && faseIgual === "ejercicio") {
            detenerSonidosSerie();
            leerTexto(etapasInteractivas()[pasoActual].instruccion);
        }
    });

    botonVolverFinal.addEventListener("click", function () {
        detenerLectura();
        detenerSonidosSerie();
        ConectaDemo.limpiarActividadSeleccionada();
        actividadActual = null;
        nivelActividad = null;
        modalidadAudio = false;
        cargarActividades();
        document.getElementById("actividades-titulo").focus();
    });

    botonPasoAnterior.addEventListener("click", function () {
        if (pasoActual > 0) {
            pasoActual--;
            detenerLectura();
            mostrarPaso();
        }
    });

    botonPasoSiguiente.addEventListener("click", function () {
        if (!actividadActual) return;
        detenerLectura();
        if (actividadActual.id === 1) {
            mostrarEjercicioIgual();
            return;
        }
        if (actividadActual.id === 2) {
            mostrarEjercicioColores();
            return;
        }
        if (actividadActual.id === 3) {
            mostrarEjercicioSerie();
            return;
        }
        const pasos = pasosPorActividad[actividadActual.id] || [
            { texto: actividadActual.instruccion, imagen: actividadActual.imagen }
        ];
        if (pasoActual < pasos.length - 1) {
            pasoActual++;
            mostrarPaso();
        } else {
            pasoFinal.textContent = "¡Instrucciones completadas! El ejercicio interactivo de esta actividad está pendiente.";
            pasoFinal.hidden = false;
            botonPasoSiguiente.hidden = true;
        }
    });

    botonDescanso.addEventListener("click", function () {
        detenerLectura();
        detenerSonidosSerie();
        panelResultado.hidden = true;
        panelEjercicio.hidden = true;
        panelDescanso.hidden = false;
        tituloDescanso.focus();
    });

    botonReanudar.addEventListener("click", function () {
        panelDescanso.hidden = true;
        panelResultado.hidden = false;
        tituloResultado.focus();
    });

    botonContinuar.addEventListener("click", function () {
        if (!etapasInteractivas()) return;
        if (pasoActual < etapasInteractivas().length - 1) {
            pasoActual++;
            mostrarPaso();
        } else {
            mostrarResultadoIgual(true);
        }
    });

    botonRepetir.addEventListener("click", function () {
        if (!etapasInteractivas()) return;
        pasoActual = 0;
        mostrarPaso();
    });

    /* HU-12: INICIAR ACTIVIDAD SELECCIONADA */
    botonIniciar.addEventListener("click", abrirPersonalizacion);

    document.getElementById("actividad-confirmacion-iniciar").addEventListener("click", function () {
        if (!actividadActual) {
            return;
        }

        const seleccion = ConectaDemo.actividadSeleccionada();

        if (!seleccion ||
            seleccion.actividadId !== actividadActual.id) {
            estadoSeleccion.textContent =
                "Primero debes seleccionar esta actividad.";
            return;
        }

        const perfil = ConectaDemo.perfilActivo();

        if (!perfil) {
            window.location.hash = "#perfiles";
            return;
        }

        // Respetar intentos existentes antes de crear otro identificador.
        if (reanudarActividad(actividadActual)) return;
        const nivelRegistro = actividadActual.id === 1 ?
            (nivelActividad || actividadActual.nivel) : 1;
        ConectaDemo.iniciarActividad(actividadActual.id);
        const intento = ConectaDemo.registrarInicioIntento(
            actividadActual.id, actividadActual.nombre, nivelRegistro
        );
        localStorage.setItem("conectamente_audio_intento_" + intento.id, String(modalidadAudio));
        mostrarEjecucion(actividadActual, intento);
        return;

        ocultarEstados();

        tituloEjecucion.textContent = actividadActual.nombre;
        perfilEjecucion.textContent =
            "Actividad de: " + perfil.nombre;
        nivelEjecucion.textContent =
            "Nivel de dificultad: " + (nivelActividad || actividadActual.nivel);
        pasoActual = 0;
        botonPasoSiguiente.hidden = false;

        mostrarPaso();

        botonSalir.hidden = false;
        ejecucion.hidden = false;
        tituloEjecucion.focus();
    });

    /* HU-12: REGRESAR SIN COMPLETAR LA ACTIVIDAD */
    botonSalir.addEventListener("click", function () {
        detenerLectura();
        detenerSonidosSerie();
        ConectaDemo.pausarIntento();
        panelDescanso.hidden = true;
        pasoActual = 0;
        ConectaDemo.limpiarActividadSeleccionada();
        actividadActual = null;
        nivelActividad = null;
        modalidadAudio = false;
        cargarActividades();

        const encabezado = document.getElementById("actividades-titulo");
        encabezado.focus();
    });

    botonReintentar.addEventListener("click", cargarActividades);
    botonVolver.addEventListener("click", function () {
        ocultarEstados();
        actividadActual = null;

        if (actividadesMostradas.length > 0) {
            catalogoContenedor.hidden = false;
        }

        if (botonAnterior) {
            botonAnterior.focus();
        }
    });


    // HU-09 CA03: al entrar de nuevo, refrescar la selección actual.
    window.addEventListener("hashchange", function () {
        // Puente desde la ficha familiar: abrir la actividad exacta, no la primera del catálogo.
        function abrirActividadDesdeAcompanamiento() {
            const solicitud = sessionStorage.getItem("conecta_abrir_asignacion");
            if (solicitud) {
                sessionStorage.removeItem("conecta_abrir_asignacion");
                let asignacion;
                try { asignacion = JSON.parse(solicitud); } catch (_) { return; }
                const perfil = ConectaDemo.perfilActivo();
                const cuenta = ConectaDemo.cuentaActual();
                const vigente = ConectaDemo.obtenerAsignaciones().some(a =>
                    String(a.id) === String(asignacion.id) &&
                    String(a.perfilId) === String(perfil?.id) &&
                    String(a.cuentaId) === String(cuenta?.id) &&
                    Number(a.actividadId) === Number(asignacion.actividadId) &&
                    Number(a.nivel) === Number(asignacion.nivel));
                if (!vigente) return;
                const actividad = catalogo.find(a => a.id === Number(asignacion.actividadId));
                if (!actividad) return;
                asignacionEnApertura = asignacion;
                mostrarDetalle(actividad);
                if (!botonSeleccionar.hidden) botonSeleccionar.click();
                return;
            }
            const id = Number(sessionStorage.getItem("conecta_abrir_actividad"));
            if (!id) return;
            const actividad = actividadesMostradas.find(a => a.id === id);
            if (!actividad) {
                sessionStorage.removeItem("conecta_abrir_actividad");
                ocultarEstados();
                error.hidden = false;
                error.textContent = "La actividad seleccionada no está disponible con el nivel y las preferencias actuales del perfil.";
                return;
            }
            sessionStorage.removeItem("conecta_abrir_actividad");
            mostrarDetalle(actividad);
            // Si existe un intento pausado, mantenerlo disponible en la ficha.
            // Seleccionar mediante el flujo existente para conservar controles y registros.
            if (!botonSeleccionar.hidden) botonSeleccionar.click();
        }
        if (window.location.hash !== "#actividades" && !ejecucion.hidden) {
            ConectaDemo.pausarIntento();
            detenerLectura(); detenerSonidosSerie();
        }
        if (window.location.hash === "#actividades") {
            cargarActividades();
            try { abrirActividadDesdeAcompanamiento(); }
            catch (fallo) {
                console.error("Acompañamiento: no se pudo abrir la actividad", fallo);
                ocultarEstados();
                error.hidden = false;
                error.textContent = "No se pudo abrir la actividad seleccionada. Revisa la consola (F12) y vuelve a intentarlo.";
            }
        }
    });

    // Un intento en curso que sobrevivió a una recarga se puede recuperar.
    const activoAlCargar = ConectaDemo.intentoActivo();
    if (activoAlCargar && activoAlCargar.estado === "en_curso") {
        ConectaDemo.pausarIntento();
    }
    if (window.location.hash === "#actividades") cargarActividades();
});
