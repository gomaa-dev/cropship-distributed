import { UserTokenEntitySchema } from 'generated/zod';

import { RevocationReason } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import {
  UserToken,
  UserTokenPersistenceProps,
  UserTokenProps,
} from '../../../domain/aggregates/user-token.aggregate';
import { SessionId, TokenFamily } from '../../../domain/value-objects';

export type { UserTokenPersistenceProps };

export class UserTokenPersistenceMapper {
  static toDomain(raw: unknown): UserToken {
    const data = UserTokenEntitySchema.parse(raw);
    const props: UserTokenProps = {
      id: SessionId.fromNumber(data.id),
      userId: UserId.fromString(data.userId),
      refreshToken: data.refreshToken,
      tokenFamily: TokenFamily.fromString(data.tokenFamily),
      browserInfo: data.browserInfo,
      ipAddress: data.ipAddress,
      createdAt: data.createdAt,
      lastUsedAt: data.lastUsedAt,
      expiresAt: data.expiresAt,
      revokedAt: data.revokedAt,
      isValid: data.isValid,
      revocationReason: data.revocationReason ? (data.revocationReason as RevocationReason) : null,
      version: (data as { version?: number }).version ?? 1,
    };
    return UserToken.rehydrate(props);
  }

  static toPersistence(userToken: UserToken): UserTokenPersistenceProps {
    return {
      id: userToken.id.toNumber() === 0 ? undefined : userToken.id.toNumber(),
      userId: userToken.userId.value,
      refreshToken: userToken.refreshToken,
      tokenFamily: userToken.tokenFamily.toString(),
      browserInfo: userToken.browserInfo,
      ipAddress: userToken.ipAddress,
      createdAt: userToken.createdAt,
      lastUsedAt: userToken.lastUsedAt,
      expiresAt: userToken.expiresAt,
      revokedAt: userToken.revokedAt,
      isValid: userToken.isValid,
      revocationReason: userToken.revocationReason,
      version: userToken.version,
    };
  }
}
