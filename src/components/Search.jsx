export default function Search({ setQuery }) {
    return <div className="search-container">
        <i className="fa fa-search"></i>
        <input
            placeholder="Search by Country.."
            type="text"
            id="search"
            onChange={e => setQuery(e.target.value)} />
    </div>
}