import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Order, PageResponse } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
    private api='http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  checkout(data: any): Observable<Order> {
    return this.http.post<Order>(`${this.api}/orders/checkout`, data);
  }

  getMyOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.api}/orders/my`);
  }

  getByNumber(orderNumber: string): Observable<Order> {
    return this.http.get<Order>(`${this.api}/orders/${orderNumber}`);
  }

  getAllOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.api}/orders/all`);
  }

  updateStatus(id: number, status: string): Observable<Order> {
    return this.http.put<Order>(`${this.api}/orders/${id}/status?status=${status}`, {});
  }
  getById(id: number): Observable<Order> {
  return this.http.get<Order>(`${this.api}/orders/id/${id}`);
}
}
