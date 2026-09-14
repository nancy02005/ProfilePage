import { useState } from 'react'

const pages = {
  overview: {
    title: 'Overview',
    subtitle: 'Design Platform',
    headline: 'Building an accessible component library',
    body: 'Create consistent UI systems, ship thoughtful details, and keep product teams moving faster.'
  },
  components: {
    title: 'Components',
    subtitle: 'Foundation Kit',
    headline: 'Component inventory',
    body: 'Buttons, cards, alerts, badges, stats, and data rows combine into a flexible product experience.'
  },
  usage: {
    title: 'Usage',
    subtitle: 'Product Patterns',
    headline: 'Patterns for thoughtful software',
    body: 'Keep layouts clear, maintain consistent tone, and provide useful feedback to product users.'
  }
}

const componentRows = [
  { component: 'Button', status: 'Ready', usage: '84%', health: '84%', badgeType: 'success' },
  { component: 'Card', status: 'Ready', usage: '91%', health: '91%', badgeType: 'success' },
  { component: 'Alert', status: 'Review', usage: '68%', health: '68%', badgeType: 'warning' }
]

const githubReactLibrary = [
  {
    name: 'TodoInput',
    source: 'week7/src/components/TodoInput.jsx',
    role: 'Creates a new task input form'
  },
  {
    name: 'TodoItem',
    source: 'week7/src/components/TodoItem.jsx',
    role: 'Renders an editable task item'
  },
  {
    name: 'TodoList',
    source: 'week7/src/components/TodoList.jsx',
    role: 'Displays the list of tasks'
  },
  {
    name: 'FilterBar',
    source: 'week7/src/components/FilterBar.jsx',
    role: 'Offers filter and sort controls'
  },
  {
    name: 'TagFilter',
    source: 'week7/src/components/TagFilter.jsx',
    role: 'Filters by tag or category'
  },
  {
    name: 'Stats',
    source: 'week7/src/components/Stats.jsx',
    role: 'Shows summary counts and progress'
  }
]

function App() {
  const [activePage, setActivePage] = useState('overview')
  const [searchTerm, setSearchTerm] = useState('')
  const currentPage = pages[activePage]

  const filteredRows = componentRows.filter((row) =>
    row.component.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <main className="main-content">
        <Topbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        <section className="page-hero">
          <div>
            <div className="section-label">{currentPage.subtitle}</div>
            <h1>{currentPage.headline}</h1>
            <p>{currentPage.body}</p>
            <div className="hero-actions">
              <Button variant="primary">Create project</Button>
              <Button variant="ghost" onClick={() => setActivePage('components')}>Explore library</Button>
            </div>
          </div>
          <MetricCard label="Design health" value="92%" trend="+8.4%" />
        </section>

        <section className="stats-grid">
          <MetricCard label="Components" value="24" trend="+3 new" />
          <MetricCard label="Tokens" value="136" trend="updated" />
          <MetricCard label="Teams" value="08" trend="active" />
          <MetricCard label="Accessibility" value="98" trend="AA" />
        </section>

        {activePage === 'components' && (
          <section className="library-section">
            <div className="card-header library-head">
              <span className="card-title">React Component Library</span>
              <span className="card-meta">GitHub / Week 7</span>
            </div>
            <div className="library-grid">
              {githubReactLibrary.map((item) => (
                <article className="library-item" key={item.name}>
                  <span className="library-icon">✦</span>
                  <div className="library-copy">
                    <div className="library-name">{item.name}</div>
                    <div className="library-role">{item.role}</div>
                    <a className="library-source" href="#" onClick={(event) => event.preventDefault()}>
                      {item.source}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="content-grid">
          <Card className="component-card">
            <div className="card-header">
              <span className="card-title">Button System</span>
              <Badge type="success">primary</Badge>
            </div>
            <div className="button-row">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
          </Card>

          <Card className="component-card">
            <div className="card-header">
              <span className="card-title">Release Notice</span>
              <Badge type="warning">draft</Badge>
            </div>
            <Alert type="info">
              Version 2.4 ships with new navigation and onboarding flows.
            </Alert>
          </Card>
        </section>

        <section className="lower-grid">
          <Card className="wide-card">
            <div className="card-header">
              <span className="card-title">Build Timeline</span>
              <span className="card-meta">This sprint</span>
            </div>
            <ul className="timeline">
              <li>
                <span className="timeline-dot"></span>
                <span><strong>01</strong> Foundation tokens refreshed</span>
              </li>
              <li>
                <span className="timeline-dot"></span>
                <span><strong>02</strong> Dashboard nav patterns</span>
              </li>
              <li>
                <span className="timeline-dot"></span>
                <span><strong>03</strong> QA and docs review</span>
              </li>
            </ul>
          </Card>

          <Card className="wide-card">
            <div className="card-header">
              <span className="card-title">Team Inventory</span>
              <Button variant="small">Invite</Button>
            </div>
            <div className="team-list">
              <TeamRow name="Product" progress="84" color="blue" />
              <TeamRow name="Engineering" progress="96" color="green" />
              <TeamRow name="Research" progress="72" color="purple" />
            </div>
          </Card>
        </section>

        <section className="table-card">
          <div className="card-header">
            <span className="card-title">Component Adoption</span>
            <span className="card-meta">Updated today</span>
          </div>
          <table className="component-table">
            <thead>
              <tr>
                <th>Component</th>
                <th>Status</th>
                <th>Usage</th>
                <th>Health</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.length === 0 ? (
                <tr>
                  <td colSpan="4">No matching components found</td>
                </tr>
              ) : (
                filteredRows.map((row) => (
                  <tr key={row.component}>
                    <td>{row.component}</td>
                    <td><Badge type={row.badgeType}>{row.status}</Badge></td>
                    <td>{row.usage}</td>
                    <td><span className="health-bar"><span style={{ width: row.health + '%' }}></span></span></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  )
}

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-icon">L</span>
        <span className="brand-text">Library</span>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-title">Workspace</div>
        {Object.keys(pages).map((key) => (
          <button
            className={`nav-link ${activePage === key ? 'active' : ''}`}
            key={key}
            onClick={() => setActivePage(key)}
          >
            <span className="nav-icon">✦</span>
            <span>{pages[key].title}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-card">
        <span className="mini-label">Design System</span>
        <div className="mini-title">v2.4</div>
        <div className="mini-date">September 2026</div>
      </div>
    </aside>
  )
}

function Topbar({ searchTerm, setSearchTerm }) {
  return (
    <section className="topbar">
      <div className="topbar-title">
        <span className="crumb">Workspace</span>
        <span className="slash">/</span>
        <span className="crumb current">Component library</span>
      </div>
      <div className="topbar-actions">
        <input
          className="search-box"
          type="search"
          role="searchbox"
          aria-label="Search components"
          placeholder="Search components"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
        <Button variant="icon">+</Button>
      </div>
    </section>
  )
}

function Button({ variant = 'primary', children, onClick }) {
  return (
    <button className={`btn btn-${variant}`} onClick={onClick}>{children}</button>
  )
}

function Card({ children, className = '' }) {
  return <section className={`card ${className}`}>{children}</section>
}

function Badge({ type = 'success', children }) {
  return <span className={`badge badge-${type}`}>{children}</span>
}

function Alert({ type = 'info', children }) {
  return <div className={`alert alert-${type}`}>{children}</div>
}

function MetricCard({ label, value, trend }) {
  return (
    <article className="metric-card">
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      <div className="metric-trend">{trend}</div>
    </article>
  )
}

function TeamRow({ name, progress, color }) {
  return (
    <div className="team-row">
      <div className="team-row-head">
        <span>{name}</span>
        <span>{progress}%</span>
      </div>
      <div className="progress-track">
        <div className={`progress-bar ${color}`} style={{ width: `${progress}%` }}></div>
      </div>
    </div>
  )
}

export default App
