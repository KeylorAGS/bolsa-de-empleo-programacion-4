import { useState, useEffect } from 'react'
import { api } from '../../services/api.js'

export default function AdminOferentes() {
  const [oferentes, setOferentes] = useState([])
  const [claves,    setClaves]    = useState({})
  const [loading,   setLoading]   = useState(true)

  useEffect(() => { cargar() }, [])

  async function cargar() {
    setLoading(true)
    api.oferentesPendientes().then(setOferentes).catch(console.error).finally(() => setLoading(false))
  }

  async function aprobar(id) {
    try {
      const res = await api.aprobarOferente(id)
      setClaves(prev => ({ ...prev, [id]: res.claveGenerada }))
      cargar()
    } catch(e) { alert(e.message) }
  }

  return (
    <div className="page">
      <h1 className="page-title">Oferentes Pendientes de Aprobación</h1>

      {loading && <div className="text-center"><span className="spinner" /></div>}

      {!loading && oferentes.length === 0 && (
        <div className="alert alert-success">No hay oferentes pendientes.</div>
      )}

      {Object.keys(claves).length > 0 && (
        <div style={{ marginBottom: '1rem' }}>
          {Object.entries(claves).map(([id, clave]) => (
            <div key={id} className="alert alert-info">
              ✓ Oferente <strong>{id}</strong> aprobado. Clave temporal: <strong>{clave}</strong>
            </div>
          ))}
        </div>
      )}

      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Nombre</th><th>Identificación</th><th>Correo</th><th>Teléfono</th><th>Acción</th></tr>
          </thead>
          <tbody>
            {oferentes.map(o => (
              <tr key={o.identificacion}>
                <td><strong>{o.nombre} {o.primerApellido}</strong></td>
                <td>{o.identificacion}</td>
                <td>{o.correo}</td>
                <td>{o.telefono || '—'}</td>
                <td>
                  <button className="btn btn-primary btn-sm" onClick={() => aprobar(o.identificacion)}>
                    Aprobar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
