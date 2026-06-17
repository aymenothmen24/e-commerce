import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from 'src/app/models/models';
import { AuthService } from 'src/app/services/auth.service';
import { CartService } from 'src/app/services/cart.service';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.scss']
})
export class DetailComponent implements OnInit {
  product: Product | null = null;
  loading = true;
  activeImage = '';
  qty = 1;
  adding = false;
  addedSuccess = false;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    public authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id']; 
      this.productService.getProductById(id).subscribe({
        next: p => {
          this.product = p;
          this.activeImage = p.images || ''; 
          this.loading = false;
        },
        error: () => this.loading = false
      });
    });
  }

  get discountPercent(): number {
    if (!this.product?.discountPrice) return 0;
    return Math.round((1 - this.product.discountPrice / this.product.price) * 100);
  }

  getStars(r: number): string {
    return '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
  }

  addToCart(): void {
    if (!this.product) return;
    this.adding = true;
    this.cartService.addItem(this.product.id, this.qty).subscribe({
      next: () => {
        this.adding = false;
        this.addedSuccess = true;
        setTimeout(() => this.addedSuccess = false, 3000);
      },
      error: () => { this.adding = false; }
    });
  }

  // ✅ New methods to handle quantity
  decreaseQty(): void {
    if (this.qty > 1) {
      this.qty--;
    }
  }

  increaseQty(): void {
    if (this.product && this.qty < this.product.stock) {
      this.qty++;
    }
  }
}