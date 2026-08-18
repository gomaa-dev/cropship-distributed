import { UserId } from '@shared/domain/value-object/user-id.vo';
import { AccountLockoutState, UserSecurity } from '../aggregates/entities/user-security.entity';

/**
 * Auth Repository Abstract Class
 * Strictly for persistence mapping
 */
export abstract class IAuthRepository {
  abstract updateLoginInfo(userId: UserId, ipAddress?: string): Promise<void>;
  abstract recordFailedLogin(userId: UserId): Promise<AccountLockoutState>;
  abstract findSecurityByUserId(userId: UserId): Promise<UserSecurity | null>;
}



