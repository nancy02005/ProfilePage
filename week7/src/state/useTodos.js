import { useEffect, useMemo, useReducer, useRef } from 'react';
import { todoReducer, initialState } from './todoReducer.js';
import { createDebouncedSaver, loadState } from '../domain/persistence.js';
import { applyFilters } from '../domain/filters.js';
import { getAllTags, getCounts, toIndexMap } from '../domain/todo.js';

/**
 * Wires the pure reducer to localStorage: hydrates lazily on first render,
 * then persists (debounced) on every subsequent state change.
 */
export function useTodos() {
  const [state, dispatch] = useReducer(todoReducer, undefined, () => {
    return loadState() ?? initialState();
  });

  const saverRef = useRef(null);
  if (!saverRef.current) saverRef.current = createDebouncedSaver(300);

  // Kept in sync every render so the unmount effect (empty deps, so its
  // closure is fixed at mount) can still flush the *latest* state instead
  // of the stale state from the first render.
  const latestStateRef = useRef(state);
  latestStateRef.current = state;

  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    saverRef.current(state);
  }, [state]);

  // Flush any pending debounced write on unmount so nothing is lost.
  useEffect(() => {
    const saver = saverRef.current;
    return () => saver.flush(latestStateRef.current);
  }, []);

  const visibleTodos = useMemo(() => applyFilters(state.todos, state.filter), [
    state.todos,
    state.filter,
  ]);

  const allTags = useMemo(() => getAllTags(state.todos), [state.todos]);
  const counts = useMemo(() => getCounts(state.todos), [state.todos]);
  const todoIndex = useMemo(() => toIndexMap(state.todos), [state.todos]);

  return { state, dispatch, visibleTodos, allTags, counts, todoIndex };
}
