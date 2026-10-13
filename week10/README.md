# Week 10 – Task Manager

A task manager UI built with React and Vite. It demonstrates **hooks** (`useEffect`, `useMemo`, `useCallback`), **controlled components**, **filtering and sorting**, and **complex form validation**.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # unit + component tests (Vitest, Testing Library)
npm run build    # production build
```

## Features

- Add, edit, delete tasks; change status from the list or the checkbox
- Filter by status, priority, tag, overdue-only, and free-text search (debounced)
- Sort by due date, priority, status, title or created time, ascending/descending
- Summary bar (total, in progress, done, overdue, % complete)
- Tasks, filters and sort order persist in `localStorage`
- Form with field-level, cross-field and conditional validation

## Where each concept lives

### `useEffect`
| File | Purpose |
| --- | --- |
| [src/hooks/useLocalStorage.js](src/hooks/useLocalStorage.js) | Writes state to `localStorage` whenever it changes |
| [src/hooks/useDebounce.js](src/hooks/useDebounce.js) | Timer with cleanup so search filtering waits until typing pauses |
| [src/App.jsx](src/App.jsx) | Syncs `document.title` with the open-task count; resets a stale tag filter |
| [src/components/TaskForm.jsx](src/components/TaskForm.jsx) | Loads a task into the form when editing starts and focuses the title |

### `useMemo`
- `App.jsx`: `visibleTasks` (filter then sort), `stats`, `allTags`, `editingTask`
- `TaskForm.jsx`: `errors`, derived from the current values

### `useCallback`
- `App.jsx`: every handler passed down (`handleSubmit`, `handleStatusChange`, `handleEdit`, `handleDelete`, …) has a stable identity and uses functional `setState` updates, so `React.memo(TaskItem)` skips re-rendering rows whose task did not change.
- `TaskForm.jsx`: the shared `handleChange` / `handleBlur` handlers.

### Controlled components
Every input, select, textarea and checkbox is driven by state (`value` / `checked` + `onChange`). The form keeps a single `values` object and one `handleChange` that handles all field types via `name`. The search box is controlled in `App` and its debounced copy feeds the filter.

## Form validation rules

Rules live in [src/utils/validation.js](src/utils/validation.js) as a pure function, so they are easy to test.

| Field | Rule |
| --- | --- |
| Title | Required, 3–80 characters, unique among other open tasks (case-insensitive) |
| Description | Up to 300 characters, live counter |
| Due date | Not in the past (an unchanged past date is allowed when editing, or when the task is done) |
| Priority + due date | **Cross-field:** open high-priority tasks require a due date |
| Estimate | Optional number, 0.5–100 hours, in 0.5 steps |
| Tags | Comma separated, max 5, each ≤ 20 chars, letters/numbers/hyphens, de-duplicated |
| Reminder | **Conditional:** when enabled, a due date and a valid email become required |

Errors appear after a field is blurred (or a field it depends on is), and for all fields after the first submit attempt. A failed submit shows a summary and moves focus to the first invalid field. Fields expose `aria-invalid` / `aria-describedby`, and messages use `role="alert"`.

## Project structure

```
week10/
├── index.html
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx                 # state, derived data, handlers
    ├── styles.css
    ├── components/
    │   ├── TaskForm.jsx        # controlled form + validation display
    │   ├── FilterBar.jsx       # search, filters, sorting
    │   ├── TaskList.jsx
    │   ├── TaskItem.jsx        # memoized row
    │   └── StatsBar.jsx
    ├── hooks/
    │   ├── useLocalStorage.js
    │   └── useDebounce.js
    └── utils/
        ├── validation.js       # validateTask, parseTags, form <-> task mapping
        ├── taskUtils.js        # filterTasks, sortTasks, getStats, getAllTags
        ├── dates.js
        ├── constants.js
        └── seed.js             # sample tasks for first run
```

## Tests

- `validation.test.js`: every validation rule, including edge cases
- `taskUtils.test.js`: filtering, sorting (undated tasks last, no mutation), stats
- `hooks.test.jsx`: debounce timing, localStorage persistence and corrupt data
- `App.test.jsx`: end-to-end flows (add with validation, edit, delete, filter, search, sort)
