import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authApi } from '../api/auth'

export default function AuthPage({ auth, register = false }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [busy, setBusy] = useState(false)
    const navigate = useNavigate()
    async function submit(event) {
        event.preventDefault()
        setError('')
        setBusy(true)
        try {
            if (register) {
                await authApi.register({ email, password })
                navigate('/login', { state: { message: 'Account aangemaakt. Je kunt nu inloggen als Gast.' } })
            } else {
                await auth.login({ email, password })
                navigate('/')
            }
        } catch (err) {
            setError(!register && err.status === 401 ? 'E-mailadres of wachtwoord is onjuist.' : err.message)
        } finally { setBusy(false) }
    }
    return <main className="portfolio-page">
        <h1>{register ? 'Registreren' : 'Inloggen'}</h1>
        <form className="portfolio-form" onSubmit={submit}>
            <label htmlFor="email">E-mailadres</label>
            <input id="email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} />
            <label htmlFor="password">Wachtwoord</label>
            <input id="password" type="password" autoComplete={register ? 'new-password' : 'current-password'} required value={password} onChange={e => setPassword(e.target.value)} />
            {error && <p role="alert">{error}</p>}
            <button className="portfolio-button" disabled={busy}>{busy ? 'Even wachten...' : register ? 'Account maken' : 'Inloggen'}</button>
        </form>
        <Link to={register ? '/login' : '/register'}>{register ? 'Al een account? Inloggen' : 'Nog geen account? Registreren'}</Link>
    </main>
}
