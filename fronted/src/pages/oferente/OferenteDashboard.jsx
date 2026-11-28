import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { api } from '../../services/api.js'
import { useAuth } from '../../context/AuthContext.jsx'

export default function OferenteDashboard() {
  const { session } = useAuth()
  const [habilidades, setHabilidades] = useState([])
  const [perfil, setPerfil] = useState(null)

  useEffect(() => {
    api.miPerfilOferente().then(setPerfil).catch(console.error)
    api.misHabilidades().then(setHabilidades).catch(console.error)
  }, [])

  return (
    <div className="page">
      <div className="dash-header">
        <h2>Bienvenido, {session.nombre}</h2>
        <p>Panel de oferente</p>
      </div>

      <div className="dash-grid">
        <div className="dash-card">
          <div className="num">{habilidades.length}</div>
          <div className="lbl">Habilidades</div>
        </div>
        <div className="dash-card">
          <div className="num">{perfil?.curriculoPdf ? '✓' : '—'}</div>
          <div className="lbl">CV cargado</div>
        </div>
      </div>

      <div className="btn-row">
        <Link to="/oferente/habilidades" className="btn btn-primary">Mis Habilidades</Link>
        <Link to="/oferente/cv"          className="btn btn-gold">Mi Currículo</Link>
      </div>
    </div>
  )
}
