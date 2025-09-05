import { Component } from '@angular/core';
import {
  MatButtonToggle,
  MatButtonToggleGroup,
} from '@angular/material/button-toggle';
import { MatIcon } from '@angular/material/icon';
import {
  MatFormField,
  MatInput,
  MatLabel,
  MatSuffix,
} from '@angular/material/input';
import { MatListOption, MatSelectionList } from '@angular/material/list';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { Todo } from '../model/todo';
import { Store } from '@ngrx/store';
import { AsyncPipe } from '@angular/common';
import { selectTodos } from '../store/todos.selector';
import { addTodo } from '../store/todos.actions';

@Component({
  selector: 'app-todos-list',
  imports: [
    MatInput,
    MatIcon,
    MatFormField,
    MatSuffix,
    MatLabel,
    MatButtonToggleGroup,
    MatButtonToggle,
    MatSelectionList,
    MatListOption,
    FormsModule,
    AsyncPipe
  ],
  templateUrl: './todos-list.html',
  styleUrl: './todos-list.scss',
})
export class TodosList {
  todos$!: Observable<Todo[]>;

  constructor(private store: Store<{ todos: Todo[] }>) {
    this.todos$ = store.select(selectTodos);
  }

  addTodo(title: string) {
    this.store.dispatch(addTodo({ title }));
  }
}
