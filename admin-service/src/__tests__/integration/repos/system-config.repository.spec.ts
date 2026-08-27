import { PrismaTestClient } from '@shared/testing/utils/prisma-test-client';
import { SystemConfigRepository } from '../../../infra/repos/system-config.repository';
import { SystemConfigPersistenceStrategy } from '../../../infra/mappers/system-config-persistence.strategy';
import { SystemConfig } from '../../../domain/models/system-config.aggregate';
import { UserCountry, SystemConfigValueType } from '@shared/domain/enums';
import { SystemConfigKey } from '../../../domain/types/system-config.types';
import { ConcurrencyException } from '../../../domain/exceptions/system-config.exceptions';

describe('SystemConfigRepository (Integration)', () => {
  let repository: SystemConfigRepository;
  let prisma: any;
  let cacheServiceMock: any;

  beforeAll(async () => {
    prisma = PrismaTestClient.getClient();
    cacheServiceMock = {
      invalidate: jest.fn(),
      get: jest.fn(),
      set: jest.fn(),
    };
    const strategy = new SystemConfigPersistenceStrategy();
    repository = new SystemConfigRepository(prisma, strategy, cacheServiceMock);
  });

  beforeEach(async () => {
    await PrismaTestClient.cleanup(prisma);
    jest.clearAllMocks();
  });

  describe('save', () => {
    it('should create a new config entry', async () => {
      const config = SystemConfig.create({
        key: 'MINIMUM_ORDER_AMOUNT',
        country: null,
        valueType: SystemConfigValueType.AMOUNT_CENTS,
        valueAmountCents: 5000n,
      });

      await repository.save(config);

      const dbRecord = await prisma.systemConfigEntity.findUnique({
        where: { id: config.id.toString() },
      });

      expect(dbRecord).toBeDefined();
      expect(dbRecord!.key).toBe('MINIMUM_ORDER_AMOUNT');
      expect(dbRecord!.country).toBeNull();
      expect(dbRecord!.valueAmountCents.toString()).toBe('5000');
      expect(cacheServiceMock.invalidate).toHaveBeenCalledWith('MINIMUM_ORDER_AMOUNT');
    });

    it('should update an existing config entry with optimistic locking', async () => {
      const config = SystemConfig.create({
        key: 'MINIMUM_ORDER_AMOUNT',
        country: null,
        valueType: SystemConfigValueType.AMOUNT_CENTS,
        valueAmountCents: 5000n,
      });

      await repository.save(config);

      // Mutate
      config.updateValue({
        description: 'New Description',
        valueType: SystemConfigValueType.AMOUNT_CENTS,
        valueAmountCents: 6000n,
      });

      await repository.save(config);

      const dbRecord = await prisma.systemConfigEntity.findUnique({
        where: { id: config.id.toString() },
      });

      expect(dbRecord!.valueAmountCents.toString()).toBe('6000');
      expect(dbRecord!.version).toBe(2);

      // Concurrent modification simulation
      const staleConfig = await repository.findById(config.id.toString());
      expect(staleConfig).not.toBeNull();

      // Modify the original in DB to increment version
      await prisma.systemConfigEntity.update({
        where: { id: config.id.toString() },
        data: { version: 3 },
      });

      // Saving stale config should fail
      await expect(repository.save(staleConfig!)).rejects.toThrow(
        /Concurrency conflict/i
      );
    });
  });

  describe('findByKeyAndCountry', () => {
    it('should find exact key and country match', async () => {
      const globalConfig = SystemConfig.create({
        key: 'MINIMUM_ORDER_AMOUNT',
        country: null,
        valueType: SystemConfigValueType.AMOUNT_CENTS,
        valueAmountCents: 5000n,
      });
      const egConfig = SystemConfig.create({
        key: 'MINIMUM_ORDER_AMOUNT',
        country: UserCountry.EG,
        valueType: SystemConfigValueType.AMOUNT_CENTS,
        valueAmountCents: 7500n,
      });

      await repository.save(globalConfig);
      await repository.save(egConfig);

      const resolved = await repository.findByKeyAndCountry(
        SystemConfigKey.fromString('MINIMUM_ORDER_AMOUNT'),
        UserCountry.EG,
      );

      expect(resolved).not.toBeNull();
      expect(resolved!.country).toBe(UserCountry.EG);
      expect(resolved!.valueAmountCents).toBe(7500n);
    });
  });
});
