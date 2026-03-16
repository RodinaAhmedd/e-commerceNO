import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../shared/models/product.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent implements OnInit {
  products$!: Observable<Product[]>;
  loading = true;

  constructor(private productService: ProductService, private cartService: CartService) {}

  ngOnInit(): void {
    this.products$ = this.productService.getProducts().pipe(
      tap(() => (this.loading = false))
    );
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
  }

  trackById(_: number, product: Product): number {
    return product.id;
  }
}
