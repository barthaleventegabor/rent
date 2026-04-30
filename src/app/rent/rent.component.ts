import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import flatpickr from 'flatpickr';
import {Hungarian} from "flatpickr/dist/l10n/hu.js";

@Component({
  selector: 'app-rent',
  imports: [ReactiveFormsModule],
  templateUrl: './rent.component.html',
  styleUrl: './rent.component.css',
})
export class RentComponent {
  builder = inject(FormBuilder);

  rentalForm = this.builder.group({
    dateRange: [''],
  })

  ngAfterViewInit() {
    flatpickr('#rental', {
      locale: Hungarian,
      mode: 'range',
    });
  }

  save() {
    const range = this.rentalForm.value.dateRange as string;
    const [startDate, endDate] = range.split(' - ');
    console.log(startDate);
    console.log(endDate);
  }
}
