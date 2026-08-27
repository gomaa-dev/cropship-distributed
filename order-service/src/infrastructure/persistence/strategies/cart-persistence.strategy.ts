import { Injectable } from '@nestjs/common';
import { Prisma, CartStatus as PrismaCartStatus } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';

import { Cart, CartProps } from '../../../domain/aggregates/cart.aggregate';
import { CartPersistenceMapper, CartPersistenceProps } from '../../mappers/cart-persistence.mapper';

@Injectable()
export class CartPersistenceStrategy extends BasePersistenceStrategy<
  Cart,
  CartProps,
  CartPersistenceProps,
  Prisma.CartEntityCreateInput,
  Prisma.CartEntityUpdateInput
> {
  /**
   * ATOMIC CREATE
   */
  toPrismaCreate(cart: Cart): Prisma.CartEntityCreateInput {
    const props = CartPersistenceMapper.toPersistence(cart);

    return {
      id: cart.id.toString(),
      customer: { connect: { id: props.customerId } },
      status: props.status as PrismaCartStatus,
      totalQuantity: props.totalQuantity,
      totalPrice: props.totalPriceCents,
      currency: props.currency,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
      deletedAt: props.deletedAt,
      deletedBy: props.deletedBy,
      version: props.version,
      items: {
        create: props.items.map((item) => {
          return {
            id: item.id,
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            originalUnitPrice: item.originalUnitPrice,
            subtotal: item.subtotal,
            imageUrl: item.imageUrl,
            minQuantity: item.minQuantity,
            maxQuantity: item.maxQuantity,
            stepQuantity: item.stepQuantity,
            createdAt: item.createdAt,
            updatedAt: item.updatedAt,
          };
        }),
      },
    };
  }

  /**
   * UPSERT STRATEGY (Surgical & Robust)
   */
  toPrismaUpdateWithDiff(cart: Cart, original: CartPersistenceProps): Prisma.CartEntityUpdateInput {
    const current = CartPersistenceMapper.toPersistence(cart);

    const scalarDiff = this.computeDiff(original, current, {
      immutableFields: ['id', 'customerId', 'createdAt', 'version'],
      excludeFields: ['items', 'totalPriceCents'],
      includeVersion: true,
    });

    const prismaStatus = scalarDiff.status as PrismaCartStatus | undefined;

    const currentItems = current.items;
    const existingItemIds = original.items.map((i) => i.id);
    const delta = this.computeArrayDelta(existingItemIds, currentItems);

    return {
      ...scalarDiff,
      status: prismaStatus,
      totalPrice: current.totalPriceCents,
      items: {
        deleteMany: {
          id: { in: delta.toDelete },
        },
        create: delta.toCreate.map((item) => ({
          id: item.id,
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          originalUnitPrice: item.originalUnitPrice,
          subtotal: item.subtotal,
          imageUrl: item.imageUrl,
          minQuantity: item.minQuantity,
          maxQuantity: item.maxQuantity,
          stepQuantity: item.stepQuantity,
          createdAt: item.createdAt,
          updatedAt: item.updatedAt,
        })),
        update: delta.toUpdate.map((item) => ({
          where: { id: item.id },
          data: {
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            originalUnitPrice: item.originalUnitPrice,
            subtotal: item.subtotal,
            updatedAt: new Date(),
          },
        })),
      },
    };
  }
}
