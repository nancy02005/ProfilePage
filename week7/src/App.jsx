import { useTodos } from './state/useTodos.js';
import { actions } from './state/todoReducer.js';
import TodoInput from './components/TodoInput.jsx';
import TodoList from './components/TodoList.jsx';
import FilterBar from './components/FilterBar.jsx';
import TagFilter from './components/TagFilter.jsx';
import Stats from './components/Stats.jsx';
import './App.css';

export default function App() {
  const { state, dispatch, visibleTodos, allTags, counts } = useTodos();

  return (
    <div className="app">
      <header className="app__header">
        {/* <span className="app__eyebrow">const todos = []</span> */}
        <h1 className="app__title">ToDo Buddy</h1>
        <p className="app__subtitle">
          An array of tasks, filtered through composed predicates, indexed with a Map.
        </p>
      </header>

      <main className="ledger">
        <TodoInput onAdd={(text, tags, options) => dispatch(actions.addTodo(text, tags, options))} />

        <FilterBar
          status={state.filter.status}
          search={state.filter.search}
          sortBy={state.filter.sortBy}
          counts={{ all: counts.total, active: counts.active, completed: counts.completed }}
          onStatusChange={(status) => dispatch(actions.setStatus(status))}
          onSearchChange={(search) => dispatch(actions.setSearch(search))}
          onSortChange={(sortBy) => dispatch(actions.setSort(sortBy))}
        />

        <TagFilter
          allTags={allTags}
          selectedTags={state.filter.tags}
          onToggleTag={(tag) => dispatch(actions.toggleTagFilter(tag))}
        />

        <TodoList todos={visibleTodos} dispatch={dispatch} actions={actions} />

        <Stats
          counts={counts}
          onToggleAll={(completed) => dispatch(actions.toggleAll(completed))}
          onClearCompleted={() => dispatch(actions.clearCompleted())}
        />
      </main>
    </div>
  );
}
