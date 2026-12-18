import { CurrencyPipe, UpperCasePipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  id = input.required<string>();
}
