import { Component, OnInit } from '@angular/core';
import { Cart } from '../models/models';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  cart: Cart | null = null;
  loading = true;

  constructor(public cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.loadCart().subscribe({
      next: c => { this.cart = c; this.loading = false; },
      error: () => this.loading = false
    });
    this.cartService.cart$.subscribe(c => this.cart = c);
  }

  updateQty(itemId: number, qty: number): void {
    this.cartService.updateItem(itemId, qty).subscribe();
  }

  removeItem(itemId: number): void {
    this.cartService.removeItem(itemId).subscribe();
  }

  clearCart(): void {
    if (confirm('Vider le panier ?')) {
      this.cartService.clearCart().subscribe();
    }
  }}
