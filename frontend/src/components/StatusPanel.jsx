import './StatusPanel.css'

const STEPS = [
    { key: 'queued', label: 'Queued', icon: '⏳' },
    { key: 'processing', label: 'Researching Topic', icon: '🔎' },
    { key: 'scripting', label: 'Writing Script', icon: '✍️' },
    { key: 'rendering', label: 'Rendering Video', icon: '🎬' },
    { key: 'complete', label: 'Complete!', icon: '✅' },
]

function getStepIndex(status) {
    if (!status) return 0
    const s = status.toLowerCase()
    if (s === 'queued') return 0
    if (s === 'processing' || s === 'researching') return 1
    if (s === 'scripting') return 2
    if (s === 'rendering') return 3
    if (s === 'complete' || s === 'done') return 4
    return 1
}

export default function StatusPanel({ status, jobId }) {
    const stepIdx = getStepIndex(status)
    const isFailed = status === 'failed' || status === 'error'

    return (
        <div className="glass-card status-panel animate-fadeInUp">
            <div className="status-header">
                <span className="status-header-title">Job Status</span>
                {jobId && <code className="job-id">{jobId}</code>}
                {isFailed ? (
                    <span className="badge badge-failed">Failed</span>
                ) : stepIdx === 4 ? (
                    <span className="badge badge-complete">Complete</span>
                ) : (
                    <span className="badge badge-processing">
                        <span className="pulse-dot" />
                        Processing
                    </span>
                )}
            </div>

            <div className="status-track">
                {STEPS.map((step, i) => {
                    const done = i < stepIdx
                    const active = i === stepIdx && !isFailed
                    return (
                        <div key={step.key} className={`status-step ${done ? 'done' : ''} ${active ? 'active' : ''} ${isFailed && i === stepIdx ? 'failed' : ''}`}>
                            <div className="step-node">
                                <span className="step-icon">{isFailed && i === stepIdx ? '✗' : done ? '✓' : step.icon}</span>
                            </div>
                            {i < STEPS.length - 1 && (
                                <div className={`step-connector ${done ? 'filled' : ''} ${active ? 'animated' : ''}`} />
                            )}
                            <span className="step-label">{step.label}</span>
                        </div>
                    )
                })}
            </div>

            {!isFailed && stepIdx < 4 && (
                <div className="progress-bar-wrap">
                    <div className="progress-bar-track">
                        <div
                            className="progress-bar-fill"
                            style={{ width: `${(stepIdx / (STEPS.length - 1)) * 100}%` }}
                        />
                    </div>
                    <span className="progress-text">{Math.round((stepIdx / (STEPS.length - 1)) * 100)}%</span>
                </div>
            )}
        </div>
    )
}
