import { ProductSpecifications } from '@shared/domain/types/product-specifications.type';

export interface UpdateProductCommand {
  readonly id: string;
  readonly nameEn?: string;
  readonly nameAr?: string;
  readonly descriptionEn?: string;
  readonly descriptionAr?: string;
  readonly sku?: string;
  readonly categoryId?: string | null;
  readonly price?: number;
  readonly priceUnit?: number;
  readonly specifications?: ProductSpecifications;
  readonly isActive?: boolean;
  readonly changedBy: string; // Admin ID
}
