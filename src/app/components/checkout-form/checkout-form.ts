import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CheckoutDetails } from './checkout-details';

@Component({
  imports: [FormsModule, JsonPipe],
  selector: 'app-checkout-form',
  styleUrl: './checkout-form.css',
  templateUrl: './checkout-form.html',
})
export class CheckoutForm {
  checkout(checkoutDetails: CheckoutDetails): void {
    console.log(checkoutDetails);
  }
}
