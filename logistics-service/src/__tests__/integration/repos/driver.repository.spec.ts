import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';
import { DriverRepository } from '@modules/logistics/infra/repos/driver.repository';
import { DriverPersistenceStrategy } from '@modules/logistics/infra/mappers/driver-persistence.strategy';
import { createTestDriver } from '@shared/testing/factories/driver.factory';
import { faker } from '@shared/testing/utils/faker';

describe('DriverRepository (Integration)', () => {
  let repository: DriverRepository;
  let prisma: any;
  let testUser: any;

  beforeAll(async () => {
    prisma = PrismaTestClient.getClient();
    const strategy = new DriverPersistenceStrategy();
    repository = new DriverRepository(prisma, strategy);
  });

  beforeEach(async () => {
    await PrismaTestClient.cleanup(prisma);
    
    testUser = await prisma.userEntity.create({
      data: {
        id: faker.string.uuid(),
        email: faker.internet.email(),
        password: 'hashed-password',
        name: 'Test Driver',
        role: 'DRIVER',
      }
    });
  });

  describe('save', () => {
    it('should create a new Driver', async () => {
      const driver = createTestDriver({ userId: testUser.id });

      await repository.save(driver);

      const dbDriver = await prisma.driverEntity.findUnique({
        where: { id: driver.id.toString() }
      });
      expect(dbDriver).toBeDefined();
      expect(dbDriver!.userId).toBe(testUser.id);
    });
  });

  describe('findById', () => {
    it('should find driver by id', async () => {
      const driver = createTestDriver({ userId: testUser.id });
      await repository.save(driver);

      const found = await repository.findById(driver.id);

      expect(found).not.toBeNull();
      expect(found!.id.toString()).toBe(driver.id.toString());
    });
  });
});
