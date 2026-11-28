
/* HU-01 Y HU-02: REGISTRO E INICIO DE SESIÓN */

document.addEventListener("DOMContentLoaded", function () {

    /* ELEMENTOS DEL FORMULARIO DE REGISTRO */

    const botonFamiliar = document.getElementById("rol-familiar");
    const botonDocente = document.getElementById("rol-docente");

    const campoInstitucion = document.getElementById("campo-institucion");
    const inputInstitucion = document.getElementById("registro-institucion");

    const formulario = document.getElementById("form-registro");
    const mensaje = document.getElementById("mensaje-registro");

    const nombreRegistro = document.getElementById("registro-nombre");
    const correoRegistro = document.getElementById("registro-correo");
    const contrasenaRegistro = document.getElementById("registro-contrasena");

    /* ELEMENTOS DEL FORMULARIO DE INICIO DE SESIÓN */

    const formularioLogin = document.getElementById("form-login");
    const correoLogin = document.getElementById("login-correo");
    const contrasenaLogin = document.getElementById("login-contrasena");
    const mensajeLogin = document.getElementById("mensaje-login");

    let rolSeleccionado = "familiar";

    mensajeLogin.hidden = true;


    /* HU-01: REGISTRO DE CUENTA */

    // Seleccionar el rol Familiar o Docente
    function seleccionarRol(rol) {

        if (rolSeleccionado !== rol) {
            formulario.reset();
        }

        rolSeleccionado = rol;

        const esFamiliar = rol === "familiar";

        botonFamiliar.classList.toggle("activo", esFamiliar);
        botonDocente.classList.toggle("activo", !esFamiliar);

        botonFamiliar.setAttribute(
            "aria-pressed",
            String(esFamiliar)
        );

        botonDocente.setAttribute(
            "aria-pressed",
            String(!esFamiliar)
        );

        campoInstitucion.hidden = esFamiliar;
        inputInstitucion.required = !esFamiliar;
        inputInstitucion.disabled = esFamiliar;

        mensaje.textContent = "";

    }

    // Eventos para seleccionar el rol
    botonFamiliar.addEventListener("click", function () {

        seleccionarRol("familiar");

    });

    botonDocente.addEventListener("click", function () {

        seleccionarRol("docente");

    });


    /* HU-01: VALIDACIÓN Y CREACIÓN DE CUENTA */

    formulario.addEventListener("submit", async function (evento) {

        evento.preventDefault();

        if (!formulario.reportValidity()) {
            return;
        }

        const nombre = nombreRegistro.value.trim();
        const correo = correoRegistro.value.trim();
        const contrasena = contrasenaRegistro.value;

        // Comprobar los campos obligatorios
        if (!nombre || !correo || !contrasena) {

            mensaje.textContent =
                "Completa los campos obligatorios.";

            return;

        }

        // Validar institución cuando el rol sea Docente
        if (rolSeleccionado === "docente" &&
            !inputInstitucion.value.trim()) {

            mensaje.textContent =
                "Ingresa tu institución educativa.";

            inputInstitucion.focus();
            return;

        }

        try {

            // Guardar cuenta ficticia mediante ConectaDemo
            await ConectaDemo.registrar({

                nombre: nombre,
                correo: correo,
                contrasena: contrasena,
                rol: rolSeleccionado,

                institucion: rolSeleccionado === "docente"
                    ? inputInstitucion.value.trim()
                    : ""

            });

            // Limpiar el formulario de registro
            formulario.reset();
            seleccionarRol("familiar");

            // Preparar el formulario de inicio de sesión
            correoLogin.value = correo;
            contrasenaLogin.value = "";

            mensajeLogin.textContent =
                "Cuenta de demostración creada. " +
                "Ahora puedes iniciar sesión.";

            mensajeLogin.hidden = false;

            // Redirigir al inicio de sesión
            window.location.hash = "#inicio-sesion";

        } catch (error) {

            mensaje.textContent = error.message;

        }

    });


    /* HU-01: REINICIAR FORMULARIO DE REGISTRO */

    seleccionarRol("familiar");

    window.addEventListener("hashchange", function () {

        if (window.location.hash === "#registro") {

            seleccionarRol("familiar");

            formulario.reset();
            mensaje.textContent = "";

        }

    });


    /* HU-02: INICIO DE SESIÓN */

    formularioLogin.addEventListener("submit", async function (evento) {

        evento.preventDefault();

        if (!formularioLogin.reportValidity()) {
            return;
        }

        const correo = correoLogin.value.trim();
        const contrasena = contrasenaLogin.value;

        // Validar campos obligatorios
        if (!correo || !contrasena) {

            mensajeLogin.textContent =
                "Completa todos los campos obligatorios.";

            mensajeLogin.hidden = false;
            return;

        }

        try {

            // Comprobar credenciales ficticias
            const cuenta = await ConectaDemo.ingresar(
                correo,
                contrasena
            );

            if (!cuenta) {

                mensajeLogin.textContent =
                    "Correo o contraseña de demostración incorrectos.";

                mensajeLogin.hidden = false;
                return;

            }


            /* HU-02: REDIRECCIÓN SEGÚN EL ROL */

            if (cuenta.rol === "familiar") {

                formularioLogin.reset();

                mensajeLogin.textContent = "";
                mensajeLogin.hidden = true;

                // Acceder a los perfiles infantiles
                window.location.hash = "#perfiles";

            } else if (cuenta.rol === "docente") {

                mensajeLogin.textContent =
                    "Bienvenido al prototipo, " +
                    cuenta.nombre +
                    ". El área Docente se implementará " +
                    "en las siguientes historias de usuario.";

                mensajeLogin.hidden = false;

                formularioLogin.reset();

            }

        } catch (error) {

            mensajeLogin.textContent =
                "No se pudo completar el ingreso de demostración.";

            mensajeLogin.hidden = false;

            console.error(error);

        }

    });


    /* HU-02: LIMPIAR MENSAJES AL ESCRIBIR */

    [correoLogin, contrasenaLogin].forEach(function (campo) {

        campo.addEventListener("input", function () {

            mensajeLogin.hidden = true;
            mensajeLogin.textContent = "";

        });

    });

});
