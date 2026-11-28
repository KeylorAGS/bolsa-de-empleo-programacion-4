import { useState } from 'react'
import { Link } from 'react-router'
import { api } from '../services/api.js'

export default function RegistroOferente() {
    const [form, setForm] = useState({
        identificacion: '', nombre: '', primerApellido: '',
        nacionalidad: '', telefono: '', correo: '', lugarResidencia: ''
    })
    const [msg,  setMsg]    = useState(null)
    const [err,  setErr]    = useState('')
    const [loading, setLoading] = useState(false)

    function change(e) { setForm({ ...form, [e.target.name]: e.target.value }) }

    async function submit(e) {
        e.preventDefault()
        setErr(''); setMsg(null); setLoading(true)
        try {
            const res = await api.registrarOferente(form)
            setMsg(res.mensaje)
            setForm({ identificacion: '', nombre: '', primerApellido: '',
                nacionalidad: '', telefono: '', correo: '', lugarResidencia: '' })
        } catch(ex) { setErr(ex.message) }
        finally { setLoading(false) }
    }

    return (
        <div className="page" style={{ paddingTop: '2rem' }}>
            <div className="form-card">
                <h1 className="page-title" style={{ fontSize: '1.5rem' }}>Registro de Oferente</h1>
                {msg && <div className="alert alert-success">{msg}</div>}
                {err && <div className="alert alert-error">{err}</div>}
                <form onSubmit={submit}>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Identificación *</label>
                            <input name="identificacion" value={form.identificacion} onChange={change} required />
                        </div>
                        <div className="form-group">
                            <label>Correo electrónico *</label>
                            <input name="correo" type="email" value={form.correo} onChange={change} required />
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Nombre *</label>
                            <input name="nombre" value={form.nombre} onChange={change} required />
                        </div>
                        <div className="form-group">
                            <label>Primer apellido *</label>
                            <input name="primerApellido" value={form.primerApellido} onChange={change} required />
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Nacionalidad</label>
                            <input name="nacionalidad" value={form.nacionalidad} onChange={change} />
                        </div>
                        <div className="form-group">
                            <label>Teléfono</label>
                            <input name="telefono" value={form.telefono} onChange={change} />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Lugar de residencia</label>
                        <input name="lugarResidencia" value={form.lugarResidencia} onChange={change} />
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                        {loading ? <span className="spinner" /> : 'Registrar oferente'}
                    </button>
                </form>
                <p style={{ marginTop: '1rem', textAlign: 'center', fontSize: '.85rem', color: 'var(--gray)' }}>
                    ¿Ya tiene cuenta? <Link to="/login">Ingresar</Link>
                </p>
            </div>
        </div>
    )
}
