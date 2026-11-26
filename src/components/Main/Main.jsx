import { useState } from "react"
import dataList from "../../assets/data.json"
import TodoForm from "./TodoForm/"
import TodoList from "./TodoList/"
import "./Main.css"

const Main = () => {
  const [todos, setTodos] = useState(dataList)

  const addTodo = (newTodo) => {
    setTodos([...todos, newTodo])
  }

  const deleteTodo = (id) => {
    const filteredTodos = todos.filter((todo) => todo.id !== id)
    setTodos(filteredTodos)
  }

  const resetTodos = () => {
    setTodos(dataList)
  }

  const clearTodos = () => {
    setTodos([])
  }

  return (
    <main className="main-container">
      <section className="main-content">
        <TodoForm
          addTodo={addTodo}
          resetTodos={resetTodos}
          clearTodos={clearTodos}
        />
        <TodoList todos={todos} deleteTodo={deleteTodo} />
      </section>
    </main>
  )
}

export default Main
