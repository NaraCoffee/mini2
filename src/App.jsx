import Header from "./component/Header"
import TodoEditor from "./component/TodoEditor"
import TodoList from "./component/TodoList"
import './App.css'
import { TodoProvider, useTodoStore } from "./context/todo/TodoContext"

function TodoApp() {
  const { todos, createTodo, updateTodo, deleteTodo } = useTodoStore()

  return (
    <div className="App">
      <Header />
      <TodoEditor onCreate={createTodo} />
      <TodoList todos={todos} onUpdate={updateTodo} onDelete={deleteTodo} />
    </div>
  )
}

function App() {
  return (
    <TodoProvider>
      <TodoApp />
    </TodoProvider>
  )
}

export default App
