import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Ch1User } from './ch1-user/ch1-user';
import {Ch2DataBinding} from './ch2-data-binding/ch2-data-binding';

@Component({
  // imports: [RouterOutlet, Ch1User],
  // imports: [Ch1User],
  imports : [Ch2DataBinding],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Angular_Tutorial');
}
