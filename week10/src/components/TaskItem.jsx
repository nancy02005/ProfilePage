import { memo } from 'react'
import { STATUSES } from '../utils/constants.js'
import { formatDate, isOverdue } from '../utils/dates.js'

// memo() skips re-rendering when props are unchanged. That only works because
// App passes stable (useCallback) handlers instead of new inline functions.
function TaskItem({ task, today, onStatusChange, onEdit, onDelete }) {
  const overdue = isOverdue(task, today)
  const done = task.status === 'done'

  return (
    <li className={`task task--${task.priority}${done ? ' task--done' : ''}`}>
      <input
        type="checkbox"
        className="task__check"
        checked={done}
        onChange={(e) => onStatusChange(task.id, e.target.checked ? 'done' : 'todo')}
        aria-label={`Mark "${task.title}" as ${done ? 'not done' : 'done'}`}
      />

      <div className="task__body">
        <div className="task__top">
          <h3 className="task__title">{task.title}</h3>
          <span className={`badge badge--${task.priority}`}>{task.priority}</span>
          {overdue && <span className="badge badge--overdue">Overdue</span>}
        </div>

        {task.description && <p className="task__desc">{task.description}</p>}

        <p className="task__meta">
          <span>{formatDate(task.dueDate)}</span>
          {task.estimate !== null && <span>{task.estimate}h</span>}
          {task.remind && <span>Reminder on</span>}
        </p>

        {task.tags.length > 0 && (
          <ul className="tags" aria-label="Tags">
            {task.tags.map((tag) => (
              <li key={tag} className="tag">
                #{tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="task__actions">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          aria-label={`Status of "${task.title}"`}
        >
          {STATUSES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
        <button type="button" className="btn btn--small" onClick={() => onEdit(task.id)}>
          Edit
        </button>
        <button type="button" className="btn btn--small btn--danger" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </li>
  )
}

export default memo(TaskItem)
