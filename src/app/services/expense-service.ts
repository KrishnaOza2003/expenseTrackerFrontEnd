import { inject, Injectable } from '@angular/core';
import { ExpenseItem } from '../model/expense.type';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {
  http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/expense';

  // ----------> CRUD APIs <----------

  create(expense: ExpenseItem): Observable<ExpenseItem> {                           // CREATE
    return this.http.post<ExpenseItem>(this.apiUrl, expense);
  }

  getAll = () => {                                                                  // READ
    return this.http.get<Array<ExpenseItem>>(this.apiUrl);
  }

  update(id: string, expense: ExpenseItem): Observable<ExpenseItem> {               // UPDATE
    return this.http.put<ExpenseItem>(`${this.apiUrl}/id/${id}`, expense);
  }

  delete(id: string): Observable<boolean> {                                         // DELETE
    return this.http.delete<boolean>(`${this.apiUrl}/id/${id}`);
  }



}
