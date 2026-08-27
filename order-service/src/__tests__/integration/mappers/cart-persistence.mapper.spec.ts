import { CartPersistenceMapper } from '../../../infra/mappers/cart-persistence.mapper';
import { CartStatus } from '../../../domain/enums/cart-status.enum';

describe('CartPersistenceMapper', () => {
  const cartId = '550e8400-e29b-41d4-a716-446655440000';
  const customerId = '550e8400-e29b-41d4-a716-446655440001';

  const rawData = {
    id: cartId,
    customerId: customerId,
    status: CartStatus.ACTIVE,
    totalQuantity: 1,
    totalPrice: 1000n,
    currency: 'EGP',
    createdAt: new Date(),
    updatedAt: new Date(),
    deletedAt: null,
    deletedBy: null,
    version: 1,
    items: [
      {
        id: 1,
        cartId: cartId,
        productId: 'prod-1',
        quantity: 1,
        unitPrice: 1000n,
        subtotal: 1000n,
        createdAt: new Date(),
        updatedAt: new Date(),
        product: {
          nameEn: 'Test Product',
          nameAr: 'منتج تجريبي'
        }
      }
    ]
  };

  describe('toDomain', () => {
    it('should map raw persistence data to domain aggregate', () => {
      const cart = CartPersistenceMapper.toDomain(rawData);
      
      expect(cart.id.toString()).toBe(rawData.id);
      expect(cart.customerId.toString()).toBe(rawData.customerId);
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].getProductNameEn()).toBe('Test Product');
      expect(cart.items[0].getProductNameAr()).toBe('منتج تجريبي');
      expect(cart.totalPriceCents).toBe(1000n);
    });
  });

  describe('toPersistence', () => {
    it('should map domain aggregate to persistence payload', () => {
      const cart = CartPersistenceMapper.toDomain(rawData);
      const result = CartPersistenceMapper.toPersistence(cart);
      
      expect(result.id).toBe(rawData.id);
      expect(result.customerId).toBe(rawData.customerId);
      expect(result.totalPriceCents).toBe(1000n);
    });
  });
});