import { UserId } from '@shared/domain/value-object/user-id.vo';
import { createTestOTP } from '@shared/testing/factories/otp.factory';
import { OTP } from '../../../domain/models/otp.aggregate';
import { OTPId } from '../../../domain/value-objects/otp-id.vo';
import { OTPPersistenceMapper } from '../../../infra/mappers/otp-persistence.mapper';

describe('OTPPersistenceMapper (Integration)', () => {
  describe('toPersistence', () => {
    it('should map domain aggregate to persistence model', () => {
      const userIdStr = 'user-123';
      const otp = createTestOTP({
        userId: UserId.fromString(userIdStr),
        code: '123456',
        identifier: '+1234567890',
      });

      const persistence = OTPPersistenceMapper.toPersistence(otp);

      expect(persistence.userId).toBe(userIdStr);
      expect(persistence.code).toBe('123456');
      expect(persistence.identifier).toBe('+1234567890');
      expect(persistence.id).toBeUndefined(); // New OTP has id 0, maps to undefined for auto-increment
    });

    it('should include id when rehydrated', () => {
      const userIdStr = 'user-123';
      const otp = OTP.rehydrate({
        id: OTPId.fromNumber(1),
        userId: UserId.fromString(userIdStr),
        code: '123456',
        identifier: '+1234567890',
        type: 'PHONE_VERIFICATION' as any,
        channel: null,
        isValid: true,
        expiresAt: new Date(),
        verifyAttempts: 0,
        createdAt: new Date(),
        usedAt: null,
        ipAddress: '127.0.0.1',
        version: 1,
      });

      const persistence = OTPPersistenceMapper.toPersistence(otp);

      expect(persistence.id).toBe(1);
    });
  });

  describe('toDomain', () => {
    it('should map persistence model to domain aggregate', () => {
      const now = new Date();
      const userIdStr = 'user-123';
      const raw = {
        id: 1,
        userId: userIdStr,
        code: '123456',
        identifier: '+1234567890',
        type: 'PHONE_VERIFICATION',
        isValid: true,
        expiresAt: now,
        verifyAttempts: 0,
        createdAt: now,
        usedAt: null,
        ipAddress: '127.0.0.1',
        version: 1,
      };

      const domain = OTPPersistenceMapper.toDomain(raw);

      expect(domain.id.toNumber()).toBe(1);
      expect(domain.userId?.toString()).toBe(userIdStr);
      expect(domain.code).toBe('123456');
      expect(domain.identifier).toBe('+1234567890');
      expect(domain.isValid).toBe(true);
      expect(domain.expiresAt.getTime()).toBe(now.getTime());
    });
  });
});
