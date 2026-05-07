import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatOptionModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-sort',
  standalone: true,
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatOptionModule, CommonModule],
  templateUrl: './sort.component.html',
  styleUrl: './sort.component.css'
})
export class SortComponent {
   @Input() options: SortOption[] = [];
   @Output() change = new EventEmitter<any>();

    value!: SortOption;

  emit() {
    this.change.emit(this.value);
  }
}
export interface SortOption {
  label: string
  field: string;
  direction: 'asc' | 'desc';
  type?: 'price' | 'name' | 'rating' | 'date' | 'custom';

} 