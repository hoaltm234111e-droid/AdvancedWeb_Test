import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Shopping } from './components/shopping/shopping';
import { Login } from './components/login/login';
import { VipCustomers } from './components/vip-customers/vip-customers';
import { Revenue } from './components/revenue/revenue';
import { Cart } from './components/cart/cart';

const routes: Routes = [
  { path: '', redirectTo: 'shopping', pathMatch: 'full' },
  { path: 'shopping',      component: Shopping },
  { path: 'cart',          component: Cart },
  { path: 'revenue',       component: Revenue },
  { path: 'vip-customers', component: VipCustomers },
  { path: 'login',         component: Login },
  { path: '**',            component: Shopping  } 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
