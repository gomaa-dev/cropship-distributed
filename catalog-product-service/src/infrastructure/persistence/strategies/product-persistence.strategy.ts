import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { DiscountType } from '@shared/domain/enums';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';

import { Product, ProductProps } from '../../../domain/aggregates/product.aggregate';
import { ProductPersistenceMapper, ProductPersistenceProps } from '../mappers/product-persistence.mapper';

@Injectable()
export class ProductPersistenceStrategy extends BasePersistenceStrategy<
  Product,
  ProductProps,
  ProductPersistenceProps,
  Prisma.ProductEntityCreateInput,
  Prisma.ProductEntityUpdateInput
> {
  /**
   * Transforms a Product aggregate into Prisma Create Input.
   */
  toPrismaCreate(product: Product): Prisma.ProductEntityCreateInput {
    const props = ProductPersistenceMapper.toPersistence(product);

    return {
      id: props.id,
      sku: props.sku,
      slug: props.slug,
      nameEn: props.nameEn,
      nameAr: props.nameAr,
      descriptionEn: props.descriptionEn,
      descriptionAr: props.descriptionAr,
      unit: props.unit,
      price: BigInt(props.price),
      priceUnit: props.priceUnit,
      currentStock: props.currentStock,
      minStock: props.minStock,
      maxStock: props.maxStock,
      minOrderQty: props.minOrderQty,
      maxOrderQty: props.maxOrderQty,
      orderStep: props.orderStep,
      defaultOrderQty: props.defaultOrderQty,
      seasonalFlag: props.seasonalFlag,
      isActive: props.isActive,
      isFeatured: props.isFeatured,
      images: props.images,
      tags: { set: props.tags },
      rating: props.rating,
      totalReviews: props.totalReviews,
      discountType: props.discountType,
      discountValue: props.discountValue,
      discountStartsAt: props.discountStartsAt,
      discountEndsAt: props.discountEndsAt,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
      deletedAt: props.deletedAt,
      version: props.version,
      // Relations
      supplier: {
        connect: { id: props.supplierId },
      },
      ...(props.categoryId && {
        category: {
          connect: { id: props.categoryId },
        },
      }),
    };
  }

  /**
   * Transforms a Product aggregate into Prisma Update Input with surgical diff.
   */
  toPrismaUpdateWithDiff(
    product: Product,
    original: ProductPersistenceProps,
  ): Prisma.ProductEntityUpdateInput {
    const current = ProductPersistenceMapper.toPersistence(product);

    const diff = this.computeDiff(original, current, {
      immutableFields: ['id', 'supplierId', 'createdAt', 'version'],
    });

    // Special handling for Prisma specific types
    if (diff.price) {
      diff.price = BigInt(diff.price);
    }

    if (diff.tags) {
      diff.tags = { set: diff.tags } as any;
    }

    // Handle category relation changes
    if (diff.categoryId !== undefined) {
      if (diff.categoryId === null) {
        (diff as any).category = { disconnect: true };
      } else {
        (diff as any).category = { connect: { id: diff.categoryId } };
      }
      delete diff.categoryId;
    }

    return diff as Prisma.ProductEntityUpdateInput;
  }
}



