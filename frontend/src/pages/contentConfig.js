import { projectsApi } from '../api/projects'
import { blogpostsApi } from '../api/blogposts'

export const projects = {
    api: projectsApi, path: '/projects', title: 'Projecten', single: 'Project',
    description: 'beschrijving', date: 'datum',
    fields: [
        { name: 'titel', label: 'Titel' },
        { name: 'beschrijving', label: 'Beschrijving', type: 'textarea' },
        { name: 'categorie', label: 'Categorie' },
        { name: 'gitHubUrl', label: 'GitHub-link', type: 'url' },
        { name: 'datum', label: 'Datum', type: 'date' }
    ]
}
export const blogposts = {
    api: blogpostsApi, path: '/blogposts', title: 'Blogposts', single: 'Blogpost',
    description: 'inhoud', date: 'publicatiedatum',
    fields: [
        { name: 'titel', label: 'Titel' },
        { name: 'inhoud', label: 'Inhoud', type: 'textarea' },
        { name: 'publicatiedatum', label: 'Publicatiedatum', type: 'date' }
    ]
}
