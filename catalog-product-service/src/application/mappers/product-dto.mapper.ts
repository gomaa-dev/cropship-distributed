import { DiscountType } from '@shared/domain/enums';
import { Product } from '../../domain/aggregates/product.aggregate';
import {
  ProductDTO,
  ProductListingDTO,
  ProductQuantityDTO,
  ProductStockDTO,
} from '../../../shared/dtos/product.dto';

export {
  ProductDTO,
  ProductListingDTO,
  ProductQuantityDTO,
  ProductStockDTO,
};

/**
 * Mapper class for converting Product aggregate to DTOs
 */
export class ProductDTOMapper {
  /**
   * Maps Product aggregate to ProductDTO (full details for single product view)
   */
  static toProductDTO(product: Product): ProductDTO {
    const discount = product.discount;
    const isActive = discount.isActive();
    const discountedPriceCents = isActive ? discount.applyTo(product.price.cents) : null;

    let discountPercentage = null;
    if (isActive) {
      if (discount.type === DiscountType.PERCENTAGE) {
        discountPercentage = Number(discount.value) / 100;
      } else if (discount.type === DiscountType.FIXED_AMOUNT) {
        discountPercentage = Number((BigInt(discount.value!) * 10000n) / product.price.cents) / 100;
      }
    }

    return {
      id: product.id.toString(),
      nameEn: product.nameEn,
      nameAr: product.nameAr,
      price: Number(product.price.cents),
      priceUnit: product.priceUnit,
      unit: product.unit,
      descriptionEn: product.descriptionEn,
      descriptionAr: product.descriptionAr,
      sku: product.sku?.getValue() || null,
      seasonalFlag: product.isSeasonal,
      tags: product.tagsArray,
      rating: product.ratingValue,
      total_reviews: product.totalReviews,
      categoryId: product.categoryId,
      quantity: product.quantity,
      stock: product.stock,
      images: product.images?.toDTO() || null,
      isActive: product.isActive,
      isFeatured: product.isFeatured,
      specifications: product.specifications,
      discountType: isActive ? discount.type : null,
      discountValue: isActive ? Number(discount.value) : null,
      discountStartsAt: discount.startsAt?.toISOString() ?? null,
      discountEndsAt: discount.endsAt?.toISOString() ?? null,
      discountedPrice: discountedPriceCents !== null ? Number(discountedPriceCents) : null,
      discountPercentage,
    };
  }

  /**
   * Maps Product aggregate to ProductListingDTO (minimal fields for listing)
   */
  static toProductListingDTO(product: Product): ProductListingDTO {
    const discount = product.discount;
    const isActive = discount.isActive();
    const discountedPriceCents = isActive ? discount.applyTo(product.price.cents) : null;

    let discountPercentage = null;
    if (isActive) {
      if (discount.type === DiscountType.PERCENTAGE) {
        discountPercentage = Number(discount.value) / 100;
      } else if (discount.type === DiscountType.FIXED_AMOUNT) {
        discountPercentage = Number((BigInt(discount.value!) * 10000n) / product.price.cents) / 100;
      }
    }

    return {
      id: product.id.toString(),
      nameEn: product.nameEn,
      nameAr: product.nameAr,
      price: Number(product.price.cents),
      priceUnit: product.priceUnit,
      unit: product.unit,
      categoryId: product.categoryId,
      quantity: product.quantity,
      stock: product.stock,
      images: product.images?.toDTO() || null,
      isActive: product.isActive,
      isFeatured: product.isFeatured,
      specifications: product.specifications,
      discountType: isActive ? discount.type : null,
      discountValue: isActive ? Number(discount.value) : null,
      discountStartsAt: discount.startsAt?.toISOString() ?? null,
      discountEndsAt: discount.endsAt?.toISOString() ?? null,
      discountedPrice: discountedPriceCents !== null ? Number(discountedPriceCents) : null,
      discountPercentage,
    };
  }
}
