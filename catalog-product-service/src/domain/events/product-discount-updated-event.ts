import { DomainEvent, DomainEventOptions } from '@shared/domain/base/domain-event.base';
import { DiscountType } from '@shared/domain/enums';

export interface ProductDiscountUpdatedPayload {
  discountType: DiscountType | null;
  discountValue: number | null; // number for JSON payload
  discountStartsAt: Date | null;
  discountEndsAt: Date | null;
}

export class ProductDiscountUpdatedEvent extends DomainEvent<ProductDiscountUpdatedPayload> {
  override readonly eventName = 'ProductDiscountUpdated';

  constructor(
    override readonly aggregateId: string,
    override readonly payload: ProductDiscountUpdatedPayload,
    options: DomainEventOptions = {},
  ) {
    super(aggregateId, payload, options);
  }
}

