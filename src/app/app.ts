import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template : "<h1 >Hello Angular!</h1>",
  styles: 'h1 {color: red;font-size: 100px;}'

  //templateUrl: './app.html',
  //styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Angular my-firstapp');
}
