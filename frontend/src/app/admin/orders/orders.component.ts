import { Component, OnInit } from '@angular/core';
import { Order, OrderStatus } from 'src/app/models/models';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.scss']
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
  loading = true;
  loadingModal = false;

  statuses: { value: OrderStatus; label: string }[] = [
    { value: 'PENDING',    label: 'En attente' },
    { value: 'DELIVERED',  label: 'Livrée' },
    { value: 'CANCELLED',  label: 'Annulée' }
  ];

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
  this.orderService.getAllOrders().subscribe({
    next: d => { this.orders = d; this.loading = false; },
    error: () => this.loading = false
  });
}

  changeStatus(id: number, status: string): void {
    this.orderService.updateStatus(id, status).subscribe(updated => {
      this.orders = this.orders.map(o => o.id === id ? updated : o);
    });
  }
  selectedOrder: Order | null = null;

openModal(order: Order): void {
  this.selectedOrder = order;
  this.loadingModal = true;
  this.orderService.getById(order.id).subscribe({
    next: full => {
      this.selectedOrder = full;
      this.loadingModal = false;
    },
    error: () => this.loadingModal = false
  });}

closeModal(): void {
  this.selectedOrder = null;
}
}