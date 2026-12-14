import { Component, input, output } from '@angular/core';
import { Product } from './product';

@Component({
  selector: 'app-product-card',
  standalone: true,
  template: `
    <article class="product-card">
      <div class="product-card__image-wrap">
        <img class="product-card__image" [src]="product().image" [alt]="product().name" loading="lazy">
        @if (product().badge) {
          <span class="product-card__badge">{{ product().badge }}</span>
        }
        <span class="product-card__category">{{ product().category }}</span>
      </div>
      <div class="product-card__body">
        <div class="product-card__brand">{{ product().brand }}</div>
        <h3>{{ product().name }}</h3>
        <p class="product-card__description">{{ product().description }}</p>
        <ul class="product-card__specs">
          @for (spec of product().specs; track spec) {
            <li>{{ spec }}</li>
          }
        </ul>
        <div class="product-card__footer">
          <div class="product-card__prices">
            @if (product().oldPrice) {
              <del>{{ formatCurrency(product().oldPrice!) }}</del>
            }
            <strong>{{ formatCurrency(product().price) }}</strong>
          </div>
          <button type="button" class="add-button" [attr.aria-label]="'Agregar ' + product().name + ' al carrito'" (click)="add.emit(product().id)">+</button>
        </div>
      </div>
    </article>
  `,
})
export class ProductCard {
  readonly product = input.required<Product>();
  readonly add = output<string>();

  protected formatCurrency(amount: number): string {
    return new Intl.NumberFormat('es-BO', {
      style: 'currency',
      currency: 'BOB',
      maximumFractionDigits: 0,
    }).format(amount);
  }
}
