import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CartItem } from '../../models/cart-item.model';

@Component({
  selector: 'app-cart-item',
  templateUrl: './cart-item.component.html',
  styleUrls: ['./cart-item.component.css']
})
export class CartItemComponent {
  @Input({ required: true }) item!: CartItem;
  @Output() remove = new EventEmitter<number>();
  @Output() quantityChange = new EventEmitter<{ id: number; quantity: number }>();

  removeItem(): void {
    this.remove.emit(this.item.product.id);
  }

  updateQuantity(quantity: number): void {
    this.quantityChange.emit({ id: this.item.product.id, quantity });
  }
}
