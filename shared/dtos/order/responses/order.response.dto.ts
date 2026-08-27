import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ConflictResolution, DeliveryType, OrderStatus, PaymentStatus } from '@shared/domain/enums/prisma-enums';

export class OrderItemResponseDto {
  @ApiProperty() productId: string;
  @ApiProperty() productNameEn: string;
  @ApiProperty() productNameAr: string;
  @ApiProperty() unit: string;
  @ApiProperty() priceUnit: number;
  @ApiProperty() quantity: number;
  @ApiProperty() unitPriceCents: number;
  @ApiPropertyOptional() originalUnitPriceCents?: number | null;
  @ApiProperty() subtotalCents: number;
}

export class OrderCustomerDto {
  @ApiProperty() id: string;
  @ApiProperty() name: string;
}

export class OrderPricingDto {
  @ApiProperty() subtotalCents: number;
  @ApiProperty() deliveryFeeCents: number;
  @ApiProperty() taxCents: number;
  @ApiProperty() discountCents: number;
  @ApiProperty() totalCents: number;
  @ApiProperty() currency: string;
}

export class OrderAddressSnapshotDto {
  @ApiProperty() street: string;
  @ApiPropertyOptional() buildingNo?: string | null;
  @ApiPropertyOptional() floor?: string | null;
  @ApiPropertyOptional() landmark?: string | null;
  @ApiPropertyOptional() notes?: string | null;
  @ApiProperty() city: string;
  @ApiPropertyOptional() state?: string | null;
  @ApiProperty() country: string;
  @ApiPropertyOptional() latitude?: number | null;
  @ApiPropertyOptional() longitude?: number | null;
}

export class OrderDeliverySlotDto {
  @ApiProperty() id: string;
  @ApiProperty() date: string;
  @ApiProperty() from: string;
  @ApiProperty() to: string;
}

export class OrderDeliveryDto {
  @ApiProperty({ type: OrderAddressSnapshotDto }) addressSnapshot: OrderAddressSnapshotDto;
  @ApiPropertyOptional({ type: OrderDeliverySlotDto }) slot?: OrderDeliverySlotDto;
  @ApiProperty({ enum: DeliveryType }) type: DeliveryType;
}

export class OrderPaymentDto {
  @ApiPropertyOptional() methodId?: string;
  @ApiPropertyOptional() method?: string;
  @ApiProperty({ enum: PaymentStatus }) status: PaymentStatus;
  @ApiProperty() authorizedAmountCents: number;
  @ApiPropertyOptional() depositAmountCents?: number | null;
  @ApiPropertyOptional() depositPercentage?: number | null;
  @ApiPropertyOptional() depositPaymentMethod?: string | null;
  @ApiProperty() currency: string;
}

export class OrderResponseDto {
  @ApiProperty() orderId: string;
  @ApiProperty() orderNumber: string;
  @ApiProperty({ enum: OrderStatus }) status: OrderStatus;
  @ApiProperty() idempotencyKey: string;
  @ApiPropertyOptional() promoCodeId?: string | null;

  @ApiProperty({ type: OrderCustomerDto }) customer: OrderCustomerDto;

  @ApiProperty({ type: [OrderItemResponseDto] }) items: OrderItemResponseDto[];

  @ApiProperty({ type: OrderPricingDto }) pricing: OrderPricingDto;

  @ApiProperty({ type: OrderDeliveryDto }) delivery: OrderDeliveryDto;

  @ApiProperty({ type: OrderPaymentDto }) payment: OrderPaymentDto;

  @ApiProperty({ enum: ConflictResolution }) conflictResolution: ConflictResolution;
  
  @ApiPropertyOptional() notes: string | null;
  
  @ApiProperty() createdAt: string;
}

export class OrderStatusHistoryDto {
  @ApiProperty() status: string;
  @ApiProperty() notes?: string;
  @ApiProperty() createdBy?: string;
  @ApiProperty() createdAt: string;
}

export class OrderSummaryDto {
  @ApiProperty() id: string;
  @ApiProperty() orderNumber: string;
  @ApiProperty() customerId: string;
  @ApiProperty() status: string;
  @ApiProperty() finalAmountCents: string;
  @ApiProperty() orderDate: string;
  @ApiProperty() itemCount: number;
}
