import { Component } from '@angular/core';
import { Auth } from '../../services/auth';
import { CartService } from '../../services/cart-service';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  cart: any[] = [];

  constructor(public authService: Auth, private cartService: CartService) {
    this.cart = this.cartService.getCart();
  }

  updateQty(productId: string, qty: number) {
    // Q10: Cập nhật số lượng, nếu qty < 1 thì set về 1
    if (qty < 1) qty = 1;
    this.cartService.updateQuantity(productId, qty);
    this.cart = this.cartService.getCart();
  }

  removeItem(productId: string) {
    // Q10: Xoá sản phẩm khỏi giỏ
    if (confirm('Remove this item from cart?')) {
      this.cartService.removeItem(productId);
      this.cart = this.cartService.getCart();
    }
  }

  getTotal() {
    return this.cartService.getTotal();
  }

  checkout() {
    // Q10: Thanh toán - hoàn tất đơn hàng
    if (confirm('Confirm payment of $' + this.getTotal() + '?')) {
      alert('✅ Payment completed! Thank you for shopping at Panda Store 🐼');
      this.cartService.clearCart();
      this.cart = this.cartService.getCart();
    }
  }
}
