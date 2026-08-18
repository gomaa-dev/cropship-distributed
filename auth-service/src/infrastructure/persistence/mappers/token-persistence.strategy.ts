import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { TokenType, TokenInitiator } from '@shared/domain/enums';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';

import { Token, TokenProps } from '../../../domain/aggregates/token.aggregate';
import { TokenPersistenceMapper, TokenPersistenceProps } from './token-persistence.mapper';

@Injectable()
export class TokenPersistenceStrategy extends BasePersistenceStrategy<
  Token,
  TokenProps,
  TokenPersistenceProps,
  Prisma.TokenEntityCreateInput,
  Prisma.TokenEntityUpdateInput
> {
  toPrismaCreate(domain: Token): Prisma.TokenEntityCreateInput {
    const props = TokenPersistenceMapper.toPersistence(domain);
    return {
      user: { connect: { id: props.userId } },
      token: props.token,
      type: props.type,
      isValid: props.isValid,
      expiresAt: props.expiresAt,
      ipAddress: props.ipAddress,
      initiatedBy: props.initiatedBy,
      createdAt: props.createdAt,
      usedAt: props.usedAt,
      version: props.version,
    };
  }

  toPrismaUpdateWithDiff(
    domain: Token,
    original: TokenPersistenceProps,
  ): Prisma.TokenEntityUpdateInput {
    const current = TokenPersistenceMapper.toPersistence(domain);

    return this.computeDiff(original, current, {
      immutableFields: ['id', 'userId', 'token', 'type', 'createdAt', 'version'],
    }) as Prisma.TokenEntityUpdateInput;
  }
}
