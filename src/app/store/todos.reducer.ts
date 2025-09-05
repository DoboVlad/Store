import { createReducer, on } from "@ngrx/store";
import { Todo } from "../model/todo";
import { addTodo } from "./todos.actions";

const TODOS: Todo[] = [
    { id: '1', title: 'Learn Angular', completed: false },
    { id: '2', title: 'Learn NgRx', completed: false },
    { id: '3', title: 'Build an app', completed: false }
];
    
export const todosReducer = createReducer(
    TODOS,
    on(addTodo, (state, { title }) => {
        const newTodo: Todo = {
            id: (state.length + 1).toString(),
            title,
            completed: false
        };
        console.log('Adding todo:', newTodo);
        return [...state, newTodo];
    })
)