import { Injectable } from '@angular/core';
import { ExpenseItem } from '../model/expense.type';

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {
  expenseItems: Array<ExpenseItem> = [
    {
      "id": "1",
      "title": "Grocery Shopping",
      "category": "Food",
      "amount": 1200,
      "date": "2025-09-01"
    },
    {
      "id": "2",
      "title": "Uber Ride",
      "category": "Transport",
      "amount": 350,
      "date": "2025-09-02"
    },
    {
      "id": "3",
      "title": "Electricity Bill",
      "category": "Utilities",
      "amount": 2200,
      "date": "2025-09-03"
    },
    {
      "id": "4",
      "title": "Movie Tickets",
      "category": "Entertainment",
      "amount": 600,
      "date": "2025-09-05"
    },
    {
      "id": "5",
      "title": "Gym Membership",
      "category": "Health",
      "amount": 1500,
      "date": "2025-09-07"
    }
  ];

}
