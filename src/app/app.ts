import { Component } from '@angular/core';
import { TodosList } from './todos-list/todos-list';

@Component({
  selector: 'app-root',
  imports: [TodosList],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'store-todo';
}
