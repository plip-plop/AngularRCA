import { Component, input, output } from '@angular/core';
import { Product } from './product';
import { CurrencyPipe, UpperCasePipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe, UpperCasePipe],
  selector: 'app-product-card',
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {
  product = input.required<Product>();
  addToBasket = output<Product>();

  handleClick() {
    this.addToBasket.emit(this.product());
  }
}
