import { useEffect, useState } from 'react'

const SEV_MAP = {
  critical: { class: 'badge-danger',   label: 'Critical' },
  high:     { class: 'badge-warning',  label: 'High' },
  medium:   { class: 'badge-info',     label: 'Medium' },
  low:      { class: 'badge-primary',  label: 'Low' },
}

const TYPE_MAP = {
  UX:         { color: '#818cf8', icon: '🎨' },
  SEO:        { color: '#34d399', icon: '📈' },
  Technical:  { color: '#f472b6', icon: '⚙️' },
  Indexing:   { color: '#fbbf24', icon: '🔎' },
}

const IMP_MAP = {
  high:   { color: '#ef4444', label: 'High Impact' },
  medium: { color: '#f59e0b', label: 'Medium Impact' },
  low:    { color: '#6366f1', label: 'Low Impact' },
}

export default function ProductAnalysis() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('bugs')

  useEffect(() => {
    fetch('/api/blog/analysis/product')
      .then(r => r.json())
      .then(d => { setData(d.analysis); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  if (loading) return (
    <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
      <span className="spinner" style={{ width: 32, height: 32, borderWidth: 3 }} />
    </div>
  )
  if (!data) return null

  return (
    <div className="animate-fade-in-up">
      <div className="page-header">
        <h1>🔬 <span className="gradient-text">Blogy Product Audit</span></h1>
        <p>Critical evaluation of dashboard.blogy.in — UX, SEO, technical, and conversion analysis</p>
      </div>

      {/* Overview card */}
      <div className="card card-glow mb-4">
        <div className="flex items-center justify-between" style={{ flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>
              {data.overview.product} · {data.overview.auditDate}
            </div>
            <h2 style={{ marginBottom: '0.35rem' }}>Overall Audit Score</h2>
            <p style={{ fontSize: '0.85rem' }}>{data.overview.summary}</p>
          </div>
          <div style={{ textAlign: 'center', flexShrink: 0 }}>
            <div style={{ fontSize: '4rem', fontWeight: 900, color: 'var(--warning)', lineHeight: 1 }}>{data.overview.overallScore}</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--warning)' }}>Grade {data.overview.grade}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>→ Can reach 85+ with fixes</div>
          </div>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid-4 mb-4">
        {[
          { value: data.bugs.length, label: 'Bugs Found', color: 'var(--danger)', icon: '🐛' },
          { value: data.newFeatures.length, label: 'Feature Ideas', color: 'var(--accent)', icon: '💡' },
          { value: data.seoRisks.length, label: 'SEO Risks', color: 'var(--warning)', icon: '⚠️' },
          { value: data.userFlow.personas.length, label: 'User Personas', color: 'var(--primary-light)', icon: '👤' },
        ].map((s, i) => (
          <div key={i} className="card stat-card">
            <div style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>{s.icon}</div>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="tabs mb-4">
        {[
          { id: 'bugs',        label: `🐛 Bugs (${data.bugs.length})` },
          { id: 'userflow',    label: '👤 User Flow' },
          { id: 'seorisks',   label: '⚠️ SEO Risks' },
          { id: 'features',   label: `💡 Features (${data.newFeatures.length})` },
          { id: 'strategy',   label: '🎯 Differentiation' },
          { id: 'scalability', label: '📐 Scalability' },
        ].map(t => (
          <button key={t.id} className={`tab ${activeTab === t.id ? 'active' : ''}`} id={`audit-tab-${t.id}`} onClick={() => setActiveTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Bugs tab */}
      {activeTab === 'bugs' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }} className="animate-fade-in">
          {data.bugs.map((bug, i) => (
            <div key={i} className="card" style={{ borderLeft: `3px solid ${TYPE_MAP[bug.type]?.color}` }}>
              <div className="flex items-center justify-between mb-2" style={{ flexWrap: 'wrap', gap: '0.5rem' }}>
                <div className="flex gap-2 items-center">
                  <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{bug.id}</span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: TYPE_MAP[bug.type]?.color }}>
                    {TYPE_MAP[bug.type]?.icon} {bug.type}
                  </span>
                  <span className={`badge ${SEV_MAP[bug.severity]?.class}`}>{SEV_MAP[bug.severity]?.label}</span>
                </div>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.04)', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-sm)' }}>
                  📍 {bug.location}
                </span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>{bug.title}</div>
              <p style={{ fontSize: '0.82rem', marginBottom: '0.6rem' }}>{bug.description}</p>
              <div className="alert alert-success" style={{ fontSize: '0.78rem' }}>
                <span style={{ fontWeight: 700 }}>Fix:</span> {bug.fix}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>Impact: {bug.impact}</div>
            </div>
          ))}
        </div>
      )}

      {/* User Flow tab */}
      {activeTab === 'userflow' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} className="animate-fade-in">
          {data.userFlow.personas.map((p, i) => (
            <div key={i} className="card">
              <div className="flex items-center gap-2 mb-3">
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(99,102,241,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>
                  {i === 0 ? '🚀' : i === 1 ? '🏢' : '🤝'}
                </div>
                <h3>{p.name}</h3>
              </div>
              <div className="section-title">Journey</div>
              <div className="flex items-center gap-1 mb-3" style={{ flexWrap: 'wrap' }}>
                {p.journey[0]?.split(' → ').map((step, j, arr) => (
                  <>
                    <span key={j} style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', background: 'rgba(99,102,241,0.08)', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(99,102,241,0.2)' }}>{step}</span>
                    {j < arr.length - 1 && <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>→</span>}
                  </>
                ))}
              </div>
              <div className="grid-2" style={{ gap: '0.75rem' }}>
                <div>
                  <div className="section-title">Pain Points</div>
                  {p.painPoints.map((pt, j) => (
                    <div key={j} className="flex gap-2 mb-1" style={{ fontSize: '0.78rem', color: 'var(--danger)' }}>✗ {pt}</div>
                  ))}
                </div>
                <div>
                  <div className="section-title">Recommendations</div>
                  {p.recommendations.map((r, j) => (
                    <div key={j} className="flex gap-2 mb-1" style={{ fontSize: '0.78rem', color: 'var(--success)' }}>→ {r}</div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Funnel friction */}
          <div className="card">
            <h3 style={{ marginBottom: '1rem' }}>Conversion Funnel Friction Map</h3>
            <table className="data-table">
              <thead><tr><th>Funnel Stage</th><th>Friction Level</th><th>Issue</th></tr></thead>
              <tbody>
                {data.userFlow.funnelFriction.map((f, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 500, color: 'var(--text-primary)', fontSize: '0.82rem' }}>{f.stage}</td>
                    <td><span className={`badge ${f.friction === 'High' ? 'badge-danger' : f.friction === 'Medium' ? 'badge-warning' : 'badge-success'}`}>{f.friction}</span></td>
                    <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{f.issue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SEO Risks tab */}
      {activeTab === 'seorisks' && (
        <div className="card animate-fade-in">
          <table className="data-table">
            <thead><tr><th>Risk</th><th>Severity</th><th>Recommendation</th></tr></thead>
            <tbody>
              {data.seoRisks.map((r, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 500, color: 'var(--text-primary)', fontSize: '0.83rem' }}>{r.risk}</td>
                  <td><span className={`badge ${SEV_MAP[r.severity]?.class || 'badge-info'}`}>{r.severity}</span></td>
                  <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{r.recommendation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Features tab */}
      {activeTab === 'features' && (
        <div className="grid-2 animate-fade-in" style={{ gap: '0.875rem' }}>
          {data.newFeatures.map((f, i) => (
            <div key={i} className="card" style={{ borderTop: `3px solid ${IMP_MAP[f.impact.toLowerCase()]?.color}` }}>
              <div className="flex items-center justify-between mb-2">
                <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{f.id}</span>
                <div className="flex gap-1">
                  <span className={`badge ${f.impact === 'High' ? 'badge-danger' : 'badge-warning'}`}>{f.impact} Impact</span>
                  <span className="badge badge-primary">{f.effort} Effort</span>
                </div>
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
                #{f.priority} · {f.name}
              </div>
              <p style={{ fontSize: '0.82rem' }}>{f.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Scalability tab */}
      {activeTab === 'scalability' && data.scalabilityArchitecture && (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card card-glow">
            <h3 style={{ marginBottom: '0.4rem' }}>Technical Scalability Architecture</h3>
            <p style={{ fontSize: '0.83rem' }}>{data.scalabilityArchitecture.overview}</p>
          </div>

          {/* Tiers */}
          {data.scalabilityArchitecture.tiers.map((tier, i) => (
            <div key={i} className="card" style={{ borderLeft: `3px solid ${i === 0 ? 'var(--text-muted)' : i === 1 ? 'var(--warning)' : 'var(--success)'}` }}>
              <div className="flex items-center justify-between mb-2" style={{ flexWrap: 'wrap', gap: '0.5rem' }}>
                <h3 style={{ fontSize: '0.9rem' }}>{tier.tier}</h3>
                <span className="badge badge-info">{tier.capacity}</span>
              </div>
              <div className="section-title">Stack</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.75rem' }}>
                {tier.stack.map((s, j) => (
                  <span key={j} className="chip" style={{ fontSize: '0.72rem' }}>{s}</span>
                ))}
              </div>
              {tier.changes && <>
                <div className="section-title">Changes from previous tier</div>
                {tier.changes.map((c, j) => (
                  <div key={j} style={{ fontSize: '0.78rem', color: 'var(--accent)', marginBottom: '0.2rem' }}>→ {c}</div>
                ))}
              </>}
              {tier.bottleneck && (
                <div style={{ fontSize: '0.75rem', color: 'var(--warning)', marginTop: '0.5rem', background: 'rgba(251,191,36,0.08)', padding: '0.4rem 0.6rem', borderRadius: 'var(--radius-sm)' }}>
                  ⚠️ Bottleneck: {tier.bottleneck}
                </div>
              )}
            </div>
          ))}

          {/* Rate limit strategy */}
          <div className="card">
            <h3 style={{ marginBottom: '0.75rem' }}>Claude API Rate-Limit Strategy</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {Object.entries(data.scalabilityArchitecture.rateLimitStrategy).map(([k, v], i) => (
                <div key={i} style={{ padding: '0.6rem 0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>{k.replace(/([A-Z])/g, ' $1')}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Cost projection */}
          <div className="card">
            <h3 style={{ marginBottom: '0.75rem' }}>Cost Projection</h3>
            <table className="data-table">
              <thead><tr><th>Scale</th><th>Claude Cost/Blog</th><th>Infra/Month</th><th>Total/Month</th></tr></thead>
              <tbody>
                {data.scalabilityArchitecture.costProjection.map((c, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.82rem' }}>{c.scale}</td>
                    <td style={{ fontSize: '0.8rem', color: 'var(--success)' }}>{c.claudeCostPerBlog}</td>
                    <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{c.infraCost}</td>
                    <td style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--warning)' }}>{c.totalMonthlyCost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Security */}
          <div className="card">
            <h3 style={{ marginBottom: '0.75rem' }}>Security Considerations</h3>
            {data.scalabilityArchitecture.securityConsiderations.map((s, i) => (
              <div key={i} className="flex gap-2 mb-2" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--primary-light)' }}>🔒</span> {s}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Strategy tab */}
      {activeTab === 'strategy' && (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="grid-2" style={{ gap: '1rem' }}>
            <div className="card">
              <div className="section-title">Current Positioning</div>
              <p style={{ fontSize: '0.85rem', color: 'var(--warning)', fontWeight: 500 }}>"{data.differentiationStrategy.currentPositioning}"</p>
            </div>
            <div className="card" style={{ borderColor: 'rgba(99,102,241,0.3)', background: 'rgba(99,102,241,0.05)' }}>
              <div className="section-title">Proposed Positioning</div>
              <p style={{ fontSize: '0.85rem', color: 'var(--primary-light)', fontWeight: 600 }}>"{data.differentiationStrategy.proposedPositioning}"</p>
            </div>
          </div>
          <div className="card">
            <div className="section-title">Key Differentiators</div>
            {data.differentiationStrategy.keyDifferentiators.map((d, i) => (
              <div key={i} className="flex gap-2 mb-2" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--success)', fontWeight: 700 }}>✓</span> {d}
              </div>
            ))}
          </div>
          <div className="card">
            <div className="section-title">Expansion Opportunities</div>
            {data.differentiationStrategy.expansionOpportunities.map((o, i) => (
              <div key={i} className="flex gap-2 mb-2" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--accent)', fontWeight: 700 }}>→</span> {o}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
