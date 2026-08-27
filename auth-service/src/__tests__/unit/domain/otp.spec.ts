import { OTPType } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import {
  createTestOTP,
  createTestOTPCommand,
} from '@shared/testing/factories/otp.factory';
import '@shared/testing/utils/expect-domain-event';
import { PhoneVerificationRequestedEvent } from '../../../domain/events/phone-verification-requested.event';
import { OTP } from '../../../domain/models/otp.aggregate';

describe('OTP Aggregate', () => {
  describe('create', () => {
    it('should create a valid OTP with default values', () => {
      const command = createTestOTPCommand();
      const otp = OTP.create(command);

      expect(otp.id).toBeDefined();
      expect(otp.code).toBe(command.code);
      expect(otp.identifier).toBe(command.identifier);
      expect(otp.type).toBe(command.type);
      expect(otp.isValid).toBe(true);
      expect(otp.verifyAttempts).toBe(0);
      expect(otp.createdAt).toBeInstanceOf(Date);
      expect(otp.usedAt).toBeNull();
    });

    it('should throw if code is not 6 digits', () => {
      expect(() => createTestOTP({ code: '123' })).toThrow('OTP must be 6 digits');
      expect(() => createTestOTP({ code: '1234567' })).toThrow('OTP must be 6 digits');
      expect(() => createTestOTP({ code: 'abc123' })).toThrow('OTP must be 6 digits');
    });

    it('should throw if identifier is empty', () => {
      expect(() => createTestOTP({ identifier: '' })).toThrow('OTP requires identifier');
    });
  });

  describe('createPhoneVerification', () => {
    it('should create a phone verification OTP and emit event', () => {
      const params = {
        userId: UserId.fromString('user-123'),
        phoneNumber: '+1234567890',
        code: '123456',
        expiresAt: new Date(Date.now() + 300000),
        ipAddress: '127.0.0.1',
      };

      const otp = OTP.createPhoneVerification(params);

      expect(otp.type).toBe(OTPType.PHONE_VERIFICATION);
      expect(otp.identifier).toBe(params.phoneNumber);
      expect(otp).toHaveEmittedEvent(PhoneVerificationRequestedEvent);
    });
  });

  describe('domain methods', () => {
    it('should increment attempts and invalidate after 3 attempts', () => {
      const otp = createTestOTP();

      otp.incrementAttempts();
      expect(otp.verifyAttempts).toBe(1);
      expect(otp.isValid).toBe(true);

      otp.incrementAttempts();
      expect(otp.verifyAttempts).toBe(2);
      expect(otp.isValid).toBe(true);

      otp.incrementAttempts();
      expect(otp.verifyAttempts).toBe(3);
      expect(otp.isValid).toBe(false);
    });

    it('should mark as used and invalidate', () => {
      const otp = createTestOTP();
      otp.markUsed();

      expect(otp.isValid).toBe(false);
      expect(otp.usedAt).toBeInstanceOf(Date);
    });

    it('should check if expired', () => {
      const pastDate = new Date(Date.now() - 1000);
      const futureDate = new Date(Date.now() + 300000);

      const expiredOtp = createTestOTP({ expiresAt: pastDate });
      const validOtp = createTestOTP({ expiresAt: futureDate });

      expect(expiredOtp.isExpired()).toBe(true);
      expect(validOtp.isExpired()).toBe(false);
    });

    it('should check if can attempt', () => {
      const otp = createTestOTP();

      expect(otp.canAttempt(3)).toBe(true);

      otp.incrementAttempts();
      otp.incrementAttempts();

      expect(otp.canAttempt(3)).toBe(true);

      otp.incrementAttempts();

      expect(otp.canAttempt(3)).toBe(false);
    });
  });
});
