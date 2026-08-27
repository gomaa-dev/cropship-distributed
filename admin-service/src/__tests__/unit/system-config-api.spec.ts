import { UserCountry, SystemConfigValueType } from '@shared/domain/enums';
import { SystemConfigApiImpl } from '../../application/api/system-config-api.impl';
import { ISystemConfigRepository } from '../../domain/contracts/system-config.repository.interface';
import { SystemConfig } from '../../domain/models/system-config.aggregate';
import { ConfigNotFoundException, ConfigTypeMismatchException } from '../../domain/exceptions/system-config.exceptions';

describe('SystemConfigApiImpl (Unit)', () => {
  let repository: jest.Mocked<ISystemConfigRepository>;
  let cacheServiceMock: any;
  let api: SystemConfigApiImpl;

  beforeEach(() => {
    repository = {
      save: jest.fn(),
      findById: jest.fn(),
      findByKeyAndCountry: jest.fn(),
      findActiveByKey: jest.fn(),
    } as any;

    cacheServiceMock = {
      get: jest.fn(),
      set: jest.fn(),
      invalidate: jest.fn(),
    };

    cacheServiceMock.get.mockResolvedValue(null);

    api = new SystemConfigApiImpl(repository, cacheServiceMock);
  });

  describe('resolve', () => {
    it('should return country override when country is provided and override exists', async () => {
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

      repository.findActiveByKey.mockResolvedValue([globalConfig, egConfig]);

      const result = await api.resolve('MINIMUM_ORDER_AMOUNT', UserCountry.EG);

      expect(result.valueAmountCents).toBe('7500');
      expect(result.isGlobalFallback).toBe(false);
      expect(result.country).toBe(UserCountry.EG);
    });

    it('should return global config when country override does not exist', async () => {
      const globalConfig = SystemConfig.create({
        key: 'MINIMUM_ORDER_AMOUNT',
        country: null,
        valueType: SystemConfigValueType.AMOUNT_CENTS,
        valueAmountCents: 5000n,
      });

      repository.findActiveByKey.mockResolvedValue([globalConfig]);

      const result = await api.resolve('MINIMUM_ORDER_AMOUNT', UserCountry.SA);

      expect(result.valueAmountCents).toBe('5000');
      expect(result.isGlobalFallback).toBe(true);
      expect(result.country).toBeNull();
    });

    it('should throw ConfigNotFoundException when no active configs exist', async () => {
      repository.findActiveByKey.mockResolvedValue([]);

      await expect(api.resolve('MINIMUM_ORDER_AMOUNT', UserCountry.EG)).rejects.toThrow(
        ConfigNotFoundException,
      );
    });
  });

  describe('typed resolvers', () => {
    it('should resolveAmountCents correctly', async () => {
      const globalConfig = SystemConfig.create({
        key: 'MINIMUM_ORDER_AMOUNT',
        country: null,
        valueType: SystemConfigValueType.AMOUNT_CENTS,
        valueAmountCents: 5000n,
      });
      repository.findActiveByKey.mockResolvedValue([globalConfig]);

      const result = await api.resolveAmountCents('MINIMUM_ORDER_AMOUNT', null);
      expect(result).toBe(5000n);
    });

    it('should resolveInt correctly', async () => {
      const globalConfig = SystemConfig.create({
        key: 'OTP_EXPIRY_MINUTES',
        country: null,
        valueType: SystemConfigValueType.INTEGER,
        valueInt: 5,
      });
      repository.findActiveByKey.mockResolvedValue([globalConfig]);

      const result = await api.resolveInt('OTP_EXPIRY_MINUTES', null);
      expect(result).toBe(5);
    });

    it('should resolveBoolean correctly', async () => {
      const globalConfig = SystemConfig.create({
        key: 'FEATURE_TOGGLE',
        country: null,
        valueType: SystemConfigValueType.BOOLEAN,
        valueBoolean: true,
      });
      repository.findActiveByKey.mockResolvedValue([globalConfig]);

      const result = await api.resolveBoolean('FEATURE_TOGGLE', null);
      expect(result).toBe(true);
    });

    it('should throw ConfigTypeMismatchException when type does not match', async () => {
      const globalConfig = SystemConfig.create({
        key: 'OTP_EXPIRY_MINUTES',
        country: null,
        valueType: SystemConfigValueType.INTEGER,
        valueInt: 5,
      });
      repository.findActiveByKey.mockResolvedValue([globalConfig]);

      await expect(api.resolveAmountCents('OTP_EXPIRY_MINUTES', null)).rejects.toThrow(
        ConfigTypeMismatchException,
      );
    });
  });
});
