import { UserRole } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { MockAuthUserGateway } from '@shared/testing/mocks/auth-user.gateway.mock';
import { ForgotPasswordUseCase } from '../../../application/use-cases/forgot-password.usecase';
import { IdentifierNotRegisteredException, TooManyOtpRequestsException } from '../../../domain/exceptions/auth.exceptions';


class MockLoggerService {
  info = jest.fn();
  warn = jest.fn();
  error = jest.fn();
  fatal = jest.fn();
  debug = jest.fn();
  setContext = jest.fn();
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
  sendOtp = jest.fn().mockResolvedValue({
    transactionReqID: 'mock-tx-123',
    challengeRequired: false,
  });
}

describe('ForgotPasswordUseCase', () => {
  let useCase: ForgotPasswordUseCase;
  let cacheService: MockCacheService;
  let logger: MockLoggerService;
  let userGateway: MockAuthUserGateway;
  let akedlyService: MockAkedlyService;

  beforeEach(() => {
    cacheService = new MockCacheService();
    logger = new MockLoggerService();
    userGateway = new MockAuthUserGateway();
    akedlyService = new MockAkedlyService();

    useCase = new ForgotPasswordUseCase(userGateway as any, cacheService as any, akedlyService as any);
  });

  it('should request OTP and cache transaction data for valid user', async () => {
    // Arrange
    const userId = UserId.fromString('user-123');
    userGateway.setupUser({
      id: userId.value,
      email: 'test@example.com',
      name: 'Test User',
      passwordHash: 'hashed',
      role: UserRole.CUSTOMER,
      isActive: true,
      emailVerified: true,
      phoneVerified: true,
      hasCompletedOnboarding: true,
      createdAt: new Date(),
      deletedAt: null,
      phoneNumber: '+201012345678',
      preferredLanguage: 'en',
    });

    // Act
    const result = await useCase.execute(
      {
        phoneNumber: '+201012345678',
        powSolution: {},
      },
      '127.0.0.1',
    );

    // Assert
    expect(result.transactionReqID).toBe('mock-tx-123');
    expect(akedlyService.sendOtp).toHaveBeenCalledWith('+201012345678', {}, '', '127.0.0.1');

    const cachedData = await cacheService.get('forgot_password_data:+201012345678');
    expect(cachedData).not.toBeNull();
    const parsed = JSON.parse(cachedData);
    expect(parsed.phoneNumber).toBe('+201012345678');
    expect(parsed.transactionReqID).toBe('mock-tx-123');
  });

  it('should throw IdentifierNotRegisteredException if user not found', async () => {
    // Act & Assert
    await expect(
      useCase.execute({
        phoneNumber: '+201099999999',
        powSolution: {},
      }),
    ).rejects.toThrow(IdentifierNotRegisteredException);
  });

  it('should throw TooManyOtpRequestsException if OTP requested 3 times within an hour', async () => {
    // Arrange
    const userId = UserId.fromString('user-123');
    userGateway.setupUser({
      id: userId.value,
      email: 'test@example.com',
      name: 'Test User',
      passwordHash: 'hashed',
      role: UserRole.CUSTOMER,
      isActive: true,
      emailVerified: true,
      phoneVerified: true,
      hasCompletedOnboarding: true,
      createdAt: new Date(),
      deletedAt: null,
      phoneNumber: '+201012345678',
      preferredLanguage: 'en',
    });

    const command = { phoneNumber: '+201012345678', powSolution: {} };

    // Request 3 times successfully
    await useCase.execute(command);
    await useCase.execute(command);
    await useCase.execute(command);

    // 4th time should throw
    await expect(useCase.execute(command)).rejects.toThrow(TooManyOtpRequestsException);
  });
});


