import { faker } from '@faker-js/faker';

import { UserId } from '@shared/domain/value-object/user-id.vo';
import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';

import { AdminId } from '@shared/domain/value-object/admin-id.vo';
import { AdminRole } from '../../domain/enums/admin-role.enum';
import { Admin } from '../../domain/models/admin.aggregate';
import { AdminRepository } from '../../infra/persistence/repositories/admin.repository';
import { AdminPersistenceStrategy } from '../../infra/persistence/strategies/admin-persistence.strategy';

describe('AdminRepository (Integration)', () => {
  let repository: AdminRepository;
  let prisma: any;
  let testUser: any;

  beforeAll(() => {
    prisma = PrismaTestClient.getClient();
    const strategy = new AdminPersistenceStrategy();
    repository = new AdminRepository(prisma, strategy);
  });

  beforeEach(async () => {
    await PrismaTestClient.cleanup(prisma);

    // Create a user for FK
    testUser = await prisma.userEntity.create({
      data: {
        id: faker.string.uuid(),
        email: faker.internet.email(),
        password: 'hashed-password',
        name: 'Admin User',
        role: 'ADMIN',
        country: 'EG',
      },
    });
  });

  it('should save and find admin', async () => {
    const admin = Admin.create({
      userId: UserId.fromString(testUser.id),
      displayName: 'System Admin',
      role: AdminRole.SUPER_ADMIN,
      createdBy: AdminId.create(),
    });

    await repository.save(admin);

    const found = await repository.findById(admin.id);
    expect(found).not.toBeNull();
    expect(found!.displayName).toBe('System Admin');
    expect(found!.role).toBe(AdminRole.SUPER_ADMIN);
  });

  it('should update admin with optimistic locking', async () => {
    const admin = Admin.create({
      userId: UserId.fromString(testUser.id),
      displayName: 'System Admin',
      role: AdminRole.SUPER_ADMIN,
      createdBy: AdminId.create(),
    });
    await repository.save(admin);

    const initialVersion = admin.version;
    admin.updateProfile({ displayName: 'Updated Admin' });

    await repository.save(admin);

    const found = await repository.findById(admin.id);
    expect(found!.displayName).toBe('Updated Admin');
    expect(found!.version).toBe(initialVersion + 1);
  });
});
