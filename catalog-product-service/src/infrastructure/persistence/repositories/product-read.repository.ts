import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { ListResult } from '@shared/common/utils/pagination/types/pagination.types';
import { PrismaUtil } from '@shared/common/utils/pagination/utils/prisma.util';

import { DiscountType } from '@shared/domain/enums';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { ProductListingDTO } from '../../../application/mappers/product-dto.mapper';
import {
  IProductReadRepository,
  ProductSearchCriteria,
} from '../../../domain/contracts/product-read.repository.interface';
import { ProductDiscount } from '../../../domain/aggregates/value-objects/product-discount.vo';
import { ImageData, ProductImages } from '../../../domain/aggregates/value-objects/product-images.vo';

@Injectable()
export class ProductReadRepository implements IProductReadRepository {
  constructor(private readonly prisma: PrismaService) {}

  async search(criteria: ProductSearchCriteria): Promise<ListResult<ProductListingDTO>> {
    const where = this.buildWhere(criteria);
    const orderBy = PrismaUtil.toOrderBy(criteria.sortBy, criteria.sortOrder);

    const [rawItems, total] = await Promise.all([
      this.prisma.productEntity.findMany({
        where,
        select: this.productListingSelect,
        orderBy,
        ...PrismaUtil.paginate(criteria.page, criteria.limit),
      }),
      this.prisma.productEntity.count({ where }),
    ]);

    const items = rawItems.map((raw) => this.toProductListingDTO(raw));

    return { items, total };
  }

  async countByCriteria(
    criteria: Omit<ProductSearchCriteria, 'page' | 'limit' | 'sortBy' | 'sortOrder'>,
  ): Promise<number> {
    const where = this.buildWhere(criteria);
    return this.prisma.productEntity.count({ where });
  }

  async getMostSelling(limit: number, offset: number): Promise<ListResult<ProductListingDTO>> {
    const rawItems = await this.prisma.$queryRaw<any[]>`
      SELECT 
        p.id, 
        p."nameEn", 
        p."nameAr", 
        p.price, 
        p."priceUnit", 
        p.unit, 
        p."categoryId", 
        p."minOrderQty", 
        p."maxOrderQty", 
        p."orderStep", 
        p."defaultOrderQty", 
        p."currentStock", 
        p."maxStock", 
        p."minStock", 
        p.images, 
        p."isActive", 
        p."isFeatured",
        p.specifications,
        p."discountType",
        p."discountValue",
        p."discountStartsAt",
        p."discountEndsAt",
        COALESCE(SUM(CASE WHEN o.status IN ('PROCESSING', 'SHIPPED', 'COMPLETED') THEN oi.quantity ELSE 0 END), 0) as "totalSold"
      FROM "product" p
      LEFT JOIN "order_item" oi ON p.id = oi."productId"
      LEFT JOIN "order" o ON oi."orderId" = o.id
      WHERE p."isActive" = true
      GROUP BY p.id
      ORDER BY "totalSold" DESC, p."createdAt" DESC
      LIMIT ${limit} OFFSET ${offset}
    `;

    // Precise total count of active products with at least one valid sale
    const totalResult = await this.prisma.$queryRaw<any[]>`
      SELECT COUNT(DISTINCT p.id)::int as count
      FROM "product" p
      INNER JOIN "order_item" oi ON p.id = oi."productId"
      INNER JOIN "order" o ON oi."orderId" = o.id
      WHERE p."isActive" = true
        AND o.status IN ('PROCESSING', 'SHIPPED', 'COMPLETED')
    `;
    const total = totalResult[0]?.count || 0;

    const items = rawItems.map((raw) => this.toProductListingDTO(raw));

    return { items, total };
  }

  // ===========================================================================
  // PRIVATE SELECT PROJECTION
  // ===========================================================================

  private readonly productListingSelect = {
    id: true,
    nameEn: true,
    nameAr: true,
    price: true,
    priceUnit: true,
    unit: true,
    categoryId: true,
    minOrderQty: true,
    maxOrderQty: true,
    orderStep: true,
    defaultOrderQty: true,
    currentStock: true,
    maxStock: true,
    minStock: true,
    images: true,
    isActive: true,
    isFeatured: true,
    specifications: true,
    discountType: true,
    discountValue: true,
    discountStartsAt: true,
    discountEndsAt: true,
  } as const;

  // ===========================================================================
  // PRIVATE HELPERS
  // ===========================================================================

  private buildWhere(
    criteria: Omit<ProductSearchCriteria, 'page' | 'limit' | 'sortBy' | 'sortOrder'>,
  ): Prisma.ProductEntityWhereInput {
    const { search, categoryId, parentCategoryId, supplierId, isActive } = criteria;

    const where: Prisma.ProductEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
    };

    if (isActive !== undefined) {
      where.isActive = isActive;
    }

    if (search) {
      where.OR = [{ nameEn: PrismaUtil.toSearch(search) }, { nameAr: PrismaUtil.toSearch(search) }];
    }

    if (parentCategoryId) {
      where.category = { parentId: parentCategoryId };
    } else if (categoryId) {
      where.categoryId = categoryId;
    }

    if (supplierId) {
      where.supplierId = supplierId;
    }

    return where;
  }

  private toProductListingDTO(raw: {
    id: string;
    nameEn: string;
    nameAr: string;
    price: bigint | number;
    priceUnit: number;
    unit: string;
    categoryId: string | null;
    minOrderQty: number;
    maxOrderQty: number;
    orderStep: number;
    defaultOrderQty: number;
    currentStock: number;
    maxStock: number | null;
    minStock: number;
    images: unknown;
    isActive: boolean;
    isFeatured: boolean;
    specifications: unknown;
    discountType: string | null;
    discountValue: bigint | null;
    discountStartsAt: Date | null;
    discountEndsAt: Date | null;
  }): ProductListingDTO {
    const discount = ProductDiscount.create(
      raw.discountType as DiscountType | null,
      raw.discountValue ? BigInt(raw.discountValue) : null,
      raw.discountStartsAt,
      raw.discountEndsAt,
    );

    const isActive = discount.isActive();
    const discountedPriceCents = isActive ? discount.applyTo(BigInt(raw.price)) : null;

    let discountPercentage = null;
    if (isActive) {
      if (discount.type === DiscountType.PERCENTAGE) {
        discountPercentage = Number(discount.value) / 100;
      } else if (discount.type === DiscountType.FIXED_AMOUNT) {
        discountPercentage = Number((BigInt(discount.value!) * 10000n) / BigInt(raw.price)) / 100;
      }
    }

    return {
      id: raw.id,
      nameEn: raw.nameEn,
      nameAr: raw.nameAr,
      price: Number(raw.price),
      priceUnit: raw.priceUnit / 1000,
      unit: raw.unit,
      categoryId: raw.categoryId,
      quantity: {
        min: raw.minOrderQty / 1000,
        max: raw.maxOrderQty / 1000,
        step: raw.orderStep / 1000,
        default: raw.defaultOrderQty / 1000,
      },
      stock: {
        current: raw.currentStock / 1000,
        max: raw.maxStock !== null ? raw.maxStock / 1000 : null,
        low_stock_threshold: raw.minStock / 1000,
        isInStock: raw.currentStock > 0,
      },
      images: ProductImages.fromCommand(raw.images as ImageData[])?.toDTO() ?? null,
      isActive: raw.isActive,
      isFeatured: raw.isFeatured,
      specifications: raw.specifications as any,
      discountType: isActive ? discount.type : null,
      discountValue: isActive ? Number(discount.value) : null,
      discountStartsAt: discount.startsAt?.toISOString() ?? null,
      discountEndsAt: discount.endsAt?.toISOString() ?? null,
      discountedPrice: discountedPriceCents !== null ? Number(discountedPriceCents) : null,
      discountPercentage,
    };
  }
}


