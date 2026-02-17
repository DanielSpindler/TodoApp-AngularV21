import {Injectable, inject} from '@angular/core';
import { LocalStorageService } from '../../local-storage';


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
  private storage = inject(LocalStorageService);
  private STORAGE_KEY = 'todos';

  loadTodos() {
      const stored = this.storage.load(this.STORAGE_KEY);
      if (!stored) return [];

      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
  }

  saveTodos(todos: TodoInterface[]) {
    this.storage.save(this.STORAGE_KEY, JSON.stringify(todos));
  }
}
