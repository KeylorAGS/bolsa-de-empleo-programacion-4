import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router'
import { api } from '../../services/api.js'

export default function Candidatos() {
  const [params]     = useSearchParams()
  const puestoId     = params.get('puestoId')
  const [candidatos, setCandidatos] = useState([])
  const [loading,    setLoading]    = useState(true)
  const [error,      setError]      = useState('')

  useEffect(() => {
    if (!puestoId) return
    api.candidatos(puestoId)
      .then(setCandidatos)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [puestoId])

  return (
    <div className="page">
      <h1 className="page-title">Candidatos para el puesto</h1>
      <Link to="/empresa/puestos" className="btn btn-outline btn-sm mb1">← Volver</Link>

      {loading && <div className="text-center mt2"><span className="spinner" /></div>}
      {error   && <div className="alert alert-error">{error}</div>}

      {!loading && candidatos.length === 0 && !error && (
        <div className="alert alert-info">No se encontraron candidatos que coincidan con este puesto.</div>
      )}

      {candidatos.length > 0 && (
        <div className="table-wrap mt2">
          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Coincidencia</th>
                <th>Requisitos</th>
                <th>Detalle</th>
              </tr>
            </thead>
            <tbody>
              {candidatos.map((c, i) => (
                <tr key={i}>
                  <td>{c.oferente.nombre} {c.oferente.primerApellido}</td>
                  <td>{c.oferente.correo}</td>
                  <td style={{ minWidth: 150 }}>
                    <div style={{ fontSize: '.85rem', marginBottom: '.25rem' }}>
                      {c.requisitoCumplidos}/{c.requisitosTotal} —{' '}
                      <strong>{c.porcentaje.toFixed(0)}%</strong>
                    </div>
                    <div className="pct-bar">
                      <div className="pct-fill" style={{ width: c.porcentaje + '%' }} />
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${c.porcentaje >= 80 ? 'badge-green' : c.porcentaje >= 50 ? 'badge-blue' : 'badge-gray'}`}>
                      {c.porcentaje >= 80 ? 'Alto' : c.porcentaje >= 50 ? 'Medio' : 'Bajo'}
                    </span>
                  </td>
                  <td>
                    <Link className="btn btn-secondary btn-sm"
                      to={`/empresa/oferentes/${c.oferente.identificacion}`}>
                      Ver perfil
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
