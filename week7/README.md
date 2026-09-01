# Week 7 - Todo Ledger

A React + Vite task manager for creating, organizing, and tracking daily work. The app uses a reducer-driven state model, supports browser persistence, and keeps the core business logic separated from the UI for easier testing and maintenance.

## Features

- Add tasks with optional tags
- Assign due dates and priority levels
- Mark tasks complete or active
- Filter by all, active, or completed status
- Search tasks by text
- Filter tasks by tag
- Sort tasks by default, priority, or due date
- Clear finished tasks in one action
- View live stats for total, active, and completed tasks
- Persist app state in localStorage across refreshes
- Responsive layout for narrow screens
- Keyboard-friendly form controls and focus states

## Tech Stack

- React 19
- Vite
- JavaScript
- Vitest
- Testing Library
- Oxlint

## Project Structure

```text
week7/
├── index.html
├── package.json
├── vite.config.js
├── public/
├── src/
│   ├── App.css
│   ├── App.jsx
│   ├── App.test.jsx
│   ├── index.css
│   ├── main.jsx
│   ├── components/
│   │   ├── FilterBar.jsx
│   │   ├── Stats.jsx
│   │   ├── TagFilter.jsx
│   │   ├── TodoInput.jsx
│   │   ├── TodoItem.jsx
│   │   └── TodoList.jsx
│   ├── domain/
│   │   ├── filters.js
│   │   ├── persistence.js
│   │   ├── todo.js
│   │   └── *.test.js
│   ├── state/
│   │   ├── todoReducer.js
│   │   ├── useTodos.js
│   │   └── *.test.js
│   └── test/
│       └── setup.js
├── dist/
├── coverage/
├── README.md
└── package-lock.json
```

## Application Architecture

The project follows a layered pattern:

- src/components: reusable UI elements such as task inputs, lists, filters, and stats
- src/state: reducer and hook wiring for app state management
- src/domain: pure logic for task creation, filtering, sorting, and persistence
- src/test: shared test setup and app-level test coverage

This keeps UI behavior simple while preserving business logic that is easy to test and extend.

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install dependencies

```bash
npm install
```

### Start the app locally

```bash
npm run dev
```

### Production build

```bash
npm run build
```

### Run tests

```bash
npm test
```

### Run coverage

```bash
npm run test:coverage
```

### Lint the project

```bash
npm run lint
```

## Notes

- State is persisted with localStorage using a debounced save pattern.
- Filtering is implemented as composable predicate functions in the domain layer.
- Sorting is available by priority or due date for better planning workflows.
- The app includes responsive styling and focus states for keyboard accessibility.

## License

This project is intended for learning and demonstration purposes.
