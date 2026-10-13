export const STATUSES = [
  { value: 'todo', label: 'To do' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'done', label: 'Done' }
]

export const PRIORITIES = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' }
]

export const PRIORITY_RANK = { low: 1, medium: 2, high: 3 }
export const STATUS_RANK = { todo: 1, 'in-progress': 2, done: 3 }

export const SORT_OPTIONS = [
  { value: 'dueDate', label: 'Due date' },
  { value: 'priority', label: 'Priority' },
  { value: 'status', label: 'Status' },
  { value: 'title', label: 'Title' },
  { value: 'createdAt', label: 'Created' }
]

export const DEFAULT_FILTERS = {
  query: '',
  status: 'all',
  priority: 'all',
  tag: 'all',
  overdueOnly: false
}

export const DEFAULT_SORT = { key: 'dueDate', direction: 'asc' }
