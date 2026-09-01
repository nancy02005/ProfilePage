import { useState } from 'react';

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('');
  const [tagsText, setTagsText] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('medium');

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    const tags = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    onAdd(text, tags, { dueDate, priority });
    setText('');
    setTagsText('');
    setDueDate('');
    setPriority('medium');
  }

  return (
    <form className="todo-input" onSubmit={handleSubmit}>
      <div className="todo-input__field todo-input__field--text">
        <label htmlFor="todo-text" className="todo-input__label">
          Task
        </label>
        <input
          id="todo-text"
          className="todo-input__text"
          type="text"
          placeholder="Add a task…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="New task text"
        />
      </div>

      <div className="todo-input__field todo-input__field--tags">
        <label htmlFor="todo-tags" className="todo-input__label">
          Tags
        </label>
        <input
          id="todo-tags"
          className="todo-input__tags"
          type="text"
          placeholder="tags..."
          value={tagsText}
          onChange={(e) => setTagsText(e.target.value)}
          aria-label="New task tags"
        />
      </div>

      <div className="todo-input__field todo-input__field--due">
        <label htmlFor="todo-due" className="todo-input__label">
          Due date
        </label>
        <input
          id="todo-due"
          className="todo-input__due-date"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          aria-label="Due date"
        />
      </div>

      <div className="todo-input__field todo-input__field--priority">
        <label htmlFor="todo-priority" className="todo-input__label">
          Priority
        </label>
        <select
          id="todo-priority"
          className="todo-input__priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          aria-label="Priority"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <button type="submit" className="todo-input__submit" disabled={!text.trim()}>
        Add
      </button>
    </form>
  );
}
