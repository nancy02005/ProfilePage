import { describe, it, expect } from 'vitest';
import { todoReducer, initialState, actions } from './todoReducer.js';
import { STATUS } from '../domain/filters.js';

describe('initialState', () => {
  it('starts with no todos and a neutral filter', () => {
    const state = initialState();
    expect(state.todos).toEqual([]);
    expect(state.filter.status).toBe(STATUS.ALL);
    expect(state.filter.tags).toBeInstanceOf(Set);
    expect(state.filter.tags.size).toBe(0);
  });
});

describe('todoReducer', () => {
  it('ADD_TODO appends a todo without mutating previous state', () => {
    const s0 = initialState();
    const s1 = todoReducer(s0, actions.addTodo('Buy milk', ['home']));
    expect(s1.todos).toHaveLength(1);
    expect(s0.todos).toHaveLength(0); // original state untouched
    expect(s1).not.toBe(s0);
  });

  it('TOGGLE_TODO flips completion for the right id', () => {
    let state = todoReducer(initialState(), actions.addTodo('a'));
    const id = state.todos[0].id;
    state = todoReducer(state, actions.toggleTodo(id));
    expect(state.todos[0].completed).toBe(true);
  });

  it('TOGGLE_ALL sets every todo to the same completed value', () => {
    let state = todoReducer(initialState(), actions.addTodo('a'));
    state = todoReducer(state, actions.addTodo('b'));
    state = todoReducer(state, actions.toggleAll(true));
    expect(state.todos.every((t) => t.completed)).toBe(true);
  });

  it('EDIT_TEXT updates only the matching todo', () => {
    let state = todoReducer(initialState(), actions.addTodo('a'));
    const id = state.todos[0].id;
    state = todoReducer(state, actions.editText(id, 'updated'));
    expect(state.todos[0].text).toBe('updated');
  });

  it('EDIT_TAGS updates tags for the matching todo', () => {
    let state = todoReducer(initialState(), actions.addTodo('a'));
    const id = state.todos[0].id;
    state = todoReducer(state, actions.editTags(id, ['new', 'tags']));
    expect(state.todos[0].tags).toEqual(['new', 'tags']);
  });

  it('REMOVE_TODO deletes the matching todo', () => {
    let state = todoReducer(initialState(), actions.addTodo('a'));
    const id = state.todos[0].id;
    state = todoReducer(state, actions.removeTodo(id));
    expect(state.todos).toHaveLength(0);
  });

  it('CLEAR_COMPLETED removes only completed todos', () => {
    let state = todoReducer(initialState(), actions.addTodo('a'));
    let id = state.todos[0].id;
    state = todoReducer(state, actions.toggleTodo(id));
    state = todoReducer(state, actions.addTodo('b'));
    state = todoReducer(state, actions.clearCompleted());
    expect(state.todos).toHaveLength(1);
    expect(state.todos[0].text).toBe('b');
  });

  it('REORDER_TODO changes list order', () => {
    let state = todoReducer(initialState(), actions.addTodo('a'));
    state = todoReducer(state, actions.addTodo('b'));
    state = todoReducer(state, actions.reorderTodo(0, 1));
    expect(state.todos.map((t) => t.text)).toEqual(['b', 'a']);
  });

  it('SET_STATUS updates filter.status', () => {
    const state = todoReducer(initialState(), actions.setStatus(STATUS.ACTIVE));
    expect(state.filter.status).toBe(STATUS.ACTIVE);
  });

  it('TOGGLE_TAG_FILTER adds then removes a tag, using a fresh Set each time', () => {
    const s0 = initialState();
    const s1 = todoReducer(s0, actions.toggleTagFilter('work'));
    expect(s1.filter.tags.has('work')).toBe(true);
    expect(s1.filter.tags).not.toBe(s0.filter.tags);

    const s2 = todoReducer(s1, actions.toggleTagFilter('work'));
    expect(s2.filter.tags.has('work')).toBe(false);
  });

  it('SET_SEARCH updates filter.search', () => {
    const state = todoReducer(initialState(), actions.setSearch('milk'));
    expect(state.filter.search).toBe('milk');
  });

  it('HYDRATE replaces state wholesale, falling back to previous state if payload is nullish', () => {
    const s0 = initialState();
    const hydrated = { todos: [], filter: { status: STATUS.COMPLETED, tags: new Set(), search: '' } };
    const s1 = todoReducer(s0, actions.hydrate(hydrated));
    expect(s1).toBe(hydrated);

    const s2 = todoReducer(s1, actions.hydrate(null));
    expect(s2).toBe(s1);
  });

  it('returns the same state for an unknown action type', () => {
    const s0 = initialState();
    const s1 = todoReducer(s0, { type: 'NOT_A_REAL_ACTION' });
    expect(s1).toBe(s0);
  });
});
