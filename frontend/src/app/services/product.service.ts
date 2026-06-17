import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PageResponse, Product, Category } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
    private api='http://localhost:8080/api';
    
  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    
    return this.http.get<Product[]>(`${this.api}/products`);
  }

  getByCategory(categoryId: number): Observable<Product[]> {
    
    return this.http.get<Product[]>(`${this.api}/products/category/${categoryId}`);
  }
  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.api}/products/${id}`);
  }

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.api}/categories`);
  }

  createProduct(data: any): Observable<Product> {
    return this.http.post<Product>(`${this.api}/products`, data);
  }

  updateProduct(id: number, data: any): Observable<Product> {
    return this.http.put<Product>(`${this.api}/products/${id}`, data);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/products/${id}`);
  }
}
