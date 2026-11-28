import { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import { api } from '../services/api.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
    const [form, setForm]     = useState({ usuario: '', clave: '' })
    const [error, setError]   = useState('')
    const [loading, setLoading] = useState(false)
    const { login } = useAuth()
    const navigate  = useNavigate()

    function change(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    async function submit(e) {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            const data = await api.login(form.usuario, form.clave)
            login(data)
            if (data.rol === 'ADM')     navigate('/admin/dashboard')
            else if (data.rol === 'EMPRESA')  navigate('/empresa/dashboard')
            else if (data.rol === 'OFERENTE') navigate('/oferente/dashboard')
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="page" style={{ maxWidth: 420, paddingTop: '3rem' }}>
            <div className="form-card">
                <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                    Ingresar al sistema
                </h2>

                {error && <div className="alert alert-error">{error}</div>}

                <form onSubmit={submit}>
                    <div className="form-group">
                        <label>Usuario (correo o identificación)</label>
                        <input name="usuario" value={form.usuario} onChange={change} required autoFocus />
                    </div>
                    <div className="form-group">
                        <label>Clave</label>
                        <input name="clave" type="password" value={form.clave} onChange={change} required />
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%', marginTop: '.5rem' }}
                            type="submit" disabled={loading}>
                        {loading ? <span className="spinner" /> : 'Ingresar'}
                    </button>
                </form>

                <hr className="divider" />
                <p style={{ textAlign: 'center', fontSize: '.85rem', color: 'var(--gray)' }}>
                    ¿Aún no estás registrado?{' '}
                    <Link to="/registro/empresa">Empresa</Link> &nbsp;|&nbsp;
                    <Link to="/registro/oferente">Oferente</Link>
                </p>
            </div>
        </div>
    )
}
