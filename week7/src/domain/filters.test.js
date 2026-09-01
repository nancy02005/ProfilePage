import { describe, it, expect } from 'vitest';
import { byStatus, byTags, bySearch, composeFilters, applyFilters, STATUS } from './filters.js';
import { createTodo } from './todo.js';

const todos = [
  { ...createTodo('Buy milk', ['home']), completed: false },
  { ...createTodo('Finish report', ['work', 'urgent']), completed: true },
  { ...createTodo('Walk the dog', ['home', 'urgent']), completed: false },
];

describe('byStatus', () => {
  it('ALL matches everything', () => {
    expect(todos.filter(byStatus(STATUS.ALL))).toHaveLength(3);
  });
  it('ACTIVE matches only incomplete', () => {
    expect(todos.filter(byStatus(STATUS.ACTIVE))).toHaveLength(2);
  });
  it('COMPLETED matches only completed', () => {
    expect(todos.filter(byStatus(STATUS.COMPLETED))).toHaveLength(1);
  });
});

describe('byTags', () => {
  it('empty Set matches everything', () => {
    expect(todos.filter(byTags(new Set()))).toHaveLength(3);
  });
  it('matches todos with any selected tag', () => {
    const result = todos.filter(byTags(new Set(['work'])));
    expect(result).toHaveLength(1);
    expect(result[0].text).toBe('Finish report');
  });
  it('matches on multiple selected tags (union, not intersection)', () => {
    const result = todos.filter(byTags(new Set(['work', 'home'])));
    expect(result).toHaveLength(3);
  });
});

describe('bySearch', () => {
  it('blank query matches everything', () => {
    expect(todos.filter(bySearch(''))).toHaveLength(3);
  });
  it('matches case-insensitively on substrings', () => {
    expect(todos.filter(bySearch('DOG'))).toHaveLength(1);
  });
  it('returns nothing for a non-matching query', () => {
    expect(todos.filter(bySearch('xyz'))).toHaveLength(0);
  });
});

describe('composeFilters', () => {
  it('requires all predicates to pass', () => {
    const predicate = composeFilters(
      byStatus(STATUS.ACTIVE),
      byTags(new Set(['home'])),
    );
    const result = todos.filter(predicate);
    expect(result.map((t) => t.text)).toEqual(['Buy milk', 'Walk the dog']);
  });

  it('with zero predicates matches everything', () => {
    expect(todos.filter(composeFilters())).toHaveLength(3);
  });
});

describe('applyFilters', () => {
  it('combines status, tags and search from a filter-state object', () => {
    const result = applyFilters(todos, {
      status: STATUS.ACTIVE,
      tags: new Set(['urgent']),
      search: 'dog',
    });
    expect(result).toHaveLength(1);
    expect(result[0].text).toBe('Walk the dog');
  });

  it('returns everything for a neutral filter state', () => {
    const result = applyFilters(todos, { status: STATUS.ALL, tags: new Set(), search: '' });
    expect(result).toHaveLength(3);
  });
});
