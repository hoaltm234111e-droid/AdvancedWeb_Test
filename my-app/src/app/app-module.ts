import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { PartA } from './components/part-a/part-a';
import { Shopping } from './components/shopping/shopping';
import { Cart } from './components/cart/cart';
import { Revenue } from './components/revenue/revenue';
import { VipCustomers } from './components/vip-customers/vip-customers';
import { Login } from './components/login/login';

@NgModule({
  declarations: [App, PartA, Shopping, Cart, Revenue, VipCustomers, Login],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
