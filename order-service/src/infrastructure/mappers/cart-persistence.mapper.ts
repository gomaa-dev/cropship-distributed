import { Prisma } from '@prisma/client';
import { CartEntitySchema, ProductEntity } from 'generated/zod';

import { CartStatus } from '@shared/domain/enums/prisma-enums';
import { Cart } from '../../domain/aggregates/cart.aggregate';
import { CartItemPersistenceMapper, CartItemCreatePersistenceProps } from './cart-item-persistence.mapper';

export interface CartPersistenceProps {
  id: string;
  customerId: string;
  status: CartStatus;
  items: CartItemCreatePersistenceProps[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  deletedBy: string | null;
  // Denormalized totals for performance
  totalQuantity: number;
  totalPriceCents: bigint;
  currency: string;
  version: number;
}

/**
 * Define a strictly typed relation for mapping
 */
export type CartWithRelations = Prisma.CartEntityGetPayload<{
  include: {
    items: {
      include: {
        product: true;
      };
    };
  };
}> & {
  items: Array<Prisma.CartItemEntityGetPayload<{ include: { product: true } }> & {
    product: ProductEntity;
  }>;
};

export class CartPersistenceMapper {
  /**
   * PERSISTENCE -> DOMAIN
   */
  static toDomain(raw: unknown): Cart {
    const validated = CartEntitySchema.parse(raw);
    const data = raw as CartWithRelations;

    return Cart.rehydrate({
      id: validated.id,
      customerId: validated.customerId,
      status: validated.status as CartStatus,
      items: (data.items || []).map((item) => {
        // Fallback logic for legacy items missing snapshots:
        // Use snapshotted value if present, otherwise try to pull from the joined product
        const productImages = (item.product?.images as unknown) as Record<string, unknown> | null;
        const fallbackImageUrl = typeof productImages?.main === 'string' ? productImages.main : null;
        const imageUrl = item.imageUrl || fallbackImageUrl;
        const minQty = item.minQuantity ?? item.product?.minOrderQty ?? 0;
        const maxQty = item.maxQuantity ?? item.product?.maxOrderQty ?? 99999;
        const stepQty = item.stepQuantity ?? item.product?.orderStep ?? 1;

        return {
          id: item.id,
          cartId: item.cartId,
          productId: item.productId,
          productNameEn: item.product?.nameEn || 'Unknown Product',
          productNameAr: item.product?.nameAr || 'منتج غير معروف',
          unit: item.product?.unit || 'unit',
          priceUnit: item.product?.priceUnit ? Number(item.product.priceUnit) / 1000 : 1,
          quantity: Number(item.quantity) / 1000,
          unitPrice: item.unitPrice,
          originalUnitPrice: item.originalUnitPrice ?? null,
          subtotal: item.subtotal,
          imageUrl,
          minQuantity: minQty,
          maxQuantity: maxQty,
          stepQuantity: stepQty,
          createdAt: item.createdAt,
          updatedAt: item.updatedAt,
        };
      }),
      createdAt: validated.createdAt,
      updatedAt: validated.updatedAt,
      deletedAt: validated.deletedAt ?? null,
      deletedBy: validated.deletedBy ?? null,
      totalQuantity: Number(validated.totalQuantity) / 1000,
      totalPriceCents: validated.totalPrice,
      currency: validated.currency,
      version: validated.version,
    });
  }

  /**
   * DOMAIN -> PERSISTENCE
   */
  static toPersistence(cart: Cart): CartPersistenceProps {
    return {
      id: cart.id.toString(),
      customerId: cart.customerId.toString(),
      status: cart.status,
      totalQuantity: Math.round(cart.totalQuantity * 1000),
      totalPriceCents: cart.totalPriceCents,
      currency: cart.currency,
      createdAt: cart.createdAt,
      updatedAt: cart.updatedAt,
      deletedAt: cart.deletedAt,
      deletedBy: cart.deletedBy,
      version: cart.version,
      items: cart.items.map((item) => CartItemPersistenceMapper.toPersistence(item)),
    };
  }
}
