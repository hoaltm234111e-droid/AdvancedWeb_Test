import { Injectable } from '@angular/core';
import { Auth } from './auth';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cart: any[] = [];

  addToCart(product: any, qty: number) {
    const existing = this.cart.find(i => i.ProductId === product.ProductId);
    if (existing) existing.Quantity += qty;
    else this.cart.push({ ...product, Quantity: qty || 1 });
  }

  getCart() { return this.cart; }

  updateQuantity(productId: string, qty: number) {
    const item = this.cart.find(i => i.ProductId === productId);
    if (item) item.Quantity = qty;
  }

  removeItem(productId: string) {
    this.cart = this.cart.filter(i => i.ProductId !== productId);
  }

  getTotal() {
    return this.cart.reduce((sum, i) => sum + i.Price * i.Quantity, 0);
  }

  checkout(authService: Auth, orderService: any) {
    // Tạo order mới với status = 'paid'
    const order = {
      OrderId: 'o' + Date.now(),
      CustomerId: authService.getUser()?.data?.CustomerId,
      OrderDate: new Date().toISOString().split('T')[0],
      Status: 'paid',
      Total: this.getTotal()
    };
    return orderService.postOrder(order);
  }

  clearCart() { this.cart = []; }
}
