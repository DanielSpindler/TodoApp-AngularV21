import { Component, inject, signal } from '@angular/core';
import { TodoService } from '../todo.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-todo',
  imports: [FormsModule],
  templateUrl: './add-todo.html',
})
export class AddTodo {
  todoService = inject(TodoService);
  showModal = signal(false);


  handleModal() {
    this.showModal.set(!this.showModal());
  }

  newTodo = { title: '', description: '', deadline: '' };


  addTodo() {
    const todo = {
      id: Date.now(),
      title: this.newTodo.title,
      description: this.newTodo.description,
      status: false,
      deadline: this.newTodo.deadline
    };

    this.todoService.addTodo(todo);

    this.newTodo = { title: '', description: '', deadline: '' };

    this.handleModal();
  }
}
