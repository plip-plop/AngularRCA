import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { APP_TITLE } from './app.token';
import { Menu } from './components/menu/menu';
import { Product } from './components/product-card/product';
import { ProductCard } from './components/product-card/product-card';
import { BasketService } from './services/basket-service';
import { CatalogService } from './services/catalog-service';

@Component({
  imports: [ProductCard, Menu, CurrencyPipe],
  selector: 'app-plop',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  #catalogService = inject(CatalogService);
  #basketService = inject(BasketService);
  isHovered = false;
  total = signal<number>(0);
  products = this.#catalogService.products;
  hasProductInStock = this.#catalogService.hasProductInStock;
  appTitle = inject(APP_TITLE);
  
  toggleIsHovered() {
    this.isHovered = !this.isHovered;
  }

  // handleAddToBasket(produit: Product) {
  //   this.total.update((total) => total + produit.price);
  //   this.#catalogService.decreaseStock(produit.id);
  //   const itemAdded: BasketItem = {
  //     id: produit.id,
  //     price: produit.price,
  //     title: produit.title,
  //   };
  //   this.#basketService.addItem(itemAdded);
  // }

  handleAddToBasket({ id, price, title }: Product) {
    this.total.update((total) => total + price);
    this.#catalogService.decreaseStock(id);
    this.#basketService.addItem({ id, price, title });
  }
}
