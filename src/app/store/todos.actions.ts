import { createAction, props } from "@ngrx/store";

export const addTodo = createAction(
  "[Todos] Add Todo",
  props<{ title: string }>()
);