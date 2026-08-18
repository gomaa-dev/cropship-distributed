import { Logger } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { ProductEntitySchema } from 'generated/zod';
import { ProductSpecifications, ProductSpecificationsSchema } from '@shared/domain/types/product-specifications.type';
import { Money } from '@shared/domain/value-object/money.vo';
import { ProductId } from '@catalog-product/domain/value-objects/product-id.vo';
import { SupplierId } from '@supplier/domain/value-objects/supplier-id.vo';

import { DiscountType, InventoryChangeReason } from '@shared/domain/enums';
import { Product } from '../../../domain/aggregates/product.aggregate';
import { ImageData, ProductImages } from '../../../domain/aggregates/value-objects/product-images.vo';
import { ProductTags } from '../../../domain/aggregates/value-objects/product-tags.vo';
import { Rating } from '../../../domain/aggregates/value-objects/rating.vo';
import { SKU } from '../../../domain/aggregates/value-objects/sku-vo';
import { StockLevel } from '../../../domain/aggregates/value-objects/stock-level.vo';

export interface ProductPersistenceProps {
  id: string;
  slug: string;
  sku: string | null;
  nameEn: string;
  nameAr: string;
  descriptionEn: string | null;
  descriptionAr: string | null;
  unit: string;
  price: bigint;
  priceUnit: number;
  supplierId: string;
  currentStock: number;
  minStock: number;
  maxStock: number | null;
  minOrderQty: number;
  maxOrderQty: number;
  orderStep: number;
  defaultOrderQty: number;
  seasonalFlag: boolean;
  isActive: boolean;
  isFeatured: boolean;
  specifications: Prisma.InputJsonValue;
  images: Prisma.InputJsonValue;
  categoryId: string | null;
  tags: string[];
  rating: number;
  totalReviews: number;
  discountType: DiscountType | null;
  discountValue: bigint | null;
  discountStartsAt: Date | null;
  discountEndsAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  version: number;
}

export class ProductPersistenceMapper {
  private static readonly logger = new Logger(ProductPersistenceMapper.name);

  /**
   * Transforms a raw database record into a Domain Aggregate.
   */
  static toDomain(raw: unknown): Product | null {
    const parsed = ProductEntitySchema.safeParse(raw);

    if (!parsed.success) {
      this.logger.warn({ message: parsed.error.message }, `Product validation failed for record: ${parsed.error.message}`);
      return null;
    }

    const data = parsed.data;

    return Product.rehydrate({
      id: ProductId.fromString(data.id),
      sku: data.sku ? SKU.fromString(data.sku) : null,
      slug: data.slug,
      nameEn: data.nameEn,
      nameAr: data.nameAr,
      descriptionEn: data.descriptionEn,
      descriptionAr: data.descriptionAr,
      unit: data.unit,
      price: Money.fromCents(data.price),
      priceUnit: Number(data.priceUnit) / 1000,
      supplierId: SupplierId.fromString(data.supplierId),
      stockLevel: StockLevel.create({
        current: Number(data.currentStock) / 1000,
        min: Number(data.minStock) / 1000,
        max: data.maxStock ? Number(data.maxStock) / 1000 : null,
      }),
      minOrderQty: Number(data.minOrderQty) / 1000,
      maxOrderQty: Number(data.maxOrderQty) / 1000,
      orderStep: Number(data.orderStep) / 1000,
      defaultOrderQty: Number(data.defaultOrderQty) / 1000,
      seasonalFlag: data.seasonalFlag,
      isActive: data.isActive,
      isFeatured: data.isFeatured,
      specifications: data.specifications ? ProductSpecificationsSchema.parse(data.specifications) : null,
      images: ProductImages.fromCommand(data.images as unknown as ImageData[]),
      categoryId: data.categoryId,
      tags: ProductTags.fromArray(data.tags),
      rating: Rating.fromValue(data.rating || 0),
      totalReviews: data.totalReviews,
      discountType: data.discountType as DiscountType | null,
      discountValue: data.discountValue ? BigInt(data.discountValue) : null,
      discountStartsAt: data.discountStartsAt ? new Date(data.discountStartsAt) : null,
      discountEndsAt: data.discountEndsAt ? new Date(data.discountEndsAt) : null,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
      deletedAt: data.deletedAt ?? null,
      version: data.version,
    });
  }

  static toDomainMany(raw: unknown[]): Product[] {
    return raw.map((i) => this.toDomain(i)).filter((i): i is Product => i !== null);
  }

  /**
   * Transforms a Domain Aggregate into a plain props object for persistence.
   */
  static toPersistence(product: Product): ProductPersistenceProps {
    return {
      id: product.id.toString(),
      slug: product.slug,
      sku: product.sku?.getValue() || null,
      nameEn: product.nameEn,
      nameAr: product.nameAr,
      descriptionEn: product.descriptionEn,
      descriptionAr: product.descriptionAr,
      unit: product.unit,
      price: product.price.cents,
      priceUnit: Math.round(product.priceUnit * 1000),
      supplierId: product.supplierId.toString(),
      currentStock: Math.round(product.currentStock * 1000),
      minStock: Math.round(product.minStock * 1000),
      maxStock: product.maxStock !== null ? Math.round(product.maxStock * 1000) : null,
      minOrderQty: Math.round(product.minOrderQty * 1000),
      maxOrderQty: Math.round(product.maxOrderQty * 1000),
      orderStep: Math.round(product.orderStep * 1000),
      defaultOrderQty: Math.round(product.defaultOrderQty * 1000),
      seasonalFlag: product.isSeasonal,
      isActive: product.isActive,
      isFeatured: product.isFeatured,
      specifications: product.specifications as unknown as Prisma.InputJsonValue,
      images: (product.images ? product.images.getAll() : []) as unknown as Prisma.InputJsonValue,
      categoryId: product.categoryId,
      tags: [...product.tags.toArray()],
      rating: product.rating.getValue(),
      totalReviews: product.totalReviews,
      discountType: product.discount.type,
      discountValue: product.discount.value,
      discountStartsAt: product.discount.startsAt,
      discountEndsAt: product.discount.endsAt,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
      deletedAt: product.deletedAt,
      version: product.version,
    };
  }
}


