import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpenseItemBar } from './expense-item-bar';

describe('ExpenseItemBar', () => {
  let component: ExpenseItemBar;
  let fixture: ComponentFixture<ExpenseItemBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseItemBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExpenseItemBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
