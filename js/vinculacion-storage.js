/* HU-42: Registro local de aulas y autorizaciones para la demostración.
   HU-43 incorporará la creación de aulas y códigos por el docente. */
ConectaDemo.claveAulas = "conectamente_aulas_demo_v1";
ConectaDemo.claveVinculos = "conectamente_vinculos_demo_v1";
ConectaDemo.obtenerAulas = function () {
    try { const datos = JSON.parse(localStorage.getItem(this.claveAulas) || "[]"); return Array.isArray(datos) ? datos : []; }
    catch (_) { return []; }
};
ConectaDemo.obtenerVinculos = function () {
    try { const datos = JSON.parse(localStorage.getItem(this.claveVinculos) || "[]"); return Array.isArray(datos) ? datos : []; }
    catch (_) { return []; }
};
ConectaDemo.buscarAulaPorCodigo = function (codigo) {
    const normalizado = String(codigo || "").trim().toUpperCase();
    if (!normalizado) throw new Error("Ingresa el código del aula.");
    const aula = this.obtenerAulas().find(a => a.codigo === normalizado && a.disponible === true);
    if (!aula) throw new Error("Código no válido o aula no disponible.");
    const docente = this.obtenerCuentas().find(c => c.id === aula.docenteId && c.rol === "docente");
    if (!docente) throw new Error("El docente de esta aula no está disponible.");
    return { aula, docente };
};
ConectaDemo.vinculosPerfilActivo = function () {
    const cuenta = this.cuentaActual(), perfil = this.perfilActivo();
    if (!cuenta || cuenta.rol !== "familiar" || !perfil) return [];
    return this.obtenerVinculos().filter(v => v.cuentaId === cuenta.id && v.perfilId === perfil.id);
};
ConectaDemo.confirmarVinculoAula = function (codigo) {
    const cuenta = this.cuentaActual(), perfil = this.perfilActivo();
    if (!cuenta || cuenta.rol !== "familiar" || !perfil) throw new Error("Selecciona un perfil infantil autorizado.");
    const { aula, docente } = this.buscarAulaPorCodigo(codigo);
    const vinculos = this.obtenerVinculos();
    if (vinculos.some(v => v.perfilId === perfil.id && v.aulaId === aula.id))
        throw new Error("Este niño ya está vinculado con esa aula.");
    const vinculo = {
        id: crypto.randomUUID(), cuentaId: cuenta.id, perfilId: perfil.id,
        aulaId: aula.id, docenteId: docente.id, fecha: new Date().toISOString(),
        permisos: { asignarActividades: true, consultarProgreso: true }
    };
    vinculos.push(vinculo);
    localStorage.setItem(this.claveVinculos, JSON.stringify(vinculos));
    return vinculo;
};
ConectaDemo.docenteAutorizado = function (docenteId, perfilId) {
    const cuenta = this.cuentaActual();
    return !!(cuenta && cuenta.rol === "docente" && cuenta.id === docenteId &&
        this.obtenerVinculos().some(v => v.docenteId === cuenta.id && v.perfilId === perfilId));
};

/* HU-43: alta de aulas del docente; mantiene el esquema usado por HU-42. */
ConectaDemo.crearAulaDocente = function (nombre, grado) {
    const cuenta = this.cuentaActual();
    if (!cuenta || cuenta.rol !== "docente") throw new Error("Debes ingresar como docente.");
    nombre = String(nombre || "").trim();
    grado = String(grado || "").trim();
    if (!nombre || !grado) throw new Error("Completa el nombre del aula y el grado.");
    if (nombre.length > 80) throw new Error("El nombre del aula es demasiado largo.");
    const aulas = this.obtenerAulas();
    let codigo;
    do {
        const bytes = crypto.getRandomValues(new Uint8Array(4));
        codigo = "AB-" + Array.from(bytes, n => (n % 10).toString()).join("");
    } while (aulas.some(a => a.codigo === codigo));
    const aula = {
        id: crypto.randomUUID(), docenteId: cuenta.id, nombre: nombre,
        grado: grado, codigo: codigo, disponible: true, fecha: new Date().toISOString()
    };
    aulas.push(aula);
    localStorage.setItem(this.claveAulas, JSON.stringify(aulas));
    return aula;
};
ConectaDemo.aulasDocenteActual = function () {
    const cuenta = this.cuentaActual();
    if (!cuenta || cuenta.rol !== "docente") return [];
    return this.obtenerAulas().filter(a => a.docenteId === cuenta.id);
};


/* HU-45/HU-47: asignaciones locales independientes del historial. */
ConectaDemo.claveAsignaciones = "conectamente_asignaciones_demo_v1";
ConectaDemo.obtenerAsignaciones = function () {
    try { const datos = JSON.parse(localStorage.getItem(this.claveAsignaciones) || "[]"); return Array.isArray(datos) ? datos : []; }
    catch (_) { return []; }
};
ConectaDemo.crearAsignaciones = function (aulaId, solicitudes) {
    const cuenta = this.cuentaActual();
    const aula = this.obtenerAulas().find(a => a.id === aulaId && a.docenteId === cuenta?.id);
    if (!aula || cuenta.rol !== "docente") throw new Error("Aula no autorizada.");
    if (!Array.isArray(solicitudes) || !solicitudes.length) throw new Error("Selecciona al menos un estudiante.");
    const vinculos = this.obtenerVinculos();
    const perfiles = this.obtenerPerfiles();
    const asignaciones = this.obtenerAsignaciones();
    const nuevas = solicitudes.map(s => {
        const vinculo = vinculos.find(v => v.aulaId === aula.id && v.docenteId === cuenta.id && v.perfilId === s.perfilId && v.cuentaId === s.cuentaId && v.permisos?.asignarActividades);
        const perfil = perfiles.find(p => p.id === s.perfilId && p.cuentaId === s.cuentaId);
        if (!vinculo || !perfil) throw new Error("Uno de los estudiantes no está autorizado.");
        const actividadId = Number(s.actividadId), nivel = Number(s.nivel);
        if (![1, 2, 3].includes(actividadId) || ![1, 2, 3].includes(nivel) || (actividadId !== 1 && nivel !== 1))
            throw new Error("Actividad o dificultad no válida.");
        return {
            id: crypto.randomUUID(), aulaId: aula.id, docenteId: cuenta.id, perfilId: perfil.id,
            cuentaId: vinculo.cuentaId, actividadId, nivel, fecha: new Date().toISOString()
        };
    });
    const claves = new Set();
    nuevas.forEach(a => { const k = a.cuentaId + ":" + a.perfilId; if (claves.has(k)) throw new Error("Hay estudiantes repetidos."); claves.add(k); });
    localStorage.setItem(this.claveAsignaciones, JSON.stringify(asignaciones.concat(nuevas)));
    return nuevas;
};
ConectaDemo.estadoAsignacion = function (asignacion) {
    const historial = this.obtenerHistorialActividades().filter(i =>
        i.cuentaId === asignacion.cuentaId && i.perfilId === asignacion.perfilId &&
        Number(i.actividadId) === asignacion.actividadId && Number(i.nivel) === asignacion.nivel &&
        Date.parse(i.fechaInicio) >= Date.parse(asignacion.fecha));
    if (historial.some(i => i.estado === "completada")) return "Completado";
    return historial.length ? "En curso" : "Pendiente";
};
