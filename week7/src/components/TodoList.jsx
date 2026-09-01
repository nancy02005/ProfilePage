import TodoItem from './TodoItem.jsx';

export default function TodoList({ todos, dispatch, actions }) {
  if (todos.length === 0) {
    return (
      <p className="todo-list__empty">
        Nothing here — the array is empty. Add a task or clear a filter.
      </p>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          index={index}
          onToggle={() => dispatch(actions.toggleTodo(todo.id))}
          onRemove={() => dispatch(actions.removeTodo(todo.id))}
          onEditText={(text) => dispatch(actions.editText(todo.id, text))}
        />
      ))}
    </ul>
  );
}
