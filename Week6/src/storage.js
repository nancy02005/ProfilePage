const RECENT_SEARCHES_KEY = 'week6-recent-searches';
const SESSION_STATE_KEY = 'week6-session-state';

export function getRecentSearches() {
  try {
    const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveRecentSearches(searches) {
  localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(searches));
}

export function getSessionState() {
  try {
    const raw = sessionStorage.getItem(SESSION_STATE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSessionState(state) {
  sessionStorage.setItem(SESSION_STATE_KEY, JSON.stringify(state));
}

export function clearSessionState() {
  sessionStorage.removeItem(SESSION_STATE_KEY);
}
