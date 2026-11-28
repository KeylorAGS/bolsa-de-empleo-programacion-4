import { NavLink, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
    const { session, logout } = useAuth()
    const navigate = useNavigate()

    function handleLogout() {
        logout()
        navigate('/')
    }

    return (
        <nav className="navbar">
            <NavLink to="/" className="navbar-brand">⚙ Bolsa de Empleo</NavLink>
            <div className="navbar-links">

                {/* Siempre visibles */}
                <NavLink to="/">Inicio</NavLink>
                <NavLink to="/buscar">Buscar</NavLink>

                {/* Sin sesión */}
                {!session && <>
                    <NavLink to="/registro/empresa">Empresa</NavLink>
                    <NavLink to="/registro/oferente">Oferente</NavLink>
                    <NavLink to="/login">Login</NavLink>
                </>}

                {/* Admin */}
                {session?.rol === 'ADM' && <>
                    <NavLink to="/admin/dashboard">Dashboard</NavLink>
                    <NavLink to="/admin/empresas">Empresas</NavLink>
                    <NavLink to="/admin/oferentes">Oferentes</NavLink>
                    <NavLink to="/admin/caracteristicas">Características</NavLink>
                    <NavLink to="/admin/reportes">Reportes</NavLink>
                    <button onClick={handleLogout}>Salir ({session.nombre.split(' ')[0]})</button>
                </>}

                {/* Empresa */}
                {session?.rol === 'EMPRESA' && <>
                    <NavLink to="/empresa/dashboard">Dashboard</NavLink>
                    <NavLink to="/empresa/puestos">Mis Puestos</NavLink>
                    <button onClick={handleLogout}>Salir ({session.nombre.split(' ')[0]})</button>
                </>}

                {/* Oferente */}
                {session?.rol === 'OFERENTE' && <>
                    <NavLink to="/oferente/dashboard">Dashboard</NavLink>
                    <NavLink to="/oferente/habilidades">Habilidades</NavLink>
                    <NavLink to="/oferente/cv">Mi CV</NavLink>
                    <button onClick={handleLogout}>Salir ({session.nombre.split(' ')[0]})</button>
                </>}
            </div>
        </nav>
    )
}