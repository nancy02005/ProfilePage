// All dates are plain YYYY-MM-DD strings in local time, so they compare
// correctly as strings and never suffer timezone shifts.
export function todayISO(now = new Date()) {
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function addDaysISO(days, now = new Date()) {
  const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + days)
  return todayISO(date)
}

export function formatDate(iso) {
  if (!iso) return 'No due date'
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

export function isOverdue(task, today = todayISO()) {
  return Boolean(task.dueDate) && task.status !== 'done' && task.dueDate < today
}
