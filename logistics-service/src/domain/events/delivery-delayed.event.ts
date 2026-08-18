import { DomainEvent } from '@shared/domain/base/domain-event.base';

export type DeliveryDelayedPayload = {
  orderId: string;
  driverId: string | null;
  reason: string;
  newEstimatedDelivery: Date | null;
};

export class DeliveryDelayedEvent extends DomainEvent<DeliveryDelayedPayload> {
  readonly eventName = 'DeliveryDelayed';
}

