import './Navbar.css'

export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <a href="/" className="navbar-brand">
                    <span className="brand-icon">⚡</span>
                    <span className="brand-name">CogniCast</span>
                </a>
                <div className="navbar-links">
                    <a href="#generate-section" className="nav-link">Generate</a>
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="nav-link">GitHub</a>
                </div>
            </div>
        </nav>
    )
}
