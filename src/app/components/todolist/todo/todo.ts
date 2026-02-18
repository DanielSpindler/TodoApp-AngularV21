import {Component, computed, effect, inject, signal} from '@angular/core';
import {NgClass} from '@angular/common';
import {ActivatedRoute, Router} from '@angular/router';
import {TodoInterface, TodoService} from '../todo.service';

@Component({
  selector: 'app-todo',
  imports: [NgClass],
  templateUrl: './todo.html',
})
export class Todo {
  router = inject(Router);
  route = inject(ActivatedRoute);
  todoService = inject(TodoService);

  todos = signal<TodoInterface[]>(this.todoService.loadTodos());

  todo = computed(() => {
    const id = parseInt(this.route.snapshot.params['id']);
    return this.todos().find(todo => todo.id === id);
  });

  constructor() {
    effect(() => {
      this.todoService.saveTodos(this.todos());
    });
  }

  delete(id: number) {
    this.todos.update(list => list.filter(todo => todo.id !== id));
    this.todoService.saveTodos(this.todos());  // Make saveTodos public
    this.router.navigateByUrl('/todos');
  }

  statusUpdate(id: number) {


  }
}
