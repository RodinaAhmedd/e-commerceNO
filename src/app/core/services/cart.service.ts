import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../../shared/models/cart-item.model';
import { Product } from '../../shared/models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly storageKey = 'cart_items';
  private readonly cartItems$ = new BehaviorSubject<CartItem[]>(this.loadItems());

  get items$() {
    return this.cartItems$.asObservable();
  }

  get snapshot(): CartItem[] {
    return this.cartItems$.value;
  }

  addToCart(product: Product, quantity = 1): void {
    const items = [...this.cartItems$.value];
    const existing = items.find((item) => item.product.id === product.id);

    if (existing) {
      existing.quantity += quantity;
    } else {
      items.push({ product, quantity });
    }

    this.updateCart(items);
  }

  removeItem(productId: number): void {
    const items = this.cartItems$.value.filter((item) => item.product.id !== productId);
    this.updateCart(items);
  }

  updateQuantity(productId: number, quantity: number): void {
    const items = [...this.cartItems$.value];
    const target = items.find((item) => item.product.id === productId);
    if (!target) {
      return;
    }
    target.quantity = Math.max(1, quantity);
    this.updateCart(items);
  }

  clearCart(): void {
    this.updateCart([]);
  }

  calculateTotal(): number {
    return this.cartItems$.value.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  }

  private updateCart(items: CartItem[]): void {
    this.cartItems$.next(items);
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  private loadItems(): CartItem[] {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) {
      return [];
    }
    try {
      return JSON.parse(raw) as CartItem[];
    } catch {
      return [];
    }
  }
}
