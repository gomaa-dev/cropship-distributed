import { Injectable } from '@nestjs/common';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { IUserSecurityRepository } from '../../../domain/contracts/user-security.repository.interface';
import { UserSecurity, AccountLockoutState } from '../../../domain/aggregates/entities/user-security.entity';
import { UserSecurityPersistenceMapper } from '../mappers/user-security-persistence.mapper';

/**
 * UserSecurityRepository Implementation
 * Handles high-frequency write operations (login tracking)
 * Separated from UserRepository to prevent row locking on critical User table
 * 
 * Implements IUserSecurityRepository following Dependency Inversion Principle
 */
@Injectable()
export class UserSecurityRepository implements IUserSecurityRepository {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Record a user login
   * Creates security record if it doesn't exist
   */
  async recordLogin(userId: UserId, ipAddress?: string): Promise<void> {
    const existing = await this.findByUserId(userId);

    if (existing) {
      existing.recordLogin(ipAddress);
      await this.save(existing);
    } else {
      const security = UserSecurity.create({
        userId,
        ipAddress,
      });
      const persistence = UserSecurityPersistenceMapper.toPersistenceUnchecked(security);
      await this.prisma.userSecurityEntity.create({
        data: persistence,
      });
    }
  }

  /**
   * Record a failed login attempt
   */
  async recordFailedLogin(userId: UserId): Promise<AccountLockoutState> {
    const existing = await this.findByUserId(userId);

    if (existing) {
      const result = existing.recordFailedLogin(); // Uses default 5 attempts, 30m base
      await this.save(existing);
      return result;
    } else {
      // Create new security record if not exists
      const security = UserSecurity.rehydrate({
        id: crypto.randomUUID(),
        userId,
        lastLoginAt: null,
        loginCount: 0,
        lastIp: null,
        passwordChangedAt: null,
        failedLoginAttempts: 1,
        lockedUntil: null,
        lockoutCount: 0,
        version: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      const persistence = UserSecurityPersistenceMapper.toPersistenceUnchecked(security);
      await this.prisma.userSecurityEntity.create({
        data: persistence,
      });
      return { wasLocked: false, lockedUntil: null };
    }
  }

  /**
   * Unlock a user account
   */
  async unlock(userId: UserId): Promise<void> {
    const existing = await this.findByUserId(userId);

    if (existing) {
      existing.unlock();
      await this.save(existing);
    }
  }

  /**
   * Save a UserSecurity entity with Optimistic Concurrency Control
   */
  async save(security: UserSecurity): Promise<void> {
    const persistence = UserSecurityPersistenceMapper.toPersistenceUnchecked(security);
    const { version, id, ...data } = persistence;

    await this.prisma.userSecurityEntity.update({
      where: {
        id_version: {
          id: security.id,
          version: security.version, // OCC Check
        },
      },
      data: {
        ...data,
        version: { increment: 1 },
      },
    });

    // Synchronize version in memory
    security.incrementVersion();
  }

  /**
   * Update password changed timestamp
   */
  async recordPasswordChange(userId: UserId): Promise<void> {
    const existing = await this.findByUserId(userId);

    if (existing) {
      existing.recordPasswordChange();
      await this.save(existing);
    } else {
      // Should ideally not happen if recordLogin was called at least once
      const security = UserSecurity.rehydrate({
        id: crypto.randomUUID(),
        userId,
        lastLoginAt: null,
        loginCount: 0,
        lastIp: null,
        passwordChangedAt: new Date(),
        failedLoginAttempts: 0,
        lockedUntil: null,
        lockoutCount: 0,
        version: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      const persistence = UserSecurityPersistenceMapper.toPersistenceUnchecked(security);
      await this.prisma.userSecurityEntity.create({
        data: persistence,
      });
    }
  }

  /**
   * Get security info for a user
   */
  async findByUserId(userId: UserId): Promise<UserSecurity | null> {
    const raw = await this.prisma.userSecurityEntity.findUnique({
      where: { userId: userId.value },
    });

    if (!raw) return null;

    return UserSecurityPersistenceMapper.toDomain(raw);
  }

  /**
   * Get last login time for a user
   */
  async getLastLoginAt(userId: UserId): Promise<Date | null> {
    const security = await this.findByUserId(userId);
    return security?.lastLoginAt || null;
  }

  /**
   * Get login count for a user
   */
  async getLoginCount(userId: UserId): Promise<number> {
    const security = await this.findByUserId(userId);
    return security?.loginCount || 0;
  }
}

