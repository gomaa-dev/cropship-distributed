import { Injectable } from '@nestjs/common';
import { ConflictResolution, DeliveryType, OrderStatus, PaymentMethod, PaymentStatus, Prisma } from '@prisma/client';
import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';
import { Order, OrderPersistenceProps, OrderProps } from '../../../domain/aggregates/order.aggregate';
import { OrderPersistenceMapper } from '../../mappers/order-persistence.mapper';

@Injectable()
export class OrderPersistenceStrategy extends BasePersistenceStrategy<
  Order,
  OrderProps,
  OrderPersistenceProps,
  Prisma.OrderEntityCreateInput,
  Prisma.OrderEntityUpdateInput
> {
  /**
   * ATOMIC CREATE
   */
  toPrismaCreate(order: Order): Prisma.OrderEntityCreateInput {
    const props = OrderPersistenceMapper.toPersistence(order);

    return {
      id: props.id,
      orderNumber: props.orderNumber,
      version: props.version,
      idempotencyKey: props.idempotencyKey,
      customer: { connect: { id: props.customerId } },
      userId: props.userId,
      deliveryAddressSnapshot: props.deliveryAddressSnapshot,

      promoCode: props.promoCodeId ? { connect: { id: props.promoCodeId } } : undefined,
      orderDate: props.orderDate,
      status: props.status as OrderStatus,
      totalAmount: props.totalAmount,
      discount: props.discount,
      deliveryFee: props.deliveryFee,
      tax: props.tax,
      finalAmount: props.finalAmount,
      currency: props.currency,
      paymentStatus: props.paymentStatus as PaymentStatus,
      paymentMethod: props.paymentMethod as PaymentMethod,
      deliveryStatus: props.deliveryStatus,
      driverPhone: props.driverPhone,
      estimatedDelivery: props.estimatedDelivery,
      actualDelivery: props.actualDelivery,
      deliverySlotId: props.deliverySlotId,
      deliveryType: props.deliveryType as DeliveryType,
      conflictResolution: props.conflictResolution as ConflictResolution,
      notes: props.notes,
      cancellationReason: props.cancellationReason,
      depositPercentage: props.depositPercentage,
      deletedAt: props.deletedAt,
      deletedBy: props.deletedBy,
      items: {
        create: props.items.map((item) => ({
          productId: item.productId,
          productName: item.productName, // Legacy fallback
          productNameEn: item.productNameEn,
          productNameAr: item.productNameAr,
          unit: item.unit,
          priceUnit: item.priceUnit,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          originalUnitPrice: item.originalUnitPrice,
          subtotal: item.subtotal,
        })),
      },
      statusHistory: {
        create: props.statusHistory.map((history) => ({
          status: history.status as OrderStatus,
          notes: history.notes,
          createdBy: history.createdBy,
          createdAt: history.createdAt,
        })),
      },
    };
  }

  /**
   * REPLACE STRATEGY
   */
  toPrismaUpdate(order: Order): Prisma.OrderEntityUpdateInput {
    const props = OrderPersistenceMapper.toPersistence(order);

    return {
      status: props.status as OrderStatus,
      paymentStatus: props.paymentStatus as PaymentStatus,
      paymentMethod: props.paymentMethod as PaymentMethod,
      deliveryStatus: props.deliveryStatus,
      driverPhone: props.driverPhone,
      estimatedDelivery: props.estimatedDelivery,
      actualDelivery: props.actualDelivery,
      deliverySlotId: props.deliverySlotId,
      deliveryType: props.deliveryType as DeliveryType,
      conflictResolution: props.conflictResolution as ConflictResolution,
      notes: props.notes,
      cancellationReason: props.cancellationReason,
      depositPercentage: props.depositPercentage,
      deletedAt: props.deletedAt,
      deletedBy: props.deletedBy,
      updatedAt: props.updatedAt,
      version: { increment: 1 },

      // Append-only history
      statusHistory: {
        create: props.statusHistory
          .filter((h) => h.id === 0)
          .map((h) => ({
            status: h.status as OrderStatus,
            notes: h.notes,
            createdBy: h.createdBy,
            createdAt: h.createdAt,
          })),
      },
    };
  }

  /**
   * SURGICAL DIFF STRATEGY
   */
  toPrismaUpdateWithDiff(
    order: Order,
    original: OrderPersistenceProps,
    existingHistoryIds: number[],
  ): Prisma.OrderEntityUpdateInput {
    const current = OrderPersistenceMapper.toPersistence(order);

    // 1. Compute Scalar Diff
    const scalarDiff = this.computeDiff(original, current, {
      immutableFields: ['id', 'orderNumber', 'customerId', 'orderDate', 'createdAt', 'version'],
      excludeFields: ['items', 'statusHistory', 'deliveryAddressSnapshot'],
      includeVersion: true,
    });

    // 2. 🎯 Use base class for statusHistory delta calculation
    const historyDelta = this.computeArrayDelta(existingHistoryIds as any, current.statusHistory as any);

    // 3. Construct final update input
    const updateInput: any = {
      ...scalarDiff,
      statusHistory: {
        ...(historyDelta.toDelete.length > 0 && {
          deleteMany: { id: { in: historyDelta.toDelete as any } },
        }),
        ...(historyDelta.toCreate.length > 0 && {
          create: (historyDelta.toCreate as any[]).map((h) => ({
            status: h.status as OrderStatus,
            notes: h.notes,
            createdBy: h.createdBy,
            createdAt: h.createdAt,
          })),
        }),
        ...(historyDelta.toUpdate.length > 0 && {
          update: (historyDelta.toUpdate as any[]).map((h) => ({
            where: { id: h.id },
            data: {
              status: h.status as OrderStatus,
              notes: h.notes,
              createdBy: h.createdBy,
            },
          })),
        }),
      },
    };

    if (scalarDiff.paymentStatus) {
      updateInput.paymentStatus = scalarDiff.paymentStatus as PaymentStatus;
    }
    if (scalarDiff.paymentMethod) {
      updateInput.paymentMethod = scalarDiff.paymentMethod as PaymentMethod;
    }
    if (scalarDiff.status) {
      updateInput.status = scalarDiff.status as OrderStatus;
    }
    if (scalarDiff.deliveryType) {
      updateInput.deliveryType = scalarDiff.deliveryType as DeliveryType;
    }
    if (scalarDiff.conflictResolution) {
      updateInput.conflictResolution = scalarDiff.conflictResolution as ConflictResolution;
    }

    return updateInput as Prisma.OrderEntityUpdateInput;
  }
}
