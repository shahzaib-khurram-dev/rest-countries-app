import { useContext, useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import { ThemeContext } from '../contexts/ThemeContext'
import '../css/CountryDetail.css'


export default function CountryDetail() {
    const { country } = useParams()
    const { state } = useLocation()
    const { isDark } = useContext(ThemeContext)
    const [countryData, setCountryData] = useState(null)
    const apiKey = process.env.COUNTRIES_API_KEY

    function populateCountrydata(obj) {
        Promise.all(obj?.borders.map(border => {
            return fetch(
                `https://api.restcountries.com/countries/v5/code?q=${border}`,
                { headers: { 'Authorization': `Bearer ${apiKey}` } }
            ).then(res => res.json())
                .then(({ data: { objects } }) => objects[0].names.common)
        })
        ).then(allBorders => setCountryData(prev => ({ ...prev, borders: allBorders })))

        setCountryData({
            flag: obj.flag.url_png,
            name: obj.name,
            nativeName: obj.names.common,
            population: obj.population,
            region: obj.region,
            subregion: obj.subregion,
            capitals: obj.capitals,
            tlds: obj.tlds,
            currencies: obj.currencies,
            languages: obj.languages,
            borders: obj.borders
        })
    }

    useEffect(() => {
        !state
            ? fetch(
                `https://api.restcountries.com/countries/v5/names.common/${country}`,
                { headers: { 'Authorization': `Bearer ${apiKey}` } }
            ).then(res => res.json())
                .then(({ data: { objects: { 0: obj } } }) => populateCountrydata(obj))
            : populateCountrydata(state)
    }, [country])

    return countryData && <main className={isDark ? 'dark' : ''}>
        <div className="country-details-container">
            <span className="back-button" onClick={e => history.back()}>
                <i className="fa-solid fa-arrow-left"></i>&nbsp; Back
            </span>
            <div className="country-details">
                <img src={countryData.flag} alt={`${countryData.name} flag`} />
                <div className="details-text-container">
                    <h1>{countryData.name}</h1>
                    <div className="details-text">
                        <p>
                            <b>Native Name: </b>
                            <span className="native-name">{countryData.nativeName}</span>
                        </p>
                        <p>
                            <b>
                                Population:
                            </b>
                            <span className="population">{countryData.population.toLocaleString('en-IN')}</span>
                        </p>
                        <p>
                            <b>Region: </b>
                            <span className="region">{countryData.region}</span>
                        </p>
                        <p>
                            <b>Sub Region: </b>
                            <span className="sub-region">{countryData.subregion}</span>
                        </p>
                        <p>
                            <b>Capital: </b>
                            <span className="capital">{countryData.capitals.map(capital => capital.name).join(', ')}</span>
                        </p>
                        <p>
                            <b>Top Level Domain: </b>
                            <span className="top-level-domain">{countryData.tlds.map(tld => tld)}</span>
                        </p>
                        <p>
                            <b>Currencies: </b>
                            <span className="currencies">{countryData.currencies.map(currency => currency.code)}</span>
                        </p>
                        <p>
                            <b>Languages: </b>
                            <span className="languages">{countryData.languages.map(language => language.name).join(', ')}</span>
                        </p>
                    </div>
                    <div className="border-countries">
                        <b>Border Countries:&nbsp;
                            {countryData.borders?.map(border => <Link to={`/${border}`} key={border}>{border}</Link>)}
                        </b>&nbsp;
                    </div>
                </div>
            </div>
        </div>
    </main>
}