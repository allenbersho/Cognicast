import './HeroSection.css'

export default function HeroSection() {
    return (
        <section className="hero">
            <div className="hero-content animate-fadeInUp">
                <div className="hero-badge">
                    <span className="hero-badge-dot" />
                    AI-Powered Video Generation
                </div>
                <h1 className="hero-title">
                    Transform Any Topic Into a
                    <span className="hero-title-gradient"> Stunning Video</span>
                </h1>
                <p className="hero-description">
                    CogniCast researches your topic with Wikipedia, ArXiv, and DuckDuckGo,
                    then uses an LLM to script, narrate, and render a complete educational video — fully automated.
                </p>
                <div className="hero-cta-row">
                    <a href="#generate-section" className="btn-primary hero-cta">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="5 3 19 12 5 21 5 3" />
                        </svg>
                        Start Generating
                    </a>
                    <div className="hero-stats">
                        <div className="hero-stat">
                            <span className="stat-value">3</span>
                            <span className="stat-label">Research Sources</span>
                        </div>
                        <div className="hero-stat-divider" />
                        <div className="hero-stat">
                            <span className="stat-value">AI</span>
                            <span className="stat-label">Script Generation</span>
                        </div>
                        <div className="hero-stat-divider" />
                        <div className="hero-stat">
                            <span className="stat-value">HD</span>
                            <span className="stat-label">Video Output</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="hero-visual animate-fadeIn" style={{ animationDelay: '0.3s' }}>
                <div className="hero-glow" />
                <div className="hero-cards-stack">
                    <div className="hero-card hero-card-back">
                        <div className="hero-card-line" />
                        <div className="hero-card-line short" />
                    </div>
                    <div className="hero-card hero-card-front">
                        <div className="hero-card-icon">🎬</div>
                        <div className="hero-card-content-lines">
                            <div className="hero-card-line" />
                            <div className="hero-card-line short" />
                            <div className="hero-card-line medium" />
                        </div>
                        <div className="hero-card-badge-row">
                            <span className="mini-badge">Research ✓</span>
                            <span className="mini-badge">Script ✓</span>
                            <span className="mini-badge active">Rendering…</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
