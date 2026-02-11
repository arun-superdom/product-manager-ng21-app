import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/components/header/header';
import { Footer } from './shared/components/footer/footer';

// Decorator
@Component({
  selector: 'app-root', // must. component is exposed in selector
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html', // html
  styleUrl: './app.css', // css (optional)
})
export class App {
  protected readonly title = signal('product-manager-ng-app');
}
