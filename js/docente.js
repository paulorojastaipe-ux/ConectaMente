/* HU-43: interfaz docente, aislada del flujo de actividades. */
document.addEventListener("DOMContentLoaded", function () {
    const pantalla = document.getElementById("docente-aulas");
    const formulario = document.getElementById("docente-form-aula");
    const resultado = document.getElementById("docente-resultado");
    const error = document.getElementById("docente-error-aula");
    const codigo = document.getElementById("docente-codigo-aula");
    const lista = document.getElementById("docente-lista-aulas");
    const copiado = document.getElementById("docente-copiado");
    const detalle = document.getElementById("docente-detalle-aula");
    const estudiantesLista = document.getElementById("docente-estudiantes-lista");
    const progresoDetalle = document.getElementById("docente-progreso-detalle");
    let aulaSeleccionada = null;
    const nombresActividades = { 1: "Encuentra el igual", 2: "Ordena los colores", 3: "Recuerda la serie" };
    let estudiantesActuales = [];
    function estudiantesAutorizados(aula, cuenta) {
        const perfiles = ConectaDemo.obtenerPerfiles();
        const vistos = new Set();
        return ConectaDemo.obtenerVinculos().filter(v => v.aulaId === aula.id && v.docenteId === cuenta.id && v.permisos?.asignarActividades).map(v => {
            const perfil = perfiles.find(p => p.id === v.perfilId && p.cuentaId === v.cuentaId);
            if (!perfil || vistos.has(v.cuentaId + ":" + v.perfilId)) return null;
            vistos.add(v.cuentaId + ":" + v.perfilId);
            return { ...v, nombre: perfil.nombre };
        }).filter(Boolean);
    }
    function pintarSeguimiento(aula, cuenta) {
        const lista = document.getElementById("docente-seguimiento-lista");
        lista.replaceChildren();
        const permitidos = new Set(estudiantesAutorizados(aula, cuenta).map(v => v.cuentaId + ":" + v.perfilId));
        const asignaciones = ConectaDemo.obtenerAsignaciones().filter(a => a.aulaId === aula.id && a.docenteId === cuenta.id && permitidos.has(a.cuentaId + ":" + a.perfilId));
        if (!asignaciones.length) {
            const vacio = document.createElement("p"); vacio.className = "docente-seguimiento-vacio";
            vacio.textContent = "Todavía no hay actividades asignadas."; lista.append(vacio); return;
        }
        const perfiles = ConectaDemo.obtenerPerfiles();
        asignaciones.slice().reverse().forEach(a => {
            const perfil = perfiles.find(p => p.id === a.perfilId && p.cuentaId === a.cuentaId);
            if (!perfil) return;
            const fila = document.createElement("div"); fila.className = "docente-estudiante-fila";
            const datos = document.createElement("div");
            const nombre = document.createElement("strong"); nombre.textContent = perfil.nombre;
            const actividad = document.createElement("small"); actividad.textContent = nombresActividades[a.actividadId] + " · Nivel " + a.nivel;
            datos.append(nombre, actividad);
            const estado = document.createElement("span"); estado.className = "docente-estado";
            estado.textContent = ConectaDemo.estadoAsignacion(a);
            fila.append(datos, estado); lista.append(fila);
        });
    }

    function pintarDetalle() {
        const cuenta = ConectaDemo.cuentaActual();
        const aula = ConectaDemo.aulasDocenteActual().find(a => a.id === aulaSeleccionada);
        if (!cuenta || cuenta.rol !== "docente" || !aula) {
            window.location.hash = "#docente-aulas";
            return;
        }
        document.getElementById("docente-detalle-titulo").textContent = "Mi aula · " + aula.grado;
        estudiantesLista.replaceChildren();
        pintarSeguimiento(aula, cuenta);
        progresoDetalle.hidden = true;
        const vinculos = ConectaDemo.obtenerVinculos().filter(v => v.aulaId === aula.id && v.docenteId === cuenta.id);
        const perfiles = ConectaDemo.obtenerPerfiles();
        const incluidos = new Set();
        let cantidad = 0;
        vinculos.forEach(vinculo => {
            if (incluidos.has(vinculo.perfilId)) return;
            const perfil = perfiles.find(p => p.id === vinculo.perfilId && p.cuentaId === vinculo.cuentaId);
            if (!perfil) return;
            incluidos.add(perfil.id);
            cantidad++;
            const fila = document.createElement("div");
            fila.className = "docente-estudiante-fila";
            const nombre = document.createElement("span");
            nombre.textContent = perfil.nombre;
            const boton = document.createElement("button");
            boton.type = "button";
            boton.className = "docente-copiar docente-ver-progreso";
            boton.textContent = "Ver progreso";
            boton.addEventListener("click", () => mostrarProgreso(perfil, vinculo));
            fila.append(nombre, boton);
            estudiantesLista.appendChild(fila);
        });
        if (!cantidad) {
            const vacio = document.createElement("p");
            vacio.className = "docente-seguimiento-vacio";
            vacio.textContent = "Todavía no hay estudiantes vinculados a esta aula.";
            estudiantesLista.appendChild(vacio);
        }
        estudiantesActuales = estudiantesAutorizados(aula, cuenta);
    }
    function mostrarProgreso(perfil, vinculo) {
        const cuenta = ConectaDemo.cuentaActual();
        if (!cuenta || !ConectaDemo.docenteAutorizado(cuenta.id, perfil.id) || !vinculo.permisos || !vinculo.permisos.consultarProgreso) return;
        const historial = ConectaDemo.obtenerHistorialActividades().filter(i => i.perfilId === perfil.id && i.cuentaId === vinculo.cuentaId);
        const completadas = historial.filter(i => i.estado === "completada").length;
        document.getElementById("docente-progreso-nombre").textContent = "Progreso de " + perfil.nombre;
        document.getElementById("docente-progreso-resumen").textContent = "Intentos registrados: " + historial.length + " · Actividades completadas: " + completadas + ".";
        progresoDetalle.hidden = false;
        progresoDetalle.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    document.addEventListener("conectamente:docente-detalle", function () {
        if (!detalle.hidden) pintarDetalle();
    });
    document.getElementById("docente-progreso-cerrar").addEventListener("click", function () { progresoDetalle.hidden = true; });
    document.getElementById("docente-detalle-salir").addEventListener("click", function () {
        ConectaDemo.salir();
        aulaSeleccionada = null;
        window.location.hash = "#inicio-sesion";
    });
    function pintarAulas() {
        const cuenta = ConectaDemo.cuentaActual();
        if (!cuenta || cuenta.rol !== "docente") return;
        document.getElementById("docente-bienvenida").textContent = "Docente: " + cuenta.nombre;
        lista.replaceChildren();
        const aulas = ConectaDemo.aulasDocenteActual();

        if (!aulas.length) {
            const tarjeta = document.createElement("div");
            tarjeta.className = "docente-aula-vacia";

            const imagen = document.createElement("img");
            imagen.src = "../assets/images/aula-vacia.png";
            imagen.alt = "";
            imagen.className = "docente-aula-vacia-imagen";

            const titulo = document.createElement("h4");
            titulo.textContent = "Aún no tienes un aula creada";

            const descripcion = document.createElement("p");
            descripcion.textContent =
                "Crea tu primera aula para comenzar a organizar las actividades de tus estudiantes.";

            tarjeta.append(imagen, titulo, descripcion);
            lista.appendChild(tarjeta);
            return;
        }

        aulas.forEach(aula => {
            const fila = document.createElement("div");
            fila.className = "docente-aula-fila";
            const titulo = document.createElement("strong");
            titulo.textContent = aula.nombre + " · " + aula.grado;
            const detalle = document.createElement("span");
            detalle.textContent = "Código: " + aula.codigo;
            const abrir = document.createElement("button");
            abrir.type = "button";
            abrir.className = "docente-abrir-aula";
            abrir.textContent = "Ver estudiantes";
            abrir.addEventListener("click", function () {
                aulaSeleccionada = aula.id;
                window.location.hash = "#docente-detalle-aula";
                if (window.location.hash === "#docente-detalle-aula") pintarDetalle();
            });
            fila.append(titulo, detalle, abrir);
            lista.appendChild(fila);
        });
    }
    document.addEventListener("conectamente:docente-aulas", function () {
        if (!pantalla.hidden) pintarAulas();
    });
    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        error.hidden = true;
        copiado.hidden = true;
        try {
            const aula = ConectaDemo.crearAulaDocente(
                document.getElementById("docente-nombre-aula").value,
                document.getElementById("docente-grado-aula").value
            );
            codigo.textContent = aula.codigo;
            resultado.hidden = false;
            formulario.reset();
            pintarAulas();
        } catch (e) {
            error.textContent = e.message;
            error.hidden = false;
        }
    });
    document.getElementById("docente-copiar-codigo").addEventListener("click", async function () {
        try {
            await navigator.clipboard.writeText(codigo.textContent);
            copiado.hidden = false;
        } catch (_) {
            copiado.textContent = "Selecciona y copia el código que aparece arriba.";
            copiado.hidden = false;
        }
    });
    document.getElementById("docente-cerrar-sesion").addEventListener("click", function () {
        ConectaDemo.salir();
        resultado.hidden = true;
        window.location.hash = "#inicio-sesion";
    });

    function llenarOpciones(select, opciones) {
        select.replaceChildren();
        opciones.forEach(o => { const option = document.createElement("option"); option.value = String(o.valor); option.textContent = o.texto; select.append(option); });
    }
    function opcionesActividad() { return Object.entries(nombresActividades).map(([valor, texto]) => ({ valor, texto })); }
    function opcionesNivel(actividadId) {
        return (Number(actividadId) === 1 ? [1, 2, 3] : [1]).map(n => ({ valor: n, texto: "Nivel " + n }));
    }
    function datosSeleccionados(v, actividadId, nivel) { return { perfilId: v.perfilId, cuentaId: v.cuentaId, actividadId: Number(actividadId), nivel: Number(nivel) }; }
    function mostrarErrorAsignacion(mensaje) {
        const error = document.getElementById("docente-asignacion-error");
        error.textContent = mensaje; error.hidden = !mensaje;
    }
    function prepararAsignacion() {
        const cuenta = ConectaDemo.cuentaActual();
        const aula = ConectaDemo.aulasDocenteActual().find(a => a.id === aulaSeleccionada);
        if (!cuenta || !aula) { location.hash = "#docente-aulas"; return; }
        estudiantesActuales = estudiantesAutorizados(aula, cuenta);
        if (!estudiantesActuales.length) { location.hash = "#docente-detalle-aula"; return; }
        mostrarErrorAsignacion("");
        const individual = document.getElementById("docente-form-individual");
        const multiple = document.getElementById("docente-form-multiple");
        individual.hidden = false;
        multiple.hidden = false;
        const estudiante = document.getElementById("docente-individual-estudiante");
        const actividad = document.getElementById("docente-individual-actividad");
        const nivel = document.getElementById("docente-individual-nivel");
        llenarOpciones(estudiante, estudiantesActuales.map((v, i) => ({ valor: i, texto: v.nombre })));
        llenarOpciones(actividad, opcionesActividad());
        llenarOpciones(nivel, opcionesNivel(actividad.value));
        function resumenIndividual() {
            const v = estudiantesActuales[Number(estudiante.value)];
            document.getElementById("docente-resumen-individual").textContent = "Resumen · " + v.nombre + " · " + nombresActividades[actividad.value] + " · Nivel " + nivel.value;
        }
        actividad.onchange = () => { llenarOpciones(nivel, opcionesNivel(actividad.value)); resumenIndividual(); };
        estudiante.onchange = resumenIndividual; nivel.onchange = resumenIndividual;
        resumenIndividual();
        const filas = document.getElementById("docente-filas-multiple"); filas.replaceChildren();
        estudiantesActuales.forEach((v, i) => {
            const fila = document.createElement("div"); fila.className = "docente-asignacion-fila";
            const check = document.createElement("input"); check.type = "checkbox"; check.checked = true; check.dataset.indice = String(i);
            const nombre = document.createElement("span"); nombre.textContent = v.nombre;
            const act = document.createElement("select"); act.className = "docente-multiple-actividad"; llenarOpciones(act, opcionesActividad());
            const niv = document.createElement("select"); niv.className = "docente-multiple-nivel"; llenarOpciones(niv, opcionesNivel(act.value));
            act.addEventListener("change", () => { llenarOpciones(niv, opcionesNivel(act.value)); resumenMultiple(); });
            check.addEventListener("change", resumenMultiple); niv.addEventListener("change", resumenMultiple);
            fila.append(check, nombre, act, niv); filas.append(fila);
        });
        resumenMultiple();
    }
    function solicitudesMultiples() {
        return [...document.querySelectorAll("#docente-filas-multiple .docente-asignacion-fila")].flatMap(fila => {
            const check = fila.querySelector('input[type="checkbox"]');
            if (!check.checked) return [];
            const v = estudiantesActuales[Number(check.dataset.indice)];
            return [datosSeleccionados(v, fila.querySelector(".docente-multiple-actividad").value, fila.querySelector(".docente-multiple-nivel").value)];
        });
    }
    function resumenMultiple() {
        const resumen = document.getElementById("docente-resumen-multiple"); resumen.replaceChildren();
        solicitudesMultiples().forEach(s => {
            const v = estudiantesActuales.find(v => v.perfilId === s.perfilId && v.cuentaId === s.cuentaId);
            const fila = document.createElement("p"); fila.textContent = v.nombre + " · " + nombresActividades[s.actividadId] + " · Nivel " + s.nivel;
            resumen.append(fila);
        });
        if (!resumen.childElementCount) resumen.textContent = "Selecciona al menos un estudiante.";
    }
    function guardarAsignacion(solicitudes) {
        try { ConectaDemo.crearAsignaciones(aulaSeleccionada, solicitudes); location.hash = "#docente-asignacion-exito"; }
        catch (e) { mostrarErrorAsignacion(e.message); }
    }
    document.getElementById("docente-asignar-uno").addEventListener("click", () => { location.hash = "#docente-asignar"; });
    document.addEventListener("conectamente:docente-asignar", () => { if (location.hash === "#docente-asignar") prepararAsignacion(); });
    document.getElementById("docente-form-individual").addEventListener("submit", e => {
        e.preventDefault();
        const v = estudiantesActuales[Number(document.getElementById("docente-individual-estudiante").value)];
        guardarAsignacion([datosSeleccionados(v, document.getElementById("docente-individual-actividad").value, document.getElementById("docente-individual-nivel").value)]);
    });
    document.getElementById("docente-form-multiple").addEventListener("submit", e => { e.preventDefault(); guardarAsignacion(solicitudesMultiples()); });
    document.getElementById("docente-cancelar-multiple").addEventListener("click", () => { location.hash = "#docente-detalle-aula"; });
    ["docente-asignar-salir", "docente-exito-salir"].forEach(id => document.getElementById(id).addEventListener("click", () => {
        ConectaDemo.salir(); aulaSeleccionada = null; location.hash = "#inicio-sesion";
    }));

});
