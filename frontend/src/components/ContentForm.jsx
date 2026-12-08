import { useState } from 'react'

export default function ContentForm({ fields, initial, onSave, onCancel }) {
    const [values, setValues] = useState(() => Object.fromEntries(fields.map(field => [
        field.name, field.type === 'date' ? (initial?.[field.name] || '').slice(0, 10) : initial?.[field.name] || ''
    ])))
    const [error, setError] = useState('')
    const [busy, setBusy] = useState(false)
    async function submit(event) {
        event.preventDefault()
        setError('')
        const body = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()]))
        if (Object.values(body).some(value => !value)) {
            setError('Vul alle velden in.')
            return
        }
        if (body.gitHubUrl && !/^https?:\/\//i.test(body.gitHubUrl)) {
            setError('Gebruik een HTTP- of HTTPS-link.')
            return
        }
        setBusy(true)
        try { await onSave(body) }
        catch (err) { setError(err.message) }
        finally { setBusy(false) }
    }
    return <form className="portfolio-form" onSubmit={submit}>
        {fields.map(field => <div className="portfolio-field" key={field.name}>
            <label htmlFor={field.name}>{field.label}</label>
            {field.type === 'textarea' ?
                <textarea id={field.name} required rows={6} value={values[field.name]} onChange={e => setValues(old => ({ ...old, [field.name]: e.target.value }))} /> :
                <input id={field.name} required type={field.type || 'text'} value={values[field.name]} onChange={e => setValues(old => ({ ...old, [field.name]: e.target.value }))} />}
        </div>)}
        {error && <p role="alert">{error}</p>}
        <div className="portfolio-actions">
            <button className="portfolio-button" disabled={busy}>{busy ? 'Opslaan...' : 'Opslaan'}</button>
            <button className="portfolio-button" type="button" disabled={busy} onClick={onCancel}>Annuleren</button>
        </div>
    </form>
}
