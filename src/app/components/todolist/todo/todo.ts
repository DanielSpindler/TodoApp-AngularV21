import {Component, computed, effect, inject, signal} from '@angular/core';
import {NgClass} from '@angular/common';
import {ActivatedRoute} from '@angular/router';
import {TodoService} from '../todo.service';
import {TodoInterface} from '../../../app';

@Component({
  selector: 'app-todo',
  imports: [NgClass],
  templateUrl: './todo.html',
})
export class Todo {
  route = inject(ActivatedRoute);
  todoService = inject(TodoService);
  todos: TodoInterface[] = this.todoService.loadTodos();

  todoIndex = parseInt(this.route.snapshot.params['id']);
  todo = signal(this.todos[this.todoIndex]);

  constructor() {
    effect(() => {
      this.todoService.saveTodos(this.todos);
    });
  }
}
