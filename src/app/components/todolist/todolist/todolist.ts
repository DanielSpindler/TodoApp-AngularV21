import {Component, effect, inject, signal} from '@angular/core';
import {TodoInterface} from '../../../app';
import {TodoTag} from '../todo-tag/todo-tag';
import {LocalStorageService} from '../../../local-storage';
import {FormsModule} from '@angular/forms';
import {TodoService} from '../todo.service';

@Component({
  selector: 'app-todolist',
  imports: [TodoTag, FormsModule],
  templateUrl: './todolist.html',
})
export class Todolist {
  protected readonly console = console;
  todoService = inject(TodoService);

  showModal = signal(false);

  storage = inject(LocalStorageService);
  todos = signal(this.todoService.loadTodos());


  constructor() {
    effect(() => {
      this.todoService.saveTodos(this.todos());
    });
  }


  handleModal() {
    this.showModal.set(!this.showModal());
  }


  addTodo(titleInput: HTMLInputElement, descInput: HTMLInputElement, deadlineInput: HTMLInputElement) {
    const newTodo = {
      title: titleInput.value,
      description: descInput.value,
      status: false,
      deadline: deadlineInput.value
    };

    this.todos.update(list => [...list, newTodo]);

    titleInput.value = '';
    descInput.value = '';
    deadlineInput.value = '';

    this.handleModal();
  }

}
