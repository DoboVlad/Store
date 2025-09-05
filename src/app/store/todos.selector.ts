import { createSelector } from "@ngrx/store";
import { Todo } from "../model/todo";

export const selectTodos = createSelector(
  (state: { todos: Todo[] }) => state.todos,
  (todos) => todos
);