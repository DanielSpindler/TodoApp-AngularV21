import { Component, effect, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../todo.service';
import { TodoTag } from '../todo-tag/todo-tag';
import { AddTodo } from "../add-todo/add-todo";

@Component({
  selector: 'app-todolist',
  imports: [TodoTag, FormsModule, AddTodo],
  templateUrl: './todolist.html',
})
export class Todolist {
  todoService = inject(TodoService);
  todos = this.todoService.todosExposed;

  constructor() {
    effect(() => {
      this.todoService.saveTodos(this.todos());
    });
  }
}
