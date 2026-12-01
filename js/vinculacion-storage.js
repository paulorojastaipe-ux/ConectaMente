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
