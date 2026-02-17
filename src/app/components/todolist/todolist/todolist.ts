import {Component, effect, inject, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {TodoService} from '../todo.service';
import {TodoTag} from '../todo-tag/todo-tag';

@Component({
  selector: 'app-todolist',
  imports: [TodoTag, FormsModule],
  templateUrl: './todolist.html',
})
export class Todolist {
  todoService = inject(TodoService);

  showModal = signal(false);

  todos = signal(this.todoService.loadTodos());

  newTodo = {title: '', description: '', deadline: ''};

  constructor() {
    effect(() => {
      this.todoService.saveTodos(this.todos());
    });
  }


  handleModal() {
    this.showModal.set(!this.showModal());
  }

  addTodo() {
    const todo = {
      id: Date.now(),
      title: this.newTodo.title,
      description: this.newTodo.description,
      status: false,
      deadline: this.newTodo.deadline
    };

    this.todos.update(list => [...list, todo]);

    this.newTodo = {title: '', description: '', deadline: ''};

    this.handleModal();
  }
}
