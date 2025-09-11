import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./components/header/header";
import { Dashboard } from "./components/dashboard/dashboard";

@Component({
  selector: 'app-root',
  imports: [Header, Dashboard],
  templateUrl: './app.html',
  styles: [],
})
export class App {
  protected readonly title = signal('expenseTrackerFrontEnd');
}
