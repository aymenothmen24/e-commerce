import { Component, OnInit } from '@angular/core';
import { Product, Category } from '../models/models';
import { ProductService } from '../services/product.service';
import { AuthService } from '../services/auth.service';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  featured: Product[] = [];
  categories: Category[] = [];
  loading = true;

  constructor(private productService: ProductService, public  authService: AuthService) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe(products => {
      this.featured = products.slice(0, 3); // ✅ max 3 produits
      this.loading = false;
    });
    this.productService.getCategories().subscribe(c => this.categories = c);
  }

  getCatIcon(name: string): string {
    const icons: Record<string, string> = {
      'Électronique': '💻', 'Vêtements': '👗',
      'Maison & Cuisine': '🏠', 'Sports': '⚽',
      'Beauté': '💄', 'Livres': '📚'
    };
    return icons[name] ?? '🛍️';
  }
}