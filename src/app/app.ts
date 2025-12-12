import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Pagenotfound } from './pagenotfound/pagenotfound';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  //template : "<marquee><h1 >Hello Angular!</h1></marquee>",
  //styles: 'h1 {color: red;font-size: 100px;}'

  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('Angular my-firstapp');
}
