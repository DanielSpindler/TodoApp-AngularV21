import { Injectable, inject } from '@angular/core';
import { LocalStorageService } from '../../local-storage';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private storage = inject(LocalStorageService);
  private STORAGE_KEY = 'todos';

  loadTodos() {
    try {
      const stored = this.storage.load(this.STORAGE_KEY);
      if (!stored) return [];

      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error('Error loading todos:', error);
      this.storage.remove(this.STORAGE_KEY);
      return [];
    }
  }

  saveTodos(todos: any[]) {
    this.storage.save(this.STORAGE_KEY, JSON.stringify(todos));
  }

  deleteTodo(id: number) {
    // @ts-ignore
    this.todos.update(list => list.filter((_, i:number) => i !== id));
  }
}
