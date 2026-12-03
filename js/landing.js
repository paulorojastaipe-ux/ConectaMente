/* Solo interacciones de la landing pública: navegación, galería y preferencias. */
document.addEventListener('DOMContentLoaded', function () {
    const inicio = document.getElementById('inicio');
    const menu = document.getElementById('landing-navegacion');
    const menuBoton = document.getElementById('landing-menu-toggle');
    const esPublica = () => inicio && !inicio.hidden;
    const cerrarMenu = () => { menu.classList.remove('landing-abierta'); menuBoton.setAttribute('aria-expanded', 'false'); };
    menuBoton.addEventListener('click', () => { const abierto = menu.classList.toggle('landing-abierta'); menuBoton.setAttribute('aria-expanded', String(abierto)); });
    document.querySelectorAll('[data-landing-ir]').forEach(enlace => enlace.addEventListener('click', e => {
        if (!esPublica()) return;
        const destino = document.getElementById(enlace.dataset.landingIr);
        if (!destino) return;
        e.preventDefault(); cerrarMenu();
        destino.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
        history.replaceState(null, '', '#' + destino.id);
    }));
    menu.querySelectorAll('a:not([data-landing-ir])').forEach(a => a.addEventListener('click', cerrarMenu));
    window.addEventListener('hashchange', cerrarMenu);
    // La navegación existente controla los cambios de pantalla; no se modifica.
    const galeria = document.getElementById('landing-galeria');
    const imagen = document.getElementById('landing-galeria-imagen');
    const titulo = document.getElementById('landing-galeria-titulo');
    const descripcion = document.getElementById('landing-galeria-descripcion');
    const contador = document.getElementById('landing-galeria-contador');
    // Cada tarjeta conserva su propia secuencia de evidencias.
    const galerias = [
        [
            ['cebe-colegio.jpg', 'Nuestra visita al CEBE Chorrillos', 'Fachada del CEBE N.° 12 Beato Edmundo Rice, lugar de la validación.'],
            ['visita-cebe-02.jpg', 'Nuestra visita al CEBE Chorrillos', 'Fotografía grupal durante la jornada de visita al CEBE.']
        ],
        [
            ['cebe-ninos-familias.jpg', 'Aprendiendo juntos', 'Niños y familiares exploraron las actividades interactivas de ConectaMente.'],
            ['aprendiendo-juntos-02.jpg', 'Aprendiendo juntos', 'Participantes explorando la plataforma con acompañamiento.'],
            ['aprendiendo-juntos-03.jpg', 'Aprendiendo juntos', 'Intercambio de experiencias durante la visita.'],
            ['aprendiendo-juntos-04.jpg', 'Aprendiendo juntos', 'Acompañamiento de las familias en las actividades.'],
            ['aprendiendo-juntos-05.jpg', 'Aprendiendo juntos', 'Actividad compartida entre una niña, su familia y el equipo.']
        ],
        [
            ['cebe-docentes.jpg', 'Vinculación educativa', 'Acercamiento a la plataforma con la participación de adultos y docentes.'],
            ['vinculacion-educativa-02.jpg', 'Vinculación educativa', 'Otro momento de acompañamiento educativo durante la demostración.']
        ]
    ];
    let galeriaActual = 0;
    let actual = 0;
    function mostrar(i) {
        const evidencias = galerias[galeriaActual];
        actual = (i + evidencias.length) % evidencias.length;
        const e = evidencias[actual];
        imagen.src = '../assets/images/' + e[0];
        imagen.alt = e[2];
        titulo.textContent = e[1];
        descripcion.textContent = e[2];
        contador.textContent = (actual + 1) + ' de ' + evidencias.length;
    }
    document.querySelectorAll('[data-galeria]').forEach(b => b.addEventListener('click', () => {
        galeriaActual = Number(b.dataset.galeria);
        mostrar(0);
        if (typeof galeria.showModal === 'function') galeria.showModal();
    }));
    document.getElementById('landing-galeria-cerrar').addEventListener('click', () => galeria.close());
    document.getElementById('landing-galeria-anterior').addEventListener('click', () => mostrar(actual - 1));
    document.getElementById('landing-galeria-siguiente').addEventListener('click', () => mostrar(actual + 1));
    galeria.addEventListener('click', e => { if (e.target === galeria) galeria.close(); });
    galeria.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') mostrar(actual - 1); if (e.key === 'ArrowRight') mostrar(actual + 1); });
    const acceso = document.getElementById('landing-accesibilidad');
    const boton = document.getElementById('landing-accesibilidad-boton');
    const panel = document.getElementById('landing-accesibilidad-panel');
    const contraste = document.getElementById('landing-contraste');
    const clave = 'conectamente_accesibilidad_landing_v1';
    let prefs = { texto: 'normal', contraste: false };
    try { const saved = JSON.parse(localStorage.getItem(clave) || 'null'); if (saved && ['normal', 'grande', 'muy-grande'].includes(saved.texto)) prefs.texto = saved.texto; if (saved && typeof saved.contraste === 'boolean') prefs.contraste = saved.contraste; } catch (_) { }
    function aplicar() { document.body.dataset.landingTexto = prefs.texto; document.body.dataset.landingContraste = String(prefs.contraste); const op = panel.querySelector('input[name="landing-texto"][value="' + prefs.texto + '"]'); if (op) op.checked = true; contraste.checked = prefs.contraste; try { localStorage.setItem(clave, JSON.stringify(prefs)); } catch (_) { } }
    function cerrar() { panel.hidden = true; boton.setAttribute('aria-expanded', 'false'); }
    boton.addEventListener('click', () => { panel.hidden = !panel.hidden; boton.setAttribute('aria-expanded', String(!panel.hidden)); });
    panel.querySelectorAll('input[name="landing-texto"]').forEach(r => r.addEventListener('change', () => { if (r.checked) { prefs.texto = r.value; aplicar(); } }));
    contraste.addEventListener('change', () => { prefs.contraste = contraste.checked; aplicar(); });
    document.getElementById('landing-restablecer').addEventListener('click', () => { prefs = { texto: 'normal', contraste: false }; aplicar(); });
    document.addEventListener('click', e => { if (!acceso.contains(e.target)) cerrar(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { cerrar(); boton.focus(); } });
    window.addEventListener('hashchange', cerrar);
    aplicar();
});
