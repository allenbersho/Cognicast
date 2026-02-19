import './HistoryPanel.css'

function formatDate(iso) {
    try {
        const d = new Date(iso)
        return d.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
    } catch {
        return iso
    }
}

const COMPLEXITY_COLORS = {
    Beginner: '#22c55e',
    Intermediate: '#3b82f6',
    Advanced: '#a855f7',
}

export default function HistoryPanel() {
    let history = []
    try {
        history = JSON.parse(localStorage.getItem('cognicast_history') || '[]')
    } catch { }

    if (history.length === 0) return null

    const clearHistory = () => {
        localStorage.removeItem('cognicast_history')
        window.location.reload()
    }

    return (
        <div className="history-wrapper animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            <div className="history-header-row">
                <h2 className="history-title">
                    <span>🕓</span> Recent Generations
                </h2>
                <button className="clear-btn" onClick={clearHistory}>Clear History</button>
            </div>

            <div className="history-grid">
                {history.map((item, i) => (
                    <a key={i} href={item.url} target="_blank" rel="noreferrer" className="glass-card history-card">
                        <div className="history-card-thumb">
                            <span className="thumb-icon">🎬</span>
                        </div>
                        <div className="history-card-info">
                            <span className="history-topic">{item.topic}</span>
                            <div className="history-meta">
                                <span
                                    className="history-complexity"
                                    style={{ color: COMPLEXITY_COLORS[item.complexity] || '#94a3b8' }}
                                >
                                    ● {item.complexity || 'Beginner'}
                                </span>
                                <span className="history-date">{formatDate(item.timestamp)}</span>
                            </div>
                        </div>
                        <svg className="history-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                ))}
            </div>
        </div>
    )
}
