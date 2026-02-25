import { Injectable, WritableSignal, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { LocalStorageService } from '../../local-storage.service';

export interface TodoInterface {
  id: number;
  title: string;
  description: string;
  status: boolean;
  deadline: string;
}

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  router = inject(Router);

  private storage = inject(LocalStorageService);
  private STORAGE_KEY = 'todos';

  private todos: WritableSignal<TodoInterface[]> = signal(this.loadTodos());

  readonly todosExposed = this.todos.asReadonly();

  loadTodos(): TodoInterface[] {
    try {
      const stored = this.storage.load(this.STORAGE_KEY);
      if (!stored) return [];
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error('Failed to load todos:', error);
      return [];
    }
  }

  addTodo(todo: TodoInterface) {
    if (this.todos().some(t => t.id === todo.id)) {
      console.warn(`addTodo: todo with id ${todo.id} already exists`);
      return;
    }
    this.todos.update(list => [...list, todo]);
    this.saveTodos(this.todos());
  }

  saveTodos(todos: TodoInterface[]) {
    try {
      this.storage.save(this.STORAGE_KEY, JSON.stringify(todos));
    } catch (error) {
      console.error('Failed to save todos:', error);
    }
  }

  updateStatus(id: number) {
    const exists = this.todos().some(todo => todo.id === id);
    if (!exists) {
      console.warn(`updateStatus: no todo found with id ${id}`);
      return;
    }
    this.todos.update(list =>
      list.map(todo =>
        todo.id === id ? { ...todo, status: true } : todo
      )
    );
    this.saveTodos(this.todos());
  }

  deleteTodo(id: number) {
    const exists = this.todos().some(todo => todo.id === id);
    if (!exists) {
      console.warn(`deleteTodo: no todo found with id ${id}`);
      return;
    }
    this.todos.update(list => list.filter(todo => todo.id !== id));
    this.saveTodos(this.todos());
    this.router.navigateByUrl('/todos');
  }
}