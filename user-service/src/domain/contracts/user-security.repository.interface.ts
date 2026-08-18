import { UserId } from '@user/domain/value-objects/user-id.vo';
import { AccountLockoutState, UserSecurity } from '../aggregates/entities/user-security.entity';

/**
 * IUserSecurityRepository
 * Abstract repository interface for UserSecurity entity
 *
 * Following Dependency Inversion Principle:
 * - Domain layer defines the interface
 * - Infrastructure layer provides implementation
 */
export abstract class IUserSecurityRepository {
  /**
   * Record a user login
   * Creates security record if it doesn't exist
   */
  abstract recordLogin(userId: UserId, ipAddress?: string): Promise<void>;

  /**
   * Record a failed login attempt
   */
  abstract recordFailedLogin(userId: UserId): Promise<AccountLockoutState>;

  /**
   * Unlock a user account
   */
  abstract unlock(userId: UserId): Promise<void>;

  /**
   * Save a UserSecurity entity
   */
  abstract save(security: UserSecurity): Promise<void>;

  /**
   * Update password changed timestamp
   */
  abstract recordPasswordChange(userId: UserId): Promise<void>;

  /**
   * Get security info for a user
   */
  abstract findByUserId(userId: UserId): Promise<UserSecurity | null>;

  /**
   * Get last login time for a user
   */
  abstract getLastLoginAt(userId: UserId): Promise<Date | null>;

  /**
   * Get login count for a user
   */
  abstract getLoginCount(userId: UserId): Promise<number>;
}


