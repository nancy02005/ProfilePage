import { PRIORITIES, SORT_OPTIONS, STATUSES } from '../utils/constants.js'

export default function FilterBar({
  search,
  onSearchChange,
  filters,
  onFilterChange,
  sort,
  onSortChange,
  tags,
  onReset,
  isDefault
}) {
  return (
    <section className="card filters" aria-label="Filters and sorting">
      <div className="filters__row">
        <div className="field filters__search">
          <label htmlFor="search">Search</label>
          <input
            id="search"
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Title, description or tag"
          />
        </div>

        <div className="field">
          <label htmlFor="filter-status">Status</label>
          <select
            id="filter-status"
            value={filters.status}
            onChange={(e) => onFilterChange('status', e.target.value)}
          >
            <option value="all">All</option>
            {STATUSES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="filter-priority">Priority</label>
          <select
            id="filter-priority"
            value={filters.priority}
            onChange={(e) => onFilterChange('priority', e.target.value)}
          >
            <option value="all">All</option>
            {PRIORITIES.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="filter-tag">Tag</label>
          <select
            id="filter-tag"
            value={filters.tag}
            onChange={(e) => onFilterChange('tag', e.target.value)}
          >
            <option value="all">All</option>
            {tags.map((tag) => (
              <option key={tag} value={tag}>
                #{tag}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="filters__row filters__row--bottom">
        <label className="check">
          <input
            type="checkbox"
            checked={filters.overdueOnly}
            onChange={(e) => onFilterChange('overdueOnly', e.target.checked)}
          />
          Overdue only
        </label>

        <div className="field field--inline">
          <label htmlFor="sort-key">Sort by</label>
          <select
            id="sort-key"
            value={sort.key}
            onChange={(e) => onSortChange({ ...sort, key: e.target.value })}
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="btn btn--small"
            onClick={() => onSortChange({ ...sort, direction: sort.direction === 'asc' ? 'desc' : 'asc' })}
            aria-label={`Sort direction: ${sort.direction === 'asc' ? 'ascending' : 'descending'}`}
          >
            {sort.direction === 'asc' ? '↑ Asc' : '↓ Desc'}
          </button>
        </div>

        <button type="button" className="btn btn--small" onClick={onReset} disabled={isDefault}>
          Reset
        </button>
      </div>
    </section>
  )
}
