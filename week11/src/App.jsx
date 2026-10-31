import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Moon, Search, Sun } from 'lucide-react'
import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom'
import { useTheme } from './ThemeContext.jsx'
import { categories, posts } from './posts.js'

function Header() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="site-header">
      <Link className="wordmark" to="/" aria-label="Fieldnotes home">
        <span className="wordmark__mark" aria-hidden="true">f.</span>
        <span>fieldnotes</span>
      </Link>
      <nav className="site-nav" aria-label="Main navigation">
        <NavLink to="/" end className={({ isActive }) => `site-nav__link${isActive ? ' is-active' : ''}`}>
          Stories
        </NavLink>
        <a className="site-nav__link site-nav__link--quiet" href="#about">About</a>
      </nav>
      <button
        className="theme-toggle"
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
      >
        {theme === 'light' ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
      </button>
    </header>
  )
}

function PostMeta({ post }) {
  return (
    <div className="post-meta">
      <span>{post.author}</span>
      <span className="post-meta__dot" aria-hidden="true">·</span>
      <time>{post.date}</time>
      <span className="post-meta__dot" aria-hidden="true">·</span>
      <span>{post.readTime}</span>
    </div>
  )
}

function PostCard({ post, featured = false }) {
  return (
    <article className={`post-card${featured ? ' post-card--featured' : ''}`}>
      <Link className="post-card__image-link" to={`/article/${post.slug}`} aria-label={`Read: ${post.title}`}>
        <img className="post-card__image" src={post.image} alt={post.imageAlt} loading={featured ? 'eager' : 'lazy'} />
      </Link>
      <div className="post-card__body">
        <p className="eyebrow">{post.category}</p>
        <h3><Link to={`/article/${post.slug}`}>{post.title}</Link></h3>
        <p className="post-card__excerpt">{post.excerpt}</p>
        <PostMeta post={post} />
      </div>
    </article>
  )
}

function HomePage() {
  const [category, setCategory] = useState('All stories')
  const [search, setSearch] = useState('')
  const featuredPost = posts.find((post) => post.featured)
  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase()
    return posts.filter((post) => !post.featured &&
      (category === 'All stories' || post.category === category) &&
      (!query || `${post.title} ${post.excerpt} ${post.category} ${post.author}`.toLowerCase().includes(query)))
  }, [category, search])

  return (
    <>
      <main id="main-content">
        <section className="intro" aria-labelledby="page-title">
          <div className="intro__copy">
            <p className="eyebrow intro__eyebrow">A journal for curious people</p>
            <h1 id="page-title">Stories for a <em>slower</em> day.</h1>
            <p className="intro__description">Thoughtful notes on the places, people, and small rituals that make a life feel like your own.</p>
          </div>
          <div className="intro__aside" aria-label="Journal issue">
            <span className="issue-label">The October issue</span>
            <span className="issue-number">No. 08</span>
            <span className="issue-rule" aria-hidden="true" />
            <span className="issue-note">A little more attention.<br />A little less hurry.</span>
          </div>
        </section>

        <section className="featured-section" aria-labelledby="featured-heading">
          <div className="section-heading">
            <h2 id="featured-heading">On our minds</h2>
            <span className="section-heading__line" aria-hidden="true" />
            <span className="section-heading__note">Editor's pick</span>
          </div>
          <PostCard post={featuredPost} featured />
        </section>

        <section className="stories-section" aria-labelledby="stories-heading">
          <div className="section-heading section-heading--stories">
            <div>
              <p className="eyebrow">From the journal</p>
              <h2 id="stories-heading">More to wander into</h2>
            </div>
            <label className="search-field">
              <Search size={17} aria-hidden="true" />
              <span className="sr-only">Search stories</span>
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search stories" type="search" />
            </label>
          </div>

          <div className="filter-row" role="group" aria-label="Filter stories by category">
            {categories.map((item) => (
              <button
                className={`filter-chip${category === item ? ' is-selected' : ''}`}
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <p className="sr-only" aria-live="polite" aria-atomic="true">
            {filteredPosts.length} {filteredPosts.length === 1 ? 'story' : 'stories'} found
          </p>
          {filteredPosts.length > 0 ? (
            <div className="post-grid">
              {filteredPosts.map((post) => <PostCard key={post.slug} post={post} />)}
            </div>
          ) : (
            <div className="empty-state" role="status">
              <p className="eyebrow">Nothing on that page yet</p>
              <p>Try a different search or choose another topic.</p>
              <button className="text-button" type="button" onClick={() => { setSearch(''); setCategory('All stories') }}>Clear filters <ArrowRight size={16} aria-hidden="true" /></button>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  )
}

function ArticlePage() {
  const { slug } = useParams()
  const post = posts.find((item) => item.slug === slug)

  if (!post) {
    return <NotFoundPage />
  }

  const related = posts.filter((item) => item.slug !== post.slug && item.category === post.category).slice(0, 2)

  return (
    <>
      <main id="main-content" className="article-page">
        <Link className="back-link" to="/"><ArrowLeft size={16} aria-hidden="true" /> All stories</Link>
        <article>
          <header className="article-header">
            <p className="eyebrow">{post.category}</p>
            <h1>{post.title}</h1>
            <p className="article-deck">{post.excerpt}</p>
            <PostMeta post={post} />
          </header>
          <figure className="article-hero">
            <img src={post.image} alt={post.imageAlt} />
            <figcaption>{post.imageAlt}</figcaption>
          </figure>
          <div className="article-layout">
            <aside className="article-aside" aria-label="Article details">
              <span className="eyebrow">In this story</span>
              <span>{post.readTime}</span>
              <span>Words by {post.author}</span>
            </aside>
            <div className="article-content">
              {post.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              <div className="article-signoff"><span aria-hidden="true">✳</span> Take the long way.</div>
            </div>
          </div>
        </article>
        {related.length > 0 && (
          <section className="related-section" aria-labelledby="related-heading">
            <div className="section-heading">
              <h2 id="related-heading">Stay a little longer</h2>
              <span className="section-heading__line" aria-hidden="true" />
              <Link className="text-link" to="/">All stories <ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
            <div className="post-grid post-grid--related">
              {related.map((item) => <PostCard key={item.slug} post={item} />)}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}

function NotFoundPage() {
  return (
    <main id="main-content" className="not-found">
      <p className="eyebrow">A wrong turn</p>
      <h1>This story hasn't found its way here.</h1>
      <Link className="text-link" to="/"><ArrowLeft size={16} aria-hidden="true" /> Back to all stories</Link>
    </main>
  )
}

function Footer() {
  return (
    <footer className="site-footer" id="about">
      <div className="footer-brand"><span className="wordmark__mark" aria-hidden="true">f.</span><span>fieldnotes</span></div>
      <p>Made for the moments in between.</p>
      <span className="footer-credit">Independent stories, thoughtfully told.</span>
    </footer>
  )
}

export default function App() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/article/:slug" element={<ArticlePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  )
}
