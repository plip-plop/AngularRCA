import { CanActivateFn } from '@angular/router';
import { BasketService } from '../services/basket-service';
import { inject } from '@angular/core';
import { map, tap } from 'rxjs/operators';
import { Observable } from 'rxjs';

export const basketGuard: CanActivateFn = (route, state): Observable<boolean> => {
  const basketService = inject(BasketService);
  console.log("Je suis le guard");
  return basketService.fetchBasket().pipe(map((items) => items.length > 0));
};
