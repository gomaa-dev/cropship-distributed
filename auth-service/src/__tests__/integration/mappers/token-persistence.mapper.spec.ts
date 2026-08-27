import { UserId } from '@shared/domain/value-object/user-id.vo';
import { TokenType } from '@shared/domain/enums';
import { createTestToken } from '@shared/testing/factories/token.factory';
import { TokenPersistenceMapper } from '../../../infra/mappers/token-persistence.mapper';

describe('TokenPersistenceMapper (Integration)', () => {
  describe('toPersistence', () => {
    it('should map domain aggregate to persistence model', () => {
      const userIdStr = 'user-123';
      const token = createTestToken({
        userId: UserId.fromString(userIdStr),
        token: 'secret-token',
        type: TokenType.PASSWORD_RESET,
      });

      const persistence = TokenPersistenceMapper.toPersistence(token);

      expect(persistence.userId).toBe(userIdStr);
      expect(persistence.token).toBe('secret-token');
      expect(persistence.type).toBe(TokenType.PASSWORD_RESET);
      expect(persistence.id).toBeUndefined();
    });
  });

  describe('toDomain', () => {
    it('should map persistence model to domain aggregate', () => {
      const now = new Date();
      const userIdStr = 'user-123';
      const raw = {
        id: 1,
        userId: userIdStr,
        token: 'secret-token',
        type: 'PASSWORD_RESET',
        isValid: true,
        expiresAt: now,
        ipAddress: '127.0.0.1',
        createdAt: now,
        usedAt: null,
        version: 1,
      };

      const domain = TokenPersistenceMapper.toDomain(raw);

      expect(domain.id.toNumber()).toBe(1);
      expect(domain.userId.toString()).toBe(userIdStr);
      expect(domain.token).toBe('secret-token');
      expect(domain.type).toBe(TokenType.PASSWORD_RESET);
    });
  });
});
