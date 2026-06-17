import { Component, OnInit } from '@angular/core';
import { Order } from 'src/app/models/models';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements OnInit {
  orders: Order[] = [];
  loading = true;

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
  this.orderService.getMyOrders().subscribe({
    next: data => { 
      this.orders = data;
      this.loading = false; 
    },
    error: () => this.loading = false
  });
}

  getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      PENDING: '⏳ En attente', CONFIRMED: '✅ Confirmée',
      PROCESSING: '🔧 En traitement', SHIPPED: '🚚 Expédiée',
      DELIVERED: '📬 Livrée', CANCELLED: '❌ Annulée', REFUNDED: '💰 Remboursée'
    };
    return labels[status] ?? status;
  }}
