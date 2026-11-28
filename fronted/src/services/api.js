const BASE = '/api'

function getToken() {
    const s = localStorage.getItem('session')
    return s ? JSON.parse(s).token : null
}

function headers(extra = {}) {
    const h = { 'Content-Type': 'application/json', ...extra }
    const t = getToken()
    if (t) h['Authorization'] = 'Bearer ' + t
    return h
}

// Maneja automáticamente el caso de token expirado (401) limpiando la sesión y redirigiendo al login
async function request(method, path, body) {
    const opts = { method, headers: headers() }
    if (body !== undefined) opts.body = JSON.stringify(body)
    const res = await fetch(BASE + path, opts)

    // Si el token expiró, limpiar sesión automáticamente
    if (res.status === 401) {
        localStorage.removeItem('session')
        window.location.href = '/login' // o simplemente recargar
    }

    const data = res.headers.get('content-type')?.includes('application/json')
        ? await res.json() : null
    if (!res.ok) throw new Error((data && data.error) || 'Error ' + res.status)
    return data
}

export const api = {
    get:    (path)        => request('GET',    path),
    post:   (path, body)  => request('POST',   path, body),
    put:    (path, body)  => request('PUT',    path, body),
    delete: (path)        => request('DELETE', path),

    login: (usuario, clave) => api.post('/auth/login', { usuario, clave }),

    ultimos:        ()        => api.get('/puestos/ultimos'),
    publicos:       ()        => api.get('/puestos/publicos'),
    buscarPuestos:  (ids)     => api.post('/puestos/buscar', ids),
    raices:         ()        => api.get('/caracteristicas'),
    hojas:          ()        => api.get('/caracteristicas/hojas'),
    hijos:          (id)      => api.get(`/caracteristicas/${id}/hijos`),
    ruta:           (id)      => api.get(`/caracteristicas/${id}/ruta`),

    registrarEmpresa:  (data) => api.post('/registro/empresa',  data),
    registrarOferente: (data) => api.post('/registro/oferente', data),

    miPerfilEmpresa:   ()        => api.get('/empresa/perfil'),
    misPuestos:        (desc)    => api.get('/empresa/puestos' + (desc ? `?descripcion=${desc}` : '')),
    crearPuesto:       (data)    => api.post('/empresa/puestos', data),
    toggleActivo:      (id)      => api.put(`/empresa/puestos/${id}/toggleActivo`),
    togglePublico:     (id)      => api.put(`/empresa/puestos/${id}/togglePublico`),
    candidatos:        (puestoId)=> api.get(`/empresa/candidatos?puestoId=${puestoId}`),
    verOferente:       (id)      => api.get(`/empresa/oferentes/${id}`),

    miPerfilOferente:  ()        => api.get('/oferente/perfil'),
    misHabilidades:    ()        => api.get('/oferente/habilidades'),
    agregarHabilidad:  (data)    => api.post('/oferente/habilidades', data),
    puestosOferente:   ()        => api.get('/oferente/puestos'),

    empresasPendientes:  ()    => api.get('/admin/empresas/pendientes'),
    aprobarEmpresa:      (c)   => api.post('/admin/empresas/aprobar',  { correo: c }),
    oferentesPendientes: ()    => api.get('/admin/oferentes/pendientes'),
    aprobarOferente:     (id)  => api.post('/admin/oferentes/aprobar', { identificacion: id }),
    crearCaracteristica: (nombre, padreId) =>
        api.post('/admin/caracteristicas', { nombre, padreId }),

    subirCurriculo: async (archivo) => {
        const fd = new FormData()
        fd.append('archivo', archivo)
        const res = await fetch(BASE + '/oferente/curriculo', {
            method: 'POST',
            headers: { Authorization: 'Bearer ' + getToken() },
            body: fd
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Error al subir')
        return data
    }
}
