import { TokenType } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import {
  createTestToken,
  createTestTokenCommand,
} from '@shared/testing/factories/token.factory';
import '@shared/testing/utils/expect-domain-event';
import { PasswordResetRequestedEvent } from '../../../domain/events/password-reset-requested.event';
import { Token } from '../../../domain/models/token.aggregate';

describe('Token Aggregate', () => {
  describe('create', () => {
    it('should create a valid Token with default values', () => {
      const command = createTestTokenCommand();
      const token = Token.create(command);

      expect(token.id).toBeDefined();
      expect(token.token).toBe(command.token);
      expect(token.userId).toBe(command.userId);
      expect(token.type).toBe(command.type);
      expect(token.isValid).toBe(true);
      expect(token.createdAt).toBeInstanceOf(Date);
      expect(token.usedAt).toBeNull();
    });

    it('should throw if token is empty', () => {
      expect(() => createTestToken({ token: '' })).toThrow('Token cannot be empty');
    });

    it('should throw if userId is empty', () => {
      expect(() => createTestToken({ userId: null as any })).toThrow('UserId cannot be empty');
    });
  });

  describe('Named Factories', () => {
    it('should create password reset token and emit event', () => {
      const params = {
        userId: UserId.fromString('user-123'),
        email: 'test@example.com',
        token: 'reset-token-123',
        expiresAt: new Date(Date.now() + 3600000),
        ipAddress: '127.0.0.1',
        initiatedBy: null,
      };

      const token = Token.createPasswordReset(params);

      expect(token.type).toBe(TokenType.PASSWORD_RESET);
      expect(token.token).toBe(params.token);
      expect(token).toHaveEmittedEvent(PasswordResetRequestedEvent);
    });

  });

  describe('domain methods', () => {
    it('should invalidate the token', () => {
      const token = createTestToken();
      token.invalidate();
      expect(token.isValid).toBe(false);
    });

    it('should mark as used and invalidate', () => {
      const token = createTestToken();
      token.markUsed();

      expect(token.isValid).toBe(false);
      expect(token.usedAt).toBeInstanceOf(Date);
    });

    it('should mark as used and invalidate', () => {
      const token = createTestToken();
      token.markUsed();

      expect(token.isValid).toBe(false);
      expect(token.usedAt).toBeInstanceOf(Date);
    });

    it('should check if expired', () => {
      const pastDate = new Date(Date.now() - 1000);
      const futureDate = new Date(Date.now() + 3600000);

      const expiredToken = createTestToken({ expiresAt: pastDate });
      const validToken = createTestToken({ expiresAt: futureDate });

      expect(expiredToken.isExpired()).toBe(true);
      expect(validToken.isExpired()).toBe(false);
    });

    it('should check token types', () => {
      const pwdToken = createTestToken({ type: TokenType.PASSWORD_RESET });
      const emailToken = createTestToken({ type: TokenType.EMAIL_VERIFICATION });
      const phoneToken = createTestToken({ type: TokenType.PHONE_VERIFICATION });

      expect(pwdToken.isPasswordToken()).toBe(true);
      expect(emailToken.isEmailVerificationToken()).toBe(true);
      expect(phoneToken.isPhoneVerificationToken()).toBe(true);
    });
  });
});
