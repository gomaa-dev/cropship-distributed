import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';

import { UserToken, UserTokenProps } from '../../../domain/aggregates/user-token.aggregate';
import {
  UserTokenPersistenceMapper,
  UserTokenPersistenceProps,
} from './user-token-persistence.mapper';

@Injectable()
export class UserTokenPersistenceStrategy extends BasePersistenceStrategy<
  UserToken,
  UserTokenProps,
  UserTokenPersistenceProps,
  Prisma.UserTokenEntityCreateInput,
  Prisma.UserTokenEntityUpdateInput
> {
  toPrismaCreate(domain: UserToken): Prisma.UserTokenEntityCreateInput {
    const props = UserTokenPersistenceMapper.toPersistence(domain);
    return {
      user: { connect: { id: props.userId } },
      refreshToken: props.refreshToken,
      tokenFamily: props.tokenFamily,
      browserInfo: props.browserInfo,
      ipAddress: props.ipAddress,
      createdAt: props.createdAt,
      lastUsedAt: props.lastUsedAt,
      expiresAt: props.expiresAt,
      revokedAt: props.revokedAt,
      isValid: props.isValid,
      revocationReason: props.revocationReason,
      version: props.version,
    };
  }

  toPrismaUpdateWithDiff(
    domain: UserToken,
    original: UserTokenPersistenceProps,
  ): Prisma.UserTokenEntityUpdateInput {
    const current = UserTokenPersistenceMapper.toPersistence(domain);

    return this.computeDiff(original, current, {
      immutableFields: ['id', 'userId', 'refreshToken', 'tokenFamily', 'createdAt', 'version'],
    });
  }
}
