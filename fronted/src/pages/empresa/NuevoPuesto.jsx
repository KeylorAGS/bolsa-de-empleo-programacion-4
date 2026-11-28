import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import { api } from '../../services/api.js'

export default function NuevoPuesto() {
  const [hojas,     setHojas]     = useState([])
  const [form,      setForm]      = useState({ descripcion: '', salario: '', publico: true })
  const [requisitos, setRequisitos] = useState([{ caracId: '', nivel: 1 }])
  const [error,     setError]     = useState('')
  const [loading,   setLoading]   = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    api.hojas().then(setHojas).catch(console.error)
  }, [])

  function changeForm(e) {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm({ ...form, [e.target.name]: val })
  }

  function changeReq(i, field, value) {
    const updated = [...requisitos]
    updated[i] = { ...updated[i], [field]: value }
    setRequisitos(updated)
  }

  function addReq()    { setRequisitos([...requisitos, { caracId: '', nivel: 1 }]) }
  function removeReq(i){ setRequisitos(requisitos.filter((_, idx) => idx !== i)) }

  async function submit(e) {
    e.preventDefault()
    setError(''); setLoading(true)
    try {
      const caracIds = requisitos.filter(r => r.caracId).map(r => Number(r.caracId))
      const niveles  = requisitos.filter(r => r.caracId).map(r => Number(r.nivel))
      await api.crearPuesto({
        descripcion: form.descripcion,
        salario: Number(form.salario),
        publico: form.publico,
        caracIds, niveles
      })
      navigate('/empresa/puestos')
    } catch (ex) {
      setError(ex.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page" style={{ paddingTop: '2rem' }}>
      <div className="form-card" style={{ maxWidth: 640 }}>
        <h1 className="page-title" style={{ fontSize: '1.5rem' }}>Publicar nuevo puesto</h1>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={submit}>
          <div className="form-group">
            <label>Descripción del puesto *</label>
            <textarea name="descripcion" value={form.descripcion} onChange={changeForm} required minLength={5} rows={3} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Salario ofrecido (₡) *</label>
              <input name="salario" type="number" min={1} value={form.salario} onChange={changeForm} required />
            </div>
            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '.6rem', paddingTop: '1.75rem' }}>
              <input id="chkPublico" name="publico" type="checkbox"
                checked={form.publico} onChange={changeForm}
                style={{ width: 18, height: 18, accentColor: 'var(--teal)' }} />
              <label htmlFor="chkPublico" style={{ margin: 0, cursor: 'pointer' }}>Publicación pública</label>
            </div>
          </div>

          <hr className="divider" />
          <h3 className="section-title">Características requeridas</h3>

          {requisitos.map((req, i) => (
            <div key={i} style={{ display: 'flex', gap: '.75rem', alignItems: 'center', marginBottom: '.6rem' }}>
              <select style={{ flex: 2, padding: '.5rem', borderRadius: 'var(--radius)', border: '1.5px solid var(--light)', font: 'inherit' }}
                value={req.caracId}
                onChange={e => changeReq(i, 'caracId', e.target.value)}>
                <option value="">— seleccionar —</option>
                {hojas.map(h => <option key={h.id} value={h.id}>{h.nombre}</option>)}
              </select>
              <select style={{ width: 90, padding: '.5rem', borderRadius: 'var(--radius)', border: '1.5px solid var(--light)', font: 'inherit' }}
                value={req.nivel}
                onChange={e => changeReq(i, 'nivel', e.target.value)}>
                {[1,2,3,4,5].map(n => <option key={n} value={n}>Nivel {n}</option>)}
              </select>
              <button type="button" className="btn btn-danger btn-sm"
                onClick={() => removeReq(i)} disabled={requisitos.length === 1}>✕</button>
            </div>
          ))}

          <button type="button" className="btn btn-outline btn-sm" onClick={addReq}>
            + Agregar característica
          </button>

          <div className="btn-row" style={{ marginTop: '1.5rem' }}>
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? <span className="spinner" /> : 'Publicar puesto'}
            </button>
            <button type="button" className="btn btn-outline"
              onClick={() => navigate('/empresa/puestos')}>
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
