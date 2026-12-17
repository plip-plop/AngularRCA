import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductCard } from './product-card';
import { Product } from './product';

describe('ProductCard', () => {
  let component: ProductCard;
  let fixture: ComponentFixture<ProductCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductCard);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('product', {
      id: 'ID',
      title: 'TITLE',
      description: 'DESC',
      photo: 'PHOTO',
      price: 10,
      stock: 2,
    } as Product);

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('It should display the product photo as image url', () => {
    const image = (fixture.nativeElement as HTMLElement).querySelector('img');
    expect(image?.src).toContain('PHOTO');
  });

  it('It should display the product description', () => {
    const small = (fixture.nativeElement as HTMLElement).querySelector('small');
    expect(small?.textContent).toBe('DESC');
  });

  it('It should display the product title', () => {
    const anchor = (fixture.nativeElement as HTMLElement).querySelector('.card-link');
    expect(anchor?.textContent).toBe('TITLE');
  });

  it('It should display the product price', () => {
    const prix = (fixture.nativeElement as HTMLElement).querySelector('.card-text');
    expect(prix?.textContent).toContain(10);
  });

  it('It should emit addToBasket event with the given product when the button is clicked', () => {
    // Spy on the emit method of the addToBasket output with vi.spyOn to check that it is called with the product
    // Given
    const button = (fixture.nativeElement as HTMLElement).querySelector('button');
    const emitSpy = vi.spyOn(component.addToBasket, 'emit');
    // When
    button?.click();

    // Then
    expect(emitSpy).toHaveBeenCalledExactlyOnceWith(component.product());
  });
});
