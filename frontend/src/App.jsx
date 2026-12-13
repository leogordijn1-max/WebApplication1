import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import WhoAmI from './pages/WhoAmI.jsx'
import Contact from './pages/Contact.jsx'
import ContentList from './pages/ContentList.jsx'
import ContentDetail from './pages/ContentDetail.jsx'
import AuthPage from './pages/AuthPage.jsx'
import { projects, blogposts } from './pages/contentConfig'
import { useAuth } from './auth/useAuth'
import './portfolio.css'
import './content.css'

export default function App() {
    const auth = useAuth()
    const location = useLocation()
    return <>
        <Navbar auth={auth} />
        {location.pathname === '/login' && location.state?.message && <p className="account-status" role="status">{location.state.message}</p>}
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/whoami" element={<WhoAmI />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/projects" element={<ContentList key="projects" config={projects} canEdit={auth.canEdit} />} />
            <Route path="/projects/:id" element={<ContentDetail config={projects} canEdit={auth.canEdit} />} />
            <Route path="/blogposts" element={<ContentList key="blogposts" config={blogposts} canEdit={auth.canEdit} />} />
            <Route path="/blogposts/:id" element={<ContentDetail config={blogposts} canEdit={auth.canEdit} />} />
            <Route path="/login" element={<AuthPage key="login" auth={auth} />} />
            <Route path="/register" element={<AuthPage key="register" auth={auth} register />} />
            <Route path="*" element={<main className="portfolio-page"><h1>Pagina niet gevonden</h1><Link to="/">Terug naar home</Link></main>} />
        </Routes>
        <footer><p>Portfolio · Leo Gordijn · Versie 2</p></footer>
    </>
}
