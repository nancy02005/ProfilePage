import { useCallback, useEffect, useMemo, useState } from 'react'
import FilterBar from './components/FilterBar.jsx'
import StatsBar from './components/StatsBar.jsx'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'
import useDebounce from './hooks/useDebounce.js'
import useLocalStorage from './hooks/useLocalStorage.js'
import { DEFAULT_FILTERS, DEFAULT_SORT } from './utils/constants.js'
import { todayISO } from './utils/dates.js'
import { createSeedTasks } from './utils/seed.js'
import { filterTasks, getAllTags, getStats, sortTasks } from './utils/taskUtils.js'

const newId = () =>
  globalThis.crypto?.randomUUID?.() ?? `task-${Date.now()}-${Math.random().toString(36).slice(2)}`

export default function App() {
  // --- state -------------------------------------------------------------
  const [tasks, setTasks] = useLocalStorage('week10.tasks', createSeedTasks)
  const [filters, setFilters] = useLocalStorage('week10.filters', DEFAULT_FILTERS)
  const [sort, setSort] = useLocalStorage('week10.sort', DEFAULT_SORT)
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState(null)

  // Filtering waits until the user pauses typing.
  const debouncedSearch = useDebounce(search, 300)

  // --- derived data (useMemo) -------------------------------------------
  const today = todayISO()

  const allTags = useMemo(() => getAllTags(tasks), [tasks])
  const stats = useMemo(() => getStats(tasks, today), [tasks, today])
  const editingTask = useMemo(
    () => tasks.find((t) => t.id === editingId) ?? null,
    [tasks, editingId]
  )
  const visibleTasks = useMemo(
    () => sortTasks(filterTasks(tasks, { ...filters, query: debouncedSearch }, today), sort),
    [tasks, filters, debouncedSearch, sort, today]
  )

  const isDefaultView =
    search === '' &&
    sort.key === DEFAULT_SORT.key &&
    sort.direction === DEFAULT_SORT.direction &&
    Object.keys(DEFAULT_FILTERS).every((k) => filters[k] === DEFAULT_FILTERS[k])

  // --- side effects (useEffect) -----------------------------------------
  // Keep the browser tab title in sync with the open task count.
  useEffect(() => {
    const open = stats.total - stats.done
    document.title = `Task Manager (${open} open)`
  }, [stats.total, stats.done])

  // If the selected tag disappears (task deleted/edited), fall back to "all".
  useEffect(() => {
    if (filters.tag !== 'all' && !allTags.includes(filters.tag)) {
      setFilters((prev) => ({ ...prev, tag: 'all' }))
    }
  }, [allTags, filters.tag, setFilters])

  // --- handlers (useCallback keeps references stable for memoized children)
  const handleSubmit = useCallback(
    (fields) => {
      if (editingId) {
        setTasks((prev) => prev.map((t) => (t.id === editingId ? { ...t, ...fields } : t)))
        setEditingId(null)
      } else {
        setTasks((prev) => [...prev, { id: newId(), createdAt: Date.now(), ...fields }])
      }
    },
    [editingId, setTasks]
  )

  const handleStatusChange = useCallback(
    (id, status) => {
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)))
    },
    [setTasks]
  )

  const handleEdit = useCallback((id) => setEditingId(id), [])
  const handleCancelEdit = useCallback(() => setEditingId(null), [])

  const handleDelete = useCallback(
    (id) => {
      setTasks((prev) => prev.filter((t) => t.id !== id))
      setEditingId((current) => (current === id ? null : current))
    },
    [setTasks]
  )

  const handleFilterChange = useCallback(
    (name, value) => setFilters((prev) => ({ ...prev, [name]: value })),
    [setFilters]
  )

  const handleReset = useCallback(() => {
    setSearch('')
    setFilters(DEFAULT_FILTERS)
    setSort(DEFAULT_SORT)
  }, [setFilters, setSort])

  return (
    <div className="app">
      <header className="app__header">
        <h1>Task Manager</h1>
        <p>Filter, sort and manage tasks with validated forms.</p>
      </header>

      <StatsBar stats={stats} />

      <main className="layout">
        <aside className="layout__form">
          <TaskForm
            tasks={tasks}
            editingTask={editingTask}
            onSubmit={handleSubmit}
            onCancel={handleCancelEdit}
          />
        </aside>

        <section className="layout__list">
          <FilterBar
            search={search}
            onSearchChange={setSearch}
            filters={filters}
            onFilterChange={handleFilterChange}
            sort={sort}
            onSortChange={setSort}
            tags={allTags}
            onReset={handleReset}
            isDefault={isDefaultView}
          />

          <p className="result-count" aria-live="polite">
            Showing {visibleTasks.length} of {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
          </p>

          <TaskList
            tasks={visibleTasks}
            totalCount={tasks.length}
            today={today}
            onStatusChange={handleStatusChange}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </section>
      </main>
    </div>
  )
}
