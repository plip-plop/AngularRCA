import { Routes } from '@angular/router';
import { ProductCard } from './components/product-card/product-card';
import { Basket } from './components/basket/basket';
import { Catalog } from './components/catalog/catalog';
import { ProductDetails } from './components/product-details/product-details';
import { EmptyBasket } from './components/empty-basket/empty-basket';
import { basketGuard } from './guards/basket-guard';

export const routes: Routes = [
  {
    path: 'catalog',
    component: Catalog,
  },
  {
    path: 'basket',
    component: Basket,
    canMatch: [basketGuard]
  },
  {
    path: 'basket',
    component: EmptyBasket,
  },
  {
    path: 'products/:id',
    component: ProductDetails,
  },
  {
    path: '**',
    redirectTo: 'catalog',
  },
];
