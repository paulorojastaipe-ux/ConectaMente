/* HU-42: Vista y confirmación de vinculación familiar */
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("vincular-formulario");
    const codigo = document.getElementById("vincular-codigo");
    const error = document.getElementById("vincular-error");
    const confirmacion = document.getElementById("vincular-confirmacion");
    const datosAula = document.getElementById("vincular-aula-datos");
    let pendiente = null;
    function mostrarError(mensaje) {
        error.textContent = mensaje; error.hidden = !mensaje;
        codigo.setAttribute("aria-invalid", mensaje ? "true" : "false");
    }
    function reiniciar() {
        pendiente = null; form.hidden = false; confirmacion.hidden = true;
        codigo.value = ""; mostrarError("");
    }
    function elemento(texto, detalle, enlace, actividadId) {
        const fila = document.createElement("div"); fila.className = "acompanamiento-item";
        const cuerpo = document.createElement("div");
        const titulo = document.createElement("strong"); titulo.textContent = texto;
        cuerpo.append(titulo);
        if (detalle) { const small = document.createElement("small"); small.textContent = detalle; cuerpo.append(small); }
        fila.append(cuerpo);
        if (enlace) { const a = document.createElement("a"); a.href = "#acompanamiento-actividad"; a.textContent = "Seleccionar"; a.addEventListener("click", function () { sessionStorage.setItem("conecta_ficha_actividad", String(actividadId)); }); fila.append(a); }
        return fila;
    }
    function actualizar() {
        if (location.hash !== "#acompanamiento" && location.hash !== "#vincular-aula") return;
        const perfil = ConectaDemo.perfilActivo();
        if (!perfil) return;
        document.getElementById("acompanamiento-titulo").textContent = "Acompañar a " + perfil.nombre;
        document.getElementById("acompanamiento-perfil").textContent = perfil.nombre + " · Nivel " + (ConectaDemo.configuracionActual()?.nivel || 1);
        const reforzar = document.getElementById("acompanamiento-reforzar");
        const hogar = document.getElementById("acompanamiento-hogar");
        reforzar.replaceChildren(); hogar.replaceChildren();
        // Usar las mismas restricciones de nivel y preferencias que HU-09.
        const catalogo = [
            { id: 1, nombre: "Encuentra el igual", nivel: 1, preferencias: ["imagenes", "juegos"] },
            { id: 2, nombre: "Ordena los colores", nivel: 2, preferencias: ["imagenes", "juegos"] },
            { id: 3, nombre: "Recuerda la serie", nivel: 3, preferencias: ["imagenes", "juegos"] }
        ];
        const config = ConectaDemo.configuracionActual();
        const preferencias = Array.isArray(config?.preferencias) ? config.preferencias : [];
        const compatibles = catalogo.filter(a =>
            a.nivel === Number(config?.nivel) &&
            a.preferencias.some(p => preferencias.includes(p))
        );
        const registros = ConectaDemo.historialPerfilActivo() || [];
        const intentosUnicos = new Map();
        registros.forEach(i => { if (i && i.id != null) intentosUnicos.set(String(i.id), i); });
        const recomendaciones = compatibles.map(a => {
            const reintentos = [...intentosUnicos.values()]
                .filter(i => String(i.actividadId) === String(a.id))
                .reduce((total, i) => total + (Array.isArray(i.respuestasPorEtapa)
                    ? i.respuestasPorEtapa.reduce((s, e) => s + (Number(e?.reintentos) || 0), 0) : 0), 0);
            return { ...a, reintentos };
        }).filter(a => a.reintentos > 0).sort((a, b) => b.reintentos - a.reintentos);
        if (recomendaciones.length) {
            recomendaciones.forEach(a => reforzar.append(elemento(
                a.nombre, "Nivel " + a.nivel + " · " + a.reintentos + " reintento(s) registrados", true, a.id
            )));
        } else {
            reforzar.append(elemento(
                "Sin recomendaciones por reforzar",
                !config || !preferencias.length
                    ? "Configura el nivel y las preferencias del perfil para ver actividades compatibles."
                    : "No hay actividades compatibles con reintentos registrados. Puedes explorar las actividades disponibles.",
                false
            ));
        }
        const cuentaFamiliar = ConectaDemo.cuentaActual();
        const asignaciones = ConectaDemo.obtenerAsignaciones().filter(a =>
            a.cuentaId === cuentaFamiliar?.id && a.perfilId === perfil.id &&
            ConectaDemo.vinculosPerfilActivo().some(v => v.aulaId === a.aulaId && v.docenteId === a.docenteId));
        if (asignaciones.length) {
            const limiteVisible = 5;
            const filasHogar = [];
            asignaciones.slice().reverse().forEach(a => {
                const fila = elemento(
                    ({ 1: "Encuentra el igual", 2: "Ordena los colores", 3: "Recuerda la serie" })[a.actividadId],
                    "Nivel " + a.nivel + " · " + ConectaDemo.estadoAsignacion(a), false
                );
                const boton = document.createElement("button");
                boton.type = "button";
                boton.className = "acompanamiento-realizar";
                const estado = ConectaDemo.estadoAsignacion(a);
                boton.textContent = estado === "Completado" ? "✓ Completada" : estado === "En curso" ? "Reanudar actividad" : "Realizar actividad";
                if (estado === "Completado") {
                    boton.disabled = true;
                    boton.setAttribute("aria-label", "Actividad completada: " + (({ 1: "Encuentra el igual", 2: "Ordena los colores", 3: "Recuerda la serie" })[a.actividadId] || "Actividad"));
                }
                boton.addEventListener("click", function () {
                    sessionStorage.setItem("conecta_abrir_asignacion", JSON.stringify({
                        id: a.id, actividadId: a.actividadId, nivel: a.nivel,
                        cuentaId: a.cuentaId, perfilId: a.perfilId
                    }));
                    location.hash = "#actividades";
                });
                fila.append(boton);
                hogar.append(fila);
                filasHogar.push(fila);
            });
            if (filasHogar.length > limiteVisible) {
                let expandido = false;
                const botonVerMas = document.createElement("button");
                botonVerMas.type = "button";
                botonVerMas.className = "btn acompanamiento-boton";
                botonVerMas.style.justifySelf = "center";
                botonVerMas.style.marginTop = "8px";
                botonVerMas.setAttribute("aria-expanded", "false");
                function actualizarVisibilidad() {
                    filasHogar.forEach((fila, indice) => {
                        fila.hidden = !expandido && indice >= limiteVisible;
                        fila.style.display = fila.hidden ? "none" : "";
                    });
                    botonVerMas.textContent = expandido
                        ? "Ver menos"
                        : "Ver más (" + (filasHogar.length - limiteVisible) + ")";
                    botonVerMas.setAttribute("aria-expanded", String(expandido));
                }
                botonVerMas.addEventListener("click", function () {
                    expandido = !expandido;
                    actualizarVisibilidad();
                });
                hogar.append(botonVerMas);
                actualizarVisibilidad();
            }
        } else {
            hogar.append(elemento("Todavía no hay actividades asignadas", "Las asignaciones del docente aparecerán aquí.", false));
        }
        const lista = document.getElementById("acompanamiento-aulas");
        lista.replaceChildren();
        ConectaDemo.vinculosPerfilActivo().forEach(v => {
            const aula = ConectaDemo.obtenerAulas().find(a => a.id === v.aulaId);
            if (aula) lista.append(elemento("Aula vinculada: " + aula.nombre, "Vinculación confirmada", false));
        });
    }
    const fichaCatalogo = [
        { id: 1, nombre: "Encuentra el igual", nivel: 1, preferencias: ["imagenes", "juegos"], imagen: "../assets/images/actividad-igual-preview.png" },
        { id: 2, nombre: "Ordena los colores", nivel: 2, preferencias: ["imagenes", "juegos"], imagen: "../assets/images/actividad-colores.png" },
        { id: 3, nombre: "Recuerda la serie", nivel: 3, preferencias: ["imagenes", "juegos"], imagen: "../assets/images/actividad-serie.png" }
    ];
    const fichaError = document.getElementById("acompanamiento-ficha-error");
    function actividadFichaValida() {
        const config = ConectaDemo.configuracionActual();
        const preferencias = Array.isArray(config?.preferencias) ? config.preferencias : [];
        const id = Number(sessionStorage.getItem("conecta_ficha_actividad"));
        const actividad = fichaCatalogo.find(a => a.id === id);
        if (!ConectaDemo.perfilActivo() || !actividad || actividad.nivel !== Number(config?.nivel) ||
            !actividad.preferencias.some(p => preferencias.includes(p))) return null;
        return actividad;
    }
    function mostrarFicha() {
        if (location.hash !== "#acompanamiento-actividad") return;
        const actividad = actividadFichaValida();
        fichaError.hidden = !!actividad;
        fichaError.textContent = actividad ? "" : "Esta actividad ya no está disponible para la configuración actual del perfil. Regresa a Acompañamiento familiar.";
        document.getElementById("acompanamiento-ficha-iniciar").disabled = !actividad;
        if (!actividad) return;
        document.getElementById("acompanamiento-ficha-nombre").textContent = actividad.nombre;
        document.getElementById("acompanamiento-ficha-nivel").textContent = "Nivel " + actividad.nivel;
        document.getElementById("acompanamiento-ficha-imagen").src = actividad.imagen;
    }
    document.getElementById("acompanamiento-ficha-iniciar").addEventListener("click", function () {
        const actividad = actividadFichaValida();
        if (!actividad) { mostrarFicha(); return; }
        // Se conserva el flujo HU-11/HU-12: selección y personalización antes de iniciar.
        sessionStorage.setItem("conecta_abrir_actividad", String(actividad.id));
        location.hash = "#actividades";
    });
    form.addEventListener("submit", function (evento) {
        evento.preventDefault(); mostrarError(""); pendiente = null;
        try {
            const resultado = ConectaDemo.buscarAulaPorCodigo(codigo.value);
            if (ConectaDemo.vinculosPerfilActivo().some(v => v.aulaId === resultado.aula.id))
                throw new Error("Este niño ya está vinculado con esa aula.");
            pendiente = { codigo: resultado.aula.codigo, perfilId: ConectaDemo.perfilActivo().id };
            datosAula.textContent = "Aula: " + resultado.aula.nombre + " · Docente: " + resultado.docente.nombre;
            form.hidden = true; confirmacion.hidden = false;
        } catch (e) { mostrarError(e.message); }
    });
    document.getElementById("vincular-cancelar").addEventListener("click", reiniciar);
    document.getElementById("vincular-confirmar").addEventListener("click", function () {
        try {
            if (!pendiente || pendiente.perfilId !== ConectaDemo.perfilActivo()?.id)
                throw new Error("El perfil seleccionado cambió. Vuelve a ingresar el código.");
            ConectaDemo.confirmarVinculoAula(pendiente.codigo);
            reiniciar(); location.hash = "#acompanamiento"; actualizar();
        } catch (e) { form.hidden = false; confirmacion.hidden = true; mostrarError(e.message); }
    });
    window.addEventListener("hashchange", function () {
        if (location.hash === "#vincular-aula") reiniciar();
        actualizar();
        mostrarFicha();
    });
    actualizar();
    mostrarFicha();
});
