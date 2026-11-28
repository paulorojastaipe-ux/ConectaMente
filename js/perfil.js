
/* HU-04 Y HU-05: PERFILES DEL NIÑO */

document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("form-perfil");

    const nombre = document.getElementById("perfil-nombre");
    const edad = document.getElementById("perfil-edad");
    const grado = document.getElementById("perfil-grado");

    const mensaje = document.getElementById("mensaje-perfil");
    const botonCancelar = document.getElementById("cancelar-perfil");

    const contenido = document.querySelector(
        "#perfiles .perfiles-contenido:not(.actividades-contenido)"
    );

    const estadoVacio = document.querySelector(
        "#perfiles .perfiles-vacio"
    );

    const listaPerfiles = document.createElement("div");
    listaPerfiles.className = "perfiles-lista";

    contenido.insertBefore(listaPerfiles, estadoVacio);


    /* HU-04: CREAR PERFIL */

    function mostrarMensaje(texto) {
        mensaje.textContent = texto;
        mensaje.hidden = false;
    }

    function limpiarFormulario() {
        formulario.reset();
        mensaje.textContent = "";
        mensaje.hidden = true;
    }

    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        if (!formulario.reportValidity()) {
            return;
        }

        const nombreIngresado = nombre.value.trim();
        const edadIngresada = Number(edad.value);
        const gradoIngresado = grado.value.trim();

        if (!nombreIngresado) {
            mostrarMensaje("Ingresa el nombre del niño.");
            nombre.focus();
            return;
        }

        if (!Number.isInteger(edadIngresada) ||
            edadIngresada <= 0) {

            mostrarMensaje(
                "La edad debe ser un número entero mayor que cero."
            );

            edad.focus();
            return;
        }

        try {

            ConectaDemo.guardarPerfil({
                nombre: nombreIngresado,
                edad: edadIngresada,
                grado: gradoIngresado
            });

            limpiarFormulario();
            mostrarPerfiles();

            window.location.hash = "#perfiles";

        } catch (error) {

            mostrarMensaje(error.message);

        }

    });

    botonCancelar.addEventListener("click", function () {

        limpiarFormulario();
        window.location.hash = "#perfiles";

    });

    // Limpiar mensajes al modificar los campos
    [nombre, edad, grado].forEach(function (campo) {

        campo.addEventListener("input", function () {
            mensaje.hidden = true;
            mensaje.textContent = "";
        });

    });


    /* HU-05: SELECCIONAR PERFIL */

    function crearTarjeta(perfil, perfilActivo) {

        const seleccionado =
            perfilActivo && perfilActivo.id === perfil.id;

        const tarjeta = document.createElement("article");
        tarjeta.className = "perfil-item";

        if (seleccionado) {
            tarjeta.classList.add("perfil-seleccionado");
        }

        // Avatar provisional
        const avatar = document.createElement("div");
        avatar.className = "perfil-avatar";
        avatar.setAttribute("aria-hidden", "true");

        avatar.textContent =
            perfil.nombre.charAt(0).toUpperCase();

        // Nombre
        const titulo = document.createElement("h3");
        titulo.textContent = perfil.nombre;

        // Edad
        const informacion = document.createElement("p");
        informacion.textContent =
            "Edad: " + perfil.edad + " años";

        tarjeta.appendChild(avatar);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(informacion);

        // Grado opcional
        if (perfil.grado) {

            const textoGrado = document.createElement("p");
            textoGrado.textContent = "Grado: " + perfil.grado;

            tarjeta.appendChild(textoGrado);

        }

        // Botón de selección
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "btn btn-perfil-seleccionar";

        boton.textContent = seleccionado
            ? "Continuar con este perfil"
            : "Seleccionar perfil";

        boton.addEventListener("click", function () {

            try {

                if (!seleccionado) {
                    ConectaDemo.seleccionarPerfil(perfil.id);
                }

                mostrarPerfiles();
                window.location.hash = "#configuracion-inicial";

            } catch (error) {

                alert(error.message);

            }

        });

        tarjeta.appendChild(boton);
        listaPerfiles.appendChild(tarjeta);

    }


    /* HU-04 Y HU-05: MOSTRAR PERFILES */

    function mostrarPerfiles() {

        const perfiles = ConectaDemo.perfilesActuales();
        const perfilActivo = ConectaDemo.perfilActivo();

        listaPerfiles.replaceChildren();

        if (perfiles.length === 0) {

            estadoVacio.hidden = false;
            listaPerfiles.hidden = true;
            return;

        }

        estadoVacio.hidden = true;
        listaPerfiles.hidden = false;

        perfiles.forEach(function (perfil) {

            crearTarjeta(perfil, perfilActivo);

        });

    }

    // Actualizar al regresar a la pantalla
    window.addEventListener("hashchange", function () {

        if (window.location.hash === "#perfiles") {
            mostrarPerfiles();
        }

    });

    mostrarPerfiles();

});
