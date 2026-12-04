import { useEffect, useState } from "react"
import CountryCard from "./CountryCard"
import ShimmerCard from "./ShimmerCard"

export default function CountriesList({ query }) {
    const [countries, setCountries] = useState(null)
    const apiKey = process.env.COUNTRIES_API_KEY

    useEffect(() => {
        fetch(
            'https://api.restcountries.com/countries/v5?limit=100&offset=30',
            { headers: { 'Authorization': `Bearer ${apiKey}` } }
        )
            .then(res => res.json())
            .then(data => setCountries(data.data.objects))
            .catch(err => console.log(err))
    }, [])

    return <div className="countries-container">
        {
            countries
                ? countries.filter(country => {
                    return country.names.common.toLowerCase().includes(query.toLowerCase())
                        || country.region === query
                })
                    .map(country => <CountryCard
                        key={country.uuid}
                        flag={country.flag.url_png}
                        name={country.names.common}
                        population={country.population}
                        region={country.region}
                        allCapitals={country.capitals}
                        state={country} />
                    )
                : Array.from({ length: 12 }).map((el, i) => <ShimmerCard key={i} />)
        }
    </div>
}