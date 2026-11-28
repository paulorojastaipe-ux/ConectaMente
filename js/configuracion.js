
/* HU-06: CONFIGURACIÓN INICIAL DEL NIÑO */

document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("form-configuracion");

    const descripcion = document.getElementById(
        "configuracion-descripcion"
    );

    const indicador = document.getElementById(
        "configuracion-perfil"
    );

    const mensaje = document.getElementById(
        "mensaje-configuracion"
    );

    function mostrarMensaje(texto) {
        mensaje.textContent = texto;
        mensaje.hidden = false;
    }

    function cargarConfiguracion() {

        const perfil = ConectaDemo.perfilActivo();

        if (!perfil) {
            window.location.hash = "#perfiles";
            return;
        }

        descripcion.textContent =
            "Personaliza la experiencia de aprendizaje de " +
            perfil.nombre + ".";

        indicador.textContent = "Perfil: " + perfil.nombre;

        formulario.reset();
        mensaje.hidden = true;
        mensaje.textContent = "";

        const configuracion = ConectaDemo.configuracionActual();

        if (!configuracion) {
            return;
        }

        const nivel = formulario.querySelector(
            'input[name="nivel"][value="' +
            configuracion.nivel + '"]'
        );

        if (nivel) {
            nivel.checked = true;
        }

        const preferencias = formulario.querySelectorAll(
            'input[name="preferencias"]'
        );

        preferencias.forEach(function (opcion) {
            opcion.checked =
                Array.isArray(configuracion.preferencias) &&
                configuracion.preferencias.includes(opcion.value);
        });
    }

    /* HU-06: LIMPIAR MENSAJE AL CAMBIAR OPCIONES */

    formulario.addEventListener("change", function () {

        mensaje.textContent = "";
        mensaje.hidden = true;

    });

    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        const nivel = formulario.querySelector(
            'input[name="nivel"]:checked'
        );

        const preferencias = Array.from(
            formulario.querySelectorAll(
                'input[name="preferencias"]:checked'
            )
        ).map(function (opcion) {
            return opcion.value;
        });

        if (!nivel) {
            mostrarMensaje("Selecciona un nivel de dificultad.");
            return;
        }

        if (preferencias.length === 0) {
            mostrarMensaje(
                "Selecciona al menos una preferencia de aprendizaje."
            );
            return;
        }

        try {

            ConectaDemo.guardarConfiguracion(
                nivel.value,
                preferencias
            );

            mostrarMensaje("Configuración guardada correctamente.");

        } catch (error) {

            mostrarMensaje(error.message);

        }
    });

    window.addEventListener("hashchange", function () {

        if (window.location.hash === "#configuracion-inicial") {
            cargarConfiguracion();
        }

    });

    if (window.location.hash === "#configuracion-inicial") {
        cargarConfiguracion();
    }

});
