import { Link } from 'react-router-dom'

export default function ContentCard({ item, config }) {
    return <article className="portfolio-item">
        <h2>{item.titel}</h2>
        <p>{item[config.date]?.slice(0, 10)} {item.categorie && ' · ' + item.categorie}</p>
        <p>{item[config.description]?.slice(0, 160)}</p>
        <Link to={config.path + '/' + item.id}>Bekijk {config.single.toLowerCase()}</Link>
    </article>
}
