import { Component, inject, OnInit, signal } from '@angular/core';
import { ExpenseService } from '../../services/expense-service';
import { ExpenseItemBar } from "../expense-item-bar/expense-item-bar";
import { ExpenseItem } from '../../model/expense.type';
import { catchError } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { ExpenseDialog } from '../expense-dialog/expense-dialog';
import { Header } from "../header/header";
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ExpenseItemBar, Header],
  templateUrl: './dashboard.html',
  styles: ``
})
export class Dashboard implements OnInit {

  toastr = inject(ToastrService);

  dashboardTitle = signal("This is the Dashboard !");

  expenseService = inject(ExpenseService);
  expenseItems = signal<Array<ExpenseItem>>([]);

  dialog = inject(MatDialog);

  ngOnInit(): void {
    this.loadExpenses();
  }

  loadExpenses() {
    this.expenseService
      .getAll()
      .pipe(catchError((error) => { console.log(error); throw error; }))
      .subscribe((items) => this.expenseItems.set(items));
  }

  onDeleteExpense(id: string) {
    this.expenseService.delete(id).subscribe(() => {
      this.expenseItems.set(this.expenseItems().filter(e => e.id !== id));
    });
    this.toastr.success("Success", "Entry Deleted Successfully !");
  }

  onEditExpense(expense: ExpenseItem) {
    console.log("Editing:", expense);

    const dialogRef = this.dialog.open(ExpenseDialog, {
      width: '800px',

      data: {
        isEdit: true,
        expense: { ...expense }   // 👈 wrap in `expense` key
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.expenseService.update(expense.id!, result).subscribe(updated => {
          this.expenseItems.set(
            this.expenseItems().map(e => e.id === updated.id ? updated : e)
          );
        });

        this.toastr.success("Success", "Entry Updated Successfully !");
      }
      else {
        this.toastr.error('Something went wrong!', 'Error!');
      }
    });
  }

  // dashboard.ts
  onAddExpense() {
    const newId =
      this.expenseItems().length > 0
        ? Math.max(...this.expenseItems().map(e => +e.id)) + 1
        : 1;

    const dialogRef = this.dialog.open(ExpenseDialog, {
      width: '800px',

      data: {
        id: newId.toString(),
        title: '',
        category: '',
        amount: 0,
        date: new Date(),
        isEdit: false
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        result.id = newId.toString();
        this.expenseService.create(result).subscribe(saved => {
          this.expenseItems.set([...this.expenseItems(), saved]);
        });

        this.toastr.success("Success", "Entry Updated Successfully !");
      }
      else {
        this.toastr.error('Something went wrong!', 'Error!');
      }
    });
  }



}
