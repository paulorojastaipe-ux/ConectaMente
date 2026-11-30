
/* HU-01 Y HU-02: DATOS DE DEMOSTRACIÓN */

// Almacenamiento local exclusivo para datos ficticios de demostración.

const ConectaDemo = {

    claveCuentas: "conectamente_cuentas_demo_v1",
    claveSesion: "conectamente_sesion_demo_v1",

    // Recuperar las cuentas creadas
    obtenerCuentas: function () {

        const datos = localStorage.getItem(this.claveCuentas);

        if (!datos) {
            return [];
        }

        try {
            const cuentas = JSON.parse(datos);
            return Array.isArray(cuentas) ? cuentas : [];
        } catch (error) {
            return [];
        }
    },

    // Guardar las cuentas en el navegador
    guardarCuentas: function (cuentas) {

        localStorage.setItem(
            this.claveCuentas,
            JSON.stringify(cuentas)
        );
    },

    // Buscar una cuenta por correo
    buscarCuenta: function (correo) {

        return this.obtenerCuentas().find(function (cuenta) {

            return cuenta.correo === correo.trim().toLowerCase();

        });
    },

    // Crear un verificador de contraseña de prueba
    crearVerificador: async function (contrasena, salExistente) {

        const codificador = new TextEncoder();

        const sal = salExistente
            ? Uint8Array.from(
                salExistente.match(/.{2}/g).map(x => parseInt(x, 16))
            )
            : crypto.getRandomValues(new Uint8Array(16));

        const clave = await crypto.subtle.importKey(
            "raw",
            codificador.encode(contrasena),
            "PBKDF2",
            false,
            ["deriveBits"]
        );

        const resultado = await crypto.subtle.deriveBits(
            {
                name: "PBKDF2",
                salt: sal,
                iterations: 100000,
                hash: "SHA-256"
            },
            clave,
            256
        );

        const convertirHex = function (datos) {

            return Array.from(datos)
                .map(x => x.toString(16).padStart(2, "0"))
                .join("");
        };

        return {
            sal: convertirHex(sal),
            verificador: convertirHex(new Uint8Array(resultado))
        };
    },

    // HU-01: Crear cuenta de demostración
    registrar: async function (datos) {

        const correo = datos.correo.trim().toLowerCase();

        if (this.buscarCuenta(correo)) {
            throw new Error("Este correo ya está registrado.");
        }

        const clave = await this.crearVerificador(datos.contrasena);

        const cuenta = {
            id: crypto.randomUUID(),
            nombre: datos.nombre.trim(),
            correo: correo,
            rol: datos.rol,
            institucion: datos.institucion || "",
            sal: clave.sal,
            verificador: clave.verificador
        };

        const cuentas = this.obtenerCuentas();

        cuentas.push(cuenta);

        this.guardarCuentas(cuentas);

        return cuenta;
    },

    // HU-02: Comprobar credenciales ficticias
    ingresar: async function (correo, contrasena) {

        const cuenta = this.buscarCuenta(correo);

        if (!cuenta) {
            return null;
        }

        const clave = await this.crearVerificador(
            contrasena,
            cuenta.sal
        );

        if (clave.verificador !== cuenta.verificador) {
            return null;
        }

        // Limpiar el perfil seleccionado anteriormente
        sessionStorage.removeItem(this.clavePerfilActivo);

        // Registrar sesión de demostración
        sessionStorage.setItem(
            this.claveSesion,
            cuenta.id
        );

        return cuenta;
    },

    // Obtener la cuenta de demostración activa
    cuentaActual: function () {

        const id = sessionStorage.getItem(this.claveSesion);

        if (!id) {
            return null;
        }

        return this.obtenerCuentas().find(function (cuenta) {
            return cuenta.id === id;
        }) || null;
    },

    // Cerrar la sesión de demostración
    salir: function () {

        sessionStorage.removeItem(this.claveSesion);

        // Limpiar también el perfil infantil seleccionado
        sessionStorage.removeItem(this.clavePerfilActivo);
    }
};


/* HU-04: ALMACENAMIENTO DE PERFILES FICTICIOS */

ConectaDemo.clavePerfiles = "conectamente_perfiles_demo_v1";

// Obtener todos los perfiles de demostración
ConectaDemo.obtenerPerfiles = function () {

    const datos = localStorage.getItem(this.clavePerfiles);

    if (!datos) {
        return [];
    }

    try {

        const perfiles = JSON.parse(datos);

        return Array.isArray(perfiles) ? perfiles : [];

    } catch (error) {

        return [];
    }
};

// Obtener perfiles de la cuenta Familiar activa
ConectaDemo.perfilesActuales = function () {

    const cuenta = this.cuentaActual();

    if (!cuenta || cuenta.rol !== "familiar") {
        return [];
    }

    return this.obtenerPerfiles().filter(function (perfil) {

        return perfil.cuentaId === cuenta.id;

    });
};

// Crear un perfil infantil ficticio
ConectaDemo.guardarPerfil = function (datos) {

    const cuenta = this.cuentaActual();

    if (!cuenta || cuenta.rol !== "familiar") {
        throw new Error(
            "Debes ingresar como Familiar para crear perfiles."
        );
    }

    const nombre = datos.nombre.trim();
    const edad = Number(datos.edad);

    if (!nombre) {
        throw new Error("Ingresa el nombre del niño.");
    }

    if (!Number.isInteger(edad) || edad <= 0) {
        throw new Error(
            "La edad debe ser un número entero mayor que cero."
        );
    }

    const perfil = {
        id: crypto.randomUUID(),
        cuentaId: cuenta.id,
        nombre: nombre,
        edad: edad,
        grado: (datos.grado || "").trim()
    };

    const perfiles = this.obtenerPerfiles();

    perfiles.push(perfil);

    localStorage.setItem(
        this.clavePerfiles,
        JSON.stringify(perfiles)
    );

    return perfil;
};


/* HU-05: SELECCIÓN DEL PERFIL DEL NIÑO */

ConectaDemo.clavePerfilActivo =
    "conectamente_perfil_activo_demo_v1";

// Guardar la selección del perfil
ConectaDemo.seleccionarPerfil = function (perfilId) {

    const cuenta = this.cuentaActual();

    if (!cuenta || cuenta.rol !== "familiar") {
        throw new Error("Debes ingresar como Familiar.");
    }

    const perfil = this.perfilesActuales().find(function (item) {
        return item.id === perfilId;
    });

    if (!perfil) {
        throw new Error("No se encontró el perfil seleccionado.");
    }

    sessionStorage.setItem(
        this.clavePerfilActivo,
        JSON.stringify({
            cuentaId: cuenta.id,
            perfilId: perfil.id
        })
    );

    return perfil;
};

// Recuperar el perfil seleccionado
ConectaDemo.perfilActivo = function () {

    const cuenta = this.cuentaActual();

    if (!cuenta || cuenta.rol !== "familiar") {
        return null;
    }

    const datos = sessionStorage.getItem(this.clavePerfilActivo);

    if (!datos) {
        return null;
    }

    try {

        const seleccion = JSON.parse(datos);

        if (seleccion.cuentaId !== cuenta.id) {
            return null;
        }

        return this.perfilesActuales().find(function (perfil) {
            return perfil.id === seleccion.perfilId;
        }) || null;

    } catch (error) {

        return null;
    }
};


/* HU-06: CONFIGURACIÓN INICIAL */

ConectaDemo.claveConfiguraciones =
    "conectamente_configuraciones_demo_v1";

// Recuperar las configuraciones guardadas
ConectaDemo.obtenerConfiguraciones = function () {

    try {

        const datos = JSON.parse(
            localStorage.getItem(this.claveConfiguraciones)
        );

        return datos &&
            typeof datos === "object" &&
            !Array.isArray(datos) ? datos : {};

    } catch (error) {
        return {};
    }
};

// Obtener la configuración del perfil seleccionado
ConectaDemo.configuracionActual = function () {

    const perfil = this.perfilActivo();

    if (!perfil) {
        return null;
    }

    return this.obtenerConfiguraciones()[perfil.id] || null;
};

// Guardar el nivel y las preferencias del niño
ConectaDemo.guardarConfiguracion = function (nivel, preferencias) {

    const perfil = this.perfilActivo();

    if (!perfil) {
        throw new Error("Selecciona primero un perfil.");
    }

    const nivelNumero = Number(nivel);

    if (![1, 2, 3].includes(nivelNumero)) {
        throw new Error("Selecciona un nivel de dificultad.");
    }

    const opcionesValidas = [
        "imagenes", "sonidos", "musica", "juegos"
    ];

    if (!Array.isArray(preferencias) ||
        preferencias.length === 0 ||
        preferencias.some(p => !opcionesValidas.includes(p))) {

        throw new Error(
            "Selecciona al menos una preferencia válida."
        );
    }

    const configuraciones = this.obtenerConfiguraciones();

    configuraciones[perfil.id] = {
        nivel: nivelNumero,
        preferencias: [...new Set(preferencias)]
    };

    localStorage.setItem(
        this.claveConfiguraciones,
        JSON.stringify(configuraciones)
    );
};
/* HU-11 Y HU-12: SELECCIÓN E INICIO DE ACTIVIDAD */
ConectaDemo.claveActividadSeleccionada =
    "conectamente_actividad_seleccionada_demo_v1";

ConectaDemo.seleccionarActividad = function (actividadId) {
    const cuenta = this.cuentaActual();
    const perfil = this.perfilActivo();

    if (!cuenta || !perfil) {
        throw new Error("Selecciona un perfil infantil.");
    }

    const seleccion = {
        cuentaId: cuenta.id,
        perfilId: perfil.id,
        actividadId: actividadId,
        iniciada: false
    };

    sessionStorage.setItem(
        this.claveActividadSeleccionada,
        JSON.stringify(seleccion)
    );

    return seleccion;
};

ConectaDemo.actividadSeleccionada = function () {
    const cuenta = this.cuentaActual();
    const perfil = this.perfilActivo();

    if (!cuenta || !perfil) {
        return null;
    }

    const datos = sessionStorage.getItem(
        this.claveActividadSeleccionada
    );

    if (!datos) {
        return null;
    }

    try {
        const seleccion = JSON.parse(datos);

        if (seleccion.cuentaId !== cuenta.id ||
            seleccion.perfilId !== perfil.id) {
            return null;
        }

        return seleccion;
    } catch (error) {
        return null;
    }
};

ConectaDemo.iniciarActividad = function (actividadId) {
    const seleccion = this.actividadSeleccionada();

    if (!seleccion || seleccion.actividadId !== actividadId) {
        throw new Error("Primero debes seleccionar la actividad.");
    }

    seleccion.iniciada = true;

    sessionStorage.setItem(
        this.claveActividadSeleccionada,
        JSON.stringify(seleccion)
    );

    return seleccion;
};

ConectaDemo.limpiarActividadSeleccionada = function () {
    sessionStorage.removeItem(
        this.claveActividadSeleccionada
    );
};
