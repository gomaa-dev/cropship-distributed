import { UserId } from '@shared/domain/value-object/user-id.vo';
import { MockRepository } from '@shared/testing/mocks/repository.base.mock';
import { DeactivateUserUseCase } from '../../../application/use-cases/deactivate-user.usecase';
import { IUserRepository } from '../../../domain/contracts/user.repository.interface';
import { UserNotFoundException, AdminSelfActionProhibitedException } from '../../../domain/exceptions/user.exceptions';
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


describe('DeactivateUserUseCase', () => {
  let useCase: DeactivateUserUseCase;
  let userRepo: MockUserRepository;

  beforeEach(() => {
    userRepo = new MockUserRepository();
    useCase = new DeactivateUserUseCase(userRepo as any);
  });

  it('should deactivate user successfully', async () => {
    const admin = User.create({ email: 'admin@example.com', role: UserRole.ADMIN, passwordHash: 'hashed', occuredAt: new Date() });
    const user = User.create({ email: 'user@example.com', role: UserRole.CUSTOMER, passwordHash: 'hashed', occuredAt: new Date() });
    await userRepo.save(admin);
    await userRepo.save(user);

    // execute(adminId, targetId)
    await useCase.execute(admin.id, user.id);

    const updated = await userRepo.findById(user.id);
    expect(updated?.isActive).toBe(false);
  });

  it('should throw UserNotFoundException if user not found', async () => {
    const admin = User.create({ email: 'admin@example.com', role: UserRole.ADMIN, passwordHash: 'hashed', occuredAt: new Date() });
    await userRepo.save(admin);

    // execute(adminId, targetId)
    await expect(useCase.execute(admin.id, UserId.fromString('unknown')))
      .rejects.toThrow(UserNotFoundException);
  });

  it('should throw AdminSelfActionProhibitedException if admin deactivating self', async () => {
    const admin = User.create({ email: 'admin@example.com', role: UserRole.ADMIN, passwordHash: 'hashed', occuredAt: new Date() });
    await userRepo.save(admin);

    await expect(useCase.execute(admin.id, admin.id))
      .rejects.toThrow(AdminSelfActionProhibitedException);
  });
});
