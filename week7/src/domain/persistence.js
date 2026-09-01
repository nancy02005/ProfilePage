// Persistence layer: the only place that talks to localStorage or knows the
// on-disk JSON shape. Everything else in the app works with in-memory
// Sets/arrays and never sees a serialized string.

export const STORAGE_KEY = 'week7:state';
export const SCHEMA_VERSION = 1;

/**
 * Converts in-memory state (which uses a Set for filter.tags) into a
 * JSON-serializable plain object.
 */
export function serialize(state) {
  return JSON.stringify({
    version: SCHEMA_VERSION,
    todos: state.todos,
    filter: {
      status: state.filter.status,
      tags: [...state.filter.tags], // Set -> array, JSON has no Set type
      search: state.filter.search,
    },
  });
}

/**
 * Parses a raw string back into app state, reconstructing the Set. Returns
 * null for missing/corrupt/mismatched-version data so callers can fall back
 * to a fresh initial state instead of crashing on bad input.
 */
export function deserialize(raw) {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed?.version !== SCHEMA_VERSION || !Array.isArray(parsed.todos)) return null;
    return {
      todos: parsed.todos,
      filter: {
        status: parsed.filter?.status ?? 'all',
        tags: new Set(parsed.filter?.tags ?? []),
        search: parsed.filter?.search ?? '',
      },
    };
  } catch {
    return null;
  }
}

/** Loads and reconstructs state from localStorage, or null if unavailable. */
export function loadState(storage = safeStorage()) {
  if (!storage) return null;
  return deserialize(storage.getItem(STORAGE_KEY));
}

/** Persists state immediately (no debounce) — used internally by the debounced wrapper. */
export function saveState(state, storage = safeStorage()) {
  if (!storage) return;
  storage.setItem(STORAGE_KEY, serialize(state));
}

export function clearState(storage = safeStorage()) {
  if (!storage) return;
  storage.removeItem(STORAGE_KEY);
}

function safeStorage() {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null; // storage disabled/unavailable (private mode, SSR, etc.)
  }
}

/**
 * Wraps saveState in a trailing-edge debounce so rapid actions (fast typing,
 * quick toggles) don't hit localStorage on every keystroke.
 */
export function createDebouncedSaver(delay = 300, storage = safeStorage()) {
  let timer = null;
  const save = (state) => {
    clearTimeout(timer);
    timer = setTimeout(() => saveState(state, storage), delay);
  };
  save.flush = (state) => {
    clearTimeout(timer);
    saveState(state, storage);
  };
  save.cancel = () => clearTimeout(timer);
  return save;
}
