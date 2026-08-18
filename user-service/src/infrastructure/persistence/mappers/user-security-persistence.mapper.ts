import { Prisma } from '@prisma/client';
import { UserSecurityEntitySchema } from 'generated/zod/modelSchema/UserSecurityEntitySchema';
import { UserId } from '@user/domain/value-objects/user-id.vo';

import { UserSecurity } from '../../../domain/aggregates/entities/user-security.entity';

export class UserSecurityPersistenceMapper {
  /**
   * PERSISTENCE (Flat Row) -> DOMAIN (Rich Entity)
   */
  static toDomain(raw: unknown): UserSecurity {
    // Validate raw input against generated Zod schema
    const data = UserSecurityEntitySchema.parse(raw);

    return UserSecurity.rehydrate({
      id: data.id,
      userId: UserId.fromString(data.userId),
      lastLoginAt: data.lastLoginAt,
      loginCount: data.loginCount,
      lastIp: data.lastIp,
      passwordChangedAt: data.passwordChangedAt,
      failedLoginAttempts: data.failedLoginAttempts,
      lockedUntil: data.lockedUntil,
      lockoutCount: data.lockoutCount,
      version: data.version,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    });
  }

  /**
   * DOMAIN -> PERSISTENCE
   */
  static toPersistence(
    entity: UserSecurity,
  ): Prisma.UserSecurityEntityCreateWithoutUserInput {
    return {
      id: entity.id,
      lastLoginAt: entity.lastLoginAt,
      loginCount: entity.loginCount,
      lastIp: entity.lastIp,
      passwordChangedAt: entity.passwordChangedAt,
      failedLoginAttempts: entity.failedLoginAttempts,
      lockedUntil: entity.lockedUntil,
      lockoutCount: entity.lockoutCount,
      version: entity.version,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }

  static toPersistenceUnchecked(
    entity: UserSecurity,
  ): Prisma.UserSecurityEntityUncheckedCreateInput {
    return {
      id: entity.id,
      userId: entity.userId.value,
      lastLoginAt: entity.lastLoginAt,
      loginCount: entity.loginCount,
      lastIp: entity.lastIp,
      passwordChangedAt: entity.passwordChangedAt,
      failedLoginAttempts: entity.failedLoginAttempts,
      lockedUntil: entity.lockedUntil,
      lockoutCount: entity.lockoutCount,
      version: entity.version,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }
}


