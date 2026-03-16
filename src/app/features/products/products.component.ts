import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../shared/models/product.model';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductsComponent implements OnInit {
  products$!: Observable<Product[]>;
  filtered$!: Observable<Product[]>;
  loading = true;
  search = '';
  category = 'all';

  constructor(private productService: ProductService, private cartService: CartService) {}

  ngOnInit(): void {
    this.products$ = this.productService.getProducts().pipe(
      tap(() => (this.loading = false))
    );
    this.filtered$ = this.products$;
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
  }

  onSearchChange(): void {
    this.filtered$ = this.products$.pipe(
      map((products) =>
        products.filter((product) => {
          const matchesSearch = product.title.toLowerCase().includes(this.search.toLowerCase());
          const matchesCategory = this.category === 'all' || product.category === this.category;
          return matchesSearch && matchesCategory;
        })
      )
    );
  }

  trackById(_: number, product: Product): number {
    return product.id;
  }
}
