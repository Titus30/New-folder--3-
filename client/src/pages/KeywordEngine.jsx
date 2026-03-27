import { useState } from 'react'

const SAMPLE_KEYWORDS = [
  'ai blog automation india', 'best ai blog tool india', 'blogy', 'ai content generator',
  'seo blog tool', 'automated blogging', 'martech tools india', 'organic traffic autopilot',
  'cheapest seo india', 'content marketing automation', 'blog generation ai', 'geo optimization'
]

const INTENT_COLORS = {
  informational: { color: '#60a5fa', bg: 'rgba(59,130,246,0.1)', border: 'rgba(59,130,246,0.25)' },
  transactional: { color: '#34d399', bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.25)' },
  navigational:  { color: '#f472b6', bg: 'rgba(244,114,182,0.1)', border: 'rgba(244,114,182,0.25)' },
  commercial:    { color: '#fbbf24', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)' },
}

const PRIORITY_BADGE = {
  high:   { class: 'badge-success', label: 'High' },
  medium: { class: 'badge-warning', label: 'Medium' },
  low:    { class: 'badge-danger',  label: 'Low' },
}

function ScoreBar({ value, max = 100, color = 'var(--primary)' }) {
  return (
    <div className="progress-bar" style={{ width: '80px' }}>
      <div className="progress-fill" style={{ width: `${(value / max) * 100}%`, background: color }} />
    </div>
  )
}

export default function KeywordEngine({ onNavigate, sharedState, updateShared }) {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [serpResult, setSerpResult] = useState(null)
  const [activeTab, setActiveTab] = useState('clusters')
  const [error, setError] = useState(null)

  const selectedKeywords = input.split('\n').map(k => k.trim()).filter(Boolean)

  const useSample = () => setInput(SAMPLE_KEYWORDS.join('\n'))

  const runAnalysis = async () => {
    const kws = input.split('\n').map(k => k.trim()).filter(Boolean)
    if (kws.length === 0) return setError('Enter at least one keyword')
    setLoading(true); setError(null); setResult(null); setSerpResult(null)
    try {
      const [clusterRes, serpRes] = await Promise.all([
        fetch('/api/keywords/cluster', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ keywords: kws })
        }).then(r => r.json()),
        fetch('/api/serp/gap', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ keywords: kws })
        }).then(r => r.json())
      ])
      setResult(clusterRes)
      setSerpResult(serpRes)
      updateShared({ keywords: kws, clusterData: clusterRes })
      setActiveTab('clusters')
    } catch (e) {
      setError('API error: ' + e.message)
    } finally {
      setLoading(false)
    }
  }

  const allClustered = result ? Object.values(result.clusters).flat() : []

  return (
    <div className="animate-fade-in-up">
      <div className="page-header">
        <h1>🔍 <span className="gradient-text">Keyword Engine</span></h1>
        <p>Cluster keywords by intent, analyze SERP gaps, and identify high-value opportunities</p>
      </div>

      <div className="grid-2" style={{ gap: '1.25rem', alignItems: 'start' }}>
        {/* Input Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card">
            <div className="card-header">
              <h3>Seed Keywords</h3>
              <button className="btn btn-secondary btn-sm" id="btn-use-sample" onClick={useSample}>Use Sample</button>
            </div>
            <label className="form-label">Enter keywords (one per line)</label>
            <textarea
              className="textarea"
              id="keyword-input"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={`ai blog automation india\nbest ai blog tool india\nblogy\nseo blog tool\n…`}
              style={{ minHeight: '200px', fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}
            />
            <div className="flex items-center justify-between mt-3">
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {selectedKeywords.length} keyword{selectedKeywords.length !== 1 ? 's' : ''}
              </span>
              <button
                className="btn btn-primary"
                id="btn-run-analysis"
                onClick={runAnalysis}
                disabled={loading}
              >
                {loading ? <><span className="spinner" /> Analyzing…</> : '⚡ Run Analysis'}
              </button>
            </div>
            {error && <div className="alert alert-danger mt-2" style={{ fontSize: '0.82rem' }}>⚠️ {error}</div>}
          </div>

          {/* Summary Card */}
          {result?.summary && (
            <div className="card animate-fade-in">
              <div className="section-title">Cluster Summary</div>
              <div className="grid-2" style={{ gap: '0.75rem' }}>
                {[
                  { label: 'Total Keywords', value: result.summary.totalKeywords },
                  { label: 'Monthly Volume', value: result.summary.totalSearchVolume?.toLocaleString() },
                  { label: 'Traffic Potential', value: result.summary.totalTrafficPotential?.toLocaleString() },
                  { label: 'Avg Difficulty', value: result.summary.avgDifficulty + '/100' },
                ].map((s, i) => (
                  <div key={i} style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--primary-light)' }}>{s.value}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Cluster distribution */}
              <div className="divider" />
              <div className="section-title">Intent Distribution</div>
              {Object.entries(result.summary.clusters || {}).map(([intent, count]) => (
                count > 0 && (
                  <div key={intent} className="flex items-center gap-2 mb-2">
                    <span style={{ color: INTENT_COLORS[intent]?.color, fontSize: '0.78rem', width: 90, fontWeight: 600, textTransform: 'capitalize' }}>{intent}</span>
                    <div className="progress-bar" style={{ flex: 1 }}>
                      <div className="progress-fill" style={{ width: `${(count / result.summary.totalKeywords) * 100}%`, background: INTENT_COLORS[intent]?.color }} />
                    </div>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', width: 20, textAlign: 'right' }}>{count}</span>
                  </div>
                )
              ))}

              <button className="btn btn-accent w-full mt-3" id="btn-generate-from-cluster" onClick={() => onNavigate('blogs')}>
                📝 Generate Blogs from Clusters
              </button>
            </div>
          )}
        </div>

        {/* Results Panel */}
        <div>
          {result ? (
            <div className="animate-fade-in">
              {/* Tabs */}
              <div className="tabs mb-3">
                <button className={`tab ${activeTab === 'clusters' ? 'active' : ''}`} id="tab-clusters" onClick={() => setActiveTab('clusters')}>Clusters</button>
                <button className={`tab ${activeTab === 'opportunities' ? 'active' : ''}`} id="tab-opportunities" onClick={() => setActiveTab('opportunities')}>Opportunities</button>
                <button className={`tab ${activeTab === 'serp' ? 'active' : ''}`} id="tab-serp" onClick={() => setActiveTab('serp')}>SERP Gaps</button>
              </div>

              {/* Clusters tab */}
              {activeTab === 'clusters' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {Object.entries(result.clusters).map(([intent, kws]) => (
                    kws.length > 0 && (
                      <div key={intent} className="card">
                        <div className="flex items-center justify-between mb-2">
                          <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'capitalize', color: INTENT_COLORS[intent]?.color }}>{intent}</span>
                          <span className="badge" style={{ background: INTENT_COLORS[intent]?.bg, color: INTENT_COLORS[intent]?.color, borderColor: INTENT_COLORS[intent]?.border }}>
                            {kws.length} keywords
                          </span>
                        </div>
                        <table className="data-table" style={{ fontSize: '0.78rem' }}>
                          <thead>
                            <tr>
                              <th>Keyword</th>
                              <th>Volume</th>
                              <th>KD</th>
                              <th>Traffic</th>
                              <th>Priority</th>
                            </tr>
                          </thead>
                          <tbody>
                            {kws.slice(0, 5).map((kw, i) => (
                              <tr key={i}>
                                <td style={{ maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{kw.keyword}</td>
                                <td style={{ color: 'var(--text-secondary)' }}>{kw.searchVolume?.toLocaleString()}</td>
                                <td>
                                  <span style={{ color: kw.difficulty < 35 ? 'var(--success)' : kw.difficulty < 50 ? 'var(--warning)' : 'var(--danger)', fontWeight: 600 }}>
                                    {kw.difficulty}
                                  </span>
                                </td>
                                <td style={{ color: 'var(--primary-light)', fontWeight: 600 }}>{kw.trafficPotential}</td>
                                <td><span className={`badge ${PRIORITY_BADGE[kw.priority]?.class}`}>{PRIORITY_BADGE[kw.priority]?.label}</span></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )
                  ))}
                </div>
              )}

              {/* Opportunities tab */}
              {activeTab === 'opportunities' && result.summary?.topOpportunities && (
                <div className="card">
                  <div className="section-title">Top Keyword Opportunities (Low KD, High Volume)</div>
                  {result.summary.topOpportunities.map((kw, i) => (
                    <div key={i} className="pipeline-stage complete mb-2">
                      <div className="stage-num complete" style={{ fontSize: '0.85rem' }}>{i + 1}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>{kw.keyword}</div>
                        <div className="flex gap-3 mt-1" style={{ flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Vol: <b style={{ color: 'var(--text-secondary)' }}>{kw.searchVolume?.toLocaleString()}</b></span>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>KD: <b style={{ color: 'var(--success)' }}>{kw.difficulty}</b></span>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>CPC: <b style={{ color: 'var(--warning)' }}>₹{kw.cpc}</b></span>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Traffic Est: <b style={{ color: 'var(--primary-light)' }}>{kw.trafficPotential}/mo</b></span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* SERP Gaps tab */}
              {activeTab === 'serp' && serpResult && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                  {/* Opportunity score */}
                  <div className="card" style={{ textAlign: 'center', padding: '1.25rem' }}>
                    <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--success)', lineHeight: 1 }}>{serpResult.opportunityScore}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Opportunity Score / 100</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                      ~{serpResult.projectedTrafficIfOptimized?.toLocaleString()} visits/mo potential · {serpResult.estimatedTimeToRank}
                    </div>
                  </div>
                  {/* Content gaps */}
                  <div className="card">
                    <div className="section-title">Content Gaps vs. Top 10</div>
                    {serpResult.contentGaps?.map((gap, i) => (
                      <div key={i} className="flex gap-2 mb-2" style={{ fontSize: '0.8rem' }}>
                        <span style={{ color: 'var(--warning)', marginTop: '0.1rem' }}>⚠</span>
                        <span style={{ color: 'var(--text-secondary)' }}>{gap}</span>
                      </div>
                    ))}
                  </div>
                  {/* Structural gaps */}
                  <div className="card">
                    <div className="section-title">Structural Opportunities</div>
                    {serpResult.structuralGaps?.map((g, i) => (
                      <div key={i} className="pipeline-stage mb-2" style={{ padding: '0.65rem 0.875rem' }}>
                        <span className={`badge ${g.opportunity === 'high' ? 'badge-success' : 'badge-warning'}`} style={{ minWidth: 52, justifyContent: 'center' }}>{g.opportunity}</span>
                        <div>
                          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>{g.type}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{g.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* PAA */}
                  <div className="card">
                    <div className="section-title">People Also Ask</div>
                    {serpResult.peopleAlsoAsk?.map((q, i) => (
                      <div key={i} style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', padding: '0.45rem 0', borderBottom: '1px solid var(--border)' }}>
                        ❓ {q}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
              <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Ready to Analyze</h3>
              <p style={{ fontSize: '0.85rem' }}>Enter keywords and click Run Analysis to see clusters, traffic potential, and SERP gaps</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
