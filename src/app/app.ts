import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { OrderComponent } from './order/order';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, OrderComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('myorderitems');
}
