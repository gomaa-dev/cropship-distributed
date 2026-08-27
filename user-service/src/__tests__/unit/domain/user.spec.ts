import { UserRole } from '@shared/domain/enums';

import { createTestUser } from '@shared/testing/factories/user.factory';
import '@shared/testing/utils/expect-domain-event';
import {
  UserCreatedEvent,
  UserDeactivatedEvent,
  UserEmailVerifiedEvent,
  UserPhoneVerifiedEvent,
  UserProfileUpdatedEvent,
  UserReactivatedEvent,
} from '../../../domain/events/user';
import {
  PhoneNumberRequiredException,
  UserInvariantViolationError,
} from '../../../domain/exceptions/user.exceptions';

describe('User Aggregate', () => {
  describe('create', () => {
    it('should create a valid user and emit UserCreatedEvent', () => {
      const user = createTestUser({
        email: 'test@example.com',
        name: 'Test User',
      });

      expect(user.id).toBeDefined();
      expect(user.email).toBe('test@example.com');
      expect(user.name).toBe('Test User');
      expect(user.isActive).toBe(true);
      expect(user.isDeleted).toBe(false);
      expect(user).toHaveEmittedEvent(UserCreatedEvent);
    });

    it('should normalize email on creation', () => {
      const user = createTestUser({ email: '  TEST@Example.COM  ' });
      expect(user.email).toBe('test@example.com');
    });

    it('should throw if drivers are created without phone number', () => {
      expect(() =>
        createTestUser({
          role: UserRole.DRIVER,
          phoneNumber: '',
        }),
      ).toThrow(PhoneNumberRequiredException);
    });

    it('should throw if customers are created without phone number', () => {
      expect(() =>
        createTestUser({
          role: UserRole.CUSTOMER,
          phoneNumber: '',
        }),
      ).toThrow(PhoneNumberRequiredException);
    });
  });

  describe('updateProfile', () => {
    it('should update profile fields and emit UserProfileUpdatedEvent', () => {
      const user = createTestUser();
      user.updateProfile({ name: 'New Name', timezone: 'Africa/Cairo' });

      expect(user.name).toBe('New Name');
      expect(user.timezone).toBe('Africa/Cairo');
      expect(user).toHaveEmittedEvent(UserProfileUpdatedEvent);
    });

    it('should reset phone verification when phone number changes', () => {
      const user = createTestUser({ phoneNumber: '+1111111111' });
      user.verifyPhone();
      expect(user.verificationStatus.phoneVerified).toBe(true);

      user.updateProfile({ phoneNumber: '+2222222222' });
      expect(user.phoneNumber).toBe('+2222222222');
      expect(user.verificationStatus.phoneVerified).toBe(false);
    });
  });

  describe('verification', () => {
    it('should verify email', () => {
      const user = createTestUser();
      expect(user.verificationStatus.emailVerified).toBe(false);

      user.verifyEmail();
      expect(user.verificationStatus.emailVerified).toBe(true);
      expect(user).toHaveEmittedEvent(UserEmailVerifiedEvent);
    });

    it('should verify phone', () => {
      const user = createTestUser({ phoneNumber: '+1234567890' });
      user.verifyPhone();
      expect(user.verificationStatus.phoneVerified).toBe(true);
      expect(user).toHaveEmittedEvent(UserPhoneVerifiedEvent);
    });

    it('should throw if verifying phone without phone number', () => {
      const user = createTestUser({ role: UserRole.ADMIN, phoneNumber: '' });
      expect(() => user.verifyPhone()).toThrow();
    });
  });

  describe('account status', () => {
    it('should deactivate and reactivate', () => {
      const user = createTestUser();

      user.deactivate();
      expect(user.isActive).toBe(false);
      expect(user).toHaveEmittedEvent(UserDeactivatedEvent);

      user.reactivate();
      expect(user.isActive).toBe(true);
      expect(user).toHaveEmittedEvent(UserReactivatedEvent);
    });

    it('should soft delete', () => {
      const user = createTestUser();
      user.delete();

      expect(user.isDeleted).toBe(true);
      expect(user.isActive).toBe(false);
      expect(user.deletedAt).toBeInstanceOf(Date);
    });

    it('should throw if reactivating a deleted user', () => {
      const user = createTestUser();
      user.delete();
      expect(() => user.reactivate()).toThrow(UserInvariantViolationError);
    });
  });

  describe('standing and permissions', () => {
    it('should check if in good standing', () => {
      const user = createTestUser();
      expect(user.isInGoodStanding()).toBe(false); // Email not verified yet

      user.verifyEmail();
      expect(user.isInGoodStanding()).toBe(true);

      user.deactivate();
      expect(user.isInGoodStanding()).toBe(false);
    });

    it('should check if can place orders', () => {
      const user = createTestUser({ role: UserRole.CUSTOMER, phoneNumber: '+1234567890' });
      user.verifyEmail();
      user.verifyPhone();

      expect(user.canPlaceOrders()).toBe(true);
    });
  });
});
