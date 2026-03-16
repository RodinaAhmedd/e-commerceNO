import { Component } from '@angular/core';
import { map } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
  standalone : true,
})
export class NavbarComponent {
  isOpen = false;
  cartCount$ = this.cartService.items$.pipe(
    map((items) => items.reduce((total, item) => total + item.quantity, 0))
  );
  isAuthenticated$ = this.authService.authStateChanges();

  constructor(private cartService: CartService, private authService: AuthService) {}

  toggleMenu(): void {
    this.isOpen = !this.isOpen;
  }

  logout(): void {
    this.authService.logout();
  }
}
