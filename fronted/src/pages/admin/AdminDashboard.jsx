import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { api } from '../../services/api.js'
import { useAuth } from '../../context/AuthContext.jsx'

export default function AdminDashboard() {
  const { session } = useAuth()
  const [pendientesEmp, setPendientesEmp] = useState(0)
  const [pendientesOf,  setPendientesOf]  = useState(0)

  useEffect(() => {
    api.empresasPendientes().then(d => setPendientesEmp(d.length)).catch(console.error)
    api.oferentesPendientes().then(d => setPendientesOf(d.length)).catch(console.error)
  }, [])

  return (
    <div className="page">
      <div className="dash-header">
        <h2>Panel de Administrador</h2>
        <p>Bienvenido, {session.nombre}</p>
      </div>

      <div className="dash-grid">
        <div className="dash-card">
          <div className="num" style={{ color: pendientesEmp > 0 ? 'var(--danger)' : 'var(--teal)' }}>
            {pendientesEmp}
          </div>
          <div className="lbl">Empresas pendientes</div>
        </div>
        <div className="dash-card">
          <div className="num" style={{ color: pendientesOf > 0 ? 'var(--danger)' : 'var(--teal)' }}>
            {pendientesOf}
          </div>
          <div className="lbl">Oferentes pendientes</div>
        </div>
      </div>

      <div className="btn-row">
        <Link to="/admin/empresas"         className="btn btn-primary">Aprobar Empresas</Link>
        <Link to="/admin/oferentes"         className="btn btn-primary">Aprobar Oferentes</Link>
        <Link to="/admin/caracteristicas"  className="btn btn-secondary">Características</Link>
        <Link to="/admin/reportes"         className="btn btn-gold">Reportes PDF</Link>
      </div>
    </div>
  )
}
