
/* CONECTAMENTE: NAVEGACIÓN DE PANTALLAS */

document.addEventListener("DOMContentLoaded", function () {
    const encabezado = document.querySelector(".encabezado");
    const piePagina = document.querySelector(".pie-pagina");

    const bienvenida = document.getElementById("inicio");
    const caracteristicas = document.getElementById("caracteristicas");

    const registro = document.getElementById("registro");
    const inicioSesion = document.getElementById("inicio-sesion");

    // HU-04 y HU-05
    const perfiles = document.getElementById("perfiles");
    const perfilesContenido = document.querySelector(
        "#perfiles .perfiles-contenido:not(.actividades-contenido)"
    );
    const crearPerfil = document.getElementById("crear-perfil");

    // HU-06
    const configuracionInicial = document.getElementById(
        "configuracion-inicial"
    );

    // HU-07
    const actividades = document.getElementById("actividades");

    const menuPerfil = document.querySelector(
        "#perfiles .menu-perfil"
    );

    const menuActividades = document.querySelector(
        "#perfiles .menu-actividades"
    );

    function actualizarMenu(destino) {
        if (!menuPerfil || !menuActividades) {
            return;
        }

        const esActividades = destino === "#actividades";

        menuPerfil.classList.toggle(
            "menu-activo",
            !esActividades
        );

        menuActividades.classList.toggle(
            "menu-activo",
            esActividades
        );

        if (esActividades) {
            menuActividades.setAttribute(
                "aria-current", "page"
            );
            menuPerfil.removeAttribute("aria-current");
        } else {
            menuPerfil.setAttribute(
                "aria-current", "page"
            );
            menuActividades.removeAttribute("aria-current");
        }
    }

    function mostrarPantalla() {
        const destino = window.location.hash;
        const cuenta = ConectaDemo.cuentaActual();

        const pantallaFamiliar =
            destino === "#perfiles" ||
            destino === "#crear-perfil" ||
            destino === "#configuracion-inicial" ||
            destino === "#actividades";

        if (pantallaFamiliar &&
            (!cuenta || cuenta.rol !== "familiar")) {
            window.location.hash = "#inicio-sesion";
            return;
        }

        // Comprobar que exista un perfil seleccionado
        if ((destino === "#actividades" ||
            destino === "#configuracion-inicial") &&
            !ConectaDemo.perfilActivo()) {
            window.location.hash = "#perfiles";
            return;
        }

        // Encabezado y pie públicos
        encabezado.hidden = pantallaFamiliar;
        piePagina.hidden = pantallaFamiliar;

        // Ocultar las pantallas principales
        bienvenida.hidden = true;
        caracteristicas.hidden = true;
        registro.hidden = true;
        inicioSesion.hidden = true;
        perfiles.hidden = true;
        crearPerfil.hidden = true;
        configuracionInicial.hidden = true;

        // Ocultar las vistas del módulo de perfiles
        perfilesContenido.hidden = true;
        actividades.hidden = true;

        if (destino === "#registro") {
            registro.hidden = false;

        } else if (destino === "#inicio-sesion") {
            inicioSesion.hidden = false;

        } else if (destino === "#perfiles") {
            perfiles.hidden = false;
            perfilesContenido.hidden = false;
            actualizarMenu(destino);

        } else if (destino === "#crear-perfil") {
            crearPerfil.hidden = false;

        } else if (destino === "#configuracion-inicial") {
            configuracionInicial.hidden = false;

        } else if (destino === "#actividades") {
            perfiles.hidden = false;
            actividades.hidden = false;
            actualizarMenu(destino);

        } else {
            bienvenida.hidden = false;
            caracteristicas.hidden = false;
        }

        if (destino === "#caracteristicas") {
            caracteristicas.scrollIntoView({
                behavior: "smooth"
            });
        } else {
            window.scrollTo(0, 0);
        }
    }

    window.addEventListener("hashchange", mostrarPantalla);
    mostrarPantalla();
});
