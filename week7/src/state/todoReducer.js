import {
  addTodo,
  clearCompleted,
  createTodo,
  editTodoTags,
  editTodoText,
  removeTodo,
  reorderTodo,
  setAllCompleted,
  toggleTodo,
} from '../domain/todo.js';
import { SORT_BY, STATUS } from '../domain/filters.js';

export const ACTIONS = Object.freeze({
  ADD_TODO: 'ADD_TODO',
  TOGGLE_TODO: 'TOGGLE_TODO',
  TOGGLE_ALL: 'TOGGLE_ALL',
  EDIT_TEXT: 'EDIT_TEXT',
  EDIT_TAGS: 'EDIT_TAGS',
  REMOVE_TODO: 'REMOVE_TODO',
  CLEAR_COMPLETED: 'CLEAR_COMPLETED',
  REORDER_TODO: 'REORDER_TODO',
  SET_STATUS: 'SET_STATUS',
  SET_SORT: 'SET_SORT',
  TOGGLE_TAG_FILTER: 'TOGGLE_TAG_FILTER',
  SET_SEARCH: 'SET_SEARCH',
  HYDRATE: 'HYDRATE',
});

export function initialState() {
  return {
    todos: [],
    filter: { status: STATUS.ALL, tags: new Set(), search: '', sortBy: SORT_BY.NONE },
  };
}

// Action creators — keep components free of action-shape knowledge.
export const actions = {
  addTodo: (text, tags, options = {}) => ({
    type: ACTIONS.ADD_TODO,
    payload: { text, tags, options },
  }),
  toggleTodo: (id) => ({ type: ACTIONS.TOGGLE_TODO, payload: { id } }),
  toggleAll: (completed) => ({ type: ACTIONS.TOGGLE_ALL, payload: { completed } }),
  editText: (id, text) => ({ type: ACTIONS.EDIT_TEXT, payload: { id, text } }),
  editTags: (id, tags) => ({ type: ACTIONS.EDIT_TAGS, payload: { id, tags } }),
  removeTodo: (id) => ({ type: ACTIONS.REMOVE_TODO, payload: { id } }),
  clearCompleted: () => ({ type: ACTIONS.CLEAR_COMPLETED }),
  reorderTodo: (fromIndex, toIndex) => ({
    type: ACTIONS.REORDER_TODO,
    payload: { fromIndex, toIndex },
  }),
  setStatus: (status) => ({ type: ACTIONS.SET_STATUS, payload: { status } }),
  setSort: (sortBy) => ({ type: ACTIONS.SET_SORT, payload: { sortBy } }),
  toggleTagFilter: (tag) => ({ type: ACTIONS.TOGGLE_TAG_FILTER, payload: { tag } }),
  setSearch: (search) => ({ type: ACTIONS.SET_SEARCH, payload: { search } }),
  hydrate: (state) => ({ type: ACTIONS.HYDRATE, payload: state }),
};

/**
 * Pure reducer: every branch returns a brand-new state object. Nothing here
 * ever mutates `state.todos` or `state.filter.tags` in place — the Set for
 * tag filters is rebuilt (not `.add()`-ed on the existing instance) so React
 * always sees a new reference and re-renders correctly.
 */
export function todoReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_TODO: {
      const todo = createTodo(action.payload.text, action.payload.tags, action.payload.options);
      return { ...state, todos: addTodo(state.todos, todo) };
    }
    case ACTIONS.TOGGLE_TODO:
      return { ...state, todos: toggleTodo(state.todos, action.payload.id) };

    case ACTIONS.TOGGLE_ALL:
      return { ...state, todos: setAllCompleted(state.todos, action.payload.completed) };

    case ACTIONS.EDIT_TEXT:
      return { ...state, todos: editTodoText(state.todos, action.payload.id, action.payload.text) };

    case ACTIONS.EDIT_TAGS:
      return { ...state, todos: editTodoTags(state.todos, action.payload.id, action.payload.tags) };

    case ACTIONS.REMOVE_TODO:
      return { ...state, todos: removeTodo(state.todos, action.payload.id) };

    case ACTIONS.CLEAR_COMPLETED:
      return { ...state, todos: clearCompleted(state.todos) };

    case ACTIONS.REORDER_TODO:
      return {
        ...state,
        todos: reorderTodo(state.todos, action.payload.fromIndex, action.payload.toIndex),
      };

    case ACTIONS.SET_STATUS:
      return { ...state, filter: { ...state.filter, status: action.payload.status } };

    case ACTIONS.SET_SORT:
      return { ...state, filter: { ...state.filter, sortBy: action.payload.sortBy } };

    case ACTIONS.TOGGLE_TAG_FILTER: {
      const nextTags = new Set(state.filter.tags); // never mutate the existing Set
      const tag = action.payload.tag;
      if (nextTags.has(tag)) nextTags.delete(tag);
      else nextTags.add(tag);
      return { ...state, filter: { ...state.filter, tags: nextTags } };
    }

    case ACTIONS.SET_SEARCH:
      return { ...state, filter: { ...state.filter, search: action.payload.search } };

    case ACTIONS.HYDRATE:
      return action.payload ?? state;

    default:
      return state;
  }
}
