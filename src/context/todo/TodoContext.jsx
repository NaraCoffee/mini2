import React, { createContext, useContext, useEffect, useReducer, useRef } from "react"
import { ACTIONS } from "./actions"
import { mockData } from "./mockData"
import { todoReducer } from "./reducer"
import { loadTodos, saveTodos } from "./storage"
import { createTodoActions } from "./useTodoAction"

const todoContext = createContext()

export const TodoProvider = ({ children }) => {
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
        <todoContext.Provider value={{ todos, ...actions }}>
            {children}
        </todoContext.Provider>
    )
}

export const useTodoStore = () => {
    const v = useContext(todoContext)
    if (!v) throw new Error('useTodoStore must be used within TodoProvider')

    return v
}
