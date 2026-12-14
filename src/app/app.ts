import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CartItem, Product } from './product';
import { ProductCard } from './product-card';
import { PRODUCTS } from './products.data';

@Component({
  imports: [CommonModule, FormsModule, ProductCard],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected readonly categories = [
    { name: 'Todos', icon: '▦', description: 'Todo el catálogo' },
    { name: 'Computadoras', icon: '▣', description: 'Potencia completa' },
    { name: 'Laptops', icon: '▱', description: 'Rinde donde estés' },
    { name: 'Monitores', icon: '▤', description: 'Mira más, mejor' },
    { name: 'Componentes', icon: '⌘', description: 'Arma tu setup' },
    { name: 'Periféricos', icon: '⌨', description: 'Cada detalle cuenta' },
  ];

  protected readonly products = PRODUCTS;
  protected readonly searchTerm = signal('');
  protected readonly selectedCategory = signal('Todos');
  protected readonly selectedBrand = signal('Todas');
  protected readonly minPrice = signal(0);
  protected readonly maxPrice = signal(20000);
  protected readonly cartItems = signal<CartItem[]>([]);
  protected readonly cartOpen = signal(false);
  protected readonly toast = signal('');
  protected customerName = '';
  protected customerContact = '';
  protected delivery = '';
  protected quickName = '';
  protected quickContact = '';
  protected quickMessage = '';

  protected readonly brands = computed(() => [...new Set(this.products.map((product) => product.brand))].sort());
  protected readonly filteredProducts = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();
    return this.products.filter((product) => {
      const matchesCategory = this.selectedCategory() === 'Todos' || product.category === this.selectedCategory();
      const matchesBrand = this.selectedBrand() === 'Todas' || product.brand === this.selectedBrand();
      const matchesPrice = product.price >= this.minPrice() && product.price <= this.maxPrice();
      const searchableText = `${product.name} ${product.brand} ${product.description} ${product.specs.join(' ')}`.toLowerCase();
      return matchesCategory && matchesBrand && matchesPrice && (!query || searchableText.includes(query));
    });
  });
  protected readonly cartCount = computed(() => this.cartItems().reduce((count, item) => count + item.quantity, 0));
  protected readonly cartTotal = computed(() =>
    this.cartItems().reduce((total, item) => total + item.product.price * item.quantity, 0),
  );

  protected formatCurrency(amount: number): string {
    return new Intl.NumberFormat('es-BO', {
      style: 'currency',
      currency: 'BOB',
      maximumFractionDigits: 0,
    }).format(amount);
  }

  protected selectCategory(category: string): void {
    this.selectedCategory.set(category);
    document.getElementById('catalogo')?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  }

  protected resetFilters(): void {
    this.searchTerm.set('');
    this.selectedCategory.set('Todos');
    this.selectedBrand.set('Todas');
    this.minPrice.set(0);
    this.maxPrice.set(20000);
  }

  protected addToCart(productId: string): void {
    const product = this.products.find((item) => item.id === productId);
    if (!product) {
      throw new Error(`Unknown product: ${productId}`);
    }

    this.cartItems.update((items) => {
      const existing = items.find((item) => item.product.id === productId);
      return existing
        ? items.map((item) => (item.product.id === productId ? { ...item, quantity: item.quantity + 1 } : item))
        : [...items, { product, quantity: 1 }];
    });
    this.showToast(`${product.name} agregado al carrito`);
  }

  protected changeQuantity(productId: string, change: number): void {
    this.cartItems.update((items) =>
      items
        .map((item) => (item.product.id === productId ? { ...item, quantity: item.quantity + change } : item))
        .filter((item) => item.quantity > 0),
    );
  }

  protected removeFromCart(productId: string): void {
    this.cartItems.update((items) => items.filter((item) => item.product.id !== productId));
  }

  protected openCart(): void {
    this.cartOpen.set(true);
  }

  protected closeCart(): void {
    this.cartOpen.set(false);
  }

  protected sendOrder(): void {
    const items = this.cartItems()
      .map((item) => `- ${item.product.name} x${item.quantity}: ${this.formatCurrency(item.product.price * item.quantity)}`)
      .join('\n');
    const message = [
      'Hola, quiero solicitar este pedido/cotización de TechStore:',
      items,
      `Total estimado: ${this.formatCurrency(this.cartTotal())}`,
      `Nombre: ${this.customerName}`,
      `Contacto: ${this.customerContact}`,
      `Entrega/contacto preferido: ${this.delivery}`,
    ].join('\n');
    this.openWhatsApp(message);
  }

  protected sendQuickMessage(): void {
    const message = `Hola, soy ${this.quickName}. Mi contacto es ${this.quickContact}. ${this.quickMessage}`;
    this.openWhatsApp(message);
  }

  private openWhatsApp(message: string): void {
    const url = `https://wa.me/59175757221?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  private showToast(message: string): void {
    this.toast.set(message);
    window.setTimeout(() => this.toast.set(''), 2600);
  }
}
