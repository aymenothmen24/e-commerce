import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Cart } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private api='http://localhost:8080/api';
 private cartSubject = new BehaviorSubject<Cart | null>(null);
  cart$ = this.cartSubject.asObservable();

  constructor(private http: HttpClient) {}

  get itemCount(): number {
    return this.cartSubject.value?.totalItems ?? 0;
  }

  get cart(): Cart | null {
    return this.cartSubject.value;
  }

  loadCart(): Observable<Cart> {
    return this.http.get<Cart>(`${this.api}/cart`).pipe(
      tap(c => this.cartSubject.next(c))
    );
  }

  addItem(productId: number, quantity: number): Observable<Cart> {
    return this.http.post<Cart>(`${this.api}/cart/items`, { productId, quantity }).pipe(
      tap(c => this.cartSubject.next(c))
    );
  }

  updateItem(itemId: number, quantity: number): Observable<Cart> {
    return this.http.put<Cart>(`${this.api}/cart/items/${itemId}?quantity=${quantity}`, {}).pipe(
      tap(c => this.cartSubject.next(c))
    );
  }

  removeItem(itemId: number): Observable<Cart> {
    return this.http.delete<Cart>(`${this.api}/cart/items/${itemId}`).pipe(
      tap(c => this.cartSubject.next(c))
    );
  }

  clearCart(): Observable<void> {
    return this.http.delete<void>(`${this.api}/cart`).pipe(
      tap(() => this.cartSubject.next(null))
    );
  }
}
