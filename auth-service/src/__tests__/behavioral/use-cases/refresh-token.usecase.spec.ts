import { UserId } from '@shared/domain/value-object/user-id.vo';
import { MockAuthUserGateway } from '@shared/testing/mocks/auth-user.gateway.mock';
import { MockRepository } from '@shared/testing/mocks/repository.base.mock';
import { RefreshTokenUseCase } from '../../../application/use-cases/refresh-token.usecase';
import { IUserTokenRepository } from '../../../domain/contracts/user-token.repository.interface';
import { 
  InvalidTokenException, 
  TokenReuseDetectedException,
  UserNotFoundException
} from '../../../domain/exceptions/auth.exceptions';
import { UserToken } from '../../../domain/models/user-token.aggregate';
import { SessionId, TokenFamily } from '../../../domain/value-objects';
import { RevocationReason } from '@shared/domain/enums';

class MockUserTokenRepository extends MockRepository<UserToken> implements IUserTokenRepository {
  override async findById(id: SessionId): Promise<UserToken | null> {
    return Array.from(this.items.values()).find(t => t.id.equals(id)) || null;
  }
  async findByRefreshToken(refreshToken: string): Promise<UserToken | null> {
    return Array.from(this.items.values()).find(t => t.refreshToken === refreshToken) || null;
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

class MockJwtService {
  verifyAsyncRefreshToken = jest.fn();
  getRefreshPayload = jest.fn();
  signAsyncAccessToken = jest.fn().mockResolvedValue('new-access-token');
  signAsyncRefreshToken = jest.fn().mockResolvedValue('new-refresh-token');
  getRefreshTokenExpirationDate = jest.fn().mockReturnValue(new Date(Date.now() + 3600000));
  getAccessTokenExpirationDate = jest.fn().mockReturnValue(new Date(Date.now() + 900000));
}

describe('RefreshTokenUseCase', () => {
  let useCase: RefreshTokenUseCase;
  let userTokenRepo: MockUserTokenRepository;
  let userGateway: MockAuthUserGateway;
  let jwtTokenService: MockJwtService;

  beforeEach(() => {
    userTokenRepo = new MockUserTokenRepository();
    userGateway = new MockAuthUserGateway();
    jwtTokenService = new MockJwtService();
    useCase = new RefreshTokenUseCase(userGateway as any, {} as any, userTokenRepo as any, jwtTokenService as any);
  });

  const validToken = 'valid-refresh-token';
  const tokenFamily = TokenFamily.fromString('family-123');
  const userId = UserId.fromString('user-123');

  it('should refresh token for valid request', async () => {
    const token = UserToken.rehydrate({
      id: SessionId.fromNumber(1),
      userId,
      refreshToken: validToken,
      tokenFamily,
      browserInfo: null,
      ipAddress: null,
      createdAt: new Date(),
      lastUsedAt: new Date(),
      expiresAt: new Date(Date.now() + 3600000),
      revokedAt: null,
      isValid: true,
      revocationReason: null,
      version: 1,
    });
    await userTokenRepo.save(token);

    jwtTokenService.verifyAsyncRefreshToken.mockResolvedValue({ userId: userId.value, tokenFamily: tokenFamily.toString() });
    jwtTokenService.getRefreshPayload.mockReturnValue({ userId: userId.value, tokenFamily: tokenFamily.toString() });
    userGateway.setupUser({ id: userId.value, email: 'test@example.com' } as any);

    const result = await useCase.execute({ refreshToken: validToken });

    expect(result.accessToken).toBe('new-access-token');
    expect(result.refreshToken).toBe('new-refresh-token');
  });

  it('should throw TokenReuseDetectedException if token already used', async () => {
    const token = UserToken.rehydrate({
      id: SessionId.fromNumber(1),
      userId,
      refreshToken: validToken,
      tokenFamily,
      browserInfo: null,
      ipAddress: null,
      createdAt: new Date(),
      lastUsedAt: new Date(),
      expiresAt: new Date(Date.now() + 3600000),
      revokedAt: new Date(),
      isValid: false,
      revocationReason: RevocationReason.REUSE_DETECTED,
      version: 1,
    });
    await userTokenRepo.save(token);

    jwtTokenService.verifyAsyncRefreshToken.mockResolvedValue({ userId: userId.value, tokenFamily: tokenFamily.toString() });
    jwtTokenService.getRefreshPayload.mockReturnValue({ userId: userId.value, tokenFamily: tokenFamily.toString() });

    await expect(useCase.execute({ refreshToken: validToken }))
      .rejects.toThrow(TokenReuseDetectedException);
  });
});
