import "./TodoItem.css"

const TodoItem = (props) => {
  return (
    <div className="todo-item">
      <h2 className="todo-item-title">{props.todo.title}</h2>
      <button
        className="btn-delete"
        type="button"
        onClick={() => props.deleteTodo(props.todo.id)}
      >
        Borrar
      </button>
    </div>
  )
}

export default TodoItem
