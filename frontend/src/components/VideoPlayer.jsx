import './VideoPlayer.css'

export default function VideoPlayer({ src, topic }) {
    const downloadName = topic ? `${topic.replace(/\s+/g, '_')}.mp4` : 'cognicast_video.mp4'

    return (
        <div className="glass-card video-player-card animate-fadeInUp">
            <div className="video-player-header">
                <div className="video-player-title-row">
                    <span className="vp-icon">🎬</span>
                    <div>
                        <h3 className="vp-title">Your Video is Ready!</h3>
                        <p className="vp-subtitle">{topic || 'Generated Video'}</p>
                    </div>
                </div>
                <a
                    href={src}
                    download={downloadName}
                    className="btn-primary vp-download-btn"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Download
                </a>
            </div>
            <div className="video-wrap">
                <video
                    controls
                    autoPlay
                    className="video-el"
                    src={src}
                    onError={(e) => console.error('Video load error', e)}
                >
                    Your browser does not support HTML5 video.
                </video>
            </div>
        </div>
    )
}
