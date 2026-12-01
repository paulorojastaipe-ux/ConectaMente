
/* CONECTAMENTE: NAVEGACIÓN DE PANTALLAS */

document.addEventListener("DOMContentLoaded", function () {
    const encabezado = document.querySelector(".encabezado");
    const piePagina = document.querySelector(".pie-pagina");

    const bienvenida = document.getElementById("inicio");
    const caracteristicas = document.getElementById("caracteristicas");

    const registro = document.getElementById("registro");
    const inicioSesion = document.getElementById("inicio-sesion");

    const progreso = document.getElementById("progreso");
    const historial = document.getElementById("historial");
    const aspectosLogros = document.getElementById("aspectos-logros");
    const acompanamiento = document.getElementById("acompanamiento");
    const vincularAula = document.getElementById("vincular-aula");
    const fichaAcompanamiento = document.getElementById("acompanamiento-actividad");
    const menuAcompanamiento = document.querySelector("#perfiles .menu-acompanamiento");
    const menuProgreso = document.querySelector("#perfiles .menu-progreso");
    // HU-04 y HU-05
    const perfiles = document.getElementById("perfiles");
    const perfilesContenido = document.querySelector(
        "#perfiles .perfiles-distribucion > div.perfiles-contenido"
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
        const esActividades = destino === "#actividades";
        const esProgreso = ["#progreso", "#historial", "#aspectos-logros"].includes(destino);
        const esAcompanamiento = ["#acompanamiento", "#vincular-aula", "#acompanamiento-actividad"].includes(destino);
        [menuPerfil, menuActividades, menuProgreso, menuAcompanamiento].forEach(menu => {
            if (!menu) return;
            menu.classList.remove("menu-activo");
            menu.removeAttribute("aria-current");
        });
        const activo = esActividades ? menuActividades : esProgreso ? menuProgreso : esAcompanamiento ? menuAcompanamiento : menuPerfil;
        if (activo) { activo.classList.add("menu-activo"); activo.setAttribute("aria-current", "page"); }
    }

    function mostrarPantalla() {
        const destino = window.location.hash;
        const cuenta = ConectaDemo.cuentaActual();

        const pantallaFamiliar =
            destino === "#perfiles" ||
            destino === "#crear-perfil" ||
            destino === "#configuracion-inicial" ||
            destino === "#actividades" ||
            destino === "#progreso" || destino === "#historial" || destino === "#aspectos-logros" || destino === "#acompanamiento" || destino === "#vincular-aula" || destino === "#acompanamiento-actividad";

        if (pantallaFamiliar &&
            (!cuenta || cuenta.rol !== "familiar")) {
            window.location.hash = "#inicio-sesion";
            return;
        }

        // Comprobar que exista un perfil seleccionado
        if ((destino === "#actividades" ||
            destino === "#configuracion-inicial" || destino === "#progreso" || destino === "#historial" || destino === "#aspectos-logros" || destino === "#acompanamiento" || destino === "#vincular-aula" || destino === "#acompanamiento-actividad") &&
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
        progreso.hidden = true;
        historial.hidden = true;
        aspectosLogros.hidden = true;
        acompanamiento.hidden = true;
        vincularAula.hidden = true;
        fichaAcompanamiento.hidden = true;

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

        } else if (destino === "#acompanamiento" || destino === "#vincular-aula" || destino === "#acompanamiento-actividad") {
            perfiles.hidden = false;
            (destino === "#acompanamiento" ? acompanamiento : destino === "#vincular-aula" ? vincularAula : fichaAcompanamiento).hidden = false;
            actualizarMenu(destino);
        } else if (destino === "#progreso" || destino === "#historial" || destino === "#aspectos-logros") {
            perfiles.hidden = false;
            const vista = destino === "#progreso" ? progreso : destino === "#historial" ? historial : aspectosLogros;
            vista.hidden = false;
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
