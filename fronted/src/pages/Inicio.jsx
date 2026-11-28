import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { api } from '../services/api.js'

function PuestoCard({ p }) {
    const [hover, setHover] = useState(false)

    return (
        <div
            style={{
                background: hover ? 'rgba(0,212,255,0.08)' : 'rgba(255,255,255,0.07)',
                border: `1px solid ${hover ? 'rgba(0,212,255,0.45)' : 'rgba(255,255,255,0.12)'}`,
                borderRadius: 10,
                padding: '16px',
                flex: '1 1 180px',
                position: 'relative',
                transition: 'all 0.3s ease',
                transform: hover ? 'translateY(-4px)' : 'none',
                boxShadow: hover ? '0 12px 32px rgba(0,0,0,0.55)' : '0 4px 12px rgba(0,0,0,0.3)',
                cursor: 'default',
                zIndex: hover ? 10 : 1,
            }}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
        >
            {/* Contenido fijo de la card */}
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginBottom: 4 }}>
                {p.empresa?.nombre}
            </div>
            <div style={{ color: '#00d4ff', fontWeight: 'bold', fontSize: 14, marginBottom: 6 }}>
                {p.descripcion}
            </div>
            <div style={{ color: '#4dffb0', fontWeight: 'bold', marginBottom: 8 }}>
                ₡ {p.salario?.toLocaleString()}
            </div>
            <div style={{
                fontSize: 11,
                color: 'rgba(255,255,255,0.3)',
                fontStyle: 'italic',
                transition: 'opacity 0.3s ease',
                opacity: hover ? 0 : 1,
            }}>
            </div>

            {/* Panel de requisitos flotante - no empuja otras cards */}
            <div style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                marginTop: 6,
                background: 'rgba(10,6,30,0.97)',
                border: '1px solid rgba(0,212,255,0.35)',
                borderRadius: 8,
                padding: '12px 14px',
                boxShadow: '0 10px 32px rgba(0,0,0,0.7)',
                opacity: hover ? 1 : 0,
                transform: hover ? 'translateY(0)' : 'translateY(-8px)',
                transition: 'opacity 0.25s ease, transform 0.25s ease',
                pointerEvents: 'none',
                zIndex: 20,
                minWidth: 180,
            }}>
                <div style={{
                    fontSize: 10,
                    color: 'rgba(255,255,255,0.45)',
                    textTransform: 'uppercase',
                    letterSpacing: '.06em',
                    marginBottom: 8,
                }}>
                    Requisitos
                </div>

                {p.requisitos && p.requisitos.length > 0 ? (
                    <ul style={{ paddingLeft: 14, margin: 0 }}>
                        {p.requisitos.map(r => (
                            <li key={r.id} style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', marginBottom: 4 }}>
                                {r.caracteristica?.nombre}
                                <span style={{
                                    background: 'rgba(0,212,255,0.15)',
                                    color: '#00d4ff',
                                    border: '1px solid rgba(0,212,255,0.3)',
                                    borderRadius: 10,
                                    padding: '1px 6px',
                                    fontSize: 10,
                                    marginLeft: 6,
                                    fontWeight: 'bold',
                                }}>
                  niv. {r.nivelRequerido}
                </span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', margin: 0 }}>
                        Sin requisitos específicos
                    </p>
                )}
            </div>
        </div>
    )
}

export default function Inicio() {
    const [puestos, setPuestos] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        api.ultimos()
            .then(setPuestos)
            .catch(console.error)
            .finally(() => setLoading(false))
    }, [])

    return (
        <>
            <div className="hero">
                <h1>Bolsa de Empleo</h1>
                <p>Conectamos empresas con el talento que necesitan.</p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/buscar" className="btn btn-gold">Buscar Puestos</Link>
                    <Link to="/registro/empresa" className="btn btn-secondary">Soy Empresa</Link>
                    <Link to="/registro/oferente" className="btn btn-secondary">Soy Oferente</Link>
                </div>
            </div>

            <div className="page">
                <h2 className="section-title">Últimas oportunidades publicadas</h2>

                {loading && <div className="text-center mt2"><span className="spinner" /></div>}

                {!loading && puestos.length === 0 && (
                    <p style={{ color: 'rgba(255,255,255,0.4)' }}>No hay puestos disponibles aún.</p>
                )}

                {!loading && puestos.length > 0 && (
                    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', paddingBottom: 120 }}>
                        {puestos.map(p => <PuestoCard key={p.id} p={p} />)}
                    </div>
                )}
            </div>
        </>
    )
}