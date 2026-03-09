import { CurrencyPipe, DecimalPipe, LowerCasePipe, UpperCasePipe, DatePipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-employeee',
  standalone: true,
  imports: [UpperCasePipe, LowerCasePipe, CurrencyPipe, DecimalPipe, DatePipe],
  templateUrl: './employeee.component.html',
  styleUrl: './employeee.component.css'
})
export class EmployeeeComponent {

  empolyee = {
    name: "Joe Bloggs",
    hours: 40,
    rate: 9.50,
    dob: new Date(),
    taxCredits: 4800,
    creditRating: 4.9745
  }

}
