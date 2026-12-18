import { Component, inject, OnInit, signal } from '@angular/core';
import { BasketService } from '../../services/basket-service';
import { BasketItem } from '../../services/basket-item';
import { tap } from 'rxjs';
import { JsonPipe } from '@angular/common';
import { CheckoutForm } from '../checkout-form/checkout-form';

@Component({
  imports: [JsonPipe, CheckoutForm],
  selector: 'app-basket',
  styleUrl: './basket.css',
  templateUrl: './basket.html',
})
export class Basket implements OnInit {
  #basketService = inject(BasketService);
  basket = signal<BasketItem[]>([]);

  ngOnInit(): void {
    this.#basketService
      .fetchBasket()
      .pipe(tap((items) => this.basket.set(items)))
      .subscribe();
  }
}
