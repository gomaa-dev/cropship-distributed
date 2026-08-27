import { AddressType, UserCountry } from '@shared/domain/enums';

import { UserId } from '@shared/domain/value-object/user-id.vo';
import '@shared/testing/utils/expect-domain-event';
import {
  AddressAddedEvent,
  AddressRemovedEvent,
  CustomerCreatedEvent,
  DefaultAddressChangedEvent,
  LoyaltyPointsAwardedEvent,
  LoyaltyPointsRedeemedEvent,
} from '../../../domain/events/customer';
import { Customer } from '../../../domain/models/customer/customer.aggregate';

describe('Customer Aggregate', () => {
  const userId = UserId.create();

  describe('create', () => {
    it('should create a valid customer profile and emit event', () => {
      const customer = Customer.create(userId);
      expect(customer.id).toBeDefined();
      expect(customer.userId.equals(userId)).toBe(true);
      expect(customer.loyaltyPoints.points).toBe(0);
      expect(customer).toHaveEmittedEvent(CustomerCreatedEvent);
    });
  });

  describe('loyalty points', () => {
    it('should award loyalty points', () => {
      const customer = Customer.create(userId);
      customer.awardLoyaltyPoints(100, 'Purchase bonus');

      expect(customer.loyaltyPoints.points).toBe(100);
      expect(customer).toHaveEmittedEvent(LoyaltyPointsAwardedEvent);
    });

    it('should redeem loyalty points', () => {
      const customer = Customer.create(userId);
      customer.awardLoyaltyPoints(100, 'Signup bonus');

      customer.redeemLoyaltyPoints(40, 'Discount');
      expect(customer.loyaltyPoints.points).toBe(60);
      expect(customer).toHaveEmittedEvent(LoyaltyPointsRedeemedEvent);
    });

    it('should throw if redeeming more than available', () => {
      const customer = Customer.create(userId);
      expect(() => customer.redeemLoyaltyPoints(10, 'Too much')).toThrow(
        /Insufficient loyalty points/,
      );
    });
  });

  describe('addresses', () => {
    it('should add an address and set it as default if it is the first one', () => {
      const customer = Customer.create(userId);
      const addressId = customer.addAddress({
        customerId: customer.id,
        type: AddressType.HOME,
        street: '123 Main St',
        city: 'Cairo',
        country: UserCountry.EG,
      });

      expect(customer.addresses.length).toBe(1);
      expect(customer.defaultAddress?.id.equals(addressId)).toBe(true);
      expect(customer).toHaveEmittedEvent(AddressAddedEvent);
    });

    it('should set default address', () => {
      const customer = Customer.create(userId);
      const id1 = customer.addAddress({
        customerId: customer.id,
        type: AddressType.HOME,
        street: 'Street 1',
        city: 'Cairo',
        country: UserCountry.EG,
      });
      const id2 = customer.addAddress({
        customerId: customer.id,
        type: AddressType.WORK,
        street: 'Street 2',
        city: 'Cairo',
        country: UserCountry.EG,
      });

      expect(customer.defaultAddress?.id.equals(id1)).toBe(true);

      customer.setDefaultAddress(id2);
      expect(customer.defaultAddress?.id.equals(id2)).toBe(true);
      expect(customer).toHaveEmittedEvent(DefaultAddressChangedEvent);
    });

    it('should remove address', () => {
      const customer = Customer.create(userId);
      const id1 = customer.addAddress({
        customerId: customer.id,
        type: AddressType.HOME,
        street: 'Street 1',
        city: 'Cairo',
        country: UserCountry.EG,
      });
      const id2 = customer.addAddress({
        customerId: customer.id,
        type: AddressType.WORK,
        street: 'Street 2',
        city: 'Cairo',
        country: UserCountry.EG,
      });

      customer.setDefaultAddress(id2);
      customer.removeAddress(id1);

      expect(customer.addresses.length).toBe(1);
      expect(customer).toHaveEmittedEvent(AddressRemovedEvent);
    });

    it('should throw if removing default address when others exist', () => {
      const customer = Customer.create(userId);
      const id1 = customer.addAddress({
        customerId: customer.id,
        type: AddressType.HOME,
        street: 'Street 1',
        city: 'Cairo',
        country: UserCountry.EG,
      });
      customer.addAddress({
        customerId: customer.id,
        type: AddressType.WORK,
        street: 'Street 2',
        city: 'Cairo',
        country: UserCountry.EG,
      });

      expect(() => customer.removeAddress(id1)).toThrow(
        'Cannot remove default address. Set another address as default first',
      );
    });
  });

  describe('soft delete', () => {
    it('should mark as deleted', () => {
      const customer = Customer.create(userId);
      customer.softDelete();

      expect(customer.isDeleted).toBe(true);
      expect(customer.isActive).toBe(false);
      expect(customer.deletedAt).toBeInstanceOf(Date);
    });
  });
});
