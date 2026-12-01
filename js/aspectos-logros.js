document.addEventListener('DOMContentLoaded', () => {
    const root = document.getElementById('aspectos-logros'), lista = document.getElementById('aspectos-lista'), logros = document.getElementById('logros-lista');
    if (!root || !lista || !logros) return;
    const habilidades = { 'Encuentra el igual': 'Reconocimiento y discriminación visual', 'Ordena los colores': 'Identificación de colores y secuenciación', 'Recuerda la serie': 'Memoria visual y secuenciación' };
    const make = (tag, txt, cl = '') => { const e = document.createElement(tag); e.textContent = txt || ''; e.className = cl; return e };
    function render() {
        if (location.hash !== '#aspectos-logros') return;
        const cuenta = ConectaDemo.cuentaActual(), perfil = ConectaDemo.perfilActivo();
        if (!cuenta || cuenta.rol !== 'familiar' || !perfil) { location.hash = '#perfiles'; return }
        document.getElementById('aspectos-titulo').textContent = 'Aspectos y logros de ' + (perfil.nombre || 'tu perfil');
        const raw = ConectaDemo.historialPerfilActivo(), seen = new Set(), historial = (Array.isArray(raw) ? raw : []).filter(x => { if (!x || x.id == null || seen.has(String(x.id))) return false; seen.add(String(x.id)); return true });
        const grupos = new Map(); let hayRespuestas = false;
        historial.forEach(i => {
            (Array.isArray(i.respuestasPorEtapa) ? i.respuestasPorEtapa : []).forEach((etapa, n) => {
                const c = Number(etapa?.correctas) || 0, r = Number(etapa?.reintentos) || 0; if (c > 0 || r > 0) hayRespuestas = true; if (r <= 0) return;
                const key = String(i.actividadId), nombre = i.actividadNombre || 'Actividad ' + key;
                if (!grupos.has(key)) grupos.set(key, { nombre, registros: [] }); grupos.get(key).registros.push({ i, n, c, r });
            })
        });
        lista.replaceChildren();
        if (!hayRespuestas) lista.append(make('p', 'Aún no hay información suficiente: no se registraron respuestas de actividades.', 'aspectos-aviso'));
        else if (!grupos.size) lista.append(make('p', 'Hay respuestas registradas, pero no se identificaron reintentos. No hay aspectos por reforzar en los registros disponibles.', 'aspectos-aviso'));
        else grupos.forEach(g => {
            const card = make('article', '', 'aspectos-item'); card.append(make('strong', g.nombre), make('p', 'Habilidad: ' + (habilidades[g.nombre] || 'No especificada')),
                make('p', g.registros.reduce((s, x) => s + x.r, 0) + ' reintentos · Posible opción de refuerzo'));
            const btn = make('button', 'Ver evidencia'); btn.type = 'button'; btn.setAttribute('aria-expanded', 'false');
            const detail = make('div', '', 'aspectos-evidencia'); detail.hidden = true; detail.id = 'evidencia-' + String(g.nombre).toLowerCase().replace(/[^a-z0-9]+/g, '-'); btn.setAttribute('aria-controls', detail.id); const ul = make('ul');
            g.registros.forEach(x => { let d = new Date(x.i.fechaInicio); ul.append(make('li', 'Etapa ' + (x.n + 1) + ' · Dificultad ' + x.i.nivel + ' · Correctas: ' + x.c + ' · Reintentos: ' + x.r + ' · ' + (Number.isNaN(d.getTime()) ? 'Sin fecha' : d.toLocaleDateString('es-PE')))) });
            detail.append(ul); btn.addEventListener('click', () => { detail.hidden = !detail.hidden; btn.textContent = detail.hidden ? 'Ver evidencia' : 'Ocultar evidencia'; btn.setAttribute('aria-expanded', String(!detail.hidden)) }); card.append(btn, detail); lista.append(card);
        });
        const finalizados = historial.filter(i => i.estado === 'completada'); const actividades = new Set(finalizados.map(i => String(i.actividadId)));
        const dias = new Set(finalizados.map(i => { const d = new Date(i.fechaFinalizacion); return Number.isNaN(d.getTime()) ? null : [d.getFullYear(), d.getMonth() + 1, d.getDate()].join('-') }).filter(Boolean));
        const niveles = new Set(historial.map(i => Number(i.nivel)).filter(Number.isFinite));
        const badges = [['Primer paso', '⭐', finalizados.length >= 1], ['Tres actividades', '🏅', actividades.size >= 3], ['Cuatro días', '📅', dias.size >= 4], ['Diez actividades', '🏆', finalizados.length >= 10], ['Una semana', '🗓️', dias.size >= 7], ['Nivel 2', '🎖️', niveles.has(2)]];
        logros.replaceChildren(); badges.forEach(([nombre, emoji, ok]) => { const item = make('div', '', 'logro-item ' + (ok ? 'desbloqueado' : 'bloqueado')); item.append(make('span', emoji), make('strong', nombre)); item.setAttribute('aria-label', nombre + (ok ? ': conseguido' : ': pendiente')); logros.append(item) });
        document.getElementById('logros-contador').textContent = badges.filter(x => x[2]).length + ' de 6 logros alcanzados';
    }
    window.addEventListener('hashchange', render); render();
});
