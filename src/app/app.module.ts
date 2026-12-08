import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { PractivePipesComponent } from "./practice-pipes/practive-pipes.component";
import { TruncatePipe } from './truncate.pipe';
import { ProductDashboardComponent } from './components/product-dashboard/product-dashboard.component';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { FilterPipe } from './pipes/filter.pipe';
import { TDFormComponent } from './components/td-form/td-form.component';
import {FormsModule} from "@angular/forms"

@NgModule({
  declarations: [
    AppComponent,
    PractivePipesComponent,
    TruncatePipe,
    ProductDashboardComponent,
    ProductCardComponent,
    FilterPipe,
    TDFormComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
