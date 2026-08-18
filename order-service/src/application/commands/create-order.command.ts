import { ConflictResolution, DeliveryType, PaymentMethod } from '../../domain/enums/prisma-enums';

export interface DeliveryOptionInput {
  slotId?: string | null;
  type: DeliveryType;
}

export interface CreateOrderCommand {
  readonly cartId: string;
  readonly customerId: string;
  readonly userId: string;
  readonly shippingAddressId: string;
  readonly deliveryOption: DeliveryOptionInput;
  readonly conflictResolution: ConflictResolution;
  readonly promoCodeId: string | null;
  readonly idempotencyKey: string;
  readonly notes: string | null;
  readonly depositPaymentMethod?: PaymentMethod | null;
  readonly paymentMethod?: PaymentMethod | null;
  readonly depositPercentage?: number | null;
}

