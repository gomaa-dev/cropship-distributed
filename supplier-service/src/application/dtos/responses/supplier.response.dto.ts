import { SupplierType } from '@shared/domain/enums';

export interface SupplierResponseDto {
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

  // Farmer specific
  farmSize?: number | null;
  farmType?: string | null;
  organicCertified?: boolean | null;
  certifications?: string[];
  irrigationType?: string | null;
  soilType?: string | null;

  // Wholesaler specific
  warehouseSize?: number | null;
  storageCapacity?: number | null;
  tradeLicense?: string | null;
  taxNumber?: string | null;
  deliveryRadius?: number | null;
  minOrderQuantity?: number | null;
  supplierCount?: number | null;
}
