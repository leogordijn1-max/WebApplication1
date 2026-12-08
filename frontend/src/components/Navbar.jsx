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
                    {auth.loading ? <li>Account laden...</li> : auth.user ?
                        <li><button className="portfolio-button" disabled={busy} onClick={logout}>Uitloggen</button></li> :
                        <li><Link to="/login">Inloggen</Link></li>}
                </ul>
                <Link className="nav-contact" to="/contact">Contact</Link>
            </div>
            {auth.user && <p className="account-status">{auth.user.email} · {auth.user.roles.join(', ')}</p>}
            {(error || auth.error) && <p role="alert">{error || auth.error}</p>}
        </nav>
    )
}
