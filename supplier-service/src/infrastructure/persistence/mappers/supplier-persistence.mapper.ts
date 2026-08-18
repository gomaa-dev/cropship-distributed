import { SupplierEntitySchema } from 'generated/zod';
import { SupplierType } from '@shared/domain/enums';
import { SupplierId } from '@supplier/domain/value-objects/supplier-id.vo';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { Supplier } from '../../../domain/aggregates/supplier.aggregate';
import { Farmer } from '../../../domain/aggregates/farmer.entity';
import { Wholesaler } from '../../../domain/aggregates/wholesaler.entity';

export interface SupplierPersistenceProps {
  id: string;
  userId: string;
  type: SupplierType;
  businessName: string;
  location: string | null;
  contactPhone: string | null;
  contactEmail: string | null;
  isVerified: boolean;
  verificationDate: Date | null;
  verificationNotes: string | null;
  rating: number;
  totalProducts: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  version: number;

  // Farmer-specific
  farmSize: number | null;
  farmType: string | null;
  organicCertified: boolean | null;
  certifications: any;
  irrigationType: string | null;
  soilType: string | null;

  // Wholesaler-specific
  warehouseSize: number | null;
  storageCapacity: number | null;
  tradeLicense: string | null;
  taxNumber: string | null;
  deliveryRadius: number | null;
  minOrderQuantity: number | null;
  supplierCount: number | null;
}

export class SupplierPersistenceMapper {
  static toDomain(raw: unknown): Farmer | Wholesaler {
    const validated = SupplierEntitySchema.parse(raw);

    const commonProps = {
      id: SupplierId.fromString(validated.id),
      userId: UserId.fromString(validated.userId),
      type: validated.type as SupplierType,
      businessName: validated.businessName,
      location: validated.location ?? null,
      contactPhone: validated.contactPhone ?? null,
      contactEmail: validated.contactEmail ?? null,
      isVerified: validated.isVerified ?? false,
      verificationDate: validated.verificationDate ?? null,
      verificationNotes: validated.verificationNotes ?? null,
      rating: validated.rating ?? 0,
      totalProducts: validated.totalProducts ?? 0,
      createdAt: validated.createdAt,
      updatedAt: validated.updatedAt,
      deletedAt: validated.deletedAt ?? null,
      version: validated.version ?? 1,
    };

    if ((validated.type as SupplierType) === SupplierType.FARMER) {
      return Farmer.rehydrate({
        ...commonProps,
        farmSize: (validated as any).farmSize ?? null,
        farmType: (validated as any).farmType ?? null,
        organicCertified: (validated as any).organicCertified ?? null,
        certifications: (validated as any).certifications ? (Array.isArray((validated as any).certifications) ? (validated as any).certifications : []) : [],
        irrigationType: (validated as any).irrigationType ?? null,
        soilType: (validated as any).soilType ?? null,
      });
    }

    return Wholesaler.rehydrate({
      ...commonProps,
      warehouseSize: (validated as any).warehouseSize ?? null,
      storageCapacity: (validated as any).storageCapacity ?? null,
      tradeLicense: (validated as any).tradeLicense ?? null,
      taxNumber: (validated as any).taxNumber ?? null,
      deliveryRadius: (validated as any).deliveryRadius ?? null,
      minOrderQuantity: (validated as any).minOrderQuantity ?? null,
      supplierCount: (validated as any).supplierCount ?? null,
    });
  }

  static toDomainMany(raw: unknown[]): Supplier[] {
    return raw.map((i) => this.toDomain(i));
  }

  static toPersistence(supplier: Supplier): SupplierPersistenceProps {
    
    return {
      id: supplier.id.toString(),
      userId: supplier.userId.value,
      type: supplier.type,
      businessName: supplier.businessName,
      location: supplier.location,
      contactPhone: supplier.contactPhone,
      contactEmail: supplier.contactEmail,
      isVerified: supplier.isVerified,
      verificationDate: supplier.verificationDate,
      verificationNotes: supplier.verificationNotes,
      rating: supplier.rating,
      totalProducts: supplier.totalProducts,
      createdAt: supplier.createdAt,
      updatedAt: supplier.updatedAt,
      deletedAt: supplier.deletedAt,
      version: supplier.version,

      // Farmer
      farmSize: supplier.type === SupplierType.FARMER ? ((supplier as Farmer).farmSize ?? null) : null,
      farmType: supplier.type === SupplierType.FARMER ? ((supplier as Farmer).farmType ?? null) : null,
      organicCertified: supplier.type === SupplierType.FARMER ? ((supplier as Farmer).organicCertified ?? null) : null,
      certifications: supplier.type === SupplierType.FARMER ? ((supplier as Farmer).certifications ?? []) : null,
      irrigationType: supplier.type === SupplierType.FARMER ? ((supplier as Farmer).irrigationType ?? null) : null,
      soilType: supplier.type === SupplierType.FARMER ? ((supplier as Farmer).soilType ?? null) : null,

      // Wholesaler
      warehouseSize: supplier.type === SupplierType.WHOLESALER ? ((supplier as Wholesaler).warehouseSize ?? null) : null,
      storageCapacity: supplier.type === SupplierType.WHOLESALER ? ((supplier as Wholesaler).storageCapacity ?? null) : null,
      tradeLicense: supplier.type === SupplierType.WHOLESALER ? ((supplier as Wholesaler).tradeLicense ?? null) : null,
      taxNumber: supplier.type === SupplierType.WHOLESALER ? ((supplier as Wholesaler).taxNumber ?? null) : null,
      deliveryRadius: supplier.type === SupplierType.WHOLESALER ? ((supplier as Wholesaler).deliveryRadius ?? null) : null,
      minOrderQuantity: supplier.type === SupplierType.WHOLESALER ? ((supplier as Wholesaler).minOrderQuantity ?? null) : null,
      supplierCount: supplier.type === SupplierType.WHOLESALER ? ((supplier as Wholesaler).supplierCount ?? null) : null,
    };
  }

}


