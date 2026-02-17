import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

export interface TodoInterface {
  title: string;
  description: string;
  status: boolean;
  deadline: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
})
export class App {

}
