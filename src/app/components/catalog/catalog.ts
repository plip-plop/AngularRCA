import { Component, inject, OnInit, signal } from '@angular/core';
import { APP_TITLE } from '../../app.token';
import { BasketService } from '../../services/basket-service';
import { CatalogService } from '../../services/catalog-service';
import { Product } from '../product-card/product';
import { ProductCard } from '../product-card/product-card';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  imports: [ProductCard, CurrencyPipe, RouterLink],
  selector: 'app-catalog',
  styleUrl: './catalog.css',
  templateUrl: './catalog.html',
})
export class Catalog implements OnInit {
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
