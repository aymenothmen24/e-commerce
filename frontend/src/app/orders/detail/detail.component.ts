import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Order } from 'src/app/models/models';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.scss']
})
export class DetailComponent implements OnInit {
  order: Order | null = null;
  loading = true;

  constructor(private route: ActivatedRoute, private orderService: OrderService) {}

  ngOnInit(): void {
    this.route.params.subscribe(p => {
      this.orderService.getByNumber(p['orderNumber']).subscribe({
        next: o => { this.order = o; this.loading = false; },
        error: () => this.loading = false
      });
    });
  }

  getStatusLabel(s: string): string {
    const m: Record<string, string> = {
      PENDING: '⏳ En attente', CONFIRMED: '✅ Confirmée', PROCESSING: '🔧 En traitement',
      SHIPPED: '🚚 Expédiée', DELIVERED: '📬 Livrée', CANCELLED: '❌ Annulée', REFUNDED: '💰 Remboursée'
    };
    return m[s] ?? s;
  }

}
