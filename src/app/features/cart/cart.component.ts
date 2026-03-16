import { ChangeDetectionStrategy, Component } from '@angular/core';
import { map } from 'rxjs';
import { CartService } from '../../core/services/cart.service';
import { CartItem } from '../../shared/models/cart-item.model';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CartComponent {
  items$ = this.cartService.items$;
  total$ = this.cartService.items$.pipe(
    map((items) => items.reduce((total, item) => total + item.product.price * item.quantity, 0))
  );

  constructor(private cartService: CartService) {}

  removeItem(productId: number): void {
    this.cartService.removeItem(productId);
  }

  updateQuantity(payload: { id: number; quantity: number }): void {
    this.cartService.updateQuantity(payload.id, payload.quantity);
  }

  trackById(_: number, item: CartItem): number {
    return item.product.id;
  }
}
