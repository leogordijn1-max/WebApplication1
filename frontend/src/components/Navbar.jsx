import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Navbar({ auth }) {
    const navigate = useNavigate()
    const [error, setError] = useState('')
    const [busy, setBusy] = useState(false)
    async function logout() {
        setBusy(true)
        setError('')
        try { await auth.logout(); navigate('/') }
        catch (err) { setError(err.message) }
        finally { setBusy(false) }
    }
    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link className="nav-home" to="/">Home</Link>
                <ul className="nav-links">
                    <li><Link to="/whoami">Whoami</Link></li>
                    <li><Link to="/projects">Projecten</Link></li>
                    <li><Link to="/blogposts">Blogposts</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                </ul>
                <div className="nav-account">
                    {auth.loading ? <span role="status">Account laden…</span> :
                        auth.error ? <span role="status" className="nav-account-status">{auth.error}</span> :
                        auth.user ? (
                            <details className="account-menu" onKeyDown={event => {
                                if (event.key === 'Escape') {
                                    event.currentTarget.open = false
                                    event.currentTarget.querySelector('summary').focus()
                                }
                            }}>
                                <summary>
                                    <span className="account-avatar" aria-hidden="true">{auth.user.email?.[0]?.toUpperCase() || '?'}</span>
                                    <span>{auth.user.roles.includes('Admin') ? 'Admin' : auth.user.roles.includes('Editor') ? 'Editor' : 'Gast'}</span>
                                    <span aria-hidden="true" className="account-chevron">⌄</span>
                                </summary>
                                <div className="account-panel">
                                    <strong>{auth.user.email}</strong>
                                    <p>Rol: {auth.user.roles.join(', ')}</p>
                                    <button type="button" className="account-logout" disabled={busy} onClick={logout}>{busy ? 'Uitloggen…' : 'Uitloggen'}</button>
                                    {error && <p role="alert">{error}</p>}
                                </div>
                            </details>
                        ) : <Link to="/login">Inloggen</Link>}
                </div>
            </div>
        </nav>
    )
}
