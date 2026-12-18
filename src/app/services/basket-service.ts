import { computed, inject, Service, signal } from '@angular/core';
import { BasketItem } from './basket-item';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';
import { tap } from 'rxjs/operators';

@Service()
export class BasketService {
  #httpClient = inject(HttpClient);
  urlBack = 'http://localhost:8081/api';
  basketUrl = '/basket';

  #items = signal<BasketItem[]>([]);
  items = this.#items.asReadonly();
  total = computed<number>(() =>
    this.#items().reduce((previous, current) => previous + current.price, 0),
  );

  // Ancienne méthode avant l'utilisation de httpClient :
  // addItem(item: BasketItem): void {
  //   this.#items.update((items) => [...items, item]);
  // }

  fetchBasket(): Observable<BasketItem[]> {
    return this.#httpClient.get<BasketItem[]>(`${this.urlBack}${this.basketUrl}`).pipe(
      tap((basketItems) => this.#items.set(basketItems)),
      tap((basketItems) => console.log(basketItems)),
      // OU tap(console.log)
    );
  }

  addItem(productId: string): Observable<BasketItem> {
    return this.#httpClient
      .post<BasketItem>(`${this.urlBack}${this.basketUrl}`, { productId })
      .pipe(tap((itemAdded) => this.#items.update((items) => [...items, itemAdded])));
  }
}
