import { CustomerId } from '@shared/domain/value-object/customer-id.vo';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { createTestCustomer } from '@shared/testing/factories/customer.factory';
import { CustomerPersistenceMapper } from '../../../infra/mappers/customer/customer-persistence.mapper';

describe('CustomerPersistenceMapper (Integration)', () => {
  describe('toPersistence', () => {
    it('should map domain aggregate to persistence model', () => {
      const customer = createTestCustomer({
        userId: UserId.create().toString(),
      });

      const persistence = CustomerPersistenceMapper.toPersistence(customer);

      expect(persistence.id).toBe(customer.id.toString());
      expect(persistence.userId).toBe(customer.userId.toString());
      expect(persistence.loyaltyPoints).toBe(customer.loyaltyPoints.points);
    });
  });

  describe('toDomain', () => {
    it('should map persistence model to domain aggregate', () => {
      const now = new Date();
      const raw = {
        id: CustomerId.create().toString(),
        userId: UserId.create().toString(),
        type: 'CONSUMER',
        loyaltyPoints: 100,
        createdAt: now,
        updatedAt: now,
        deletedAt: null,
        version: 1,
        subscriptionPlanId: null,
        ActiveSubscriptionEntity: null,
        addresses: [],
      };

      const domain = CustomerPersistenceMapper.toDomain(raw);

      expect(domain.id.toString()).toBe(raw.id);
      expect(domain.userId.toString()).toBe(raw.userId);
      expect(domain.loyaltyPoints.points).toBe(100);
    });
  });
});
