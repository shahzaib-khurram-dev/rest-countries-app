import Search from "../components/Search";
import Filter from "../components/Filter";
import CountriesList from "../components/CountriesList";
import { useContext, useState } from "react";
import '../css/App.css'
import { ThemeContext } from "../contexts/ThemeContext";

export default function Home() {
    const [query, setQuery] = useState('')
    const { isDark } = useContext(ThemeContext)

    return <main className={isDark ? 'dark' : ''}>
        <div className="search-filter-container">
            <Search setQuery={setQuery} />
            <Filter setQuery={setQuery} />
        </div>
        <CountriesList query={query} />
    </main>
}