import TodoItem from "../TodoItem"
import "./TodoList.css"

const TodoList = (props) => {
  return (
    <div className="todo-list">
      {props.todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={props.deleteTodo}
        />
      ))}
    </div>
  )
}

export default TodoList
