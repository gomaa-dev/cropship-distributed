import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type OrderShippedPayload = {
  orderNumber: string;
  targetId: string;
  driverId: string;
  estimatedDelivery?: Date;
};

export class OrderShippedEvent extends DomainEvent<OrderShippedPayload> {
  readonly eventName = 'OrderShipped';

  constructor(
    aggregateId: string,
    payload: OrderShippedPayload,
    options?: any,
  ) {
    super(aggregateId, payload, options);
    if (!payload.targetId || typeof payload.targetId !== 'string' || payload.targetId.trim() === '') {
      throw new Error('OrderShippedEvent: targetId is required in payload');
    }
  }

  public override getRecipientId(): string {
    return this.payload.targetId.trim();
  }
}

