import type { Dispatch, RefObject } from 'react'
import type { TodoUpdate } from '../../type'
import { ACTIONS, type TodoAction } from './actions'

export type TodoActions = {
  createTodo: (content: string) => void;
  toggleTodo: (id: number) => void;
  updateTodo: (targetId: number, updates: TodoUpdate) => void;
  deleteTodo: (id: number) => void;
}

export const createTodoActions = (
  dispatch: Dispatch<TodoAction>,
  idRef: RefObject<number>
): TodoActions => {
  return {
    createTodo: (content) => {
      const text = (content ?? "").trim()
      if (!text) return
      const todo = {
        id: idRef.current++,
        isDone: false,
        content: text,
        date: new Date().getTime()
      }
      dispatch({ type: ACTIONS.CREATE, todo })
    },
    toggleTodo: (id) => dispatch({ type: ACTIONS.TOGGLE, id }),
    updateTodo: (targetId, updates) => {
      dispatch({
        type: ACTIONS.UPDATE,
        targetId,
        updates
      })
    },
    deleteTodo: (id) => dispatch({ type: ACTIONS.DELETE, id })
  }
}
