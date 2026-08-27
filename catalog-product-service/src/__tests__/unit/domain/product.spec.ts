import { createTestProduct } from '@shared/testing/factories/product.factory';
import { InventoryChangeReason } from '@shared/domain/enums';
import '@shared/testing/utils/expect-domain-event';
import {
  ProductNameUpdatedEvent,
  ProductPriceUpdatedEvent,
  StockAddedEvent,
  StockRemovedEvent,
  ProductDeletedEvent,
  ProductReviewAddedEvent
} from '../../../domain/events';

describe('Product Aggregate', () => {
  describe('create', () => {
    it('should create a valid product', () => {
      const product = createTestProduct({
        nameEn: 'Organic Tomatoes',
        nameAr: 'طماطم عضوية',
        price: 500, // $5.00
      });

      expect(product.id).toBeDefined();
      expect(product.nameEn).toBe('Organic Tomatoes');
      expect(product.nameAr).toBe('طماطم عضوية');
      expect(product.price.cents).toBe(500n);
      expect(product.isActive).toBe(true);
    });

    it('should throw if English name is empty', () => {
      expect(() => createTestProduct({ nameEn: '' })).toThrow('Product name (English) cannot be empty');
    });

    it('should throw if Arabic name is empty', () => {
      expect(() => createTestProduct({ nameAr: '' })).toThrow('Product name (Arabic) cannot be empty');
    });

    it('should throw if price is not positive', () => {
      expect(() => createTestProduct({ price: 0 })).toThrow('Product price must be positive');
    });
  });

  describe('commands', () => {
    it('should update name and emit event', () => {
      const product = createTestProduct({ nameEn: 'Old Name' });
      product.updateName('New Name', 'اسم جديد');
      
      expect(product.nameEn).toBe('New Name');
      expect(product.nameAr).toBe('اسم جديد');
      expect(product).toHaveEmittedEvent(ProductNameUpdatedEvent);
    });

    it('should update price and emit event', () => {
      const product = createTestProduct({ price: 1000 });
      product.updatePrice(15, 1, 'admin-1'); // $15.00
      
      expect(Number(product.price.cents)).toBe(1500);
      expect(product).toHaveEmittedEvent(ProductPriceUpdatedEvent);
    });

    it('should add stock and emit event', () => {
      const product = createTestProduct({ initialStock: 10, minStock: 0 });
      product.addStock(5, InventoryChangeReason.RESTOCK, 'supplier-1');
      
      expect(product.currentStock).toBe(15);
      expect(product).toHaveEmittedEvent(StockAddedEvent);
    });

    it('should remove stock and emit event', () => {
      const product = createTestProduct({ initialStock: 10, minStock: 0 });
      product.removeStock(3, InventoryChangeReason.SALE, 'system', 'order-1');
      
      expect(product.currentStock).toBe(7);
      expect(product).toHaveEmittedEvent(StockRemovedEvent);
    });

    it('should throw if removing more stock than available', () => {
      const product = createTestProduct({ initialStock: 5, minStock: 0 });
      expect(() => product.removeStock(10, InventoryChangeReason.SALE, 'system'))
        .toThrow(/Insufficient stock/);
    });

    it('should add review and update rating', () => {
      const product = createTestProduct();
      product.addReview(5, 'customer-1', 'Great!');
      
      expect(product.totalReviews).toBe(1);
      expect(product.ratingValue).toBe(5);
      expect(product).toHaveEmittedEvent(ProductReviewAddedEvent);

      product.addReview(3, 'customer-2', 'Okay');
      expect(product.totalReviews).toBe(2);
      expect(product.ratingValue).toBe(4); // (5+3)/2
    });

    it('should soft delete and emit event', () => {
      const product = createTestProduct();
      product.softDelete('admin-1');
      
      expect(product.isDeleted).toBe(true);
      expect(product.isActive).toBe(false);
      expect(product).toHaveEmittedEvent(ProductDeletedEvent);
    });
  });

  describe('business rules', () => {
    it('should check if available for purchase', () => {
      const product = createTestProduct({ initialStock: 10, minStock: 0 });
      expect(product.isAvailableForPurchase()).toBe(true);

      product.deactivate();
      expect(product.isAvailableForPurchase()).toBe(false);

      product.activate();
      product.removeStock(10, InventoryChangeReason.ADJUSTMENT, 'admin');
      expect(product.isAvailableForPurchase()).toBe(false); // Out of stock
    });
  });
});
