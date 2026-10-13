import { PRIORITY_RANK, STATUS_RANK } from './constants.js'
import { isOverdue, todayISO } from './dates.js'

export function filterTasks(tasks, filters, today = todayISO()) {
  const query = filters.query.trim().toLowerCase()
  return tasks.filter((task) => {
    if (filters.status !== 'all' && task.status !== filters.status) return false
    if (filters.priority !== 'all' && task.priority !== filters.priority) return false
    if (filters.tag !== 'all' && !task.tags.includes(filters.tag)) return false
    if (filters.overdueOnly && !isOverdue(task, today)) return false
    if (query) {
      const haystack = `${task.title} ${task.description} ${task.tags.join(' ')}`.toLowerCase()
      if (!haystack.includes(query)) return false
    }
    return true
  })
}

const comparators = {
  title: (a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: 'base' }),
  priority: (a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority],
  status: (a, b) => STATUS_RANK[a.status] - STATUS_RANK[b.status],
  createdAt: (a, b) => a.createdAt - b.createdAt,
  dueDate: (a, b) => a.dueDate.localeCompare(b.dueDate)
}

// Returns a new array; never mutates the input. Tasks without a due date
// always sink to the bottom when sorting by due date, in either direction.
export function sortTasks(tasks, { key, direction }) {
  const factor = direction === 'desc' ? -1 : 1
  const compare = comparators[key]
  return [...tasks].sort((a, b) => {
    if (key === 'dueDate') {
      if (!a.dueDate && !b.dueDate) return 0
      if (!a.dueDate) return 1
      if (!b.dueDate) return -1
    }
    return compare(a, b) * factor || a.createdAt - b.createdAt
  })
}

export function getAllTags(tasks) {
  return [...new Set(tasks.flatMap((t) => t.tags))].sort()
}

export function getStats(tasks, today = todayISO()) {
  const total = tasks.length
  const done = tasks.filter((t) => t.status === 'done').length
  return {
    total,
    done,
    inProgress: tasks.filter((t) => t.status === 'in-progress').length,
    overdue: tasks.filter((t) => isOverdue(t, today)).length,
    percentDone: total === 0 ? 0 : Math.round((done / total) * 100)
  }
}
