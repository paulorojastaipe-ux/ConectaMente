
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


/* HU-19: Progreso independiente por cuenta, perfil infantil y actividad. */
ConectaDemo.claveProgresoDificultades = "conectamente_progreso_dificultades_v1";
ConectaDemo.progresoDificultad = function (actividadId) {
    const cuenta = this.cuentaActual();
    const perfil = this.perfilActivo();
    if (!cuenta || !perfil) return { completados: [], maximo: 1 };
    let datos = {};
    try { datos = JSON.parse(localStorage.getItem(this.claveProgresoDificultades) || "{}"); }
    catch (_) { datos = {}; }
    const clave = [cuenta.id, perfil.id, Number(actividadId)].join(":");
    const completados = Array.isArray(datos[clave]) ? datos[clave].filter(n => [1, 2, 3].includes(n)) : [];
    const maximo = completados.includes(1) ? (completados.includes(2) ? 3 : 2) : 1;
    return { completados, maximo };
};
ConectaDemo.registrarDificultadCompletada = function (actividadId, nivel) {
    const cuenta = this.cuentaActual();
    const perfil = this.perfilActivo();
    if (!cuenta || !perfil || ![1, 2, 3].includes(Number(nivel))) return false;
    const anterior = this.progresoDificultad(actividadId);
    if (Number(nivel) > anterior.maximo) return false;
    let datos = {};
    try { datos = JSON.parse(localStorage.getItem(this.claveProgresoDificultades) || "{}"); }
    catch (_) { datos = {}; }
    const clave = [cuenta.id, perfil.id, Number(actividadId)].join(":");
    datos[clave] = [...new Set([...anterior.completados, Number(nivel)])];
    localStorage.setItem(this.claveProgresoDificultades, JSON.stringify(datos));
    return true;
};

/* HU-31: REGISTRO DE ACTIVIDADES REALIZADAS */

ConectaDemo.claveHistorialActividades =
    "conectamente_historial_actividades_v1";

ConectaDemo.claveIntentoActivo =
    "conectamente_intento_activo_v1";

ConectaDemo.obtenerHistorialActividades = function () {
    try {
        const datos = JSON.parse(
            localStorage.getItem(this.claveHistorialActividades) || "[]"
        );

        return Array.isArray(datos) ? datos : [];
    } catch (error) {
        return [];
    }
};

ConectaDemo.guardarHistorialActividades = function (historial) {
    localStorage.setItem(
        this.claveHistorialActividades,
        JSON.stringify(historial)
    );
};

ConectaDemo.historialPerfilActivo = function () {
    const cuenta = this.cuentaActual();
    const perfil = this.perfilActivo();

    if (!cuenta || !perfil) return [];

    return this.obtenerHistorialActividades().filter(function (intento) {
        return intento.cuentaId === cuenta.id &&
            intento.perfilId === perfil.id;
    });
};

ConectaDemo.intentoActivo = function () {
    const cuenta = this.cuentaActual();
    const perfil = this.perfilActivo();

    if (!cuenta || !perfil) return null;

    const id = sessionStorage.getItem(this.claveIntentoActivo);

    return this.obtenerHistorialActividades().find(function (intento) {
        return intento.id === id &&
            intento.cuentaId === cuenta.id &&
            intento.perfilId === perfil.id &&
            intento.estado !== "completada";
    }) || null;
};

ConectaDemo.registrarInicioIntento = function (
    actividadId,
    actividadNombre,
    nivel
) {
    const cuenta = this.cuentaActual();
    const perfil = this.perfilActivo();

    if (!cuenta || !perfil) {
        throw new Error("Selecciona un perfil infantil.");
    }

    const actividad = Number(actividadId);
    const dificultad = Number(nivel);

    if (![1, 2, 3].includes(actividad) ||
        ![1, 2, 3].includes(dificultad) ||
        (actividad !== 1 && dificultad !== 1)) {
        throw new Error("Actividad o dificultad no válida.");
    }

    const anterior = this.intentoActivo();

    if (anterior) {
        this.actualizarIntento(anterior.id, {
            estado: "pausada"
        });
    }

    const intento = {
        id: crypto.randomUUID(),
        cuentaId: cuenta.id,
        perfilId: perfil.id,
        actividadId: actividad,
        actividadNombre: String(actividadNombre),
        nivel: dificultad,
        estado: "en_curso",
        etapasCompletadas: 0,
        totalEtapas: 3,
        fechaInicio: new Date().toISOString(),
        fechaFinalizacion: null,
        respuestasPorEtapa: [
            { etapa: 1, correctas: 0, reintentos: 0, resuelta: false },
            { etapa: 2, correctas: 0, reintentos: 0, resuelta: false },
            { etapa: 3, correctas: 0, reintentos: 0, resuelta: false }
        ]
    };

    const historial = this.obtenerHistorialActividades();
    historial.push(intento);

    this.guardarHistorialActividades(historial);

    sessionStorage.setItem(
        this.claveIntentoActivo,
        intento.id
    );

    return intento;
};

ConectaDemo.actualizarIntento = function (id, cambios) {
    const cuenta = this.cuentaActual();
    const perfil = this.perfilActivo();

    if (!cuenta || !perfil) return null;

    const historial = this.obtenerHistorialActividades();

    const intento = historial.find(function (registro) {
        return registro.id === id &&
            registro.cuentaId === cuenta.id &&
            registro.perfilId === perfil.id;
    });

    if (!intento || intento.estado === "completada") {
        return null;
    }

    if (cambios.etapasCompletadas !== undefined) {
        const cantidad = Number(cambios.etapasCompletadas);

        if (!Number.isInteger(cantidad) ||
            cantidad < intento.etapasCompletadas ||
            cantidad > 3) {
            return null;
        }

        intento.etapasCompletadas = cantidad;
    }

    if (cambios.estado === "pausada" ||
        cambios.estado === "en_curso") {
        intento.estado = cambios.estado;
    }

    this.guardarHistorialActividades(historial);

    return intento;
};

ConectaDemo.registrarEtapaCompletada = function (cantidad) {
    const intento = this.intentoActivo();

    if (!intento) return null;

    return this.actualizarIntento(intento.id, {
        etapasCompletadas: cantidad,
        estado: "en_curso"
    });
};

ConectaDemo.pausarIntento = function () {
    const intento = this.intentoActivo();

    if (!intento) return null;

    return this.actualizarIntento(intento.id, {
        estado: "pausada"
    });
};

ConectaDemo.finalizarIntento = function () {
    const intento = this.intentoActivo();

    if (!intento || intento.etapasCompletadas !== 3) {
        return null;
    }

    const historial = this.obtenerHistorialActividades();

    const registro = historial.find(function (elemento) {
        return elemento.id === intento.id &&
            elemento.cuentaId === intento.cuentaId &&
            elemento.perfilId === intento.perfilId;
    });

    if (!registro || registro.estado === "completada") {
        return null;
    }

    registro.estado = "completada";
    registro.fechaFinalizacion = new Date().toISOString();

    this.guardarHistorialActividades(historial);

    sessionStorage.removeItem(this.claveIntentoActivo);

    return registro;
};

/* HU-31 CA02: RECUPERAR ACTIVIDADES PAUSADAS */

ConectaDemo.buscarIntentoPausado = function (actividadId) {
    return this.historialPerfilActivo()
        .filter(function (intento) {
            return intento.actividadId === Number(actividadId) &&
                intento.estado === "pausada";
        })
        .sort(function (a, b) {
            return new Date(b.fechaInicio) - new Date(a.fechaInicio);
        })[0] || null;
};

ConectaDemo.reanudarIntento = function (id) {
    const cuenta = this.cuentaActual();
    const perfil = this.perfilActivo();

    if (!cuenta || !perfil) return null;

    const historial = this.obtenerHistorialActividades();

    const intento = historial.find(function (registro) {
        return registro.id === id &&
            registro.cuentaId === cuenta.id &&
            registro.perfilId === perfil.id &&
            registro.estado === "pausada";
    });

    if (!intento) return null;

    intento.estado = "en_curso";

    this.guardarHistorialActividades(historial);

    sessionStorage.setItem(
        this.claveIntentoActivo,
        intento.id
    );

    return intento;
};

/* HU-33: RESPUESTAS REALES POR ETAPA E INTENTO */
ConectaDemo.registrarRespuestaEtapa = function (numeroEtapa, correcta) {
    const intento = this.intentoActivo();
    const etapa = Number(numeroEtapa);
    if (!intento || !Number.isInteger(etapa) || etapa < 1 || etapa > 3 ||
        typeof correcta !== "boolean" || etapa <= intento.etapasCompletadas) return null;

    const historial = this.obtenerHistorialActividades();
    const registro = historial.find(item => item.id === intento.id &&
        item.cuentaId === intento.cuentaId && item.perfilId === intento.perfilId &&
        item.estado !== "completada");
    if (!registro) return null;
    if (!Array.isArray(registro.respuestasPorEtapa)) {
        registro.respuestasPorEtapa = [1, 2, 3].map(n => ({
            etapa: n, correctas: 0, reintentos: 0, resuelta: false
        }));
    }
    const datos = registro.respuestasPorEtapa[etapa - 1];
    if (!datos || datos.resuelta) return null;
    if (correcta) datos.correctas += 1;
    else datos.reintentos += 1;
    this.guardarHistorialActividades(historial);
    return datos;
};

ConectaDemo.marcarEtapaResuelta = function (numeroEtapa) {
    const intento = this.intentoActivo();
    const etapa = Number(numeroEtapa);
    if (!intento || !Number.isInteger(etapa) || etapa < 1 || etapa > 3 ||
        etapa !== intento.etapasCompletadas + 1) return null;
    const historial = this.obtenerHistorialActividades();
    const registro = historial.find(item => item.id === intento.id &&
        item.cuentaId === intento.cuentaId && item.perfilId === intento.perfilId);
    if (!registro) return null;
    if (!Array.isArray(registro.respuestasPorEtapa)) {
        registro.respuestasPorEtapa = [1, 2, 3].map(n => ({
            etapa: n, correctas: 0, reintentos: 0, resuelta: false
        }));
    }
    registro.respuestasPorEtapa[etapa - 1].resuelta = true;
    registro.etapasCompletadas = etapa;
    registro.estado = "en_curso";
    this.guardarHistorialActividades(historial);
    return registro;
};
