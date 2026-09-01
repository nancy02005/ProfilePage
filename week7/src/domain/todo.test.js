import { describe, it, expect } from 'vitest';
import {
  createTodo,
  addTodo,
  toggleTodo,
  setAllCompleted,
  editTodoText,
  editTodoTags,
  removeTodo,
  clearCompleted,
  reorderTodo,
  toIndexMap,
  findTodoById,
  getAllTags,
  getCounts,
} from './todo.js';

describe('createTodo', () => {
  it('creates a todo with trimmed text and defaults', () => {
    const todo = createTodo('  Buy milk  ');
    expect(todo.text).toBe('Buy milk');
    expect(todo.completed).toBe(false);
    expect(todo.tags).toEqual([]);
    expect(typeof todo.id).toBe('string');
  });

  it('dedupes and lowercases tags', () => {
    const todo = createTodo('Task', ['Work', 'work', ' Urgent ']);
    expect(todo.tags).toEqual(['work', 'urgent']);
  });

  it('throws on empty text', () => {
    expect(() => createTodo('   ')).toThrow('Todo text cannot be empty');
  });

  it('returns a frozen object', () => {
    const todo = createTodo('Task');
    expect(Object.isFrozen(todo)).toBe(true);
  });
});

describe('addTodo', () => {
  it('returns a new array with the todo appended, without mutating input', () => {
    const original = [createTodo('a')];
    const todo = createTodo('b');
    const result = addTodo(original, todo);
    expect(result).toHaveLength(2);
    expect(original).toHaveLength(1);
    expect(result).not.toBe(original);
  });
});

describe('toggleTodo', () => {
  it('flips completed only for the matching id', () => {
    const a = createTodo('a');
    const b = createTodo('b');
    const result = toggleTodo([a, b], a.id);
    expect(result[0].completed).toBe(true);
    expect(result[1].completed).toBe(false);
    expect(a.completed).toBe(false); // original untouched
  });

  it('is a no-op array-wise for unknown id (new array, same values)', () => {
    const a = createTodo('a');
    const result = toggleTodo([a], 'missing-id');
    expect(result).toEqual([a]);
  });
});

describe('setAllCompleted', () => {
  it('sets every todo to the given completed value', () => {
    const todos = [createTodo('a'), createTodo('b')];
    const result = setAllCompleted(todos, true);
    expect(result.every((t) => t.completed)).toBe(true);
  });

  it('avoids creating new object references for already-matching todos', () => {
    const a = { ...createTodo('a'), completed: true };
    const result = setAllCompleted([a], true);
    expect(result[0]).toBe(a);
  });
});

describe('editTodoText', () => {
  it('updates text for the matching todo', () => {
    const a = createTodo('a');
    const result = editTodoText([a], a.id, 'updated');
    expect(result[0].text).toBe('updated');
  });

  it('throws on empty text', () => {
    const a = createTodo('a');
    expect(() => editTodoText([a], a.id, '   ')).toThrow();
  });
});

describe('editTodoTags', () => {
  it('replaces tags, deduping and lowercasing', () => {
    const a = createTodo('a', ['old']);
    const result = editTodoTags([a], a.id, ['New', 'new']);
    expect(result[0].tags).toEqual(['new']);
  });
});

describe('removeTodo', () => {
  it('filters out the matching id', () => {
    const a = createTodo('a');
    const b = createTodo('b');
    const result = removeTodo([a, b], a.id);
    expect(result).toEqual([b]);
  });
});

describe('clearCompleted', () => {
  it('removes all completed todos', () => {
    const a = { ...createTodo('a'), completed: true };
    const b = createTodo('b');
    const result = clearCompleted([a, b]);
    expect(result).toEqual([b]);
  });
});

describe('reorderTodo', () => {
  it('moves an item from one index to another', () => {
    const todos = [createTodo('a'), createTodo('b'), createTodo('c')];
    const result = reorderTodo(todos, 0, 2);
    expect(result.map((t) => t.text)).toEqual(['b', 'c', 'a']);
  });

  it('returns the same reference for a no-op move', () => {
    const todos = [createTodo('a'), createTodo('b')];
    expect(reorderTodo(todos, 1, 1)).toBe(todos);
  });

  it('returns the same reference for out-of-range indices', () => {
    const todos = [createTodo('a')];
    expect(reorderTodo(todos, 0, 5)).toBe(todos);
    expect(reorderTodo(todos, -1, 0)).toBe(todos);
  });
});

describe('toIndexMap / findTodoById', () => {
  it('builds a Map keyed by id', () => {
    const a = createTodo('a');
    const b = createTodo('b');
    const map = toIndexMap([a, b]);
    expect(map).toBeInstanceOf(Map);
    expect(map.get(a.id)).toBe(a);
    expect(map.size).toBe(2);
  });

  it('findTodoById returns the todo or null', () => {
    const a = createTodo('a');
    expect(findTodoById([a], a.id)).toBe(a);
    expect(findTodoById([a], 'nope')).toBeNull();
  });
});

describe('getAllTags', () => {
  it('returns a sorted, deduplicated union of tags across todos', () => {
    const todos = [createTodo('a', ['work', 'urgent']), createTodo('b', ['home', 'work'])];
    expect(getAllTags(todos)).toEqual(['home', 'urgent', 'work']);
  });

  it('returns an empty array when no todos have tags', () => {
    expect(getAllTags([createTodo('a')])).toEqual([]);
  });
});

describe('getCounts', () => {
  it('tallies total/active/completed in one pass', () => {
    const todos = [
      { ...createTodo('a'), completed: true },
      createTodo('b'),
      createTodo('c'),
    ];
    expect(getCounts(todos)).toEqual({ total: 3, active: 2, completed: 1 });
  });

  it('handles an empty list', () => {
    expect(getCounts([])).toEqual({ total: 0, active: 0, completed: 0 });
  });
});
