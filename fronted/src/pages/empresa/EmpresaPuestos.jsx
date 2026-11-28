import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { api } from '../../services/api.js'

export default function EmpresaPuestos() {
  const [puestos,  setPuestos]  = useState([])
  const [busqueda, setBusqueda] = useState('')
  const [loading,  setLoading]  = useState(true)

  useEffect(() => { cargar() }, [])

  async function cargar(desc) {
    setLoading(true)
    try { setPuestos(await api.misPuestos(desc)) }
    catch (e) { console.error(e) }
    finally { setLoading(false) }
  }

  async function toggleActivo(id)  { await api.toggleActivo(id);  cargar(busqueda) }
  async function togglePublico(id) { await api.togglePublico(id); cargar(busqueda) }

  function buscar(e) {
    e.preventDefault()
    cargar(busqueda)
  }

  return (
    <div className="page">
      <h1 className="page-title">Mis Puestos</h1>

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <form onSubmit={buscar} style={{ display: 'flex', gap: '.5rem' }}>
          <input style={{ padding: '.5rem .8rem', borderRadius: 'var(--radius)', border: '1.5px solid var(--light)', font: 'inherit' }}
            placeholder="Buscar por descripción…"
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)} />
          <button className="btn btn-primary btn-sm" type="submit">Buscar</button>
          <button className="btn btn-outline btn-sm" type="button" onClick={() => { setBusqueda(''); cargar() }}>Limpiar</button>
        </form>
        <Link to="/empresa/puestos/nuevo" className="btn btn-gold btn-sm">+ Nuevo puesto</Link>
      </div>

      {loading && <div className="text-center"><span className="spinner" /></div>}

      {!loading && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Descripción</th>
                <th>Salario</th>
                <th>Estado</th>
                <th>Visibilidad</th>
                <th>Fecha</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {puestos.length === 0 && (
                <tr><td colSpan={6} className="text-center" style={{ color: 'var(--gray)', padding: '2rem' }}>
                  No hay puestos registrados.
                </td></tr>
              )}
              {puestos.map(p => (
                <tr key={p.id}>
                  <td>{p.descripcion}</td>
                  <td>₡ {p.salario?.toLocaleString()}</td>
                  <td>
                    <span className={`badge ${p.activo ? 'badge-green' : 'badge-red'}`}>
                      {p.activo ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${p.publico ? 'badge-blue' : 'badge-gray'}`}>
                      {p.publico ? 'Público' : 'Privado'}
                    </span>
                  </td>
                  <td style={{ fontSize: '.82rem', color: 'var(--gray)' }}>
                    {p.fechaRegistro?.substring(0, 10)}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '.4rem', flexWrap: 'wrap' }}>
                      <button className="btn btn-outline btn-sm"
                        onClick={() => toggleActivo(p.id)}>
                        {p.activo ? 'Desactivar' : 'Activar'}
                      </button>
                      <button className="btn btn-outline btn-sm"
                        onClick={() => togglePublico(p.id)}>
                        {p.publico ? 'Hacer privado' : 'Hacer público'}
                      </button>
                      <Link className="btn btn-secondary btn-sm"
                        to={`/empresa/candidatos?puestoId=${p.id}`}>
                        Candidatos
                      </Link>
                    </div>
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
