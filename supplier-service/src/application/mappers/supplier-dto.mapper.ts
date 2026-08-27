import { Supplier } from '../../domain/aggregates/supplier.aggregate';
import { Farmer } from '../../domain/aggregates/farmer.entity';
import { Wholesaler } from '../../domain/aggregates/wholesaler.entity';
import { SupplierResponseDto } from '@shared/dtos/supplier/responses/supplier.response.dto';

export class SupplierDtoMapper {
  static toResponse(supplier: Supplier): SupplierResponseDto {
    const common = {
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
    };

    if (supplier instanceof Farmer) {
      return {
        ...common,
        farmSize: supplier.farmSize,
        farmType: supplier.farmType,
        organicCertified: supplier.organicCertified,
        certifications: supplier.certifications,
        irrigationType: supplier.irrigationType,
        soilType: supplier.soilType,
      };
    }

    if (supplier instanceof Wholesaler) {
      return {
        ...common,
        warehouseSize: supplier.warehouseSize,
        storageCapacity: supplier.storageCapacity,
        tradeLicense: supplier.tradeLicense,
        taxNumber: supplier.taxNumber,
        deliveryRadius: supplier.deliveryRadius,
        minOrderQuantity: supplier.minOrderQuantity,
        supplierCount: supplier.supplierCount,
      };
    }

    return common;
  }
}
