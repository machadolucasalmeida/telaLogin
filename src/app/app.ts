import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TelaLogin } from "./tela-login/tela-login";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TelaLogin],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('telaLogin');
}
