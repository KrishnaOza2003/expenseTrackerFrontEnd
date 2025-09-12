import { Component, input, output, signal } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { ExpenseItem } from '../../model/expense.type';

@Component({
  selector: 'app-expense-item-bar',
  imports: [MatIcon],
  templateUrl: './expense-item-bar.html',
  styles: ``
})
export class ExpenseItemBar {
  
  item = input<ExpenseItem>();

  edit = output<ExpenseItem>();
  delete = output<string>();
  
}
