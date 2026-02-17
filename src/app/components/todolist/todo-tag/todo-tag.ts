import {Component, input} from '@angular/core';
import {TodoInterface} from '../../../app';
import {NgClass} from '@angular/common';

@Component({
  selector: 'app-todo-tag',
  imports: [
    NgClass
  ],
  templateUrl: './todo-tag.html',
})
export class TodoTag {
todo = input<TodoInterface>()
}
