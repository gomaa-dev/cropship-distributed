import { TokenEntitySchema } from 'generated/zod';

import { TokenType, TokenInitiator } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import { Token, TokenProps } from '../../../domain/aggregates/token.aggregate';
import { TokenId } from '../../../domain/value-objects/token-id.vo';

export interface TokenPersistenceProps {
  id?: number;
  userId: string;
  token: string;
  type: TokenType;
  isValid: boolean;
  expiresAt: Date;
  ipAddress: string | null;
  initiatedBy: TokenInitiator;
  createdAt: Date;
  usedAt: Date | null;
  version: number;
}

export class TokenPersistenceMapper {
  static toDomain(raw: unknown): Token {
    const data = TokenEntitySchema.parse(raw);
    const props: TokenProps = {
      id: TokenId.fromNumber(data.id),
      userId: UserId.fromString(data.userId),
      token: data.token,
      type: data.type as TokenType,
      isValid: data.isValid,
      expiresAt: data.expiresAt,
      ipAddress: data.ipAddress,
      initiatedBy: (data.initiatedBy as TokenInitiator) ?? TokenInitiator.USER,
      createdAt: data.createdAt,
      usedAt: data.usedAt ?? null,
      version: data.version,
    };
    return Token.rehydrate(props);
  }

  static toPersistence(token: Token): TokenPersistenceProps {
    return {
      id: token.id.toNumber() === 0 ? undefined : token.id.toNumber(),
      userId: token.userId.value,
      token: token.token,
      type: token.type,
      isValid: token.isValid,
      expiresAt: token.expiresAt,
      ipAddress: token.ipAddress,
      initiatedBy: token.initiatedBy as TokenInitiator,
      createdAt: token.createdAt,
      usedAt: token.usedAt,
      version: token.version,
    };
  }
}
