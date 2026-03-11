import { Component, OnInit } from '@angular/core';
import { Product } from '../../services/product';
import { Auth } from '../../services/auth';
import { CartService } from '../../services/cart-service';

@Component({
  selector: 'app-shopping',
  standalone: false,
  templateUrl: './shopping.html',
  styleUrl: './shopping.css',
})
export class Shopping implements OnInit {
  products: any[] = [];
  filtered: any[] = [];
  searchPrice: number = 0;
  errMessage = '';

  constructor(
    private productService: Product,
    public authService: Auth,
    private cartService: CartService
  ) {}

  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: (data) => { this.products = data; this.filtered = data; },
      error: (err) => { this.errMessage = err; }
    });
  }

  searchByPrice() {
  if (!this.searchPrice || this.searchPrice <= 0) {
    this.filtered = this.products;
    return;
  }
  this.filtered = this.products.filter(p => p.Price <= this.searchPrice);
}

  resetSearch() {
    this.filtered = this.products;
    this.searchPrice = 0;
  }

  addToCart(product: any) {
    this.cartService.addToCart(product, product.qty || 1);
    alert(product.ProductName + ' added to cart!');
  }
}
