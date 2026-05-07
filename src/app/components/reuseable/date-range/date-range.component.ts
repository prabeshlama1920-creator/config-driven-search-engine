import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepicker, MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-date-range',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, MatFormFieldModule, MatInputModule, MatDatepickerModule, MatNativeDateModule, ],
  templateUrl: './date-range.component.html',
  styleUrl: './date-range.component.css'
})
export class DateRangeComponent {
 @Output() change = new EventEmitter<any>();

  range = new FormGroup({
    start: new FormControl<Date | null>(null),
    end:   new FormControl<Date | null>(null)
  });

  ngOnInit(): void {
    this.range.valueChanges.subscribe(val => {
      if (val.start && val.end) {
        this.change.emit({ start: val.start, end: val.end });
      }
    });
  }
}
