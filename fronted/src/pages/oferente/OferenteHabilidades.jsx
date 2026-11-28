import { useState, useEffect } from 'react'
import { api } from '../../services/api.js'

function Estrellas({ nivel, max = 5 }) {
    return (
        <span style={{ fontSize: '1.15rem', letterSpacing: '.08em' }}>
            {Array.from({ length: max }, (_, i) => (
                <span key={i} style={{ color: i < nivel ? '#FDE188' : 'rgba(255,255,255,0.2)' }}>
                    ★
                </span>
            ))}
            <span style={{ fontSize: '.8rem', color: 'rgba(255,255,255,0.5)', marginLeft: '.4rem' }}>
                ({nivel}/{max})
            </span>
        </span>
    )
}

export default function OferenteHabilidades() {
    const [hojas,   setHojas]   = useState([])
    const [mis,     setMis]     = useState([])
    const [caracId, setCaracId] = useState('')
    const [nivel,   setNivel]   = useState(3)
    const [msg,     setMsg]     = useState(null)
    const [err,     setErr]     = useState('')

    useEffect(() => {
        api.hojas().then(setHojas).catch(console.error)
        cargarMias()
    }, [])

    async function cargarMias() {
        api.misHabilidades().then(setMis).catch(console.error)
    }

    async function agregar(e) {
        e.preventDefault()
        setErr(''); setMsg(null)
        try {
            await api.agregarHabilidad({ caracId: Number(caracId), nivel: Number(nivel) })
            setMsg('Habilidad registrada.')
            setCaracId('')
            setNivel(3)
            cargarMias()
        } catch (ex) { setErr(ex.message) }
    }

    return (
        <div className="page">
            <h1 className="page-title">Mis Habilidades</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '2rem', alignItems: 'start' }}>
                {/* Formulario */}
                <div className="form-card" style={{ maxWidth: '100%' }}>
                    <h3 className="section-title">Agregar / actualizar</h3>
                    {msg && <div className="alert alert-success">{msg}</div>}
                    {err && <div className="alert alert-error">{err}</div>}
                    <form onSubmit={agregar}>
                        <div className="form-group">
                            <label>Característica</label>
                            <select value={caracId} onChange={e => setCaracId(e.target.value)} required>
                                <option value="">— seleccionar —</option>
                                {hojas.map(h => (
                                    <option key={h.id} value={h.id}>{h.nombre}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Nivel (1-5)</label>
                            <select value={nivel} onChange={e => setNivel(Number(e.target.value))}>
                                {[1, 2, 3, 4, 5].map(n => (
                                    <option key={n} value={n}>Nivel {n} — {'★'.repeat(n)}{'☆'.repeat(5 - n)}</option>
                                ))}
                            </select>
                        </div>

                        {/* Preview de estrellas seleccionadas */}
                        {nivel > 0 && (
                            <div style={{ marginBottom: '1rem', padding: '.5rem', background: 'rgba(253,225,136,0.08)', borderRadius: 6 }}>
                                <Estrellas nivel={Number(nivel)} />
                            </div>
                        )}

                        <button className="btn btn-primary" style={{ width: '100%' }} type="submit">
                            Guardar habilidad
                        </button>
                    </form>
                </div>

                {/* Tabla de habilidades */}
                <div>
                    <h3 className="section-title">Habilidades registradas</h3>
                    {mis.length === 0
                        ? <p style={{ color: 'rgba(255,255,255,0.4)' }}>Aún no tenés habilidades registradas.</p>
                        : (
                            <div className="table-wrap">
                                <table>
                                    <thead>
                                    <tr>
                                        <th>Característica</th>
                                        <th>Nivel</th>
                                        <th>Valoración</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {mis.map(h => (
                                        <tr key={h.id}>
                                            <td><strong>{h.caracteristica?.nombre}</strong></td>
                                            <td>
                                                    <span style={{
                                                        background: 'rgba(124,58,237,0.25)',
                                                        border: '1px solid rgba(124,58,237,0.4)',
                                                        borderRadius: 12,
                                                        padding: '2px 10px',
                                                        fontSize: '.82rem',
                                                        color: '#c4b5fd'
                                                    }}>
                                                        {h.nivel}/5
                                                    </span>
                                            </td>
                                            <td><Estrellas nivel={h.nivel} /></td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    )
}