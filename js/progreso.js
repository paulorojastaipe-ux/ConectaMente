
/* CONECTAMENTE: PROGRESO E HISTORIAL */

document.addEventListener("DOMContentLoaded", function () {
    const titulo = document.getElementById("progreso-titulo");
    const subtitulo = document.getElementById("progreso-subtitulo");
    const completadas = document.getElementById("progreso-completadas");
    const nivel = document.getElementById("progreso-nivel");
    const dias = document.getElementById("progreso-dias");
    const grafica = document.getElementById("progreso-visualizacion");
    const lista = document.getElementById("historial-lista");
    const detalle = document.getElementById("historial-detalle");

    if (!titulo || !grafica || !lista || !detalle) return;

    function fechaValida(valor) {
        const fecha = valor ? new Date(valor) : null;
        return fecha && !Number.isNaN(fecha.getTime())
            ? fecha
            : null;
    }

    function formatoFecha(valor) {
        const fecha = fechaValida(valor);
        return fecha
            ? fecha.toLocaleDateString("es-PE", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric"
            })
            : "Sin fecha";
    }

    function obtenerDatos() {
        const perfil = ConectaDemo.perfilActivo();
        const configuracion = ConectaDemo.configuracionActual();

        const historial = perfil
            ? ConectaDemo.historialPerfilActivo()
            : [];

        return {
            perfil,
            configuracion,
            historial: Array.isArray(historial) ? historial : []
        };
    }

    function crearElemento(etiqueta, clase, contenido) {
        const elemento = document.createElement(etiqueta);
        if (clase) elemento.className = clase;
        if (contenido !== undefined) {
            elemento.textContent = String(contenido);
        }
        return elemento;
    }

    function fechaDia(valor) {
        const fecha = fechaValida(valor);
        if (!fecha) return null;

        return [
            fecha.getFullYear(),
            String(fecha.getMonth() + 1).padStart(2, "0"),
            String(fecha.getDate()).padStart(2, "0")
        ].join("-");
    }

    function mostrarGrafica(historial) {
        grafica.replaceChildren();

        const finalizadas = historial.filter(function (intento) {
            return intento.estado === "completada" &&
                fechaValida(intento.fechaFinalizacion);
        });

        if (finalizadas.length === 0) {
            grafica.appendChild(crearElemento(
                "p", "progreso-sin-datos",
                "Aún no hay actividades completadas para mostrar."
            ));
            return;
        }

        const conteos = {};

        finalizadas.forEach(function (intento) {
            const dia = fechaDia(intento.fechaFinalizacion);
            conteos[dia] = (conteos[dia] || 0) + 1;
        });

        const fechas = Object.keys(conteos).sort();
        let acumulado = 0;

        const valores = fechas.map(function (fecha) {
            acumulado += conteos[fecha];
            return acumulado;
        });

        const ancho = 640;
        const alto = 190;
        const margen = 28;
        const maximo = Math.max(...valores, 1);

        const puntos = valores.map(function (valor, indice) {
            const x = fechas.length === 1
                ? ancho / 2
                : margen + indice *
                (ancho - 2 * margen) / (fechas.length - 1);

            const y = alto - margen -
                (valor / maximo) * (alto - 2 * margen);

            return { x, y, valor, fecha: fechas[indice] };
        });

        const svgNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNS, "svg");

        svg.setAttribute("viewBox", "0 0 640 190");
        svg.setAttribute("role", "img");
        svg.setAttribute("aria-label",
            "Evolución de actividades completadas: " +
            acumulado + " intentos en " + fechas.length + " días");

        [45, 85, 125, 165].forEach(function (y) {
            const linea = document.createElementNS(svgNS, "line");
            linea.setAttribute("x1", margen);
            linea.setAttribute("x2", ancho - margen);
            linea.setAttribute("y1", y);
            linea.setAttribute("y2", y);
            linea.setAttribute("stroke", "#DCE5F3");
            svg.appendChild(linea);
        });

        const trayectoria = document.createElementNS(svgNS, "polyline");
        trayectoria.setAttribute("points",
            puntos.map(p => p.x + "," + p.y).join(" "));
        trayectoria.setAttribute("fill", "none");
        trayectoria.setAttribute("stroke", "#2457C6");
        trayectoria.setAttribute("stroke-width", "3");
        trayectoria.setAttribute("stroke-linecap", "round");
        trayectoria.setAttribute("stroke-linejoin", "round");
        svg.appendChild(trayectoria);

        puntos.forEach(function (punto) {
            const circulo = document.createElementNS(svgNS, "circle");
            circulo.setAttribute("cx", punto.x);
            circulo.setAttribute("cy", punto.y);
            circulo.setAttribute("r", "5");
            circulo.setAttribute("fill", "#2457C6");

            const descripcion = document.createElementNS(svgNS, "title");
            descripcion.textContent =
                punto.fecha + ": " + punto.valor +
                " actividades completadas acumuladas";

            circulo.appendChild(descripcion);
            svg.appendChild(circulo);
        });

        grafica.appendChild(svg);
        grafica.appendChild(crearElemento(
            "p", "progreso-grafica-nota",
            "Actividades completadas acumuladas por fecha · " +
            fechas.length + " día(s) con finalizaciones"
        ));
    }

    function mostrarResumen() {
        const { perfil, configuracion, historial } = obtenerDatos();

        if (!perfil) return;

        titulo.textContent = "Progreso de " + perfil.nombre;
        subtitulo.textContent =
            "Seguimiento de las actividades y avances de " +
            perfil.nombre + ".";

        completadas.textContent = historial.filter(function (intento) {
            return intento.estado === "completada";
        }).length;

        nivel.textContent = configuracion && configuracion.nivel
            ? configuracion.nivel
            : "—";

        const diasPractica = new Set(
            historial
                .map(i => fechaDia(i.fechaInicio))
                .filter(Boolean)
        );

        dias.textContent = diasPractica.size;

        mostrarGrafica(historial);
    }

    function mostrarDetalle(intento) {
        detalle.replaceChildren();

        detalle.appendChild(crearElemento(
            "h3", "historial-detalle-titulo",
            intento.actividadNombre || "Actividad"
        ));

        const datos = [
            ["Fecha de inicio", formatoFecha(intento.fechaInicio)],
            ["Dificultad", intento.nivel ?? "No registrada"],
            ["Estado", intento.estado || "Sin estado"],
            ["Etapas completadas",
                (intento.etapasCompletadas || 0) +
                " de " + (intento.totalEtapas || 3)],
            ["Fecha de finalización",
                formatoFecha(intento.fechaFinalizacion)]
        ];

        datos.forEach(function ([etiqueta, valor]) {
            const fila = crearElemento("div", "historial-dato");
            fila.appendChild(crearElemento("span", "", etiqueta));
            fila.appendChild(crearElemento("strong", "", valor));
            detalle.appendChild(fila);
        });

        const respuestas = intento.respuestasPorEtapa;
        if (!Array.isArray(respuestas) || respuestas.length !== 3) {
            detalle.appendChild(crearElemento(
                "p", "historial-nota",
                "Este intento es anterior al registro de respuestas por etapa. " +
                "No hay datos de aciertos ni reintentos disponibles."
            ));
            return;
        }

        detalle.appendChild(crearElemento(
            "h4", "historial-etapas-titulo", "Desempeño por etapa"
        ));
        respuestas.forEach(function (etapa, indice) {
            const fila = crearElemento("div", "historial-dato historial-etapa");
            const estado = etapa.resuelta ? "Resuelta" : "Pendiente";
            fila.appendChild(crearElemento("span", "",
                "Etapa " + (indice + 1) + " · " + estado));
            fila.appendChild(crearElemento("strong", "",
                "Correctas: " + (Number(etapa.correctas) || 0) +
                " · Reintentos: " + (Number(etapa.reintentos) || 0)));
            detalle.appendChild(fila);
        });
        detalle.appendChild(crearElemento(
            "p", "historial-nota",
            "Los reintentos representan respuestas incorrectas registradas. " +
            "Los ejercicios de selección múltiple pueden requerir varios aciertos por etapa."
        ));
    }

    // HU-34: resumen compacto en Historial, sin modificar la vista Progreso.
    let resumenVisible = false;
    const movilHistorial = window.matchMedia("(max-width: 900px)");
    let vistaMovilHistorial = "lista";

    function mostrarVistaMovilHistorial(vista) {
        vistaMovilHistorial = vista;
        const seccion = document.getElementById("historial");
        if (!seccion) return;
        seccion.dataset.vistaMovil = vista;
        const regreso = document.getElementById("historial-regresar-movil");
        if (regreso) regreso.hidden = !movilHistorial.matches || vista === "lista";
        const botonResumen = document.getElementById("historial-resumen-boton");
        if (botonResumen && movilHistorial.matches) {
            botonResumen.hidden = vista !== "lista";
        } else if (botonResumen) {
            botonResumen.hidden = false;
        }
        if (movilHistorial.matches && window.location.hash === "#historial") {
            seccion.scrollIntoView({ block: "start" });
        }
    }

    function prepararRegresoMovil() {
        const seccion = document.getElementById("historial");
        if (!seccion || document.getElementById("historial-regresar-movil")) return;
        const boton = crearElemento("button", "historial-regresar-movil", "← Volver");
        boton.id = "historial-regresar-movil";
        boton.type = "button";
        boton.hidden = true;
        boton.addEventListener("click", function () {
            if (vistaMovilHistorial === "resumen") {
                resumenVisible = false;
                const panel = document.getElementById("historial-resumen-panel");
                if (panel) panel.hidden = true;
                const resumenBoton = document.getElementById("historial-resumen-boton");
                if (resumenBoton) {
                    resumenBoton.textContent = "Ver resumen";
                    resumenBoton.setAttribute("aria-expanded", "false");
                }
            }
            mostrarVistaMovilHistorial("lista");
        });
        seccion.insertBefore(boton, seccion.firstChild);
    }
    movilHistorial.addEventListener("change", function () {
        mostrarVistaMovilHistorial("lista");
    });

    function prepararResumenHistorial() {
        const seccion = document.getElementById("historial");
        if (!seccion) return null;
        const encabezado = seccion.querySelector("h2");
        const distribucion = seccion.querySelector(".historial-distribucion");
        if (!encabezado || !distribucion) return null;

        let contenedor = document.getElementById("historial-resumen-controles");
        if (!contenedor) {
            contenedor = crearElemento("div", "historial-resumen-encabezado");
            contenedor.id = "historial-resumen-controles";
            encabezado.parentNode.insertBefore(contenedor, encabezado);
            contenedor.appendChild(encabezado);

            const boton = crearElemento("button", "historial-resumen-boton", "Ver resumen");
            boton.type = "button";
            boton.id = "historial-resumen-boton";
            boton.setAttribute("aria-expanded", "false");
            boton.setAttribute("aria-controls", "historial-resumen-panel");
            boton.addEventListener("click", function () {
                resumenVisible = !resumenVisible;
                const panel = document.getElementById("historial-resumen-panel");
                if (panel) panel.hidden = !resumenVisible;
                boton.textContent = resumenVisible ? "Ocultar resumen" : "Ver resumen";
                boton.setAttribute("aria-expanded", String(resumenVisible));
                if (resumenVisible) actualizarResumenHistorial();
                if (movilHistorial.matches) {
                    mostrarVistaMovilHistorial(resumenVisible ? "resumen" : "lista");
                }
            });
            contenedor.appendChild(boton);
        }

        let panel = document.getElementById("historial-resumen-panel");
        if (!panel) {
            panel = crearElemento("section", "historial-resumen-panel");
            panel.id = "historial-resumen-panel";
            panel.setAttribute("aria-label", "Resumen del progreso individual");
            panel.hidden = true;
            distribucion.parentNode.insertBefore(panel, distribucion);
        }
        if (!document.getElementById("historial-resumen-estilos")) {
            const estilos = document.createElement("style");
            estilos.id = "historial-resumen-estilos";
            estilos.textContent = `
                .historial-resumen-encabezado { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; margin-bottom:18px; }
                .historial-resumen-encabezado h2 { margin:0; }
                .historial-resumen-boton { font:inherit; font-size:14px; font-weight:600; background:#fff; color:#2457C6; border:1.5px solid #2457C6; border-radius:10px; padding:10px 16px; cursor:pointer; }
                .historial-resumen-boton:hover { background:#EAF0FD; }
                .historial-resumen-boton:focus-visible { outline:3px solid #2457C6; outline-offset:3px; }
                .historial-resumen-panel { background:#fff; border:1px solid #DCE5F3; border-radius:14px; padding:18px; margin-bottom:18px; }
                .historial-resumen-panel[hidden] { display:none !important; }
                .historial-resumen-panel h3 { font-size:16px; color:#1F2A44; margin:0 0 12px; }
                .historial-resumen-metricas { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px; }
                .historial-resumen-metrica { border:1px solid #DCE5F3; border-radius:10px; background:#F6F9FF; padding:12px; min-width:0; }
                .historial-resumen-metrica strong { display:block; color:#2457C6; font-size:26px; line-height:1.3; }
                .historial-resumen-metrica span { display:block; font-size:12px; color:#4A5568; }
                .historial-resumen-nota { margin:12px 0 0; color:#4A5568; font-size:12px; }
                @media(max-width:600px) { .historial-resumen-metricas { grid-template-columns:1fr; } }
            `;
            document.head.appendChild(estilos);
        }
        return panel;
    }

    function actualizarResumenHistorial() {
        const panel = prepararResumenHistorial();
        if (!panel) return;
        const { perfil, historial } = obtenerDatos();
        panel.replaceChildren();
        if (!perfil) return;

        // El identificador de intento evita contar dos veces una finalización.
        const ids = new Set();
        const finalizados = historial.filter(function (intento) {
            if (intento.estado !== "completada" || intento.id == null) return false;
            const id = String(intento.id);
            if (ids.has(id)) return false;
            ids.add(id);
            return true;
        });
        const actividades = new Set(finalizados
            .map(i => i.actividadId)
            .filter(id => id !== undefined && id !== null));
        // En los registros actuales, «nivel» representa la dificultad practicada.
        const niveles = new Set(historial
            .map(i => i.nivel)
            .filter(n => n !== undefined && n !== null && n !== ""));

        panel.appendChild(crearElemento("h3", "", "Resumen del progreso de " + perfil.nombre));
        const metricas = crearElemento("div", "historial-resumen-metricas");
        [
            ["Actividades distintas completadas", actividades.size],
            ["Intentos finalizados", finalizados.length],
            ["Niveles practicados", niveles.size]
        ].forEach(function ([etiqueta, cantidad]) {
            const tarjeta = crearElemento("div", "historial-resumen-metrica");
            tarjeta.appendChild(crearElemento("strong", "", cantidad));
            tarjeta.appendChild(crearElemento("span", "", etiqueta));
            metricas.appendChild(tarjeta);
        });
        panel.appendChild(metricas);
        panel.appendChild(crearElemento("p", "historial-resumen-nota",
            historial.length === 0
                ? "Aún no hay progreso registrado para este perfil."
                : "Los niveles practicados corresponden a las dificultades registradas en las actividades."
        ));
    }

    function mostrarHistorial() {
        const { perfil, historial } = obtenerDatos();
        lista.replaceChildren();
        detalle.replaceChildren();

        if (!perfil) return;

        prepararResumenHistorial();
        prepararRegresoMovil();
        if (resumenVisible) actualizarResumenHistorial();
        if (movilHistorial.matches) mostrarVistaMovilHistorial("lista");

        const encabezado = document.querySelector("#historial h2");
        if (encabezado) {
            encabezado.textContent = "Historial de " + perfil.nombre;
        }

        if (historial.length === 0) {
            lista.appendChild(crearElemento(
                "p", "historial-vacio",
                "Todavía no hay intentos registrados."
            ));
            detalle.appendChild(crearElemento(
                "p", "",
                "Las actividades aparecerán aquí cuando se realicen."
            ));
            return;
        }

        const ordenados = [...historial].sort(function (a, b) {
            return new Date(b.fechaInicio || 0) -
                new Date(a.fechaInicio || 0);
        });

        ordenados.forEach(function (intento, indice) {
            const boton = crearElemento(
                "button", "historial-item"
            );
            boton.type = "button";

            const nombre = crearElemento(
                "strong", "", intento.actividadNombre || "Actividad"
            );

            const informacion = crearElemento(
                "span", "historial-item-fecha",
                formatoFecha(intento.fechaInicio) +
                " · Dificultad " + (intento.nivel ?? "—")
            );

            const estado = crearElemento(
                "span",
                "historial-estado historial-estado-" + intento.estado,
                intento.estado === "completada"
                    ? "Completada"
                    : intento.estado === "pausada"
                        ? "Pausada"
                        : "En curso"
            );

            boton.append(nombre, informacion, estado);

            boton.addEventListener("click", function () {
                lista.querySelectorAll(".historial-item").forEach(
                    item => item.classList.remove("historial-item-activo")
                );
                boton.classList.add("historial-item-activo");
                mostrarDetalle(intento);
                if (movilHistorial.matches) mostrarVistaMovilHistorial("detalle");
            });

            lista.appendChild(boton);

            if (indice === 0) {
                boton.classList.add("historial-item-activo");
                mostrarDetalle(intento);
            }
        });
    }

    function actualizarProgreso() {
        if (window.location.hash === "#progreso") {
            mostrarResumen();
        } else if (window.location.hash === "#historial") {
            mostrarHistorial();
        }
    }

    window.addEventListener("hashchange", actualizarProgreso);
    actualizarProgreso();
});
