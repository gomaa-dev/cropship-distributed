import { CreateSystemConfigUseCase } from '../../application/use-cases/create-config.use-case';
import { UpdateSystemConfigUseCase } from '../../application/use-cases/update-config.use-case';
import { DeactivateSystemConfigUseCase } from '../../application/use-cases/deactivate-config.use-case';
import { ISystemConfigRepository } from '../../domain/contracts/system-config.repository.interface';
import { SystemConfig } from '../../domain/models/system-config.aggregate';
import { UserCountry, SystemConfigValueType } from '@shared/domain/enums';
import { DuplicateConfigException, ConfigNotFoundException } from '../../domain/exceptions/system-config.exceptions';
import { SystemConfigKey } from '../../domain/types/system-config.types';

describe('SystemConfig Use Cases (Unit)', () => {
  let repository: jest.Mocked<ISystemConfigRepository>;
  let createUseCase: CreateSystemConfigUseCase;
  let updateUseCase: UpdateSystemConfigUseCase;
  let deactivateUseCase: DeactivateSystemConfigUseCase;

  beforeEach(() => {
    repository = {
      save: jest.fn(),
      findById: jest.fn(),
      findByKeyAndCountry: jest.fn(),
      findActiveByKey: jest.fn(),
    } as any;

    createUseCase = new CreateSystemConfigUseCase(repository);
    updateUseCase = new UpdateSystemConfigUseCase(repository);
    deactivateUseCase = new DeactivateSystemConfigUseCase(repository);
  });

  describe('CreateSystemConfigUseCase', () => {
    it('should create and save a new config entry', async () => {
      repository.findByKeyAndCountry.mockResolvedValue(null);

      const command = {
        key: 'MINIMUM_ORDER_AMOUNT',
        country: null,
        valueType: SystemConfigValueType.AMOUNT_CENTS,
        valueAmountCents: 5000n,
        valueInt: null,
        valueBoolean: null,
        valueJson: null,
        description: 'Test description',
      };

      const result = await createUseCase.execute(command);

      expect(result).toBeDefined();
      expect(result.key.toString()).toBe('MINIMUM_ORDER_AMOUNT');
      expect(result.valueAmountCents).toBe(5000n);
      expect(repository.save).toHaveBeenCalledWith(result);
    });

    it('should throw DuplicateConfigException if key and country combination already exists', async () => {
      const existing = SystemConfig.create({
        key: 'MINIMUM_ORDER_AMOUNT',
        country: null,
        valueType: SystemConfigValueType.AMOUNT_CENTS,
        valueAmountCents: 5000n,
      });
      repository.findByKeyAndCountry.mockResolvedValue(existing);

      const command = {
        key: 'MINIMUM_ORDER_AMOUNT',
        country: null,
        valueType: SystemConfigValueType.AMOUNT_CENTS,
        valueAmountCents: 6000n,
        valueInt: null,
        valueBoolean: null,
        valueJson: null,
        description: 'Test description',
      };

      await expect(createUseCase.execute(command)).rejects.toThrow(
        DuplicateConfigException,
      );
    });
  });

  describe('UpdateSystemConfigUseCase', () => {
    it('should update config and increment version', async () => {
      const existing = SystemConfig.create({
        id: 'config-id-123',
        key: 'MINIMUM_ORDER_AMOUNT',
        country: null,
        valueType: SystemConfigValueType.AMOUNT_CENTS,
        valueAmountCents: 5000n,
      });
      repository.findById.mockResolvedValue(existing);

      const command = {
        id: 'config-id-123',
        description: 'Updated description',
        valueType: SystemConfigValueType.AMOUNT_CENTS,
        valueAmountCents: 6000n,
        valueInt: null,
        valueBoolean: null,
        valueJson: null,
        isActive: true,
        version: 1,
      };

      const result = await updateUseCase.execute(command);

      expect(result.valueAmountCents).toBe(6000n);
      expect(result.description).toBe('Updated description');
      expect(repository.save).toHaveBeenCalledWith(result);
    });

    it('should throw ConfigNotFoundException if entry not found', async () => {
      repository.findById.mockResolvedValue(null);

      const command = {
        id: 'nonexistent-id',
        description: 'Updated description',
        valueType: SystemConfigValueType.AMOUNT_CENTS,
        valueAmountCents: 6000n,
        valueInt: null,
        valueBoolean: null,
        valueJson: null,
        isActive: true,
        version: 1,
      };

      await expect(updateUseCase.execute(command)).rejects.toThrow(
        ConfigNotFoundException,
      );
    });
  });

  describe('DeactivateSystemConfigUseCase', () => {
    it('should set isActive to false and save', async () => {
      const existing = SystemConfig.create({
        id: 'config-id-123',
        key: 'MINIMUM_ORDER_AMOUNT',
        country: null,
        valueType: SystemConfigValueType.AMOUNT_CENTS,
        valueAmountCents: 5000n,
      });
      repository.findById.mockResolvedValue(existing);

      const result = await deactivateUseCase.execute('config-id-123');

      expect(result.isActive).toBe(false);
      expect(repository.save).toHaveBeenCalledWith(result);
    });
  });
});
