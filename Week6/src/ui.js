import { renderPagination } from './pagination.js';

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getPosterSrc(movie) {
  return movie.poster_path || null;
}

function truncateText(text, maxLength = 120) {
  const safeText = String(text || '').trim();
  if (!safeText) return 'No description available.';
  if (safeText.length <= maxLength) return safeText;
  return `${safeText.slice(0, maxLength - 3).trimEnd()}...`;
}

export function renderApp(root, state) {
  const notFoundImage = '/poster-not-available.svg';

  root.innerHTML = `
    <div class="app-shell">
      <header>
        <h1>Movie Explorer</h1>
        <p>Search, paginate, and revisit recent movies.</p>
      </header>
      <section class="search-panel">
        <form>
          <label for="movie-search">Search movies</label>
          <div class="search-row">
            <input id="movie-search" name="query" value="${escapeHtml(state.currentQuery)}" placeholder="Try 'Inception'" />
            <button type="submit">Search</button>
          </div>
        </form>
        ${state.recentSearches.length ? `<div class="recent-searches"><h2>Recent searches</h2><div>${state.recentSearches.map((item) => `<button type="button" data-recent-search="${escapeHtml(item)}">${escapeHtml(item)}</button>`).join('')}</div></div>` : ''}
      </section>
      <main>
        ${state.status === 'typing' ? '<p class="status info">Typing…</p>' : ''}
        ${state.status === 'loading' ? '<p class="status info">Searching movies…</p>' : ''}
        ${state.status === 'error' ? `<div class="state error"><h2>Something went wrong</h2><p>${escapeHtml(state.error)}</p></div>` : ''}
        ${state.status === 'idle' && !state.currentQuery ? '<div class="state empty"><h2>Search for a movie</h2><p>Use the search box above to find movies from the API.</p></div>' : ''}
        ${state.status === 'success' && state.results.length === 0 ? `<div class="state empty"><h2>No movies found</h2><p>We couldn't find any movies for "${escapeHtml(state.currentQuery)}".</p></div>` : ''}
        ${state.status === 'success' && state.results.length > 0 ? `
          <p class="status success">${state.currentQuery ? `Showing ${state.results.length} movie(s) for "${escapeHtml(state.currentQuery)}".` : `Showing ${state.results.length} movies.`}</p>
          <div class="results-grid">
            ${state.results.map((movie) => `
              <article class="movie-card">
                <div class="poster-frame">
                  <img
                    src="${getPosterSrc(movie) || notFoundImage}"
                    alt="${escapeHtml(movie.title)}"
                    onerror="this.onerror=null;this.src='${notFoundImage}';"
                  />
                  ${getPosterSrc(movie) ? '' : '<div class="poster-missing"><span>Poster not available</span></div>'}
                </div>
                <div class="movie-info">
                  <h3>${escapeHtml(movie.title)}</h3>
                  <p>${escapeHtml(movie.release_date ? movie.release_date.slice(0, 4) : 'N/A')}</p>
                  <p class="movie-description">${escapeHtml(truncateText(movie.description || 'No description available.'))}</p>
                  ${String(movie.description || '').trim().length > 120 ? '<button type="button" class="text-toggle">More</button>' : ''}
                </div>
              </article>
            `).join('')}
          </div>
          ${renderPagination(state.totalPages, state.currentPage)}
        ` : ''}
      </main>
      <button type="button" data-scroll-top class="scroll-top">↑ Top</button>
    </div>
  `;
}
