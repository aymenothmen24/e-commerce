import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListComponent } from './list/list.component';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../shared/shared.module';
import { FormsModule } from '@angular/forms';
import { DetailComponent } from './detail/detail.component';

const routes: Routes = [
  { path: '', component:ListComponent  },
  {path: ':id', component: DetailComponent}
];

@NgModule({
   declarations: [ListComponent, DetailComponent],
  imports: [SharedModule, RouterModule.forChild(routes),FormsModule]
})
export class ProductsModule { }
