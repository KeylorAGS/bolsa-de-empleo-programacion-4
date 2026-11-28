import { useState, useEffect } from 'react'
import { api } from '../../services/api.js'

function NodoArbol({ nodo, onEntrar, nivel = 0 }) {
    const [abierto, setAbierto] = useState(nivel === 0)
    const tieneHijos = nodo.hijos && nodo.hijos.length > 0

    return (
        <li style={{ margin: '.3rem 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem' }}>
                {tieneHijos
                    ? <button className="toggle-btn" onClick={() => setAbierto(!abierto)}>
                        {abierto ? '▾' : '▸'}
                    </button>
                    : <span style={{ display: 'inline-block', width: 18 }} />
                }
                <span style={{ fontWeight: tieneHijos ? 700 : 400 }}>{nodo.nombre}</span>
                {/* Mostrar padre si tiene */}
                {nodo.padreNombre && (
                    <span style={{ fontSize: '.75rem', color: 'rgba(255,255,255,0.4)', fontStyle: 'italic' }}>
                        (hijo de: {nodo.padreNombre})
                    </span>
                )}
                <button className="btn btn-outline btn-sm" style={{ marginLeft: '.5rem' }}
                        onClick={() => onEntrar(nodo)}>
                    + hijo
                </button>
            </div>
            {tieneHijos && abierto && (
                <ul style={{ paddingLeft: '1.5rem', marginTop: '.25rem' }}>
                    {nodo.hijos.map(h => (
                        <NodoArbol key={h.id} nodo={{ ...h, padreNombre: nodo.nombre }}
                                   onEntrar={onEntrar} nivel={nivel + 1} />
                    ))}
                </ul>
            )}
        </li>
    )
}

export default function AdminCaracteristicas() {
    const [arbol,  setArbol]  = useState([])
    const [padre,  setPadre]  = useState(null)
    const [nombre, setNombre] = useState('')
    const [msg,    setMsg]    = useState(null)
    const [err,    setErr]    = useState('')

    useEffect(() => { cargar() }, [])

    async function cargar() {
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

    async function crear(e) {
        e.preventDefault()
        setErr(''); setMsg(null)
        try {
            await api.crearCaracteristica(nombre, padre?.id || null)
            setMsg(`Característica "${nombre}" creada${padre ? ` bajo "${padre.nombre}"` : ' como raíz'}.`)
            setNombre('')
            setPadre(null)
            cargar()
        } catch (ex) { setErr(ex.message) }
    }

    return (
        <div className="page">
            <h1 className="page-title">Características</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem', alignItems: 'start' }}>
                {/* Árbol */}
                <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius)', border: '1px solid rgba(255,255,255,0.1)', padding: '1.5rem' }}>
                    <h3 className="section-title">Árbol de características</h3>
                    <div className="tree">
                        <ul style={{ paddingLeft: 0 }}>
                            {arbol.map(n => (
                                <NodoArbol key={n.id} nodo={n} onEntrar={n => setPadre(n)} />
                            ))}
                        </ul>
                    </div>
                    <button className="btn btn-outline btn-sm mt2" onClick={() => setPadre(null)}>
                        + Nueva raíz
                    </button>
                </div>

                {/* Formulario */}
                <div className="form-card" style={{ maxWidth: '100%' }}>
                    <h3 className="section-title">
                        {padre ? `Agregar hijo de "${padre.nombre}"` : 'Nueva categoría raíz'}
                    </h3>

                    {msg && <div className="alert alert-success">{msg}</div>}
                    {err && <div className="alert alert-error">{err}</div>}

                    <form onSubmit={crear}>
                        <div className="form-group">
                            <label>Nombre</label>
                            <input value={nombre} onChange={e => setNombre(e.target.value)} required autoFocus />
                        </div>
                        {padre && (
                            <div className="form-group">
                                <label>Padre</label>
                                <input value={padre.nombre} readOnly
                                       style={{ background: 'rgba(0,212,255,0.1)', color: 'var(--cyan)', borderColor: 'var(--cyan)' }} />
                            </div>
                        )}
                        <button className="btn btn-primary" style={{ width: '100%' }} type="submit">
                            Crear característica
                        </button>
                        {padre && (
                            <button type="button" className="btn btn-outline mt1" style={{ width: '100%' }}
                                    onClick={() => setPadre(null)}>
                                Crear como raíz
                            </button>
                        )}
                    </form>
                </div>
            </div>
        </div>
    )
}