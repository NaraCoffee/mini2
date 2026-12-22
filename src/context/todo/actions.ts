import type { Todo, TodoUpdate } from '../../type'

export const ACTIONS = {
  INIT: "INIT",
  CREATE: "CREATE",
  TOGGLE: "TOGGLE",
  UPDATE: "UPDATE",
  DELETE: "DELETE"
} as const

export type TodoAction =
  | { type: "INIT"; todos: Todo[] }
  | { type: "CREATE"; todo: Todo }
  | { type: "TOGGLE"; id: number }
  | { type: "UPDATE"; targetId: number; updates: TodoUpdate }
  | { type: "DELETE"; id: number }
