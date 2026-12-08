import { useEffect, useState } from 'react'
import ContentCard from '../components/ContentCard'
import ContentForm from '../components/ContentForm'
import { useLocation } from 'react-router-dom'

export default function ContentList({ config, canEdit }) {
    const [items, setItems] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [creating, setCreating] = useState(false)
    const [message, setMessage] = useState('')
    const location = useLocation()
    useEffect(() => {
        const controller = new AbortController()
        config.api.list(controller.signal)
            .then(setItems)
            .catch(err => { if (!controller.signal.aborted) setError(err.message) })
            .finally(() => { if (!controller.signal.aborted) setLoading(false) })
        return () => controller.abort()
    }, [config])
    async function create(body) {
        const item = await config.api.create(body)
        setItems(old => [...old, item])
        setCreating(false)
        setMessage(config.single + ' toegevoegd.')
    }
    return <main className="portfolio-page">
        <h1>{config.title}</h1>
        {(message || location.state?.message) && <p role="status">{message || location.state.message}</p>}
        {canEdit && !loading && !error && !creating && <button className="portfolio-button" onClick={() => setCreating(true)}>Nieuw {config.single.toLowerCase()}</button>}
        {canEdit && creating && <ContentForm fields={config.fields} onSave={create} onCancel={() => setCreating(false)} />}
        {loading ? <p role="status">Gegevens laden...</p> : error ? <p role="alert">{error}</p> :
            items.length === 0 ? <p>Er zijn nog geen {config.title.toLowerCase()}.</p> :
            <div className="portfolio-grid">{items.map(item => <ContentCard key={item.id} item={item} config={config} />)}</div>}
    </main>
}
