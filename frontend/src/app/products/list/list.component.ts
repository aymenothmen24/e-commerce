import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product, Category, PageResponse } from 'src/app/models/models';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  pageData: PageResponse<Product> | null = null;
  loading = true;
  searchQuery = '';
  selectedCategory: number | null = null;
  currentPage = 0;
  skeletons = [1,2,3,4,5,6,7,8,9,10,11,12];

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.productService.getCategories().subscribe(c => this.categories = c);
    this.route.queryParams.subscribe(params => {
      this.searchQuery = params['q'] || '';
      this.selectedCategory = params['categoryId'] ? +params['categoryId'] : null;
      this.currentPage = 0;
      this.loadProducts();
    });
  }

  loadProducts(): void {
    this.loading = true;

    if (this.selectedCategory !== null) {
      this.productService.getByCategory(this.selectedCategory).subscribe(data => {
        this.products = data;
        this.pageData = null;
        this.loading = false;
      });
    } else {
      this.productService.getProducts().subscribe(data => {
        this.products = data;
        this.loading = false;
      });
    }
  }

  filterByCategory(id: number | null): void {
    this.selectedCategory = id;
    this.currentPage = 0;
    this.router.navigate([], {
      queryParams: { categoryId: id ?? null },
      queryParamsHandling: 'merge'
    });
  }

  goToPage(page: number): void {
    if (page < 0 || (this.pageData && page >= this.pageData.totalPages)) return;
    this.currentPage = page;
    this.loadProducts();
    window.scrollTo(0, 0);
  }

  getPages(): number[] {
    const total = this.pageData?.totalPages ?? 0;
    return Array.from({ length: Math.min(total, 7) }, (_, i) => i);
  }

  resetFilters(): void {
    this.searchQuery = '';
    this.selectedCategory = null;
    this.currentPage = 0;
    this.router.navigate(['/products']);
  }

  getCategoryName(): string {
    return this.categories.find(c => c.id === this.selectedCategory)?.name ?? '';
  }
}