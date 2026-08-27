import { UserRole, CustomerType } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { MockAuthUserGateway } from '@shared/testing/mocks/auth-user.gateway.mock';
import {
  PhoneRegisterRequestUseCase,
  PhoneRegisterVerifyUseCase,
} from '../../../application/use-cases/phone-register.usecase';
import {
  PhoneNumberAlreadyTakenException,
  InvalidCodeException,
} from '../../../domain/exceptions/auth.exceptions';

class MockCacheService {
  private readonly store = new Map<string, string>();
  async get(key: string): Promise<string | null> {
    return this.store.get(key) || null;
  }
  async set(key: string, value: string, ttl?: number): Promise<void> {
    this.store.set(key, value);
  }
  async delete(key: string): Promise<void> {
    this.store.delete(key);
  }
}

class MockJwtService {
  signAsyncAccessToken = jest.fn().mockResolvedValue('access-token');
  signAsyncRefreshToken = jest.fn().mockResolvedValue('refresh-token');
  getRefreshTokenExpirationDate = jest.fn().mockReturnValue(new Date(Date.now() + 3600000));
}

class MockUserTokenRepository {
  save = jest.fn().mockResolvedValue(undefined);
}

class MockAkedlyService {
  sendOtp = jest.fn().mockResolvedValue({
    transactionReqID: 'tx-123',
    transactionID: 'tx-id',
    channels: ['whatsapp'],
    expiresAt: new Date(),
  });
  verifyOtp = jest.fn().mockResolvedValue(true);
}

describe('Phone Registration Use Cases (Akedly)', () => {
  let userGateway: MockAuthUserGateway;
  let cacheService: MockCacheService;
  let passwordService: any;
  let jwtService: MockJwtService;
  let userTokenRepo: MockUserTokenRepository;
  let akedlyService: MockAkedlyService;

  let requestUseCase: PhoneRegisterRequestUseCase;
  let verifyUseCase: PhoneRegisterVerifyUseCase;

  const phoneNumber = '+201012345678';
  const password = 'password123';
  const powSolution = { solution: 'pow-sol' };
  const turnstileToken = 'turnstile-tok';
  const otpCode = '123456';

  beforeEach(() => {
    userGateway = new MockAuthUserGateway();
    cacheService = new MockCacheService();
    passwordService = {
      hash: jest.fn().mockResolvedValue('hashed-password'),
      compare: jest.fn().mockResolvedValue(true),
    };
    jwtService = new MockJwtService();
    userTokenRepo = new MockUserTokenRepository();
    akedlyService = new MockAkedlyService();

    requestUseCase = new PhoneRegisterRequestUseCase(
      userGateway as any,
      cacheService as any,
      passwordService,
      akedlyService as any,
    );

    verifyUseCase = new PhoneRegisterVerifyUseCase(
      userGateway as any,
      cacheService as any,
      jwtService as any,
      userTokenRepo as any,
      akedlyService as any,
    );
  });

  describe('PhoneRegisterRequestUseCase', () => {
    it('should successfully request phone registration and send OTP via Akedly', async () => {
      const result = await requestUseCase.execute({
        phoneNumber,
        password,
        powSolution,
        turnstileToken,
      }, '127.0.0.1');

      expect(result.message).toBe('Verification code sent successfully');
      expect(result.transactionReqID).toBe('tx-123');

      expect(akedlyService.sendOtp).toHaveBeenCalledWith(
        phoneNumber,
        powSolution,
        turnstileToken,
        '127.0.0.1',
      );

      // Check cache elements
      const cached = await cacheService.get(`phone_registration_data:${phoneNumber}`);
      expect(cached).not.toBeNull();
      const parsed = JSON.parse(cached!);
      expect(parsed.phoneNumber).toBe(phoneNumber);
      expect(parsed.passwordHash).toBe('hashed-password');
      expect(parsed.transactionReqID).toBe('tx-123');
    });

    it('should throw PhoneNumberAlreadyTakenException if phoneNumber exists', async () => {
      userGateway.setupUser({ id: 'user-123', phoneNumber, email: null } as any);

      await expect(
        requestUseCase.execute({ phoneNumber, password, powSolution, turnstileToken }),
      ).rejects.toThrow(PhoneNumberAlreadyTakenException);
    });
  });

  describe('PhoneRegisterVerifyUseCase', () => {
    it('should successfully verify registration, create user and return tokens', async () => {
      // Setup the requested OTP and cached data
      await requestUseCase.execute({ phoneNumber, password, powSolution, turnstileToken });

      const result = await verifyUseCase.execute({
        phoneNumber,
        code: otpCode,
      });

      expect(akedlyService.verifyOtp).toHaveBeenCalledWith('tx-123', otpCode);
      expect(result.accessToken).toBe('access-token');
      expect(result.refreshToken).toBe('refresh-token');
      expect(result.user.phoneVerified).toBe(true);

      const createdUser = await userGateway.findByPhoneNumber(phoneNumber);
      expect(createdUser).not.toBeNull();
      expect(createdUser?.phoneNumber).toBe(phoneNumber);
      expect(createdUser?.role).toBe(UserRole.CUSTOMER);

      // Check cache is cleaned up
      expect(await cacheService.get(`phone_registration_data:${phoneNumber}`)).toBeNull();
    });

    it('should throw InvalidCodeException if code does not match (verifyOtp returns false)', async () => {
      await requestUseCase.execute({ phoneNumber, password, powSolution, turnstileToken });
      akedlyService.verifyOtp.mockResolvedValue(false);

      await expect(
        verifyUseCase.execute({ phoneNumber, code: '999999' }),
      ).rejects.toThrow(InvalidCodeException);
    });

    it('should throw InvalidCodeException if no registration data in cache', async () => {
      await expect(
        verifyUseCase.execute({ phoneNumber, code: otpCode }),
      ).rejects.toThrow(InvalidCodeException);
    });
  });
});
