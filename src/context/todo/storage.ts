import type { Todo } from "../../type"

const LS_KEY = "todo-context-v1"

export const loadTodos = (): Todo[] | null => {
  try {
    const saved = JSON.parse(localStorage.getItem(LS_KEY) || "null")
    return Array.isArray(saved) ? saved : null
  } catch {
    return null
  }
}

export const saveTodos = (todos: Todo[]): void => {
  localStorage.setItem(LS_KEY, JSON.stringify(todos))
}
