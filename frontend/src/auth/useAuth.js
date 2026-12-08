import { useEffect, useRef, useState } from 'react'
import { authApi } from '../api/auth'

export function useAuth() {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [retryKey, setRetryKey] = useState(0)
    const stopCheck = useRef(null)

    useEffect(() => {
        const controller = new AbortController()
        let timer
        function stop() {
            controller.abort()
            clearTimeout(timer)
        }
        stopCheck.current = stop

        async function checkSession() {
            try {
                const currentUser = await authApi.me(controller.signal)
                if (controller.signal.aborted) return
                setUser(currentUser)
                setError('')
            } catch (err) {
                if (controller.signal.aborted) return
                setUser(null)
                if (err.status === 401) {
                    setError('')
                } else {
                    setError('Aanmeldstatus onbekend. Opnieuw proberen…')
                    timer = setTimeout(checkSession, 3000)
                }
            } finally {
                if (!controller.signal.aborted) setLoading(false)
            }
        }
        checkSession()
        return stop
    }, [retryKey])

    async function login(credentials) {
        await authApi.login(credentials)
        stopCheck.current?.()
        try {
            setUser(await authApi.me())
            setError('')
        } catch (err) {
            setUser(null)
            setError('Aanmeldstatus onbekend. Opnieuw proberen…')
            setRetryKey(key => key + 1)
            throw err
        } finally {
            setLoading(false)
        }
    }

    async function logout() {
        try { await authApi.logout() }
        catch (err) { if (err.status !== 401) throw err }
        stopCheck.current?.()
        setUser(null)
        setError('')
        setLoading(false)
    }

    return { user, loading, error, login, logout, canEdit: !error && (user?.roles.some(role => role === 'Editor' || role === 'Admin') ?? false) }
}
