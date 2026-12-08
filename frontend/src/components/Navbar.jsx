import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link className="nav-home" to="/">Home</Link>

                <ul className="nav-links">
                    <li><Link to="/whoami">Whoami</Link></li>
                    <li><Link to="/projects">Projecten</Link></li>
                    <li><Link to="/blogposts">Blogposts</Link></li>
                    <li><Link to="/login">Inloggen</Link></li>
                </ul>

                <Link className="nav-contact" to="/contact">Contact</Link>
            </div>
        </nav>
    )
}

export default Navbar