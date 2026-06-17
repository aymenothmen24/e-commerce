import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from 'src/app/models/models';
import { AuthService } from 'src/app/services/auth.service';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
   @Input() product!: Product;
  adding = false;

  constructor(
    private cartService: CartService,
    public authService: AuthService,
    private router: Router
  ) {}

  get discountPercent(): number {
    if (!this.product.discountPrice) return 0;
    return Math.round((1 - this.product.discountPrice / this.product.price) * 100);
  }

  addToCart(): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/auth/login']);
      return;
    }
    this.adding = true;
    this.cartService.addItem(this.product.id, 1).subscribe({
      next: () => { this.adding = false; },
      error: () => { this.adding = false; }
    });
  }

}
