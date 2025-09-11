import { Component, inject, OnInit, signal } from '@angular/core';
import { ExpenseService } from '../../services/expense-service';
import { ExpenseItemBar } from "../expense-item-bar/expense-item-bar";

@Component({
  selector: 'app-dashboard',
  imports: [ExpenseItemBar],
  templateUrl: './dashboard.html',
  styles: ``
})
export class Dashboard implements OnInit {
  dashboardTitle = signal("This is the Dashboard !");

  expenseService = inject(ExpenseService);
  ngOnInit(): void {
    console.log(this.expenseService.expenseItems);
  }
}
