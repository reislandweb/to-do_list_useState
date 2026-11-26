import { useState } from "react"
import "./TodoForm.css"

const TodoForm = (props) => {
  const [title, setTitle] = useState("")

  const handleChange = (e) => {
    setTitle(e.target.value)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (title.trim() === "") {
      return
    }

    const newTodo = {
      title: title
    }

    props.addTodo(newTodo)
    setTitle("")
  }

  return (
    <div className="todo-form-container">
      <form className="todo-form" onSubmit={handleSubmit}>
        <label className="todo-label" htmlFor="title">
          Título
        </label>
        <div className="todo-input-group">
          <input
            className="todo-input"
            id="title"
            type="text"
            value={title}
            onChange={handleChange}
            placeholder="Escribe una tarea..."
          />
          <button className="btn btn-add" type="submit">
            ADD
          </button>
        </div>
      </form>

      <div className="todo-actions">
        <button
          className="btn btn-reset"
          type="button"
          onClick={props.resetTodos}
        >
          Reset
        </button>

        <button
          className="btn btn-clear"
          type="button"
          onClick={props.clearTodos}
        >
          Clear
        </button>
      </div>
    </div>
  )
}

export default TodoForm
