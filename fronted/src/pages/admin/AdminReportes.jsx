import { useState } from 'react'

const MESES = [
    { valor: 1,  nombre: 'Enero' },
    { valor: 2,  nombre: 'Febrero' },
    { valor: 3,  nombre: 'Marzo' },
    { valor: 4,  nombre: 'Abril' },
    { valor: 5,  nombre: 'Mayo' },
    { valor: 6,  nombre: 'Junio' },
    { valor: 7,  nombre: 'Julio' },
    { valor: 8,  nombre: 'Agosto' },
    { valor: 9,  nombre: 'Setiembre' },
    { valor: 10, nombre: 'Octubre' },
    { valor: 11, nombre: 'Noviembre' },
    { valor: 12, nombre: 'Diciembre' },
]

export default function AdminReportes() {
    const hoy = new Date()
    const [anio, setAnio] = useState(hoy.getFullYear())
    const [mes,  setMes]  = useState(hoy.getMonth() + 1)
    const [loading, setLoading] = useState(false)

    async function verReporte() {
        setLoading(true)
        try {
            const token = JSON.parse(localStorage.getItem('session'))?.token
            const url = `http://localhost:8080/api/admin/reportes/pdf?anio=${anio}&mes=${mes}`
            const res = await fetch(url, { headers: { Authorization: 'Bearer ' + token } })
            if (!res.ok) throw new Error('Error al generar reporte')
            const blob = await res.blob()
            const objUrl = URL.createObjectURL(blob)
            window.open(objUrl, '_blank')
        } catch (e) {
            alert(e.message)
        } finally {
            setLoading(false)
        }
    }

    const mesNombre = MESES.find(m => m.valor === mes)?.nombre

    return (
        <div className="page" style={{ paddingTop: '2rem' }}>
            <div className="form-card">
                <h1 className="page-title" style={{ fontSize: '1.5rem' }}>Reporte de Puestos</h1>
                <p style={{ color: 'var(--text-dim)', marginBottom: '1.5rem', fontSize: '.9rem' }}>
                    Genera un reporte PDF de todos los puestos registrados en un período.
                </p>

                <div className="form-row">
                    <div className="form-group">
                        <label>Mes</label>
                        <select value={mes} onChange={e => setMes(Number(e.target.value))}>
                            {MESES.map(m => (
                                <option key={m.valor} value={m.valor}>{m.nombre}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Año</label>
                        <input
                            type="number"
                            value={anio}
                            min={2020}
                            max={2099}
                            onChange={e => setAnio(Number(e.target.value))}
                        />
                    </div>
                </div>

                <div className="alert alert-info" style={{ marginBottom: '1rem', fontSize: '.85rem' }}>
                    Generando reporte de: <strong>{mesNombre} {anio}</strong>
                </div>

                <button className="btn btn-gold" style={{ width: '100%' }}
                        onClick={verReporte} disabled={loading}>
                    {loading ? <span className="spinner" /> : '📄 Generar reporte PDF'}
                </button>
            </div>
        </div>
    )
}