import { TokenType, TokenInitiator } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';

import {
  CreateTokenCommand,
  Token,
} from '../../../modules/auth/internal/domain/models/token.aggregate';
import { faker } from '../utils/faker';

export const createTestTokenCommand = (
  overrides: Partial<CreateTokenCommand> = {},
): CreateTokenCommand => ({
  userId: UserId.create(),
  token: faker.string.alphanumeric(32),
  type: TokenType.EMAIL_VERIFICATION,
  expiresAt: new Date(Date.now() + 3600000), // 1 hour from now
  ipAddress: faker.internet.ip(),
  initiatedBy: TokenInitiator.USER,
  ...overrides,
});

export const createTestToken = (overrides: Partial<CreateTokenCommand> = {}): Token => {
  return Token.create(createTestTokenCommand(overrides));
};
