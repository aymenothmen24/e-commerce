import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { DashboardStats } from 'src/app/models/models';
import { AdminService } from 'src/app/services/admin.service';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  @ViewChild('revenueCanvas') revenueCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('clientsCanvas') clientsCanvas!: ElementRef<HTMLCanvasElement>;

  stats: DashboardStats | null = null;
  loading = true;
  statCards: any[] = [];

  private lineChart?: Chart;
  private pieChart?: Chart;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.adminService.getDashboard().subscribe({
      next: s => {
        this.stats = s;
        this.loading = false;
        this.buildStatCards(s);
        // Laisser Angular finir le rendu du DOM
        setTimeout(() => this.buildCharts(s), 100);
      },
      error: () => this.loading = false
    });
    
  }

  private buildStatCards(s: DashboardStats) {
    this.statCards = [
      { icon: '👥', label: 'Utilisateurs',    value: s.totalUsers,              color: '#7b8cde' },
      { icon: '📦', label: 'Produits',         value: s.totalProducts,           color: '#4caf50' },
      { icon: '🛒', label: 'Commandes total',  value: s.totalOrders,             color: '#2196f3' },
      { icon: '⏳', label: 'En attente',       value: s.pendingOrders,           color: '#ffc107' },
      { icon: '💰', label: 'CA total (DT)',    value: s.totalRevenue.toFixed(2), color: '#e94560' },
      { icon: '📅', label: 'CA ce mois (DT)', value: s.monthRevenue.toFixed(2), color: '#9c27b0' },
      { icon: '⚠️', label: 'Stock faible',     value: s.lowStockProducts,        color: '#ff9800' },
    ];
  }

  private buildCharts(s: DashboardStats) {
    // ── Courbe CA mensuel ──────────────────────────────────────
    const lineEl = this.revenueCanvas?.nativeElement;
    if (lineEl) {
      this.lineChart?.destroy();
      this.lineChart = new Chart(lineEl, {
        type: 'line',
        data: {
          labels: s.revenueLabels,
          datasets: [{
            label: 'CA mensuel (DT)',
            data: s.revenueData,
            borderColor: '#e94560',
            backgroundColor: 'rgba(233,69,96,0.12)',
            borderWidth: 2,
            pointBackgroundColor: '#e94560',
            pointRadius: 4,
            tension: 0.4,
            fill: true,
          }]
        },
        options: {
          responsive: true,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, ticks: { color: '#aaa' }, grid: { color: 'rgba(255,255,255,0.05)' } },
            x: { ticks: { color: '#aaa' }, grid: { display: false } }
          }
        }
      });
    }

    // ── Donut statut commandes ─────────────────────────────────
    const pieEl = this.clientsCanvas?.nativeElement;
    if (pieEl) {
      this.pieChart?.destroy();
      this.pieChart = new Chart(pieEl, {
        type: 'doughnut',
        data: {
          labels: ['✅ Livrées', '❌ Annulées', '⏳ En attente'],
          datasets: [{
            data: [s.deliveredOrders, s.cancelledOrders, s.pendingOrders],
            backgroundColor: ['#4caf50', '#e94560', '#ffc107'],
            borderWidth: 0,
          }]
        },
        options: {
          responsive: true,
          cutout: '65%',
          plugins: {
            legend: { position: 'bottom', labels: { color: '#aaa', padding: 16 } },
            tooltip: {
              callbacks: {
                label: (ctx) => ` ${ctx.label} : ${ctx.raw} commandes`
              }
            }
          }
        }
      });
    } else {
      console.error('Canvas pie introuvable !');
    }
  }
}