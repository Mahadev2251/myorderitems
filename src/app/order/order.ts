import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemComponent } from '../item/item';

interface Item {
  name: string;
  price: number;
}

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [CommonModule, ItemComponent],
  templateUrl: './order.html',
  styleUrls: ['./order.css']
})
export class OrderComponent {
  Name = 'Mahadev';

  items: Item[] = [
    { name: 'Pen', price: 10 },
    { name: 'Book', price: 50 },
    { name: 'Pencil', price: 10 },
    { name: 'eraser', price: 10 },
    { name: 'notebook', price: 10 },

  ];

  deleteItem(index: number) {
    this.items.splice(index, 1);
  }

  get totalItems() {
    return this.items.length;
  }

  get totalPrice() {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }
}
