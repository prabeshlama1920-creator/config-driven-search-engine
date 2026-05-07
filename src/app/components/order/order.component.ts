import { Component } from '@angular/core';
import { SearchComponent } from '../reuseable/search/search.component';
import { DropdownComponent } from '../reuseable/dropdown/dropdown.component';
import { RangeComponent } from '../reuseable/range/range.component';
import { DateRangeComponent } from '../reuseable/date-range/date-range.component';
import { SortComponent, SortOption } from '../reuseable/sort/sort.component';
import { FilterConfig } from '../../models/filter-config';
import { FilterBarComponent } from '../reuseable/filter-bar/filter-bar.component';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [FilterBarComponent],
  templateUrl: './order.component.html',
  styleUrl: './order.component.css'
})
export class OrderComponent {
filters: FilterConfig[] = [

    // 🔍 Search
    {
      type: 'search',
      key: 'search',
      placeholder: 'Search orders'
    },

    // 📦 Order Status
    {
      type: 'dropdown',
      key: 'status',
      label: 'Order Status',
      options: [
        { label: 'Pending', value: 'pending' },
        { label: 'Processing', value: 'processing' },
        { label: 'Shipped', value: 'shipped' },
        { label: 'Delivered', value: 'delivered' },
        { label: 'Cancelled', value: 'cancelled' }
      ]
    },

    // 💳 Payment Status
    {
      type: 'dropdown',
      key: 'paymentStatus',
      label: 'Payment Status',
      options: [
        { label: 'Paid', value: 'paid' },
        { label: 'Pending', value: 'pending' },
        { label: 'Failed', value: 'failed' }
      ]
    },

    // 📅 Order Date
    {
      type: 'date',
      key: 'orderDate'
    },

    // 💰 Total Amount
    {
      type: 'range',
      key: 'amount',
      label: 'Amount'
    },

    // 🔽 Sorting
    {
      type: 'sort',
      key: 'sort',
      options: [
        {
          label: 'Newest First',
          field: 'createdAt',
          direction: 'desc'
        },
        {
          label: 'Oldest First',
          field: 'createdAt',
          direction: 'asc'
        },
        {
          label: 'Amount: Low → High',
          field: 'amount',
          direction: 'asc'
        },
        {
          label: 'Amount: High → Low',
          field: 'amount',
          direction: 'desc'
        }
      ]
    }

  ];

  onFilter(filters: any) {
    console.log('ORDER FILTERS:', filters);

    /*
      Example API params:

      {
        search: 'ORD123',
        status: 'pending',
        paymentStatus: 'paid',
        orderDate: {
          start: '2026-05-01',
          end: '2026-05-06'
        },
        amount: {
          min: 100,
          max: 500
        },
        sort: {
          field: 'createdAt',
          direction: 'desc'
        }
      }
    */

    // API call here
  }
 }



   

