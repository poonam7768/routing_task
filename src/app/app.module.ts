import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { UsreDashboardComponent } from './component/usre-dashboard/usre-dashboard.component';
import { HomeDashboardComponent } from './component/home-dashboard/home-dashboard.component';
import { ProductDashboardComponent } from './component/product-dashboard/product-dashboard.component';
import { NavbarComponent } from './component/navbar/navbar.component';
import { AppRoutingModule } from './app-routing.module';

@NgModule({
  declarations: [
    AppComponent,
    UsreDashboardComponent,
    HomeDashboardComponent,
    ProductDashboardComponent,
    NavbarComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
