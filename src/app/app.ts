import { CurrencyPipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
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
  providers: [{ provide: APP_TITLE, useValue: 'HelloWorld' }],
})
export class App implements OnInit {
  #catalogService = inject(CatalogService);
  #basketService = inject(BasketService);
  isHovered = false;
  total = signal<number>(0);
  products = this.#catalogService.products;
  hasProductInStock = this.#catalogService.hasProductInStock;
  appTitle = inject(APP_TITLE);

  ngOnInit(): void {
    this.#catalogService.fetchProducts().subscribe();
    this.#basketService.fetchBasket().subscribe();
  }

  toggleIsHovered() {
    this.isHovered = !this.isHovered;
  }

  handleAddToBasket({ id, price }: Product) {
    this.total.update((total) => total + price);
    this.#catalogService.decreaseStock(id);
    this.#basketService.addItem(id).subscribe();
  }
}
