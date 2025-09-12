import { Component, signal } from '@angular/core';
import { Dashboard } from "./components/dashboard/dashboard";


@Component({
  selector: 'app-root',
  imports: [Dashboard],
  templateUrl: './app.html',
  styles: [],
})
export class App {
  protected readonly title = signal('expenseTrackerFrontEnd');
}
