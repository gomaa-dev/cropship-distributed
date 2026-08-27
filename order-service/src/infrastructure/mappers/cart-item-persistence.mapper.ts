import { Prisma } from '@prisma/client';
import { CartItemEntitySchema, ProductEntity } from 'generated/zod';

import { CartItem } from '../../domain/aggregates/entities/cart-item.entity';

export type CartItemWithRelations = Prisma.CartItemEntityGetPayload<{
  include: {
    product: true;
  };
}> & {
  product: ProductEntity;
};

export interface CartItemCreatePersistenceProps {
  id: string;
  productId: string;
  quantity: number;
  unitPrice: bigint;
  originalUnitPrice: bigint | null;
  subtotal: bigint;
  imageUrl: string | null;
  minQuantity: number;
  maxQuantity: number;
  stepQuantity: number;
  createdAt: Date;
  updatedAt: Date;
}

export class CartItemPersistenceMapper {
  /**
   * PERSISTENCE -> DOMAIN
   */
  static toDomain(raw: unknown): CartItem {
    // Validates basic fields from schema
    // Note: We access raw.originalUnitPrice directly as the generated schema might be outdated
    const validated = CartItemEntitySchema.parse(raw);
    const data = raw as CartItemWithRelations;

    // Use snapshotted values if available, fallback to product relation for legacy data
    const productNameEn = data.product?.nameEn || 'Unknown Product';
    const productNameAr = data.product?.nameAr || 'منتج غير معروف';
    const unit = data.product?.unit || 'unit';
    const priceUnit = data.product?.priceUnit ? Number(data.product.priceUnit) / 1000 : 1;

    const rawItem = raw as Record<string, unknown>;
    const productImages = (data.product?.images as unknown) as Record<string, unknown> | null;

    const fallbackImageUrl = typeof productImages?.main === 'string' ? productImages.main : null;
    const imageUrl = (rawItem.imageUrl as string | null) || fallbackImageUrl;
    const minQuantity = (rawItem.minQuantity as number | null) ?? data.product?.minOrderQty ?? 0;
    const maxQuantity = (rawItem.maxQuantity as number | null) ?? data.product?.maxOrderQty ?? 99999;
    const stepQuantity = (rawItem.stepQuantity as number | null) ?? data.product?.orderStep ?? 1;

    return CartItem.fromPersistence({
      id: String(validated.id),
      cartId: validated.cartId,
      productId: validated.productId,
      productNameEn: productNameEn,
      productNameAr: productNameAr,
      unit: unit,
      priceUnit: priceUnit,
      quantity: Number(validated.quantity) / 1000,
      unitPrice: validated.unitPrice,
      originalUnitPrice: data.originalUnitPrice ?? null,
      subtotal: validated.subtotal,
      imageUrl,
      minQuantity,
      maxQuantity,
      stepQuantity,
      createdAt: validated.createdAt,
      updatedAt: validated.updatedAt,
    });
  }

  /**
   * DOMAIN -> PERSISTENCE
   */
  static toPersistence(item: CartItem): CartItemCreatePersistenceProps {
    const constraints = item.getQuantityConstraints();
    return {
      id: item.getId().toString(),
      productId: item.getProductId().toString(),
      quantity: Math.round(item.getQuantityValue() * 1000),
      unitPrice: item.getUnitPriceCents(),
      originalUnitPrice: item.getOriginalUnitPriceCents(),
      subtotal: item.getSubtotal().cents,
      imageUrl: item.getImageUrl(),
      minQuantity: constraints.min,
      maxQuantity: constraints.max,
      stepQuantity: constraints.step,
      createdAt: item.getCreatedAt(),
      updatedAt: item.getUpdatedAt(),
    };
  }
}
