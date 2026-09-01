import { SORT_BY, SORT_LABELS, STATUS } from '../domain/filters.js';

const STATUS_LABELS = {
  [STATUS.ALL]: 'All',
  [STATUS.ACTIVE]: 'Active',
  [STATUS.COMPLETED]: 'Completed',
};

export default function FilterBar({ status, search, sortBy, counts, onStatusChange, onSearchChange, onSortChange }) {
  return (
    <div className="filter-bar">
      <div className="filter-bar__status" role="group" aria-label="Filter by status">
        {Object.values(STATUS).map((s) => (
          <button
            key={s}
            type="button"
            className={`filter-chip${status === s ? ' filter-chip--active' : ''}`}
            onClick={() => onStatusChange(s)}
            aria-pressed={status === s}
          >
            {STATUS_LABELS[s]} {`(${counts[s] ?? 0})`}
          </button>
        ))}
      </div>

      <label className="filter-bar__sort" htmlFor="todo-sort">
        <span>Sort by</span>
        <select id="todo-sort" value={sortBy} onChange={(e) => onSortChange(e.target.value)} aria-label="Sort by">
          {Object.values(SORT_BY).map((option) => (
            <option key={option} value={option}>
              {SORT_LABELS[option]}
            </option>
          ))}
        </select>
      </label>

      <div className="filter-bar__search-wrap">
        <input
          type="search"
          className="filter-bar__search"
          placeholder="search text…"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search tasks"
        />
        {search && (
          <button
            type="button"
            className="filter-bar__clear"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}
