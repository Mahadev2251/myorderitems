import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Item {
  name: string;
  price: number;
}

@Component({
  selector: 'app-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './item.html',
  styleUrls: ['./item.css']
})
export class ItemComponent {
  @Input() item!: Item;
  @Output() delete = new EventEmitter<void>();

  // deleteItem() {
  //   this.delete.emit();
  // }
}
