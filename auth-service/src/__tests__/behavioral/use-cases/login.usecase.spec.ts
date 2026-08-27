import { UserRole } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { MockAuthUserGateway } from '@shared/testing/mocks/auth-user.gateway.mock';
import { MockRepository } from '@shared/testing/mocks/repository.base.mock';
import { LoginUseCase } from '../../../application/use-cases/login.usecase';
import { IUserTokenRepository } from '../../../domain/contracts/user-token.repository.interface';
import { IAuthRepository } from '../../../domain/contracts/auth.repository.interface';
import { InvalidPhoneOrPasswordException } from '../../../domain/exceptions/auth.exceptions';
import { UserToken } from '../../../domain/models/user-token.aggregate';
import { TokenFamily } from '../../../domain/value-objects';
import { RevocationReason } from '@shared/domain/enums';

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

class MockAuthRepository {
  updateLoginInfo = jest.fn().mockResolvedValue(undefined);
  findSecurityByUserId = jest.fn().mockResolvedValue(null);
  recordFailedLogin = jest.fn().mockResolvedValue({ wasLocked: false, lockedUntil: null });
}

class MockAuthLoggerService {
  logFailedLoginAttempt = jest.fn().mockResolvedValue(undefined);
}

class MockJwtService {
  signAsyncAccessToken = jest.fn().mockResolvedValue('mock-access-token');
  signAsyncRefreshToken = jest.fn().mockResolvedValue('mock-refresh-token');
  getRefreshTokenExpirationDate = jest.fn().mockReturnValue(new Date(Date.now() + 3600000));
  getAccessTokenExpirationDate = jest.fn().mockReturnValue(new Date(Date.now() + 900000));
}

class MockPasswordService {
  compare = jest.fn().mockResolvedValue(true);
}

describe('LoginUseCase', () => {
  let useCase: LoginUseCase;
  let userGateway: MockAuthUserGateway;
  let userTokenRepo: MockUserTokenRepository;
  let jwtService: MockJwtService;
  let passwordService: MockPasswordService;
  let authRepo: MockAuthRepository;
  let authLogger: MockAuthLoggerService;

  beforeEach(() => {
    userGateway = new MockAuthUserGateway();
    userTokenRepo = new MockUserTokenRepository();
    jwtService = new MockJwtService();
    passwordService = new MockPasswordService();
    authRepo = new MockAuthRepository();
    authLogger = new MockAuthLoggerService();

    useCase = new LoginUseCase(
      userGateway as any,
      userTokenRepo as any,
      jwtService as any,
      passwordService as any,
      authRepo as any,
      authLogger as any,
      new MockRepository() as any,
    );
  });

  const validPhone = '+201012345678';
  const validPassword = 'password123';
  const userId = UserId.fromString('user-123');

  it('should login successfully for valid credentials', async () => {
    userGateway.setupUser({
      id: userId.value,
      phoneNumber: validPhone,
      passwordHash: 'hashed',
      role: UserRole.CUSTOMER,
      isActive: true,
      hasCompletedOnboarding: true,
    } as any);

    const result = await useCase.execute({ 
      phoneNumber: validPhone, 
      password: validPassword,
      tokenFamily: null,
      browserInfo: undefined,
      ipAddress: '127.0.0.1'
    });

    expect(result.accessToken).toBe('mock-access-token');
    expect(result.refreshToken).toBe('mock-refresh-token');
    expect(result.user.phoneNumber).toBe(validPhone);
  });

  it('should throw InvalidPhoneOrPasswordException if user not found', async () => {
    await expect(useCase.execute({ 
      phoneNumber: '+201099999999', 
      password: validPassword,
      tokenFamily: null,
      browserInfo: undefined,
      ipAddress: '127.0.0.1'
    })).rejects.toThrow(InvalidPhoneOrPasswordException);
  });

  it('should throw InvalidPhoneOrPasswordException if password incorrect', async () => {
    userGateway.setupUser({ id: userId.value, phoneNumber: validPhone, isActive: true } as any);
    passwordService.compare.mockResolvedValue(false);

    await expect(useCase.execute({ 
      phoneNumber: validPhone, 
      password: 'wrong',
      tokenFamily: null,
      browserInfo: undefined,
      ipAddress: '127.0.0.1'
    })).rejects.toThrow(InvalidPhoneOrPasswordException);
  });
});
