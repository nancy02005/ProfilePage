import { useState } from 'react';

const PRIORITY_LABELS = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

export default function TodoItem({ todo, index, onToggle, onRemove, onEditText }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  function commitEdit() {
    setEditing(false);
    if (draft.trim() && draft.trim() !== todo.text) onEditText(draft);
    else setDraft(todo.text);
  }

  const dueDateLabel = todo.dueDate
    ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(
        new Date(`${todo.dueDate}T00:00:00`),
      )
    : null;

  return (
    <li className={`todo-item${todo.completed ? ' todo-item--done' : ''}`}>
      <span className="todo-item__index" aria-hidden="true">
        {index + 1}
      </span>

      <input
        type="checkbox"
        className="todo-item__checkbox"
        checked={todo.completed}
        onChange={onToggle}
        aria-label={`Mark "${todo.text}" ${todo.completed ? 'active' : 'complete'}`}
      />

      {editing ? (
        <input
          className="todo-item__edit"
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commitEdit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commitEdit();
            if (e.key === 'Escape') {
              setDraft(todo.text);
              setEditing(false);
            }
          }}
        />
      ) : (
        <span className="todo-item__text" onDoubleClick={() => setEditing(true)}>
          {todo.text}
        </span>
      )}

      {todo.priority && (
        <span className={`todo-item__priority todo-item__priority--${todo.priority}`}>
          {PRIORITY_LABELS[todo.priority]}
        </span>
      )}

      {todo.dueDate && <span className="todo-item__due">Due {dueDateLabel}</span>}

      {todo.tags.length > 0 && (
        <span className="todo-item__tags">
          {todo.tags.map((tag) => (
            <span key={tag} className="tag-chip">
              {tag}
            </span>
          ))}
        </span>
      )}

      <button
        type="button"
        className="todo-item__remove"
        onClick={onRemove}
        aria-label={`Delete "${todo.text}"`}
      >
        ×
      </button>
    </li>
  );
}
