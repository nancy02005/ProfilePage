import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  serialize,
  deserialize,
  saveState,
  loadState,
  clearState,
  createDebouncedSaver,
  STORAGE_KEY,
  SCHEMA_VERSION,
} from './persistence.js';
import { createTodo } from './todo.js';

function sampleState() {
  return {
    todos: [createTodo('a', ['work'])],
    filter: { status: 'active', tags: new Set(['work', 'urgent']), search: 'foo' },
  };
}

describe('serialize / deserialize', () => {
  it('round-trips state, converting the Set to/from an array', () => {
    const state = sampleState();
    const raw = serialize(state);
    const parsed = JSON.parse(raw);
    expect(parsed.version).toBe(SCHEMA_VERSION);
    expect(Array.isArray(parsed.filter.tags)).toBe(true);

    const restored = deserialize(raw);
    expect(restored.filter.tags).toBeInstanceOf(Set);
    expect(restored.filter.tags.has('work')).toBe(true);
    expect(restored.todos).toEqual(state.todos);
    expect(restored.filter.status).toBe('active');
  });

  it('deserialize returns null for empty/missing input', () => {
    expect(deserialize(null)).toBeNull();
    expect(deserialize(undefined)).toBeNull();
    expect(deserialize('')).toBeNull();
  });

  it('deserialize returns null for malformed JSON', () => {
    expect(deserialize('{not json')).toBeNull();
  });

  it('deserialize returns null for a mismatched schema version', () => {
    const raw = JSON.stringify({ version: 999, todos: [] });
    expect(deserialize(raw)).toBeNull();
  });

  it('deserialize defaults missing filter fields', () => {
    const raw = JSON.stringify({ version: SCHEMA_VERSION, todos: [] });
    const restored = deserialize(raw);
    expect(restored.filter).toEqual({ status: 'all', tags: new Set(), search: '' });
  });
});

describe('saveState / loadState / clearState', () => {
  it('writes then reads back through a fake storage', () => {
    const store = new Map();
    const fakeStorage = {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, v),
      removeItem: (k) => store.delete(k),
    };

    const state = sampleState();
    saveState(state, fakeStorage);
    expect(store.has(STORAGE_KEY)).toBe(true);

    const loaded = loadState(fakeStorage);
    expect(loaded.todos).toEqual(state.todos);
    expect(loaded.filter.tags.has('urgent')).toBe(true);

    clearState(fakeStorage);
    expect(loadState(fakeStorage)).toBeNull();
  });

  it('saveState/loadState are no-ops when storage is unavailable', () => {
    expect(() => saveState(sampleState(), null)).not.toThrow();
    expect(loadState(null)).toBeNull();
  });
});

describe('createDebouncedSaver', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it('only persists once after rapid successive calls (trailing debounce)', () => {
    const store = new Map();
    const fakeStorage = {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, v),
      removeItem: (k) => store.delete(k),
    };
    const save = createDebouncedSaver(300, fakeStorage);

    save({ todos: [], filter: { status: 'all', tags: new Set(), search: 'a' } });
    save({ todos: [], filter: { status: 'all', tags: new Set(), search: 'ab' } });
    save({ todos: [], filter: { status: 'all', tags: new Set(), search: 'abc' } });

    expect(store.has(STORAGE_KEY)).toBe(false);
    vi.advanceTimersByTime(300);

    const loaded = JSON.parse(store.get(STORAGE_KEY));
    expect(loaded.filter.search).toBe('abc');
    vi.useRealTimers();
  });

  it('flush writes immediately and cancels the pending timer', () => {
    const store = new Map();
    const fakeStorage = {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, v),
      removeItem: (k) => store.delete(k),
    };
    const save = createDebouncedSaver(300, fakeStorage);
    save({ todos: [], filter: { status: 'all', tags: new Set(), search: 'x' } });
    save.flush({ todos: [], filter: { status: 'all', tags: new Set(), search: 'flushed' } });

    const loaded = JSON.parse(store.get(STORAGE_KEY));
    expect(loaded.filter.search).toBe('flushed');
    vi.useRealTimers();
  });

  it('cancel prevents a pending write', () => {
    const store = new Map();
    const fakeStorage = {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, v),
      removeItem: (k) => store.delete(k),
    };
    const save = createDebouncedSaver(300, fakeStorage);
    save({ todos: [], filter: { status: 'all', tags: new Set(), search: 'x' } });
    save.cancel();
    vi.advanceTimersByTime(300);
    expect(store.has(STORAGE_KEY)).toBe(false);
    vi.useRealTimers();
  });
});
