import { Test, TestingModule } from '@nestjs/testing';
import { AuthUserGateway } from '../../../infra/facades/auth-user.gateway';
import { IUserAPI, CreateUserDto, UserIdentityDto } from '../../../../user/shared/api/user-api.interface';
import { UserRole, PasswordChangeReason } from '@shared/domain/enums';
import { UserId } from '@shared/domain/value-object/user-id.vo';

describe('AuthUserGateway Contract Test', () => {
  let gateway: AuthUserGateway;
  let userApiMock: jest.Mocked<IUserAPI>;

  beforeEach(async () => {
    userApiMock = {
      createUser: jest.fn(),
      updatePhoneNumber: jest.fn(),
      verifyEmail: jest.fn(),
      verifyPhone: jest.fn(),
      updatePassword: jest.fn(),
      findCompleteById: jest.fn(),
      findCompleteProfileByPhone: jest.fn(),
      findPublicProfileByEmail: jest.fn(),
      getPublicProfileByEmail: jest.fn(),
      findIdentityByEmail: jest.fn(),
      findIdentityById: jest.fn(),
      findIdentityByPhoneNumber: jest.fn(),
      getRole: jest.fn(),
      getNotificationPreferences: jest.fn(),
    } as any;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthUserGateway,
        {
          provide: IUserAPI,
          useValue: userApiMock,
        },
      ],
    }).compile();

    gateway = module.get<AuthUserGateway>(AuthUserGateway);
  });

  it('should delegate createUser to UserAPI and return UserIdentityDto', async () => {
    const dto = new CreateUserDto({
      email: 'test@example.com',
      passwordHash: 'hashed',
      role: UserRole.CUSTOMER,
    });
    const identity: UserIdentityDto = {
      id: 'user-1',
      email: dto.email ?? null,
      name: null,
      passwordHash: dto.passwordHash,
      role: dto.role,
      createdAt: new Date(),
      emailVerified: false,
      phoneVerified: false,
      preferredLanguage: 'en',
      isActive: true,
      deletedAt: null,
      hasCompletedOnboarding: false,
    };
    userApiMock.createUser.mockResolvedValue(identity);

    const result = await gateway.createUser(dto);

    expect(userApiMock.createUser).toHaveBeenCalledWith(dto);
    expect(result).toEqual(identity);
  });

  it('should delegate findByEmail to UserAPI.findIdentityByEmail', async () => {
    const email = 'test@example.com';
    userApiMock.findIdentityByEmail.mockResolvedValue(null);

    await gateway.findByEmail(email);

    expect(userApiMock.findIdentityByEmail).toHaveBeenCalledWith(email);
  });

  it('should delegate findById to UserAPI.findIdentityById', async () => {
    const userId = UserId.fromString('user-1');
    userApiMock.findIdentityById.mockResolvedValue(null);

    await gateway.findById(userId);

    expect(userApiMock.findIdentityById).toHaveBeenCalledWith(userId);
  });

  it('should delegate findByPhoneNumber to UserAPI.findIdentityByPhoneNumber', async () => {
    const phone = '+1234567890';
    userApiMock.findIdentityByPhoneNumber.mockResolvedValue(null);

    await gateway.findByPhoneNumber(phone);

    expect(userApiMock.findIdentityByPhoneNumber).toHaveBeenCalledWith(phone);
  });

  it('should delegate findUserRoleById to UserAPI.getRole', async () => {
    const userId = UserId.fromString('user-1');
    userApiMock.getRole.mockResolvedValue(UserRole.ADMIN);

    const result = await gateway.findUserRoleById(userId);

    expect(userApiMock.getRole).toHaveBeenCalledWith(userId);
    expect(result).toBe(UserRole.ADMIN);
  });

  it('should delegate updatePhoneNumber to UserAPI', async () => {
    const userId = UserId.fromString('user-1');
    const phone = '+1234567890';
    userApiMock.updatePhoneNumber.mockResolvedValue(undefined);

    await gateway.updatePhoneNumber(userId, phone);

    expect(userApiMock.updatePhoneNumber).toHaveBeenCalledWith(userId, phone);
  });

  it('should delegate markEmailAsVerified to UserAPI.verifyEmail', async () => {
    const userId = UserId.fromString('user-1');
    userApiMock.verifyEmail.mockResolvedValue(undefined);

    await gateway.markEmailAsVerified(userId);

    expect(userApiMock.verifyEmail).toHaveBeenCalledWith(userId);
  });

  it('should delegate markPhoneAsVerified to UserAPI.verifyPhone', async () => {
    const userId = UserId.fromString('user-1');
    userApiMock.verifyPhone.mockResolvedValue(undefined);

    await gateway.markPhoneAsVerified(userId);

    expect(userApiMock.verifyPhone).toHaveBeenCalledWith(userId);
  });

  it('should delegate updatePassword to UserAPI', async () => {
    const userId = UserId.fromString('user-1');
    const hash = 'new-hash';
    userApiMock.updatePassword.mockResolvedValue(undefined);

    await gateway.updatePassword(userId, hash, PasswordChangeReason.PASSWORD_RESET);

    expect(userApiMock.updatePassword).toHaveBeenCalledWith(userId, hash, PasswordChangeReason.PASSWORD_RESET);
  });
});

