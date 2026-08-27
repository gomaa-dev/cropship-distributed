import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsDefined,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  ValidateNested,
  IsInt,
  Min,
} from 'class-validator';
import { ConflictResolution, DeliveryType, PaymentMethod } from '@shared/domain/enums/prisma-enums';

import { CreateOrderCommand } from '@modules/order/application/commands/create-order.command';

export class DeliveryOptionDto {
  @ApiPropertyOptional({
    description: 'The ID of the delivery slot',
    example: 'slot_123',
  })
  @IsString()
  @IsOptional()
  slotId?: string;

  @ApiProperty({
    description: 'The type of delivery',
    enum: DeliveryType,
    example: 'REGULAR',
  })
  @IsEnum(DeliveryType)
  type: DeliveryType;
}

export class CreateOrderRequestDto {
  @ApiProperty({
    description: 'The ID of the cart to convert into an order',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsUUID()
  @IsNotEmpty()
  cartId: string;

  @ApiProperty({
    description: 'The ID of the shipping address',
    example: '123e4567-e89b-12d3-a456-426614174001',
  })
  @IsUUID()
  @IsNotEmpty()
  shippingAddressId: string;


  @ApiPropertyOptional({
    description: 'The payment method type for the deposit (CARD or WALLET)',
    enum: ['CARD', 'WALLET'],
    example: 'CARD',
  })
  @IsEnum(['CARD', 'WALLET'])
  @IsOptional()
  depositPaymentMethod?: 'CARD' | 'WALLET';

  @ApiPropertyOptional({
    description: 'Optional preferred payment terms (e.g., FULL_PAYMENT, SPLIT_PAYMENT)',
    enum: PaymentMethod,
    example: PaymentMethod.SPLIT_PAYMENT,
  })
  @IsEnum(PaymentMethod)
  @IsOptional()
  paymentMethod?: PaymentMethod;

  @ApiPropertyOptional({
    description: 'Optional deposit percentage if SPLIT_PAYMENT (e.g., 30)',
    example: 30,
  })
  @IsInt()
  @IsOptional()
  @Min(0)
  depositPercentage?: number;

  @ApiProperty({
    description: 'Delivery options including slot and type',
    type: DeliveryOptionDto,
  })
  @IsDefined()
  @ValidateNested()
  @Type(() => DeliveryOptionDto)
  deliveryOption: DeliveryOptionDto;

  @ApiProperty({
    description: 'How to handle stock conflicts',
    enum: ConflictResolution,
    example: 'SUBSTITUTE',
  })
  @IsEnum(ConflictResolution)
  conflictResolution: ConflictResolution;

  @ApiPropertyOptional({
    description: 'The ID of the promo code to apply',
    example: 'promo_123e4567-e89b-12d3-a456-426614174000',
  })
  @IsString()
  @IsOptional()
  promoCodeId?: string;

  @ApiPropertyOptional({
    description: 'Additional notes for the order',
    example: 'Please leave at the door',
  })
  @IsString()
  @IsOptional()
  notes?: string;

  toCommand(customerId: string, userId: string, idempotencyKey: string): CreateOrderCommand {
    if (!this.deliveryOption) {
      throw new Error('Delivery option is required');
    }

    return {
      cartId: this.cartId,
      customerId,
      userId,
      shippingAddressId: this.shippingAddressId,
      deliveryOption: {
        slotId: this.deliveryOption.slotId ?? null,
        type: this.deliveryOption.type,
      },
      conflictResolution: this.conflictResolution,
      promoCodeId: this.promoCodeId ?? null,
      idempotencyKey,
      notes: this.notes ?? null,
      depositPaymentMethod: (this.depositPaymentMethod as any) ?? null,
      paymentMethod: this.paymentMethod ?? null,
      depositPercentage: this.depositPercentage ?? null,
    };
  }
}
