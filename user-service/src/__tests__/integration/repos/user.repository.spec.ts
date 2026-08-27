import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';
import { UserRepository } from '@modules/user/infra/repos/user.repository';
import { UserPersistenceStrategy } from '@modules/user/infra/mappers/user-persistence.strategy';
import { createTestUser } from '@shared/testing/factories/user.factory';
import { ConcurrencyException } from '@shared/modules/exception/exceptions/concurrency.exception';

describe('UserRepository (Integration)', () => {
  let repository: UserRepository;
  let prisma: any;

  beforeAll(() => {
    prisma = PrismaTestClient.getClient();
    const strategy = new UserPersistenceStrategy();
    repository = new UserRepository(prisma, strategy);
  });

  beforeEach(async () => {
    await PrismaTestClient.cleanup(prisma);
  });

  describe('save', () => {
    it('should create a new user', async () => {
      const user = createTestUser({ email: 'new@example.com' });
      await repository.save(user);

      const dbUser = await prisma.userEntity.findUnique({
        where: { id: user.id.toString() },
      });
      expect(dbUser).toBeDefined();
      expect(dbUser.email).toBe('new@example.com');
    });

    it('should update an existing user with optimistic locking', async () => {
      const user = createTestUser({ email: 'update@example.com' });
      await repository.save(user);

      // Reload to ensure state tracking
      const saved = await repository.findByEmail('update@example.com');
      const initialVersion = (saved as any)._props.version;

      saved!.deactivate();
      await repository.save(saved!);

      const dbUser = await prisma.userEntity.findUnique({
        where: { id: saved!.id.toString() },
      });
      expect(dbUser!.isActive).toBe(false);
      expect(dbUser!.version).toBe(initialVersion + 1);
    });

    it('should throw ConcurrencyException on version mismatch', async () => {
      const user = createTestUser({ email: 'conflict@example.com' });
      await repository.save(user);

      const saved = await repository.findByEmail('conflict@example.com');

      // Simulate concurrent update
      await prisma.userEntity.update({
        where: { id: (saved as any).id.toString() },
        data: { version: { increment: 1 } },
      });

      saved!.deactivate();

      await expect(repository.save(saved!)).rejects.toThrow(ConcurrencyException);
    });
  });

  describe('findById', () => {
    it('should find user by id', async () => {
      const user = createTestUser();
      await repository.save(user);

      const found = await repository.findById(user.id);

      expect(found).not.toBeNull();
      expect(found!.id.toString()).toBe(user.id.toString());
    });
  });

  describe('findByEmail', () => {
    it('should find user by email', async () => {
      const email = 'find@example.com';
      const user = createTestUser({ email });
      await repository.save(user);

      const found = await repository.findByEmail(email);

      expect(found).not.toBeNull();
      expect(found!.email).toBe(email);
    });
  });

  describe('delete', () => {
    it('should perform soft delete', async () => {
      const user = createTestUser();
      await repository.save(user);

      await repository.delete(user.id);

      const dbUser = await prisma.userEntity.findUnique({
        where: { id: user.id.toString() },
      });
      expect(dbUser!.deletedAt).not.toBeNull();
      expect(dbUser!.isActive).toBe(false);
    });
  });
});
