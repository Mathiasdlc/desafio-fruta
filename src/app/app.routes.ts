import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { ProductComponent } from './component/product/product.component';

export const routes: Routes = [
  {
    path: 'product',
    component: ProductComponent
  }
];
