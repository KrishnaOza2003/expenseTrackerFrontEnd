import { Component, inject, OnInit, signal } from '@angular/core';
import { ExpenseService } from '../../services/expense-service';
import { ExpenseItemBar } from "../expense-item-bar/expense-item-bar";
import { ExpenseItem } from '../../model/expense.type';

@Component({
  selector: 'app-dashboard',
  imports: [ExpenseItemBar],
  templateUrl: './dashboard.html',
  styles: ``
})
export class Dashboard implements OnInit {
  dashboardTitle = signal("This is the Dashboard !");

  expenseService = inject(ExpenseService);
  expenseItems = signal<Array<ExpenseItem>>([]);

  ngOnInit(): void {
    console.log(this.expenseService.expenseItems);
    this.expenseItems.set(this.expenseService.expenseItems);
  }
}
