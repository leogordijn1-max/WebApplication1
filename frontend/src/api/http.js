export class ApiError extends Error {
    constructor(status, message) {
        super(message)
        this.status = status
    }
}

export async function request(path, { method = 'GET', body, signal } = {}) {
    const headers = body === undefined ? {} : { 'Content-Type': 'application/json' }
    if (!['GET', 'HEAD', 'OPTIONS', 'TRACE'].includes(method.toUpperCase())) {
        const { token } = await request('/auth/csrf', { signal })
        headers['X-CSRF-TOKEN'] = token
    }
    const response = await fetch('/api' + path, {
        method, signal, credentials: 'same-origin',
        headers,
        body: body === undefined ? undefined : JSON.stringify(body)
    })
    if (response.status === 204) return null
    const type = response.headers.get('content-type') || ''
    const data = type.includes('json') ? await response.json() : await response.text()
    if (!response.ok) {
        const messages = { 401: 'Je moet (opnieuw) inloggen.', 403: 'Je hebt geen schrijfrechten.', 404: 'Dit item bestaat niet.', 400: 'Controleer je invoer.' }
        const details = Array.isArray(data) ? data.map(item => item.description).filter(Boolean).join(' ') :
            data?.errors ? Object.values(data.errors).flat().join(' ') :
            typeof data === 'string' && type.includes('json') ? data : ''
        throw new ApiError(response.status, details || messages[response.status] || 'De aanvraag is mislukt.')
    }
    return data
}
