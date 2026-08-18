import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';
import { Supplier, SupplierProps } from '../../../domain/aggregates/supplier.aggregate';
import { SupplierPersistenceMapper, SupplierPersistenceProps } from '../mappers/supplier-persistence.mapper';

@Injectable()
export class SupplierPersistenceStrategy extends BasePersistenceStrategy<
  Supplier,
  SupplierProps,
  SupplierPersistenceProps,
  Prisma.SupplierEntityCreateInput,
  Prisma.SupplierEntityUpdateInput
> {
  toPrismaCreate(supplier: Supplier): Prisma.SupplierEntityCreateInput {
    const props = SupplierPersistenceMapper.toPersistence(supplier);

    return {
      id: props.id,
      user: { connect: { id: props.userId } },
      type: props.type,
      businessName: props.businessName,
      location: props.location,
      contactPhone: props.contactPhone,
      contactEmail: props.contactEmail,
      isVerified: props.isVerified,
      verificationDate: props.verificationDate,
      verificationNotes: props.verificationNotes,
      rating: props.rating,
      totalProducts: props.totalProducts,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
      version: 1,

      // Farmer
      farmSize: props.farmSize,
      farmType: props.farmType,
      organicCertified: props.organicCertified,
      certifications: props.certifications,
      irrigationType: props.irrigationType,
      soilType: props.soilType,

      // Wholesaler
      warehouseSize: props.warehouseSize,
      storageCapacity: props.storageCapacity,
      tradeLicense: props.tradeLicense,
      taxNumber: props.taxNumber,
      deliveryRadius: props.deliveryRadius,
      minOrderQuantity: props.minOrderQuantity,
      supplierCount: props.supplierCount,
    };
  }

  toPrismaUpdate(supplier: Supplier): Prisma.SupplierEntityUpdateInput {
    const props = SupplierPersistenceMapper.toPersistence(supplier);

    return {
      businessName: props.businessName,
      location: props.location,
      contactPhone: props.contactPhone,
      contactEmail: props.contactEmail,
      isVerified: props.isVerified,
      verificationDate: props.verificationDate,
      verificationNotes: props.verificationNotes,
      rating: props.rating,
      totalProducts: props.totalProducts,
      updatedAt: props.updatedAt,
      deletedAt: props.deletedAt,
      version: { increment: 1 },

      // Farmer
      farmSize: props.farmSize,
      farmType: props.farmType,
      organicCertified: props.organicCertified,
      certifications: props.certifications,
      irrigationType: props.irrigationType,
      soilType: props.soilType,

      // Wholesaler
      warehouseSize: props.warehouseSize,
      storageCapacity: props.storageCapacity,
      tradeLicense: props.tradeLicense,
      taxNumber: props.taxNumber,
      deliveryRadius: props.deliveryRadius,
      minOrderQuantity: props.minOrderQuantity,
      supplierCount: props.supplierCount,
    };
  }

  toPrismaUpdateWithDiff(
    supplier: Supplier,
    original: SupplierPersistenceProps,
  ): Prisma.SupplierEntityUpdateInput {
    const current = SupplierPersistenceMapper.toPersistence(supplier);

    const scalarDiff = this.computeDiff(original, current, {
      immutableFields: ['id', 'userId', 'createdAt', 'version'],
      includeVersion: true,
    });

    return {
      ...scalarDiff,
      updatedAt: supplier.updatedAt,
      // Soft delete handling
      ...(supplier.isActive && { deletedAt: null }),
      ...(supplier.isDeleted && current.deletedAt && { deletedAt: current.deletedAt }),
    };
  }
}


