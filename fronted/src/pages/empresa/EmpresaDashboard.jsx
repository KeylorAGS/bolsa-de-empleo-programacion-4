import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { api } from '../../services/api.js'
import { useAuth } from '../../context/AuthContext.jsx'

export default function EmpresaDashboard() {
  const { session } = useAuth()
  const [puestos, setPuestos] = useState([])

  useEffect(() => {
    api.misPuestos().then(setPuestos).catch(console.error)
  }, [])

  const activos   = puestos.filter(p => p.activo).length
  const privados  = puestos.filter(p => !p.publico).length
  const publicos  = puestos.filter(p => p.publico).length

  return (
    <div className="page">
      <div className="dash-header">
        <h2>Bienvenida, {session.nombre}</h2>
        <p>Panel de gestión de empresa</p>
      </div>

      <div className="dash-grid">
        <div className="dash-card">
          <div className="num">{puestos.length}</div>
          <div className="lbl">Puestos totales</div>
        </div>
        <div className="dash-card">
          <div className="num">{activos}</div>
          <div className="lbl">Activos</div>
        </div>
        <div className="dash-card">
          <div className="num">{publicos}</div>
          <div className="lbl">Públicos</div>
        </div>
        <div className="dash-card">
          <div className="num">{privados}</div>
          <div className="lbl">Privados</div>
        </div>
      </div>

      <div className="btn-row">
        <Link to="/empresa/puestos"       className="btn btn-primary">Ver mis puestos</Link>
        <Link to="/empresa/puestos/nuevo" className="btn btn-gold">+ Nuevo puesto</Link>
      </div>
    </div>
  )
}
