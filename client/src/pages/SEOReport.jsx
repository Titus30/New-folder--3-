import { useEffect, useState } from 'react'

function GaugeRing({ score, size = 120, label, color = '#6366f1' }) {
  const r = 44
  const circ = 2 * Math.PI * r
  const offset = circ - (score / 100) * circ
  return (
    <div className="score-ring-container" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
        <circle
          cx="50" cy="50" r={r} fill="none"
          stroke={color} strokeWidth="10"
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 50 50)"
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
      </svg>
      <div className="score-ring-label">
        <div className="score-ring-value" style={{ color, fontSize: size < 100 ? '1.1rem' : '1.6rem' }}>{score}</div>
        <div className="score-ring-sub">{label}</div>
      </div>
    </div>
  )
}

function MetricRow({ label, value, max = 100, note, color = 'var(--primary)' }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <div style={{ flex: '0 0 160px' }}>
        <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{label}</div>
        {note && <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{note}</div>}
      </div>
      <div className="progress-bar" style={{ flex: 1 }}>
        <div className="progress-fill" style={{ width: `${(value / max) * 100}%`, background: color }} />
      </div>
      <div style={{ fontSize: '0.85rem', fontWeight: 700, color, width: 36, textAlign: 'right' }}>{value}</div>
    </div>
  )
}

export default function SEOReport({ sharedState }) {
  const [report, setReport] = useState(null)
  const [blogMeta, setBlogMeta] = useState(null)
  const [loading, setLoading] = useState(false)
  const [activeBlog, setActiveBlog] = useState('blog1')

  useEffect(() => {
    loadReport(activeBlog)
  }, [activeBlog])

  const loadReport = async (id) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/blog/${id}`).then(r => r.json())
      if (res.blog) { setReport(res.blog.seoReport); setBlogMeta(res.blog) }
    } catch (e) { console.error(e) } finally { setLoading(false) }
  }

  // Use shared state report if available and more recent
  const activeReport = sharedState?.seoReport && !loading ? sharedState.seoReport : report

  return (
    <div className="animate-fade-in-up">
      <div className="page-header">
        <h1>📊 <span className="gradient-text">SEO Report</span></h1>
        <p>Full algorithmic SEO validation — keyword density, readability, snippet readiness, GEO optimization</p>
      </div>

      {/* Blog selector */}
      <div className="tabs mb-4" style={{ maxWidth: 360 }}>
        <button className={`tab ${activeBlog === 'blog1' ? 'active' : ''}`} id="seo-tab-blog1" onClick={() => setActiveBlog('blog1')}>Blog 1 — Brand Authority</button>
        <button className={`tab ${activeBlog === 'blog2' ? 'active' : ''}`} id="seo-tab-blog2" onClick={() => setActiveBlog('blog2')}>Blog 2 — Thought Leadership</button>
      </div>

      {loading && (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <span className="spinner" style={{ width: 32, height: 32, borderWidth: 3 }} />
        </div>
      )}

      {!loading && activeReport && (
        <>
          {/* Main gauge row */}
          <div className="card mb-4">
            <div className="card-header">
              <div>
                <h3>Overall SEO Scorecard</h3>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>{blogMeta?.title}</div>
              </div>
              <div className="flex gap-2 items-center">
                <span className={`badge ${activeReport.grade === 'A' ? 'badge-success' : activeReport.grade === 'B' ? 'badge-warning' : 'badge-danger'}`} style={{ fontSize: '0.85rem', padding: '0.3rem 0.75rem' }}>
                  Grade {activeReport.grade}
                </span>
              </div>
            </div>
            <div className="flex gap-4 items-center" style={{ flexWrap: 'wrap', justifyContent: 'center', gap: '2rem', padding: '0.5rem 0' }}>
              <GaugeRing score={activeReport.seoScore} label="SEO Score" color="#6366f1" />
              <GaugeRing score={activeReport.readabilityScore} label="Readability" color="#06b6d4" />
              <GaugeRing score={activeReport.snippetReadiness?.probability} label="Snippet Ready" color="#a855f7" />
              <GaugeRing score={activeReport.geoScore?.score} label="GEO Score" color="#10b981" />
              <GaugeRing score={activeReport.aiDetection?.naturalness} label="Naturalness" color="#f59e0b" />
            </div>
          </div>

          <div className="grid-2" style={{ gap: '1.25rem', alignItems: 'start' }}>
            {/* Left Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* Keyword Density */}
              <div className="card">
                <div className="card-header"><h3>🔠 Keyword Density</h3><span className="badge badge-info">Target: 0.5–2.5%</span></div>
                <table className="data-table" style={{ fontSize: '0.8rem' }}>
                  <thead><tr><th>Keyword</th><th>Count</th><th>Density</th><th>Status</th></tr></thead>
                  <tbody>
                    {Object.entries(activeReport.keywordDensity || {}).map(([kw, d], i) => (
                      <tr key={i}>
                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>{kw}</td>
                        <td>{d.count}</td>
                        <td style={{ fontWeight: 600, color: d.status === 'optimal' ? 'var(--success)' : 'var(--warning)' }}>{d.density}%</td>
                        <td><span className={`badge ${d.status === 'optimal' ? 'badge-success' : 'badge-warning'}`}>{d.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Heading Structure */}
              <div className="card">
                <div className="card-header"><h3>🗂️ Heading Structure</h3><span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary-light)' }}>{activeReport.headingAnalysis?.score}/100</span></div>
                <div className="flex gap-4 mb-3" style={{ flexWrap: 'wrap' }}>
                  {['H1', 'H2', 'H3'].map((tag, i) => {
                    const val = [activeReport.headingAnalysis?.h1, activeReport.headingAnalysis?.h2, activeReport.headingAnalysis?.h3][i]
                    const ok = [val === 1, val >= 3, val >= 2][i]
                    return (
                      <div key={tag} style={{ textAlign: 'center', padding: '0.75rem 1.25rem', background: ok ? 'rgba(16,185,129,0.08)' : 'rgba(239,68,68,0.08)', borderRadius: 'var(--radius-md)', border: `1px solid ${ok ? 'rgba(16,185,129,0.25)' : 'rgba(239,68,68,0.25)'}` }}>
                        <div style={{ fontSize: '1.5rem', fontWeight: 800, color: ok ? 'var(--success)' : 'var(--danger)' }}>{val}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{tag} tags</div>
                      </div>
                    )
                  })}
                </div>
                {activeReport.headingAnalysis?.issues?.length > 0 && (
                  <div>{activeReport.headingAnalysis.issues.map((iss, i) => (
                    <div key={i} className="alert alert-warning mb-1" style={{ fontSize: '0.78rem' }}>⚠ {iss}</div>
                  ))}</div>
                )}
              </div>

              {/* Snippet Readiness */}
              <div className="card">
                <div className="card-header"><h3>⭐ Featured Snippet Readiness</h3><span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent2)' }}>{activeReport.snippetReadiness?.probability}%</span></div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                  {Object.entries(activeReport.snippetReadiness?.checks || {}).map(([check, passed], i) => (
                    <div key={i} className="flex items-center gap-2" style={{ fontSize: '0.78rem', padding: '0.4rem 0.6rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)' }}>
                      <span style={{ color: passed ? 'var(--success)' : 'var(--danger)' }}>{passed ? '✓' : '✗'}</span>
                      <span style={{ color: passed ? 'var(--text-secondary)' : 'var(--text-muted)' }}>
                        {check.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* Meta Tags */}
              <div className="card">
                <div className="card-header"><h3>🏷️ Meta Tag Analysis</h3><span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary-light)' }}>{activeReport.metaAnalysis?.score}/100</span></div>
                <MetricRow label="Meta Score" value={activeReport.metaAnalysis?.score} color="#6366f1" />
                {activeReport.metaAnalysis?.issues?.map((iss, i) => (
                  <div key={i} className="alert alert-warning mb-1" style={{ fontSize: '0.78rem' }}>⚠ {iss}</div>
                ))}
                {activeReport.metaAnalysis?.issues?.length === 0 && (
                  <div className="alert alert-success" style={{ fontSize: '0.78rem' }}>✓ All meta tags are optimized</div>
                )}
              </div>

              {/* GEO Score */}
              <div className="card">
                <div className="card-header"><h3>🌐 GEO Optimization</h3><span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--success)' }}>{activeReport.geoScore?.score}/100</span></div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {Object.entries(activeReport.geoScore?.signals || {}).map(([signal, passed], i) => (
                    <div key={i} className="flex items-center gap-2" style={{ fontSize: '0.8rem' }}>
                      <span style={{ color: passed ? 'var(--success)' : 'var(--danger)' }}>{passed ? '✓' : '✗'}</span>
                      <span style={{ color: 'var(--text-secondary)', textTransform: 'capitalize' }}>
                        {signal.replace(/([A-Z])/g, ' $1')}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="alert alert-info mt-3" style={{ fontSize: '0.75rem' }}>
                  💡 GEO optimization ensures content is cited by ChatGPT, Perplexity, and Google AI Overviews
                </div>
              </div>

              {/* AI Detection */}
              <div className="card">
                <div className="card-header"><h3>🤖 AI Detection Estimate</h3></div>
                <div className="flex gap-4" style={{ marginBottom: '1rem' }}>
                  <div style={{ textAlign: 'center', flex: 1 }}>
                    <div style={{ fontSize: '2rem', fontWeight: 800, color: activeReport.aiDetection?.estimatedAIScore <= 40 ? 'var(--success)' : 'var(--warning)' }}>
                      {activeReport.aiDetection?.estimatedAIScore}%
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>AI Content Score</div>
                  </div>
                  <div style={{ textAlign: 'center', flex: 1 }}>
                    <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--success)' }}>{activeReport.aiDetection?.naturalness}%</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Naturalness</div>
                  </div>
                  <div style={{ textAlign: 'center', flex: 1 }}>
                    <span className={`badge ${activeReport.aiDetection?.verdict === 'Likely Human' ? 'badge-success' : 'badge-warning'}`} style={{ padding: '0.4rem 0.6rem' }}>
                      {activeReport.aiDetection?.verdict}
                    </span>
                  </div>
                </div>
                {activeReport.aiDetection?.tips?.length > 0 && (
                  <div>
                    <div className="section-title">Humanization Tips</div>
                    {activeReport.aiDetection.tips.map((t, i) => (
                      <div key={i} style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', padding: '0.35rem 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                        💡 {t}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Strengths & Improvements */}
              <div className="card">
                <div className="section-title mb-2">✅ Strengths</div>
                {activeReport.summary?.strengths?.map((s, i) => (
                  <div key={i} className="flex gap-2 mb-1" style={{ fontSize: '0.8rem', color: 'var(--success)' }}>✓ {s}</div>
                ))}
                {activeReport.summary?.improvements?.length > 0 && (
                  <>
                    <div className="divider" />
                    <div className="section-title mb-2">🔧 Improvements</div>
                    {activeReport.summary.improvements.map((s, i) => (
                      <div key={i} className="flex gap-2 mb-1" style={{ fontSize: '0.8rem', color: 'var(--warning)' }}>→ {s}</div>
                    ))}
                  </>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
