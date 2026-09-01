// Domain layer: pure functions operating on an immutable array of Todo objects.
// No function here mutates its inputs — every operation returns a new array/object.

/**
 * @typedef {Object} Todo
 * @property {string} id
 * @property {string} text
 * @property {boolean} completed
 * @property {string[]} tags   // plain array in storage; Sets are used transiently for logic
 * @property {string|null} dueDate
 * @property {'low'|'medium'|'high'} priority
 * @property {number} createdAt
 */

let counter = 0;
/** Generates a reasonably unique id without pulling in a dependency. */
export function generateId() {
  counter += 1;
  return `${Date.now().toString(36)}-${counter}-${Math.random().toString(36).slice(2, 7)}`;
}

function normalizePriority(priority) {
  const value = String(priority ?? 'medium').trim().toLowerCase();
  if (value === 'high' || value === 'medium' || value === 'low') return value;
  return 'medium';
}

function normalizeDueDate(dueDate) {
  if (!dueDate) return null;
  const value = String(dueDate).trim();
  if (!value) return null;
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return null;
  return value;
}

/**
 * Builds a new Todo. Normalizes tags through a Set to dedupe, then freezes
 * the result so accidental mutation throws in dev instead of silently corrupting state.
 * @param {string} text
 * @param {string[]} [tags]
 * @param {{ dueDate?: string | null, priority?: string }} [options]
 * @returns {Todo}
 */
export function createTodo(text, tags = [], options = {}) {
  const trimmed = text.trim();
  if (!trimmed) throw new Error('Todo text cannot be empty');

  const uniqueTags = [...new Set(tags.map((t) => t.trim().toLowerCase()).filter(Boolean))];

  return Object.freeze({
    id: generateId(),
    text: trimmed,
    completed: false,
    tags: uniqueTags,
    dueDate: normalizeDueDate(options.dueDate),
    priority: normalizePriority(options.priority),
    createdAt: Date.now(),
  });
}

/** Append a todo. Returns a new array; input is untouched. */
export function addTodo(todos, todo) {
  return [...todos, todo];
}

/** Toggle completion for one id. Only the matching element is a new object. */
export function toggleTodo(todos, id) {
  return todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
}

/** Set completed=true/false for every todo in one pass. */
export function setAllCompleted(todos, completed) {
  return todos.map((t) => (t.completed === completed ? t : { ...t, completed }));
}

/** Replace the text of one todo. */
export function editTodoText(todos, id, text) {
  const trimmed = text.trim();
  if (!trimmed) throw new Error('Todo text cannot be empty');
  return todos.map((t) => (t.id === id ? { ...t, text: trimmed } : t));
}

/** Replace the tag set of one todo. */
export function editTodoTags(todos, id, tags) {
  const uniqueTags = [...new Set(tags.map((t) => t.trim().toLowerCase()).filter(Boolean))];
  return todos.map((t) => (t.id === id ? { ...t, tags: uniqueTags } : t));
}

/** Remove a todo by id. */
export function removeTodo(todos, id) {
  return todos.filter((t) => t.id !== id);
}

/** Remove every completed todo in one pass. */
export function clearCompleted(todos) {
  return todos.filter((t) => !t.completed);
}

/**
 * Move a todo from one index to another, preserving everyone else's relative order.
 * Out-of-range indices are no-ops (returns the same array reference).
 */
export function reorderTodo(todos, fromIndex, toIndex) {
  if (
    fromIndex === toIndex ||
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= todos.length ||
    toIndex >= todos.length
  ) {
    return todos;
  }
  const next = [...todos];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

/**
 * Builds a Map<id, Todo> for O(1) lookups. Demonstrates using Map as a derived
 * index over the canonical array — never stored as the source of truth itself,
 * since arrays preserve the user-visible order Maps don't guarantee across engines.
 */
export function toIndexMap(todos) {
  return new Map(todos.map((t) => [t.id, t]));
}

/** O(1) lookup via a fresh index Map. For hot paths, cache toIndexMap() instead. */
export function findTodoById(todos, id) {
  return toIndexMap(todos).get(id) ?? null;
}

/**
 * Collects the union of all tags across every todo into a Set, then returns it
 * sorted as an array for stable rendering. Set membership makes de-duplication O(n).
 */
export function getAllTags(todos) {
  const tagSet = todos.reduce((acc, t) => {
    t.tags.forEach((tag) => acc.add(tag));
    return acc;
  }, new Set());
  return [...tagSet].sort();
}

/** Counts todos by status using a single reduce pass (no repeated filtering). */
export function getCounts(todos) {
  return todos.reduce(
    (acc, t) => {
      acc.total += 1;
      if (t.completed) acc.completed += 1;
      else acc.active += 1;
      return acc;
    },
    { total: 0, active: 0, completed: 0 },
  );
}
