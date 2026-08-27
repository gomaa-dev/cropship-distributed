import { Prisma } from '@prisma/client';
import {
  ConflictResolution, DeliveryStatus,



  DeliveryType, OrderStatus,



  PaymentMethod, PaymentStatus
} from '@shared/domain/enums/prisma-enums';
import { OrderEntitySchema } from 'generated/zod';
import { AddressId } from '@shared/domain/value-object/address-id.vo';
import { CustomerId } from '@shared/domain/value-object/customer-id.vo';
import { DriverId } from '@shared/domain/value-object/driver-id.vo';
import { Money } from '@shared/domain/value-object/money.vo';
import { OrderId } from '@shared/domain/value-object/order-id.vo';
import { ProductId } from '@shared/domain/value-object/product-id.vo';
import { OrderItem } from '../../domain/aggregates/entities/order-item.entity';
import { OrderStatusHistory } from '../../domain/aggregates/entities/order-status-history.entity';
import { Order, OrderPersistenceProps } from '../../domain/aggregates/order.aggregate';
import { OrderNumber } from '../../domain/value-objects/order-number.vo';
import { ShippingAddressSnapshot } from '../../domain/value-objects/shipping-address-snapshot.vo';



export type OrderWithRelations = Prisma.OrderEntityGetPayload<{
  include: {
    items: true;
    statusHistory: true;
    refunds: true;
    customer: {
      include: {
        user: true;
      };
    };
  };
}>;

export class OrderPersistenceMapper {
  /**
   * PERSISTENCE -> DOMAIN
   */
  static toDomain(raw: unknown): Order {

    
    const validated = OrderEntitySchema.parse(raw);
    const data = raw as OrderWithRelations;
    
    return Order.rehydrate({
      id: OrderId.fromString(validated.id),
      orderNumber: OrderNumber.fromString(validated.orderNumber),
      version: validated.version,
      idempotencyKey: validated.idempotencyKey,
      customerId: CustomerId.fromString(validated.customerId),
      userId: data.customer.userId,
      driverId: validated.driverId ? DriverId.fromString(validated.driverId) : null,
      deliveryAddressId: validated.deliveryAddressId
        ? AddressId.fromString(validated.deliveryAddressId)
        : null,
      deliveryAddressSnapshot: ShippingAddressSnapshot.fromJson(
        validated.deliveryAddressSnapshot as Record<string, unknown>,
      ),
      promoCodeId: validated.promoCodeId ?? null,
      orderDate: validated.orderDate,
      updatedAt: validated.updatedAt,
      status: validated.status as OrderStatus,
      totalAmount: Money.fromCents(validated.totalAmount, validated.currency),
      paidAmount: Money.fromCents(validated.paidAmount, validated.currency),
      discount: Money.fromCents(validated.discount, validated.currency),
      deliveryFee: Money.fromCents(validated.deliveryFee, validated.currency),
      tax: Money.fromCents(validated.tax, validated.currency),
      finalAmount: Money.fromCents(validated.finalAmount, validated.currency),
      currency: validated.currency,
      refundedAmount: Money.fromCents(validated.refundedAmount, validated.currency),
      paymentStatus: validated.paymentStatus as PaymentStatus,
      paymentMethod: (validated.paymentMethod as PaymentMethod) ?? null,
      deliveryStatus: validated.deliveryStatus as DeliveryStatus,
      driverPhone: validated.driverPhone,
      estimatedDelivery: validated.estimatedDelivery ?? null,
      actualDelivery: validated.actualDelivery ?? null,
      deliverySlotId: validated.deliverySlotId ?? null,
      deliveryType: validated.deliveryType as DeliveryType,
      conflictResolution: validated.conflictResolution as ConflictResolution,
      notes: validated.notes ?? null,
      cancellationReason: validated.cancellationReason ?? null,
      depositPercentage: validated.depositPercentage ?? null,
      paymentDeadline: validated.paymentDeadline ?? null,
      deletedAt: validated.deletedAt ?? null,
      deletedBy: validated.deletedBy ?? null,
      items: (data.items || []).map((item) =>
        OrderItem.rehydrate({
          id: item.id,
          orderId: item.orderId,
          productId: ProductId.fromString(item.productId),
          productNameEn: item.productNameEn,
          productNameAr: item.productNameAr,
          unit: item.unit,
          priceUnit: Number(item.priceUnit) / 1000,
          quantity: Number(item.quantity) / 1000,
          unitPrice: Money.fromCents(item.unitPrice, validated.currency),
          originalUnitPrice: item.originalUnitPrice
            ? Money.fromCents(item.originalUnitPrice, validated.currency)
            : null,
          subtotal: Money.fromCents(item.subtotal, validated.currency),
        }),
      ),
      statusHistory: (data.statusHistory || []).map((history) =>
        OrderStatusHistory.rehydrate({
          id: history.id,
          orderId: history.orderId,
          status: history.status as OrderStatus,
          notes: history.notes ?? null,
          createdBy: history.createdBy ?? null,
          createdAt: history.createdAt,
        }),
      ),
    });
  }

  /**
   * DOMAIN -> PERSISTENCE
   */
  static toPersistence(order: Order): OrderPersistenceProps {
    const props = order.toPersistence();
    return {
      ...props,
      items: props.items.map((item) => ({
        ...item,
        priceUnit: Math.round(item.priceUnit * 1000),
        quantity: Math.round(item.quantity * 1000),
      })),
    };
  }
}
