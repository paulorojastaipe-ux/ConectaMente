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
    const botonVolverFinal = document.getElementById("actividad-igual-volver");
    const panelResultado = document.getElementById("actividad-igual-resultado");
    const tituloResultado = document.getElementById("actividad-igual-resultado-titulo");
    const textoResultado = document.getElementById("actividad-igual-resultado-texto");
    const botonContinuar = document.getElementById("actividad-igual-continuar");
    const botonRepetir = document.getElementById("actividad-igual-repetir");

    let actividadActual = null;

    /* HU-13 Y HU-14: INSTRUCCIONES POR ETAPAS */

    let pasoActual = 0;
    let faseIgual = "instruccion";
    let respuestaBloqueada = false;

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

        estadoSeleccion.textContent = estaSeleccionada
            ? "Esta actividad está seleccionada y pendiente de inicio."
            : "Selecciona esta actividad para poder iniciarla.";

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

    /* Comprueba estos nombres con los archivos exportados en assets/images. */
    const imagenModeloGato = "../assets/images/gato-etapa1.png";
    const imagenFelicitacion = "../assets/images/etapa-completada.png";

    const imagenesAnimales = {
        gato: "../assets/images/animal-gato.png",
        perro: "../assets/images/animal-perro.png",
        conejo: "../assets/images/animal-conejo.png"
    };

    function detenerLectura() {
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }

    function leerTexto(texto) {
        if (!("speechSynthesis" in window)) {
            pasoFinal.textContent = "La lectura en voz alta no está disponible en este navegador.";
            pasoFinal.hidden = false;
            return;
        }
        detenerLectura();
        const voz = new SpeechSynthesisUtterance(texto);
        voz.lang = "es-PE";
        voz.rate = 0.9;
        window.speechSynthesis.speak(voz);
    }

    function ocultarPanelesIgual() {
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
        ocultarPanelesIgual();
        faseIgual = "instruccion";
        const esIgual = actividadActual.id === 1;
        const pasos = esIgual ? etapasIgual : (pasosPorActividad[actividadActual.id] || [
            { texto: actividadActual.instruccion, imagen: actividadActual.imagen }
        ]);
        const paso = pasos[pasoActual];
        actualizarIndicadores(pasos.length);
        instruccionEjecucion.textContent = esIgual ? paso.instruccion : paso.texto;
        pasoError.hidden = true;
        botonReintentarImagen.hidden = true;
        pasoImagen.hidden = false;
        pasoImagen.src = paso.imagen;
        botonPasoAnterior.hidden = esIgual || pasoActual === 0;
        botonPasoSiguiente.hidden = false;
        botonPasoSiguiente.textContent = esIgual ? "Comenzar" :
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
        const etapa = etapasIgual[pasoActual];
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
        etapa.opciones.forEach(function (animal, indice) {
            const boton = document.createElement("button");
            boton.type = "button";
            boton.className = "actividad-igual-opcion";
            boton.setAttribute("aria-label", "Elegir " + animal + ", opción " + (indice + 1));
            boton.appendChild(crearImagenAnimal(animal));
            boton.addEventListener("click", function () {
                if (respuestaBloqueada) return;
                if (animal === etapa.correcta) {
                    respuestaBloqueada = true;
                    boton.classList.add("correcta");
                    mensajeEjercicio.textContent = "¡Muy bien! Respuesta correcta.";
                    opcionesEjercicio.querySelectorAll("button").forEach(function (opcion) {
                        opcion.disabled = true;
                    });
                    mostrarResultadoIgual(false);
                } else {
                    boton.classList.add("incorrecta");
                    mensajeEjercicio.textContent = "Inténtalo otra vez. Puedes usar Ayuda.";
                }
            });
            opcionesEjercicio.appendChild(boton);
        });
    }

    function mostrarResultadoIgual(completada) {
        detenerLectura();
        faseIgual = completada ? "final" : "resultado";
        panelEjercicio.hidden = true;
        document.querySelector(".actividad-paso-tarjeta").hidden = true;
        document.querySelector(".actividad-paso-acciones").hidden = true;
        panelResultado.hidden = false;
        imagenResultado.src = imagenFelicitacion;
        imagenResultado.alt = completada ? "Celebración por completar la actividad" : "Ilustración de felicitación";
        tituloResultado.textContent = completada ? "¡Actividad completada!" : "¡Excelente trabajo!";
        textoResultado.textContent = completada ? "Completaste las 3 de 3 etapas." :
            "Completaste la etapa " + (pasoActual + 1) + " de 3.";
        botonContinuar.hidden = completada;
        botonRepetir.hidden = !completada;
        botonVolverFinal.hidden = !completada;
        tituloResultado.focus();
    }

    pasoImagen.addEventListener("error", function () {
        pasoImagen.hidden = true;
        pasoError.hidden = false;
        botonReintentarImagen.hidden = false;
    });

    botonReintentarImagen.addEventListener("click", function () {
        if (!actividadActual) return;
        const pasos = actividadActual.id === 1 ? etapasIgual :
            (pasosPorActividad[actividadActual.id] || [
                { texto: actividadActual.instruccion, imagen: actividadActual.imagen }
            ]);
        pasoImagen.src = pasos[pasoActual].imagen + "?reintento=" + Date.now();
        pasoImagen.hidden = false;
        pasoError.hidden = true;
        botonReintentarImagen.hidden = true;
    });

    botonEscuchar.addEventListener("click", function () {
        if (actividadActual?.id === 1 && faseIgual === "ejercicio") {
            leerTexto(etapasIgual[pasoActual].pregunta);
        } else {
            leerTexto(instruccionEjecucion.textContent);
        }
    });

    botonAyuda.addEventListener("click", function () {
        if (actividadActual?.id !== 1 || faseIgual !== "ejercicio") return;
        mensajeEjercicio.textContent = "¿Necesitas ayuda? Pide apoyo a tu familiar o docente para continuar.";
    });

    botonEscucharEjercicio.addEventListener("click", function () {
        if (actividadActual?.id === 1 && faseIgual === "ejercicio") {
            leerTexto(etapasIgual[pasoActual].instruccion);
        }
    });

    botonVolverFinal.addEventListener("click", function () {
        detenerLectura();
        ConectaDemo.limpiarActividadSeleccionada();
        actividadActual = null;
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

    botonContinuar.addEventListener("click", function () {
        if (actividadActual?.id !== 1) return;
        if (pasoActual < etapasIgual.length - 1) {
            pasoActual++;
            mostrarPaso();
        } else {
            mostrarResultadoIgual(true);
        }
    });

    botonRepetir.addEventListener("click", function () {
        if (actividadActual?.id !== 1) return;
        pasoActual = 0;
        mostrarPaso();
    });

    /* HU-12: INICIAR ACTIVIDAD SELECCIONADA */
    botonIniciar.addEventListener("click", function () {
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

        ConectaDemo.iniciarActividad(actividadActual.id);

        ocultarEstados();

        tituloEjecucion.textContent = actividadActual.nombre;
        perfilEjecucion.textContent =
            "Actividad de: " + perfil.nombre;
        nivelEjecucion.textContent =
            "Nivel de dificultad: " + actividadActual.nivel;
        pasoActual = 0;
        botonPasoSiguiente.hidden = false;

        mostrarPaso();

        ejecucion.hidden = false;
        tituloEjecucion.focus();
    });

    /* HU-12: REGRESAR SIN COMPLETAR LA ACTIVIDAD */
    botonSalir.addEventListener("click", function () {
        detenerLectura();
        pasoActual = 0;
        ConectaDemo.limpiarActividadSeleccionada();
        actividadActual = null;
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
        if (window.location.hash === "#actividades") cargarActividades();
    });

    if (window.location.hash === "#actividades") cargarActividades();
});
