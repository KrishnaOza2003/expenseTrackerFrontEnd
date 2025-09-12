import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogClose } from '@angular/material/dialog';
import { ExpenseItem } from '../../model/expense.type';
import { MatFormField } from "@angular/material/form-field"
import { MatInputModule } from "@angular/material/input";
import { FormsModule } from "@angular/forms"

@Component({
  selector: 'app-expense-dialog',
  templateUrl: './expense-dialog.html',
  styles: ``,
  imports: [MatFormField, MatInputModule, MatDialogClose, FormsModule]
})
export class ExpenseDialog {
  constructor(
    public dialogRef: MatDialogRef<ExpenseDialog>,
    @Inject(MAT_DIALOG_DATA) public data: { isEdit: boolean, expense: ExpenseItem }
  ) {
    // Ensure expense object always exists
    if (!this.data.expense) {
      this.data.expense = {
        id: '',
        title: '',
        category: '',
        amount: 0,
        date: new Date().toISOString().split('T')[0] // default today’s date
      };
    }
  }

  

  onCancel(): void {
    this.dialogRef.close();
  }
}
