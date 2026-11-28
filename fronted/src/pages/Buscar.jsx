import { useState, useEffect } from 'react'
import { api } from '../services/api.js'

function CaracNode({ nodo, seleccionados, onToggle }) {
    const [abierto, setAbierto] = useState(false)
    const tieneHijos = nodo.hijos && nodo.hijos.length > 0
    const esHoja = !tieneHijos

    return (
        <li>
            <label>
                {tieneHijos && (
                    <button type="button" className="toggle-btn" onClick={() => setAbierto(!abierto)}>
                        {abierto ? '▾' : '▸'}
                    </button>
                )}
                {esHoja && (
                    <input type="checkbox"
                           checked={seleccionados.includes(nodo.id)}
                           onChange={() => onToggle(nodo.id)} />
                )}
                <span style={{ paddingLeft: esHoja ? 0 : '.5rem', fontWeight: tieneHijos ? 600 : 400 }}>
                    {nodo.nombre}
                </span>
            </label>
            {tieneHijos && abierto && (
                <ul>
                    {nodo.hijos.map(h => (
                        <CaracNode key={h.id} nodo={h} seleccionados={seleccionados} onToggle={onToggle} />
                    ))}
                </ul>
            )}
        </li>
    )
}

export default function Buscar() {
    const [arbol,        setArbol]        = useState([])
    const [seleccionados, setSeleccionados] = useState([])
    const [resultados,   setResultados]   = useState(null)
    const [loading,      setLoading]      = useState(false)

    useEffect(() => { cargarArbol() }, [])

    async function cargarArbol() {
        try {
            const raices = await api.raices()
            const conHijos = await Promise.all(raices.map(r => cargarHijos(r)))
            setArbol(conHijos)
        } catch (e) { console.error(e) }
    }

    async function cargarHijos(nodo) {
        try {
            const hijos = await api.hijos(nodo.id)
            const hijosConHijos = await Promise.all(hijos.map(h => cargarHijos(h)))
            return { ...nodo, hijos: hijosConHijos }
        } catch { return { ...nodo, hijos: [] } }
    }

    function toggleId(id) {
        setSeleccionados(prev =>
            prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
        )
    }

    async function buscar() {
        if (seleccionados.length === 0) return
        setLoading(true)
        try {
            const res = await api.buscarPuestos(seleccionados)
            setResultados(res)
        } catch (e) { console.error(e) }
        finally { setLoading(false) }
    }

    return (
        <div className="page">
            <h1 className="page-title">Buscar Puestos</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '2rem', alignItems: 'start' }}>
                {/* Árbol de filtros */}
                <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius)', border: '1px solid rgba(255,255,255,0.1)', padding: '1.25rem' }}>
                    <h3 className="section-title" style={{ marginBottom: '.75rem' }}>Características</h3>
                    <div className="tree">
                        <ul style={{ paddingLeft: 0 }}>
                            {arbol.map(n => (
                                <CaracNode key={n.id} nodo={n} seleccionados={seleccionados} onToggle={toggleId} />
                            ))}
                        </ul>
                    </div>
                    <div className="mt2">
                        <button className="btn btn-primary" onClick={buscar}
                                disabled={seleccionados.length === 0 || loading}>
                            {loading ? <span className="spinner" /> : 'Buscar'}
                        </button>
                        {seleccionados.length > 0 && (
                            <button className="btn btn-outline btn-sm" style={{ marginLeft: '.5rem' }}
                                    onClick={() => { setSeleccionados([]); setResultados(null) }}>
                                Limpiar
                            </button>
                        )}
                    </div>
                    {seleccionados.length > 0 && (
                        <div style={{ marginTop: '.75rem', fontSize: '.8rem', color: 'var(--cyan)' }}>
                            {seleccionados.length} característica(s) seleccionada(s)
                        </div>
                    )}
                </div>

                {}
                <div>
                    {resultados === null && (
                        <div style={{ color: 'rgba(255,255,255,0.4)', marginTop: '2rem', textAlign: 'center' }}>
                            <p>Seleccioná características y presioná <strong>Buscar</strong>.</p>
                        </div>
                    )}

                    {resultados !== null && resultados.length === 0 && (
                        <div className="alert alert-info">No se encontraron puestos con esas características.</div>
                    )}

                    {resultados && resultados.length > 0 && (
                        <>
                            <h3 className="section-title">
                                {resultados.length} resultado(s) encontrado(s)
                            </h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                                {resultados.map(p => (
                                    <div key={p.id} style={{
                                        background: 'rgba(255,255,255,0.06)',
                                        border: '1px solid rgba(255,255,255,0.12)',
                                        borderRadius: 10,
                                        padding: '1rem',
                                        flex: '1 1 220px',
                                        maxWidth: 280,
                                    }}>
                                        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>
                                            {p.empresa?.nombre}
                                        </div>
                                        <div style={{ color: 'var(--cyan)', fontWeight: 700, fontSize: 14, marginBottom: 6 }}>
                                            {p.descripcion}
                                        </div>
                                        <div style={{ color: '#4dffb0', fontWeight: 600, marginBottom: 8 }}>
                                            ₡ {p.salario?.toLocaleString()}
                                        </div>
                                        {p.requisitos && p.requisitos.length > 0 && (
                                            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 8 }}>
                                                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: 4 }}>
                                                    Requisitos
                                                </div>
                                                <ul style={{ paddingLeft: 14, margin: 0 }}>
                                                    {p.requisitos.map(r => (
                                                        <li key={r.id} style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', marginBottom: 3 }}>
                                                            {r.caracteristica?.nombre}
                                                            <span style={{ color: 'var(--cyan)', marginLeft: 4, fontSize: 11 }}>
                                                                niv. {r.nivelRequerido}
                                                            </span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}