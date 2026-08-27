import { SupplierType } from '@shared/domain/enums';

import { UserId } from '@shared/domain/value-object/user-id.vo';
import '@shared/testing/utils/expect-domain-event';
import { CreateWholesalerCommand } from '../../../application/commands/create-wholesaler.command';
import { SupplierCreatedEvent } from '../../../domain/events/supplier-created.event';
import { Wholesaler } from '../../../domain/models/wholesaler.entity';

describe('Wholesaler Entity', () => {
  const userId = UserId.create();

  describe('create', () => {
    it('should create a valid wholesaler and emit SupplierCreatedEvent', () => {
      const command: CreateWholesalerCommand = {
        userId: userId.value,
        businessName: 'Global Wholesale',
        location: 'Giza',
        contactPhone: '987654321',
        contactEmail: 'wholesale@test.com',
        warehouseSize: 500,
        storageCapacity: 10000,
        tradeLicense: 'TL123',
        taxNumber: 'TAX456',
        deliveryRadius: 50,
        minOrderQuantity: 100,
        supplierCount: 5,
      };

      const wholesaler = Wholesaler.create(command);

      expect(wholesaler.id).toBeDefined();
      expect(wholesaler.userId.equals(userId)).toBe(true);
      expect(wholesaler.businessName).toBe('Global Wholesale');
      expect(wholesaler.type).toBe(SupplierType.WHOLESALER);
      expect(wholesaler.warehouseSize).toBe(500);
      expect(wholesaler.storageCapacity).toBe(10000);
      expect(wholesaler.isVerified).toBe(false);
      expect(wholesaler).toHaveEmittedEvent(SupplierCreatedEvent);
    });
  });
});
