import { SystemConfigQueryService } from '../../application/queries/system-config-query.service';
import { UserCountry, SystemConfigValueType } from '@shared/domain/enums';

describe('SystemConfigQueryService (Unit)', () => {
  let prisma: any;
  let service: SystemConfigQueryService;

  beforeEach(() => {
    prisma = {
      systemConfigEntity: {
        findMany: jest.fn(),
        count: jest.fn(),
        findUnique: jest.fn(),
      },
    } as any;

    service = new SystemConfigQueryService(prisma);
  });

  describe('list', () => {
    it('should return paginated and filtered list of configurations', async () => {
      const mockRecord = {
        id: 'config-id-123',
        key: 'MINIMUM_ORDER_AMOUNT',
        country: UserCountry.EG,
        description: 'Test EG',
        valueType: SystemConfigValueType.AMOUNT_CENTS,
        valueAmountCents: 5000n,
        valueInt: null,
        valueBoolean: null,
        valueJson: null,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        version: 1,
      };

      prisma.systemConfigEntity.findMany.mockResolvedValue([mockRecord]);
      prisma.systemConfigEntity.count.mockResolvedValue(1);

      const result = await service.list({
        key: 'MINIMUM',
        country: UserCountry.EG,
        isActive: true,
        page: 1,
        pageSize: 10,
      });

      expect(result.items).toHaveLength(1);
      expect(result.total).toBe(1);
      expect(result.items[0].key).toBe('MINIMUM_ORDER_AMOUNT');
      expect(result.items[0].country).toBe(UserCountry.EG);
    });
  });

  describe('findById', () => {
    it('should return config entry by ID', async () => {
      const mockRecord = {
        id: 'config-id-123',
        key: 'MINIMUM_ORDER_AMOUNT',
        country: null,
        description: 'Test Global',
        valueType: SystemConfigValueType.AMOUNT_CENTS,
        valueAmountCents: 5000n,
        valueInt: null,
        valueBoolean: null,
        valueJson: null,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        version: 1,
      };

      prisma.systemConfigEntity.findUnique.mockResolvedValue(mockRecord);

      const result = await service.findById('config-id-123');

      expect(result).not.toBeNull();
      expect(result!.id).toBe('config-id-123');
      expect(result!.key).toBe('MINIMUM_ORDER_AMOUNT');
    });

    it('should return null if not found', async () => {
      prisma.systemConfigEntity.findUnique.mockResolvedValue(null);

      const result = await service.findById('nonexistent');

      expect(result).toBeNull();
    });
  });
});
