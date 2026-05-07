import { I, T, V } from '@angular/cdk/keycodes';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FilterConfig } from '../../../models/filter-config';
import { SortComponent } from '../sort/sort.component';
import { DateRangeComponent } from '../date-range/date-range.component';
import { RangeComponent } from '../range/range.component';
import { DropdownComponent } from '../dropdown/dropdown.component';
import { SearchComponent } from '../search/search.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-filter-bar',
  imports: [SortComponent, DateRangeComponent,RangeComponent,DropdownComponent,SearchComponent, CommonModule],
  templateUrl: './filter-bar.component.html',
  styleUrl: './filter-bar.component.css'
})
export class FilterBarComponent {
   @Input() filters : FilterConfig[] = [];
   @Input() placeholder = '';
   @Output() filtersChange = new EventEmitter<any>();

   state: any = {};

   update(key: string, value: any){
    this.state[key]= value;
    this.emit();
   }

   emit(){
    console.log('State: ', this.state);
    this.filtersChange.emit(this.state);

   }
}
