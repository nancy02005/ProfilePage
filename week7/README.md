# Todo Ledger

A React + Vite todo application for managing daily tasks with filtering, tagging, and local persistence. The app is built around a reducer-driven state model and keeps data in browser storage so tasks remain available after refreshes.

## Features

- Add new tasks with custom tags
- Mark tasks as complete or active
- Filter by status: all, active, or completed
- Search tasks by text
- Filter tasks by tag
- Clear completed tasks
- View summary counts for total, active, and completed items
- Persist application state in localStorage
- Maintain a clean, testable architecture with domain, state, and UI layers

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
│   ├── assets/
│   ├── components/
│   │   ├── FilterBar.jsx
│   │   ├── Stats.jsx
│   │   ├── TagFilter.jsx
│   │   ├── TodoInput.jsx
│   │   ├── TodoItem.jsx
│   │   └── TodoList.jsx
│   ├── domain/
│   │   ├── filters.js
│   │   ├── filters.test.js
│   │   ├── persistence.js
│   │   ├── persistence.test.js
│   │   ├── todo.js
│   │   └── todo.test.js
│   ├── state/
│   │   ├── todoReducer.js
│   │   ├── todoReducer.test.js
│   │   └── useTodos.js
│   └── test/
│       └── setup.js
├── coverage/
│   └── coverage-summary.json
└── README.md
```

## Application Architecture

The project follows a simple layered approach:

- src/components: reusable UI building blocks
- src/state: reducer and custom hooks for application state
- src/domain: pure logic for todo operations, filtering, and persistence
- src/test: shared testing setup

This structure keeps business logic separate from the UI and makes the app easier to test and extend.

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js 18 or later
- npm

### Installation

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

This starts the Vite development server and serves the app locally in the browser.

### Production build

```bash
npm run build
```

### Run tests

```bash
npm test
```

### Run tests with coverage

```bash
npm run test:coverage
```

### Lint the project

```bash
npm run lint
```

## Notes

- The app stores todo state in localStorage using a debounced save pattern.
- Filter logic is implemented as small composable predicates in the domain layer.
- Reducer-based state updates keep the application predictable and easier to reason about.

## License

This project is provided for learning and demonstration purposes.
