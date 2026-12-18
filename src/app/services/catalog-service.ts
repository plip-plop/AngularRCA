import { computed, inject, Service, signal } from '@angular/core';
import { Product } from '../components/product-card/product';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Service()
export class CatalogService {
  #httpClient = inject(HttpClient);
  #products = signal<Product[]>([]);

  products = this.#products.asReadonly();

  urlBack = 'http://localhost:8081/api';
  allProducts = '/products';

  hasProductInStock = computed<boolean>(() =>
    this.#products().some((produit) => produit.stock > 0),
  );

  decreaseStock(productId: string) {
    this.#products.update((produits) =>
      produits.map((p) => (p.id === productId ? { ...p, stock: p.stock - 1 } : p)),
    );
  }

  fetchProducts(): Observable<Product[]> {
    return this.#httpClient
      .get<Product[]>(`${this.urlBack}${this.allProducts}`)
      .pipe(tap((produits) => this.#products.set(produits)));
  }
}
