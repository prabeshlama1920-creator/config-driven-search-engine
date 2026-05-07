import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatOptionModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelect, MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-dropdown',
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatOptionModule, CommonModule, MatSelectModule],
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.css'
})
export class DropdownComponent {
  @Input() label = '';
  @Input() options: {
    label: string;
    value: any
  } [] = [];

  @Output() change = new EventEmitter<string>();

  value: any;

  emit(){
    console.log("label ", this.label)
    console.log("options ", this.options)

    this.change.emit(this.value);
  }
  

}
