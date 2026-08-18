import { UserEntitySchema } from 'generated/zod/modelSchema/UserEntitySchema';
import { UserId } from '@user/domain/value-objects/user-id.vo';

import { UserCountry, UserRole } from '@shared/domain/enums';

import { User, UserPersistenceProps } from '../../../domain/aggregates/user.aggregate';
import { VerificationStatus } from '../../../domain/aggregates/value-objects/verification-status.vo';

export type { UserPersistenceProps };

/**
 * Maps between the Domain Aggregate and the Database Row (Entity).
 * Follows the same pattern as CustomerPersistenceMapper for consistency.
 */
export class UserPersistenceMapper {
  /**
   * PERSISTENCE (Flat Row) -> DOMAIN (Rich Aggregate)
   * REFACTORED: Removed notification preferences and login tracking
   */
  static toDomain(raw: unknown): User {
    // Validate raw input against generated Zod schema
    const data = UserEntitySchema.parse(raw);

    return User.rehydrate({
      id: UserId.fromString(data.id),
      email: data.email,
      passwordHash: data.password,
      name: data.name,
      phoneNumber: data.phoneNumber,
      country: data.country as UserCountry,
      role: data.role as UserRole,

      // Localization (Identity-level)
      preferredLanguage: data.preferredLanguage,
      timezone: data.timezone,

      isActive: data.isActive,
      hasCompletedOnboarding: data.hasCompletedOnboarding,
      isDeleted: !!data.deletedAt,

      // Value Objects
      verificationStatus: VerificationStatus.rehydrate({
        emailVerified: data.emailVerified,
        phoneVerified: data.phoneVerified,
      }),

      // Metadata
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
      deletedAt: data.deletedAt,
      version: data.version,
    });
  }

  /**
   * Convert multiple database records to domain models
   */
  static toDomainMany(raw: unknown[]): User[] {
    return raw.map((item) => this.toDomain(item));
  }

  /**
   * DOMAIN (Rich Aggregate) -> PERSISTENCE (Flat Object)
   * Returns a plain object that can be used with Prisma.
   * REFACTORED: Removed notification preferences and login tracking
   */
  static toPersistence(user: User): UserPersistenceProps {
    const verify = user.verificationStatus;

    return {
      id: user.id.value,
      email: user.email,
      password: user.passwordHash,
      name: user.name,
      phoneNumber: user.phoneNumber,
      country: user.country,
      role: user.role,
      isActive: user.isActive,
      hasCompletedOnboarding: user.hasCompletedOnboarding,

      // Localization (Identity-level)
      preferredLanguage: user.preferredLanguage,
      timezone: user.timezone,

      // Verification
      emailVerified: verify.emailVerified,
      phoneVerified: verify.phoneVerified,

      // Metadata
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      deletedAt: user.isDeleted ? user.deletedAt || new Date() : null,
      version: user.version,
    };
  }
}


