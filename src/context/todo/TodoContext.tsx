import { createContext, useContext, useEffect, useReducer, useRef, type ReactNode } from 'react'
import type { Todo } from '../../type'
import { ACTIONS } from './actions'
import { mockData } from './mockData'
import { todoReducer } from './reducer'
import { loadTodos, saveTodos } from './storage'
import { createTodoActions, type TodoActions } from './useTodoAction'

type TodoStore = { todos: Todo[] } & TodoActions
const TodoContext = createContext<TodoStore | null>(null)

export const TodoProvider = ({ children }: { children: ReactNode }) => {
  const [todos, dispatch] = useReducer(todoReducer, [])
  const idRef = useRef(5)
  const isInitRef = useRef(false)

  useEffect(() => {
    const saved = loadTodos()
    const initial = saved && saved.length > 0 ? saved : mockData

    dispatch({
      type: ACTIONS.INIT,
      todos: initial
    })

    const maxId = initial.reduce((max, t) => Math.max(max, t.id), -1)
    idRef.current = maxId + 1
    isInitRef.current = true
  }, [])

  useEffect(() => {
    if (!isInitRef.current) return
    saveTodos(todos)
  }, [todos])

  const actions = createTodoActions(dispatch, idRef)

  return (
    <TodoContext.Provider value={{ todos, ...actions }}>
      {children}
    </TodoContext.Provider>
  )
}

export const useTodoStore = () => {
  const v = useContext(TodoContext)
  if (!v) throw new Error('useTodoStore must be used within TodoProvider')

  return v
}
