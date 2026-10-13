import TaskItem from './TaskItem.jsx'

export default function TaskList({ tasks, totalCount, today, onStatusChange, onEdit, onDelete }) {
  if (tasks.length === 0) {
    return (
      <p className="empty" role="status">
        {totalCount === 0
          ? 'No tasks yet. Add your first task using the form.'
          : 'No tasks match the current filters.'}
      </p>
    )
  }

  return (
    <ul className="task-list" aria-label="Tasks">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          today={today}
          onStatusChange={onStatusChange}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
