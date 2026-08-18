import { TokenType } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import { Token } from '../aggregates/token.aggregate';
import { TokenId } from '../value-objects/token-id.vo';

/**
 * Token Repository Abstract Class
 * Strictly for persistence mapping
 */
export abstract class ITokenRepository {
  abstract findById(id: TokenId): Promise<Token | null>;
  abstract findByToken(token: string): Promise<Token | null>;
  abstract findAllActiveByUser(userId: UserId, type?: TokenType): Promise<Token[]>;
  abstract save(token: Token): Promise<void>;
  abstract saveMany(tokens: Token[]): Promise<void>;
}


