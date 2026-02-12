import { Routes } from '@angular/router';
import { Home } from './home/components/home/home';
import { ListProducts } from './products/components/list-products/list-products';
import { About } from './about/components/about/about';
import { AddProduct } from './products/components/add-product/add-product';
import { ProductDetails } from './products/components/product-details/product-details';
import { Messenger } from './messenger/components/messenger/messenger';

// routing configuration for the app
export const routes: Routes = [
  { path: '', component: Home },
  { path: 'products', component: ListProducts },
  { path: 'products/add', component: AddProduct },
  { path: 'products/:id', component: ProductDetails }, // id is the url param
  { path: 'about', component: About },
  { path: 'messenger', component: Messenger },
];
