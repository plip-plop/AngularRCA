import { Component } from '@angular/core';
import { ProductCard } from './components/product-card/product-card';
import { Product } from './components/product-card/product';
import { Menu } from './components/menu/menu';

@Component({
  imports: [ProductCard, Menu],
  selector: 'app-plop',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  isHovered = false;
  total = 0;
  products: Product[] = [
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
  ];

  toggleIsHovered() {
    this.isHovered = !this.isHovered;
  }

  handleAddToBasket(produit: Product) {
    this.total += produit.price;
    produit.stock--;
  }

  get hasProductInStock(): boolean {
    // return this.products.some(({stock}) => stock > 0);
    return this.products.some((produit) => produit.stock > 0);
  }
}
