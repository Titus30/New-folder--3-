import { useState } from 'react'
import Dashboard from './pages/Dashboard'
import KeywordEngine from './pages/KeywordEngine'
import BlogPreview from './pages/BlogPreview'
import SEOReport from './pages/SEOReport'
import ProductAnalysis from './pages/ProductAnalysis'

const NAV = [
  { id: 'dashboard',   icon: '⚡', label: 'Dashboard' },
  { id: 'keywords',    icon: '🔍', label: 'Keyword Engine' },
  { id: 'blogs',       icon: '📝', label: 'Blog Preview' },
  { id: 'seo',         icon: '📊', label: 'SEO Report' },
  { id: 'analysis',    icon: '🔬', label: 'Product Audit' },
]

export default function App() {
  const [page, setPage] = useState('dashboard')
  const [sharedState, setSharedState] = useState({ keywords: [], blog: null, seoReport: null })

  const updateShared = (updates) => setSharedState(s => ({ ...s, ...updates }))

  const renderPage = () => {
    switch (page) {
      case 'dashboard':   return <Dashboard onNavigate={setPage} sharedState={sharedState} />
      case 'keywords':    return <KeywordEngine onNavigate={setPage} sharedState={sharedState} updateShared={updateShared} />
      case 'blogs':       return <BlogPreview onNavigate={setPage} sharedState={sharedState} updateShared={updateShared} />
      case 'seo':         return <SEOReport sharedState={sharedState} />
      case 'analysis':    return <ProductAnalysis />
      default:            return <Dashboard onNavigate={setPage} sharedState={sharedState} />
    }
  }

  return (
    <div className="app">
      {/* Sidebar */}
      <nav className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">✨</div>
          <span className="sidebar-logo-text">Blogy</span>
        </div>

        <span className="sidebar-label">Engine</span>
        {NAV.slice(0, 3).map(item => (
          <button
            key={item.id}
            className={`nav-item ${page === item.id ? 'active' : ''}`}
            onClick={() => setPage(item.id)}
            id={`nav-${item.id}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}

        <span className="sidebar-label">Analytics</span>
        <button className={`nav-item ${page === 'seo' ? 'active' : ''}`} onClick={() => setPage('seo')} id="nav-seo">
          <span className="nav-icon">📊</span>
          <span>SEO Report</span>
        </button>

        <span className="sidebar-label">Audit</span>
        <button className={`nav-item ${page === 'analysis' ? 'active' : ''}`} onClick={() => setPage('analysis')} id="nav-analysis">
          <span className="nav-icon">🔬</span>
          <span>Product Audit</span>
        </button>

        <div style={{ marginTop: 'auto', padding: '0 0.5rem' }}>
          <div className="card" style={{ padding: '0.875rem', marginTop: '1rem' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>Bizmark'26</div>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-accent)' }}>Prompt & Profit</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>AI Blog Engine v1.0</div>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  )
}
