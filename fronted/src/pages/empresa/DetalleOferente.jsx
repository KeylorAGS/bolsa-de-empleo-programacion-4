import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router'
import { api } from '../../services/api.js'

const BACKEND = 'http://localhost:8080'

function Estrellas({ nivel, max = 5 }) {
    return (
        <span style={{ fontSize: '1.1rem', letterSpacing: '.06em' }}>
            {Array.from({ length: max }, (_, i) => (
                <span key={i} style={{ color: i < nivel ? '#FDE188' : 'rgba(255,255,255,0.2)' }}>★</span>
            ))}
            <span style={{ fontSize: '.78rem', color: 'rgba(255,255,255,0.45)', marginLeft: '.3rem' }}>
                ({nivel}/{max})
            </span>
        </span>
    )
}

export default function DetalleOferente() {
    const { id } = useParams()
    const [data,    setData]    = useState(null)
    const [loading, setLoading] = useState(true)
    const [errCV,   setErrCV]   = useState('')

    useEffect(() => {
        api.verOferente(id)
            .then(setData)
            .catch(console.error)
            .finally(() => setLoading(false))
    }, [id])

    function verCurriculo() {
        const token = JSON.parse(localStorage.getItem('session'))?.token
        fetch(`${BACKEND}/api/oferente/curriculo/${id}`, {
            headers: { Authorization: 'Bearer ' + token }
        })
            .then(res => {
                if (!res.ok) throw new Error('No se pudo obtener el CV')
                return res.blob()
            })
            .then(blob => {
                const url = URL.createObjectURL(blob)
                window.open(url, '_blank')
            })
            .catch(e => setErrCV(e.message))
    }

    if (loading) return <div className="page text-center mt2"><span className="spinner" /></div>
    if (!data)   return <div className="page"><div className="alert alert-error">No encontrado</div></div>

    const { oferente, habilidades } = data

    return (
        <div className="page">
            <Link to={-1} className="btn btn-outline btn-sm mb1">← Volver</Link>
            <h1 className="page-title">{oferente.nombre} {oferente.primerApellido}</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                {/* Datos personales */}
                <div className="form-card" style={{ maxWidth: '100%' }}>
                    <h3 className="section-title">Datos personales</h3>
                    <table style={{ boxShadow: 'none', background: 'transparent' }}>
                        <tbody>
                        {[
                            ['Identificación', oferente.identificacion],
                            ['Correo',         oferente.correo],
                            ['Teléfono',       oferente.telefono],
                            ['Nacionalidad',   oferente.nacionalidad],
                            ['Residencia',     oferente.lugarResidencia],
                        ].map(([k, v]) => (
                            <tr key={k}>
                                <td style={{ fontWeight: 600, color: 'var(--cyan)', width: '40%', border: 'none' }}>{k}</td>
                                <td style={{ border: 'none' }}>{v || '—'}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>

                    {errCV && <div className="alert alert-error mt1">{errCV}</div>}

                    {oferente.curriculoPdf ? (
                        <button className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }}
                                onClick={verCurriculo}>
                            📄 Ver Currículo PDF
                        </button>
                    ) : (
                        <div className="alert alert-info" style={{ marginTop: '1rem', fontSize: '.82rem' }}>
                            Este oferente no ha subido su CV.
                        </div>
                    )}
                </div>

                {/* Habilidades */}
                <div className="form-card" style={{ maxWidth: '100%' }}>
                    <h3 className="section-title">Habilidades</h3>
                    {habilidades.length === 0
                        ? <p style={{ color: 'rgba(255,255,255,0.4)' }}>Sin habilidades registradas.</p>
                        : (
                            <table style={{ boxShadow: 'none', background: 'transparent' }}>
                                <thead>
                                <tr>
                                    <th style={{ background: 'rgba(90,30,180,0.4)' }}>Característica</th>
                                    <th style={{ background: 'rgba(90,30,180,0.4)' }}>Valoración</th>
                                </tr>
                                </thead>
                                <tbody>
                                {habilidades.map(h => (
                                    <tr key={h.id}>
                                        <td>{h.caracteristica?.nombre}</td>
                                        <td><Estrellas nivel={h.nivel} /></td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        )
                    }
                </div>
            </div>
        </div>
    )
}