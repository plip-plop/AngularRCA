import { computed, Service, signal } from '@angular/core';
import { Product } from '../components/product-card/product';

@Service()
export class CatalogService {
  #products = signal<Product[]>([
    {
      id: 'welsch',
      title: 'Coding the welsch',
      description: 'Tee-shirt col rond - Homme',
      photo: '/assets/coding-the-welsch.jpg',
      price: 2000,
      stock: 2,
    },
    {
      id: 'world',
      title: 'Coding the world',
      description: 'Tee-shirt col rond - Homme',
      photo: '/assets/coding-the-world.jpg',
      price: 18,
      stock: 1,
    },
    {
      id: 'vador',
      title: 'Duck Vador',
      description: 'Tee-shirt col rond - Femme',
      photo: '/assets/coding-the-stars.jpg',
      price: 21,
      stock: 2,
    },
    {
      id: 'snow',
      title: 'Coding the snow',
      description: 'Tee-shirt col rond - Femme',
      photo: '/assets/coding-the-snow.jpg',
      price: 19,
      stock: 2,
    },
  ]);

  products = this.#products.asReadonly();

  hasProductInStock = computed<boolean>(() =>
    this.#products().some((produit) => produit.stock > 0)
  );

  decreaseStock(productId: string) {
    this.#products.update((produits) =>
      produits.map((p) => (p.id === productId ? { ...p, stock: p.stock - 1 } : p)),
    );
  }
}
