import { Injectable } from '@nestjs/common';
import { DeliveryType } from '../../domain/enums/prisma-enums';
import { OrderDomainException } from '../../domain/exceptions/order.exceptions';

export class InvalidDeliverySlotException extends OrderDomainException {
  constructor(message: string) {
    super(`Invalid delivery slot: ${message}`);
  }
}

@Injectable()
export class DeliverySlotValidityPolicy {
  async validate(deliveryType: DeliveryType, slotId?: string | null): Promise<void> {
    // No-op for now since slots are not a real feature yet (Option A)
  }
}


