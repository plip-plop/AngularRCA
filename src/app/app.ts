import { Component } from '@angular/core';
import { APP_TITLE } from './app.token';
import { Menu } from './components/menu/menu';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [Menu, RouterOutlet],
  selector: 'app-plop',
  styleUrl: './app.css',
  templateUrl: './app.html',
  providers: [{ provide: APP_TITLE, useValue: 'HelloWorld' }],
})
export class App {}
