import { UserCountry, UserRole } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { createTestUser } from '@shared/testing/factories/user.factory';
import { UserPersistenceMapper } from '../../../infra/mappers/user-persistence.mapper';

describe('UserPersistenceMapper (Integration)', () => {
  describe('toPersistence', () => {
    it('should map domain aggregate to persistence model', () => {
      const user = createTestUser({
        email: 'test@example.com',
        name: 'John Doe',
        role: UserRole.CUSTOMER,
      });

      const persistence = UserPersistenceMapper.toPersistence(user);

      expect(persistence.email).toBe('test@example.com');
      expect(persistence.name).toBe('John Doe');
      expect(persistence.role).toBe(UserRole.CUSTOMER);
      expect(persistence.hasCompletedOnboarding).toBe(false);
      expect(persistence.id).toBe(user.id.toString());
    });
  });

  describe('toDomain', () => {
    it('should map persistence model to domain aggregate', () => {
      const now = new Date();
      const raw = {
        id: UserId.create().toString(),
        email: 'test@example.com',
        password: 'hashed-password',
        name: 'Test User',
        phoneNumber: '+1234567890',
        country: UserCountry.EG,
        role: UserRole.CUSTOMER,
        isActive: true,
        emailVerified: true,
        phoneVerified: false,
        hasCompletedOnboarding: true,
        preferredLanguage: 'en',
        timezone: 'UTC',
        createdAt: now,
        updatedAt: now,
        deletedAt: null,
        version: 1,
      };

      const domain = UserPersistenceMapper.toDomain(raw);

      expect(domain.id.toString()).toBe(raw.id);
      expect(domain.email).toBe('test@example.com');
      expect(domain.role).toBe(UserRole.CUSTOMER);
      expect(domain.hasCompletedOnboarding).toBe(true);
      expect(domain.verificationStatus.emailVerified).toBe(true);
    });
  });
});
