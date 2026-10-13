import { describe, expect, it } from 'vitest'
import { DEFAULT_FILTERS } from './constants.js'
import { filterTasks, getAllTags, getStats, sortTasks } from './taskUtils.js'

const today = '2026-06-15'
const task = (id, fields) => ({
  id,
  title: `Task ${id}`,
  description: '',
  status: 'todo',
  priority: 'medium',
  dueDate: '',
  tags: [],
  createdAt: Number(id),
  ...fields
})

const tasks = [
  task('1', { title: 'Banana', priority: 'low', dueDate: '2026-06-20', tags: ['food'] }),
  task('2', { title: 'apple', priority: 'high', dueDate: '2026-06-10', tags: ['food', 'urgent'] }),
  task('3', { title: 'Cherry', status: 'done', dueDate: '2026-06-01' }),
  task('4', { title: 'Date', status: 'in-progress', description: 'sweet fruit' })
]

const ids = (list) => list.map((t) => t.id)

describe('filterTasks', () => {
  const filter = (overrides) => ids(filterTasks(tasks, { ...DEFAULT_FILTERS, ...overrides }, today))

  it('returns everything with default filters', () => {
    expect(filter({})).toEqual(['1', '2', '3', '4'])
  })

  it('filters by status, priority and tag', () => {
    expect(filter({ status: 'done' })).toEqual(['3'])
    expect(filter({ priority: 'high' })).toEqual(['2'])
    expect(filter({ tag: 'food' })).toEqual(['1', '2'])
  })

  it('searches title, description and tags case-insensitively', () => {
    expect(filter({ query: 'APPLE' })).toEqual(['2'])
    expect(filter({ query: 'sweet' })).toEqual(['4'])
    expect(filter({ query: 'urgent' })).toEqual(['2'])
  })

  it('shows overdue tasks only when asked, excluding done ones', () => {
    expect(filter({ overdueOnly: true })).toEqual(['2'])
  })

  it('combines filters', () => {
    expect(filter({ tag: 'food', priority: 'low' })).toEqual(['1'])
  })
})

describe('sortTasks', () => {
  const sorted = (key, direction = 'asc') => ids(sortTasks(tasks, { key, direction }))

  it('sorts by title ignoring case', () => {
    expect(sorted('title')).toEqual(['2', '1', '3', '4'])
    expect(sorted('title', 'desc')).toEqual(['4', '3', '1', '2'])
  })

  it('sorts by priority rank', () => {
    expect(sorted('priority')).toEqual(['1', '3', '4', '2'])
    expect(sorted('priority', 'desc')).toEqual(['2', '3', '4', '1'])
  })

  it('keeps tasks without a due date last in both directions', () => {
    expect(sorted('dueDate')).toEqual(['3', '2', '1', '4'])
    expect(sorted('dueDate', 'desc')).toEqual(['1', '2', '3', '4'])
  })

  it('does not mutate the input array', () => {
    const copy = [...tasks]
    sortTasks(tasks, { key: 'title', direction: 'desc' })
    expect(tasks).toEqual(copy)
  })
})

describe('getAllTags / getStats', () => {
  it('collects unique sorted tags', () => {
    expect(getAllTags(tasks)).toEqual(['food', 'urgent'])
  })

  it('computes summary numbers', () => {
    expect(getStats(tasks, today)).toEqual({
      total: 4,
      done: 1,
      inProgress: 1,
      overdue: 1,
      percentDone: 25
    })
    expect(getStats([], today).percentDone).toBe(0)
  })
})
