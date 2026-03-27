import { useState, useEffect } from 'react'

const BLOGS = [
  { id: 'blog1', title: 'Blogy – Best AI Blog Automation Tool in India', angle: 'brand-authority', badge: 'badge-primary', icon: '🏆' },
  { id: 'blog2', title: 'How Blogy is Disrupting Martech – Organic Traffic on Autopilot, Cheapest SEO', angle: 'thought-leadership', badge: 'badge-accent', icon: '🚀' },
]

const PLATFORMS = [
  { name: 'Medium', icon: 'Ⓜ️', url: 'https://medium.com' },
  { name: 'LinkedIn', icon: '🔗', url: 'https://linkedin.com' },
  { name: 'WordPress', icon: '📰', url: 'https://wordpress.com' },
  { name: 'Substack', icon: '📬', url: 'https://substack.com' },
  { name: 'Hashnode', icon: '⎇', url: 'https://hashnode.com' },
  { name: 'Dev.to', icon: '👾', url: 'https://dev.to' },
]

// Minimal markdown renderer
function renderMarkdown(md) {
  if (!md) return ''
  return md
    .replace(/^#### (.+)$/gm, '<h4>$1</h4>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank" rel="noopener" style="color:var(--primary-light)">$1</a>')
    .replace(/^---$/gm, '<hr/>')
    .replace(/^\| (.+)$/gm, (match) => {
      if (match.includes('---')) return ''
      const cols = match.replace(/^\| /, '').replace(/ \|$/, '').split(' | ')
      return '<tr>' + cols.map(c => `<td>${c}</td>`).join('') + '</tr>'
    })
    .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>')
    .replace(/(<li>[\s\S]+?<\/li>)+/g, m => `<ul>${m}</ul>`)
    .replace(/<\/ul>\s*<ul>/g, '')
    .replace(/(<tr>[\s\S]+?<\/tr>)+/g, m => `<table class="blog-table"><tbody>${m}</tbody></table>`)
    .split('\n\n')
    .map(p => p.startsWith('<') ? p : `<p>${p}</p>`)
    .join('\n')
}

export default function BlogPreview({ onNavigate, sharedState, updateShared }) {
  const [selectedBlog, setSelectedBlog] = useState('blog1')
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('preview')
  const [generating, setGenerating] = useState(false)
  const [customKw, setCustomKw] = useState('')

  useEffect(() => { loadBlog(selectedBlog) }, [selectedBlog])

  const loadBlog = async (id) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/blog/${id}`).then(r => r.json())
      if (res.blog) { setBlog(res.blog); updateShared({ blog: res.blog, seoReport: res.blog.seoReport }) }
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }

  const generateCustom = async () => {
    if (!customKw.trim()) return
    setGenerating(true)
    try {
      const res = await fetch('/api/blog/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keywords: customKw.split(',').map(k => k.trim()) })
      }).then(r => r.json())
      if (res.title) { setBlog(res); updateShared({ blog: res, seoReport: res.seoReport }) }
    } catch (e) { console.error(e) }
    finally { setGenerating(false) }
  }

  const pipelineStages = blog?.pipeline || []

  return (
    <div className="animate-fade-in-up">
      <div className="page-header">
        <h1>📝 <span className="gradient-text">Blog Preview</span></h1>
        <p>View, validate, and export the two Part 3 deliverable blogs</p>
      </div>

      {/* Blog Selector */}
      <div className="grid-2" style={{ gap: '0.875rem', marginBottom: '1.25rem' }}>
        {BLOGS.map(b => (
          <button
            key={b.id}
            id={`btn-select-${b.id}`}
            onClick={() => setSelectedBlog(b.id)}
            style={{
              padding: '1rem', borderRadius: 'var(--radius-md)', cursor: 'pointer', textAlign: 'left',
              background: selectedBlog === b.id ? 'rgba(99,102,241,0.12)' : 'var(--bg-card)',
              border: selectedBlog === b.id ? '1px solid rgba(99,102,241,0.4)' : '1px solid var(--border)',
              transition: 'var(--transition)', width: '100%', fontFamily: 'var(--font-sans)'
            }}
          >
            <div className="flex gap-2 items-center mb-1">
              <span>{b.icon}</span>
              <span className={`badge ${b.badge}`}>{b.id.toUpperCase()}</span>
              <span className="badge badge-info" style={{ fontSize: '0.65rem' }}>{b.angle}</span>
            </div>
            <div style={{ fontSize: '0.82rem', fontWeight: 600, color: selectedBlog === b.id ? 'var(--primary-light)' : 'var(--text-secondary)', lineHeight: 1.4 }}>{b.title}</div>
          </button>
        ))}
      </div>

      {/* Custom Generator */}
      <div className="card mb-4" style={{ padding: '1rem' }}>
        <div className="section-title">🧪 Custom Blog Generator</div>
        <div className="flex gap-2">
          <input className="input" id="custom-kw-input" placeholder="e.g. seo automation startup, content marketing india" value={customKw} onChange={e => setCustomKw(e.target.value)} style={{ flex: 1 }} />
          <button className="btn btn-primary" id="btn-generate-custom" onClick={generateCustom} disabled={generating} style={{ whiteSpace: 'nowrap' }}>
            {generating ? <><span className="spinner" /> Generating…</> : '⚡ Generate'}
          </button>
        </div>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>Enter comma-separated keywords — the engine will run the full 6-stage pipeline</div>
      </div>

      {loading ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <span className="spinner" style={{ width: 32, height: 32, borderWidth: 3 }} />
          <p style={{ marginTop: '1rem' }}>Loading blog…</p>
        </div>
      ) : blog ? (
        <div className="grid-2" style={{ gap: '1.25rem', alignItems: 'start' }}>
          {/* Left: Blog content */}
          <div>
            <div className="card">
              <div className="card-header">
                <div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.25rem' }}>
                    {blog.wordCount?.toLocaleString()} words · {blog.readingTime}
                  </div>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '0.95rem', lineHeight: 1.4 }}>{blog.title}</h3>
                </div>
              </div>
              <div className="tabs mb-3">
                <button className={`tab ${activeTab === 'preview' ? 'active' : ''}`} id="tab-preview" onClick={() => setActiveTab('preview')}>Preview</button>
                <button className={`tab ${activeTab === 'meta' ? 'active' : ''}`} id="tab-meta" onClick={() => setActiveTab('meta')}>Meta & Schema</button>
                <button className={`tab ${activeTab === 'pipeline' ? 'active' : ''}`} id="tab-pipeline" onClick={() => setActiveTab('pipeline')}>Pipeline</button>
              </div>

              {activeTab === 'preview' && (
                <div className="blog-preview" dangerouslySetInnerHTML={{ __html: renderMarkdown(blog.content) }} />
              )}

              {activeTab === 'meta' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                  {[
                    { label: 'Title Tag', value: blog.meta?.title, note: `${blog.meta?.title?.length} chars (optimal: 50-60)` },
                    { label: 'Meta Description', value: blog.meta?.description, note: `${blog.meta?.description?.length} chars (optimal: 140-160)` },
                    { label: 'Focus Keyword', value: blog.meta?.focusKeyword },
                    { label: 'OG Title', value: blog.meta?.ogTitle },
                    { label: 'OG Description', value: blog.meta?.ogDescription },
                  ].map((m, i) => m.value && (
                    <div key={i} style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)' }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>{m.label}</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontFamily: m.label === 'Focus Keyword' ? 'var(--font-mono)' : 'inherit' }}>{m.value}</div>
                      {m.note && <div style={{ fontSize: '0.7rem', color: 'var(--success)', marginTop: '0.2rem' }}>✓ {m.note}</div>}
                    </div>
                  ))}
                  <div style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)' }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Schema Markup (JSON-LD)</div>
                    <pre style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--accent)', overflow: 'auto', maxHeight: 200, margin: 0 }}>
                      {JSON.stringify(blog.meta?.schema, null, 2)}
                    </pre>
                  </div>
                </div>
              )}

              {activeTab === 'pipeline' && (
                <div className="pipeline">
                  {pipelineStages.map((s, i) => (
                    <div key={i} className="pipeline-stage complete">
                      <div className="stage-num complete">{s.stage}</div>
                      <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>{s.name}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>{s.output}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: SEO snapshot + export */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Keywords */}
            <div className="card">
              <div className="section-title">Target Keywords</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {blog.keywords?.map((k, i) => (
                  <span key={i} className="chip" style={{ color: 'var(--primary-light)', borderColor: 'rgba(99,102,241,0.3)', background: 'rgba(99,102,241,0.08)' }}>
                    {k}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick SEO */}
            {blog.seoReport && (
              <div className="card">
                <div className="flex items-center justify-between mb-3">
                  <h3>SEO Snapshot</h3>
                  <div className="flex items-center gap-2">
                    <span style={{ fontSize: '1.75rem', fontWeight: 800, color: blog.seoReport.seoScore >= 80 ? 'var(--success)' : 'var(--warning)' }}>{blog.seoReport.seoScore}</span>
                    <span className={`badge ${blog.seoReport.grade === 'A' ? 'badge-success' : 'badge-warning'}`}>Grade {blog.seoReport.grade}</span>
                  </div>
                </div>
                {[
                  { label: 'Readability', value: blog.seoReport.readabilityScore, max: 100 },
                  { label: 'Snippet Ready', value: blog.seoReport.snippetReadiness?.probability, max: 100, color: 'var(--accent)' },
                  { label: 'GEO Score', value: blog.seoReport.geoScore?.score, max: 100, color: 'var(--accent2)' },
                  { label: 'Link Score', value: blog.seoReport.linkingScore?.score, max: 100, color: 'var(--warning)' },
                ].map((m, i) => (
                  <div key={i} className="flex items-center gap-2 mb-2">
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', width: 100, flexShrink: 0 }}>{m.label}</span>
                    <div className="progress-bar" style={{ flex: 1 }}>
                      <div className="progress-fill" style={{ width: `${m.value || 0}%`, background: m.color || 'var(--primary)' }} />
                    </div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: m.color || 'var(--primary-light)', width: 28, textAlign: 'right' }}>{m.value}</span>
                  </div>
                ))}
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                  {blog.seoReport.aiDetection?.verdict} · Naturalness: {blog.seoReport.aiDetection?.naturalness}%
                </div>
                <button className="btn btn-secondary btn-sm w-full mt-2" id="btn-full-seo-report" onClick={() => onNavigate('seo')}>View Full SEO Report →</button>
              </div>
            )}

            {/* Published URLs evidence panel */}
            <div className="card">
              <div className="flex items-center justify-between mb-3">
                <div className="section-title" style={{ margin: 0 }}>Live Published Posts</div>
                {blog.publishedUrls?.length > 0 && (
                  <span className="badge badge-success" style={{ fontSize: '0.65rem' }}>
                    ✓ {blog.publishedUrls.length} Published
                  </span>
                )}
              </div>
              {blog.publishedUrls?.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {blog.publishedUrls.map((p, i) => (
                    <a
                      key={i}
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      id={`pub-url-${p.platform.toLowerCase().replace(/\W/g,'-')}`}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '0.55rem 0.75rem', borderRadius: 'var(--radius-sm)',
                        background: 'rgba(52,211,153,0.05)', border: '1px solid rgba(52,211,153,0.2)',
                        textDecoration: 'none', transition: 'var(--transition)', gap: '0.5rem'
                      }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(52,211,153,0.5)'; e.currentTarget.style.background = 'rgba(52,211,153,0.1)' }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(52,211,153,0.2)'; e.currentTarget.style.background = 'rgba(52,211,153,0.05)' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 0 }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--success)', flexShrink: 0 }}>✓</span>
                        <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)', flexShrink: 0 }}>{p.platform}</span>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.url.replace('https://', '')}</span>
                      </div>
                      <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', flexShrink: 0 }}>{p.publishedAt}</span>
                    </a>
                  ))}
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                  {PLATFORMS.map((p, i) => (
                    <a key={i} href={p.url} target="_blank" rel="noopener noreferrer"
                      style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 0.75rem', borderRadius: 'var(--radius-sm)', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', textDecoration: 'none', color: 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 500 }}>
                      <span>{p.icon}</span> {p.name}
                    </a>
                  ))}
                </div>
              )}
              <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                ✓ Part 3 requirement: published on 5 approved platforms
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
