import {
    ConflictResolution,
    DeliveryType,
    OrderStatus,
    PaymentStatus
} from '../../domain/enums/prisma-enums';
import { OrderListResponseDto } from '../../application/dtos/responses/order-list.response.dto';
import { OrderResponseDto, OrderSummaryDto } from '../../application/dtos/responses/order.response.dto';
import { OrderWithRelations } from '../../infrastructure/mappers/order-persistence.mapper';


export interface DeliveryAddressSnapshotData {
  street: string;
  buildingNo?: string | null;
  floor?: string | null;
  landmark?: string | null;
  notes?: string | null;
  city: string;
  state?: string | null;
  country: string;
  latitude?: number | null;
  longitude?: number | null;
}

export class OrderDtoMapper {
  static toResponseDto(raw: OrderWithRelations): OrderResponseDto {
    const address = raw.deliveryAddressSnapshot as unknown as DeliveryAddressSnapshotData;

    return {
      orderId: raw.id,
      orderNumber: raw.orderNumber,
      status: raw.status as OrderStatus,
      idempotencyKey: raw.idempotencyKey,
      promoCodeId: raw.promoCodeId,

      customer: {
        id: raw.customerId,
        name: raw.customer?.user?.name || 'Unknown',
      },

      items: (raw.items || []).map((item) => ({
        productId: item.productId,
        productNameEn: item.productNameEn,
        productNameAr: item.productNameAr,
        unit: item.unit,
        priceUnit: item.priceUnit,
        quantity: item.quantity,
        unitPriceCents: Number(item.unitPrice),
        originalUnitPriceCents: item.originalUnitPrice ? Number(item.originalUnitPrice) : null,
        subtotalCents: Number(item.subtotal),
      })),

      pricing: {
        subtotalCents: Number(raw.totalAmount),
        deliveryFeeCents: Number(raw.deliveryFee),
        taxCents: Number(raw.tax),
        discountCents: Number(raw.discount),
        totalCents: Number(raw.finalAmount),
        currency: raw.currency,
      },

      delivery: {
        addressSnapshot: {
          street: address.street,
          buildingNo: address.buildingNo,
          floor: address.floor,
          landmark: address.landmark,
          notes: address.notes,
          city: address.city,
          state: address.state,
          country: address.country,
          latitude: address.latitude,
          longitude: address.longitude,
        },
        slot: undefined,
        type: raw.deliveryType as DeliveryType,
      },

      payment: {
        method: raw.paymentMethod || undefined,
        status: raw.paymentStatus as PaymentStatus,
        authorizedAmountCents: Number(raw.finalAmount),
        depositAmountCents: raw.depositPercentage 
          ? Math.floor(Number(raw.finalAmount) * raw.depositPercentage / 100)
          : null,
        depositPercentage: raw.depositPercentage ?? null,
        currency: raw.currency,
      },

      conflictResolution: raw.conflictResolution as ConflictResolution,
      notes: raw.notes,
      createdAt: new Date(raw.orderDate).toISOString(),
    };
  }

  static toSummaryDto(raw: OrderWithRelations): OrderSummaryDto {
    return {
      id: raw.id,
      orderNumber: raw.orderNumber,
      customerId: raw.customerId,
      status: raw.status,
      finalAmountCents: raw.finalAmount.toString(),
      orderDate: new Date(raw.orderDate).toISOString(),
      itemCount: raw.items?.length || 0,
    };
  }

  static toListResponseDto(
    items: OrderWithRelations[],
    total: number,
    page: number,
    limit: number,
  ): OrderListResponseDto {
    return {
      items: items.map((item) => OrderDtoMapper.toSummaryDto(item)),
      total,
      page,
      limit,
    };
  }
}


