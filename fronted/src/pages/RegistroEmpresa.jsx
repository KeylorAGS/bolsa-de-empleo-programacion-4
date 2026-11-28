import { useState } from 'react'
import { Link } from 'react-router'
import { api } from '../services/api.js'

export default function RegistroEmpresa() {
    const [form, setForm]   = useState({ correo: '', nombre: '', localizacion: '', telefono: '', descripcion: '' })
    const [msg,  setMsg]    = useState(null)
    const [err,  setErr]    = useState('')
    const [loading, setLoading] = useState(false)

    function change(e) { setForm({ ...form, [e.target.name]: e.target.value }) }

    async function submit(e) {
        e.preventDefault()
        setErr(''); setMsg(null); setLoading(true)
        try {
            const res = await api.registrarEmpresa(form)
            setMsg(res.mensaje)
            setForm({ correo: '', nombre: '', localizacion: '', telefono: '', descripcion: '' })
        } catch(ex) { setErr(ex.message) }
        finally { setLoading(false) }
    }

    return (
        <div className="page" style={{ paddingTop: '2rem' }}>
            <div className="form-card">
                <h1 className="page-title" style={{ fontSize: '1.5rem' }}>Registro de Empresa</h1>
                {msg && <div className="alert alert-success">{msg}</div>}
                {err && <div className="alert alert-error">{err}</div>}
                <form onSubmit={submit}>
                    <div className="form-group">
                        <label>Correo electrónico *</label>
                        <input name="correo" type="email" value={form.correo} onChange={change} required />
                    </div>
                    <div className="form-group">
                        <label>Nombre de la empresa *</label>
                        <input name="nombre" value={form.nombre} onChange={change} required minLength={2} />
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Teléfono</label>
                            <input name="telefono" value={form.telefono} onChange={change} />
                        </div>
                        <div className="form-group">
                            <label>Localización</label>
                            <input name="localizacion" value={form.localizacion} onChange={change} />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Descripción</label>
                        <textarea name="descripcion" value={form.descripcion} onChange={change} rows={3} />
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                        {loading ? <span className="spinner" /> : 'Registrar empresa'}
                    </button>
                </form>
                <p style={{ marginTop: '1rem', textAlign: 'center', fontSize: '.85rem', color: 'var(--gray)' }}>
                    ¿Ya tiene cuenta? <Link to="/login">Ingresar</Link>
                </p>
            </div>
        </div>
    )
}


