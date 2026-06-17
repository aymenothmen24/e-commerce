import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DetailComponent } from './detail/detail.component';
import { ListComponent } from './list/list.component';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../shared/shared.module';

const routes: Routes = [
  { path: '', component: ListComponent },
  { path: ':orderNumber', component: DetailComponent }
];

@NgModule({
  declarations: [DetailComponent, ListComponent],
  imports: [SharedModule, RouterModule.forChild(routes)]
})
export class OrdersModule { }
