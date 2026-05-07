import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormField, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-range',
  imports: [FormsModule, MatFormFieldModule, MatInputModule],
  templateUrl: './range.component.html',
  styleUrl: './range.component.css'
})
export class RangeComponent {
    @Input() label = '';
    @Output() change = new EventEmitter<any>();


    min!: number;
    max!: number;

    emit(){
      this.change.emit({min: this.min, max: this.max});
    }
}
