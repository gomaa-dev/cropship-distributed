import { PasswordChangeReason } from '@shared/domain/enums/password-change-reason.enum';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { MockAuthUserGateway } from '@shared/testing/mocks/auth-user.gateway.mock';
import { MockRepository } from '@shared/testing/mocks/repository.base.mock';
import { ChangePasswordUseCase } from '../../../application/use-cases/change-password.usecase';
import { IUserTokenRepository } from '../../../domain/contracts/user-token.repository.interface';
import {
  InvalidCurrentPasswordException,
  PasswordReuseException,
} from '../../../domain/exceptions/auth.exceptions';
import { UserToken } from '../../../domain/models/user-token.aggregate';
import { TokenFamily } from '../../../domain/value-objects';

class MockUserTokenRepository extends MockRepository<UserToken> implements IUserTokenRepository {
  async findByRefreshToken(token: string): Promise<UserToken | null> {
    return Array.from(this.items.values()).find((t) => t.refreshToken === token) || null;
  }
  async findActiveByFamily(family: TokenFamily): Promise<UserToken[]> {
    return Array.from(this.items.values()).filter((t) => t.tokenFamily.equals(family) && t.isValid);
  }
  async findAllActiveByUser(userId: UserId): Promise<UserToken[]> {
    return Array.from(this.items.values()).filter((t) => t.userId.equals(userId) && t.isValid);
  }
  async saveMany(tokens: UserToken[]): Promise<void> {
    for (const token of tokens) await this.save(token);
  }
}

class MockPasswordService {
  hash = jest.fn().mockResolvedValue('hashed-new-password');
  compare = jest.fn().mockImplementation((plain, hashed) => {
    if (plain === 'current-password' && hashed === 'hashed-current-password') return true;
    if (plain === 'new-password' && hashed === 'hashed-current-password') return false;
    return false;
  });
}

describe('ChangePasswordUseCase', () => {
  let useCase: ChangePasswordUseCase;
  let userTokenRepo: MockUserTokenRepository;
  let userGateway: MockAuthUserGateway;
  let passwordService: MockPasswordService;

  beforeEach(() => {
    userTokenRepo = new MockUserTokenRepository();
    userGateway = new MockAuthUserGateway();
    passwordService = new MockPasswordService();

    useCase = new ChangePasswordUseCase(
      userTokenRepo as any,
      passwordService as any,
      userGateway as any,
    );
  });

  const userId = UserId.fromString('user-123');

  it('should change password successfully', async () => {
    userGateway.setupUser({
      id: userId.value,
      email: 'test@example.com',
      passwordHash: 'hashed-current-password',
    } as any);

    await useCase.execute({
      userId,
      currentPassword: 'current-password',
      newPassword: 'new-password',
    });

    expect(userGateway.updatePassword).toHaveBeenCalledWith(
      userId,
      'hashed-new-password',
      PasswordChangeReason.USER_INITIATED,
    );
  });

  it('should throw InvalidCurrentPasswordException for wrong current password', async () => {
    userGateway.setupUser({
      id: userId.value,
      email: 'test@example.com',
      passwordHash: 'hashed-current-password',
    } as any);

    await expect(
      useCase.execute({
        userId,
        currentPassword: 'wrong-password',
        newPassword: 'new-password',
      }),
    ).rejects.toThrow(InvalidCurrentPasswordException);
  });

  it('should throw PasswordReuseException if new password is same as old', async () => {
    userGateway.setupUser({
      id: userId.value,
      email: 'test@example.com',
      passwordHash: 'hashed-current-password',
    } as any);

    passwordService.compare.mockImplementation((plain, hashed) => {
      if (plain === 'current-password' && hashed === 'hashed-current-password') return true;
      return false;
    });

    await expect(
      useCase.execute({
        userId,
        currentPassword: 'current-password',
        newPassword: 'current-password',
      }),
    ).rejects.toThrow(PasswordReuseException);
  });
});
