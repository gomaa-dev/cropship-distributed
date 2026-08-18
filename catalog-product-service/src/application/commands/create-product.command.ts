import { ProductSpecifications } from '@shared/domain/types/product-specifications.type';
import { ImageData } from '../../domain/aggregates/value-objects/product-images.vo';

export interface CreateProductCommand {
  readonly slug: string;
  readonly nameEn: string;
  readonly nameAr: string;
  readonly unit: string;
  readonly price: number;
  readonly priceUnit?: number;
  readonly supplierId: string;

  readonly descriptionEn?: string | null;
  readonly descriptionAr?: string | null;
  readonly sku?: string | null;
  readonly initialStock?: number;
  readonly minStock?: number;
  readonly maxStock?: number | null;
  readonly minOrderQty?: number;
  readonly maxOrderQty?: number;
  readonly orderStep?: number;
  readonly defaultOrderQty?: number;
  readonly categoryId?: string | null;

  readonly tags?: readonly string[];
  readonly images?: readonly ImageData[];
  readonly specifications?: ProductSpecifications;
}
