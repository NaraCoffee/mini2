export type Todo = {
  id: number;
  isDone: boolean;
  content: string;
  date: number;
}

export type TodoUpdate = Partial<Omit<Todo, "id">>
