/* Menú flotante de cuenta familiar: solo afecta a la navegación de cuenta. */
document.addEventListener("DOMContentLoaded", function () {
    const acceso = document.getElementById("cuenta-acceso");
    const boton = document.getElementById("cuenta-menu-boton");
    const menu = document.getElementById("cuenta-menu-flotante");
    const menuNombre = document.getElementById("cuenta-menu-nombre");
    const nombre = document.getElementById("cuenta-nombre");
    const correo = document.getElementById("cuenta-correo");
    const salir = document.getElementById("cuenta-cerrar-sesion");
    const salirMenu = document.getElementById("cuenta-menu-salir");
    if (!acceso || !boton || !menu || !nombre || !correo || !salir || !salirMenu) return;

    function cerrarMenu() {
        menu.hidden = true;
        boton.setAttribute("aria-expanded", "false");
    }
    function actualizarCuenta() {
        const cuenta = ConectaDemo.cuentaActual();
        if (!cuenta || cuenta.rol !== "familiar") { cerrarMenu(); return; }
        menuNombre.textContent = cuenta.nombre || "Cuenta familiar";
        nombre.textContent = cuenta.nombre || "Sin nombre registrado";
        correo.textContent = cuenta.correo || "Sin correo registrado";
    }
    boton.addEventListener("click", function () {
        actualizarCuenta();
        menu.hidden = !menu.hidden;
        boton.setAttribute("aria-expanded", String(!menu.hidden));
    });
    document.addEventListener("click", function (evento) {
        if (!acceso.contains(evento.target)) cerrarMenu();
    });
    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape" && !menu.hidden) { cerrarMenu(); boton.focus(); }
    });
    window.addEventListener("hashchange", function () { cerrarMenu(); actualizarCuenta(); });
    function cerrarSesion() {
        cerrarMenu();
        ConectaDemo.salir();
        window.location.hash = "#inicio";
        if (window.location.hash === "#inicio") window.dispatchEvent(new Event("hashchange"));
    }
    salir.addEventListener("click", cerrarSesion);
    salirMenu.addEventListener("click", cerrarSesion);
    actualizarCuenta();
});
