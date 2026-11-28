import { useState, useEffect } from 'react'
import { api } from '../../services/api.js'

const BACKEND = 'http://localhost:8080'

export default function OferenteCV() {
    const [perfil,  setPerfil]  = useState(null)
    const [archivo, setArchivo] = useState(null)
    const [msg,     setMsg]     = useState(null)
    const [err,     setErr]     = useState('')
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        api.miPerfilOferente().then(setPerfil).catch(console.error)
    }, [])

    async function subir(e) {
        e.preventDefault()
        if (!archivo) return
        setErr(''); setMsg(null); setLoading(true)
        try {
            const res = await api.subirCurriculo(archivo)
            setMsg(res.mensaje)
            api.miPerfilOferente().then(setPerfil)
            setArchivo(null)
        } catch (ex) { setErr(ex.message) }
        finally { setLoading(false) }
    }

    function verCV() {
        const token = JSON.parse(localStorage.getItem('session'))?.token
        fetch(BACKEND + '/api/oferente/curriculo', {
            headers: { Authorization: 'Bearer ' + token }
        })
            .then(res => {
                if (!res.ok) throw new Error('No se pudo obtener el CV')
                return res.blob()
            })
            .then(blob => {
                const url = URL.createObjectURL(blob)
                window.open(url, '_blank')
            })
            .catch(e => setErr(e.message))
    }

    return (
        <div className="page" style={{ paddingTop: '2rem' }}>
            <div className="form-card">
                <h1 className="page-title" style={{ fontSize: '1.5rem' }}>Mi Currículo</h1>

                {perfil?.curriculoPdf ? (
                    <div style={{ marginBottom: '1.5rem' }}>
                        <div className="alert alert-success" style={{ marginBottom: '1rem' }}>
                            Currículo cargado: <strong>{perfil.curriculoPdf}</strong>
                        </div>
                        <button className="btn btn-primary" onClick={verCV}>
                            📄 Ver mi CV (PDF)
                        </button>
                    </div>
                ) : (
                    <div className="alert alert-info" style={{ marginBottom: '1rem' }}>
                        Aún no tenés un currículo cargado.
                    </div>
                )}

                <hr className="divider" />
                <h3 className="section-title">
                    {perfil?.curriculoPdf ? 'Reemplazar currículo' : 'Subir currículo'}
                </h3>

                {msg && <div className="alert alert-success">{msg}</div>}
                {err && <div className="alert alert-error">{err}</div>}

                <form onSubmit={subir}>
                    <div className="form-group">
                        <label>Archivo PDF</label>
                        <input
                            type="file"
                            accept="application/pdf"
                            onChange={e => setArchivo(e.target.files[0])}
                            required
                        />
                    </div>
                    <button className="btn btn-gold" style={{ width: '100%' }}
                            disabled={loading || !archivo}>
                        {loading ? <span className="spinner" /> : 'Subir currículo'}
                    </button>
                </form>
            </div>
        </div>
    )
}