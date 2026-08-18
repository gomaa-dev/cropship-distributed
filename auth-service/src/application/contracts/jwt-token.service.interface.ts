import { AccessTokenPayload } from '../../domain/types/access-token-payload';

import { AccessTokenContent } from '../../domain/types/access-token-content';
import { RefreshTokenContent } from '../../domain/types/refresh-token-content';
import { RefreshTokenPayload } from '../../domain/types/refresh-token-payload';

/**
 * JWT Token Service Abstract Class
 * Defines contract for JWT token operations
 * Using abstract class for DI - no @Inject() needed
 */
export abstract class IJwtService {
  abstract verifyAsyncRefreshToken(token: string): Promise<RefreshTokenContent>;

  abstract getRefreshPayload(content: RefreshTokenContent): RefreshTokenPayload;
  abstract getAccessPayload(content: AccessTokenContent): AccessTokenPayload;
  abstract signAsyncAccessToken(payload: AccessTokenPayload): Promise<string>;

  abstract signAsyncRefreshToken(payload: RefreshTokenPayload): Promise<string>;

  abstract getRefreshTokenExpirationDate(): Date;

  abstract getAccessTokenExpirationDate(): Date;

  abstract decodeAccessToken(token: string): { jti: string; exp: number };
}

