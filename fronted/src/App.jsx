import { Routes, Route, Navigate, BrowserRouter } from 'react-router'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'

import Inicio        from './pages/Inicio.jsx'
import Buscar        from './pages/Buscar.jsx'
import Login         from './pages/Login.jsx'
import RegistroEmpresa  from './pages/RegistroEmpresa.jsx'
import RegistroOferente from './pages/RegistroOferente.jsx'

import EmpresaDashboard from './pages/empresa/EmpresaDashboard.jsx'
import EmpresaPuestos   from './pages/empresa/EmpresaPuestos.jsx'
import NuevoPuesto      from './pages/empresa/NuevoPuesto.jsx'
import Candidatos       from './pages/empresa/Candidatos.jsx'
import DetalleOferente  from './pages/empresa/DetalleOferente.jsx'

import OferenteDashboard   from './pages/oferente/OferenteDashboard.jsx'
import OferenteHabilidades from './pages/oferente/OferenteHabilidades.jsx'
import OferenteCV          from './pages/oferente/OferenteCV.jsx'

import AdminDashboard       from './pages/admin/AdminDashboard.jsx'
import AdminEmpresas        from './pages/admin/AdminEmpresas.jsx'
import AdminOferentes       from './pages/admin/AdminOferentes.jsx'
import AdminCaracteristicas from './pages/admin/AdminCaracteristicas.jsx'
import AdminReportes        from './pages/admin/AdminReportes.jsx'

function PrivateRoute({ children, rol }) {
    const { session } = useAuth()
    if (!session) return <Navigate to="/login" replace />
    if (rol && session.rol !== rol) return <Navigate to="/" replace />
    return children
}

function AppRoutes() {
    return (
        <>
            <Navbar />
            <div style={{ flex: 1 }}>
            <Routes>
                {/* PÚBLICAS */}
                <Route path="/"                      element={<Inicio />} />
                <Route path="/buscar"                element={<Buscar />} />
                <Route path="/login"                 element={<Login />} />
                <Route path="/registro/empresa"      element={<RegistroEmpresa />} />
                <Route path="/registro/oferente"     element={<RegistroOferente />} />

                {/* EMPRESA */}
                <Route path="/empresa/dashboard"     element={<PrivateRoute rol="EMPRESA"><EmpresaDashboard /></PrivateRoute>} />
                <Route path="/empresa/puestos"       element={<PrivateRoute rol="EMPRESA"><EmpresaPuestos /></PrivateRoute>} />
                <Route path="/empresa/puestos/nuevo" element={<PrivateRoute rol="EMPRESA"><NuevoPuesto /></PrivateRoute>} />
                <Route path="/empresa/candidatos"    element={<PrivateRoute rol="EMPRESA"><Candidatos /></PrivateRoute>} />
                <Route path="/empresa/oferentes/:id" element={<PrivateRoute rol="EMPRESA"><DetalleOferente /></PrivateRoute>} />

                {/* OFERENTE */}
                <Route path="/oferente/dashboard"    element={<PrivateRoute rol="OFERENTE"><OferenteDashboard /></PrivateRoute>} />
                <Route path="/oferente/habilidades"  element={<PrivateRoute rol="OFERENTE"><OferenteHabilidades /></PrivateRoute>} />
                <Route path="/oferente/cv"           element={<PrivateRoute rol="OFERENTE"><OferenteCV /></PrivateRoute>} />

                {/* ADMIN */}
                <Route path="/admin/dashboard"       element={<PrivateRoute rol="ADM"><AdminDashboard /></PrivateRoute>} />
                <Route path="/admin/empresas"        element={<PrivateRoute rol="ADM"><AdminEmpresas /></PrivateRoute>} />
                <Route path="/admin/oferentes"       element={<PrivateRoute rol="ADM"><AdminOferentes /></PrivateRoute>} />
                <Route path="/admin/caracteristicas" element={<PrivateRoute rol="ADM"><AdminCaracteristicas /></PrivateRoute>} />
                <Route path="/admin/reportes"        element={<PrivateRoute rol="ADM"><AdminReportes /></PrivateRoute>} />

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            </div>
            <Footer />
        </>
    )
}

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </BrowserRouter>
    )
}
