import './styles.css';
import { searchMovies } from './api.js';
import { createDebounced } from './debounce.js';
import { getSessionState, saveSessionState, clearSessionState, getRecentSearches, saveRecentSearches } from './storage.js';
import { createPaginationControls, renderPagination } from './pagination.js';
import { renderApp } from './ui.js';

const app = document.querySelector('#app');

const state = {
  currentQuery: '',
  currentPage: 1,
  totalPages: 1,
  results: [],
  recentSearches: getRecentSearches(),
  status: 'idle',
  error: '',
  isTyping: false,
  requestId: 0,
  activeController: null,
};

function setState(patch) {
  const activeElement = document.activeElement;
  const input = app.querySelector('#movie-search');
  const selection = input && activeElement === input
    ? { start: input.selectionStart, end: input.selectionEnd }
    : null;

  Object.assign(state, patch);
  renderApp(app, state);
  wireEvents();

  const newInput = app.querySelector('#movie-search');
  if (selection && newInput) {
    newInput.focus();
    if (typeof selection.start === 'number' && typeof selection.end === 'number') {
      newInput.setSelectionRange(selection.start, selection.end);
    }
  }
}

// Render initial UI immediately so the app shell appears even before any search
setState(state);

function wireEvents() {
  const form = app.querySelector('form');
  const input = app.querySelector('input');
  const chips = app.querySelectorAll('[data-recent-search]');

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const query = input?.value.trim() || '';
    runSearch(query, 1);
  });

  input?.addEventListener('input', (event) => {
    const rawValue = event.target.value;
    setState({ currentQuery: rawValue, status: rawValue ? 'typing' : 'idle', error: '' });
    debouncedSearch(rawValue.trim());
  });

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const query = chip.dataset.recentSearch || '';
      if (query) {
        runSearch(query, 1);
      }
    });
  });

  const pagination = app.querySelector('[data-pagination]');
  if (pagination) {
    pagination.querySelectorAll('button').forEach((button) => {
      button.addEventListener('click', () => {
        const page = Number(button.dataset.page);
        if (!Number.isNaN(page) && page >= 1 && page <= state.totalPages) {
          runSearch(state.currentQuery, page);
        }
      });
    });
  }

  const scrollTop = app.querySelector('[data-scroll-top]');
  scrollTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

const debouncedSearch = createDebounced((query) => {
  runSearch(query, 1);
}, 450);

async function runSearch(query, page = 1) {
  state.activeController?.abort();
  const controller = new AbortController();
  state.activeController = controller;
  state.requestId += 1;
  const requestId = state.requestId;

  setState({
    currentQuery: query,
    currentPage: page,
    status: 'loading',
    error: '',
    isTyping: false,
  });

  try {
    const data = await searchMovies(query, page, controller.signal);
    if (requestId !== state.requestId || controller.signal.aborted) return;

    const nextResults = data.results || [];
    const nextTotalPages = data.total_pages || 1;
    const nextRecent = query
      ? [query, ...state.recentSearches.filter((item) => item !== query)].slice(0, 6)
      : state.recentSearches;

    state.recentSearches = nextRecent;
    if (query) saveRecentSearches(nextRecent);
    saveSessionState({ currentQuery: query, currentPage: page, scrollY: window.scrollY });

    setState({
      currentQuery: query,
      currentPage: page,
      totalPages: nextTotalPages,
      results: nextResults,
      recentSearches: nextRecent,
      status: 'success',
      error: '',
      isTyping: false,
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (error) {
    if (controller.signal.aborted) return;
    if (requestId !== state.requestId) return;

    setState({
      currentQuery: query,
      currentPage: page,
      status: 'error',
      error: error.message || 'Unexpected error',
      isTyping: false,
    });
  }
}

function restoreSession() {
  const saved = getSessionState();
  if (saved?.currentQuery) {
    runSearch(saved.currentQuery, saved.currentPage || 1);
  }
}

const persisted = getSessionState();
if (persisted?.currentQuery) {
  setState({ currentQuery: persisted.currentQuery, currentPage: persisted.currentPage || 1, status: 'loading', isTyping: false });
  restoreSession();
} else {
  runSearch('', 1);
}

window.addEventListener('beforeunload', () => {
  saveSessionState({ currentQuery: state.currentQuery, currentPage: state.currentPage, scrollY: window.scrollY });
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    app.querySelector('[data-scroll-top]')?.classList.add('visible');
  } else {
    app.querySelector('[data-scroll-top]')?.classList.remove('visible');
  }
});
