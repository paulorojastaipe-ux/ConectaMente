/* Preferencias del módulo familiar, independientes de actividades y cuenta. */
document.addEventListener("DOMContentLoaded", function () {
    const raiz = document.getElementById("perfiles");
    const acceso = document.getElementById("accesibilidad-acceso");
    const boton = document.getElementById("accesibilidad-boton");
    const panel = document.getElementById("accesibilidad-panel");
    const contraste = document.getElementById("accesibilidad-alto-contraste");
    const restablecer = document.getElementById("accesibilidad-restablecer");
    if (!raiz || !acceso || !boton || !panel || !contraste || !restablecer) return;
    const clave = "conectamente_accesibilidad_familiar_v1";
    let preferencias = { texto: "normal", contraste: false };
    try {
        const guardado = JSON.parse(localStorage.getItem(clave) || "null");
        if (guardado && ["normal", "grande", "muy-grande"].includes(guardado.texto)) preferencias.texto = guardado.texto;
        if (guardado && typeof guardado.contraste === "boolean") preferencias.contraste = guardado.contraste;
    } catch (_) { /* Los valores inválidos no bloquean la interfaz. */ }
    function aplicar() {
        raiz.dataset.textoAccesible = preferencias.texto;
        raiz.dataset.altoContraste = String(preferencias.contraste);
        const opcion = panel.querySelector('input[name="accesibilidad-texto"][value="' + preferencias.texto + '"]');
        if (opcion) opcion.checked = true;
        contraste.checked = preferencias.contraste;
        try { localStorage.setItem(clave, JSON.stringify(preferencias)); } catch (_) { /* Funciona sin almacenamiento. */ }
    }
    function cerrar() { panel.hidden = true; boton.setAttribute("aria-expanded", "false"); }
    boton.addEventListener("click", function () {
        panel.hidden = !panel.hidden;
        boton.setAttribute("aria-expanded", String(!panel.hidden));
    });
    panel.querySelectorAll('input[name="accesibilidad-texto"]').forEach(function (opcion) {
        opcion.addEventListener("change", function () { if (opcion.checked) { preferencias.texto = opcion.value; aplicar(); } });
    });
    contraste.addEventListener("change", function () { preferencias.contraste = contraste.checked; aplicar(); });
    restablecer.addEventListener("click", function () { preferencias = { texto: "normal", contraste: false }; aplicar(); });
    document.addEventListener("click", function (evento) { if (!acceso.contains(evento.target)) cerrar(); });
    document.addEventListener("keydown", function (evento) { if (evento.key === "Escape" && !panel.hidden) { cerrar(); boton.focus(); } });
    window.addEventListener("hashchange", cerrar);
    aplicar();
});
