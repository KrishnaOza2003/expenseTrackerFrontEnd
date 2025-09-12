import { Component, EventEmitter, Output } from '@angular/core';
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

  @Output() addClick = new EventEmitter<void>();

  onAddClick() {
    this.addClick.emit();
  }

}
