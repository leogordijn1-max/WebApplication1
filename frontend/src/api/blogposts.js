import { request } from './http'
export const blogpostsApi = {
    list: signal => request('/blogposts', { signal }),
    get: (id, signal) => request('/blogposts/' + id, { signal }),
    create: body => request('/blogposts', { method: 'POST', body }),
    update: (id, body) => request('/blogposts/' + id, { method: 'PUT', body }),
    remove: id => request('/blogposts/' + id, { method: 'DELETE' })
}
