import { Link } from "react-router"

export default function CountryCard({ flag, name, population, region, allCapitals, state }) {
    return <Link to={`/${name}`} state={state} > 
    <div className="country-card">
        <img src={flag} alt="country flag" />
        <h2 className="card-title">{name}</h2>
        <p>
            <b>Population:</b> {population.toLocaleString()}
        </p>
        <p>
            <b>Region:</b> {region}
        </p>
        <p>
            <b>Capital:</b> {allCapitals.map(capital => capital.name).join(', ')}
        </p>
    </div>
    </Link>
}