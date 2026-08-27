import { Cart } from '@modules/cart/domain/models/cart.aggregate';
import { ProductId } from '@shared/domain/value-object/product-id.vo';
import { Money } from '@shared/domain/value-object/money.vo';
import { Quantity } from '@modules/cart/domain/models/value-objects/quantity.vo';
import { createTestCart } from '@shared/testing/factories/cart.factory';
import { CartStatus } from '@shared/domain/enums/prisma-enums';
import { InvalidQuantityException } from '@modules/cart/domain/exceptions/cart.exceptions';

describe('Cart Aggregate', () => {
  it('should create an active cart', () => {
    const cart = createTestCart();
    expect(cart.status).toBe(CartStatus.ACTIVE);
    expect(cart.items.length).toBe(0);
  });

  it('should add an item to the cart', () => {
    const cart = createTestCart();
    const productId = ProductId.create();
    
    cart.addItem({
      productId,
      productNameEn: 'Test Product',
      productNameAr: 'منتج تجريبي',
      quantity: Quantity.create(2),
      unitPrice: Money.fromDecimal(50),
      unit: 'kg',
      priceUnit: 1,
    });

    expect(cart.items.length).toBe(1);
    expect(cart.totalQuantity).toBe(2);
    expect(cart.totalPriceCents).toBe(10000n); // 2 * 50.00
  });

  it('should update item quantity', () => {
    const cart = createTestCart();
    const productId = ProductId.create();

    cart.addItem({
      productId,
      productNameEn: 'Test Product',
      productNameAr: 'منتج تجريبي',
      quantity: Quantity.create(1),
      unitPrice: Money.fromDecimal(50),
      unit: 'kg',
      priceUnit: 1,
    });

    const cartItemId = cart.items[0].getId();
    cart.updateItemQuantity(cartItemId, Quantity.create(5));

    expect(cart.totalQuantity).toBe(5);
    expect(cart.totalPriceCents).toBe(25000n);
  });
  it('should remove an item', () => {
    const cart = createTestCart();
    const productId = ProductId.create();

    cart.addItem({
      productId,
      productNameEn: 'Test Product',
      productNameAr: 'منتج تجريبي',
      quantity: Quantity.create(1),
      unitPrice: Money.fromDecimal(50),
      unit: 'kg',
      priceUnit: 1,
    });

    const cartItemId = cart.items[0].getId();
    cart.removeItem(cartItemId);

    expect(cart.items.length).toBe(0);
    expect(cart.totalQuantity).toBe(0);
  });

  it('should clear items', () => {
    const cart = createTestCart();
    cart.addItem({
      productId: ProductId.create(),
      productNameEn: 'P1',
      productNameAr: 'منتج 1',
      quantity: Quantity.create(1),
      unitPrice: Money.fromDecimal(10),
      unit: 'kg',
      priceUnit: 1,
    });
    cart.addItem({
      productId: ProductId.create(),
      productNameEn: 'P2',
      productNameAr: 'منتج 2',
      quantity: Quantity.create(1),
      unitPrice: Money.fromDecimal(20),
      unit: 'kg',
      priceUnit: 1,
    });

    cart.clearItems();

    expect(cart.items.length).toBe(0);
    expect(cart.totalPriceCents).toBe(0n);
  });

  describe('Quantity Validation', () => {
    it('should allow fractional quantity (e.g., 0.2 kg)', () => {
      const cart = createTestCart();
      const productId = ProductId.create();

      cart.addItem({
        productId,
        productNameEn: 'Salad Mix',
        productNameAr: 'سلطة مشكلة',
        quantity: Quantity.fromNumber(0.2),
        unitPrice: Money.fromDecimal(100),
        unit: 'kg',
        priceUnit: 1,
      });

      expect(cart.items[0].getQuantityValue()).toBe(0.2);
      expect(cart.totalPriceCents).toBe(2000n); // 0.2 * 10000 cents = 2000 cents
    });

    it('should fail when quantity is less than minQuantity', () => {
      const cart = createTestCart();
      const productId = ProductId.create();

      expect(() => {
        cart.addItem({
          productId,
          productNameEn: 'Salad Mix',
          productNameAr: 'سلطة مشكلة',
          quantity: Quantity.fromNumber(0.1),
          unitPrice: Money.fromDecimal(100),
          unit: 'kg',
          priceUnit: 1,
          minQuantity: 0.2,
        });
      }).toThrow(InvalidQuantityException);
    });

    it('should pass when quantity is equal to minQuantity', () => {
      const cart = createTestCart();
      const productId = ProductId.create();

      cart.addItem({
        productId,
        productNameEn: 'Salad Mix',
        productNameAr: 'سلطة مشكلة',
        quantity: Quantity.fromNumber(0.2),
        unitPrice: Money.fromDecimal(100),
        unit: 'kg',
        priceUnit: 1,
        minQuantity: 0.2,
      });

      expect(cart.items[0].getQuantityValue()).toBe(0.2);
    });
  });
});

