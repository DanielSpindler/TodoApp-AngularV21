import {Component, inject, input} from '@angular/core';
import {NgClass} from '@angular/common';
import {TodoInterface} from '../todo.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-todo-tag',
  imports: [
    NgClass
  ],
  templateUrl: './todo-tag.html',
})
export class TodoTag {
  router = inject(Router);

  todo = input<TodoInterface>()
  protected readonly console = console;
}
