import { UserId } from '@shared/domain/value-object/user-id.vo';
import { MockRepository } from '@shared/testing/mocks/repository.base.mock';
import { UpdateUserProfileUseCase } from '../../../application/use-cases/update-user-profile.usecase';
import { IUserRepository } from '../../../domain/contracts/user.repository.interface';
import { UserNotFoundException, EmailAlreadyExistsException } from '../../../domain/exceptions/user.exceptions';
import { User } from '../../../domain/models/user.aggregate';
import { UserRole } from '@shared/domain/enums';
import { ListResult } from '@shared/common/utils/pagination/types/pagination.types';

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


describe('UpdateUserProfileUseCase', () => {
  let useCase: UpdateUserProfileUseCase;
  let userRepo: MockUserRepository;

  beforeEach(() => {
    userRepo = new MockUserRepository();
    useCase = new UpdateUserProfileUseCase(userRepo as any);
  });

  it('should update user profile successfully', async () => {
    const user = User.create({ 
        email: 'old@example.com', 
        role: UserRole.CUSTOMER, 
        passwordHash: 'hashed',
        occuredAt: new Date()
    });
    await userRepo.save(user);

    await useCase.execute(user.id, { email: 'new@example.com', name: 'New Name' });

    const updated = await userRepo.findById(user.id);
    expect(updated?.email).toBe('new@example.com');
    expect(updated?.name).toBe('New Name');
  });

  it('should throw UserNotFoundException if user not found', async () => {
    await expect(useCase.execute(UserId.fromString('unknown'), { name: 'Name' }))
      .rejects.toThrow(UserNotFoundException);
  });

  it('should throw EmailAlreadyExistsException if new email already taken', async () => {
    const user1 = User.create({ 
        email: 'user1@example.com', 
        role: UserRole.CUSTOMER, 
        passwordHash: 'hashed',
        occuredAt: new Date()
    });
    const user2 = User.create({ 
        email: 'user2@example.com', 
        role: UserRole.CUSTOMER, 
        passwordHash: 'hashed',
        occuredAt: new Date()
    });
    await userRepo.save(user1);
    await userRepo.save(user2);

    await expect(useCase.execute(user1.id, { email: 'user2@example.com' }))
      .rejects.toThrow(EmailAlreadyExistsException);
  });
});
