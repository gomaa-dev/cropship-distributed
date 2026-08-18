import { UserId } from '@shared/domain/value-object/user-id.vo';

import { UserToken } from '../aggregates/user-token.aggregate';
import { SessionId, TokenFamily } from '../value-objects';

/**
 * User Token Repository Abstract Class
 * Defines contract for user token (refresh token) data operations
 * Strictly for persistence mapping
 */
export abstract class IUserTokenRepository {
  abstract findById(id: SessionId): Promise<UserToken | null>;
  abstract findByRefreshToken(refreshToken: string): Promise<UserToken | null>;
  abstract findActiveByFamily(tokenFamily: TokenFamily): Promise<UserToken[]>;
  abstract findAllActiveByUser(userId: UserId): Promise<UserToken[]>;
  abstract save(userToken: UserToken): Promise<void>;
  abstract saveMany(userTokens: UserToken[]): Promise<void>;
}


