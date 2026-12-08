import { request } from './http'
export const authApi = {
    me: signal => request('/auth/me', { signal }),
    login: body => request('/auth/login', { method: 'POST', body }),
    register: body => request('/auth/register', { method: 'POST', body }),
    logout: () => request('/auth/logout', { method: 'POST' })
}
