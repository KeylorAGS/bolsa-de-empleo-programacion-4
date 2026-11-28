import { useState, useEffect } from 'react'
import { api } from '../../services/api.js'

export default function AdminEmpresas() {
  const [empresas,  setEmpresas]  = useState([])
  const [claves,    setClaves]    = useState({})
  const [loading,   setLoading]   = useState(true)

  useEffect(() => { cargar() }, [])

  async function cargar() {
    setLoading(true)
    api.empresasPendientes().then(setEmpresas).catch(console.error).finally(() => setLoading(false))
  }

  async function aprobar(correo) {
    try {
      const res = await api.aprobarEmpresa(correo)
      setClaves(prev => ({ ...prev, [correo]: res.claveGenerada }))
      cargar()
    } catch(e) { alert(e.message) }
  }

  return (
    <div className="page">
      <h1 className="page-title">Empresas Pendientes de Aprobación</h1>

      {loading && <div className="text-center"><span className="spinner" /></div>}

      {!loading && empresas.length === 0 && (
        <div className="alert alert-success">No hay empresas pendientes.</div>
      )}

      {Object.keys(claves).length > 0 && (
        <div style={{ marginBottom: '1rem' }}>
          {Object.entries(claves).map(([correo, clave]) => (
            <div key={correo} className="alert alert-info">
              ✓ Empresa <strong>{correo}</strong> aprobada. Clave temporal: <strong>{clave}</strong>
            </div>
          ))}
        </div>
      )}

      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Nombre</th><th>Correo</th><th>Teléfono</th><th>Localización</th><th>Acción</th></tr>
          </thead>
          <tbody>
            {empresas.map(e => (
              <tr key={e.correo}>
                <td><strong>{e.nombre}</strong></td>
                <td>{e.correo}</td>
                <td>{e.telefono || '—'}</td>
                <td>{e.localizacion || '—'}</td>
                <td>
                  <button className="btn btn-primary btn-sm" onClick={() => aprobar(e.correo)}>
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
