import { Component, computed, effect, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TodoService } from '../todo.service';


@Component({
  selector: 'app-todo',
  imports: [NgClass],
  templateUrl: './todo.html',
})
export class Todo {
  router = inject(Router);
  route = inject(ActivatedRoute);
  todoService = inject(TodoService);
  todos = this.todoService.todosExposed;

  constructor() {
    effect(() => {
      this.todoService.saveTodos(this.todos());
    });
  }

  todo = computed(() => {
    const id = parseInt(this.route.snapshot.params['id']);
    return this.todos().find(todo => todo.id === id);
  });
}
