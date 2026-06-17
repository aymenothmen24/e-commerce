import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { OrdersComponent } from './orders/orders.component';
import { ProductsComponent } from './products/products.component';
import { SharedModule } from '../shared/shared.module';
import { ReactiveFormsModule } from '@angular/forms';
import { NgChartsModule } from 'ng2-charts'; // ✅ Ajoutez cette ligne en haut !
const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'orders', component: OrdersComponent }
];


@NgModule({
  declarations: [
    DashboardComponent,
    OrdersComponent,
    ProductsComponent
  ],
  imports: [
    CommonModule,SharedModule, RouterModule.forChild(routes),ReactiveFormsModule
  ]
})
export class AdminModule { }
