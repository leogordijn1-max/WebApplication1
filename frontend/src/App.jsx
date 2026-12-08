import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import WhoAmI from './pages/WhoAmI.jsx'
import Contact from './pages/Contact.jsx'
import './portfolio.css'

function App() {
    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/whoami" element={<WhoAmI />} />
                <Route path="/contact" element={<Contact />} />
            </Routes>
        </>
    )
}

export default App