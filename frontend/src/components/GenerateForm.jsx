import { useState, useRef, useEffect } from 'react'
import axios from 'axios'
import StatusPanel from './StatusPanel'
import VideoPlayer from './VideoPlayer'
import './GenerateForm.css'

const COMPLEXITY_OPTIONS = [
    { value: 'Beginner', label: '🟢 Beginner', desc: 'Simple explanations, clear language' },
    { value: 'Intermediate', label: '🔵 Intermediate', desc: 'Balanced depth and accessibility' },
    { value: 'Advanced', label: '🟣 Advanced', desc: 'In-depth, technical content' },
]

export default function GenerateForm({ onVideoGenerated }) {
    const [topic, setTopic] = useState('')
    const [complexity, setComplexity] = useState('Beginner')
    const [loading, setLoading] = useState(false)
    const [jobId, setJobId] = useState(null)
    const [status, setStatus] = useState(null)
    const [videoPath, setVideoPath] = useState(null)
    const [error, setError] = useState(null)
    const pollRef = useRef(null)

    const stopPolling = () => {
        if (pollRef.current) {
            clearInterval(pollRef.current)
            pollRef.current = null
        }
    }

    useEffect(() => () => stopPolling(), [])

    const startPolling = (id) => {
        stopPolling()
        pollRef.current = setInterval(async () => {
            try {
                const res = await axios.get(`/status/${id}`)
                const data = res.data
                setStatus(data.status)
                if (data.status === 'complete' || data.status === 'done') {
                    stopPolling()
                    setLoading(false)
                    const path = data.output_path || data.video_path
                    if (path) {
                        const url = path.startsWith('/') ? path : '/' + path.replace(/\\/g, '/')
                        setVideoPath(url)
                        saveToHistory(topic, url)
                        onVideoGenerated?.()
                    }
                } else if (data.status === 'failed' || data.status === 'error') {
                    stopPolling()
                    setLoading(false)
                    setError(data.error || 'Video generation failed.')
                }
            } catch {
                // keep polling on transient errors
            }
        }, 3000)
    }

    const saveToHistory = (t, url) => {
        try {
            const prev = JSON.parse(localStorage.getItem('cognicast_history') || '[]')
            prev.unshift({ topic: t, url, complexity, timestamp: new Date().toISOString() })
            localStorage.setItem('cognicast_history', JSON.stringify(prev.slice(0, 20)))
        } catch { }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!topic.trim()) return
        setLoading(true)
        setJobId(null)
        setStatus('queued')
        setVideoPath(null)
        setError(null)

        try {
            const res = await axios.post(`/generate?topic=${encodeURIComponent(topic.trim())}&complexity=${complexity}`)
            const id = res.data.job_id
            setJobId(id)
            setStatus('processing')
            startPolling(id)
        } catch (err) {
            setLoading(false)
            setError(err?.response?.data?.detail || 'Failed to start generation. Is the server running?')
            setStatus(null)
        }
    }

    return (
        <div className="generate-wrapper animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
            <div className="glass-card generate-card">
                <div className="generate-header">
                    <div className="generate-header-icon">🧠</div>
                    <div>
                        <h2 className="generate-title">Generate a Video</h2>
                        <p className="generate-subtitle">Enter a topic and watch AI create your video</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="generate-form">
                    <div className="form-group">
                        <label htmlFor="topic">Topic</label>
                        <input
                            id="topic"
                            type="text"
                            className="form-input"
                            placeholder="e.g. Black Holes, Quantum Computing, Climate Change…"
                            value={topic}
                            onChange={e => setTopic(e.target.value)}
                            disabled={loading}
                            autoComplete="off"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="complexity">Complexity Level</label>
                        <select
                            id="complexity"
                            className="form-select"
                            value={complexity}
                            onChange={e => setComplexity(e.target.value)}
                            disabled={loading}
                        >
                            {COMPLEXITY_OPTIONS.map(o => (
                                <option key={o.value} value={o.value}>{o.label} — {o.desc}</option>
                            ))}
                        </select>
                    </div>

                    <div className="complexity-cards">
                        {COMPLEXITY_OPTIONS.map(o => (
                            <button
                                type="button"
                                key={o.value}
                                className={`complexity-card ${complexity === o.value ? 'selected' : ''}`}
                                onClick={() => !loading && setComplexity(o.value)}
                                disabled={loading}
                            >
                                <span className="complexity-label">{o.label}</span>
                                <span className="complexity-desc">{o.desc}</span>
                            </button>
                        ))}
                    </div>

                    <button
                        type="submit"
                        className="btn-primary generate-btn"
                        disabled={loading || !topic.trim()}
                    >
                        {loading ? (
                            <><div className="spinner" /> Generating…</>
                        ) : (
                            <>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                                Generate Video
                            </>
                        )}
                    </button>
                </form>

                {error && (
                    <div className="error-banner animate-fadeIn">
                        <span>⚠️</span> {error}
                    </div>
                )}
            </div>

            {(status || jobId) && (
                <StatusPanel status={status} jobId={jobId} />
            )}

            {videoPath && (
                <VideoPlayer src={videoPath} topic={topic} />
            )}
        </div>
    )
}
