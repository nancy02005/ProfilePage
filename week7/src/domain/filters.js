// Filter layer: small predicate factories that compose functionally.
// Every predicate has the shape (todo) => boolean, so they combine via `every`.

export const STATUS = Object.freeze({
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed',
});

export const SORT_BY = Object.freeze({
  NONE: 'none',
  PRIORITY: 'priority',
  DUE_DATE: 'dueDate',
});

export const SORT_LABELS = {
  [SORT_BY.NONE]: 'Default',
  [SORT_BY.PRIORITY]: 'Priority',
  [SORT_BY.DUE_DATE]: 'Due date',
};

/** @returns {(todo: import('./todo').Todo) => boolean} */
export function byStatus(status) {
  if (status === STATUS.ACTIVE) return (t) => !t.completed;
  if (status === STATUS.COMPLETED) return (t) => t.completed;
  return () => true; // STATUS.ALL
}

/**
 * A todo matches if it carries ANY tag in `selectedTags`. An empty Set matches everything,
 * so "no tags selected" reads naturally as "no tag restriction".
 * @param {Set<string>} selectedTags
 */
export function byTags(selectedTags) {
  if (!selectedTags || selectedTags.size === 0) return () => true;
  return (t) => t.tags.some((tag) => selectedTags.has(tag));
}

/** Case-insensitive substring match on todo text. Blank query matches everything. */
export function bySearch(query) {
  const q = query.trim().toLowerCase();
  if (!q) return () => true;
  return (t) => t.text.toLowerCase().includes(q);
}

function priorityRank(priority) {
  switch (priority) {
    case 'high':
      return 0;
    case 'medium':
      return 1;
    case 'low':
      return 2;
    default:
      return 3;
  }
}

/**
 * Combines any number of predicates into one: a todo must satisfy all of them.
 * This is the functional-composition centerpiece — filters are just data (functions)
 * until `composeFilters` folds them into a single decision function.
 */
export function composeFilters(...predicates) {
  return (todo) => predicates.every((predicate) => predicate(todo));
}

export function sortTodos(todos, sortBy = SORT_BY.NONE) {
  if (sortBy === SORT_BY.PRIORITY) {
    return [...todos].sort((a, b) => {
      const diff = priorityRank(a.priority) - priorityRank(b.priority);
      if (diff !== 0) return diff;
      return (a.createdAt ?? 0) - (b.createdAt ?? 0);
    });
  }

  if (sortBy === SORT_BY.DUE_DATE) {
    return [...todos].sort((a, b) => {
      const aDate = a.dueDate ? new Date(a.dueDate).getTime() : Number.MAX_SAFE_INTEGER;
      const bDate = b.dueDate ? new Date(b.dueDate).getTime() : Number.MAX_SAFE_INTEGER;
      if (aDate === bDate) return (a.createdAt ?? 0) - (b.createdAt ?? 0);
      return aDate - bDate;
    });
  }

  return [...todos];
}

/**
 * Builds the active predicate from a filter-state object and applies it to `todos`
 * in a single pass. Kept separate from composeFilters so composeFilters stays generic
 * and independently testable.
 * @param {import('./todo').Todo[]} todos
 * @param {{status: string, tags: Set<string>, search: string, sortBy?: string}} filterState
 */
export function applyFilters(todos, filterState) {
  const predicate = composeFilters(
    byStatus(filterState.status),
    byTags(filterState.tags),
    bySearch(filterState.search),
  );
  return sortTodos(todos.filter(predicate), filterState.sortBy ?? SORT_BY.NONE);
}
