import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ContentForm from '../components/ContentForm'

export default function ContentDetail({ config, canEdit }) {
    const { id } = useParams()
    if (!/^\d+$/.test(id) || Number(id) < 1 || Number(id) > 2147483647) return <main className="portfolio-page"><p role="alert">Dit item bestaat niet.</p><Link to={config.path}>Terug naar overzicht</Link></main>
    return <Detail key={config.path + '/' + id} id={id} config={config} canEdit={canEdit} />
}

function Detail({ id, config, canEdit }) {
    const [item, setItem] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [actionError, setActionError] = useState('')
    const [editing, setEditing] = useState(false)
    const [confirming, setConfirming] = useState(false)
    const [busy, setBusy] = useState(false)
    const [message, setMessage] = useState('')
    const navigate = useNavigate()
    useEffect(() => {
        const controller = new AbortController()
        config.api.get(id, controller.signal)
            .then(setItem)
            .catch(err => { if (!controller.signal.aborted) setError(err.message) })
            .finally(() => { if (!controller.signal.aborted) setLoading(false) })
        return () => controller.abort()
    }, [id, config])
    async function update(body) {
        setItem(await config.api.update(id, body))
        setEditing(false)
        setMessage('Wijzigingen opgeslagen.')
    }
    async function remove() {
        setBusy(true)
        setActionError('')
        try {
            await config.api.remove(id)
            navigate(config.path, { state: { message: config.single + ' verwijderd.' } })
        } catch (err) { setActionError(err.message) }
        finally { setBusy(false); setConfirming(false) }
    }
    return <main className="portfolio-page">
        <Link to={config.path}>Terug naar {config.title.toLowerCase()}</Link>
        {loading ? <p role="status">Gegevens laden...</p> : error ? <p role="alert">{error}</p> : item && <>
            <h1>{item.titel}</h1>
            <p>{item[config.date]?.slice(0, 10)} {item.categorie && ' · ' + item.categorie}</p>
            <p className="portfolio-description">{item[config.description]}</p>
            {item.gitHubUrl && /^https?:\/\//i.test(item.gitHubUrl) && <a href={item.gitHubUrl} target="_blank" rel="noreferrer">Bekijk GitHub</a>}
            {message && <p role="status">{message}</p>}
            {actionError && <p role="alert">{actionError}</p>}
            {canEdit && <div className="portfolio-actions">
                {!editing && !confirming && <>
                    <button className="portfolio-button" onClick={() => setEditing(true)}>Bewerken</button>
                    <button className="portfolio-button" onClick={() => setConfirming(true)}>Verwijderen</button>
                </>}
                {confirming && <div role="group" aria-label="Verwijderen bevestigen">
                    <p>Weet je zeker dat je dit item wilt verwijderen?</p>
                    <button className="portfolio-button" disabled={busy} onClick={remove}>Ja, verwijderen</button>
                    <button className="portfolio-button" disabled={busy} onClick={() => setConfirming(false)}>Annuleren</button>
                </div>}
            </div>}
            {canEdit && editing && <ContentForm fields={config.fields} initial={item} onSave={update} onCancel={() => setEditing(false)} />}
        </>}
    </main>
}
