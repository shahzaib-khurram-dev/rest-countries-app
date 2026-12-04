import { useContext } from "react"
import { ThemeContext } from "../contexts/ThemeContext"

export default function Header() {
    const {isDark, setIsDark} = useContext(ThemeContext)
    function themeHandler() {
        setIsDark(!isDark)
        localStorage.setItem('isDark', !isDark)
    }


    return <header className={`header-container ${isDark ? 'dark' : ''}`}>
        <h2>
            <a href="/">
                Where in the world?
            </a>
        </h2>
        <p className="theme-changer" onClick={themeHandler}>
            <i className={`fa-regular ${isDark ? 'fa-sun' : 'fa-moon'}`} />
            &nbsp;&nbsp;{isDark ? 'Light' : 'Dark'} Mode
        </p>
    </header>
}