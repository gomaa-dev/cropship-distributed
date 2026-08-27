import { SupplierType } from '@shared/domain/enums';

import { UserId } from '@shared/domain/value-object/user-id.vo';
import '@shared/testing/utils/expect-domain-event';
import { CreateFarmerCommand } from '../../../application/commands/create-farmer.command';
import { SupplierCreatedEvent } from '../../../domain/events/supplier-created.event';
import { Farmer } from '../../../domain/models/farmer.entity';

describe('Farmer Entity', () => {
  const userId = UserId.create();

  describe('create', () => {
    it('should create a valid farmer and emit SupplierCreatedEvent', () => {
      const command: CreateFarmerCommand = {
        userId: userId.value,
        businessName: 'Happy Farm',
        location: 'Cairo',
        contactPhone: '123456789',
        contactEmail: 'farm@test.com',
        farmSize: 10,
        farmType: 'organic',
      };

      const farmer = Farmer.create(command);

      expect(farmer.id).toBeDefined();
      expect(farmer.userId.equals(userId)).toBe(true);
      expect(farmer.businessName).toBe('Happy Farm');
      expect(farmer.type).toBe(SupplierType.FARMER);
      expect(farmer.farmSize).toBe(10);
      expect(farmer.farmType).toBe('organic');
      expect(farmer.isVerified).toBe(false);
      expect(farmer).toHaveEmittedEvent(SupplierCreatedEvent);
    });

    it('should throw if business name is empty', () => {
      const command: CreateFarmerCommand = {
        userId: userId.value,
        businessName: '',
        location: 'Cairo',
      };

      expect(() => Farmer.create(command)).toThrow('Business name is required and cannot be empty');
    });

    it('should throw if farm size is negative', () => {
      const command: CreateFarmerCommand = {
        userId: userId.value,
        businessName: 'Bad Farm',
        location: 'Cairo',
        farmSize: -1,
      };

      expect(() => Farmer.create(command)).toThrow('Farm size must be greater than 0');
    });
  });

  describe('verification', () => {
    it('should verify farmer', () => {
      const command: CreateFarmerCommand = {
        userId: userId.value,
        businessName: 'Test Farm',
      };
      const farmer = Farmer.create(command);

      farmer.verify('All documents valid');

      expect(farmer.isVerified).toBe(true);
      expect(farmer.verificationNotes).toBe('All documents valid');
      expect(farmer.verificationDate).toBeInstanceOf(Date);
    });

    it('should revoke verification', () => {
      const command: CreateFarmerCommand = {
        userId: userId.value,
        businessName: 'Test Farm',
      };
      const farmer = Farmer.create(command);
      farmer.verify('OK');

      farmer.revokeVerification('Invalid documents');

      expect(farmer.isVerified).toBe(false);
      expect(farmer.verificationNotes).toBe('Invalid documents');
      expect(farmer.verificationDate).toBeNull();
    });
  });
});
