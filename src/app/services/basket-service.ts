import { computed, Service, signal } from '@angular/core';
import { BasketItem } from './basket-item';

@Service()
export class BasketService {
  #items = signal<BasketItem[]>([]);

  items = this.#items.asReadonly();

  total = computed<number>(() =>
    this.#items().reduce((previous, current) => previous + current.price, 0),
  );

  addItem(item: BasketItem): void {
    this.#items.update((items) => [...items, item]);
  }
}
