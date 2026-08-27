import { SupplierType } from '@shared/domain/enums';
import { SupplierPersistenceMapper } from '../../../infra/mappers/supplier-persistence.mapper';
import { Farmer } from '../../../domain/models/farmer.entity';
import { Wholesaler } from '../../../domain/models/wholesaler.entity';
import * as crypto from 'crypto';

describe('SupplierPersistenceMapper', () => {
  const commonRaw = {
    id: crypto.randomUUID(),
    userId: crypto.randomUUID(),
    businessName: 'Test Supplier',
    location: 'Test Location',
    contactPhone: '123456',
    contactEmail: 'test@test.com',
    isVerified: false,
    verificationDate: null,
    verificationNotes: null,
    rating: 0,
    totalProducts: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
    deletedAt: null,
    version: 1,

    // Farmer-specific
    farmSize: null,
    farmType: null,
    organicCertified: null,
    certifications: null,
    irrigationType: null,
    soilType: null,

    // Wholesaler-specific
    warehouseSize: null,
    storageCapacity: null,
    tradeLicense: null,
    taxNumber: null,
    deliveryRadius: null,
    minOrderQuantity: null,
    supplierCount: null,
  };

  describe('toDomain', () => {
    it('should rehydrate a Farmer when type is FARMER', () => {
      const raw = {
        ...commonRaw,
        type: SupplierType.FARMER,
        farmSize: 10,
        farmType: 'organic',
        organicCertified: true,
        certifications: ['ISO9001'],
        irrigationType: 'Drip',
        soilType: 'Clay',
      };

      const result = SupplierPersistenceMapper.toDomain(raw);

      expect(result).toBeInstanceOf(Farmer);
      expect(result.type).toBe(SupplierType.FARMER);
      const farmer = result as Farmer;
      expect(farmer.farmSize).toBe(10);
      expect(farmer.farmType).toBe('organic');
      expect(farmer.certifications).toContain('ISO9001');
    });

    it('should rehydrate a Wholesaler when type is WHOLESALER', () => {
      const raw = {
        ...commonRaw,
        type: SupplierType.WHOLESALER,
        warehouseSize: 100,
        storageCapacity: 5000,
        tradeLicense: 'LICENSE123',
      };

      const result = SupplierPersistenceMapper.toDomain(raw);

      expect(result).toBeInstanceOf(Wholesaler);
      expect(result.type).toBe(SupplierType.WHOLESALER);
      const wholesaler = result as Wholesaler;
      expect(wholesaler.warehouseSize).toBe(100);
      expect(wholesaler.storageCapacity).toBe(5000);
      expect(wholesaler.tradeLicense).toBe('LICENSE123');
    });
  });

  describe('toPersistence', () => {
    it('should map a Farmer to persistence props', () => {
      const farmer = Farmer.rehydrate({
        id: any(),
        userId: any(),
        type: SupplierType.FARMER,
        businessName: 'Farmer Joe',
        location: null,
        contactPhone: null,
        contactEmail: null,
        isVerified: false,
        verificationDate: null,
        verificationNotes: null,
        rating: 0,
        totalProducts: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
        deletedAt: null,
        version: 1,
        farmSize: 20,
        farmType: 'organic',
        organicCertified: true,
        certifications: [],
        irrigationType: null,
        soilType: null,
      });

      const result = SupplierPersistenceMapper.toPersistence(farmer);

      expect(result.type).toBe(SupplierType.FARMER);
      expect(result.farmSize).toBe(20);
      expect(result.warehouseSize).toBeNull();
    });
  });
});

function any(): any { return {} as any; }
