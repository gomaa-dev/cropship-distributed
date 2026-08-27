import { PasswordChangeReason } from '@shared/domain/enums/password-change-reason.enum';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { MockAuthUserGateway } from '@shared/testing/mocks/auth-user.gateway.mock';
import { MockRepository } from '@shared/testing/mocks/repository.base.mock';
import { ResetPasswordUseCase } from '../../../application/use-cases/reset-password.usecase';
import { ITokenRepository } from '../../../domain/contracts/token.repository.interface';
import { IUserTokenRepository } from '../../../domain/contracts/user-token.repository.interface';
import { InvalidTokenException, PhoneLockedOutException, InvalidCodeException } from '../../../domain/exceptions/auth.exceptions';
import { Token } from '../../../domain/models/token.aggregate';
import { UserToken } from '../../../domain/models/user-token.aggregate';
import { TokenId } from '../../../domain/value-objects/token-id.vo';
import { TokenType, TokenInitiator } from '@shared/domain/enums';
import { TokenFamily } from '../../../domain/value-objects';

class MockTokenRepository extends MockRepository<Token> implements ITokenRepository {
  async findByToken(token: string): Promise<Token | null> {
    return Array.from(this.items.values()).find(t => t.token === token) || null;
  }
  async findAllActiveByUser(userId: UserId, type?: TokenType): Promise<Token[]> {
    return Array.from(this.items.values()).filter(t => t.userId.equals(userId) && t.isValid && (!type || t.type === type));
  }
  async saveMany(tokens: Token[]): Promise<void> {
    for (const token of tokens) await this.save(token);
  }
}

class MockUserTokenRepository extends MockRepository<UserToken> implements IUserTokenRepository {
  async findByRefreshToken(token: string): Promise<UserToken | null> {
    return Array.from(this.items.values()).find(t => t.refreshToken === token) || null;
  }
  async findActiveByFamily(family: TokenFamily): Promise<UserToken[]> {
    return Array.from(this.items.values()).filter(t => t.tokenFamily.equals(family) && t.isValid);
  }
  async findAllActiveByUser(userId: UserId): Promise<UserToken[]> {
    return Array.from(this.items.values()).filter(t => t.userId.equals(userId) && t.isValid);
  }
  async saveMany(tokens: UserToken[]): Promise<void> {
    for (const token of tokens) await this.save(token);
  }
}

class MockPasswordService {
  hash = jest.fn().mockResolvedValue('hashed-password');
}
class MockCacheService {
  data = new Map<string, string>();
  set = jest.fn().mockImplementation((key, val) => {
    this.data.set(key, val);
  });
  get = jest.fn().mockImplementation((key) => this.data.get(key) || null);
  delete = jest.fn().mockImplementation((key) => {
    this.data.delete(key);
  });
}

class MockAkedlyService {
  verifyOtp = jest.fn().mockResolvedValue(true);
}

describe('ResetPasswordUseCase', () => {
  let useCase: ResetPasswordUseCase;
  let tokenRepo: MockTokenRepository;
  let userTokenRepo: MockUserTokenRepository;
  let userGateway: MockAuthUserGateway;
  let passwordService: MockPasswordService;
  let cacheService: MockCacheService;
  let akedlyService: MockAkedlyService;

  beforeEach(() => {
    tokenRepo = new MockTokenRepository();
    userTokenRepo = new MockUserTokenRepository();
    userGateway = new MockAuthUserGateway();
    passwordService = new MockPasswordService();
    cacheService = new MockCacheService();
    akedlyService = new MockAkedlyService();
    
    useCase = new ResetPasswordUseCase(
      tokenRepo as any, 
      userTokenRepo as any,
      passwordService as any,
      userGateway as any,
      cacheService as any,
      akedlyService as any,
    );
  });

  const validToken = 'valid-token';
  const userId = UserId.fromString('user-123');

  const setupToken = (overrides = {}) => {
    const token = Token.rehydrate({
      id: TokenId.fromNumber(1),
      userId,
      token: validToken,
      type: TokenType.PASSWORD_RESET,
      initiatedBy: TokenInitiator.USER,
      isValid: true,
      expiresAt: new Date(Date.now() + 3600000),
      ipAddress: '127.0.0.1',
      createdAt: new Date(),
      usedAt: null,
      version: 1,
      ...overrides,
    });
    tokenRepo.save(token);
    return token;
  };

  it('should reset password for valid token', async () => {
    setupToken();
    userGateway.setupUser({ id: userId.value, email: 'test@example.com' } as any);

    await useCase.execute({ token: validToken, newPassword: 'new-password' });

    const tokens = await tokenRepo.findAll();
    expect(tokens[0].isValid).toBe(false);
    expect(tokens[0].usedAt).not.toBeNull();
  });

  it('should reset password for valid OTP', async () => {
    const phone = '+201012345678';
    userGateway.setupUser({ id: userId.value, email: 'test@example.com', phoneNumber: phone } as any);

    // Setup cached OTP session
    await cacheService.set(
      `forgot_password_data:${phone}`,
      JSON.stringify({ phoneNumber: phone, transactionReqID: 'tx-123' }),
    );

    await useCase.execute({ phoneNumber: phone, code: '123456', newPassword: 'new-password' });

    expect(akedlyService.verifyOtp).toHaveBeenCalledWith('tx-123', '123456');
    const cachedData = await cacheService.get(`forgot_password_data:${phone}`);
    expect(cachedData).toBeNull();
  });

  it('should throw InvalidTokenException if token not found', async () => {
    await expect(useCase.execute({ token: 'wrong', newPassword: 'new' }))
      .rejects.toThrow(InvalidTokenException);
  });

  it('should lockout phone number after 5 failed verification attempts', async () => {
    const phone = '+201012345678';
    userGateway.setupUser({ id: userId.value, email: 'test@example.com', phoneNumber: phone } as any);

    // Setup cached OTP session
    await cacheService.set(
      `forgot_password_data:${phone}`,
      JSON.stringify({ phoneNumber: phone, transactionReqID: 'tx-123' }),
    );

    // Mock verification failure
    akedlyService.verifyOtp.mockResolvedValue(false);

    // Attempt 5 incorrect verifications
    for (let i = 0; i < 5; i++) {
      await expect(
        useCase.execute({ phoneNumber: phone, code: 'wrong', newPassword: 'new-password' }),
      ).rejects.toThrow(InvalidCodeException);
    }

    // 6th attempt (even if we restore mock to true) should throw PhoneLockedOutException
    akedlyService.verifyOtp.mockResolvedValue(true);
    await expect(
      useCase.execute({ phoneNumber: phone, code: '123456', newPassword: 'new-password' }),
    ).rejects.toThrow(PhoneLockedOutException);
  });
});
