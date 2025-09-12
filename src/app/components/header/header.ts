import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon'
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { ExpenseDialog } from '../expense-dialog/expense-dialog';



@Component({
  selector: 'app-header',
  imports: [
    MatIcon,
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    FormsModule
  ],
  templateUrl: './header.html',
  styles: ``
})
export class Header {
  constructor(private dialog: MatDialog) { }

  openDialog() {
    const dialogRef = this.dialog.open(ExpenseDialog, {
      width: '400px',
      data: { title: '', category: '', amount: 0 }  // initial data
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Dialog result:', result);
        // Here you can call API to save expense
      }
    });
  }
}
