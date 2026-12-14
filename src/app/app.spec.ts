import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the Nova Tech storefront', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('La tecnología');
    expect(compiled.querySelector('#catalogo')).toBeTruthy();
  });

  it('should filter products by category and search term', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelectorAll('.product-card').length).toBe(8);
    compiled.querySelector<HTMLButtonElement>('.category-tabs button:nth-child(3)')?.click();
    fixture.detectChanges();
    expect(compiled.querySelectorAll('.product-card').length).toBe(2);

    const search = compiled.querySelector<HTMLInputElement>('.search-box input');
    expect(search).not.toBeNull();
    if (search) {
      search.value = 'Zenbook';
      search.dispatchEvent(new Event('input'));
    }
    fixture.detectChanges();
    expect(compiled.querySelectorAll('.product-card').length).toBe(1);
    expect(compiled.querySelector('.product-card h3')?.textContent).toContain('Zenbook');
  });

  it('should filter products inside a minimum and maximum price range', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const minimum = compiled.querySelector<HTMLInputElement>('#price-min');
    const maximum = compiled.querySelector<HTMLInputElement>('#price-range');

    expect(minimum).not.toBeNull();
    expect(maximum).not.toBeNull();
    if (minimum && maximum) {
      minimum.value = '4000';
      minimum.dispatchEvent(new Event('input'));
      maximum.value = '5000';
      maximum.dispatchEvent(new Event('input'));
    }
    fixture.detectChanges();

    expect(compiled.querySelectorAll('.product-card').length).toBe(1);
    expect(compiled.querySelector('.product-card h3')?.textContent).toContain('Vivobook');
  });

  it('should add products to the cart and update quantity', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    compiled.querySelector<HTMLButtonElement>('.add-button')?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.cart-count')?.textContent?.trim()).toBe('1');

    compiled.querySelector<HTMLButtonElement>('.cart-button')?.click();
    fixture.detectChanges();
    expect(compiled.querySelectorAll('.cart-item').length).toBe(1);
    compiled.querySelector<HTMLButtonElement>('.quantity-control button:last-child')?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.quantity-control span')?.textContent?.trim()).toBe('2');
  });
});
