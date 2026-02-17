import { Routes } from '@angular/router';
import {Todo} from './components/todolist/todo/todo';
import {Todolist} from './components/todolist/todolist/todolist';

export const routes: Routes = [
  {path:  'todo/:id', component: Todo},
  {path:  'todos', component: Todolist}
];
