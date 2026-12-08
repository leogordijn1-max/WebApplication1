import { request } from './http'
export const projectsApi = {
    list: signal => request('/projects', { signal }),
    get: (id, signal) => request('/projects/' + id, { signal }),
    create: body => request('/projects', { method: 'POST', body }),
    update: (id, body) => request('/projects/' + id, { method: 'PUT', body }),
    remove: id => request('/projects/' + id, { method: 'DELETE' })
}
export const getProjects = projectsApi.list
