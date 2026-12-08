import { useEffect, useState } from 'react'
import { authApi } from '../api/auth'

export function useAuth() {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    useEffect(() => {
        const controller = new AbortController()
        authApi.me(controller.signal)
            .then(setUser)
            .catch(err => {
                if (!controller.signal.aborted && err.status !== 401) setError('Aanmeldstatus kon niet worden opgehaald.')
            })
            .finally(() => { if (!controller.signal.aborted) setLoading(false) })
        return () => controller.abort()
    }, [])
    async function login(credentials) {
        await authApi.login(credentials)
        setUser(await authApi.me())
        setError('')
    }
    async function logout() {
        try { await authApi.logout() }
        catch (err) { if (err.status !== 401) throw err }
        setUser(null)
        setError('')
    }
    return { user, loading, error, login, logout, canEdit: user?.roles.some(role => role === 'Editor' || role === 'Admin') ?? false }
}
