import { DomainEvent } from '../../shared/domain/base/domain-event.base';

export class OrderCreatedEvent extends DomainEvent<{ customerId: string }> {
  readonly eventName = 'OrderCreatedEvent';
  constructor(orderId: string, customerId: string) {
    super(orderId, { customerId });
  }
}

export class OrderCancelledEvent extends DomainEvent<{ reason: string }> {
  readonly eventName = 'OrderCancelledEvent';
  constructor(orderId: string, reason: string) {
    super(orderId, { reason });
  }
}

export class CartItemAddedEvent extends DomainEvent<{ productId: string }> {
  readonly eventName = 'CartItemAddedEvent';
  constructor(cartId: string, productId: string) {
    super(cartId, { productId });
  }
}

export class OrderProcessedEvent extends DomainEvent<void> {
  readonly eventName = 'OrderProcessedEvent';
  constructor(orderId: string) {
    super(orderId, undefined);
  }
}

export class OrderShippedEvent extends DomainEvent<void> {
  readonly eventName = 'OrderShippedEvent';
  constructor(orderId: string) {
    super(orderId, undefined);
  }
}

export class OrderDeliveredEvent extends DomainEvent<void> {
  readonly eventName = 'OrderDeliveredEvent';
  constructor(orderId: string) {
    super(orderId, undefined);
  }
}
