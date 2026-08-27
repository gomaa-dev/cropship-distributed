import { Cart, CartPersistenceProps } from '../../../domain/models/cart.aggregate';
import { CartPersistenceStrategy } from '../../../infra/mappers/cart-persistence.strategy';
import { CartId } from '@shared/domain/value-object/cart-id.vo';
import { CustomerId } from '@shared/domain/value-object/customer-id.vo';
import { CartStatus } from '../../../domain/enums/cart-status.enum';

describe('CartPersistenceStrategy', () => {
  const cartId = '550e8400-e29b-41d4-a716-446655440000';
  const customerId = '550e8400-e29b-41d4-a716-446655440001';
  
  let strategy: CartPersistenceStrategy;
  let mockCart: any;

  beforeEach(() => {
    strategy = new CartPersistenceStrategy();
    
    const persistenceData = {
      id: cartId,
      customerId: customerId,
      status: CartStatus.ACTIVE,
      totalQuantity: 2,
      totalPriceCents: 2000n,
      currency: 'EGP',
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
      deletedBy: null,
      version: 1,
      items: [
        {
          id: 1,
          productId: 'prod-1',
          quantity: 1,
          unitPrice: 1000n,
          subtotal: 1000n,
          createdAt: new Date(),
          updatedAt: new Date(),
          toPersistence: () => ({
            id: 1,
            productId: 'prod-1',
            quantity: 1,
            unitPrice: 1000n,
            subtotal: 1000n,
            createdAt: new Date(),
            updatedAt: new Date(),
          })
        },
        {
          id: 0, // New item
          productId: 'prod-2',
          quantity: 1,
          unitPrice: 1000n,
          subtotal: 1000n,
          createdAt: new Date(),
          updatedAt: new Date(),
          toPersistence: () => ({
            id: 0,
            productId: 'prod-2',
            quantity: 1,
            unitPrice: 1000n,
            subtotal: 1000n,
            createdAt: new Date(),
            updatedAt: new Date(),
          })
        }
      ]
    };

    mockCart = {
      id: CartId.fromString(cartId),
      customerId: CustomerId.fromString(customerId),
      status: CartStatus.ACTIVE,
      version: 1,
      items: persistenceData.items,
      pullEvents: jest.fn().mockReturnValue([]),
      toObject: jest.fn().mockReturnValue({
        id: CartId.fromString(cartId),
        customerId: CustomerId.fromString(customerId),
        status: CartStatus.ACTIVE,
        totalQuantity: 2,
        totalPriceCents: 2000n,
        currency: 'EGP',
        createdAt: persistenceData.createdAt,
        updatedAt: persistenceData.updatedAt,
        deletedAt: null,
        deletedBy: null,
        version: 1,
        items: persistenceData.items
      })
    };
  });

  describe('toPrismaCreate', () => {
    it('should create a valid Prisma create payload', () => {
      const result = strategy.toPrismaCreate(mockCart as Cart) as any;
      
      expect(result.id).toBe(cartId);
      expect(result.customer.connect.id).toBe(customerId);
      expect(result.items.create).toHaveLength(2);
      expect(result.items.create[0].productId).toBe('prod-1');
    });
  });

  describe('toPrismaUpdateWithDiff', () => {
    it('should correctly identify create, update, and delete operations', () => {
      const original: CartPersistenceProps = {
        id: cartId,
        customerId: customerId,
        status: CartStatus.ACTIVE,
        totalQuantity: 2,
        totalPriceCents: 2000n,
        currency: 'EGP',
        createdAt: new Date(),
        updatedAt: new Date(),
        deletedAt: null,
        deletedBy: null,
        version: 1,
        items: []
      };

      const existingItemIds = [
        { id: 1, productId: 'prod-1' },
        { id: 3, productId: 'prod-3' }
      ]; // 1 should be updated, 3 should be deleted, prod-2 (id 0) should be created
      
      const result = strategy.toPrismaUpdateWithDiff(mockCart as Cart, original) as any;
      
      expect(result.items.deleteMany).toBeDefined();
      expect(result.items.deleteMany.id.in).toContain(3);
      
      expect(result.items.create).toHaveLength(1);
      expect(result.items.create[0].productId).toBe('prod-2');
      
      expect(result.items.update).toHaveLength(1);
      expect(result.items.update[0].where.id).toBe(1);
    });
  });
});
