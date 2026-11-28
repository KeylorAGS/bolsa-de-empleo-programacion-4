import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [session, setSession] = useState(() => {
        const stored = localStorage.getItem('session')
        return stored ? JSON.parse(stored) : null
    })

    // Cerrar sesión automáticamente cuando se cierra o recarga la pestaña
    useEffect(() => {
        if (!session) return

        function handleUnload() {
            // Cierra sesión si es un rol privado al salir del navegador/pestaña
            if (session.rol === 'EMPRESA' || session.rol === 'OFERENTE' || session.rol === 'ADM') {
                localStorage.removeItem('session')
            }
        }

        window.addEventListener('beforeunload', handleUnload)
        return () => window.removeEventListener('beforeunload', handleUnload)
    }, [session])

    // Verificar que el token no haya expirado al cargar
    useEffect(() => {
        if (!session?.token) return
        try {
            const payload = JSON.parse(atob(session.token.split('.')[1]))
            const ahora = Math.floor(Date.now() / 1000)
            if (payload.exp && payload.exp < ahora) {
                // Token expirado — cerrar sesión
                logout()
            }
        } catch {
            logout()
        }
    }, [])

    function login(data) {
        localStorage.setItem('session', JSON.stringify(data))
        setSession(data)
    }

    function logout() {
        localStorage.removeItem('session')
        setSession(null)
    }

    return (
        <AuthContext.Provider value={{ session, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}