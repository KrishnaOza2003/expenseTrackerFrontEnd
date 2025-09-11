import { Component, signal } from '@angular/core';
import { ExpenseItemBar } from "../expense-item-bar/expense-item-bar";

@Component({
  selector: 'app-dashboard',
  imports: [ExpenseItemBar],
  templateUrl: './dashboard.html',
  styles: ``
})
export class Dashboard {
  dashboardTitle = signal("This is the Dashboard !");
}
