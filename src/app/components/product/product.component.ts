import { Component } from '@angular/core';

import { SortOption } from '../reuseable/sort/sort.component';
import { DropdownComponent } from '../reuseable/dropdown/dropdown.component';
import { FilterBarComponent } from '../reuseable/filter-bar/filter-bar.component';
import { FilterConfig } from '../../models/filter-config';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [ FilterBarComponent],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {
filters :FilterConfig[]=[
 {
   type: 'search',
   key: 'q',
   placeholder: 'Search products'
 },
 {
   type: 'dropdown',
   key: 'category',
   label: 'Category',
   options: [
     { label: 'Mobile', value: 'mobile' },
     { label: 'Laptop', value: 'laptop' }
   ]
 },
 {
   type: 'dropdown',
   key: 'category',
   label: 'Updated categories',
   options: [
     { label: 'Mobile', value: 'mobile' },
     { label: 'Laptop', value: 'laptop' }
   ]
 },
 {
   type: 'range',
   key: 'price',
   label: 'Price'
 },
 {
   type: 'sort',
   key: 'sort',
   options: [
     { label: 'Low → High', field: 'price', direction: 'asc' },
     { label: 'High → Low', field: 'price', direction: 'desc' }
   ]
 }
];

onFilter(filters: any) {
  console.log('FILTERS RECEIVED:', filters);

  // call API
  //this.loadProducts(filters);
}


}
