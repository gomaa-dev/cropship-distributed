import { CreateUserUseCase } from '../../../application/use-cases/create-user.usecase';
import { MockRepository } from '@shared/testing/mocks/repository.base.mock';
import { User } from '../../../domain/models/user.aggregate';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { PhoneNumberRequiredException, UserAlreadyExistsException, UserInvariantViolationError } from '../../../domain/exceptions/user.exceptions';
import { IUserRepository } from '../../../domain/contracts/user.repository.interface';
import { UserRole } from '@shared/domain/enums';
import { ListResult } from '@shared/common/utils/pagination/types/pagination.types';

import { UserCreatedEvent } from '../../../domain/events/user/user-created.event';
import '@shared/testing/utils/expect-domain-event';

class MockUserRepository extends MockRepository<User> implements IUserRepository {
  async findByEmail(email: string): Promise<User | null> {
    return Array.from(this.items.values()).find((u) => u.email === email) || null;
  }
  async findByIds(ids: UserId[]): Promise<User[]> {
    return Array.from(this.items.values()).filter((u) => ids.some((id) => id.equals(u.id)));
  }
  async findByPhoneNumber(phoneNumber: string): Promise<User | null> {
    return Array.from(this.items.values()).find((u) => u.phoneNumber === phoneNumber) || null;
  }
  async existsByEmail(email: string): Promise<boolean> {
    return Array.from(this.items.values()).some((u) => u.email === email);
  }
  async findByRole(role: UserRole): Promise<User[]> {
    return Array.from(this.items.values()).filter((u) => u.role === role);
  }
  async saveMany(users: User[]): Promise<void> {
    for (const user of users) await this.save(user);
  }
}


describe('CreateUserUseCase', () => {
  let useCase: CreateUserUseCase;
  let userRepo: MockUserRepository;
  let customerGateway: any;
  let supplierGateway: any;
  let logisticsGateway: any;
  let adminGateway: any;
  let unitOfWork: any;

  beforeEach(() => {
    userRepo = new MockUserRepository();
    customerGateway = { createProfile: jest.fn() };
    supplierGateway = { createProfile: jest.fn() };
    logisticsGateway = { createDriver: jest.fn() };
    adminGateway = { createProfile: jest.fn() };
    unitOfWork = {
      run: jest.fn(async (work) => work({} as any)),
    };
    useCase = new CreateUserUseCase(
      userRepo as any,
      customerGateway,
      supplierGateway,
      logisticsGateway,
      adminGateway,
      unitOfWork,
    );
  });

  it('should create user successfully', async () => {
    const email = 'test@example.com';
    const role = UserRole.CUSTOMER;
    const phoneNumber = '+201012345678';

    const user = await useCase.execute({ email, role, passwordHash: 'hashed', phoneNumber });

    expect(user.email).toBe(email);
    expect(user.role).toBe(role);
    expect(user.phoneNumber).toBe(phoneNumber);
    expect(await userRepo.findByEmail(email)).toBeDefined();
    expect(user).toHaveEmittedEvent(UserCreatedEvent);
  });

  it('should throw UserAlreadyExistsException if email already registered', async () => {
    const email = 'test@example.com';
    const phoneNumber = '+201012345678';
    const existingUser = User.create({
      email,
      role: UserRole.CUSTOMER,
      passwordHash: 'hashed',
      phoneNumber,
      occuredAt: new Date(),
    });
    await userRepo.save(existingUser);

    await expect(useCase.execute({ email, role: UserRole.CUSTOMER, passwordHash: 'hashed', phoneNumber }))
      .rejects.toThrow(UserAlreadyExistsException);
  });

  it('should throw PhoneNumberRequiredException if phone number is missing for CUSTOMER', async () => {
    const email = 'test@example.com';
    const role = UserRole.CUSTOMER;

    await expect(useCase.execute({ email, role, passwordHash: 'hashed' }))
      .rejects.toThrow(PhoneNumberRequiredException);
  });
});
